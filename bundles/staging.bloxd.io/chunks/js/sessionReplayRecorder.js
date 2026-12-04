export const id = 70;
export const ids = [70];
export const modules = {
  43183: (ss, ds, xs) => {
    function fs() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Bs(ss) {
      return ss instanceof Uint8Array && (!fs() || !Buffer.isBuffer(ss))
    }

    function Gs(ss) {
      return ss instanceof ArrayBuffer
    }

    function Ys(ss) {
      return !!fs() && Buffer.isBuffer(ss)
    }
    var Xs = xs(43190).c,
      rs = xs(43197).c,
      Es = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    ds.e = function(ss) {
      if (!Bs(ss) && !Gs(ss) && !Ys(ss)) throw new TypeError(Es);
      var ds = !1,
        xs = !1;
      Bs(ss) ? ds = !0 : Gs(ss) && (xs = !0, ss = new Uint8Array(ss));
      var fs, Xs, qs, Ns = new rs(ss),
        Ks = Ns.maxCompressedLength();
      if (ds ? (fs = new Uint8Array(Ks), qs = Ns.compressToBuffer(fs)) : xs ? (fs = new ArrayBuffer(Ks), Xs = new Uint8Array(fs), qs = Ns.compressToBuffer(Xs)) : (fs = Buffer.alloc(Ks), qs = Ns.compressToBuffer(fs)), !fs.slice) {
        var ws = new Uint8Array(Array.prototype.slice.call(fs, 0, qs));
        if (ds) return ws;
        if (xs) return ws.buffer;
        throw new Error("Not implemented")
      }
      return fs.slice(0, qs)
    }
  },
  43197: (ss, ds) => {
    var xs = new Array(15);

    function fs(ss, ds) {
      return 506832829 * ss >>> ds
    }

    function Bs(ss, ds) {
      return ss[ds] + (ss[ds + 1] << 8) + (ss[ds + 2] << 16) + (ss[ds + 3] << 24)
    }

    function Gs(ss, ds, xs) {
      return ss[ds] === ss[xs] && ss[ds + 1] === ss[xs + 1] && ss[ds + 2] === ss[xs + 2] && ss[ds + 3] === ss[xs + 3]
    }

    function Ys(ss, ds, xs, fs, Bs) {
      return xs <= 60 ? (fs[Bs] = xs - 1 << 2, Bs += 1) : xs < 256 ? (fs[Bs] = 240, fs[Bs + 1] = xs - 1, Bs += 2) : (fs[Bs] = 244, fs[Bs + 1] = xs - 1 & 255, fs[Bs + 2] = xs - 1 >>> 8, Bs += 3),
        function(ss, ds, xs, fs, Bs) {
          var Gs;
          for (Gs = 0; Gs < Bs; Gs++) xs[fs + Gs] = ss[ds + Gs]
        }(ss, ds, fs, Bs, xs), Bs + xs
    }

    function Xs(ss, ds, xs, fs) {
      return fs < 12 && xs < 2048 ? (ss[ds] = 1 + (fs - 4 << 2) + (xs >>> 8 << 5), ss[ds + 1] = 255 & xs, ds + 2) : (ss[ds] = 2 + (fs - 1 << 2), ss[ds + 1] = 255 & xs, ss[ds + 2] = xs >>> 8, ds + 3)
    }

    function rs(ss, ds, xs, fs) {
      for (; fs >= 68;) ds = Xs(ss, ds, xs, 64), fs -= 64;
      return fs > 64 && (ds = Xs(ss, ds, xs, 60), fs -= 60), Xs(ss, ds, xs, fs)
    }

    function Es(ss, ds, Xs, Es, qs) {
      for (var Ns = 1; 1 << Ns <= Xs && Ns <= 14;) Ns += 1;
      var Ks = 32 - (Ns -= 1);
      "undefined" === typeof xs[Ns] && (xs[Ns] = new Uint16Array(1 << Ns));
      var ws, Ls = xs[Ns];
      for (ws = 0; ws < Ls.length; ws++) Ls[ws] = 0;
      var Vs, Fs, is, Os, ps, us, gs, es, Rs, Ss, bs = ds + Xs,
        Ws = ds,
        cs = ds,
        Hs = !0;
      if (Xs >= 15)
        for (Vs = bs - 15, is = fs(Bs(ss, ds += 1), Ks); Hs;) {
          us = 32, Os = ds;
          do {
            if (Fs = is, gs = us >>> 5, us += 1, Os = (ds = Os) + gs, ds > Vs) {
              Hs = !1;
              break
            }
            is = fs(Bs(ss, Os), Ks), ps = Ws + Ls[Fs], Ls[Fs] = ds - Ws
          } while (!Gs(ss, ds, ps));
          if (!Hs) break;
          qs = Ys(ss, cs, ds - cs, Es, qs);
          do {
            for (es = ds, Rs = 4; ds + Rs < bs && ss[ds + Rs] === ss[ps + Rs];) Rs += 1;
            if (ds += Rs, qs = rs(Es, qs, es - ps, Rs), cs = ds, ds >= Vs) {
              Hs = !1;
              break
            }
            Ls[fs(Bs(ss, ds - 1), Ks)] = ds - 1 - Ws, ps = Ws + Ls[Ss = fs(Bs(ss, ds), Ks)], Ls[Ss] = ds - Ws
          } while (Gs(ss, ds, ps));
          if (!Hs) break;
          is = fs(Bs(ss, ds += 1), Ks)
        }
      return cs < bs && (qs = Ys(ss, cs, bs - cs, Es, qs)), qs
    }

    function qs(ss) {
      this.array = ss
    }
    qs.prototype.maxCompressedLength = function() {
      var ss = this.array.length;
      return 32 + ss + Math.floor(ss / 6)
    }, qs.prototype.compressToBuffer = function(ss) {
      var ds, xs = this.array,
        fs = xs.length,
        Bs = 0,
        Gs = 0;
      for (Gs = function(ss, ds, xs) {
          do {
            ds[xs] = 127 & ss, (ss >>>= 7) > 0 && (ds[xs] += 128), xs += 1
          } while (ss > 0);
          return xs
        }(fs, ss, Gs); Bs < fs;) Gs = Es(xs, Bs, ds = Math.min(fs - Bs, 65536), ss, Gs), Bs += ds;
      return Gs
    }, ds.c = qs
  },
  43190: (ss, ds) => {
    var xs = [0, 255, 65535, 16777215, 4294967295];

    function fs(ss, ds, xs, fs, Bs) {
      var Gs;
      for (Gs = 0; Gs < Bs; Gs++) xs[fs + Gs] = ss[ds + Gs]
    }

    function Bs(ss, ds, xs, fs) {
      var Bs;
      for (Bs = 0; Bs < fs; Bs++) ss[ds + Bs] = ss[ds - xs + Bs]
    }

    function Gs(ss) {
      this.array = ss, this.pos = 0
    }
    Gs.prototype.readUncompressedLength = function() {
      for (var ss, ds, xs = 0, fs = 0; fs < 32 && this.pos < this.array.length;) {
        if (ss = this.array[this.pos], this.pos += 1, (ds = 127 & ss) << fs >>> fs !== ds) return -1;
        if (xs |= ds << fs, ss < 128) return xs;
        fs += 7
      }
      return -1
    }, Gs.prototype.uncompressToBuffer = function(ss) {
      for (var ds, Gs, Ys, Xs, rs = this.array, Es = rs.length, qs = this.pos, Ns = 0; qs < rs.length;)
        if (ds = rs[qs], qs += 1, 0 === (3 & ds)) {
          if ((Gs = 1 + (ds >>> 2)) > 60) {
            if (qs + 3 >= Es) return !1;
            Ys = Gs - 60, Gs = 1 + ((Gs = rs[qs] + (rs[qs + 1] << 8) + (rs[qs + 2] << 16) + (rs[qs + 3] << 24)) & xs[Ys]), qs += Ys
          }
          if (qs + Gs > Es) return !1;
          fs(rs, qs, ss, Ns, Gs), qs += Gs, Ns += Gs
        } else {
          switch (3 & ds) {
            case 1:
              Gs = 4 + (ds >>> 2 & 7), Xs = rs[qs] + (ds >>> 5 << 8), qs += 1;
              break;
            case 2:
              if (qs + 1 >= Es) return !1;
              Gs = 1 + (ds >>> 2), Xs = rs[qs] + (rs[qs + 1] << 8), qs += 2;
              break;
            case 3:
              if (qs + 3 >= Es) return !1;
              Gs = 1 + (ds >>> 2), Xs = rs[qs] + (rs[qs + 1] << 8) + (rs[qs + 2] << 16) + (rs[qs + 3] << 24), qs += 4
          }
          if (0 === Xs || Xs > Ns) return !1;
          Bs(ss, Ns, Xs, Gs), Ns += Gs
        } return !0
    }, ds.c = Gs
  },
  43172: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      SessionReplayRecorder: () => Jd
    });
    const fs = {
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
      Bs = {
        ...fs,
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
      Gs = {
        desktop: fs,
        mobile: Bs,
        tablet: Bs
      };
    var Ys = xs(4434),
      Xs = xs(4470),
      rs = xs(19),
      Es = xs(36656);
    const qs = [2, 4, 9, 3],
      Ns = Ys.g,
      Ks = [Ns.MouseInteraction, Ns.MouseMove, Ns.TouchMove],
      ws = [Ns.MouseMove, Ns.MouseInteraction, Ns.Scroll, Ns.ViewportResize, Ns.Input, Ns.TouchMove, Ns.MediaInteraction, Ns.Drag],
      Ls = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function Vs(ss) {
      if ("object" !== typeof ss || null === ss || Array.isArray(ss)) return !1;
      const ds = ss.timestamp;
      return "number" === typeof ds && ds > 0 && ds <= 864e13
    }

    function Fs(ss) {
      var ds;
      return ss.type === Ys.e.IncrementalSnapshot ? null === (ds = ss.data) || void 0 === ds ? void 0 : ds.source : void 0
    }
    class is {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(ss) {
        this.eventCount++;
        const ds = Fs(ss);
        this.timestamps.push(ss.timestamp), this.active.push(function(ss) {
          var ds;
          return ws.includes(Fs(ss)) || ss.type === Ys.e.Custom && (null === (ds = ss.data) || void 0 === ds ? void 0 : ds.tag) === Ys.p.active
        }(ss));
        const xs = function(ss) {
          var ds;
          const xs = ss.data;
          if (ss.type === Ys.e.Custom && "$json_ld" === (null === xs || void 0 === xs ? void 0 : xs.tag)) return;
          const fs = "string" === typeof(null === xs || void 0 === xs ? void 0 : xs.href) ? xs.href.trim() : void 0,
            Bs = "string" === typeof(null === xs || void 0 === xs || null === (ds = xs.payload) || void 0 === ds ? void 0 : ds.href) ? xs.payload.href.trim() : void 0;
          return fs || Bs || void 0
        }(ss);
        xs && this.addUrl(xs), ds === Ns.MouseInteraction && qs.includes(ss.data.type) && this.clickCount++, ds === Ns.Input && this.keypressCount++, Ks.includes(ds) && this.mouseActivityCount++;
        const fs = ss.data;
        if (ss.type === Ys.e.Plugin && "rrweb/console@1" === (null === fs || void 0 === fs ? void 0 : fs.plugin)) {
          var Bs;
          const ss = Ls.get(null === (Bs = fs.payload) || void 0 === Bs ? void 0 : Bs.level);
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
        const ds = ss.slice(0, Es.o);
        this.firstUrl ??= ds, this.urls.size < Es.l && !this.urls.has(ds) && this.urlsLength + ds.length <= Es.k && (this.urls.add(ds), this.urlsLength += ds.length)
      }
      activeMs() {
        var ss;
        const ds = this.timestamps.map(((ss, ds) => ds)).sort(((ss, ds) => this.timestamps[ss] - this.timestamps[ds]));
        let xs = 0,
          fs = null,
          Bs = 0;
        for (const Ys of ds) {
          const ss = this.timestamps[Ys],
            ds = this.active[Ys],
            Xs = !fs || ds && !fs.isActive || fs.isActive && Bs + 5e3 < ss;
          var Gs;
          if (Bs = ds ? ss : Bs, Xs) null !== (Gs = fs) && void 0 !== Gs && Gs.isActive && (xs += Math.max(1, fs.end - fs.start)), fs = {
            start: ss,
            end: ss,
            isActive: ds
          };
          else fs.end = ss
        }
        return null !== (ss = fs) && void 0 !== ss && ss.isActive && (xs += Math.max(1, fs.end - fs.start)), Math.floor(xs)
      }
    }
    const Os = Es.g / 3;
    class ps {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = ss, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new is, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get cE() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(ss) {
        const ds = ss.events.filter(Vs),
          xs = ds.map((ds => JSON.stringify([ss.windowId, ds]) + "\n"));
        if (0 === xs.length) return [];
        const fs = [],
          Bs = xs.reduce(((ss, ds) => ss + ds.length), 0);
        !this.cE && this.chars + Bs > this.chunkChars && fs.push(this.finish());
        let Gs = !1;
        return ds.forEach(((ss, ds) => {
          const Bs = xs[ds];
          !this.cE && this.chars + Bs.length > this.chunkChars && (fs.push(this.finish()), Gs = !1), Gs || (this.counter.addMessage(), Gs = !0), this.counter.addEvent(ss), this.lines.push(Bs), this.chars += Bs.length, this.startMs = Math.min(this.startMs, ss.timestamp), this.endMs = Math.max(this.endMs, ss.timestamp), this.holdsSnapshot ||= ss.type === Ys.e.FullSnapshot || ss.type === Ys.e.Meta
        })), fs.filter((ss => null !== ss))
      }
      finish() {
        if (this.cE) return null;
        const {
          startMs: ss,
          endMs: ds,
          counter: xs,
          holdsSnapshot: fs,
          chunkIndex: Bs,
          tailedChars: Gs
        } = this, Ys = {
          text: this.lines.join(""),
          startMs: ss,
          endMs: ds,
          counter: xs,
          holdsSnapshot: fs,
          chunkIndex: Bs,
          tailedChars: Gs
        };
        return this.reset(), Ys
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > Os) return null;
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
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new is, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function us(ss) {
      let {
        text: ds
      } = ss;
      return ds.length <= Os
    }

    function gs(ss) {
      const {
        text: ds,
        startMs: xs,
        endMs: fs,
        counter: Bs,
        chunkIndex: Gs,
        tailedChars: Ys
      } = ss;
      return Ys !== ds.length && us(ss) ? {
        chunkIndex: Gs,
        fromChar: Ys,
        text: ds.slice(Ys),
        startMs: xs,
        endMs: fs,
        summary: Bs.finish(0)
      } : null
    }

    function es(ss, ds) {
      let {
        startMs: xs,
        endMs: fs,
        counter: Bs,
        holdsSnapshot: Gs
      } = ss, {
        bytes: Ys,
        inflatedBytes: Xs
      } = ds;
      return Ys.byteLength > Es.d || Xs > Es.g ? (console.warn(`Session replay: dropped a ${Xs}-byte page recording chunk, over the size limits`), null) : {
        bytes: Ys,
        startMs: xs,
        endMs: fs,
        summary: Bs.finish(Xs),
        holdsSnapshot: Gs
      }
    }
    var Rs = xs(43180);
    class Ss {
      constructor(ss, ds, xs, fs, Bs) {
        this.uploader = ss, this.timing = ds, this.journal = xs, this.packer = fs, this.exit = Bs, this.writer = new ps, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(ss) {
        this.pack(this.writer.add(ss)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const ds = this.journal;
        null === ds || null !== this.tailTimer || this.writer.cE || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const ss = this.writer.takeTail();
          null !== ss && ds.domTail(ss)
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
        if (!this.tickedSinceVideoCut || this.writer.cE) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const ss = this.packing[this.packing.length - 1];
        return void 0 !== ss ? new Promise((ds => {
          const xs = ss.onQueued;
          ss.onQueued = () => {
            null === xs || void 0 === xs || xs(), ds()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(ss) {
        const ds = ss.filter((ss => {
            const ds = function(ss) {
              let {
                text: ds
              } = ss;
              return ds.length <= Es.g || (console.warn(`Session replay: dropped a page recording chunk of ${ds.length} characters, over the size limits`), !1)
            }(ss);
            var xs;
            ds || (null === (xs = this.journal) || void 0 === xs || xs.domTailDropped(ss.chunkIndex));
            return ds
          })),
          xs = this.journalWorks() && ds.every((ss => us(ss))) && this.packing.every((ss => ss.journalled));
        if (this.timing.packsNow(xs)) {
          for (const ss of ds) this.packing.push({
            text: ss,
            packed: null,
            journalled: this.tailHolds(ss)
          });
          for (const ss of [...this.packing]) this.packHere(ss);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const fs of ds) {
          const ss = null === this.journal ? null : gs(fs);
          null !== ss && this.journal.domTail(ss);
          const ds = {
            text: fs,
            packed: null,
            journalled: this.tailHolds(fs)
          };
          this.packing.push(ds), this.packer.pack(fs.text).then((ss => {
            ds.packed = ss, this.queuePacked()
          }), (() => {
            this.packHere(ds), this.queuePacked()
          }))
        }
      }
      packHere(ss) {
        const ds = this.packing.indexOf(ss);
        if (!(ds < 0)) try {
          ss.packed ??= (0, Rs.e)(ss.text.text)
        } catch (Bs) {
          var xs, fs;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", Bs), this.packing.splice(ds, 1), null === (xs = this.journal) || void 0 === xs || xs.domTailDropped(ss.text.chunkIndex), null === (fs = ss.onQueued) || void 0 === fs || fs.call(ss)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(ss) {
        return this.journalWorks() && us(ss)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: ss,
            packed: ds,
            onQueued: xs
          } = this.packing.shift();
          this.enqueue(ss.chunkIndex, es(ss, ds)), null === xs || void 0 === xs || xs()
        }
      }
      enqueue(ss, ds) {
        var xs, fs;
        if (null === ds) return void(null === (fs = this.journal) || void 0 === fs || fs.domTailDropped(ss));
        const {
          startMs: Bs,
          endMs: Gs,
          summary: Ys,
          holdsSnapshot: Xs
        } = ds, rs = ds.bytes.buffer, Es = {
          startMs: Bs,
          endMs: Gs,
          byteLength: rs.byteLength,
          summary: Ys
        }, qs = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: rs,
          meta: {
            type: "dom",
            chunk: Es
          },
          dropLast: Xs
        };
        if (null !== (xs = this.exit) && void 0 !== xs && xs.takes(rs.byteLength)) return void this.exit.send(qs, ss);
        const Ns = this.uploader.enqueue(qs);
        var Ks, ws;
        null === Ns ? null === (Ks = this.journal) || void 0 === Ks || Ks.domTailDropped(ss) : null === (ws = this.journal) || void 0 === ws || ws.domQueued(Ns, rs, Es, ss)
      }
    }
    var bs = xs(43200),
      Ws = xs(43215),
      cs = xs(5090),
      Hs = xs(43206),
      vs = xs(8272),
      Us = xs(43213),
      Ts = xs(43222),
      ys = xs(43225),
      Zs = xs(43228);

    function Cs() {
      return (0, Us.d)().manifestUrl
    }
    const As = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class zs {
      constructor(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = ds, this.sendEnabled = xs, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...As,
          ...fs
        };
        const Bs = Math.round((0, Hs.b)());
        this.manifest = {
          recordingId: ss,
          startedAtMs: Bs,
          endedAtMs: Bs,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(ss, ds, xs) {
        const fs = {
            sequence: ss,
            ...ds,
            startMs: Math.round(ds.startMs),
            endMs: Math.round(ds.endMs),
            ...null === xs ? {} : {
              parts: xs
            }
          },
          Bs = this.manifest.videoSegments.findIndex((ds => ds.sequence === ss)); - 1 === Bs ? this.manifest.videoSegments.push(fs) : this.manifest.videoSegments[Bs] = fs, this.sendSoon()
      }
      setStill(ss, ds) {
        var xs, fs;
        ss > (null !== (xs = null === (fs = this.manifest.still) || void 0 === fs ? void 0 : fs.atMs) && void 0 !== xs ? xs : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(ss),
          sequence: ds
        }, this.sendSoon())
      }
      addTelemetrySegment(ss, ds, xs) {
        this.manifest.telemetrySegments.push({
          sequence: ss,
          startMs: Math.round(ds),
          endMs: Math.round(xs)
        }), this.sendSoon()
      }
      addDomSegment(ss) {
        this.pendingDom.add(ss), this.sendSoon(2e3)
      }
      addCreatorGrant(ss, ds) {
        this.creatorGrants.set(ss, ds)
      }
      gameJoined(ss) {
        this.gameLeft(), this.manifest.games.push({
          ...ss,
          joinedAtMs: Math.round((0, Hs.b)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(ss) {
        const ds = this.manifest.games.at(-1);
        return !(!ds || (null === ss ? null !== ds.leftAtMs : ds.gameNameWithVariation !== ss)) && (ds.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(ss) {
        const ds = this.manifest.games.at(-1);
        ds && null === ds.leftAtMs && (ds[ss] = !0)
      }
      updateCurrentStay(ss) {
        var ds, xs, fs;
        const Bs = this.manifest.games.at(-1);
        if (!Bs || null !== Bs.leftAtMs) return !1;
        const Gs = (0, vs.m)(Bs.furthestStep, ss.furthestStep),
          Ys = Math.max(null !== (ds = Bs.unboundKeyPresses) && void 0 !== ds ? ds : 0, null !== (xs = ss.unboundKeyPresses) && void 0 !== xs ? xs : 0);
        return (Gs !== Bs.furthestStep || Ys !== (null !== (fs = Bs.unboundKeyPresses) && void 0 !== fs ? fs : 0)) && (void 0 !== Gs && (Bs.furthestStep = Gs), Ys > 0 && (Bs.unboundKeyPresses = Ys), !0)
      }
      gameLeft() {
        const ss = this.manifest.games.at(-1);
        ss && null === ss.leftAtMs && (ss.leftAtMs = Math.round((0, Hs.b)()))
      }
      sendSoon() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(ss, (() => []))
      }
      sendShortly(ss) {
        this.schedule(1e3, ss)
      }
      send() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var ds;
        if (this.sending) return void(this.queuedSend = as(null !== (ds = this.queuedSend) && void 0 !== ds ? ds : [], ss));
        const xs = this.prepareSend(ss);
        null !== xs && (this.sending = !0, this.postInTurn(xs).then((ss => {
          this.sending = !1, this.retries = "retryLater" === ss ? this.retries + 1 : 0;
          const ds = this.queuedSend;
          null !== ds ? (this.queuedSend = null, this.send(ds)) : "retryLater" === ss && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: xs
          }
          of null !== (ds = this.prepareSend(ss)) && void 0 !== ds ? ds : []) {
          var ds;
          Ts.f.sendBeacon(Cs(), JSON.stringify(xs)) || (0, ys.e)(Cs(), xs)
        }
      }
      async postInTurn(ss) {
        for (const {
            request: ds,
            items: xs
          }
          of ss) {
          const ss = await (0, ys.e)(Cs(), ds);
          if ("retryLater" === ss) return ss;
          for (const ds of xs) ds.ack("uploaded" === ss);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(ss, ds) {
        const xs = Date.now() + ss;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= xs) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const fs = setTimeout((() => {
          this.send(ds())
        }), ss);
        this.sendTimer = {
          timer: fs,
          dueMs: xs
        }
      }
      prepareSend(ss) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, Hs.b)());
        const ds = this.pendingItems(ss);
        return this.options.onSend({
          ...this.manifest,
          games: ds.flatMap((ss => "games" === ss.list ? [ss.value] : []))
        }), (0, Zs.d)(this.requestBase(this.manifest.endedAtMs), ds)
      }
      requestBase(ss) {
        const {
          recordingId: ds,
          startedAtMs: xs,
          still: fs
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: ds,
            startedAtMs: xs,
            endedAtMs: ss,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === fs ? {} : {
              still: fs
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(ss) {
        const ds = [];
        for (const fs of this.creatorGrants.values()) this.ackedGrants.has(fs) || ds.push({
          list: "creatorGrants",
          value: fs,
          ack: () => {
            this.ackedGrants.add(fs)
          }
        });
        for (const fs of this.manifest.games) {
          const ss = JSON.stringify(fs);
          this.ackedGames.get(fs) !== ss && ds.push({
            list: "games",
            value: {
              ...fs
            },
            ack: () => {
              this.ackedGames.set(fs, ss)
            }
          })
        }
        for (const fs of this.manifest.videoSegments) this.ackedVideo.get(fs.sequence) !== fs && ds.push({
          list: "videoSegments",
          value: fs,
          ack: ss => {
            this.ackedVideo.set(fs.sequence, fs), ss && this.options.onListed({
              list: "videoSegments",
              value: fs
            })
          }
        });
        const xs = new Set;
        for (const fs of this.manifest.telemetrySegments) xs.add(fs.sequence), this.ackedTelemetry.has(fs) || ds.push({
          list: "telemetrySegments",
          value: fs,
          ack: ss => {
            this.ackedTelemetry.add(fs), ss && this.options.onListed({
              list: "telemetrySegments",
              value: fs
            })
          }
        });
        for (const fs of this.pendingDom) ds.push({
          list: "domSegments",
          value: fs,
          ack: ss => {
            this.pendingDom.delete(fs), ss && this.options.onListed({
              list: "domSegments",
              value: fs
            })
          }
        });
        for (const fs of as([], ss)) xs.has(fs.sequence) || ds.push({
          list: "telemetrySegments",
          value: fs,
          ack: () => {}
        });
        return ds
      }
    }

    function as(ss, ds) {
      const xs = [...ss];
      for (const fs of ds) xs.some((ss => ss.sequence === fs.sequence)) || xs.push({
        sequence: fs.sequence,
        startMs: Math.round(fs.startMs),
        endMs: Math.round(fs.endMs)
      });
      return xs
    }
    class ls {
      constructor(ss, ds, xs, fs) {
        this.manifest = ss, this.uploader = ds, this.journal = xs, this.leaving = fs
      }
      takes(ss) {
        return this.leaving() && ss <= Ws.e
      }
      send(ss, ds) {
        var xs;
        const fs = this.uploader.takeSequence("dom"),
          {
            chunk: Bs
          } = ss.meta;
        null === (xs = this.journal) || void 0 === xs || xs.domQueued(fs, ss.bytes, Bs, ds);
        const Gs = this.manifest.requestBase(Math.max(Math.round((0, Hs.b)()), Bs.endMs)),
          Ys = {
            ...Gs,
            manifest: {
              ...Gs.manifest,
              domSegments: [{
                sequence: fs,
                ...Bs
              }]
            },
            domChunks: [(0, cs.h)(new Uint8Array(ss.bytes))]
          };
        (0, ys.e)(Cs(), Ys).then((ds => {
          var xs;
          "uploaded" === ds ? null === (xs = this.journal) || void 0 === xs || xs.domSettled(fs) : this.uploader.enqueue({
            ...ss,
            sequence: fs
          })
        }))
      }
    }
    var os = xs(4743),
      ms = xs(117),
      Is = xs(131),
      Qs = xs(31),
      ks = xs(6137);
    const Ps = {
      logStats: !1
    };

    function ns(ss) {
      const ds = Qs.i.getItem(ss);
      return "number" === typeof ds && Number.isFinite(ds) ? ds : null
    }

    function Ms(ss, ds, xs, fs) {
      const Bs = Qs.i.getItem(ss);
      return Bs === ds ? [(0, ms.getOperatingSystem)()] : Bs === xs ? [] : fs
    }

    function ts(ss) {
      const ds = Qs.i.getItem("replayGrab");
      return "stream" === ds ? [(0, os.c)()] : "videoFrame" === ds || "bitmap" === ds ? [] : ss
    }
    var hs = xs(36647),
      Ds = xs(1446),
      sj = xs(43237),
      jj = xs(43240);

    function dj(ss) {
      return `replayJoiner/${ss}`
    }
    class xj {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ts.f;
        this.baseUrl = ss, this.keepalive = ds
      }
      postPart(ss, ds) {
        const xs = (0, sj.f)(ss, ds),
          fs = hs.q + (0, hs.t)(xs.size);
        return this.post(hs.k, xs, xs.size, fs, ss.sequence)
      }
      finish(ss) {
        const ds = JSON.stringify(ss);
        return this.post(hs.d, ds, (0, Ts.h)(ds), 2 * hs.q, ss.sequence)
      }
      release(ss) {
        return !this.keepalive.isInFlight(dj(ss.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${hs.n}`, JSON.stringify(ss))
      }
      async post(ss, ds, xs, fs, Bs) {
        const Gs = `${this.baseUrl}${ss}`,
          Ys = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: ds,
            signal: (0, Ds.v)(fs)
          },
          Xs = xs <= Ts.c ? await this.keepalive.fetch(Gs, Ys, xs, dj(Bs)) : await fetch(Gs, Ys);
        if (!Xs.ok) throw new jj.c(`Part joiner ${ss} failed with ${Xs.status}`, Xs.status);
        return await Xs.json()
      }
    }

    function fj(ss) {
      return {
        releaseUrl: `${ss.url}${hs.n}`,
        token: ss.token,
        relay: {
          url: `${ss.url}${hs.l}`,
          maxBytes: hs.h
        }
      }
    }
    var Jj = xs(6151);

    function Bj(ss) {
      return {
        ...ss,
        videoSegments: [],
        telemetrySegments: [],
        games: ss.games.map((ss => ({
          ...ss
        })))
      }
    }
    class Gj {
      constructor(ss, ds, xs, fs) {
        var Bs;
        this.journal = ss, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: ds.recordingId,
          uploadToken: ds.uploadToken,
          expiresAtMs: ds.expiresAtMs,
          nextVideoSequence: 0,
          manifest: Bj(xs),
          endpoints: fs,
          lateUploadUntilMs: ds.expiresAtMs + Ws.h,
          ...void 0 === ds.partJoiner ? {} : {
            partJoiner: fj(ds.partJoiner)
          }
        }, null === (Bs = navigator.locks) || void 0 === Bs || Bs.request((0, Jj.s)(ds.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(ss) {
        this.record.manifest = Bj(ss), this.putRecording()
      }
      videoQueued(ss, ds) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, ds + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), ss, ds)
      }
      videoPartLanded(ss, ds, xs) {
        this.landedVideo.set(ss, {
          segmentId: ss,
          ...ds
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: ss,
          ...ds
        }, xs)
      }
      telemetryQueued(ss, ds, xs, fs) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ss,
          startMs: xs,
          endMs: fs,
          bytes: ds
        })
      }
      videoUploaded(ss) {
        this.journal.removeVideoChunks(this.record.recordingId, ss)
      }
      videoSettled(ss) {
        this.landedVideo.delete(ss), this.journal.removeVideo(this.record.recordingId, ss)
      }
      telemetryLanded(ss, ds, xs, fs) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ss,
          startMs: xs,
          endMs: fs,
          bytes: ds,
          landed: !0
        })
      }
      telemetrySettled(ss) {
        this.journal.removeTelemetry(this.record.recordingId, ss)
      }
      domQueued(ss, ds, xs, fs) {
        var Bs;
        this.record.nextDomSequence = Math.max(null !== (Bs = this.record.nextDomSequence) && void 0 !== Bs ? Bs : 0, ss + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: ss,
          chunk: xs,
          bytes: ds
        }, fs)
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
      domLanded(ss, ds) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: ss,
          chunk: ds,
          bytes: null
        })
      }
      domSettled(ss) {
        this.journal.removeDom(this.record.recordingId, ss)
      }
      setMarker() {
        Qs.i.setItem(Jj.l, !0)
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
    class Yj {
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
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), ss.persisted || this.deps.releaseJoined()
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
            sequence: ds,
            meta: xs
          } = ss;
          return "telemetry" === xs.type ? [{
            sequence: ds,
            startMs: xs.startMs,
            endMs: xs.endMs
          }] : []
        }))
      }
    }
    var Xj = xs(38859),
      rj = xs.n(Xj);

    function Ej() {
      return rj()('/*! For license information please see sessionReplayVideo.worker.695cee7a.worker.js.LICENSE.txt */\n(()=>{var ss={16:()=>{}},ds={};function xs(fs){var Bs=ds[fs];if(void 0!==Bs)return Bs.exports;var Gs=ds[fs]={exports:{}};return ss[fs](Gs,Gs.exports,xs),Gs.exports}(()=>{var ss,ds=Object.getPrototypeOf?ss=>Object.getPrototypeOf(ss):ss=>ss.__proto__;xs.t=function(fs,Bs){if(1&Bs&&(fs=this(fs)),8&Bs)return fs;if("object"===typeof fs&&fs){if(4&Bs&&fs.__esModule)return fs;if(16&Bs&&"function"===typeof fs.then)return fs}var Gs=Object.create(null);xs.r(Gs);var Ys={};ss=ss||[null,ds({}),ds([]),ds(ds)];for(var Xs=2&Bs&&fs;"object"==typeof Xs&&!~ss.indexOf(Xs);Xs=ds(Xs))Object.getOwnPropertyNames(Xs).forEach((ss=>Ys[ss]=()=>fs[ss]));return Ys.default=()=>fs,xs.d(Gs,Ys),Gs}})(),xs.d=(ss,ds)=>{for(var fs in ds)xs.o(ds,fs)&&!xs.o(ss,fs)&&Object.defineProperty(ss,fs,{enumerable:!0,get:ds[fs]})},xs.o=(ss,ds)=>Object.prototype.hasOwnProperty.call(ss,ds),xs.r=ss=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ss,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ss,"__esModule",{value:!0})};const fs="bloxdSessionReplayTails";const Bs=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"];function Gs(ss){return new Promise(((ds,xs)=>{ss.onsuccess=()=>{ds(ss.result)},ss.onerror=()=>{xs(ss.error)}}))}function Ys(ss){return new Promise(((ds,xs)=>{ss.oncomplete=()=>{ds()},ss.onerror=()=>{xs(ss.error)},ss.onabort=()=>{var ds;xs(null!==(ds=ss.error)&&void 0!==ds?ds:new Error("IndexedDB transaction aborted"))}}))}function Xs(ss){return IDBKeyRange.bound([ss],[ss,[]])}function rs(ss,ds){return IDBKeyRange.bound([ss,ds],[ss,ds,[]])}class Es{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(ss){this.write(["recordings"],(ds=>{ds.objectStore("recordings").put(ss)}))}putVideoSequence(ss,ds,xs){this.write(["recordings","videoSequences"],(fs=>{fs.objectStore("recordings").put(ss),fs.objectStore("videoSequences").put({recordingId:ss.recordingId,segmentId:ds,sequence:xs})}))}appendVideo(ss,ds){this.write(["videoHeaders","videoChunks"],(xs=>{xs.objectStore("videoHeaders").put(ss);const fs=xs.objectStore("videoChunks");for(const ss of ds)fs.put(ss)}))}putVideoProgress(ss,ds){this.write(["videoProgress","videoChunks"],(xs=>{if(xs.objectStore("videoProgress").put(ss),ds>0){const{recordingId:fs,segmentId:Bs}=ss;xs.objectStore("videoChunks").delete(IDBKeyRange.bound([fs,Bs,0],[fs,Bs,ds],!1,!0))}}))}removeVideoChunks(ss,ds){this.write(["videoChunks"],(xs=>{xs.objectStore("videoChunks").delete(rs(ss,ds))}))}removeVideo(ss,ds){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(xs=>{xs.objectStore("videoHeaders").delete([ss,ds]),xs.objectStore("videoChunks").delete(rs(ss,ds)),xs.objectStore("videoSequences").delete([ss,ds]),xs.objectStore("videoProgress").delete([ss,ds])}))}putTelemetry(ss){this.write(["telemetry"],(ds=>{ds.objectStore("telemetry").put(ss)}))}removeTelemetry(ss,ds){this.write(["telemetry"],(xs=>{xs.objectStore("telemetry").delete([ss,ds])}))}putDom(ss){this.write(["dom"],(ds=>{ds.objectStore("dom").put(ss)}))}queueDom(ss,ds,xs){this.write(["recordings","dom","domTail"],(fs=>{fs.objectStore("recordings").put(ss),fs.objectStore("dom").put(ds),fs.objectStore("domTail").delete(rs(ds.recordingId,xs))}),(fs=>{console.warn(`Session replay couldn\'t journal page recording chunk ${ds.sequence}; a closing tab may lose it.`,fs),this.write(["recordings","domTail"],(fs=>{fs.objectStore("recordings").put(ss),fs.objectStore("domTail").delete(rs(ds.recordingId,xs))}))}))}putDomTail(ss){this.tailRecordings.add(ss.recordingId),this.write(["domTail"],(ds=>{ds.objectStore("domTail").put(ss)}))}removeDomTail(ss,ds){this.write(["domTail"],(xs=>{xs.objectStore("domTail").delete(rs(ss,ds))}))}removeDom(ss,ds){this.write(["dom"],(xs=>{xs.objectStore("dom").delete([ss,ds])}))}async listRecordings(){const ss=await this.open();return await Gs(ss.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(ss){const ds=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"],"readonly"),xs=Xs(ss.recordingId),fs=ss=>Gs(ds.objectStore(ss).getAll(xs)),[Bs,Ys,rs,Es,qs,Ns,Ks]=await Promise.all([fs("videoHeaders"),fs("videoChunks"),fs("videoSequences"),fs("videoProgress"),fs("telemetry"),fs("dom"),fs("domTail")]);return{recording:ss,telemetry:qs,dom:Ns,domTails:Ks,video:Bs.map((ss=>{var ds,xs,fs;return{header:ss,sequence:null!==(ds=null===(xs=rs.find((ds=>ds.segmentId===ss.segmentId)))||void 0===xs?void 0:xs.sequence)&&void 0!==ds?ds:null,progress:null!==(fs=Es.find((ds=>ds.segmentId===ss.segmentId)))&&void 0!==fs?fs:null,chunks:Ys.filter((ds=>ds.segmentId===ss.segmentId))}}))}}async deleteRecording(ss){const ds=(await this.open()).transaction([...Bs],"readwrite");ds.objectStore("recordings").delete(ss);for(const xs of Bs.slice(1))ds.objectStore(xs).delete(Xs(ss));await Ys(ds)}async forgetSent(ss,ds){const xs=(await this.open()).transaction([...Bs],"readwrite"),{recordingId:fs}=ss;xs.objectStore("recordings").put(ss);for(const Bs of ds.videoSegmentIds)xs.objectStore("videoHeaders").delete([fs,Bs]),xs.objectStore("videoChunks").delete(rs(fs,Bs)),xs.objectStore("videoSequences").delete([fs,Bs]),xs.objectStore("videoProgress").delete([fs,Bs]);for(const Bs of ds.telemetrySequences)xs.objectStore("telemetry").delete([fs,Bs]);for(const Bs of ds.domSequences)xs.objectStore("dom").delete([fs,Bs]);for(const Bs of ds.domTailChunks)xs.objectStore("domTail").delete(rs(fs,Bs));await Ys(xs)}write(ss,ds){let xs=arguments.length>2&&void 0!==arguments[2]?arguments[2]:ss=>{this.fail(ss)};if(this.failed)return;const fs=fs=>{try{var Bs;const Gs=fs.transaction(ss,"readwrite");ds(Gs),null===(Bs=Gs.commit)||void 0===Bs||Bs.call(Gs),Ys(Gs).catch(xs)}catch(Gs){xs(Gs)}};null===this.db?this.open().then(fs,(ss=>{this.fail(ss)})):fs(this.db)}fail(ss){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",ss),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const ss=ss=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",ss)};try{const ds=this.db.transaction(["domTail"],"readwrite");for(const ss of this.tailRecordings)ds.objectStore("domTail").delete(Xs(ss));Ys(ds).catch(ss)}catch(ds){ss(ds)}}open(){return this.opening??=new Promise(((ss,ds)=>{const xs=indexedDB.open(fs,4);xs.onupgradeneeded=ss=>{const ds=xs.result;ss.oldVersion<1&&(ds.createObjectStore("recordings",{keyPath:"recordingId"}),ds.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),ds.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),ds.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),ds.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),ss.oldVersion<2&&ds.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),ss.oldVersion<3&&ds.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),ds.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]})};let Bs=!1;xs.onblocked=()=>{Bs=!0,ds(new Error("An older tab holds the upload journal at an earlier version"))},xs.onsuccess=()=>{Bs?xs.result.close():(this.db=xs.result,this.db.onversionchange=()=>{var ss;this.dropTails(),null===(ss=this.db)||void 0===ss||ss.close(),this.db=null,this.opening=null},ss(xs.result))},xs.onerror=()=>{ds(xs.error)}})),this.opening}}const qs=.56,Ns=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:qs},{fpsScale:.5,areaScale:qs},{fpsScale:1/3,areaScale:qs},{fpsScale:1/6,areaScale:qs},{fpsScale:0,areaScale:qs}];function Ks(ss,ds){const{maxFps:xs,maxMacroblocks:fs}=ss;return{maxFps:Math.max(Math.min(2,xs),Math.round(xs*ds.fpsScale)),maxMacroblocks:Math.max(Math.min(510,fs),Math.floor(fs*ds.areaScale))}}class ws{constructor(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Ns.length-1;this.lowestLevel=ss,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return Ns[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(ss){this.firstSampleMs??=ss.nowMs;const ds=null!==ss.pingMs&&ss.pingMs>300,xs=ss.nowMs-this.firstSampleMs>=3e4;xs&&(null!==ss.gameFps&&ss.gameFps<24||ds)?this.gameStrugglingSinceMs??=ss.nowMs:this.gameStrugglingSinceMs=null,xs&&ss.encoderBackpressureDrops>0?this.backpressureSinceMs??=ss.nowMs:this.backpressureSinceMs=null;const fs=null!==this.backpressureSinceMs&&ss.nowMs-this.backpressureSinceMs>=3e3,Bs=fs||null!==this.gameStrugglingSinceMs&&ss.nowMs-this.gameStrugglingSinceMs>=1e4,Gs=this.steppedDownForGameFps?45:24,Ys=0===ss.encoderBackpressureDrops&&!ds&&(null===ss.gameFps||ss.gameFps>=Gs);return Bs?(this.healthySinceMs=null,this.level<this.lowestLevel&&ss.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=ss.nowMs,this.lastChangeReason=fs?"encoderBackpressure":ds?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):Ys&&0!==this.level?(this.healthySinceMs??=ss.nowMs,ss.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=ss.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function Ls(ss,ds){return ss.width===ds.width&&ss.height===ds.height}function Vs(ss){return Math.max(2,2*Math.floor(ss/2))}function Fs(ss){return Math.ceil(ss.width/16)*Math.ceil(ss.height/16)}function is(ss,ds,xs){const fs=ss.bitrate*Fs(ds)/ss.maxMacroblocks;return xs*Math.min(ss.bitrate,Math.max(ss.minBitrate,fs/xs))}class Os{constructor(ss){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/ss}setMaxFps(ss){const ds=1e3/ss;this.nextDueMs+=ds-this.intervalMs,this.intervalMs=ds}shouldKeep(ss){return!(ss<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=ss-this.nextDueMs>this.intervalMs?ss+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const ps=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],us=["variable","constant"],gs=["realtime","quality"],es=["quality","realtime"];class Rs{constructor(){this.canvas=null,this.context=null}scale(ss,ds){if(ss.displayWidth===ds.width&&ss.displayHeight===ds.height)return ss;return this.contextFor(ds).drawImage(ss,0,0,ds.width,ds.height),new VideoFrame(this.canvas,{timestamp:ss.timestamp,alpha:"discard"})}contextFor(ss){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(ss.width,ss.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===ss.width&&this.canvas.height===ss.height||(this.canvas.width=ss.width,this.canvas.height=ss.height),this.context}}const Ss=[...[.7,.6,.5,.42,.35].map((ss=>({width:640,quality:ss}))),{width:480,quality:.35},{width:360,quality:.35}],bs=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class Ws{constructor(ss,ds){this.steps=ss,this.targetBytes=ds,this.index=0}get step(){return this.steps[this.index]}record(ss){ss>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):ss<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class cs{constructor(ss){this.post=ss,this.full=new Ws(Ss,28e3),this.small=new Ws(bs,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(ss,ds){if(!(this.failed||this.encoding||ss.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=ss.timestamp;try{const xs=Hs(ss,ss.displayWidth,ss.displayHeight,this.full.step.width),fs=Hs(xs,xs.width,xs.height,this.small.step.width);this.encoding=!0,this.encode(xs,fs,ds).finally((()=>{this.encoding=!1}))}catch(xs){this.fail(xs)}}}async encode(ss,ds,xs){try{const[fs,Bs]=await Promise.all([ss.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),ds.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(fs.size),this.small.record(Bs.size);const Gs=await fs.arrayBuffer(),Ys=Bs.size<=8192?await Bs.arrayBuffer():null;this.post({type:"still",bytes:Gs,small:Ys,atMs:xs},null===Ys?[Gs]:[Gs,Ys])}catch(fs){this.fail(fs)}}fail(ss){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",ss)}}function Hs(ss,ds,xs,fs){const Bs=Math.min(fs,ds),Gs=Math.max(1,Math.round(xs*Bs/ds)),Ys=new OffscreenCanvas(Bs,Gs),Xs=Ys.getContext("2d");if(null===Xs)throw new Error("no 2D context");return Xs.drawImage(ss,0,0,Bs,Gs),Ys}let vs=Date.now()-performance.now();function Us(){const ss=performance.now(),ds=Date.now();return Math.abs(ds-(ss+vs))>20&&(vs=ds-ss),ss+vs}function Ts(ss){if(!ss)throw new Error("Assertion failed.")}const ys=Math.PI/180,Zs=(Math.PI,[1,0,0,0,1,0,0,0,1]),Cs=ss=>{const ds=ss*ys,xs=Math.round(Math.cos(ds)),fs=Math.round(Math.sin(ds));return[xs,fs,0,-fs,xs,0,0,0,1]},As=(ss,ds)=>[1,0,0,0,1,0,ss,ds,1],zs=(ss,ds)=>{const xs=new Array(9);for(let fs=0;fs<3;fs++)for(let Bs=0;Bs<3;Bs++)xs[3*fs+Bs]=ss[3*fs]*ds[Bs]+ss[3*fs+1]*ds[3+Bs]+ss[3*fs+2]*ds[6+Bs];return xs},as=ss=>ss&&ss[ss.length-1],ls=ss=>ss>=0&&ss<2**32,os=ss=>{let ds=0;for(;0===ss.readBits(1)&&ds<32;)ds++;if(ds>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<ds)-1+ss.readBits(ds)},ms=ss=>{const ds=os(ss);return 0===(1&ds)?-(ds>>1):ds+1>>1},Is=ss=>ss.constructor===Uint8Array?ss:ArrayBuffer.isView(ss)?new Uint8Array(ss.buffer,ss.byteOffset,ss.byteLength):new Uint8Array(ss),Qs=ss=>ss.constructor===DataView?ss:ArrayBuffer.isView(ss)?new DataView(ss.buffer,ss.byteOffset,ss.byteLength):new DataView(ss),ks="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const ds=new Uint8Array(3*ss.length);let xs=0;for(let fs=0;fs<ss.length;fs++){let Bs=ss.charCodeAt(fs);if(Bs<128)ds[xs++]=Bs;else if(Bs<2048)ds[xs++]=192|Bs>>6,ds[xs++]=128|63&Bs;else if(Bs<55296||Bs>57343)ds[xs++]=224|Bs>>12,ds[xs++]=128|Bs>>6&63,ds[xs++]=128|63&Bs;else{const Gs=fs+1<ss.length?ss.charCodeAt(fs+1):0;Bs<56320&&Gs>=56320&&Gs<=57343?(Bs=65536+(Bs-55296<<10)+(Gs-56320),fs++,ds[xs++]=240|Bs>>18,ds[xs++]=128|Bs>>12&63,ds[xs++]=128|Bs>>6&63,ds[xs++]=128|63&Bs):(ds[xs++]=239,ds[xs++]=191,ds[xs++]=189)}}return ds.slice(0,xs)}},Ps=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new ks),ns={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},Ms={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},ts={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},hs=ss=>!ss||null==ss.primaries&&null==ss.transfer&&null==ss.matrix&&null==ss.fullRange,Ds=ss=>ss instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&ss instanceof SharedArrayBuffer||ArrayBuffer.isView(ss);class sj{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let ss;const ds=new Promise((ds=>{let xs=!1;ss=()=>{xs||(ds(),this.pending--,xs=!0)}})),xs=this.currentPromise;return this.currentPromise=ds,this.pending++,await xs,ss}}const jj=()=>{let ss,ds;return{promise:new Promise(((xs,fs)=>{ss=xs,ds=fs})),resolve:ss,reject:ds}},dj=ss=>{throw new Error(`Unexpected value: ${ss}`)},xj=(ss,ds,xs,fs)=>{xs>>>=0,xs&=16777215,fs?(ss.setUint8(ds,255&xs),ss.setUint8(ds+1,xs>>>8&255),ss.setUint8(ds+2,xs>>>16&255)):(ss.setUint8(ds,xs>>>16&255),ss.setUint8(ds+1,xs>>>8&255),ss.setUint8(ds+2,255&xs))},fj="und",Jj=ss=>{let ds=0;for(;0!==ss;)ss&=ss-1,ds++;return ds},Bj=/^[a-z]{3}$/,Gj=1e6*(1+Number.EPSILON);const Yj=(async()=>{})().constructor,Xj=ss=>ss instanceof Yj||ss instanceof Promise||"function"===typeof ss?.then,rj=function*(ss){for(const ds in ss){const xs=ss[ds];void 0!==xs&&(yield{key:ds,value:xs})}},Ej=ss=>"number"===typeof ss&&!Number.isNaN(ss),qj=ss=>{Ts(Number.isInteger(ss.num)),Ts(Number.isInteger(ss.den)),Ts(0!==ss.den);let ds=Math.abs(ss.num),xs=Math.abs(ss.den);for(;0!==xs;){const ss=ds%xs;ds=xs,xs=ss}const fs=ds||1;return{num:ss.num/fs,den:ss.den/fs}};new Map,new Map;const Nj=ss=>Array.isArray(ss)?ss:[ss];class Kj{constructor(){this._listeners=new Map}on(ss,ds,xs){this._listeners.has(ss)||this._listeners.set(ss,new Set);const fs={FE:ds,once:xs?.once??!1};return this._listeners.get(ss).add(fs),()=>{this._listeners.get(ss)?.delete(fs)}}_emit(){for(var ss=arguments.length,ds=new Array(ss),xs=0;xs<ss;xs++)ds[xs]=arguments[xs];const[fs,Bs]=ds,Gs=this._listeners.get(fs);if(Gs)for(const Xs of Gs){try{Xs.FE(Bs)}catch(Ys){console.error(Ys)}Xs.once&&Gs.delete(Xs)}}}const wj=ss=>null!==ss&&"object"===typeof ss&&Object.getPrototypeOf(ss)===Object.prototype&&Object.values(ss).every((ss=>"string"===typeof ss));class Lj{constructor(ss,ds){if(this.data=ss,this.mimeType=ds,!(ss instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof ds)throw new TypeError("mimeType must be a string.")}}class Vj{constructor(ss,ds,xs,fs){if(this.data=ss,this.mimeType=ds,this.name=xs,this.description=fs,!(ss instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==ds&&"string"!==typeof ds)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==xs&&"string"!==typeof xs)throw new TypeError("name, when provided, must be a string.");if(void 0!==fs&&"string"!==typeof fs)throw new TypeError("description, when provided, must be a string.")}}class Fj{constructor(ss){this.bytes=ss,this.pos=0}seekToByte(ss){this.pos=8*ss}readBit(){const ss=Math.floor(this.pos/8),ds=this.bytes[ss]??0,xs=7-(7&this.pos),fs=(ds&1<<xs)>>xs;return this.pos++,fs}readBits(ss){if(1===ss)return this.readBit();let ds=0;for(let xs=0;xs<ss;xs++)ds<<=1,ds|=this.readBit();return ds}writeBits(ss,ds){const xs=this.pos+ss;for(let fs=this.pos;fs<xs;fs++){const ss=Math.floor(fs/8);let Bs=this.bytes[ss];const Gs=7-(7&fs);Bs&=~(1<<Gs),Bs|=(ds&1<<xs-fs-1)>>xs-fs-1<<Gs,this.bytes[ss]=Bs}this.pos=xs}copyBits(ss,ds){let xs=0;for(;xs<ss-7;xs+=8)this.writeBits(8,ds.readBits(8));const fs=ss-xs;fs>0&&this.writeBits(fs,ds.readBits(fs))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const ss=this.pos/8,ds=this.bytes[ss]??0;return this.pos+=8,ds}skipBits(ss){this.pos+=ss}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const ss=new Fj(this.bytes);return ss.pos=this.pos,ss}}const ij=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Oj=[-1,1,2,3,4,5,6,8],pj=ss=>{const ds=5===ss.objectType||29===ss.objectType,xs=29===ss.objectType,fs=ds?ss.outputSampleRate/2:ss.outputSampleRate,Bs=xs?1:ss.outputNumberOfChannels,Gs=Oj.indexOf(Bs);if(-1===Gs)throw new TypeError(`Unsupported number of channels: ${ss.outputNumberOfChannels}`);let Ys=16;ss.objectType>=32&&(Ys+=6),15===ej(fs)&&(Ys+=24),ds&&(Ys+=9,15===ej(ss.outputSampleRate)&&(Ys+=24));const Xs=Math.ceil(Ys/8),rs=new Uint8Array(Xs),Es=new Fj(rs);return uj(Es,ss.objectType),gj(Es,fs),Es.writeBits(4,Gs),ds&&(gj(Es,ss.outputSampleRate),uj(Es,2)),Es.writeBits(3,0),rs},uj=(ss,ds)=>{ds<32?ss.writeBits(5,ds):(ss.writeBits(5,31),ss.writeBits(6,ds-32))},gj=(ss,ds)=>{const xs=ej(ds);ss.writeBits(4,xs),15===xs&&ss.writeBits(24,ds)},ej=ss=>{const ds=ij.indexOf(ss);return-1===ds?15:ds};var Rj;!function(ss){ss[ss.Silent=0]="Silent",ss[ss.Errors=1]="Errors",ss[ss.Warnings=2]="Warnings",ss[ss.Info=3]="Info"}(Rj||(Rj={}));class Sj{constructor(){}static get level(){return Sj._level}static set level(ss){if(ss!==Rj.Silent&&ss!==Rj.Errors&&ss!==Rj.Warnings&&ss!==Rj.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");Sj._level=ss}static get _emitter(){return Sj._emitterInstance??=new Kj}static on(ss,ds,xs){return Sj._emitter.on(ss,ds,xs)}static _error(){for(var ss=arguments.length,ds=new Array(ss),xs=0;xs<ss;xs++)ds[xs]=arguments[xs];Sj._emitter._emit("error",ds),Sj._level>=Rj.Errors&&console.error(...ds)}static _warn(){for(var ss=arguments.length,ds=new Array(ss),xs=0;xs<ss;xs++)ds[xs]=arguments[xs];Sj._emitter._emit("warn",ds),Sj._level>=Rj.Warnings&&console.warn(...ds)}static _info(){for(var ss=arguments.length,ds=new Array(ss),xs=0;xs<ss;xs++)ds[xs]=arguments[xs];Sj._emitter._emit("info",ds),Sj._level>=Rj.Info&&console.info(...ds)}}Sj._level=Rj.Info,Sj._emitterInstance=null;const bj=[48e3,44100,32e3],Wj=[24e3,22050,16e3],cj="Mediabunny v1.61.3";var Hj,vj;!function(ss){ss[ss.NON_IDR_SLICE=1]="NON_IDR_SLICE",ss[ss.SLICE_DPA=2]="SLICE_DPA",ss[ss.SLICE_DPB=3]="SLICE_DPB",ss[ss.SLICE_DPC=4]="SLICE_DPC",ss[ss.IDR=5]="IDR",ss[ss.SEI=6]="SEI",ss[ss.SPS=7]="SPS",ss[ss.PPS=8]="PPS",ss[ss.AUD=9]="AUD",ss[ss.SPS_EXT=13]="SPS_EXT"}(Hj||(Hj={})),function(ss){ss[ss.RASL_N=8]="RASL_N",ss[ss.RASL_R=9]="RASL_R",ss[ss.BLA_W_LP=16]="BLA_W_LP",ss[ss.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",ss[ss.VPS_NUT=32]="VPS_NUT",ss[ss.SPS_NUT=33]="SPS_NUT",ss[ss.PPS_NUT=34]="PPS_NUT",ss[ss.AUD_NUT=35]="AUD_NUT",ss[ss.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",ss[ss.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(vj||(vj={}));const Uj=function*(ss){let ds=0,xs=-1;for(;ds<ss.length-2;){const fs=ss.indexOf(0,ds);if(-1===fs||fs>=ss.length-2)break;ds=fs;let Bs=0;ds+3<ss.length&&0===ss[ds+1]&&0===ss[ds+2]&&1===ss[ds+3]?Bs=4:0===ss[ds+1]&&1===ss[ds+2]&&(Bs=3),0!==Bs?(-1!==xs&&ds>xs&&(yield{offset:xs,length:ds-xs}),xs=ds+Bs,ds=xs):ds++}-1!==xs&&xs<ss.length&&(yield{offset:xs,length:ss.length-xs})},Tj=ss=>31&ss,yj=ss=>{const ds=[],xs=ss.length;for(let fs=0;fs<xs;fs++)fs+2<xs&&0===ss[fs]&&0===ss[fs+1]&&3===ss[fs+2]?(ds.push(0,0),fs+=2):ds.push(ss[fs]);return new Uint8Array(ds)},Zj=(new Uint8Array([0,0,0,1]),(ss,ds)=>{const xs=ss.reduce(((ss,xs)=>ss+ds+xs.byteLength),0),fs=new Uint8Array(xs);let Bs=0;for(const Gs of ss){const ss=new DataView(fs.buffer,fs.byteOffset,fs.byteLength);switch(ds){case 1:ss.setUint8(Bs,Gs.byteLength);break;case 2:ss.setUint16(Bs,Gs.byteLength,!1);break;case 3:xj(ss,Bs,Gs.byteLength,!1);break;case 4:ss.setUint32(Bs,Gs.byteLength,!1)}Bs+=ds,fs.set(Gs,Bs),Bs+=Gs.byteLength}return fs}),Cj=ss=>{try{const ds=[],xs=[],fs=[];for(const Xs of Uj(ss)){const Bs=ss.subarray(Xs.offset,Xs.offset+Xs.length),Gs=Tj(Bs[0]);Gs===Hj.SPS?ds.push(Bs):Gs===Hj.PPS?xs.push(Bs):Gs===Hj.SPS_EXT&&fs.push(Bs)}if(0===ds.length)return null;if(0===xs.length)return null;const Bs=ds[0],Gs=zj(Bs);Ts(null!==Gs);const Ys=100===Gs.profileIdc||110===Gs.profileIdc||122===Gs.profileIdc||144===Gs.profileIdc;return{configurationVersion:1,avcProfileIndication:Gs.profileIdc,profileCompatibility:Gs.constraintFlags,avcLevelIndication:Gs.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:ds,pictureParameterSets:xs,chromaFormat:Ys?Gs.chromaFormatIdc:null,bitDepthLumaMinus8:Ys?Gs.bitDepthLumaMinus8:null,bitDepthChromaMinus8:Ys?Gs.bitDepthChromaMinus8:null,sequenceParameterSetExt:Ys?fs:null}}catch(ds){return Sj._error("Error building AVC Decoder Configuration Record:",ds),null}},Aj={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},zj=ss=>{try{const ds=yj(ss),xs=new Fj(ds);xs.skipBits(1),xs.skipBits(2);if(7!==xs.readBits(5))return null;const fs=xs.readAlignedByte(),Bs=xs.readAlignedByte(),Gs=xs.readAlignedByte();os(xs);let Ys=1,Xs=0,rs=0,Es=0;if(100===fs||110===fs||122===fs||244===fs||44===fs||83===fs||86===fs||118===fs||128===fs){Ys=os(xs),3===Ys&&(Es=xs.readBits(1)),Xs=os(xs),rs=os(xs),xs.skipBits(1);if(xs.readBits(1))for(let ss=0;ss<(3!==Ys?8:12);ss++){if(xs.readBits(1)){const ds=ss<6?16:64;let fs=8,Bs=8;for(let ss=0;ss<ds;ss++){if(0!==Bs){Bs=(fs+ms(xs)+256)%256}fs=0===Bs?fs:Bs}}}}os(xs);const qs=os(xs);if(0===qs)os(xs);else if(1===qs){xs.skipBits(1),ms(xs),ms(xs);const ss=os(xs);for(let ds=0;ds<ss;ds++)ms(xs)}os(xs),xs.skipBits(1);const Ns=os(xs),Ks=os(xs),ws=16*(Ns+1),Ls=16*(Ks+1);let Vs=ws,Fs=Ls;const is=xs.readBits(1);is||xs.skipBits(1),xs.skipBits(1);if(xs.readBits(1)){const ss=os(xs),ds=os(xs),fs=os(xs),Bs=os(xs);let Gs,Xs;if(0===(0===Es?Ys:0))Gs=1,Xs=2-is;else{Gs=3===Ys?1:2,Xs=(1===Ys?2:1)*(2-is)}Vs-=Gs*(ss+ds),Fs-=Xs*(fs+Bs)}let Os=2,ps=2,us=2,gs=0,es={num:1,den:1},Rs=null,Ss=null,bs=null,Ws=null;const cs=xs.pos;if(xs.readBits(1)){if(xs.readBits(1)){const ss=xs.readBits(8);if(255===ss)es={num:xs.readBits(16),den:xs.readBits(16)};else{const ds=Aj[ss];ds&&(es=ds)}}xs.readBits(1)&&xs.skipBits(1);if(xs.readBits(1)){xs.skipBits(3),gs=xs.readBits(1);xs.readBits(1)&&(Os=xs.readBits(8),ps=xs.readBits(8),us=xs.readBits(8))}xs.readBits(1)&&(os(xs),os(xs));xs.readBits(1)&&(xs.skipBits(32),xs.skipBits(32),xs.skipBits(1));const ss=xs.readBits(1);ss&&aj(xs);const ds=xs.readBits(1);ds&&aj(xs),(ss||ds)&&xs.skipBits(1),xs.skipBits(1),bs=xs.pos,Ws=xs.readBits(1),Ws&&(xs.skipBits(1),os(xs),os(xs),os(xs),os(xs),Rs=os(xs),Ss=os(xs))}if(null===Rs){Ts(null===Ss);if(44!==fs&&86!==fs&&100!==fs&&110!==fs&&122!==fs&&244!==fs||!(16&Bs)){const ss=Ns+1,ds=(2-is)*(Ks+1),xs=Fd.find((ss=>ss.level>=Gs))??as(Fd),fs=Math.min(Math.floor(xs.maxDpbMbs/(ss*ds)),16);Rs=fs,Ss=fs}else Rs=0,Ss=0}return Ts(null!==Ss),{emulationUnpreventedBytes:ds,profileIdc:fs,constraintFlags:Bs,levelIdc:Gs,frameMbsOnlyFlag:is,chromaFormatIdc:Ys,bitDepthLumaMinus8:Xs,bitDepthChromaMinus8:rs,codedWidth:ws,codedHeight:Ls,displayWidth:Vs,displayHeight:Fs,pixelAspectRatio:es,colourPrimaries:Os,matrixCoefficients:us,transferCharacteristics:ps,fullRangeFlag:gs,numReorderFrames:Rs,maxDecFrameBuffering:Ss,vuiParametersFlagBitOffset:cs,bitstreamRestrictionFlagBitOffset:bs,bitstreamRestrictionFlag:Ws}}catch(ds){return Sj._error("Error parsing AVC SPS:",ds),null}},aj=ss=>{const ds=os(ss);ss.skipBits(4),ss.skipBits(4);for(let xs=0;xs<=ds;xs++)os(ss),os(ss),ss.skipBits(1);ss.skipBits(5),ss.skipBits(5),ss.skipBits(5),ss.skipBits(5)},lj=ss=>ss>>1&63,oj=ss=>{try{const ds=[],xs=[],fs=[],Bs=[];for(const rs of Uj(ss)){const Gs=ss.subarray(rs.offset,rs.offset+rs.length),Ys=lj(Gs[0]);Ys===vj.VPS_NUT?ds.push(Gs):Ys===vj.SPS_NUT?xs.push(Gs):Ys===vj.PPS_NUT?fs.push(Gs):Ys!==vj.PREFIX_SEI_NUT&&Ys!==vj.SUFFIX_SEI_NUT||Bs.push(Gs)}if(0===xs.length||0===fs.length)return null;const Gs=(ss=>{try{const ds=new Fj(yj(ss));ds.skipBits(16),ds.readBits(4);const xs=ds.readBits(3),fs=ds.readBits(1),{general_profile_space:Bs,general_tier_flag:Gs,general_profile_idc:Ys,general_profile_compatibility_flags:Xs,general_constraint_indicator_flags:rs,general_level_idc:Es}=mj(ds,xs);os(ds);const qs=os(ds);let Ns=0;3===qs&&(Ns=ds.readBits(1));const Ks=os(ds),ws=os(ds);let Ls=Ks,Vs=ws;if(ds.readBits(1)){const ss=os(ds),xs=os(ds),fs=os(ds),Bs=os(ds);let Gs=1,Ys=1;const Xs=0===Ns?qs:0;1===Xs?(Gs=2,Ys=2):2===Xs&&(Gs=2,Ys=1),Ls-=(ss+xs)*Gs,Vs-=(fs+Bs)*Ys}const Fs=os(ds),is=os(ds);os(ds);const Os=ds.readBits(1);let ps=0;for(let ss=Os?0:xs;ss<=xs;ss++)os(ds),ps=os(ds),os(ds);os(ds),os(ds),os(ds),os(ds),os(ds),os(ds),ds.readBits(1)&&ds.readBits(1)&&Ij(ds),ds.skipBits(1),ds.skipBits(1),ds.readBits(1)&&(ds.skipBits(4),ds.skipBits(4),os(ds),os(ds),ds.skipBits(1));const us=os(ds);if(Qj(ds,us),ds.readBits(1)){const ss=os(ds);for(let xs=0;xs<ss;xs++)os(ds),ds.skipBits(1)}ds.skipBits(1),ds.skipBits(1);let gs=2,es=2,Rs=2,Ss=0,bs=0,Ws={num:1,den:1};if(ds.readBits(1)){const ss=Pj(ds,xs);Ws=ss.pixelAspectRatio,gs=ss.colourPrimaries,es=ss.transferCharacteristics,Rs=ss.matrixCoefficients,Ss=ss.fullRangeFlag,bs=ss.minSpatialSegmentationIdc}return{displayWidth:Ls,displayHeight:Vs,pixelAspectRatio:Ws,colourPrimaries:gs,transferCharacteristics:es,matrixCoefficients:Rs,fullRangeFlag:Ss,maxDecFrameBuffering:ps+1,spsMaxSubLayersMinus1:xs,spsTemporalIdNestingFlag:fs,generalProfileSpace:Bs,generalTierFlag:Gs,generalProfileIdc:Ys,generalProfileCompatibilityFlags:Xs,generalConstraintIndicatorFlags:rs,generalLevelIdc:Es,chromaFormatIdc:qs,bitDepthLumaMinus8:Fs,bitDepthChromaMinus8:is,minSpatialSegmentationIdc:bs}}catch(ds){return Sj._error("Error parsing HEVC SPS:",ds),null}})(xs[0]);if(!Gs)return null;let Ys=0;if(fs.length>0){const ss=fs[0],ds=new Fj(yj(ss));ds.skipBits(16),os(ds),os(ds),ds.skipBits(1),ds.skipBits(1),ds.skipBits(3),ds.skipBits(1),ds.skipBits(1),os(ds),os(ds),ms(ds),ds.skipBits(1),ds.skipBits(1),ds.readBits(1)&&os(ds),ms(ds),ms(ds),ds.skipBits(1),ds.skipBits(1),ds.skipBits(1),ds.skipBits(1);const xs=ds.readBits(1),Bs=ds.readBits(1);Ys=xs||Bs?xs&&!Bs?2:!xs&&Bs?3:0:0}const Xs=[...ds.length?[{arrayCompleteness:1,nalUnitType:vj.VPS_NUT,nalUnits:ds}]:[],...xs.length?[{arrayCompleteness:1,nalUnitType:vj.SPS_NUT,nalUnits:xs}]:[],...fs.length?[{arrayCompleteness:1,nalUnitType:vj.PPS_NUT,nalUnits:fs}]:[],...Bs.length?[{arrayCompleteness:1,nalUnitType:lj(Bs[0][0]),nalUnits:Bs}]:[]];return{configurationVersion:1,generalProfileSpace:Gs.generalProfileSpace,generalTierFlag:Gs.generalTierFlag,generalProfileIdc:Gs.generalProfileIdc,generalProfileCompatibilityFlags:Gs.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:Gs.generalConstraintIndicatorFlags,generalLevelIdc:Gs.generalLevelIdc,minSpatialSegmentationIdc:Gs.minSpatialSegmentationIdc,parallelismType:Ys,chromaFormatIdc:Gs.chromaFormatIdc,bitDepthLumaMinus8:Gs.bitDepthLumaMinus8,bitDepthChromaMinus8:Gs.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:Gs.spsMaxSubLayersMinus1+1,temporalIdNested:Gs.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:Xs}}catch(ds){return Sj._error("Error building HEVC Decoder Configuration Record:",ds),null}},mj=(ss,ds)=>{const xs=ss.readBits(2),fs=ss.readBits(1),Bs=ss.readBits(5);let Gs=0;for(let qs=0;qs<32;qs++)Gs=Gs<<1|ss.readBits(1);const Ys=new Uint8Array(6);for(let qs=0;qs<6;qs++)Ys[qs]=ss.readBits(8);const Xs=ss.readBits(8),rs=[],Es=[];for(let qs=0;qs<ds;qs++)rs.push(ss.readBits(1)),Es.push(ss.readBits(1));if(ds>0)for(let qs=ds;qs<8;qs++)ss.skipBits(2);for(let qs=0;qs<ds;qs++)rs[qs]&&ss.skipBits(88),Es[qs]&&ss.skipBits(8);return{general_profile_space:xs,general_tier_flag:fs,general_profile_idc:Bs,general_profile_compatibility_flags:Gs,general_constraint_indicator_flags:Ys,general_level_idc:Xs}},Ij=ss=>{for(let ds=0;ds<4;ds++)for(let xs=0;xs<(3===ds?2:6);xs++){if(ss.readBits(1)){const xs=Math.min(64,1<<4+(ds<<1));ds>1&&ms(ss);for(let ds=0;ds<xs;ds++)ms(ss)}else os(ss)}},Qj=(ss,ds)=>{const xs=[];for(let fs=0;fs<ds;fs++)xs[fs]=kj(ss,fs,ds,xs)},kj=(ss,ds,xs,fs)=>{let Bs=0,Gs=0,Ys=0;if(0!==ds&&(Gs=ss.readBits(1)),Gs){if(ds===xs){Ys=ds-(os(ss)+1)}else Ys=ds-1;ss.readBits(1),os(ss);const Gs=fs[Ys]??0;for(let ds=0;ds<=Gs;ds++){ss.readBits(1)||ss.readBits(1)}Bs=fs[Ys]}else{const ds=os(ss),xs=os(ss);for(let fs=0;fs<ds;fs++)os(ss),ss.readBits(1);for(let fs=0;fs<xs;fs++)os(ss),ss.readBits(1);Bs=ds+xs}return Bs},Pj=(ss,ds)=>{let xs=2,fs=2,Bs=2,Gs=0,Ys=0,Xs={num:1,den:1};if(ss.readBits(1)){const ds=ss.readBits(8);if(255===ds)Xs={num:ss.readBits(16),den:ss.readBits(16)};else{const ss=Aj[ds];ss&&(Xs=ss)}}return ss.readBits(1)&&ss.readBits(1),ss.readBits(1)&&(ss.readBits(3),Gs=ss.readBits(1),ss.readBits(1)&&(xs=ss.readBits(8),fs=ss.readBits(8),Bs=ss.readBits(8))),ss.readBits(1)&&(os(ss),os(ss)),ss.readBits(1),ss.readBits(1),ss.readBits(1),ss.readBits(1)&&(os(ss),os(ss),os(ss),os(ss)),ss.readBits(1)&&(ss.readBits(32),ss.readBits(32),ss.readBits(1)&&os(ss),ss.readBits(1)&&nj(ss,!0,ds)),ss.readBits(1)&&(ss.readBits(1),ss.readBits(1),ss.readBits(1),Ys=os(ss),os(ss),os(ss),os(ss),os(ss)),{pixelAspectRatio:Xs,colourPrimaries:xs,transferCharacteristics:fs,matrixCoefficients:Bs,fullRangeFlag:Gs,minSpatialSegmentationIdc:Ys}},nj=(ss,ds,xs)=>{let fs=!1,Bs=!1,Gs=!1;ds&&(fs=1===ss.readBits(1),Bs=1===ss.readBits(1),(fs||Bs)&&(Gs=1===ss.readBits(1),Gs&&(ss.readBits(8),ss.readBits(5),ss.readBits(1),ss.readBits(5)),ss.readBits(4),ss.readBits(4),Gs&&ss.readBits(4),ss.readBits(5),ss.readBits(5),ss.readBits(5)));for(let Ys=0;Ys<=xs;Ys++){let ds=!0;1===ss.readBits(1)||(ds=1===ss.readBits(1));let xs=!1;ds?os(ss):xs=1===ss.readBits(1);let Ys=1;if(!xs){Ys=os(ss)+1}fs&&Mj(ss,Ys,Gs),Bs&&Mj(ss,Ys,Gs)}},Mj=(ss,ds,xs)=>{for(let fs=0;fs<ds;fs++)os(ss),os(ss),xs&&(os(ss),os(ss)),ss.readBits(1)};var tj;!function(ss){ss[ss.audAllowed=0]="audAllowed",ss[ss.beforeFirstVcl=1]="beforeFirstVcl",ss[ss.afterFirstVcl=2]="afterFirstVcl",ss[ss.eoBitstreamAllowed=3]="eoBitstreamAllowed",ss[ss.noMoreDataAllowed=4]="noMoreDataAllowed"}(tj||(tj={}));const hj=ss=>{const ds=Qs(ss),xs=ds.getUint8(9),fs=ds.getUint16(10,!0),Bs=ds.getUint32(12,!0),Gs=ds.getInt16(16,!0),Ys=ds.getUint8(18);let Xs=null;return Ys&&(Xs=ss.subarray(19,21+xs)),{outputChannelCount:xs,preSkip:fs,inputSampleRate:Bs,outputGain:Gs,channelMappingFamily:Ys,channelMappingTable:Xs}};var Dj;!function(ss){ss[ss.STREAMINFO=0]="STREAMINFO",ss[ss.VORBIS_COMMENT=4]="VORBIS_COMMENT",ss[ss.PICTURE=6]="PICTURE"}(Dj||(Dj={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const sd=[1,2,3,6],jd=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],dd=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],xd=[16,16,20,20,0,24,24,0],fd=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Jd=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],Bd=[32e3,44100,48e3,0],Gd=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Yd=[512,1024,2048,4096],Xd=ss=>{const ds=rd(ss),xs=Qs(ss);let fs=ds?4*Math.ceil(ds.frameSize/4):0,Bs=null;for(;fs+4<=ss.length&&1683496997===xs.getUint32(fs);){const ds=Ed(ss.subarray(fs));if(!ds)break;Bs??=ds,fs+=ds.frameSize}if(ds)return{frameSize:Bs?fs:ds.frameSize,sampleRate:ds.sampleRate,numberOfChannels:ds.numberOfChannels,sampleCount:ds.sampleCount,channelLayout:ds.channelLayout,pcmResolution:ds.pcmResolution,bitRate:ds.bitRate,core:ds,hasExtensions:null!==Bs};if(!Bs?.asset)return null;const{asset:Gs}=Bs;return{frameSize:fs,sampleRate:Gs.sampleRate,numberOfChannels:Gs.numberOfChannels,sampleCount:Gs.sampleCount,channelLayout:Gs.channelLayout,pcmResolution:Gs.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},rd=ss=>{if(ss.length<18)return null;if(127!==ss[0]||254!==ss[1]||128!==ss[2]||1!==ss[3])return null;const ds=new Fj(ss);if(ds.skipBits(32),ds.skipBits(1),31!==ds.readBits(5))return null;const xs=ds.readBits(1),fs=ds.readBits(7)+1;if(fs%8!==0)return null;const Bs=ds.readBits(14)+1;if(Bs<96)return null;const Gs=ds.readBits(6);if(Gs>=fd.length)return null;const Ys=jd[ds.readBits(4)];if(0===Ys)return null;const Xs=dd[ds.readBits(5)];if(0!==ds.readBits(1))return null;ds.skipBits(4),ds.skipBits(5);const rs=ds.readBits(2);if(3===rs)return null;ds.skipBits(1),xs&&ds.skipBits(16),ds.skipBits(7);const Es=xd[ds.readBits(3)];if(0===Es)return null;const qs=0!==rs;return{frameSize:Bs,sampleRate:Ys,numberOfChannels:fd[Gs]+(qs?1:0),sampleCount:32*fs,channelLayout:Jd[Gs]|(qs?8:0),amode:Gs,lfePresent:qs,bitRate:Xs,pcmResolution:Es}},Ed=ss=>{if(ss.length<10)return null;if(100!==ss[0]||88!==ss[1]||32!==ss[2]||37!==ss[3])return null;const ds=new Fj(ss);ds.skipBits(32),ds.skipBits(8);const xs=ds.readBits(2),fs=ds.readBits(1),Bs=8+4*fs,Gs=16+4*fs;ds.skipBits(Bs);const Ys=ds.readBits(Gs)+1,Xs={frameSize:Ys,asset:null};if(!ds.readBits(1))return Xs;const rs=Bd[ds.readBits(2)],Es=512*(ds.readBits(3)+1);ds.readBits(1)&&ds.skipBits(36);const qs=ds.readBits(3)+1,Ns=ds.readBits(3)+1,Ks=[];for(let is=0;is<qs;is++)Ks.push(ds.readBits(xs+1));for(const is of Ks)ds.skipBits(8*Jj(is));if(ds.readBits(1)){ds.skipBits(2);const ss=ds.readBits(2)+1<<2,xs=ds.readBits(2)+1;ds.skipBits(xs*ss)}for(let is=0;is<Ns;is++)ds.skipBits(Gs);ds.skipBits(9),ds.skipBits(3),ds.readBits(1)&&ds.skipBits(4),ds.readBits(1)&&ds.skipBits(24),ds.readBits(1)&&ds.skipBits(8*(ds.readBits(10)+1));const ws=ds.readBits(5)+1,Ls=Gd[ds.readBits(4)],Vs=ds.readBits(8)+1;let Fs=0;if(ds.readBits(1)&&(Vs>2&&ds.skipBits(1),Vs>6&&ds.skipBits(1),ds.readBits(1))){const ss=ds.readBits(2)+1<<2;Fs=ds.readBits(ss)}return 0===rs||ds.getBitsLeft()<0?Xs:{frameSize:Ys,asset:{sampleRate:Ls,numberOfChannels:Vs,sampleCount:Math.round(Es*Ls/rs),channelLayout:Fs,pcmResolution:ws}}},qd=ss=>{const ds=new Uint8Array(20),xs=Qs(ds);xs.setUint32(0,ss.sampleRate),xs.setUint32(4,ss.bitRate),xs.setUint32(8,ss.bitRate),ds[12]=ss.pcmResolution;const fs=ss.core&&!ss.hasExtensions?1:0,Bs=new Fj(ds);return Bs.seekToByte(13),Bs.writeBits(2,Math.max(Yd.indexOf(ss.sampleCount),0)),Bs.writeBits(5,fs),Bs.writeBits(1,ss.core?.lfePresent?1:0),Bs.writeBits(6,ss.core?.amode??0),Bs.writeBits(14,ss.core?ss.core.frameSize-1:0),Bs.writeBits(1,0),Bs.writeBits(3,0),Bs.writeBits(16,ss.channelLayout),Bs.writeBits(1,0),Bs.writeBits(1,0),Bs.writeBits(1,0),Bs.writeBits(5,0),ds},Nd=["avc","hevc","vp9","av1","vp8","prores"],Kd=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],wd=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],Ld=[...wd,...Kd],Vd=["webvtt"],Fd=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],id=["ap4x","ap4h","apch","apcn","apcs","apco"],Od=["dtsc","dtsh","dtsl","dtse"],pd=ss=>{const ds=ss.split("."),xs=Number(ds[1]),fs=ds[2],Bs=(xs<<5)+Number(fs.slice(0,-1)),Gs="H"===fs.slice(-1)?1:0,Ys=Number(ds[3]);return[129,Bs,(Gs<<7)+((8===Ys?0:1)<<6)+((12===Ys?1:0)<<5)+((ds[4]?Number(ds[4]):0)<<4)+((ds[5]?Number(ds[5][0]):1)<<3)+((ds[5]?Number(ds[5][1]):1)<<2)+(ds[5]?Number(ds[5][2]):0),0]},ud=/^pcm-([usf])(\\d+)(be)?$/,gd=ss=>{if(Ts(Kd.includes(ss)),"ulaw"===ss)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===ss)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const ds=ud.exec(ss);let xs;Ts(ds),xs="u"===ds[1]?"unsigned":"s"===ds[1]?"signed":"float";return{dataType:xs,sampleSize:Number(ds[2])/8,littleEndian:"be"!==ds[3],silentValue:"pcm-u8"===ss?128:0}},ed=ss=>ss.startsWith("avc1")||ss.startsWith("avc3")?"avc":ss.startsWith("hev1")||ss.startsWith("hvc1")?"hevc":"vp8"===ss?"vp8":ss.startsWith("vp09")?"vp9":ss.startsWith("av01")?"av1":id.includes(ss)?"prores":"mp3"===ss||"mp4a.69"===ss||"mp4a.6B"===ss||"mp4a.6b"===ss||"mp4a.40.34"===ss?"mp3":ss.startsWith("mp4a.40.")||"mp4a.67"===ss?"aac":"opus"===ss||"Opus"===ss?"opus":"vorbis"===ss?"vorbis":"flac"===ss?"flac":"ac-3"===ss||"ac3"===ss?"ac3":"ec-3"===ss||"eac3"===ss?"eac3":Od.includes(ss)?"dts":"ulaw"===ss?"ulaw":"alaw"===ss?"alaw":ud.test(ss)?ss:"webvtt"===ss?"webvtt":null,Rd=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...id],Sd=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,bd=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,Wd=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,cd=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,Hd=(ss,ds)=>{if(!ss)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof ss)throw new TypeError("Video chunk metadata must be an object.");if(!ss.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof ss.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof ss.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!Rd.some((ds=>ss.decoderConfig.codec.startsWith(ds))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ss.decoderConfig.codedWidth)||ss.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(ss.decoderConfig.codedHeight)||ss.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==ss.decoderConfig.displayAspectWidth&&(!Number.isInteger(ss.decoderConfig.displayAspectWidth)||ss.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==ss.decoderConfig.displayAspectHeight&&(!Number.isInteger(ss.decoderConfig.displayAspectHeight)||ss.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==ss.decoderConfig.displayAspectWidth!==(void 0!==ss.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==ss.decoderConfig.description&&!Ds(ss.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==ss.decoderConfig.colorSpace){const{colorSpace:ds}=ss.decoderConfig;if("object"!==typeof ds)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const xs=Object.keys(ns);if(null!=ds.primaries&&!xs.includes(ds.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${xs.join(", ")}.`);const fs=Object.keys(Ms);if(null!=ds.transfer&&!fs.includes(ds.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${fs.join(", ")}.`);const Bs=Object.keys(ts);if(null!=ds.matrix&&!Bs.includes(ds.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Bs.join(", ")}.`);if(null!=ds.fullRange&&"boolean"!==typeof ds.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(ss.decoderConfig.codec.startsWith("avc1")||ss.decoderConfig.codec.startsWith("avc3")){if(!Sd.test(ss.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(ss.decoderConfig.codec.startsWith("hev1")||ss.decoderConfig.codec.startsWith("hvc1")){if(!bd.test(ss.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(ss.decoderConfig.codec.startsWith("vp8")){if("vp8"!==ss.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(ss.decoderConfig.codec.startsWith("vp09")){if(!Wd.test(ss.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(ss.decoderConfig.codec.startsWith("av01")){if(!cd.test(ss.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(id.some((ds=>ss.decoderConfig.codec.startsWith(ds)))&&!id.some((ds=>ss.decoderConfig.codec===ds)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${id.join(", ")}.`);if(null!==ds&&ed(ss.decoderConfig.codec)!==ds)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${ss.decoderConfig.codec}\' does not fit to the track codec \'${ds}\'.`)},vd=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],Ud=(ss,ds)=>{if(!ss)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof ss)throw new TypeError("Audio chunk metadata must be an object.");if(!ss.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof ss.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof ss.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!vd.some((ds=>ss.decoderConfig.codec.startsWith(ds))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ss.decoderConfig.sampleRate)||ss.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(ss.decoderConfig.numberOfChannels)||ss.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==ss.decoderConfig.description&&!Ds(ss.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(ss.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==ss.decoderConfig.codec&&"mp4a.6B"!==ss.decoderConfig.codec&&"mp4a.6b"!==ss.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(ss.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(ss.decoderConfig.codec.startsWith("mp3")||ss.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==ss.decoderConfig.codec&&"mp4a.69"!==ss.decoderConfig.codec&&"mp4a.6B"!==ss.decoderConfig.codec&&"mp4a.6b"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(ss.decoderConfig.codec.startsWith("opus")){if("opus"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(ss.decoderConfig.description&&ss.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(ss.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!ss.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(ss.decoderConfig.codec.startsWith("flac")){if("flac"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const ds=42;if(!ss.decoderConfig.description||ss.decoderConfig.description.byteLength<ds)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(ss.decoderConfig.codec.startsWith("ac-3")||ss.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(ss.decoderConfig.codec.startsWith("ec-3")||ss.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(ss.decoderConfig.codec.startsWith("dts")){if(!Od.includes(ss.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Od.join(", ")}.`)}else if((ss.decoderConfig.codec.startsWith("pcm")||ss.decoderConfig.codec.startsWith("ulaw")||ss.decoderConfig.codec.startsWith("alaw"))&&!Kd.includes(ss.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Kd.join(", ")}).`);if(null!==ds&&ed(ss.decoderConfig.codec)!==ds)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${ss.decoderConfig.codec}\' does not fit to the track codec \'${ds}\'.`)},Td=ss=>{if(!ss)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof ss)throw new TypeError("Subtitle metadata must be an object.");if(!ss.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof ss.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof ss.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var yd;!function(ss){ss[ss.FrameCount=1]="FrameCount",ss[ss.FileSize=2]="FileSize",ss[ss.Toc=4]="Toc"}(yd||(yd={}));class Zd{constructor(ss,ds,xs,fs,Bs){this.bytes=ss,this.view=ds,this.offset=xs,this.start=fs,this.end=Bs,this.bufferPos=fs-xs}static tempFromBytes(ss){return new Zd(ss,Qs(ss),0,0,ss.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(ss){this.bufferPos=ss-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(ss){this.bufferPos+=ss}slice(ss){let ds=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-ss;if(ss<this.start||ss+ds>this.end)throw new RangeError("Slicing outside of original slice.");return new Zd(this.bytes,this.view,this.offset,ss,ss+ds)}}const Cd=(ss,ds)=>{if(ss.filePos<ss.start||ss.filePos+ds>ss.end)throw new RangeError(`Tried reading [${ss.filePos}, ${ss.filePos+ds}), but slice is [${ss.start}, ${ss.end}). This is likely an internal error, please report it alongside the file that caused it.`)},Ad=(ss,ds)=>{Cd(ss,ds);const xs=ss.bytes.subarray(ss.bufferPos,ss.bufferPos+ds);return ss.bufferPos+=ds,xs};var zd,ld;!function(ss){ss[ss.Unsynchronisation=128]="Unsynchronisation",ss[ss.ExtendedHeader=64]="ExtendedHeader",ss[ss.ExperimentalIndicator=32]="ExperimentalIndicator",ss[ss.Footer=16]="Footer"}(zd||(zd={})),function(ss){ss[ss.ISO_8859_1=0]="ISO_8859_1",ss[ss.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",ss[ss.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",ss[ss.UTF_8=3]="UTF_8"}(ld||(ld={}));class od{constructor(ss){this.mutex=new sj,this.trackTimestampInfo=new WeakMap,this.output=ss}onTrackClose(ss){}validateTimestamp(ss,ds,xs){let fs=this.trackTimestampInfo.get(ss);if(fs){if(xs&&(fs.maxTimestampBeforeLastKeyPacket=fs.maxTimestamp),null!==fs.maxTimestampBeforeLastKeyPacket&&ds<fs.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${ds}s, but largest timestamp is ${fs.maxTimestampBeforeLastKeyPacket}s.`);fs.maxTimestamp=Math.max(fs.maxTimestamp,ds)}else{if(!xs)throw new Error("First packet must be a key packet.");fs={maxTimestamp:ds,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(ss,fs)}}}const md=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const Id=ss=>{const ds=Math.floor(ss/36e5),xs=Math.floor(ss%36e5/6e4),fs=Math.floor(ss%6e4/1e3),Bs=ss%1e3;return ds.toString().padStart(2,"0")+":"+xs.toString().padStart(2,"0")+":"+fs.toString().padStart(2,"0")+"."+Bs.toString().padStart(3,"0")};class Qd{constructor(ss){this.writer=ss,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(ss){this.helperView.setUint32(0,ss,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(ss){this.helperView.setUint32(0,Math.floor(ss/2**32),!1),this.helperView.setUint32(4,ss,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(ss){for(let ds=0;ds<ss.length;ds++)this.helperView.setUint8(ds%8,ss.charCodeAt(ds)),ds%8===7&&this.writer.write(this.helper);ss.length%8!==0&&this.writer.write(this.helper.subarray(0,ss.length%8))}writeBox(ss){if(this.offsets.set(ss,this.writer.getPos()),ss.contents&&!ss.children)this.writeBoxHeader(ss,ss.size??ss.contents.byteLength+8),this.writer.write(ss.contents);else{const ds=this.writer.getPos();if(this.writeBoxHeader(ss,0),ss.contents&&this.writer.write(ss.contents),ss.children)for(const Bs of ss.children)Bs&&this.writeBox(Bs);const xs=this.writer.getPos(),fs=ss.size??xs-ds;this.writer.seek(ds),this.writeBoxHeader(ss,fs),this.writer.seek(xs)}}writeBoxHeader(ss,ds){this.writeU32(ss.largeSize?1:ds),this.writeAscii(ss.type),ss.largeSize&&this.writeU64(ds)}measureBoxHeader(ss){return 8+(ss.largeSize?8:0)}patchBox(ss){const ds=this.offsets.get(ss);Ts(void 0!==ds);const xs=this.writer.getPos();this.writer.seek(ds),this.writeBox(ss),this.writer.seek(xs)}measureBox(ss){if(ss.contents&&!ss.children){return this.measureBoxHeader(ss)+ss.contents.byteLength}{let ds=this.measureBoxHeader(ss);if(ss.contents&&(ds+=ss.contents.byteLength),ss.children)for(const xs of ss.children)xs&&(ds+=this.measureBox(xs));return ds}}}const kd=new Uint8Array(8),Pd=new DataView(kd.buffer),nd=ss=>[(ss%256+256)%256],Md=ss=>(Pd.setUint16(0,ss,!1),[kd[0],kd[1]]),td=ss=>(Pd.setInt16(0,ss,!1),[kd[0],kd[1]]),hd=ss=>(Pd.setUint32(0,ss,!1),[kd[1],kd[2],kd[3]]),Dd=ss=>(Pd.setUint32(0,ss,!1),[kd[0],kd[1],kd[2],kd[3]]),sx=ss=>(Pd.setInt32(0,ss,!1),[kd[0],kd[1],kd[2],kd[3]]),jx=ss=>(Pd.setUint32(0,Math.floor(ss/2**32),!1),Pd.setUint32(4,ss,!1),[kd[0],kd[1],kd[2],kd[3],kd[4],kd[5],kd[6],kd[7]]),dx=ss=>(Pd.setInt32(0,Math.floor(ss/2**32),!1),Pd.setUint32(4,ss,!1),[kd[0],kd[1],kd[2],kd[3],kd[4],kd[5],kd[6],kd[7]]),xx=ss=>(Pd.setInt16(0,256*ss,!1),[kd[0],kd[1]]),fx=ss=>(Pd.setInt32(0,65536*ss,!1),[kd[0],kd[1],kd[2],kd[3]]),Jx=ss=>(Pd.setInt32(0,2**30*ss,!1),[kd[0],kd[1],kd[2],kd[3]]),Bx=(ss,ds)=>{const xs=[];let fs=ss;do{let ss=127&fs;fs>>=7,xs.length>0&&(ss|=128),xs.push(ss),void 0!==ds&&ds--}while(fs>0||ds);return xs.reverse()},Gx=function(ss){let ds=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const xs=Array(ss.length).fill(null).map(((ds,xs)=>ss.charCodeAt(xs)));return ds&&xs.push(0),xs},Yx=ss=>[fx(ss[0]),fx(ss[1]),Jx(ss[2]),fx(ss[3]),fx(ss[4]),Jx(ss[5]),fx(ss[6]),fx(ss[7]),Jx(ss[8])],Xx=(ss,ds,xs)=>({type:ss,contents:ds&&new Uint8Array(ds.flat(10)),children:xs}),rx=(ss,ds,xs,fs,Bs)=>Xx(ss,[nd(ds),hd(xs),fs??[]],Bs),Ex=()=>Xx("styp",[Gx("iso5"),Dd(0),Gx("iso5"),Gx("iso6"),Gx("mp41"),Gx("cmfc"),Gx("dash")]),qx=(ss,ds)=>{const xs=Math.max(0,ss.minWrittenTimestamp);let fs=Math.max(0,ss.maxWrittenEndTimestamp-xs);return Number.isFinite(fs)||(fs=0),rx("sidx",1,0,[Dd(1),Dd(If),jx(kf(xs,If)),jx(0),Md(0),Md(1),Dd(2147483647&ds),Dd(kf(fs,If)),Dd(0)])},Nx=ss=>({type:"mdat",largeSize:ss}),Kx=ss=>Xx("moov",void 0,[wx(ss.creationTime,ss.trackDatas),...ss.trackDatas.map((ds=>Lx(ds,ss.creationTime))),ss.isFragmented?xf(ss.trackDatas):null,Vf(ss)]),wx=(ss,ds)=>{const xs=Math.max(0,...ds.map((ss=>Math.max(0,kf(Pf(ss),If)+kf(ss.startTimestampOffset??0,If))))),fs=Math.max(0,...ds.map((ss=>ss.track.id)))+1,Bs=!ls(ss)||!ls(xs),Gs=Bs?jx:Dd;return rx("mvhd",+Bs,0,[Gs(ss),Gs(ss),Dd(If),Gs(xs),fx(1),xx(1),Array(10).fill(0),Yx(Zs),Array(24).fill(0),Dd(fs)])},Lx=(ss,ds)=>{const xs=Qf(ss),fs=null!==ss.startTimestampOffset&&0!==ss.startTimestampOffset;return Xx("trak",void 0,[Vx(ss,ds),fs?Fx(ss):null,ix(ss,ds),void 0!==xs.name?Xx("udta",void 0,[Xx("name",[...Ps.encode(xs.name)])]):null])},Vx=(ss,ds)=>{const xs=Math.max(0,kf(Pf(ss),If)+kf(ss.startTimestampOffset??0,If)),fs=!ls(ds)||!ls(xs),Bs=fs?jx:Dd;let Gs;if("video"===ss.type&&ss.track.metadata.transformationMatrix)Gs=ss.track.metadata.transformationMatrix;else if("video"===ss.type){const{rotation:ds,flip:xs}=ss.track.metadata;Gs=((ss,ds,xs)=>{const[fs,Bs,,Gs,Ys]=ss,Xs=Math.abs(fs)*ds+Math.abs(Gs)*xs,rs=Math.abs(Bs)*ds+Math.abs(Ys)*xs;return zs(zs(As(-ds/2,-xs/2),ss),As(Xs/2,rs/2))})(zs(Cs(ds??0),[xs?-1:1,0,0,0,1,0,0,0,1]),ss.info.width,ss.info.height)}else Gs=Zs;let Ys=2;!1!==ss.track.metadata.disposition?.default&&(Ys|=1);const Xs="video"===ss.type?0:"audio"===ss.type?1:"subtitle"===ss.type?2:dj(ss);return rx("tkhd",+fs,Ys,[Bs(ds),Bs(ds),Dd(ss.track.id),Dd(0),Bs(xs),Array(8).fill(0),Md(0),Md(Xs),xx("audio"===ss.type?1:0),Md(0),Yx(Gs),fx("video"===ss.type?ss.info.width:0),fx("video"===ss.type?ss.info.height:0)])},Fx=ss=>{const ds=ss.startTimestampOffset;if(Ts(null!==ds),ds>0){const xs=kf(ds,If),fs=kf(Pf(ss),If),Bs=!ls(xs)||!ls(fs),Gs=Bs?jx:Dd,Ys=Bs?dx:sx;return Xx("edts",void 0,[rx("elst",Bs?1:0,0,[Dd(2),Gs(xs),Ys(-1),fx(1),Gs(fs),Ys(0),fx(1)])])}{const fs=kf(-ds,ss.timescale),Bs=Math.max(0,kf(Pf(ss),If)+kf(ds,If)),Gs=!((xs=fs)>=-(2**31)&&xs<2**31)||!ls(Bs),Ys=Gs?jx:Dd,Xs=Gs?dx:sx;return Xx("edts",void 0,[rx("elst",Gs?1:0,0,[Dd(1),Ys(Bs),Xs(fs),fx(1)])])}var xs},ix=(ss,ds)=>Xx("mdia",void 0,[Ox(ss,ds),gx(!0,px[ss.type],ux[ss.type]),ex(ss)]),Ox=(ss,ds)=>{const xs=kf(Pf(ss),ss.timescale),fs=!ls(ds)||!ls(xs),Bs=fs?jx:Dd;return rx("mdhd",+fs,0,[Bs(ds),Bs(ds),Dd(ss.timescale),Bs(xs),Md(Tf(ss.track.metadata.languageCode??fj)),Md(0)])},px={video:"vide",audio:"soun",subtitle:"text"},ux={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},gx=function(ss,ds,xs){let fs=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return rx("hdlr",0,0,[ss?Gx("mhlr"):Dd(0),Gx(ds),Gx(fs),Dd(0),Dd(0),Gx(xs,!0)])},ex=ss=>Xx("minf",void 0,[Rx[ss.type](),Sx(),cx(ss)]),Rx={video:()=>rx("vmhd",0,1,[Md(0),Md(0),Md(0),Md(0)]),audio:()=>rx("smhd",0,0,[Md(0),Md(0)]),subtitle:()=>rx("nmhd",0,0)},Sx=()=>Xx("dinf",void 0,[bx()]),bx=()=>rx("dref",0,0,[Dd(1)],[Wx()]),Wx=()=>rx("url ",0,1),cx=ss=>{const ds=ss.compositionTimeOffsetTable.length>1||ss.compositionTimeOffsetTable.some((ss=>0!==ss.sampleCompositionTimeOffset));return Xx("stbl",void 0,[Hx(ss),Mx(ss),ds?jf(ss):null,ds?df(ss):null,hx(ss),Dx(ss),sf(ss),tx(ss)])},Hx=ss=>{let ds;if("video"===ss.type)ds=vx(Sf(ss.track.source._codec,ss.info.decoderConfig.codec),ss);else if("audio"===ss.type){const xs=Wf(ss.track.source._codec,ss.info.decoderConfig.codec,ss.muxer.isQuickTime);Ts(xs),ds=Cx(xs,ss)}else"subtitle"===ss.type&&(ds=nx(vf[ss.track.source._codec],ss));return Ts(ds),rx("stsd",0,0,[Dd(1)],[ds])},vx=(ss,ds)=>Xx(ss,[Array(6).fill(0),Md(1),Md(0),Md(0),Array(12).fill(0),Md(ds.info.width),Md(ds.info.height),Dd(4718592),Dd(4718592),Dd(0),Md(1),nd(18),Gx(cj),Array(13).fill(0),Md(ds.info.hasAlphaChannel?32:24),td(65535)],[bf[ds.track.source._codec]?.(ds)??null,Tx(ds),hs(ds.info.decoderConfig.colorSpace)?null:yx(ds),Ux(ds)]),Ux=ss=>0===ss.avgBitrate&&0===ss.maxBitrate?null:Xx("btrt",[Dd(0),Dd(ss.maxBitrate),Dd(ss.avgBitrate)]),Tx=ss=>ss.info.pixelAspectRatio.num===ss.info.pixelAspectRatio.den?null:Xx("pasp",[Dd(ss.info.pixelAspectRatio.num),Dd(ss.info.pixelAspectRatio.den)]),yx=ss=>{const ds=ss.info.decoderConfig.colorSpace;return Xx("colr",[Gx(ss.muxer.isQuickTime?"nclc":"nclx"),Md(null!=ds?.primaries?ns[ds.primaries]:2),Md(null!=ds?.transfer?Ms[ds.transfer]:2),Md(null!=ds?.matrix?ts[ds.matrix]:2),ss.muxer.isQuickTime?[]:nd((ds?.fullRange?1:0)<<7)])},Zx=ss=>{if(!ss.info.decoderConfig)return null;const ds=ss.info.decoderConfig,xs=ds.codec.split("."),fs=Number(xs[1]),Bs=Number(xs[2]),Gs=(Number(xs[3])<<4)+((xs[4]?Number(xs[4]):1)<<1)+(xs[8]?Number(xs[8]):Number(ds.colorSpace?.fullRange??0)),Ys=xs[5]?Number(xs[5]):ds.colorSpace?.primaries?ns[ds.colorSpace.primaries]:1,Xs=xs[6]?Number(xs[6]):ds.colorSpace?.transfer?Ms[ds.colorSpace.transfer]:1,rs=xs[7]?Number(xs[7]):ds.colorSpace?.matrix?ts[ds.colorSpace.matrix]:1;return rx("vpcC",1,0,[nd(fs),nd(Bs),nd(Gs),nd(Ys),nd(Xs),nd(rs),Md(0)])},Cx=(ss,ds)=>{let xs,fs=0,Bs=16;const Gs=Kd.includes(ds.track.source._codec);if(Gs){const ss=ds.track.source._codec,{sampleSize:xs}=gd(ss);Bs=8*xs,Bs>16&&(fs=1)}if(ds.muxer.isQuickTime&&(fs=1),0===fs)xs=[Array(6).fill(0),Md(1),Md(fs),Md(0),Dd(0),Md(ds.info.numberOfChannels),Md(Bs),Md(0),Md(0),Md(ds.info.sampleRate<65536?ds.info.sampleRate:0),Md(0)];else{const ss=Gs?0:-2;xs=[Array(6).fill(0),Md(1),Md(fs),Md(0),Dd(0),Md(ds.info.numberOfChannels),Md(Math.min(Bs,16)),td(ss),Md(0),Md(ds.info.sampleRate<65536?ds.info.sampleRate:0),Md(0),Gs?[Dd(1),Dd(Bs/8),Dd(ds.info.numberOfChannels*Bs/8)]:[Dd(0),Dd(0),Dd(0)],Dd(2)]}return Xx(ss,xs,[Hf(ds.track.source._codec,ds.muxer.isQuickTime)?.(ds)??null,Ux(ds)])},Ax=ss=>{let ds;switch(ss.track.source._codec){case"aac":ds=64;break;case"mp3":ds=107;break;case"vorbis":ds=221;break;default:throw new Error(`Unhandled audio codec: ${ss.track.source._codec}`)}let xs=[...nd(ds),...nd(21),...hd(0),...Dd(ss.maxBitrate),...Dd(ss.avgBitrate)];if(ss.info.decoderConfig.description){const ds=Is(ss.info.decoderConfig.description);xs=[...xs,...nd(5),...Bx(ds.byteLength),...ds]}return xs=[...Md(1),...nd(0),...nd(4),...Bx(xs.length),...xs,...nd(6),...nd(1),...nd(2)],xs=[...nd(3),...Bx(xs.length),...xs],rx("esds",0,0,xs)},zx=ss=>Xx("wave",void 0,[ax(ss),lx(ss),Xx("\\0\\0\\0\\0")]),ax=ss=>Xx("frma",[Gx(Wf(ss.track.source._codec,ss.info.decoderConfig.codec,ss.muxer.isQuickTime))]),lx=ss=>{const{littleEndian:ds}=gd(ss.track.source._codec);return Xx("enda",[Md(+ds)])},ox=ss=>{let ds=ss.info.numberOfChannels,xs=3840,fs=ss.info.sampleRate,Bs=0,Gs=0,Ys=new Uint8Array(0);const Xs=ss.info.decoderConfig?.description;if(Xs){Ts(Xs.byteLength>=18);const ss=Is(Xs),rs=hj(ss);ds=rs.outputChannelCount,xs=rs.preSkip,fs=rs.inputSampleRate,Bs=rs.outputGain,Gs=rs.channelMappingFamily,rs.channelMappingTable&&(Ys=rs.channelMappingTable)}return Xx("dOps",[nd(0),nd(ds),Md(xs),Dd(fs),td(Bs),nd(Gs),...Ys])},mx=ss=>{const ds=ss.info.decoderConfig?.description;Ts(ds);const xs=Is(ds);return rx("dfLa",0,0,[...xs.subarray(4)])},Ix=ss=>{const{littleEndian:ds,sampleSize:xs}=gd(ss.track.source._codec);return rx("pcmC",0,0,[nd(+ds),nd(8*xs)])},Qx=ss=>{Ts(ss.info.primingPacket);const ds=(ss=>{if(ss.length<7)return null;if(11!==ss[0]||119!==ss[1])return null;const ds=new Fj(ss);ds.skipBits(16),ds.skipBits(16);const xs=ds.readBits(2);if(3===xs)return null;const fs=ds.readBits(6),Bs=ds.readBits(5);if(Bs>8)return null;const Gs=ds.readBits(3),Ys=ds.readBits(3);return 0!==(1&Ys)&&1!==Ys&&ds.skipBits(2),0!==(4&Ys)&&ds.skipBits(2),2===Ys&&ds.skipBits(2),{fscod:xs,bsid:Bs,bsmod:Gs,acmod:Ys,lfeon:ds.readBits(1),bitRateCode:Math.floor(fs/2)}})(ss.info.primingPacket.data);if(!ds)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const xs=new Uint8Array(3),fs=new Fj(xs);return fs.writeBits(2,ds.fscod),fs.writeBits(5,ds.bsid),fs.writeBits(3,ds.bsmod),fs.writeBits(3,ds.acmod),fs.writeBits(1,ds.lfeon),fs.writeBits(5,ds.bitRateCode),fs.writeBits(5,0),Xx("dac3",[...xs])},kx=ss=>{Ts(ss.info.primingPacket);const ds=(ss=>{if(ss.length<6)return null;if(11!==ss[0]||119!==ss[1])return null;const ds=new Fj(ss);ds.skipBits(16);const xs=ds.readBits(2);if(ds.skipBits(3),0!==xs&&2!==xs)return null;const fs=ds.readBits(11),Bs=ds.readBits(2);let Gs,Ys=0;3===Bs?(Ys=ds.readBits(2),Gs=3):Gs=ds.readBits(2);const Xs=ds.readBits(3),rs=ds.readBits(1),Es=ds.readBits(5);if(Es<11||Es>16)return null;const qs=sd[Gs];let Ns;return Ns=Bs<3?bj[Bs]/1e3:Wj[Ys]/1e3,{dataRate:Math.round((fs+1)*Ns/(16*qs)),substreams:[{fscod:Bs,fscod2:Ys,bsid:Es,bsmod:0,acmod:Xs,lfeon:rs,numDepSub:0,chanLoc:0}]}})(ss.info.primingPacket.data);if(!ds)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let xs=16;for(const Ys of ds.substreams)xs+=23,Ys.numDepSub>0?xs+=9:xs+=1;const fs=Math.ceil(xs/8),Bs=new Uint8Array(fs),Gs=new Fj(Bs);Gs.writeBits(13,ds.dataRate),Gs.writeBits(3,ds.substreams.length-1);for(const Ys of ds.substreams)Gs.writeBits(2,Ys.fscod),Gs.writeBits(5,Ys.bsid),Gs.writeBits(1,0),Gs.writeBits(1,0),Gs.writeBits(3,Ys.bsmod),Gs.writeBits(3,Ys.acmod),Gs.writeBits(1,Ys.lfeon),Gs.writeBits(3,0),Gs.writeBits(4,Ys.numDepSub),Ys.numDepSub>0?Gs.writeBits(9,Ys.chanLoc):Gs.writeBits(1,0);return Xx("dec3",[...Bs])},Px=ss=>{Ts(ss.info.primingPacket);const ds=Xd(ss.info.primingPacket.data);if(!ds)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Xx("ddts",[...qd(ds)])},nx=(ss,ds)=>Xx(ss,[Array(6).fill(0),Md(1)],[Uf[ds.track.source._codec](ds),Ux(ds)]),Mx=ss=>rx("stts",0,0,[Dd(ss.timeToSampleTable.length),ss.timeToSampleTable.map((ss=>[Dd(ss.sampleCount),Dd(ss.sampleDelta)]))]),tx=ss=>{if(ss.samples.every((ss=>"key"===ss.type)))return null;const ds=[...ss.samples.entries()].filter((ss=>{let[,ds]=ss;return"key"===ds.type}));return rx("stss",0,0,[Dd(ds.length),ds.map((ss=>{let[ds]=ss;return Dd(ds+1)}))])},hx=ss=>rx("stsc",0,0,[Dd(ss.compactlyCodedChunkTable.length),ss.compactlyCodedChunkTable.map((ss=>[Dd(ss.firstChunk),Dd(ss.samplesPerChunk),Dd(1)]))]),Dx=ss=>{if("audio"===ss.type&&ss.info.requiresPcmTransformation){const{sampleSize:ds}=gd(ss.track.source._codec);return rx("stsz",0,0,[Dd(ds*ss.info.numberOfChannels),Dd(ss.samples.reduce(((ds,xs)=>ds+kf(xs.duration,ss.timescale)),0))])}return rx("stsz",0,0,[Dd(0),Dd(ss.samples.length),ss.samples.map((ss=>Dd(ss.size)))])},sf=ss=>ss.finalizedChunks.length>0&&as(ss.finalizedChunks).offset>=2**32?rx("co64",0,0,[Dd(ss.finalizedChunks.length),ss.finalizedChunks.map((ss=>jx(ss.offset)))]):rx("stco",0,0,[Dd(ss.finalizedChunks.length),ss.finalizedChunks.map((ss=>Dd(ss.offset)))]),jf=ss=>rx("ctts",1,0,[Dd(ss.compositionTimeOffsetTable.length),ss.compositionTimeOffsetTable.map((ss=>[Dd(ss.sampleCount),sx(ss.sampleCompositionTimeOffset)]))]),df=ss=>{let ds=1/0,xs=-1/0,fs=1/0,Bs=-1/0;Ts(ss.compositionTimeOffsetTable.length>0),Ts(ss.samples.length>0);for(let Ys=0;Ys<ss.compositionTimeOffsetTable.length;Ys++){const fs=ss.compositionTimeOffsetTable[Ys];ds=Math.min(ds,fs.sampleCompositionTimeOffset),xs=Math.max(xs,fs.sampleCompositionTimeOffset)}for(let Ys=0;Ys<ss.samples.length;Ys++){const ds=ss.samples[Ys];fs=Math.min(fs,kf(ds.timestamp,ss.timescale)),Bs=Math.max(Bs,kf(ds.timestamp+ds.duration,ss.timescale))}const Gs=Math.max(-ds,0);return Bs>=2**31?null:rx("cslg",0,0,[sx(Gs),sx(ds),sx(xs),sx(fs),sx(Bs)])},xf=ss=>Xx("mvex",void 0,ss.map(ff)),ff=ss=>rx("trex",0,0,[Dd(ss.track.id),Dd(1),Dd(0),Dd(0),Dd(0)]),Jf=(ss,ds)=>Xx("moof",void 0,[Bf(ss),...ds.map(Yf)]),Bf=ss=>rx("mfhd",0,0,[Dd(ss)]),Gf=ss=>{let ds=0,xs=0;const fs="delta"===ss.type;return xs|=+fs,ds|=fs?1:2,ds<<24|xs<<16},Yf=ss=>Xx("traf",void 0,[Xf(ss),rf(ss),Ef(ss)]),Xf=ss=>{Ts(ss.currentChunk);let ds=0;ds|=8,ds|=16,ds|=32,ds|=131072;const xs=ss.currentChunk.samples[1]??ss.currentChunk.samples[0],fs={duration:xs.timescaleUnitsToNextSample,size:xs.size,flags:Gf(xs)};return rx("tfhd",0,131128,[Dd(ss.track.id),Dd(fs.duration),Dd(fs.size),Dd(fs.flags)])},rf=ss=>(Ts(ss.currentChunk),rx("tfdt",1,0,[jx(kf(ss.currentChunk.startTimestamp,ss.timescale))])),Ef=ss=>{Ts(ss.currentChunk);const ds=ss.currentChunk.samples.map((ss=>ss.timescaleUnitsToNextSample)),xs=ss.currentChunk.samples.map((ss=>ss.size)),fs=ss.currentChunk.samples.map(Gf),Bs=ss.currentChunk.samples.map((ds=>kf(ds.timestamp-ds.decodeTimestamp,ss.timescale))),Gs=new Set(ds),Ys=new Set(xs),Xs=new Set(fs),rs=new Set(Bs),Es=2===Xs.size&&fs[0]!==fs[1],qs=Gs.size>1,Ns=Ys.size>1,Ks=!Es&&Xs.size>1,ws=rs.size>1||[...rs].some((ss=>0!==ss));let Ls=0;return Ls|=1,Ls|=4*+Es,Ls|=256*+qs,Ls|=512*+Ns,Ls|=1024*+Ks,Ls|=2048*+ws,rx("trun",1,Ls,[Dd(ss.currentChunk.samples.length),Dd(ss.currentChunk.offset-ss.currentChunk.moofOffset||0),Es?Dd(fs[0]):[],ss.currentChunk.samples.map(((ss,Gs)=>[qs?Dd(ds[Gs]):[],Ns?Dd(xs[Gs]):[],Ks?Dd(fs[Gs]):[],ws?sx(Bs[Gs]):[]]))])},qf=ss=>rx("tfra",1,0,[Dd(ss.track.id),Dd(63),Dd(ss.finalizedChunks.length),ss.finalizedChunks.map((ds=>[jx(kf(ds.samples[0].timestamp,ss.timescale)),jx(ds.moofOffset),Dd(ds.trafIndex+1),Dd(1),Dd(1)]))]),Nf=()=>rx("mfro",0,0,[Dd(0)]),Kf=()=>Xx("vtte"),wf=(ss,ds,xs,fs,Bs)=>Xx("vttc",void 0,[null!==Bs?Xx("vsid",[sx(Bs)]):null,null!==xs?Xx("iden",[...Ps.encode(xs)]):null,null!==ds?Xx("ctim",[...Ps.encode(Id(ds))]):null,null!==fs?Xx("sttg",[...Ps.encode(fs)]):null,Xx("payl",[...Ps.encode(ss)])]),Lf=ss=>Xx("vtta",[...Ps.encode(ss)]),Vf=ss=>{const ds=[],xs=ss.format._options.metadataFormat??"auto",fs=ss.output._metadataTags;if("mdir"===xs||"auto"===xs&&!ss.isQuickTime){const ss=gf(fs);ss&&ds.push(ss)}else if("mdta"===xs){const ss=ef(fs);ss&&ds.push(ss)}else("udta"===xs||"auto"===xs&&ss.isQuickTime)&&Ff(ds,ss.output._metadataTags);return 0===ds.length?null:Xx("udta",void 0,ds)},Ff=(ss,ds)=>{for(const{key:xs,value:fs}of rj(ds))switch(xs){case"title":ss.push(Of("\\xa9nam",fs));break;case"description":ss.push(Of("\\xa9des",fs));break;case"artist":ss.push(Of("\\xa9ART",fs));break;case"album":ss.push(Of("\\xa9alb",fs));break;case"albumArtist":ss.push(Of("albr",fs));break;case"genre":ss.push(Of("\\xa9gen",fs));break;case"date":ss.push(Of("\\xa9day",fs.toISOString().slice(0,10)));break;case"comment":ss.push(Of("\\xa9cmt",fs));break;case"lyrics":ss.push(Of("\\xa9lyr",fs));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:dj(xs)}if(ds.raw)for(const xs in ds.raw){const fs=ds.raw[xs];null==fs||4!==xs.length||ss.some((ss=>ss.type===xs))||("string"===typeof fs?ss.push(Of(xs,fs)):fs instanceof Uint8Array&&ss.push(Xx(xs,Array.from(fs))))}},Of=(ss,ds)=>{const xs=Ps.encode(ds);return Xx(ss,[Md(xs.length),Md(Tf("und")),Array.from(xs)])},pf={"image/jpeg":13,"image/png":14,"image/bmp":27},uf=(ss,ds)=>{const xs=[];for(const{key:fs,value:Bs}of rj(ss))switch(fs){case"title":xs.push({key:ds?"title":"\\xa9nam",value:Rf(Bs)});break;case"description":xs.push({key:ds?"description":"\\xa9des",value:Rf(Bs)});break;case"artist":xs.push({key:ds?"artist":"\\xa9ART",value:Rf(Bs)});break;case"album":xs.push({key:ds?"album":"\\xa9alb",value:Rf(Bs)});break;case"albumArtist":xs.push({key:ds?"album_artist":"aART",value:Rf(Bs)});break;case"comment":xs.push({key:ds?"comment":"\\xa9cmt",value:Rf(Bs)});break;case"genre":xs.push({key:ds?"genre":"\\xa9gen",value:Rf(Bs)});break;case"beatsPerMinute":ds||xs.push({key:"tmpo",value:Xx("data",[Dd(21),Dd(0),Md(Bs)])});break;case"lyrics":xs.push({key:ds?"lyrics":"\\xa9lyr",value:Rf(Bs)});break;case"date":xs.push({key:ds?"date":"\\xa9day",value:Rf(Bs.toISOString().slice(0,10))});break;case"images":for(const ss of Bs)"coverFront"===ss.kind&&xs.push({key:"covr",value:Xx("data",[Dd(pf[ss.mimeType]??0),Dd(0),Array.from(ss.data)])});break;case"trackNumber":if(ds){const ds=void 0!==ss.tracksTotal?`${Bs}/${ss.tracksTotal}`:Bs.toString();xs.push({key:"track",value:Rf(ds)})}else xs.push({key:"trkn",value:Xx("data",[Dd(0),Dd(0),Md(0),Md(Bs),Md(ss.tracksTotal??0),Md(0)])});break;case"discNumber":ds||xs.push({key:"disc",value:Xx("data",[Dd(0),Dd(0),Md(0),Md(Bs),Md(ss.discsTotal??0),Md(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:dj(fs)}if(ss.raw)for(const fs in ss.raw){const Bs=ss.raw[fs];null==Bs||!ds&&4!==fs.length||xs.some((ss=>ss.key===fs))||("string"===typeof Bs?xs.push({key:fs,value:Rf(Bs)}):Bs instanceof Uint8Array?xs.push({key:fs,value:Xx("data",[Dd(0),Dd(0),Array.from(Bs)])}):Bs instanceof Lj&&xs.push({key:fs,value:Xx("data",[Dd(pf[Bs.mimeType]??0),Dd(0),Array.from(Bs.data)])}))}return xs},gf=ss=>{const ds=uf(ss,!1);return 0===ds.length?null:rx("meta",0,0,void 0,[gx(!1,"mdir","","appl"),Xx("ilst",void 0,ds.map((ss=>Xx(ss.key,void 0,[ss.value]))))])},ef=ss=>{const ds=uf(ss,!0);return 0===ds.length?null:Xx("meta",void 0,[gx(!1,"mdta",""),rx("keys",0,0,[Dd(ds.length)],ds.map((ss=>Xx("mdta",[...Ps.encode(ss.key)])))),Xx("ilst",void 0,ds.map(((ss,ds)=>{const xs=String.fromCharCode(...Dd(ds+1));return Xx(xs,void 0,[ss.value])})))])},Rf=ss=>Xx("data",[Dd(1),Dd(0),...Ps.encode(ss)]),Sf=(ss,ds)=>{switch(ss){case"avc":return ds.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return ds}},bf={avc:ss=>ss.info.decoderConfig&&Xx("avcC",[...Is(ss.info.decoderConfig.description)]),hevc:ss=>ss.info.decoderConfig&&Xx("hvcC",[...Is(ss.info.decoderConfig.description)]),vp8:Zx,vp9:Zx,av1:ss=>Xx("av1C",pd(ss.info.decoderConfig.codec)),prores:null},Wf=(ss,ds,xs)=>{switch(ss){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return ds}if(xs)switch(ss){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(ss){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},Hf=(ss,ds)=>{switch(ss){case"aac":case"mp3":case"vorbis":return Ax;case"opus":return ox;case"flac":return mx;case"ac3":return Qx;case"eac3":return kx;case"dts":return Px}if(ds)switch(ss){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return zx}else switch(ss){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Ix}return null},vf={webvtt:"wvtt"},Uf={webvtt:ss=>Xx("vttC",[...Ps.encode(ss.info.config.description)])},Tf=ss=>{Ts(3===ss.length);let ds=0;for(let xs=0;xs<3;xs++)ds<<=5,ds+=ss.charCodeAt(xs)-96;return ds};class yf{constructor(ss,ds){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,ss._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=ss,ss._setMonotonicity(ds),ss._writerAcquired=!0}start(){Ts(!this.started),this.target._start(),this.started=!0}write(ss){Ts(this.started&&!this.finalized),this.maybeTrackWrites(ss),this.target._write(ss,this.pos),this.pos+=ss.byteLength}seek(ss){this.pos=ss}getPos(){return this.pos}async flush(){return Ts(this.started&&!this.finalized),this.target._flush()}async finalize(){Ts(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(ss){if(!this.trackedWrites)return;let ds=this.getPos();if(ds<this.trackedStart){if(ds+ss.byteLength<=this.trackedStart)return;ss=ss.subarray(this.trackedStart-ds),ds=0}const xs=ds+ss.byteLength-this.trackedStart;let fs=this.trackedWrites.byteLength;for(;fs<xs;)fs*=2;if(fs!==this.trackedWrites.byteLength){const ss=new Uint8Array(fs);ss.set(this.trackedWrites,0),this.trackedWrites=ss}this.trackedWrites.set(ss,ds-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,ds+ss.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const ss={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,ss}}xs(16);class Zf extends Kj{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(ss){!1!==this._monotonicity&&(this._monotonicity=ss)}_dispatchWrite(ss,ds){this.onwrite?.(ss,ds),this._emit("write",{start:ss,end:ds})}slice(ss){if(!Number.isInteger(ss)||ss<0)throw new TypeError("offset must be a non-negative integer.");return new lf(this,ss)}}const Cf=65536,Af=2**32;class zf extends Zf{constructor(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!ss||"object"!==typeof ss)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==ss.onFinalize&&"function"!==typeof ss.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=ss,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Cf,{maxByteLength:Af})}catch{this._buffer=new ArrayBuffer(Cf),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Cf);this._bytes=new Uint8Array(this._buffer)}_ensureSize(ss){let ds=this._buffer.byteLength;for(;ds<ss;)ds*=2;if(ds!==this._buffer.byteLength){if(ds>Af)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(ds);else{const ss=new ArrayBuffer(ds),xs=new Uint8Array(ss);xs.set(this._bytes,0),this._buffer=ss,this._bytes=xs}}}_start(){}_write(ss,ds){this._ensureSize(ds+ss.byteLength),this._bytes.set(ss,ds),this._maxPos=Math.max(this._maxPos,ds+ss.byteLength),this._dispatchWrite(ds,ds+ss.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(ss,ds){return this._bytes.slice(ss,ds)}}class af extends Zf{_start(){}_write(ss,ds){this._dispatchWrite(ds,ds+ss.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class lf extends Zf{constructor(ss,ds){super(),this._baseTarget=ss,this._offset=ds}_start(){}_write(ss,ds){this._baseTarget._write(ss,this._offset+ds),this._dispatchWrite(ds,ds+ss.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(ss){super._setMonotonicity(ss),this._baseTarget._setMonotonicity(ss)}}class of{constructor(ss,ds){if(this.rootPath=ss,this.getTarget=ds,"string"!==typeof ss)throw new TypeError("rootPath must be a string.");if("function"!==typeof ds)throw new TypeError("getTarget must be a function.")}}const mf=ss=>{const ds=ss.filePos,xs=Ad(ss,9),fs=new Fj(xs);if(4095!==fs.readBits(12))return null;fs.skipBits(1);if(0!==fs.readBits(2))return null;const Bs=fs.readBits(1),Gs=fs.readBits(2)+1,Ys=fs.readBits(4);if(15===Ys)return null;fs.skipBits(1);const Xs=fs.readBits(3);if(0===Xs)throw new Error("ADTS frames with channel configuration 0 are not supported.");fs.skipBits(1),fs.skipBits(1),fs.skipBits(1),fs.skipBits(1);const rs=fs.readBits(13);fs.skipBits(11);const Es=fs.readBits(2)+1;if(1!==Es)throw new Error("ADTS frames with more than one AAC frame are not supported.");let qs=null;return 1===Bs?ss.filePos-=2:qs=fs.readBits(16),{objectType:Gs,samplingFrequencyIndex:Ys,channelConfiguration:Xs,frameLength:rs,numberOfAacFrames:Es,crcCheck:qs,startPos:ds}},If=57600,Qf=ss=>{const ds={},xs=ss.track;return void 0!==xs.metadata.name&&(ds.name=xs.metadata.name),ds},kf=function(ss,ds){const xs=ss*ds;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(xs):xs},Pf=ss=>{if(0===ss.samples.length)return 0;let ds=1/0,xs=-1/0;for(let fs=0;fs<ss.samples.length;fs++){const Bs=ss.samples[fs];Bs.timestamp<ds&&(ds=Bs.timestamp),Bs.timestamp+Bs.duration>xs&&(xs=Bs.timestamp+Bs.duration)}return ds===1/0?0:xs-ds};class nf extends od{constructor(ss,ds){super(ss),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new zf,this.auxWriter=new yf(this.auxTarget,!1),this.auxBoxWriter=new Qd(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=jj(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=ds,this.formatOptions={...ds._options},this.isQuickTime=ds instanceof FJ,this.isCmaf=ds instanceof VJ,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(ds instanceof VJ?1/0:1),this.auxWriter.start()}async start(){const ss=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((ss=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:ss instanceof zf)),this.boxWriter=new Qd(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof zf&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const ss=await this.output._getInitTarget(),ds=new yf(ss,!0);ds.start(),this.initWriter=ds,this.initBoxWriter=new Qd(ds)}const ds=this.output.tracks.some((ss=>ss.isVideoTrack()&&"avc"===ss.source._codec));{const ss=this.initBoxWriter??this.boxWriter;if(Ts(ss),this.formatOptions.onFtyp&&ss.writer.startTrackingWrites(),ss.writeBox((ss=>{const ds=512;return ss.isQuickTime?Xx("ftyp",[Gx("qt  "),Dd(ds),Gx("qt  ")]):ss.fragmented?ss.cmaf?Xx("ftyp",[Gx("iso5"),Dd(ds),Gx("iso5"),Gx("iso6"),Gx("mp41"),Gx("cmfc"),Gx("dash")]):Xx("ftyp",[Gx("iso5"),Dd(ds),Gx("iso5"),Gx("iso6"),Gx("mp41")]):Xx("ftyp",[Gx("isom"),Dd(ds),Gx("isom"),ss.holdsAvc?Gx("avc1"):[],Gx("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:ds,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:ds,start:xs}=ss.writer.stopTrackingWrites();this.formatOptions.onFtyp(ds,xs)}this.ftypSize=ss.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const xs of this.output.tracks)if(void 0===xs.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(Ts(this.writer),Ts(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Nx(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const xs of this.output.tracks)xs.isVideoTrack()&&xs.metadata.decoderConfig?this.getVideoTrackData(xs,xs.metadata.primingPacket??null,{decoderConfig:xs.metadata.decoderConfig}):xs.isAudioTrack()&&xs.metadata.decoderConfig&&this.getAudioTrackData(xs,xs.metadata.primingPacket??null,{decoderConfig:xs.metadata.decoderConfig});ss()}allTracksAreKnown(){for(const ss of this.output.tracks)if(!ss.source._closed&&!this.trackDatas.some((ds=>ds.track===ss)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const ss=this.trackDatas.map((ss=>{if("video"===ss.type)return ss.info.decoderConfig.codec;if("audio"===ss.type)return ss.info.decoderConfig.codec;return{webvtt:"wvtt"}[ss.track.source._codec]}));return(ss=>{let ds=(ss.hasVideo?"video/":ss.hasAudio?"audio/":"application/")+(ss.isQuickTime?"quicktime":"mp4");ss.codecStrings.length>0&&(ds+=`; codecs="${[...new Set(ss.codecStrings)].join(", ")}"`);return ds})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((ss=>"video"===ss.type)),hasAudio:this.trackDatas.some((ss=>"audio"===ss.type)),codecStrings:ss})}getVideoTrackData(ss,ds,xs){const fs=this.trackDatas.find((ds=>ds.track===ss));if(fs)return fs;Hd(xs,ss.source._codec),Ts(xs),Ts(xs.decoderConfig);const Bs={...xs.decoderConfig};Ts(void 0!==Bs.codedWidth),Ts(void 0!==Bs.codedHeight);let Gs=!1;if("avc"!==ss.source._codec||Bs.description){if("hevc"===ss.source._codec&&!Bs.description){if(!ds)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const ss=oj(ds.data);if(!ss)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");Bs.description=(ss=>{const ds=[];ds.push(ss.configurationVersion),ds.push((3&ss.generalProfileSpace)<<6|(1&ss.generalTierFlag)<<5|31&ss.generalProfileIdc),ds.push(ss.generalProfileCompatibilityFlags>>>24&255),ds.push(ss.generalProfileCompatibilityFlags>>>16&255),ds.push(ss.generalProfileCompatibilityFlags>>>8&255),ds.push(255&ss.generalProfileCompatibilityFlags),ds.push(...ss.generalConstraintIndicatorFlags),ds.push(255&ss.generalLevelIdc),ds.push(240|ss.minSpatialSegmentationIdc>>8&15),ds.push(255&ss.minSpatialSegmentationIdc),ds.push(252|3&ss.parallelismType),ds.push(252|3&ss.chromaFormatIdc),ds.push(248|7&ss.bitDepthLumaMinus8),ds.push(248|7&ss.bitDepthChromaMinus8),ds.push(ss.avgFrameRate>>8&255),ds.push(255&ss.avgFrameRate),ds.push((3&ss.constantFrameRate)<<6|(7&ss.numTemporalLayers)<<3|(1&ss.temporalIdNested)<<2|3&ss.lengthSizeMinusOne),ds.push(255&ss.arrays.length);for(const xs of ss.arrays){ds.push((1&xs.arrayCompleteness)<<7|63&xs.nalUnitType),ds.push(xs.nalUnits.length>>8&255),ds.push(255&xs.nalUnits.length);for(const ss of xs.nalUnits){ds.push(ss.length>>8&255),ds.push(255&ss.length);for(let xs=0;xs<ss.length;xs++)ds.push(ss[xs])}}return new Uint8Array(ds)})(ss),Gs=!0}}else{if(!ds)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const ss=Cj(ds.data);if(!ss)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");Bs.description=(ss=>{const ds=[];ds.push(ss.configurationVersion),ds.push(ss.avcProfileIndication),ds.push(ss.profileCompatibility),ds.push(ss.avcLevelIndication),ds.push(252|3&ss.lengthSizeMinusOne),ds.push(224|31&ss.sequenceParameterSets.length);for(const xs of ss.sequenceParameterSets){const ss=xs.byteLength;ds.push(ss>>8),ds.push(255&ss);for(let fs=0;fs<ss;fs++)ds.push(xs[fs])}ds.push(ss.pictureParameterSets.length);for(const xs of ss.pictureParameterSets){const ss=xs.byteLength;ds.push(ss>>8),ds.push(255&ss);for(let fs=0;fs<ss;fs++)ds.push(xs[fs])}if((100===ss.avcProfileIndication||110===ss.avcProfileIndication||122===ss.avcProfileIndication||144===ss.avcProfileIndication)&&null!==ss.chromaFormat){Ts(null!==ss.bitDepthLumaMinus8),Ts(null!==ss.bitDepthChromaMinus8),Ts(null!==ss.sequenceParameterSetExt),ds.push(252|3&ss.chromaFormat),ds.push(248|7&ss.bitDepthLumaMinus8),ds.push(248|7&ss.bitDepthChromaMinus8),ds.push(ss.sequenceParameterSetExt.length);for(const xs of ss.sequenceParameterSetExt){const ss=xs.byteLength;ds.push(ss>>8),ds.push(255&ss);for(let fs=0;fs<ss;fs++)ds.push(xs[fs])}}return new Uint8Array(ds)})(ss),Gs=!0}const Ys=((ss,ds)=>{const xs=ss<0?-1:1;let fs=0,Bs=1,Gs=1,Ys=0,Xs=ss=Math.abs(ss);for(;;){const ss=Math.floor(Xs),rs=ss*Gs+fs,Es=ss*Ys+Bs;if(Es>ds)return{num:xs*Gs,den:Ys};if(fs=Gs,Bs=Ys,Gs=rs,Ys=Es,Xs=1/(Xs-ss),!isFinite(Xs))break}return{num:xs*Gs,den:Ys}})(1/(ss.metadata.frameRate??If),1e6).den,Xs=Bs.displayAspectWidth,rs=Bs.displayAspectHeight,Es=void 0===Xs||void 0===rs?{num:1,den:1}:qj({num:Xs*Bs.codedHeight,den:rs*Bs.codedWidth}),qs="ap4h"===Bs.codec||"ap4x"===Bs.codec,Ns={muxer:this,track:ss,type:"video",info:{width:Bs.codedWidth,height:Bs.codedHeight,pixelAspectRatio:Es,decoderConfig:Bs,requiresAnnexBTransformation:Gs,hasAlphaChannel:qs},timescale:Ys,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ss.source._nominalBitrate??ss.metadata.averageBitrate??0,maxBitrate:ss.source._nominalBitrate??ss.metadata.bitrate??0};return this.trackDatas.push(Ns),this.trackDatas.sort(((ss,ds)=>ss.track.id-ds.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Ns}getAudioTrackData(ss,ds,xs){const fs=this.trackDatas.find((ds=>ds.track===ss));if(fs)return fs;Ud(xs,ss.source._codec),Ts(xs),Ts(xs.decoderConfig);const Bs={...xs.decoderConfig};let Gs=!1;if("aac"===ss.source._codec&&!Bs.description){if(!ds)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const ss=mf(Zd.tempFromBytes(ds.data));if(!ss)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const xs=ij[ss.samplingFrequencyIndex],fs=Oj[ss.channelConfiguration];if(void 0===xs||void 0===fs)throw new Error("Invalid ADTS frame header.");Bs.description=pj({objectType:ss.objectType,outputSampleRate:xs,outputNumberOfChannels:fs}),Gs=!0}if(!ds){if("ac3"===ss.source._codec||"eac3"===ss.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===ss.source._codec)throw new Error("DTS requires a priming packet.")}const Ys={muxer:this,track:ss,type:"audio",info:{numberOfChannels:xs.decoderConfig.numberOfChannels,sampleRate:xs.decoderConfig.sampleRate,decoderConfig:Bs,requiresPcmTransformation:!this.isFragmented&&Kd.includes(ss.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:Gs,primingPacket:ds},timescale:Bs.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ss.source._nominalBitrate??ss.metadata.averageBitrate??0,maxBitrate:ss.source._nominalBitrate??ss.metadata.bitrate??0};return this.trackDatas.push(Ys),this.trackDatas.sort(((ss,ds)=>ss.track.id-ds.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Ys}getSubtitleTrackData(ss,ds){const xs=this.trackDatas.find((ds=>ds.track===ss));if(xs)return xs;Td(ds),Ts(ds),Ts(ds.config);const fs={muxer:this,track:ss,type:"subtitle",info:{config:ds.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ss.source._nominalBitrate??ss.metadata.averageBitrate??0,maxBitrate:ss.source._nominalBitrate??ss.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(fs),this.trackDatas.sort(((ss,ds)=>ss.track.id-ds.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),fs}async addEncodedVideoPacket(ss,ds,xs){const fs=await this.mutex.acquire();try{const fs=this.getVideoTrackData(ss,ds,xs);let Bs=ds.data;if(fs.info.requiresAnnexBTransformation){const ss=[...Uj(Bs)].map((ss=>Bs.subarray(ss.offset,ss.offset+ss.length)));if(0===ss.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");Bs=Zj(ss,4)}this.validateTimestamp(fs.track,ds.timestamp,"key"===ds.type);const Gs=this.createSampleForTrack(fs,Bs,ds.timestamp,ds.duration,ds.type);await this.registerSample(fs,Gs)}finally{fs()}}async addEncodedAudioPacket(ss,ds,xs){const fs=await this.mutex.acquire();try{const fs=this.getAudioTrackData(ss,ds,xs);let Bs=ds.data;if(fs.info.requiresAdtsStripping){const ss=mf(Zd.tempFromBytes(Bs));if(!ss)throw new Error("Expected ADTS frame, didn\'t get one.");const ds=null===ss.crcCheck?7:9;Bs=Bs.subarray(ds)}this.validateTimestamp(fs.track,ds.timestamp,"key"===ds.type);let Gs=ds.timestamp,Ys=ds.duration;if(fs.info.requiresPcmTransformation){const ss=gd(fs.info.decoderConfig.codec).sampleSize*fs.info.numberOfChannels;if(Ys=Bs.byteLength/ss/fs.info.sampleRate,null!==fs.info.expectedNextPcmPacketTimestamp){const ss=Gs-fs.info.expectedNextPcmPacketTimestamp;if(ss<.01)Gs=fs.info.expectedNextPcmPacketTimestamp;else{const ds=await this.padWithSilence(fs,fs.info.expectedNextPcmPacketTimestamp,ss);Gs=fs.info.expectedNextPcmPacketTimestamp+ds}}fs.info.expectedNextPcmPacketTimestamp=Gs+Ys}const Xs=this.createSampleForTrack(fs,Bs,Gs,Ys,ds.type);await this.registerSample(fs,Xs)}finally{fs()}}async padWithSilence(ss,ds,xs){const fs=kf(xs,ss.timescale);if(xs=fs/ss.timescale,fs>0){const{sampleSize:Bs,silentValue:Gs}=gd(ss.info.decoderConfig.codec),Ys=fs*ss.info.numberOfChannels,Xs=new Uint8Array(Bs*Ys).fill(Gs),rs=this.createSampleForTrack(ss,new Uint8Array(Xs.buffer),ds,xs,"key");await this.registerSample(ss,rs)}return xs}async addSubtitleCue(ss,ds,xs){const fs=await this.mutex.acquire();try{const fs=this.getSubtitleTrackData(ss,xs);this.validateTimestamp(fs.track,ds.timestamp,!0),"webvtt"===ss.source._codec&&(fs.cueQueue.push(ds),await this.processWebVTTCues(fs,ds.timestamp))}finally{fs()}}async processWebVTTCues(ss,ds){for(;ss.cueQueue.length>0;){ss.lastCueEndTimestamp??=Math.min(0,ss.cueQueue[0].timestamp);const xs=new Set([]);for(const rs of ss.cueQueue)Ts(rs.timestamp<=ds),Ts(ss.lastCueEndTimestamp<=rs.timestamp+rs.duration),xs.add(Math.max(rs.timestamp,ss.lastCueEndTimestamp)),xs.add(rs.timestamp+rs.duration);const fs=[...xs].sort(((ss,ds)=>ss-ds)),Bs=fs[0],Gs=fs[1]??Bs;if(ds<Gs)break;if(ss.lastCueEndTimestamp<Bs){this.auxWriter.seek(0);const ds=Kf();this.auxBoxWriter.writeBox(ds);const xs=this.auxTarget._getSlice(0,this.auxWriter.getPos()),fs=this.createSampleForTrack(ss,xs,ss.lastCueEndTimestamp,Bs-ss.lastCueEndTimestamp,"key");await this.registerSample(ss,fs),ss.lastCueEndTimestamp=Bs}this.auxWriter.seek(0);for(let ds=0;ds<ss.cueQueue.length;ds++){const xs=ss.cueQueue[ds];if(xs.timestamp>=Gs)break;md.lastIndex=0;const fs=md.test(xs.text),Ys=xs.timestamp+xs.duration;let Xs=ss.cueToSourceId.get(xs);if(void 0===Xs&&Gs<Ys&&(Xs=ss.nextSourceId++,ss.cueToSourceId.set(xs,Xs)),xs.notes){const ss=Lf(xs.notes);this.auxBoxWriter.writeBox(ss)}const rs=wf(xs.text,fs?Bs:null,xs.identifier??null,xs.settings??null,Xs??null);this.auxBoxWriter.writeBox(rs),Ys===Gs&&ss.cueQueue.splice(ds--,1)}const Ys=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Xs=this.createSampleForTrack(ss,Ys,Bs,Gs-Bs,"key");await this.registerSample(ss,Xs),ss.lastCueEndTimestamp=Gs}}createSampleForTrack(ss,ds,xs,fs,Bs){return{timestamp:xs,decodeTimestamp:xs,duration:fs,data:ds,size:ds.byteLength,type:Bs,timescaleUnitsToNextSample:kf(fs,ss.timescale)}}processTimestamps(ss,ds){if(0===ss.timestampProcessingQueue.length)return;if("audio"===ss.type&&ss.info.requiresPcmTransformation){Ts(!this.isFragmented),ss.startTimestampOffset??=ss.timestampProcessingQueue[0].timestamp;let ds=0;for(let xs=0;xs<ss.timestampProcessingQueue.length;xs++){const fs=ss.timestampProcessingQueue[xs];ds+=kf(fs.duration,ss.timescale)}if(0===ss.timeToSampleTable.length)ss.timeToSampleTable.push({sampleCount:ds,sampleDelta:1});else{as(ss.timeToSampleTable).sampleCount+=ds}return void(ss.timestampProcessingQueue.length=0)}const xs=ss.timestampProcessingQueue.map((ss=>ss.timestamp)).sort(((ss,ds)=>ss-ds));this.isFragmented?ss.startTimestampOffset??=Math.min(xs[0],0):ss.startTimestampOffset??=xs[0];for(let fs=0;fs<ss.timestampProcessingQueue.length;fs++){const ds=ss.timestampProcessingQueue[fs];ds.decodeTimestamp=xs[fs];const Bs=kf(ds.timestamp-ds.decodeTimestamp,ss.timescale),Gs=kf(ds.duration,ss.timescale);if(null!==ss.lastTimescaleUnits){Ts(ss.lastSample);const xs=kf(ds.decodeTimestamp,ss.timescale,!1),fs=Math.round(xs-ss.lastTimescaleUnits);if(Ts(fs>=0),ss.lastTimescaleUnits+=fs,ss.lastSample.timescaleUnitsToNextSample=fs,!this.isFragmented){let ds=as(ss.timeToSampleTable);if(Ts(ds),1===ds.sampleCount){ds.sampleDelta=fs;const xs=ss.timeToSampleTable[ss.timeToSampleTable.length-2];xs&&xs.sampleDelta===fs&&(xs.sampleCount++,ss.timeToSampleTable.pop(),ds=xs)}else ds.sampleDelta!==fs&&(ds.sampleCount--,ss.timeToSampleTable.push(ds={sampleCount:1,sampleDelta:fs}));ds.sampleDelta===Gs?ds.sampleCount++:ss.timeToSampleTable.push({sampleCount:1,sampleDelta:Gs});const xs=as(ss.compositionTimeOffsetTable);Ts(xs),xs.sampleCompositionTimeOffset===Bs?xs.sampleCount++:ss.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Bs})}}else ss.lastTimescaleUnits=kf(ds.decodeTimestamp,ss.timescale,!1),this.isFragmented||(ss.timeToSampleTable.push({sampleCount:1,sampleDelta:Gs}),ss.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Bs}));ss.lastSample=ds}if(ss.timestampProcessingQueue.length=0,Ts(ss.lastSample),Ts(null!==ss.lastTimescaleUnits),void 0!==ds&&0===ss.lastSample.timescaleUnitsToNextSample){Ts("key"===ds.type);const xs=kf(ds.timestamp,ss.timescale,!1),fs=Math.round(xs-ss.lastTimescaleUnits);ss.lastSample.timescaleUnitsToNextSample=fs}}async registerSample(ss,ds){"key"===ds.type&&this.processTimestamps(ss,ds),ss.timestampProcessingQueue.push(ds),this.isFragmented?(ss.sampleQueue.push(ds),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(ss,ds):await this.addSampleToTrack(ss,ds)}async addSampleToTrack(ss,ds){if(!this.isFragmented&&(ss.samples.push(ds),"reserve"===this.fastStart)){const ds=ss.track.metadata.maximumPacketCount;if(Ts(void 0!==ds),ss.samples.length>ds)throw new Error(`Track #${ss.track.id} has already reached the maximum packet count (${ds}). Either add less packets or increase the maximum packet count.`)}let xs=!1;if(ss.currentChunk){ss.currentChunk.startTimestamp=Math.min(ss.currentChunk.startTimestamp,ds.timestamp);const fs=ds.timestamp-ss.currentChunk.startTimestamp;if(this.isFragmented){const Bs=this.trackDatas.every((xs=>{if(ss===xs)return"key"===ds.type;const fs=xs.sampleQueue[0];return fs?"key"===fs.type:xs.closed}));fs>=this.minimumFragmentDuration&&Bs&&ds.timestamp>this.maxWrittenTimestamp&&(xs=!0,await this.finalizeFragment())}else xs=fs>=.5}else xs=!0;xs&&(ss.currentChunk&&await this.finalizeCurrentChunk(ss),ss.currentChunk={startTimestamp:ds.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),Ts(ss.currentChunk),ss.currentChunk.samples.push(ds),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,ds.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,ds.timestamp+ds.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,ds.timestamp))}async finalizeCurrentChunk(ss){if(Ts(!this.isFragmented),Ts(this.writer),!ss.currentChunk)return;ss.finalizedChunks.push(ss.currentChunk),this.finalizedChunks.push(ss.currentChunk);let ds=ss.currentChunk.samples.length;if("audio"===ss.type&&ss.info.requiresPcmTransformation&&(ds=ss.currentChunk.samples.reduce(((ds,xs)=>ds+kf(xs.duration,ss.timescale)),0)),0!==ss.compactlyCodedChunkTable.length&&as(ss.compactlyCodedChunkTable).samplesPerChunk===ds||ss.compactlyCodedChunkTable.push({firstChunk:ss.finalizedChunks.length,samplesPerChunk:ds}),"in-memory"!==this.fastStart){ss.currentChunk.offset=this.writer.getPos();for(const ds of ss.currentChunk.samples)Ts(ds.data),this.writer.write(ds.data),ds.data=null;await this.writer.flush()}else ss.currentChunk.offset=0}async interleaveSamples(){let ss=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(Ts(this.isFragmented),ss||this.allTracksAreKnown())ss:for(;;){let ds=null,xs=1/0;for(const Bs of this.trackDatas){if(!ss&&0===Bs.sampleQueue.length&&!Bs.closed)break ss;Bs.sampleQueue.length>0&&Bs.sampleQueue[0].timestamp<xs&&(ds=Bs,xs=Bs.sampleQueue[0].timestamp)}if(!ds)break;const fs=ds.sampleQueue.shift();await this.addSampleToTrack(ds,fs)}}async finalizeFragment(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(Ts(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const ss=this.initBoxWriter??this.boxWriter;Ts(ss),this.formatOptions.onMoov&&ss.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const ds=Kx(this);if(ss.writeBox(ds),this.formatOptions.onMoov){const{data:ds,start:xs}=ss.writer.stopTrackingWrites();this.formatOptions.onMoov(ds,xs)}if(this.isCmaf){Ts(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new Qd(this.writer);const ss=this.boxWriter.measureBox(Ex()),ds=this.boxWriter.measureBox(qx(this,0));this.segmentHeaderSize=ss+ds,this.writer.seek(this.segmentHeaderSize)}}Ts(this.writer),Ts(this.boxWriter);const ds=this.trackDatas.filter((ss=>ss.currentChunk));if(0===ds.length)return void(ss&&await this.writer.flush());const xs=this.nextFragmentNumber++,fs=Jf(xs,ds),Bs=this.writer.getPos(),Gs=Bs+this.boxWriter.measureBox(fs);let Ys=Gs+8,Xs=1/0;for(let Ks=0;Ks<ds.length;Ks++){const ss=ds[Ks];Ts(ss.currentChunk),Ts(null!==ss.startTimestampOffset),ss.currentChunk.offset=Ys,ss.currentChunk.moofOffset=Bs,ss.currentChunk.trafIndex=Ks,ss.currentChunk.startTimestamp-=ss.startTimestampOffset;for(const ds of ss.currentChunk.samples)Ys+=ds.size,ds.timestamp-=ss.startTimestampOffset,ds.decodeTimestamp-=ss.startTimestampOffset;Xs=Math.min(Xs,ss.currentChunk.startTimestamp)}const rs=Ys-Gs,Es=rs>=2**32;if(Es)for(const Ks of ds)Ks.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const qs=Jf(xs,ds);if(this.boxWriter.writeBox(qs),this.formatOptions.onMoof){const{data:ss,start:ds}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(ss,ds,Xs)}Ts(this.writer.getPos()===Gs),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const Ns=Nx(Es);Ns.size=rs,this.boxWriter.writeBox(Ns),this.writer.seek(Gs+(Es?16:8));for(const Ks of ds)for(const ss of Ks.currentChunk.samples)this.writer.write(ss.data),ss.data=null;if(this.formatOptions.onMdat){const{data:ss,start:ds}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ss,ds)}for(const Ks of ds)Ks.finalizedChunks.push(Ks.currentChunk),this.finalizedChunks.push(Ks.currentChunk),Ks.currentChunk=null;ss&&await this.writer.flush()}async registerSampleFastStartReserve(ss,ds){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(ss,ds)):ss.sampleQueue.push(ds)}async createFastStartReserveMdat(){Ts(this.writer),Ts(this.boxWriter),this.ensureOneEnabledTrack();const ss=Kx(this),ds=this.boxWriter.measureBox(ss)+this.computeSampleTableSizeUpperBound()+4096;Ts(null!==this.ftypSize),this.writer.seek(this.ftypSize+ds),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Nx(!0),this.boxWriter.writeBox(this.mdat);for(const xs of this.trackDatas){for(const ss of xs.sampleQueue)await this.addSampleToTrack(xs,ss);xs.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){Ts("reserve"===this.fastStart);let ss=0;for(const ds of this.trackDatas){const xs=ds.track.metadata.maximumPacketCount;Ts(void 0!==xs),ss+=8*Math.ceil(2/3*xs),ss+=4*xs,ss+=8*Math.ceil(2/3*xs),ss+=12*Math.ceil(2/3*xs),ss+=4*xs,ss+=8*xs}return ss}async onTrackClose(ss){const ds=await this.mutex.acquire(),xs=this.trackDatas.find((ds=>ds.track===ss));xs&&(xs.closed=!0,"subtitle"===xs.type&&"webvtt"===ss.source._codec&&await this.processWebVTTCues(xs,1/0),this.processTimestamps(xs)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),ds()}ensureOneEnabledTrack(){for(const ss of["video","audio","subtitle"]){const ds=this.trackDatas.filter((ds=>ds.type===ss));if(0===ds.length)continue;if(!ds.some((ss=>!1!==ss.track.metadata.disposition?.default))){const ss=ds[0];ss.track.metadata.disposition={...ss.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){Ts(this.isFragmented);const ss=await this.mutex.acquire();try{for(const ss of this.trackDatas)"subtitle"===ss.type&&"webvtt"===ss.track.source._codec&&await this.processWebVTTCues(ss,1/0),this.processTimestamps(ss);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{ss()}}async finalize(){const ss=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const xs of this.trackDatas)xs.closed=!0,"subtitle"===xs.type&&"webvtt"===xs.track.source._codec&&await this.processWebVTTCues(xs,1/0),this.processTimestamps(xs);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const xs of this.trackDatas){await this.finalizeCurrentChunk(xs);const ss=Pf(xs);if(ss>0){let ds=0;for(const ss of xs.samples)ds+=ss.size;xs.avgBitrate=Math.round(8*ds/ss)}else xs.avgBitrate=0;let ds=0,fs=0,Bs=0;for(let Gs=0;Gs<xs.samples.length;Gs++){const ss=xs.samples[Gs];for(fs+=ss.size;ss.decodeTimestamp-xs.samples[ds].decodeTimestamp>=1;)fs-=xs.samples[ds].size,ds++;Bs=Math.max(Bs,fs)}if(xs.maxBitrate=8*Bs,null!==xs.startTimestampOffset)for(let Gs=0;Gs<xs.samples.length;Gs++){const ss=xs.samples[Gs];ss.timestamp-=xs.startTimestampOffset,ss.decodeTimestamp-=xs.startTimestampOffset}}if(Ts(this.writer),Ts(this.boxWriter),"in-memory"===this.fastStart){let ss;this.mdat=Nx(!1);for(let xs=0;xs<2;xs++){const ds=Kx(this),xs=this.boxWriter.measureBox(ds);ss=this.boxWriter.measureBox(this.mdat);let fs=this.writer.getPos()+xs+ss;for(const Bs of this.finalizedChunks){Bs.offset=fs;for(const{data:ds}of Bs.samples)Ts(ds),fs+=ds.byteLength,ss+=ds.byteLength}if(fs<2**32)break;ss>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const ds=Kx(this);if(this.boxWriter.writeBox(ds),this.formatOptions.onMoov){const{data:ss,start:ds}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ss,ds)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=ss,this.boxWriter.writeBox(this.mdat);for(const xs of this.finalizedChunks)for(const ss of xs.samples)Ts(ss.data),this.writer.write(ss.data),ss.data=null;if(this.formatOptions.onMdat){const{data:ss,start:ds}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ss,ds)}}else if(this.isFragmented)if(this.isCmaf){const ss=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(Ex()),this.boxWriter.writeBox(qx(this,ss))}else{const ss=this.writer.getPos(),xs=(ds=this.trackDatas,Xx("mfra",void 0,[...ds.map(qf),Nf()]));this.boxWriter.writeBox(xs);const fs=this.writer.getPos()-ss;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(fs)}else{Ts(this.mdat);const ss=this.boxWriter.offsets.get(this.mdat);Ts(void 0!==ss);const ds=this.writer.getPos()-ss;if(this.mdat.size=ds,this.mdat.largeSize=ds>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:ss,start:ds}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ss,ds)}const xs=Kx(this);if("reserve"===this.fastStart){Ts(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(xs);const ss=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:ss})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(xs);if(this.formatOptions.onMoov){const{data:ss,start:ds}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ss,ds)}}var ds;ss()}}var Mf;!function(ss){ss[ss.EBML=440786851]="EBML",ss[ss.EBMLVersion=17030]="EBMLVersion",ss[ss.EBMLReadVersion=17143]="EBMLReadVersion",ss[ss.EBMLMaxIDLength=17138]="EBMLMaxIDLength",ss[ss.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",ss[ss.DocType=17026]="DocType",ss[ss.DocTypeVersion=17031]="DocTypeVersion",ss[ss.DocTypeReadVersion=17029]="DocTypeReadVersion",ss[ss.Void=236]="Void",ss[ss.Segment=408125543]="Segment",ss[ss.SeekHead=290298740]="SeekHead",ss[ss.Seek=19899]="Seek",ss[ss.SeekID=21419]="SeekID",ss[ss.SeekPosition=21420]="SeekPosition",ss[ss.Duration=17545]="Duration",ss[ss.Info=357149030]="Info",ss[ss.TimestampScale=2807729]="TimestampScale",ss[ss.MuxingApp=19840]="MuxingApp",ss[ss.WritingApp=22337]="WritingApp",ss[ss.Tracks=374648427]="Tracks",ss[ss.TrackEntry=174]="TrackEntry",ss[ss.TrackNumber=215]="TrackNumber",ss[ss.TrackUID=29637]="TrackUID",ss[ss.TrackType=131]="TrackType",ss[ss.FlagEnabled=185]="FlagEnabled",ss[ss.FlagDefault=136]="FlagDefault",ss[ss.FlagForced=21930]="FlagForced",ss[ss.FlagOriginal=21934]="FlagOriginal",ss[ss.FlagHearingImpaired=21931]="FlagHearingImpaired",ss[ss.FlagVisualImpaired=21932]="FlagVisualImpaired",ss[ss.FlagCommentary=21935]="FlagCommentary",ss[ss.FlagLacing=156]="FlagLacing",ss[ss.Name=21358]="Name",ss[ss.Language=2274716]="Language",ss[ss.LanguageBCP47=2274717]="LanguageBCP47",ss[ss.CodecID=134]="CodecID",ss[ss.CodecPrivate=25506]="CodecPrivate",ss[ss.CodecDelay=22186]="CodecDelay",ss[ss.SeekPreRoll=22203]="SeekPreRoll",ss[ss.DefaultDuration=2352003]="DefaultDuration",ss[ss.Video=224]="Video",ss[ss.PixelWidth=176]="PixelWidth",ss[ss.PixelHeight=186]="PixelHeight",ss[ss.DisplayWidth=21680]="DisplayWidth",ss[ss.DisplayHeight=21690]="DisplayHeight",ss[ss.DisplayUnit=21682]="DisplayUnit",ss[ss.AlphaMode=21440]="AlphaMode",ss[ss.Audio=225]="Audio",ss[ss.SamplingFrequency=181]="SamplingFrequency",ss[ss.Channels=159]="Channels",ss[ss.BitDepth=25188]="BitDepth",ss[ss.SimpleBlock=163]="SimpleBlock",ss[ss.BlockGroup=160]="BlockGroup",ss[ss.Block=161]="Block",ss[ss.BlockAdditions=30113]="BlockAdditions",ss[ss.BlockMore=166]="BlockMore",ss[ss.BlockAdditional=165]="BlockAdditional",ss[ss.BlockAddID=238]="BlockAddID",ss[ss.BlockDuration=155]="BlockDuration",ss[ss.ReferenceBlock=251]="ReferenceBlock",ss[ss.Cluster=524531317]="Cluster",ss[ss.Timestamp=231]="Timestamp",ss[ss.Cues=475249515]="Cues",ss[ss.CuePoint=187]="CuePoint",ss[ss.CueTime=179]="CueTime",ss[ss.CueTrackPositions=183]="CueTrackPositions",ss[ss.CueTrack=247]="CueTrack",ss[ss.CueClusterPosition=241]="CueClusterPosition",ss[ss.Colour=21936]="Colour",ss[ss.MatrixCoefficients=21937]="MatrixCoefficients",ss[ss.TransferCharacteristics=21946]="TransferCharacteristics",ss[ss.Primaries=21947]="Primaries",ss[ss.Range=21945]="Range",ss[ss.Projection=30320]="Projection",ss[ss.ProjectionType=30321]="ProjectionType",ss[ss.ProjectionPoseYaw=30323]="ProjectionPoseYaw",ss[ss.ProjectionPosePitch=30324]="ProjectionPosePitch",ss[ss.ProjectionPoseRoll=30325]="ProjectionPoseRoll",ss[ss.Attachments=423732329]="Attachments",ss[ss.AttachedFile=24999]="AttachedFile",ss[ss.FileDescription=18046]="FileDescription",ss[ss.FileName=18030]="FileName",ss[ss.FileMediaType=18016]="FileMediaType",ss[ss.FileData=18012]="FileData",ss[ss.FileUID=18094]="FileUID",ss[ss.Chapters=272869232]="Chapters",ss[ss.Tags=307544935]="Tags",ss[ss.Tag=29555]="Tag",ss[ss.Targets=25536]="Targets",ss[ss.TargetTypeValue=26826]="TargetTypeValue",ss[ss.TargetType=25546]="TargetType",ss[ss.TagTrackUID=25541]="TagTrackUID",ss[ss.TagEditionUID=25545]="TagEditionUID",ss[ss.TagChapterUID=25540]="TagChapterUID",ss[ss.TagAttachmentUID=25542]="TagAttachmentUID",ss[ss.SimpleTag=26568]="SimpleTag",ss[ss.TagName=17827]="TagName",ss[ss.TagLanguage=17530]="TagLanguage",ss[ss.TagString=17543]="TagString",ss[ss.TagBinary=17541]="TagBinary",ss[ss.ContentEncodings=28032]="ContentEncodings",ss[ss.ContentEncoding=25152]="ContentEncoding",ss[ss.ContentEncodingOrder=20529]="ContentEncodingOrder",ss[ss.ContentEncodingScope=20530]="ContentEncodingScope",ss[ss.ContentCompression=20532]="ContentCompression",ss[ss.ContentCompAlgo=16980]="ContentCompAlgo",ss[ss.ContentCompSettings=16981]="ContentCompSettings",ss[ss.ContentEncryption=20533]="ContentEncryption"}(Mf||(Mf={}));Mf.EBML,Mf.Segment,Mf.SeekHead,Mf.Info,Mf.Cluster,Mf.Tracks,Mf.Cues,Mf.Attachments,Mf.Chapters,Mf.Tags;const tf=new Uint32Array(256);for(let CJ=0;CJ<256;CJ++){let ss=CJ<<24;for(let ds=0;ds<8;ds++)ss=2147483648&ss?ss<<1^79764919:ss<<1;tf[CJ]=ss>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const hf=new Uint32Array(256);for(let CJ=0;CJ<256;CJ++){let ss=CJ<<24;for(let ds=0;ds<8;ds++)ss=2147483648&ss?ss<<1^79764919:ss<<1;hf[CJ]=ss>>>0&4294967295}const Df=ss=>{let ds=4294967295;for(let xs=0;xs<ss.length;xs++){const fs=ss[xs];ds=(ds<<8^hf[ds>>>24^fs])>>>0}return ds},sJ=new Uint8Array(16);{const ss=Qs(sJ);sJ[0]=0,ss.setUint16(1,45069,!1),ss.setUint16(3,1,!1),sJ[5]=193,sJ[6]=0,sJ[7]=0,ss.setUint16(8,1,!1),ss.setUint16(10,61440,!1),ss.setUint32(12,Df(sJ.subarray(0,12)),!1)}const jJ=new Uint8Array(0);class dJ{constructor(ss,ds,xs,fs){let Bs=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,Gs=arguments.length>5?arguments[5]:void 0,Ys=arguments.length>6?arguments[6]:void 0;if(this.data=ss,this.type=ds,this.timestamp=xs,this.duration=fs,this.sequenceNumber=Bs,ss===jJ&&void 0===Gs)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===Gs&&(Gs=ss.byteLength),!(ss instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==ds&&"delta"!==ds)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(xs))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(fs)||fs<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(Bs))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(Gs)||Gs<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==Ys&&("object"!==typeof Ys||!Ys))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==Ys?.alpha&&!(Ys.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==Ys?.alphaByteLength&&(!Number.isInteger(Ys.alphaByteLength)||Ys.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=Gs,this.sideData=Ys??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===jJ}get microsecondTimestamp(){return Math.trunc(Gj*this.timestamp)}get microsecondDuration(){return Math.trunc(Gj*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:ss,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(ss,ds){if(!(ss instanceof EncodedVideoChunk||ss instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const xs=new Uint8Array(ss.byteLength);return ss.copyTo(xs),new dJ(xs,ss.type,ss.timestamp/1e6,(ss.duration??0)/1e6,void 0,void 0,ds)}clone(ss){if(void 0!==ss&&("object"!==typeof ss||null===ss))throw new TypeError("options, when provided, must be an object.");if(void 0!==ss?.data&&!(ss.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==ss?.type&&"key"!==ss.type&&"delta"!==ss.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==ss?.timestamp&&!Number.isFinite(ss.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==ss?.duration&&!Number.isFinite(ss.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==ss?.sequenceNumber&&!Number.isFinite(ss.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==ss?.sideData&&("object"!==typeof ss.sideData||null===ss.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new dJ(ss?.data??this.data,ss?.type??this.type,ss?.timestamp??this.timestamp,ss?.duration??this.duration,ss?.sequenceNumber??this.sequenceNumber,this.byteLength,ss?.sideData??this.sideData)}}var xJ;!function(ss){ss[ss.PCM=1]="PCM",ss[ss.IEEE_FLOAT=3]="IEEE_FLOAT",ss[ss.ALAW=6]="ALAW",ss[ss.MULAW=7]="MULAW",ss[ss.EXTENSIBLE=65534]="EXTENSIBLE"}(xJ||(xJ={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let fJ=-1/0,JJ=-1/0,BJ=null;"undefined"!==typeof FinalizationRegistry&&(BJ=new FinalizationRegistry((ss=>{const ds=performance.now();"video"===ss.type?(ds-fJ>=1e3&&(Sj._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),fJ=ds),"undefined"!==typeof VideoFrame&&ss.data instanceof VideoFrame&&ss.data.close()):(ds-JJ>=1e3&&(Sj._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),JJ=ds),"undefined"!==typeof AudioData&&ss.data instanceof AudioData&&ss.data.close())})));const GJ=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(GJ);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class YJ{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(ss){}close(){if(this._closingPromise)return;const ss=this._connectedTrack;if(!ss)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===ss.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==ss.output.state&&"finalized"!==ss.output.state&&ss.output._muxer.onTrackClose(ss)})()}async _flushOrWaitForOngoingClose(ss){return this._closingPromise??=(async()=>{await this._flushAndClose(ss),this._closed=!0})()}}class XJ extends YJ{constructor(ss){if(super(),!Nd.includes(ss))throw new TypeError(`Invalid video codec \'${ss}\'. Must be one of: ${Nd.join(", ")}.`);this._codec=ss}}const rJ=(ss,ds)=>{if(ss.metadata.hasOnlyKeyPackets&&"key"!==ds.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class EJ extends XJ{constructor(ss){super(ss)}add(ss,ds){if(!(ss instanceof dJ))throw new TypeError("packet must be an EncodedPacket.");if(ss.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==ds&&(!ds||"object"!==typeof ds))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),rJ(this._connectedTrack,ss),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,ss,ds)}}class qJ extends YJ{constructor(ss){if(super(),!Ld.includes(ss))throw new TypeError(`Invalid audio codec \'${ss}\'. Must be one of: ${Ld.join(", ")}.`);this._codec=ss}}class NJ extends YJ{constructor(ss){if(super(),!Vd.includes(ss))throw new TypeError(`Invalid subtitle codec \'${ss}\'. Must be one of: ${Vd.join(", ")}.`);this._codec=ss}}class KJ{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((ss=>Nd.includes(ss)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((ss=>Ld.includes(ss)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((ss=>Vd.includes(ss)))}_codecUnsupportedHint(ss){return""}_isFragmentedIsobmff(){return!1}}class wJ extends KJ{constructor(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!ss||"object"!==typeof ss)throw new TypeError("options must be an object.");if(void 0!==ss.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(ss.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==ss.minimumFragmentDuration&&(!Ej(ss.minimumFragmentDuration)||ss.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==ss.onFtyp&&"function"!==typeof ss.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==ss.onMoov&&"function"!==typeof ss.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==ss.onMdat&&"function"!==typeof ss.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==ss.onMoof&&"function"!==typeof ss.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==ss.metadataFormat&&!["mdir","mdta","udta","auto"].includes(ss.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=ss}getSupportedTrackCounts(){const ss=2**32-1;return{video:{min:0,max:ss},audio:{min:0,max:ss},subtitle:{min:0,max:ss},total:{min:0,max:ss}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(ss){return new nf(ss,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class LJ extends wJ{constructor(ss){super(ss)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Nd,...wd,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Vd]}_codecUnsupportedHint(ss){return(new FJ).getSupportedCodecs().includes(ss)?" Switching to MOV will grant support for this codec.":""}}class VJ extends wJ{constructor(ss){super(ss)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Nd,...wd,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Vd]}}class FJ extends wJ{constructor(ss){super(ss)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Nd,...Ld]}_codecUnsupportedHint(ss){return(new LJ).getSupportedCodecs().includes(ss)?" Switching to MP4 will grant support for this codec.":""}}const iJ=["video","audio","subtitle"];class OJ{constructor(ss,ds,xs,fs,Bs){this.id=ss,this.output=ds,this.type=xs,this.source=fs,this.metadata=Bs}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(ss){if(!(ss instanceof OJ))throw new TypeError("other must be an OutputTrack.");if(this===ss)return!1;const ds=Nj(this.metadata.group),xs=Nj(ss.metadata.group);for(const fs of ds){if(this.type!==ss.type&&xs.some((ss=>fs===ss)))return!0;if(xs.some((ss=>fs._pairedGroups.has(ss))))return!0}return!1}}class pJ extends OJ{constructor(ss,ds,xs,fs){super(ss,ds,"video",xs,fs)}}class uJ extends OJ{constructor(ss,ds,xs,fs){super(ss,ds,"audio",xs,fs)}}class gJ extends OJ{constructor(ss,ds,xs,fs){super(ss,ds,"subtitle",xs,fs)}}class eJ{constructor(){this._pairedGroups=new Set}pairWith(ss){if(!(ss instanceof eJ))throw new TypeError("other must be an OutputTrackGroup.");if(this===ss)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(ss),ss._pairedGroups.add(this)}}const RJ=ss=>{if(!ss||"object"!==typeof ss)throw new TypeError("metadata must be an object.");if(void 0!==ss.languageCode&&(ds=ss.languageCode,!Bj.test(ds)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var ds;if(void 0!==ss.name&&"string"!==typeof ss.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==ss.disposition&&(ss=>{if(!ss||"object"!==typeof ss)throw new TypeError("disposition must be an object.");if(void 0!==ss.default&&"boolean"!==typeof ss.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==ss.primary&&"boolean"!==typeof ss.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==ss.forced&&"boolean"!==typeof ss.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==ss.original&&"boolean"!==typeof ss.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==ss.commentary&&"boolean"!==typeof ss.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==ss.hearingImpaired&&"boolean"!==typeof ss.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==ss.visuallyImpaired&&"boolean"!==typeof ss.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(ss.disposition),void 0!==ss.maximumPacketCount&&(!Number.isInteger(ss.maximumPacketCount)||ss.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==ss.bitrate&&(!Number.isFinite(ss.bitrate)||ss.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==ss.averageBitrate&&(!Number.isFinite(ss.averageBitrate)||ss.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==ss.group&&!(ss.group instanceof eJ)&&(!Array.isArray(ss.group)||ss.group.some((ss=>!(ss instanceof eJ)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class SJ extends Kj{get target(){const ss="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(ss);const ds=this._getRootTarget();if(Xj(ds))throw new TypeError(ss);return ds}constructor(ss){if(super(),this.state="pending",this.defaultTrackGroup=new eJ,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new sj,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!ss||"object"!==typeof ss)throw new TypeError("options must be an object.");if(!(ss.format instanceof KJ))throw new TypeError("options.format must be an OutputFormat.");if(!(ss.target instanceof Zf||ss.target instanceof of))throw new TypeError("options.target must be a Target or a PathedTarget.");if(ss.target instanceof Zf&&this._rememberTarget(ss.target),void 0!==ss.initTarget&&!(ss.initTarget instanceof Zf)&&"function"!==typeof ss.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==ss.onFinalize&&"function"!==typeof ss.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=ss.format,this.aE=ss.target,this._onFinalize=ss.onFinalize??null,this._initTarget=ss.initTarget??null,this._initTarget instanceof Zf&&this._rememberTarget(this._initTarget),this._muxer=ss.format._createMuxer(this)}_getTargetValidated(ss){Ts(this.aE instanceof of);const ds=this.aE.getTarget(ss),xs=ss=>{if(!(ss instanceof Zf))throw new TypeError("getTarget must return a Target.");return ss};return Xj(ds)?ds.then(xs):xs(ds)}async _getTarget(ss){Ts(this.aE instanceof of);const ds=await this._getTargetValidated(ss);return this._emit("target",{target:ds,request:ss,isRoot:ss.isRoot}),"canceled"===this.state?await ds._close():this._rememberTarget(ds),ds}_rememberTarget(ss){this._unfinalizedTargets.add(ss),ss.on("finalized",(()=>this._unfinalizedTargets.delete(ss)),{once:!0})}async _getInitTarget(){if(Ts(null!==this._initTarget),this._initTarget instanceof Zf)return this._initTarget;const ss=await this._initTarget();return"canceled"===this.state?await ss._close():this._rememberTarget(ss),ss}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.aE instanceof Zf)return this._emit("target",{target:this.aE,request:null,isRoot:!0}),this._rootTarget=this.aE,this.aE;const ss={path:this.aE.rootPath,isRoot:!0,mimeType:this.format.mimeType},ds=this._getTargetValidated(ss),xs=ds=>("canceled"===this.state?ds._close():this._rememberTarget(ds),this._emit("target",{target:ds,request:ss,isRoot:!0}),this._rootTarget=ds,ds);return Xj(ds)?this._rootTargetPromise=ds.then(xs):xs(ds)}_getRootWriter(ss){return this._rootWriterPromise??=(async()=>{const ds=await this._getRootTarget(),xs=new yf(ds,"boolean"===typeof ss?ss:ss(ds));return xs.start(),xs})()}addVideoTrack(ss){let ds=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ss instanceof XJ))throw new TypeError("source must be a VideoSource.");if(RJ(ds),void 0!==ds.rotation&&![0,90,180,270].includes(ds.rotation))throw new TypeError(`Invalid video rotation: ${ds.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==ds.flip&&"boolean"!==typeof ds.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==ds.transformationMatrix&&(!Array.isArray(ds.transformationMatrix)||9!==ds.transformationMatrix.length||!ds.transformationMatrix.every((ss=>Number.isFinite(ss)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==ds.frameRate&&(!Number.isFinite(ds.frameRate)||ds.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${ds.frameRate}. Must be a positive number.`);if(void 0!==ds.hasOnlyKeyPackets&&"boolean"!==typeof ds.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==ds.canBeTransparent&&"boolean"!==typeof ds.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==ds.decoderConfig&&Hd({decoderConfig:ds.decoderConfig},ss._codec),void 0!==ds.primingPacket){if(!(ds.primingPacket instanceof dJ))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===ds.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const xs={...ds};return xs.group??=this.defaultTrackGroup,this._addTrack(new pJ(this.tracks.length+1,this,ss,xs))}addAudioTrack(ss){let ds=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ss instanceof qJ))throw new TypeError("source must be an AudioSource.");if(RJ(ds),void 0!==ds.decoderConfig&&Ud({decoderConfig:ds.decoderConfig},ss._codec),void 0!==ds.primingPacket){if(!(ds.primingPacket instanceof dJ))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===ds.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const xs={...ds};return xs.group??=this.defaultTrackGroup,this._addTrack(new uJ(this.tracks.length+1,this,ss,xs))}addSubtitleTrack(ss){let ds=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ss instanceof NJ))throw new TypeError("source must be a SubtitleSource.");RJ(ds);const xs={...ds};return xs.group??=this.defaultTrackGroup,this._addTrack(new gJ(this.tracks.length+1,this,ss,xs))}setMetadataTags(ss){if((ss=>{if(!ss||"object"!==typeof ss)throw new TypeError("tags must be an object.");if(void 0!==ss.title&&"string"!==typeof ss.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==ss.description&&"string"!==typeof ss.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==ss.artist&&"string"!==typeof ss.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==ss.album&&"string"!==typeof ss.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==ss.albumArtist&&"string"!==typeof ss.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==ss.trackNumber&&(!Number.isInteger(ss.trackNumber)||ss.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==ss.tracksTotal&&(!Number.isInteger(ss.tracksTotal)||ss.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==ss.discNumber&&(!Number.isInteger(ss.discNumber)||ss.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==ss.discsTotal&&(!Number.isInteger(ss.discsTotal)||ss.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==ss.genre&&"string"!==typeof ss.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==ss.date&&(!(ss.date instanceof Date)||Number.isNaN(ss.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==ss.beatsPerMinute&&(!Number.isInteger(ss.beatsPerMinute)||ss.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==ss.lyrics&&"string"!==typeof ss.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==ss.images){if(!Array.isArray(ss.images))throw new TypeError("tags.images, when provided, must be an array.");for(const ds of ss.images){if(!ds||"object"!==typeof ds)throw new TypeError("Each image in tags.images must be an object.");if(!(ds.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof ds.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(ds.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==ss.comment&&"string"!==typeof ss.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==ss.raw){if(!ss.raw||"object"!==typeof ss.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const ds of Object.values(ss.raw))if(null!==ds&&"string"!==typeof ds&&(!Array.isArray(ds)||!ds.every((ss=>"string"===typeof ss)))&&!(ds instanceof Uint8Array)&&!(ds instanceof Lj)&&!(ds instanceof Vj)&&!wj(ds))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(ss),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=ss}_addTrack(ss){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(ss.source._connectedTrack)throw new Error("Source is already used for a track.");const ds=this.format.getSupportedTrackCounts(),xs=this.tracks.reduce(((ds,xs)=>ds+(xs.type===ss.type?1:0)),0),fs=ds[ss.type].max;if(xs===fs)throw new Error(0===fs?`${this.format._name} does not support ${ss.type} tracks.`:`${this.format._name} does not support more than ${fs} ${ss.type} track`+(1===fs?"":"s")+".");const Bs=ds.total.max;if(this.tracks.length===Bs)throw new Error(`${this.format._name} does not support more than ${Bs} tracks`+(1===Bs?"":"s")+" in total.");if(ss.isVideoTrack()){const ds=this.format.getSupportedVideoCodecs();if(0===ds.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(ss.source._codec));if(!ds.includes(ss.source._codec))throw new Error(`Codec \'${ss.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${ds.map((ss=>`\'${ss}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ss.source._codec))}else if(ss.isAudioTrack()){const ds=this.format.getSupportedAudioCodecs();if(0===ds.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(ss.source._codec));if(!ds.includes(ss.source._codec))throw new Error(`Codec \'${ss.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${ds.map((ss=>`\'${ss}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ss.source._codec))}else if(ss.isSubtitleTrack()){const ds=this.format.getSupportedSubtitleCodecs();if(0===ds.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(ss.source._codec));if(!ds.includes(ss.source._codec))throw new Error(`Codec \'${ss.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${ds.map((ss=>`\'${ss}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ss.source._codec))}return this.tracks.push(ss),ss.source._connectedTrack=ss,ss}hasEnoughTracks(){const ss=this.format.getSupportedTrackCounts();for(const xs of iJ){if(this.tracks.reduce(((ss,ds)=>ss+(ds.type===xs?1:0)),0)<ss[xs].min)return!1}const ds=ss.total.min;return!(this.tracks.length<ds)}async start(){const ss=this.format.getSupportedTrackCounts();for(const xs of iJ){const ds=this.tracks.reduce(((ss,ds)=>ss+(ds.type===xs?1:0)),0),fs=ss[xs].min;if(ds<fs)throw new Error(fs===ss[xs].max?`${this.format._name} requires exactly ${fs} ${xs} track${1===fs?"":"s"}.`:`${this.format._name} requires at least ${fs} ${xs} track${1===fs?"":"s"}.`)}const ds=ss.total.min;if(this.tracks.length<ds)throw new Error(ds===ss.total.max?`${this.format._name} requires exactly ${ds} track`+(1===ds?"":"s")+".":`${this.format._name} requires at least ${ds} track`+(1===ds?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(Sj._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const ss=this._mutex.acquire();try{await this._muxer.start();const ss=this.tracks.map((ss=>ss.source._start()));await Promise.all(ss)}finally{(await ss)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const ss=await this._mutex.acquire();try{const ss=this.tracks.map((ss=>ss.source._flushOrWaitForOngoingClose(!0)));await Promise.all(ss),await Promise.all([...this._unfinalizedTargets].map((ss=>ss._close()))),this._unfinalizedTargets.clear()}finally{ss()}})():void("finalized"===this.state&&Sj._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Sj._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const ss=await this._mutex.acquire();try{const ss=this.tracks.map((ss=>ss.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(ss),await this._muxer.finalize(),this._rootWriterPromise){const ss=await this._rootWriterPromise;ss.finalized||(await ss.flush(),await ss.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(ds){throw this.state="canceled",ds}finally{await Promise.all([...this._unfinalizedTargets].map((ss=>ss._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),ss()}})()}}class bJ{constructor(ss,ds,xs,fs,Bs){this.frameDurationS=xs,this.onFragment=Bs,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=ds,this.lastTimestampUs=ds;const Gs=ss=>{this.boxes.push(ss)};this.output=new SJ({format:new LJ({fastStart:"fragmented",minimumFragmentDuration:fs,onFtyp:Gs,onMoov:Gs,onMoof:Gs,onMdat:ss=>{Gs(ss),this.fragmentDone()}}),target:new af}),this.source=new EJ(ss),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(ss,ds){const xs=new Uint8Array(ss.byteLength);ss.copyTo(xs),this.addData(xs,ss.type,ss.timestamp,ds)}addData(ss,ds,xs,fs){const Bs=new dJ(ss,ds,(xs-this.firstTimestampUs)/1e6,this.frameDurationS),Gs=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,xs),this.pending=this.pending.then((()=>(this.addingTimestampUs=xs,this.source.add(Bs,Gs?{decoderConfig:fs}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var ss;const ds=WJ(this.boxes);this.boxes=[],this.onFragment({bytes:ds,endUs:null!==(ss=this.addingTimestampUs)&&void 0!==ss?ss:this.lastTimestampUs+1e6*this.frameDurationS})}}function WJ(ss){const ds=new Uint8Array(ss.reduce(((ss,ds)=>ss+ds.byteLength),0));let xs=0;for(const fs of ss)ds.set(fs,xs),xs+=fs.byteLength;return ds}class cJ{constructor(ss,ds,xs,fs){this.plan=ss,this.emit=xs,this.onSlotsLow=fs,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=ds}get partCount(){return this.nextIndex}addFragment(ss){let{bytes:ds,endUs:xs}=ss;this.pendingBytes>0&&this.pendingBytes+ds.byteLength>this.plan.maxBytes&&this.emitPending();let fs=0;for(;ds.byteLength-fs>this.plan.maxBytes-this.pendingBytes;){const ss=this.plan.maxBytes-this.pendingBytes;this.hold(ds.subarray(fs,fs+ss)),fs+=ss,this.emitPending()}this.hold(ds.subarray(fs)),this.completeUntilUs=xs,xs-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(ss){this.pending.push(ss),this.pendingBytes+=ss.byteLength}emitPending(){var ss;const ds=WJ(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(ss=this.completeUntilUs)&&void 0!==ss?ss:this.partStartUs,this.emit({index:this.nextIndex++,bytes:ds,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class HJ{constructor(ss,ds,xs,fs){let Bs=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,Gs=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=ss,this.partPlan=ds,this.post=xs,this.onSegmentEncoded=fs,this.journal=Bs,this.onMuxFailed=Gs,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(ss){const ds=Us()-ss;(ds<this.epochOffsetMs||ds-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=ds)}recordingMs(ss){return ss/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(ss){const ds=null===this.segment?0:(ss-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||ds>=this.segmentDurationMs))&&(this.pendingCutUs=ss);const xs=this.keyFrameMissed||this.pendingCutUs===ss;return this.cutRequested=!1,this.keyFrameMissed=!1,xs}onChunk(ss,ds,xs){if(null!==ds&&void 0!==ds&&ds.decoderConfig&&(this.decoderConfig=ds.decoderConfig),null!==this.pendingCutUs&&ss.timestamp>=this.pendingCutUs){if("key"!==ss.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(ss.timestamp,xs),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const fs=this.segment;if(null===fs.journalHeader)return fs.mp4.add(ss,this.decoderConfig),ss.byteLength;const Bs=new Uint8Array(ss.byteLength);return ss.copyTo(Bs),fs.mp4.addData(Bs,ss.type,ss.timestamp,this.decoderConfig),fs.chunkTimestampsUs.push(ss.timestamp),fs.unjournaled.push({recordingId:fs.journalHeader.recordingId,segmentId:fs.journalId,index:fs.chunkCount++,timestampUs:ss.timestamp,key:"key"===ss.type,data:Bs}),performance.now()-fs.lastJournalMs>=250&&this.journalChunks(fs),ss.byteLength}openSegment(ss,ds){const xs=this.nextJournalId++,fs=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:xs,containerCodec:ds.containerCodec,codec:ds.codec,width:ds.width,height:ds.height,fps:ds.fps,decoderConfig:this.decoderConfig,firstTimestampUs:ss,epochOffsetMs:this.epochOffsetMs}:null,Bs=[],Gs=new cJ(this.partPlan,ss,(Gs=>{this.postPart(xs,ds,ss,Gs,null===fs?null:Bs)}),(()=>{var ss;(null===(ss=this.segment)||void 0===ss?void 0:ss.journalId)===xs&&this.requestCut()})),Ys=this.partPlan.keyframeIntervalMs/1e3*.9,Xs=new bJ(ds.containerCodec,ss,1/ds.fps,Ys,(ss=>{Gs.addFragment(ss)}));return this.post({type:"videoSegmentOpened",journalId:xs}),{mp4:Xs,parts:Gs,format:ds,journalId:xs,journalHeader:fs,unjournaled:[],chunkTimestampsUs:Bs,chunkCount:0,lastJournalMs:performance.now()}}postPart(ss,ds,xs,fs,Bs){const{width:Gs,height:Ys,codec:Xs,fps:rs}=ds,{startMs:Es}=function(ss,ds,xs,fs){const Bs=ss/1e3+xs;return{startMs:Bs,endMs:Bs+ds/1e3+1e3/fs}}(xs,0,this.epochOffsetMs,rs),{completeUntilUs:qs}=fs,Ns=null===qs?Es:this.recordingMs(qs),Ks=fs.bytes.buffer,ws=null===Bs||null===qs?null:function(ss,ds){let xs=0,fs=ss.length;for(;xs<fs;){const Bs=xs+fs>>1;ss[Bs]<ds?xs=Bs+1:fs=Bs}return xs}(Bs,qs);this.post({type:"videoPart",journalId:ss,index:fs.index,bytes:Ks,meta:{startMs:Es,endMs:Ns,width:Gs,height:Ys,codec:Xs},completeUntilUs:qs,completeUntilIndex:ws},[Ks])}journalChunks(ss){const ds=ss.journalHeader;null!==this.journal&&null!==ds&&0!==ss.unjournaled.length&&(ds.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...ds},ss.unjournaled),ss.unjournaled=[],ss.lastJournalMs=performance.now())}closeSegment(ss){const ds=this.segment;this.segment=null,this.pendingCutUs=null,null!==ds&&(ss&&this.onSegmentEncoded(),this.journalChunks(ds),this.finishing=this.finishing.then((async()=>{let ss=null;try{await ds.mp4.finish()}catch(xs){ss=xs}ds.parts.finish(),this.post({type:"videoSegmentClosed",journalId:ds.journalId,parts:ds.parts.partCount}),null!==ss&&(console.error("Failed to finish a session replay video segment.",ss),this.onMuxFailed(ss instanceof Error?ss.message:String(ss)))})).catch((ss=>{console.error("Failed to close a session replay video segment.",ss)})))}whenFinished(){return this.finishing}}function vJ(ss,ds){return null!==ss&&ds>=ss}class UJ{constructor(ss,ds,xs,fs,Bs){let Gs=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=ss,this.cssSize=xs,this.post=fs,this.encoderPreference=Bs,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new Rs,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new ws(function(ss){const ds=Ns.map((ds=>Ks(ss,ds)));let xs=ds.length-1;for(;xs>0&&ds[xs].maxFps===ds[xs-1].maxFps&&ds[xs].maxMacroblocks===ds[xs-1].maxMacroblocks;)xs--;return xs}(ss)),this.limiter=new Os(ss.maxFps),this.captureFps=ss.maxFps,this.segmenter=new HJ(ss.segmentDurationMs,ds,fs,(()=>{this.encoderFailures=0}),Gs,(ss=>{this.stopVideo(`Muxer failed: ${ss}`)})),this.still=new cs(fs),this.stats=this.emptyStats()}handleFrame(ss,ds,xs){const fs=performance.now();try{this.stats.deliveredFrames++;const Bs=ss.timestamp/1e3;if(this.segmenter.noteFrameArrival(Bs),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(Bs))return void this.stats.droppedForFpsCap++;if(this.still.offer(ss,this.segmenter.recordingMs(ss.timestamp)),null===xs)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(ds),this.noteCaptureFps(xs,fs),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(vJ(this.rebuildDueMs,fs)||vJ(this.fpsRebuildDueMs,fs)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=vJ(this.rebuildDueMs,fs)?null:this.rebuildDueMs,this.fpsRebuildDueMs=vJ(this.fpsRebuildDueMs,fs)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,ss)}finally{ss.close();const ds=performance.now()-fs;this.stats.workerBusyMs+=ds,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,ds),this.maybePostStats(fs)}}resize(ss){0!==ss.width&&0!==ss.height&&(this.cssSize=ss,this.scheduleRebuildIfSizeChanged())}updateHealth(ss,ds){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const xs=this.quality.getLevelIndex(),fs=this.levelLimits().maxMacroblocks,Bs=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:ss,pingMs:ds});if(this.backpressureDropsSinceHealth=0,Bs){const{maxFps:ss,maxMacroblocks:ds}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:ss,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(ss),this.quality.getLevelIndex()<xs?this.rebuildDueMs=performance.now()+2e3:(null===this.active||ds!==fs||ss<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(ss){return this.hidden=ss,ss?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(ss){this.suspended=!0;const ds=this.operations.then(ss).catch((ss=>{console.error("Session replay encoder operation failed.",ss)})).finally((()=>{this.operations===ds&&(this.suspended=!1)}));return this.operations=ds,ds}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var ss;null===(ss=this.active)||void 0===ss||ss.encoder.close(),this.active=null}async drainAndCloseSegment(){const ss=this.active;null===ss||await async function(ss,ds){let xs;const fs=new Promise((ss=>{xs=setTimeout((()=>{ss(!1)}),ds)}));try{return await Promise.race([ss.then((()=>!0)),fs])}finally{clearTimeout(xs)}}(ss.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(ss,"flush timed out")}encode(ss,ds){const xs=this.segmenter.needsKeyFrame(ds.timestamp)||ds.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;xs&&(this.lastKeyframeUs=ds.timestamp);const fs=this.scaleToEncoder(ss,ds);try{ss.encoder.encode(fs,{keyFrame:xs})}catch(Bs){return void(Bs instanceof DOMException&&("InvalidStateError"===Bs.name||"EncodingError"===Bs.name)?this.failEncoder(ss,Bs.message):++this.refusedFrames>=30?this.failEncoder(ss,`refused 30 frames in a row: ${String(Bs)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",Bs))}finally{fs!==ds&&fs.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(ss,ds){let xs=ds;if(!this.scalerFailed)try{xs=this.scaler.scale(ds,ss.size)}catch(fs){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",fs)}return xs.displayWidth===ss.size.width&&xs.displayHeight===ss.size.height||(ss.sentMismatchedFrame=!0),xs}onEncoderOutput(ss,ds,xs){const fs=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(ss,ds,{containerCodec:xs.candidate.containerCodec,codec:xs.candidate.config.codec,width:xs.size.width,height:xs.size.height,fps:xs.fps}),this.stats.workerBusyMs+=performance.now()-fs}noteBackingSize(ss){null!==this.backingSize&&Ls(this.backingSize,ss)||(this.backingSize=ss,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(ss,ds){this.captureFps=ss,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=ds+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(ss){return!Ls(ss.size,this.targetSize())||ss.maxMacroblocks!==this.levelLimits().maxMacroblocks||ss.fps!==this.encodeFps()}targetSize(){var ss;return function(ss,ds,xs){const fs=ds.width*ds.height<ss.width*ss.height?ds:ss;let Bs=Vs(Math.max(fs.width,64)),Gs=Vs(Math.max(fs.height,64));if(Fs({width:Bs,height:Gs})>xs){const ss=Bs,ds=Gs;for(Bs=Vs(Bs*Math.sqrt(16*xs*16/(Bs*Gs))),Gs=Vs(Bs*ds/ss);Fs({width:Bs,height:Gs})>xs;)Bs-=2,Gs=Vs(Bs*ds/ss)}return{width:Bs,height:Gs}}(this.cssSize,null!==(ss=this.backingSize)&&void 0!==ss?ss:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||Ls(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const ss=performance.now(),ds=this.encodeFps(),xs=this.targetSize(),{maxMacroblocks:fs}=this.levelLimits(),Bs=fs/this.config.maxMacroblocks,Gs=function(ss){const ds={width:ss.width,height:ss.height,bitrate:ss.bitrate,framerate:ss.maxFps},xs=[],fs=[ss.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],Bs=ss.preferQualityLatency?es:gs;for(const Gs of fs)for(const ss of ps)for(const fs of us)for(const Ys of Bs)xs.push({config:{...ds,codec:ss,hardwareAcceleration:Gs,bitrateMode:fs,latencyMode:Ys,avc:{format:"avc"}},containerCodec:"avc"});return xs.push({config:{...ds,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),xs}({...xs,bitrate:Math.round(is(this.config,xs,Bs)*ds/this.config.maxFps),maxFps:ds,...this.encoderPreference});let Ys=null,Xs=0;for(let Ns=this.firstViableCandidate;Ns<Gs.length&&null===Ys;Ns++){const ss=await VideoEncoder.isConfigSupported(Gs[Ns].config).catch((ss=>(console.warn("VideoEncoder.isConfigSupported threw.",Gs[Ns].config,ss),null)));null!==ss&&void 0!==ss&&ss.supported&&(Ys=Gs[Ns],Xs=Ns,this.firstViableCandidate=Ns)}if(null===Ys)return void this.markUnavailable(`No supported encoder config at ${xs.width}x${xs.height}`);const rs=new VideoEncoder({output:(ss,ds)=>{this.onEncoderOutput(ss,ds,Es)},error:ss=>{this.failEncoder(Es,ss.message)}}),Es={encoder:rs,candidates:Gs,candidateIndex:Xs,candidate:Ys,size:xs,fps:ds,maxMacroblocks:fs,sentMismatchedFrame:!1};this.active=Es,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=vJ(this.rebuildDueMs,ss)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{rs.configure(Ys.config)}catch(qs){return void this.failEncoder(Es,qs instanceof Error?qs.message:String(qs))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return Ks(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(ss,ds){console.error("Session replay encoder failed.",ss.candidate.config,ds),this.active===ss&&(this.active=null,"closed"!==ss.encoder.state&&ss.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(ss,ds,xs){var fs;let Bs=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const Gs=null===(fs=ss[ds])||void 0===fs?void 0:fs.config.hardwareAcceleration;if(!("prefer-hardware"===Gs&&xs||"no-preference"!==Gs&&Bs))return ds+1;for(let Ys=ds+1;Ys<ss.length;Ys++)if(ss[Ys].config.hardwareAcceleration!==Gs)return Ys;return ss.length}(ss.candidates,ss.candidateIndex,ss.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${ds}`))}stopVideo(ss){if(this.unavailable)return;const ds=this.active;this.active=null,null!==ds&&"closed"!==ds.encoder.state&&ds.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(ss)}markUnavailable(ss){console.warn(`Session replay video stopped: ${ss}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:ss})}))}maybePostStats(ss){var ds,xs,fs,Bs;const Gs=ss-this.statsWindowStartMs;if(Gs<5e3)return;const Ys=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:Gs,qualityLevel:this.quality.getLevelIndex(),codec:null!==(ds=null===Ys||void 0===Ys?void 0:Ys.candidate.config.codec)&&void 0!==ds?ds:null,hardwareAcceleration:null!==(xs=null===Ys||void 0===Ys?void 0:Ys.candidate.config.hardwareAcceleration)&&void 0!==xs?xs:null,encodeWidth:null!==(fs=null===Ys||void 0===Ys?void 0:Ys.size.width)&&void 0!==fs?fs:0,encodeHeight:null!==(Bs=null===Ys||void 0===Ys?void 0:Ys.size.height)&&void 0!==Bs?Bs:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=ss}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let TJ=null,yJ=0;function ZJ(ss){let ds=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(ss,{transfer:ds})}self.onmessage=ss=>{const ds=ss.data;switch(ds.type){case"init":TJ=new UJ(ds.videoConfig,ds.partPlan,ds.cssSize,ZJ,ds.encoderPreference,ds.journalRecordingId&&Es.supported?{recordingId:ds.journalRecordingId,journal:new Es}:null);break;case"frame":if(null===TJ){console.warn("Session replay video worker got a frame before its pipeline started"),ds.image.close();break}!function(ss,ds,xs,fs,Bs){if(ds instanceof VideoFrame)return void ss.handleFrame(ds,fs,Bs);let Gs;try{Gs=new VideoFrame(ds,{timestamp:xs})}catch(Ys){return 0===yJ++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",Ys),void(30===yJ&&ss.stopVideo(`Bitmap frames keep failing: ${Ys instanceof Error?Ys.message:String(Ys)}`))}finally{ds.close()}yJ=0,ss.handleFrame(Gs,fs,Bs)}(TJ,ds.image,ds.timestampUs,ds.KB,ds.captureFps);break;case"resize":TJ.resize(ds.cssSize);break;case"health":TJ.updateHealth(ds.gameFps,ds.pingMs);break;case"hidden":TJ.setHidden(ds.hidden);break;case"flush":TJ.flushSegment();break;case"cut":TJ.cutAtNextFrame();break;case"gameJoined":TJ.gameJoined()}}})();', "Worker", void 0, xs.p + "sessionReplayVideo.worker.695cee7a.worker.js")
    }

    function qj(ss) {
      return Math.max(2, 2 * Math.floor(ss / 2))
    }

    function Nj(ss) {
      return Math.ceil(ss.width / 16) * Math.ceil(ss.height / 16)
    }
    class Kj {
      constructor(ss) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / ss
      }
      setMaxFps(ss) {
        const ds = 1e3 / ss;
        this.nextDueMs += ds - this.intervalMs, this.intervalMs = ds
      }
      shouldKeep(ss) {
        return !(ss < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = ss - this.nextDueMs > this.intervalMs ? ss + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class wj {
      constructor(ss, ds, xs) {
        this.budgetMsPerSecond = ss, this.minFps = ds, this.smoothedCostMs = xs
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(ss) {
        const ds = this.paused ? .5 : .05;
        this.smoothedCostMs += (ss - this.smoothedCostMs) * ds
      }
      maxFps(ss) {
        return this.paused ? .1 : Math.min(ss, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class Lj {
      static isSupported() {
        const ss = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== ss && "requestFrame" in ss.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(ss, ds, xs) {
        this.onFrame = ds, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = ss.captureStream(0);
        const fs = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in fs ? fs : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(xs), this.video.requestVideoFrameCallback(this.onVideoFrame)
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
    class Vj {
      constructor(ss, ds, xs, fs, Bs) {
        this.worker = ss, this.grab = fs, this.events = Bs, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = xs.msPerSecond, this.frameCostFloorMs = xs.frameCostFloorMs, this.budget = new wj(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = ds, this.captureFps = this.budgetedFps(), this.frameLimiter = new Kj(this.captureFps)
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
          const ds = new Lj(ss.canvas, (ss => {
            this.onStreamFrame(ss)
          }), (ss => {
            this.stream === ds && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${ss instanceof Error?ss.message:String(ss)}`))
          }));
          this.stream = ds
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
          ds = this.render;
        if (null === ds) return;
        const xs = performance.now();
        if (null !== this.pendingGrab) {
          if (xs - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(ss)) return;
        const fs = {
          startMs: xs,
          timestampUs: Math.round(1e3 * ss),
          KB: {
            width: ds.canvas.width,
            height: ds.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, fs) : "bitmap" === this.grab.path ? this.grabBitmap(ds.canvas, fs) : this.grabVideoFrame(ds.canvas, fs)
      }
      requestStreamFrame(ss, ds) {
        this.pendingGrab = ds;
        try {
          ss.request()
        } catch (xs) {
          return this.pendingGrab = null, void this.grabFailed(xs)
        }
        ds.syncMs = performance.now() - ds.startMs
      }
      grabVideoFrame(ss, ds) {
        let xs;
        try {
          xs = new VideoFrame(ss, {
            timestamp: ds.timestampUs
          })
        } catch (fs) {
          return void this.grabFailed(fs)
        }
        this.deliver(xs, ds), this.recordCost(Math.max(2 * (performance.now() - ds.startMs), this.frameCostFloorMs))
      }
      grabBitmap(ss, ds) {
        const xs = this.grab.cssSize(),
          fs = function(ss, ds, xs) {
            const fs = ds.width * ds.height < ss.width * ss.height ? ds : ss;
            let Bs = qj(Math.max(fs.width, 64)),
              Gs = qj(Math.max(fs.height, 64));
            if (Nj({
                width: Bs,
                height: Gs
              }) > xs) {
              const ss = Bs,
                ds = Gs;
              for (Bs = qj(Bs * Math.sqrt(16 * xs * 16 / (Bs * Gs))), Gs = qj(Bs * ds / ss); Nj({
                  width: Bs,
                  height: Gs
                }) > xs;) Bs -= 2, Gs = qj(Bs * ds / ss)
            }
            return {
              width: Bs,
              height: Gs
            }
          }(0 === xs.width ? ds.KB : xs, ds.KB, this.grab.maxMacroblocks);
        this.pendingGrab = ds, createImageBitmap(ss, {
          resizeWidth: fs.width,
          resizeHeight: fs.height,
          resizeQuality: "low"
        }).then((ss => {
          this.pendingGrab === ds ? (this.pendingGrab = null, this.deliverMeasured(ss, ds)) : ss.close()
        }), (ss => {
          this.pendingGrab === ds && (this.pendingGrab = null, this.grabFailed(ss))
        })), ds.syncMs = performance.now() - ds.startMs
      }
      onStreamFrame(ss) {
        const ds = this.pendingGrab;
        if (null === ds) return;
        this.pendingGrab = null;
        const xs = performance.now();
        let fs;
        try {
          fs = new VideoFrame(ss, {
            timestamp: ds.timestampUs
          })
        } catch (Bs) {
          return void this.grabFailed(Bs)
        }
        ds.syncMs += performance.now() - xs, this.deliverMeasured(fs, ds)
      }
      deliverMeasured(ss, ds) {
        const xs = performance.now();
        this.deliver(ss, ds), this.recordCost(Math.max(ds.syncMs + performance.now() - xs, this.frameCostFloorMs))
      }
      deliver(ss, ds) {
        const xs = {
          type: "frame",
          image: ss,
          timestampUs: ds.timestampUs,
          KB: ds.KB,
          captureFps: ds.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(xs, [ss])
        } catch (fs) {
          return ss.close(), void this.grabFailed(fs)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(ss) {
        this.budget.record(ss), this.applyFps()
      }
      grabFailed(ss) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", ss);
        !(ss instanceof DOMException && "InvalidStateError" === ss.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${ss instanceof Error?ss.message:String(ss)}`))
      }
      applyFps() {
        const ss = this.budgetedFps();
        if (ss === this.captureFps) return;
        this.captureFps = ss, this.frameLimiter.setMaxFps(ss);
        const ds = this.budgetMsPerSecond > 0 && this.budget.paused;
        ds !== this.paused && (this.paused = ds, this.events.pausedChanged(ds, this.budget.averageCostMs), ds && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var Fj = xs(1536);
    class ij {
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
        const ds = (0, Fj.bb)().gameRender();
        if (null === ds || ds.canvas === this.canvas) return ds;
        const xs = null !== this.canvas;
        return this.canvas = ds.canvas, this.observe(ds.canvas, null !== (ss = ds.contextEvents) && void 0 !== ss ? ss : ds.canvas), xs ? this.events.onCanvasSwapped(ds) : this.events.onFirstCanvas(ds), ds
      }
      stop() {
        var ss, ds;
        null === (ss = this.resizeObserver) || void 0 === ss || ss.disconnect(), null === (ds = this.listeners) || void 0 === ds || ds.abort()
      }
      observe(ss, ds) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: xs
        } = this.listeners;
        ds.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: xs
        }), ds.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: xs
        });
        const fs = ss.getBoundingClientRect();
        this.size = {
          width: Math.round(fs.width),
          height: Math.round(fs.height)
        }, this.resizeObserver = new ResizeObserver((ss => {
          const ds = ss[ss.length - 1].contentRect,
            xs = {
              width: Math.round(ds.width),
              height: Math.round(ds.height)
            };
          0 !== xs.width && 0 !== xs.height && (this.size = xs, this.events.onResized(xs))
        })), this.resizeObserver.observe(ss)
      }
    }
    const Oj = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      pj = 12e4;
    class uj extends Error {
      constructor(ss, ds) {
        super(ds), this.reason = ss
      }
    }
    class gj {
      constructor(ss, ds, xs, fs, Bs) {
        this.access = ss, this.uploadToken = ds, this.transport = xs, this.callbacks = fs, this.options = Bs, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      open(ss, ds) {
        this.segments.set(ss, {
          journalId: ss,
          sequence: ds,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(ss, ds) {
        const xs = this.segments.get(ss);
        if (void 0 !== xs) {
          xs.parts.push(ds), xs.bytes += ds.bytes.byteLength, !xs.cut && null === xs.totalParts && xs.bytes > this.options.maxHeldBytes / 2 && (xs.cut = !0, this.callbacks.cut());
          for (const ss of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(ss, "byteCap"), this.downUntilMs = this.options.nowMs() + pj
          }
          this.pump()
        }
      }
      close(ss, ds) {
        const xs = this.segments.get(ss);
        void 0 !== xs && (xs.totalParts = ds, this.pump())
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
        for (const ds of this.segments.values()) ss += ds.bytes;
        return ss
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let ds = this.nextWork(); null !== ds; ds = this.nextWork()) try {
            await this.advance(ds)
          } catch (ss) {
            const xs = ss instanceof uj ? ss.reason : "unreachable",
              fs = "unreachable" === xs || "refused" === xs;
            console.warn(`Session replay part joiner failed on video segment ${ds.sequence}; uploading ${fs?"every held segment":"it"} straight to storage.`, ss), "unreachable" === xs && (this.downUntilMs = this.options.nowMs() + pj);
            for (const Bs of fs ? [...this.segments.values()] : [ds]) this.handBack(Bs, xs)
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
        for (let ds = 0; this.owns(ss.journalId); ds++) {
          const xs = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: ss.sequence,
            parts: ss.parts.length
          })));
          if (!this.owns(ss.journalId)) return;
          if ("stored" === xs.outcome && xs.stored.parts === ss.parts.length) return this.segments.delete(ss.journalId), void this.callbacks.stored(ss.journalId, ss.sequence, xs.stored);
          if ("missing" !== xs.outcome || ds >= 2) throw this.failure(xs);
          for (const ds of xs.parts) {
            if (!this.owns(ss.journalId)) return;
            const xs = ss.parts[ds];
            if (void 0 === xs) throw new uj("missing", `the joiner asked for part ${ds} of ${ss.parts.length}`);
            this.expectHeld(await this.sendPart(ss, xs))
          }
        }
      }
      sendPart(ss, ds) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: ss.sequence,
          index: ds.index,
          meta: {
            ...ds.meta,
            startMs: Math.round(ds.meta.startMs),
            endMs: Math.round(ds.meta.endMs)
          },
          completeUntilUs: ds.completeUntilUs
        }, ds.bytes)))
      }
      expectHeld(ss) {
        if ("buffered" !== ss.outcome) throw this.failure(ss)
      }
      failure(ss) {
        if ("refused" === ss.outcome) return this.refused = !0, new uj("refused", `refused: ${ss.reason}`);
        const ds = "stored" === ss.outcome ? "shortStored" : "missing" === ss.outcome ? "missing" : "closed";
        return new uj(ds, `answered ${ss.outcome}`)
      }
      async request(ss) {
        for (let xs = 1;; xs++) {
          try {
            return await ss()
          } catch (ds) {
            if (xs >= 3) throw ds
          }
          await this.options.wait(1e3 * 2 ** (xs - 1))
        }
      }
      handBack(ss, ds) {
        this.segments.delete(ss.journalId) && (this.stats.handBacks[ds]++, this.callbacks.handBack(ss.journalId, ss.sequence, ss.parts, ss.totalParts))
      }
    }
    const ej = Ts.c;
    class Rj {
      constructor(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = ss, this.uploadToken = ds, this.nextTelemetrySequence = xs, this.queuedDomAfter = fs, this.nowMs = Bs, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(ss, ds, xs, fs, Bs) {
        const Gs = this.segment(ss, ds, xs, fs);
        if (void 0 === Bs) return void this.request(Gs, 0);
        const Ys = Bs.then((() => {
          this.stopped || this.segments.get(bj(ss, ds)) !== Gs || Gs.requested || this.request(Gs, 0), this.videoDue === Ys && (this.videoDue = null)
        }));
        this.videoDue = Ys
      }
      async takeDom(ss) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, ss);
        const ds = this.dom;
        if ((null === ds || void 0 === ds ? void 0 : ds.sequence) !== ss) return;
        this.dom = null;
        const xs = await ds.upload;
        return void 0 !== xs && Sj(xs, this.nowMs()) ? xs.upload : void 0
      }
      async get(ss, ds, xs, fs, Bs) {
        const Gs = this.segment(ss, ds, xs, Bs),
          Ys = Gs.requests.find((ss => fs >= ss.first && fs < ss.end));
        if (void 0 === this.valid(Gs, fs) && void 0 !== Ys) {
          const ss = await Ys.answer.catch((() => null));
          if (null !== ss && "rejected" in ss) return ss
        }
        let Xs = this.valid(Gs, fs);
        if (void 0 === Xs) {
          const ss = await this.request(Gs, fs).answer;
          if ("rejected" in ss) return ss;
          Xs = ss[0]
        }
        return Xs
      }
      takeTelemetry(ss) {
        const ds = this.telemetry;
        if ((null === ds || void 0 === ds ? void 0 : ds.sequence) === ss) return this.telemetry = null, Sj(ds.er, this.nowMs()) ? ds.er.target : void 0
      }
      peek(ss, ds, xs) {
        const fs = this.segments.get(bj(ss, ds));
        return void 0 === fs ? void 0 : this.valid(fs, xs)
      }
      expire(ss, ds, xs) {
        const fs = this.segments.get(bj(ss, ds)),
          Bs = null === fs || void 0 === fs ? void 0 : fs.er.get(xs);
        if (void 0 !== fs && void 0 !== Bs)
          for (const [Gs, Ys] of fs.er) Ys.expiresAtMs <= Bs.expiresAtMs && fs.er.delete(Gs)
      }
      stop() {
        this.stopped = !0
      }
      forget(ss, ds) {
        this.segments.delete(bj(ss, ds))
      }
      segment(ss, ds, xs, fs) {
        const Bs = bj(ss, ds);
        let Gs = this.segments.get(Bs);
        return void 0 === Gs && (Gs = {
          kind: ss,
          sequence: ds,
          contentType: xs,
          slots: fs,
          er: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(Bs, Gs)), Gs
      }
      valid(ss, ds) {
        const xs = ss.er.get(ds);
        return void 0 !== xs && Sj(xs, this.nowMs()) ? xs.target : void 0
      }
      telemetryToAskFor() {
        const ss = this.nextTelemetrySequence(),
          ds = this.telemetry;
        return this.telemetryAsked === ss || null !== ds && ds.sequence === ss && Sj(ds.er, this.nowMs()) ? null : ss
      }
      domToAskFor() {
        var ss;
        const ds = this.queuedDomAfter(this.domTaken);
        return null === ds || ds.sequence === (null === (ss = this.dom) || void 0 === ss ? void 0 : ss.sequence) ? null : ds
      }
      request(ss, ds) {
        const xs = ds < ss.slots.count ? ss.slots.count : ds + 1,
          fs = this.nowMs();
        ss.requested = !0;
        const Bs = "video" === ss.kind ? this.telemetryToAskFor() : null;
        null !== Bs && (this.telemetryAsked = Bs);
        const Gs = "video" === ss.kind ? this.domToAskFor() : null,
          Ys = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: ss.kind,
            sequence: ss.sequence,
            contentType: ss.contentType,
            parts: {
              first: ds,
              count: xs - ds,
              maxBytes: ss.slots.maxBytes
            },
            ...null === Bs ? {} : {
              nextTelemetry: {
                sequence: Bs,
                maxBytes: ej
              }
            },
            ...null === Gs ? {} : {
              dom: Gs
            }
          });
        if (null !== Gs) {
          const ss = Ys.then((ss => {
            if ("rejected" in ss || void 0 === ss.domUpload) return;
            const {
              expiresInSecs: ds,
              ...xs
            } = ss.domUpload;
            return {
              upload: xs,
              expiresAtMs: fs + 1e3 * ds
            }
          }), (() => {
            var ss;
            (null === (ss = this.dom) || void 0 === ss ? void 0 : ss.sequence) === Gs.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: Gs.sequence,
            upload: ss
          }
        }
        const Xs = Ys.then((xs => {
            var Gs, Ys;
            if ("rejected" in xs) return xs;
            const Xs = fs + 1e3 * xs.expiresInSecs;
            xs.targets.forEach(((xs, fs) => {
              ss.er.set(ds + fs, {
                target: xs,
                expiresAtMs: Xs
              })
            }));
            return null !== Bs && Bs >= this.nextTelemetrySequence() && (null !== (Gs = null === (Ys = this.telemetry) || void 0 === Ys ? void 0 : Ys.sequence) && void 0 !== Gs ? Gs : -1) <= Bs && void 0 !== xs.telemetryTarget && (this.telemetry = {
              sequence: Bs,
              er: {
                target: xs.telemetryTarget,
                expiresAtMs: Xs
              }
            }), xs.targets
          })),
          rs = {
            first: ds,
            end: xs,
            answer: Xs
          };
        ss.requests.push(rs);
        const Es = () => {
          ss.requests.splice(ss.requests.indexOf(rs), 1), null !== Bs && this.telemetryAsked === Bs && (this.telemetryAsked = null)
        };
        return Xs.then(Es, Es), rs
      }
    }

    function Sj(ss, ds) {
      return ss.expiresAtMs - 6e4 > ds
    }

    function bj(ss, ds) {
      return `${ss}:${ds}`
    }
    const Wj = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function cj(ss) {
      return new Promise((ds => {
        const xs = () => {
            clearTimeout(fs), window.removeEventListener("online", xs), ds()
          },
          fs = setTimeout(xs, ss);
        window.addEventListener("online", xs)
      }))
    }
    const Hj = ["video", "dom"],
      vj = "video",
      Uj = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      Tj = "an earlier part of its segment was dropped",
      yj = new Set([403, 408, 409, 429]),
      Zj = new Set(["RequestTimeout", "IncompleteBody"]);
    class Cj {
      constructor(ss, ds, xs, fs) {
        this.transport = ss, this.uploadToken = ds, this.options = xs, this.callbacks = fs, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new Rj(ss, ds, (() => {
          var ss;
          return null !== (ss = this.nextSequence.get("telemetry")) && void 0 !== ss ? ss : 0
        }), (ss => {
          const ds = this.queue.find((ds => "dom" === ds.kind && ds.sequence > ss));
          return void 0 === ds ? null : {
            sequence: ds.sequence,
            byteLength: ds.bytes.byteLength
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
            kind: ds,
            sequence: xs,
            meta: fs
          } = ss;
          return {
            kind: ds,
            sequence: xs,
            meta: fs
          }
        }))
      }
      openSegment(ss, ds, xs, fs) {
        const Bs = this.takeSequence(ss);
        return this.prefetchTargets(ss, Bs, ds, xs, fs), Bs
      }
      prefetchTargets(ss, ds, xs, fs, Bs) {
        this.stopped || this.targets.prefetch(ss, ds, xs, fs, Bs)
      }
      peekTarget(ss, ds, xs) {
        return this.targets.peek(ss, ds, xs)
      }
      closeSegment(ss, ds) {
        this.targets.forget(ss, ds), ss === vj && this.brokenSegments.delete(ds)
      }
      enqueue(ss) {
        var ds, xs, fs;
        const Bs = null !== (ds = null !== (xs = null === (fs = ss.part) || void 0 === fs ? void 0 : fs.sequence) && void 0 !== xs ? xs : ss.sequence) && void 0 !== ds ? ds : null;
        if (this.stopped) return this.callbacks.onDropped(ss, "uploader stopped", Bs), null;
        if (null !== Bs && ss.kind === vj && this.brokenSegments.has(Bs)) return this.callbacks.onDropped(ss, Tj, Bs), null;
        "still" === ss.kind && this.removeQueued(ss.kind);
        const Gs = {
            ...ss,
            sequence: null !== Bs && void 0 !== Bs ? Bs : this.takeSequence(ss.kind)
          },
          Ys = this.queue.findIndex(((ds, xs) => (xs > 0 || !this.uploadInFlight) && Uj[ds.kind] > Uj[ss.kind]));
        return this.queue.splice(-1 === Ys ? this.queue.length : Ys, 0, Gs), this.queuedBytes += ss.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(Gs) ? Gs.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const ss of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= ss.bytes.byteLength, this.callbacks.onDropped(ss, "uploader stopped", ss.sequence)
      }
      takeSequence(ss) {
        var ds;
        const xs = null !== (ds = this.nextSequence.get(ss)) && void 0 !== ds ? ds : 0;
        return this.nextSequence.set(ss, xs + 1), xs
      }
      removeQueued(ss) {
        for (let ds = this.queue.length - 1; ds >= (this.uploadInFlight ? 1 : 0); ds--)
          if (this.queue[ds].kind === ss) {
            const [ss] = this.queue.splice(ds, 1);
            this.queuedBytes -= ss.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const ss of Hj)
          for (const ds of [!1, !0])
            for (let xs = this.uploadInFlight ? 1 : 0; xs < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const fs = this.queue[xs];
              if (fs.kind !== ss || !0 === fs.dropLast && !ds) {
                xs++;
                continue
              }
              const [Bs] = this.queue.splice(xs, 1);
              this.queuedBytes -= Bs.bytes.byteLength, this.callbacks.onDropped(Bs, "backlog over cap", Bs.sequence), this.segmentBroken(Bs)
            }
      }
      segmentBroken(ss) {
        if (void 0 !== ss.part && ss.kind === vj) {
          this.brokenSegments.add(ss.sequence);
          for (let ds = this.queue.length - 1; ds >= (this.uploadInFlight ? 1 : 0); ds--) {
            const xs = this.queue[ds];
            xs.kind === vj && void 0 !== xs.part && xs.sequence === ss.sequence && (this.queue.splice(ds, 1), this.queuedBytes -= xs.bytes.byteLength, this.callbacks.onDropped(xs, Tj, xs.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const ss = this.queue[0];
            this.uploadInFlight = !0;
            const ds = await this.upload(ss);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= ss.bytes.byteLength, "uploaded" !== ds.type ? (this.callbacks.onDropped(ss, ds.reason, ss.sequence), this.segmentBroken(ss), "refused" !== ds.type || this.stopped || "telemetry" !== ss.kind || (console.warn(`Session replay uploads refused (${ds.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(ds.reason))) : this.callbacks.onUploaded(ss, ss.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(ss) {
        let ds = null,
          xs = 0;
        for (let Bs = 1;; Bs++) {
          try {
            if (null === ds) {
              const xs = await this.requestTarget(ss);
              if ("rejected" in xs) {
                if (!xs.retryable) return {
                  type: "refused",
                  reason: xs.reason
                };
                throw new Error(`rejected for now: ${xs.reason}`)
              }
              ds = xs
            }
            try {
              "put" === ds.type ? await this.transport.put(ds.url, ss.bytes, ss.contentType, ds.ifNoneMatch) : await this.transport.post(ds.target, ss.bytes, ss.contentType)
            } catch (fs) {
              if (fs instanceof jj.c && null !== fs.status && fs.status < 500 && !yj.has(fs.status) && (null === fs.storageCode || !Zj.has(fs.storageCode))) return console.warn(`Session replay ${ss.kind} segment ${ss.sequence} refused by storage:`, fs), {
                type: "dropped",
                reason: fs.message
              };
              throw fs
            }
            return {
              type: "uploaded"
            }
          } catch (fs) {
            const Bs = fs instanceof Error ? fs.message : String(fs),
              Gs = void 0 === ss.part ? "" : ` part ${ss.part.index}`;
            if (console.warn(`Session replay ${ss.kind} segment ${ss.sequence}${Gs} upload failed:`, fs), fs instanceof jj.c && (403 === fs.status && (ds = null, void 0 !== ss.part && this.targets.expire(ss.kind, ss.sequence, ss.part.index)), ++xs >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: Bs
            }
          }
          const Gs = Math.min(3e4, this.options.baseBackoffMs * 2 ** (Bs - 1));
          if (await this.options.wait(Gs * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(ss) {
        const {
          part: ds
        } = ss;
        if (void 0 !== ds) {
          const xs = await this.targets.get(ss.kind, ss.sequence, ss.contentType, ds.index, ds.slots);
          return "rejected" in xs ? xs : {
            type: "post",
            target: xs
          }
        }
        const xs = "dom" === ss.kind ? await this.targets.takeDom(ss.sequence) : void 0;
        if (void 0 !== xs) return {
          type: "put",
          url: xs.uploadUrl,
          ifNoneMatch: xs.ifNoneMatch
        };
        const fs = "telemetry" === ss.kind && ss.bytes.byteLength <= ej ? this.targets.takeTelemetry(ss.sequence) : void 0;
        if (void 0 !== fs) return {
          type: "post",
          target: fs
        };
        const Bs = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: ss.kind,
          sequence: ss.sequence,
          contentType: ss.contentType,
          byteLength: ss.bytes.byteLength
        });
        return "rejected" in Bs ? Bs : {
          type: "put",
          url: Bs.uploadUrl,
          ifNoneMatch: Bs.ifNoneMatch
        }
      }
    }
    class Aj {
      constructor(ss, ds, xs, fs, Bs) {
        let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = ss, this.slots = ds, this.manifest = xs, this.journal = fs, this.cut = Bs, this.joiner = Gs, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(ss, ds) {
        switch (ss.type) {
          case "videoSegmentOpened": {
            var xs, fs;
            if (null !== (xs = this.joiner) && void 0 !== xs && xs.accepting) {
              var Bs;
              const ds = this.uploader.takeSequence("video");
              this.joiner.open(ss.journalId, ds), this.openJournalId = ss.journalId, null === (Bs = this.journal) || void 0 === Bs || Bs.videoQueued(ss.journalId, ds);
              break
            }
            const Gs = this.uploader.openSegment("video", "video/mp4", this.slots, ds);
            this.segments.set(ss.journalId, {
              sequence: Gs,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = ss.journalId, null === (fs = this.journal) || void 0 === fs || fs.videoQueued(ss.journalId, Gs);
            break
          }
          case "videoPart": {
            var Gs;
            if (null !== (Gs = this.joiner) && void 0 !== Gs && Gs.owns(ss.journalId)) {
              const {
                index: ds,
                bytes: xs,
                meta: fs,
                completeUntilUs: Bs,
                completeUntilIndex: Gs
              } = ss;
              this.joiner.addPart(ss.journalId, {
                index: ds,
                bytes: xs,
                meta: fs,
                completeUntilUs: Bs,
                completeUntilIndex: Gs
              });
              break
            }
            const ds = this.segments.get(ss.journalId);
            void 0 !== ds && this.enqueuePart(ss.journalId, ds.sequence, ss);
            break
          }
          case "videoSegmentClosed": {
            var Ys;
            if (null !== (Ys = this.joiner) && void 0 !== Ys && Ys.owns(ss.journalId)) {
              var Xs;
              if (this.openJournalId === ss.journalId && (this.openJournalId = null), ss.parts > 0) this.joiner.close(ss.journalId, ss.parts);
              else this.joiner.forget(ss.journalId), null === (Xs = this.journal) || void 0 === Xs || Xs.videoSettled(ss.journalId);
              break
            }
            const ds = this.segments.get(ss.journalId);
            if (void 0 === ds) break;
            ds.totalParts = ss.parts, this.openJournalId === ss.journalId && (this.openJournalId = null), this.maybeDone(ss.journalId, ds);
            break
          }
        }
      }
      joinedStored(ss, ds, xs) {
        this.manifest.setVideoSegment(ds, xs.meta, null), this.storedWhole.set(ds, ss)
      }
      joinedHandedBack(ss, ds, xs, fs) {
        const Bs = {
          sequence: ds,
          settledParts: 0,
          totalParts: fs,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(ss, Bs), this.uploader.prefetchTargets("video", ds, "video/mp4", this.slots);
        for (const Gs of xs) this.enqueuePart(ss, ds, Gs)
      }
      enqueuePart(ss, ds, xs) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: xs.bytes,
          meta: {
            type: "video",
            meta: xs.meta,
            journalId: ss,
            index: xs.index,
            completeUntilUs: xs.completeUntilUs,
            completeUntilIndex: xs.completeUntilIndex
          },
          part: {
            sequence: ds,
            index: xs.index,
            slots: this.slots
          }
        })
      }
      landed(ss, ds) {
        if (null !== ss.completeUntilUs && ss.meta.endMs > ss.meta.startMs) {
          var xs, fs;
          const Bs = this.segments.get(ss.journalId);
          void 0 !== Bs && (Bs.landedParts = ss.index + 1), this.manifest.setVideoSegment(ds, ss.meta, ss.index + 1), null === (xs = this.journal) || void 0 === xs || xs.videoPartLanded(ss.journalId, {
            partsLanded: ss.index + 1,
            completeUntilUs: ss.completeUntilUs,
            meta: ss.meta
          }, null !== (fs = ss.completeUntilIndex) && void 0 !== fs ? fs : 0)
        }
        this.settled(ss)
      }
      dropped(ss) {
        this.settled(ss), ss.journalId === this.openJournalId && ss.journalId !== this.cutJournalId && (this.cutJournalId = ss.journalId, this.cut())
      }
      listed(ss, ds) {
        if (null !== ds)
          for (const [fs, Bs] of this.segments) Bs.sequence === ss && (Bs.listedParts = Math.max(Bs.listedParts, ds), this.maybeDone(fs, Bs));
        else {
          const ds = this.storedWhole.get(ss);
          var xs;
          void 0 !== ds && (this.storedWhole.delete(ss), null === (xs = this.journal) || void 0 === xs || xs.videoSettled(ds))
        }
      }
      settled(ss) {
        const ds = this.segments.get(ss.journalId);
        void 0 !== ds && (ds.settledParts++, this.maybeDone(ss.journalId, ds))
      }
      maybeDone(ss, ds) {
        if (null === ds.totalParts || ds.settledParts < ds.totalParts) return;
        const xs = ds.listedParts >= ds.landedParts;
        var fs, Bs;
        ds.uploaded || (ds.uploaded = !0, this.uploader.closeSegment("video", ds.sequence), xs || null === (fs = this.journal) || void 0 === fs || fs.videoUploaded(ss));
        xs && (this.segments.delete(ss), null === (Bs = this.journal) || void 0 === Bs || Bs.videoSettled(ss))
      }
    }
    var zj = xs(4738),
      aj = xs(6134);
    class lj {
      constructor(ss, ds) {
        this.deps = ss, this.videoStatus = ds, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new ij({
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
        } catch (ds) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", ds), this.videoUnavailable(`video couldn't start: ${ds instanceof Error?ds.message:String(ds)}`)
        }
      }
      startVideo(ss, ds) {
        var xs, fs, Bs;
        const Gs = new Ej,
          Ys = (0, Ws.r)(ds),
          Xs = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          rs = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => Es), Xs),
          Es = new Aj(this.deps.uploader, Ys, this.deps.manifest, this.deps.journal, Xs, rs);
        Gs.onmessage = ss => {
          this.onWorkerMessage(ss.data, Es)
        }, Gs.onerror = ss => {
          console.error("Session replay video worker error.", ss.message), this.worker === Gs && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${ss.message||"it didn't load"}`))
        }, this.worker = Gs, this.uploads = Es, this.joiner = rs, this.deps.debug.joiner = null !== (xs = null === rs || void 0 === rs ? void 0 : rs.stats) && void 0 !== xs ? xs : null, this.videoStarted = !0, this.deps.stills.start();
        const qs = (0, ms.getOperatingSystem)(),
          Ns = (0, os.c)();
        this.postToWorker({
          type: "init",
          videoConfig: ds,
          partPlan: {
            ...Ys,
            partDurationMs: ds.partDurationMs,
            keyframeIntervalMs: ds.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: ds.softwareEncoderPlatforms.includes(qs),
            preferQualityLatency: "ios" === qs
          },
          journalRecordingId: null !== (fs = null === (Bs = this.deps.journal) || void 0 === Bs ? void 0 : Bs.recordingId) && void 0 !== fs ? fs : null
        });
        const Ks = function(ss, ds, xs, fs) {
          const Bs = fs && ss.streamGrabEngines.includes(xs) ? "stream" : ss.videoFrameGrabPlatforms.includes(ds) ? "videoFrame" : "bitmap";
          return {
            path: Bs,
            frameCostFloorMs: Math.max(ss.captureFrameCostFloorMs, "stream" === Bs ? 2.5 : 0, "ios" === ds ? 3.5 : 0)
          }
        }(ds, qs, Ns, Lj.isSupported() && !ss.renderer.endsWith("webgpu"));
        this.capture = new Vj(Gs, ds.maxFps, {
          msPerSecond: ds.captureBudgetMsPerSecond,
          frameCostFloorMs: Ks.frameCostFloorMs
        }, {
          path: Ks.path,
          maxMacroblocks: ds.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: ss => {
            this.endVideo(), this.videoStopped("stopped_error", ss)
          },
          pausedChanged: aj.m
        }), this.capture.start(ss)
      }
      createJoiner(ss, ds, xs) {
        return new gj(ss, this.deps.recording.uploadToken, new xj(ss.url), {
          stored: (ss, xs, fs) => {
            ds().joinedStored(ss, xs, fs), this.deps.pageExit.segmentLanded()
          },
          handBack: (ss, xs, fs, Bs) => {
            ds().joinedHandedBack(ss, xs, fs, Bs)
          },
          cut: xs
        }, {
          wait: cj,
          nowMs: Date.now,
          maxHeldBytes: Oj[this.deps.platformType]
        })
      }
      onWorkerMessage(ss, ds) {
        var xs, fs, Bs, Gs;
        switch (ss.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            ds.onWorkerMessage(ss, "videoSegmentOpened" === ss.type ? null === (xs = this.deps.dom()) || void 0 === xs ? void 0 : xs.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(ss, document.hidden);
            break;
          case "stats":
            Bs = this.deps.debug, Gs = ss.stats, Bs.workerStats.push(Gs), Bs.workerStats.length > 120 && Bs.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(ss.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = ss.level, null === (fs = this.capture) || void 0 === fs || fs.setMaxFps(ss.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, Hs.b)(),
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
        var ds, xs;
        null === (ds = this.capture) || void 0 === ds || ds.stop(), this.capture = null, null === (xs = this.worker) || void 0 === xs || xs.terminate(), this.worker = null, this.videoStopped("stopped_error", ss)
      }
      videoStopped(ss, ds) {
        "recorded" !== this.videoStatus || this.deps.isStopped() || (this.deps.debug.videoUnavailableReason = ds, "stopped_error" === ss && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(ss, ds))
      }
      setVideoStatus(ss, ds) {
        this.videoStatus = ss, (0, zj.p)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, aj.p)(ss, ds)
      }
      maybeLogStats(ss) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const ds = Math.round(1e3 * ss.encodedFrames / ss.windowMs);
        console.warn(`Session replay stats: ${ds} fps encoded, ${ss.encodeWidth}x${ss.encodeHeight} ${ss.hardwareAcceleration}`)
      }
      onCellular() {
        "recorded" === this.videoStatus && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var ss;
        null === (ss = this.capture) || void 0 === ss || ss.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const ds = this.worker;
        this.worker = null, setTimeout((() => {
          null === ds || void 0 === ds || ds.terminate()
        }), 15e3)
      }
      postToWorker(ss) {
        var ds;
        null === (ds = this.worker) || void 0 === ds || ds.postMessage(ss)
      }
    }
    const oj = 3 * Ts.c / 4,
      mj = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var Ij = xs(43245);
    const Qj = {
        count: 1,
        maxBytes: Ws.n
      },
      kj = "image/jpeg";
    class Pj {
      constructor(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ts.f;
        this.uploader = ss, this.manifest = ds, this.relay = xs, this.keepalive = fs, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(ss, ds) {
        let {
          bytes: xs,
          small: fs,
          atMs: Bs
        } = ss;
        const Gs = xs.byteLength <= Qj.maxBytes ? xs : fs;
        null !== Gs && (this.latest = {
          bytes: Gs,
          small: fs,
          atMs: Bs
        }, ds && this.upload())
      }
      upload() {
        var ss, ds;
        const xs = this.latest;
        if (this.stopped || null === xs || xs.atMs <= (null !== (ss = null === (ds = this.queued) || void 0 === ds ? void 0 : ds.atMs) && void 0 !== ss ? ss : -1 / 0)) return;
        const fs = this.takeSequence();
        this.queued = {
          atMs: xs.atMs,
          sequence: fs
        }, this.uploader.enqueue({
          kind: "still",
          contentType: kj,
          bytes: xs.bytes,
          meta: {
            type: "still",
            atMs: xs.atMs,
            sequence: fs
          },
          part: {
            sequence: fs,
            index: 0,
            slots: Qj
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
        var ss, ds, xs, fs;
        const Bs = this.latest;
        if (this.stopped || null === Bs || Bs.atMs <= (null !== (ss = null === (ds = this.manifest.contents.still) || void 0 === ds ? void 0 : ds.atMs) && void 0 !== ss ? ss : -1 / 0)) return;
        const Gs = (null === (xs = this.queued) || void 0 === xs ? void 0 : xs.atMs) === Bs.atMs ? this.queued : null;
        if (null !== Gs && this.keepalive.isInFlight(kj)) return void this.manifest.setStill(Bs.atMs, Gs.sequence);
        const Ys = null !== (fs = null === Gs || void 0 === Gs ? void 0 : Gs.sequence) && void 0 !== fs ? fs : this.nextSequence,
          Xs = this.uploader.peekTarget("still", Ys, 0);
        if (void 0 !== Xs)
          for (const rs of [Bs.bytes, Bs.small])
            if (null !== rs && this.sendBeacon(Xs, rs)) return null === Gs && this.takeSequence(), void this.manifest.setStill(Bs.atMs, Ys)
      }
      sendBeacon(ss, ds) {
        var xs, fs;
        const Bs = null !== (xs = null === (fs = this.relay) || void 0 === fs ? void 0 : fs.beacon({
          method: "POST",
          url: ss.url,
          fields: ss.fields
        }, ds, kj, this.keepalive)) && void 0 !== xs ? xs : null;
        if (null !== Bs) return Bs;
        const {
          form: Gs,
          byteLength: Ys
        } = (0, Ij.i)(ss, ds, kj);
        return this.keepalive.sendUploadBeacon(ss.url, Gs, Ys)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const ss = this.nextSequence++;
        return this.prefetchNext(), ss
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, kj, Qj)
      }
    }
    var nj = xs(6142),
      Mj = xs(43251),
      tj = xs(43259),
      hj = xs(43261),
      Dj = xs(8280),
      sd = xs(8283);

    function jd(ss) {
      return 50 * Math.floor(ss / 50)
    }
    class dd {
      constructor() {
        this.writer = new Dj.c((0, Hs.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(ss, ds, xs) {
        null !== ss && (this.setActionBits(ss.getActionBits(), (0, Hs.b)()), this.setPointerLocked(ss.isPointerLocked(), (0, Hs.b)()), this.unsubscribers.push(ss.onKey(((ss, ds, fs, Bs, Gs, Ys) => {
          const Xs = (0, sd.h)(ss);
          Gs || !xs ? this.writer.writeKey(jd(Ys), Xs, ds, fs, Bs) : 0 !== Xs && null === (0, sd.k)(ss) && this.writer.writeKey(jd(Ys), 0, ds, fs, Bs)
        })), ss.onActions(((ss, ds) => {
          this.setActionBits(ss, ds)
        })), ss.onPointerLock(((ss, ds) => {
          this.setPointerLocked(ss, ds)
        })))), this.unsubscribers.push((0, Fj.R)((() => {
          const ss = (0, Fj.j)();
          this.writer.writeFrame((0, Hs.b)() - ss, ss), this.framesSinceFpsSample++, ds()
        })))
      }
      writeState(ss, ds) {
        this.writer.writeState((0, Hs.b)(), {
          backingWidth: ss.canvas.width,
          backingHeight: ss.canvas.height,
          cssWidth: ss.cssWidth,
          cssHeight: ss.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: ss.renderer,
          pingMs: ss.pingMs,
          hidden: ds,
          qualityLevel: ss.qualityLevel
        })
      }
      writeEvent(ss) {
        this.writer.writeEvent((0, Hs.b)(), ss)
      }
      sampleFps() {
        const ss = performance.now(),
          ds = ss - this.lastFpsSampleMs,
          xs = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = ss, this.framesSinceFpsSample = 0, 0 === xs || ds <= 0 ? null : 1e3 * xs / ds
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const ss = this.writer.chunkStartMs,
          ds = (0, Hs.b)(),
          xs = this.writer.takeChunk(ds);
        return 0 !== this.actionBits && this.writer.writeActions(ds, this.actionBits), this.pointerLocked && this.writer.writeEvent(ds, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: xs,
          startMs: ss,
          endMs: ds
        }
      }
      stop() {
        for (const ss of this.unsubscribers) ss();
        this.unsubscribers = []
      }
      setPointerLocked(ss, ds) {
        ss !== this.pointerLocked && (this.pointerLocked = ss, this.writer.writeEvent(ds, ss ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(ss, ds) {
        ss !== this.actionBits && (this.actionBits = ss, this.writer.writeActions(jd(ds), ss))
      }
    }
    var xd = xs(6153),
      fd = xs(43263);
    class Jd {
      constructor(ss, ds) {
        var xs;
        this.recording = ss, this.telemetry = new dd, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const fs = ds.dryRun ? null : null !== (xs = ss.partJoiner) && void 0 !== xs ? xs : null,
          Bs = null === fs ? null : (0, sj.g)(fj(fs)),
          Ys = ds.dryRun ? new Ij.e : new Ij.g((0, Us.d)().segmentUploadUrl, {
            relay: Bs
          }),
          Xs = ds.dryRun ? function(ss) {
            var ds, xs, fs, Bs;
            const Ys = Gs[ss],
              Xs = ns("replayLowMemoryFps");
            return {
              ...Ys,
              maxFps: null !== (ds = ns("replayMaxFps")) && void 0 !== ds ? ds : Ys.maxFps,
              maxMacroblocks: null !== (xs = ns("replayMaxMacroblocks")) && void 0 !== xs ? xs : Ys.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (fs = ns("replayCaptureBudgetMs")) && void 0 !== fs ? fs : Ys.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (Bs = ns("replayCaptureCostFloorMs")) && void 0 !== Bs ? Bs : Ys.captureFrameCostFloorMs,
              softwareEncoderPlatforms: Ms("replayEncoder", "software", "hardware", Ys.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: Ms("replayGrab", "videoFrame", "bitmap", Ys.videoFrameGrabPlatforms),
              streamGrabEngines: ts(Ys.streamGrabEngines),
              lowMemoryVideo: null === Xs ? Ys.lowMemoryVideo : {
                ...Ys.lowMemoryVideo,
                maxFps: Xs
              }
            }
          }(ds.platformType) : ss.videoConfig && (Es = ss.videoConfig, qs = ds.platformType, {
            ...Gs[qs],
            ...Es
          });
        var Es, qs;
        const Ns = (0, xd.c)(Xs);
        this.videoConfig = Xs && (0, xd.g)(Xs), (0, zj.p)("recorded" === Ns ? "video" : "dom_only", ss), this.manifest = new zs(ss.recordingId, ss.uploadToken, !ds.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: ss.expiresAtMs - 6e4,
          onSend: ss => {
            var ds;
            null === (ds = this.journal) || void 0 === ds || ds.manifestSent(ss)
          },
          onListed: ss => {
            let {
              list: ds,
              value: xs
            } = ss;
            var fs, Bs;
            if ("videoSegments" === ds) null === (fs = this.video.uploads) || void 0 === fs || fs.listed(xs.sequence, null !== (Bs = xs.parts) && void 0 !== Bs ? Bs : null);
            else if ("telemetrySegments" === ds) {
              var Gs;
              null === (Gs = this.journal) || void 0 === Gs || Gs.telemetrySettled(xs.sequence)
            } else {
              var Ys;
              null === (Ys = this.journal) || void 0 === Ys || Ys.domSettled(xs.sequence)
            }
          }
        }), !ds.dryRun && hj.b.supported && (this.journal = new Gj(new hj.b, ss, this.manifest.contents, (0, Us.d)())), this.debug = function() {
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
        }(), this.uploader = new Cj(Ys, ss.uploadToken, {
          ...Wj,
          maxBacklogBytes: mj[ds.platformType],
          wait: cj
        }, {
          onUploaded: (ss, ds) => {
            var xs;
            this.debug.uploadedBytesByKind[ss.kind] = (null !== (xs = this.debug.uploadedBytesByKind[ss.kind]) && void 0 !== xs ? xs : 0) + ss.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ss.meta, ds, ss.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (ss, ds, xs) => {
            var fs;
            if (console.warn(`Session replay dropped a ${ss.kind} segment: ${ds}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ss.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (fs = this.video.uploads) || void 0 === fs || fs.dropped(ss.meta);
            else if ("still" === ss.meta.type) this.stills.dropped(ss.meta);
            else if ("telemetry" === ss.meta.type && null !== xs) {
              var Bs;
              null === (Bs = this.journal) || void 0 === Bs || Bs.telemetrySettled(xs)
            } else if ("dom" === ss.meta.type && null !== xs) {
              var Gs;
              null === (Gs = this.journal) || void 0 === Gs || Gs.domSettled(xs)
            }
          },
          onStopped: ss => {
            this.stop(`uploads refused: ${ss}`)
          }
        }), this.stills = new Pj(this.uploader, this.manifest, Bs), this.pageExit = new Yj({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var ss, ds;
            null === (ss = this.dom) || void 0 === ss || ss.cut(), null === (ds = this.dom) || void 0 === ds || ds.cutAfterNextBatch()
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
        }), this.video = new lj({
          recording: ss,
          videoConfig: this.videoConfig,
          joinerAccess: fs,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: ds.dryRun ? {
            logStats: !0 === Qs.i.getItem("replayLogStats")
          } : Ps,
          platformType: ds.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, Ns);
        const Ks = ds.dryRun ? function() {
          var ss;
          const ds = null !== (ss = (0, ks.g)() ? Is.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ss ? ss : Qs.i.getItem("replayPostHogHost");
          return "string" === typeof ds && ds.length > 0 ? {
            apiHost: ds,
            projectApiKey: "dry-run"
          } : null
        }() : ss.posthog;
        if (this.ownFpsMonitor = null === Ks ? new fd.c({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, rs.k.subscribe("sessionReplayLowFps", (ss => {
            let {
              low: ds
            } = ss;
            this.isStopped || this.onLowFps(ds)
          })), rs.k.subscribe("sessionReplayStayProgress", (ss => {
            !this.isStopped && this.manifest.updateCurrentStay(ss) && this.manifest.sendSoon()
          })), rs.k.subscribe("sessionReplayGameQuit", (ss => {
            let {
              reasons: ds,
              gameName: xs
            } = ss;
            ds.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(xs) && this.pageExit.sendManifest()
          })), null !== ds.currentGame && (this.listStay(ds.currentGame), rs.k.EE("sessionReplayStayOpened", ds.currentGame.gameNameWithVariation)), this.start(ss.expiresAtMs), this.dom = null, null !== Ks) {
          const xs = new Ss(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: ss => this.isStopped || this.pageExit.isHiding || document.hidden && !ss
          }, this.journal, new bs.b, ds.dryRun ? null : new ls(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = xs, (0, aj.d)({
            recording: ss,
            posthog: Ks,
            videoStatus: this.video.videoStatus,
            dryRun: ds.dryRun,
            onDomBatch: ss => {
              xs.add(ss)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var ss, ds;
        return null !== (ss = null === (ds = this.videoConfig) || void 0 === ds ? void 0 : ds.manifestIntervalMs) && void 0 !== ss ? ss : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(ss) {
        const {
          lobbyName: ds,
          ...xs
        } = ss;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === ds ? xs : {
          ...xs,
          lobbyName: ds
        })
      }
      gameJoined(ss) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(ss), rs.k.EE("sessionReplayStayOpened", ss.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(ss, ds) {
        this.isStopped || (this.manifest.addCreatorGrant(ss, ds), this.manifest.send())
      }
      onLowFps(ss) {
        this.lowFpsOpen = ss, ss && this.manifest.flagCurrentGame("lowFps")
      }
      start(ss) {
        const ds = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var ss;
          this.flushTelemetry(), null === (ss = this.dom) || void 0 === ss || ss.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, ss - Date.now() - 6e4))), this.pageExit.listen(ds), this.telemetry.attach((0, tj.e)(), (() => {
          var ss;
          null === (ss = this.video.capture) || void 0 === ss || ss.onAfterRender()
        }), (0, Ys.x)(this.recording));
        for (const xs of ["error", "unhandledrejection"]) window.addEventListener(xs, (ss => {
          (0, Mj.c)(ss) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: ds
        });
        (0, xd.f)((() => {
          this.video.onCellular()
        }), ds), null !== this.journal && (0, nj.e)(ds)
      }
      stop(ss) {
        var ds, xs;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${ss}`), this.debug.stoppedReason = ss, this.lifetime.abort();
          for (const ss of this.timers) clearTimeout(ss);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, aj.s)(), this.telemetry.stop(), this.flushTelemetry(), null === (ds = this.dom) || void 0 === ds || ds.cut(), null === (xs = this.dom) || void 0 === xs || xs.close(), this.video.endVideo(), this.manifest.send(), (0, zj.p)("events_only", this.recording)
        }
      }
      onStateTick() {
        var ss, ds;
        const xs = this.video.canvasWatch.check();
        if (null === xs) return;
        const {
          cssSize: fs
        } = this.video.canvasWatch, Bs = Xs.e.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (ss = xs.backing) && void 0 !== ss ? ss : xs.canvas,
          cssWidth: fs.width,
          cssHeight: fs.height,
          renderer: xs.renderer,
          pingMs: Bs,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= oj && this.flushTelemetry();
        const Gs = this.telemetry.sampleFps(),
          Ys = document.hidden ? null : Gs;
        if (null === (ds = this.ownFpsMonitor) || void 0 === ds || ds.addSample(Ys, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: Ys,
            pingMs: Bs
          }), null !== this.video.capture) {
          const {
            averageMs: ss,
            fps: ds,
            grabPath: xs
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: ss,
            budgetFps: ds,
            grabPath: xs
          }
        }
      }
      onSegmentUploaded(ss, ds, xs) {
        var fs;
        if ("video" === ss.type) null === (fs = this.video.uploads) || void 0 === fs || fs.landed(ss, ds);
        else if ("still" === ss.type) this.stills.landed(ss);
        else if ("dom" === ss.type) {
          var Bs;
          null === (Bs = this.journal) || void 0 === Bs || Bs.domLanded(ds, ss.chunk), this.manifest.addDomSegment({
            sequence: ds,
            ...ss.chunk
          })
        } else {
          var Gs;
          null === (Gs = this.journal) || void 0 === Gs || Gs.telemetryLanded(ds, xs, ss.startMs, ss.endMs), this.manifest.addTelemetrySegment(ds, ss.startMs, ss.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: ss,
          startMs: ds,
          endMs: xs
        } = this.telemetry.takeChunk(), fs = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: ss,
          meta: {
            type: "telemetry",
            startMs: ds,
            endMs: xs
          }
        });
        var Bs;
        null !== fs && (null === (Bs = this.journal) || void 0 === Bs || Bs.telemetryQueued(fs, ss, ds, xs));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  36656: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs,
      g: () => Bs,
      k: () => Xs,
      l: () => Gs,
      o: () => Ys
    });
    const fs = 4194304,
      Bs = 16777216,
      Gs = 25,
      Ys = 4096,
      Xs = 8192
  },
  36647: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs,
      h: () => rs,
      k: () => Bs,
      l: () => Xs,
      n: () => Ys,
      q: () => qs,
      s: () => Es,
      t: () => Ns
    });
    var fs = xs(36656);
    const Bs = "/v1/part",
      Gs = "/v1/finish",
      Ys = "/v1/release",
      Xs = "/v1/relay",
      rs = fs.d,
      Es = 6e4,
      qs = 15e3;

    function Ns(ss) {
      return Math.ceil(ss / 16384 * 1e3)
    }
  },
  8280: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ws,
      g: () => cs
    });
    var fs = xs(8283);
    const Bs = 827609666,
      Gs = 2,
      Ys = 1,
      Xs = 13,
      rs = 1,
      Es = 2,
      qs = 3,
      Ns = 4,
      Ks = 5,
      ws = 7,
      Ls = 19,
      Vs = 6,
      Fs = 7,
      is = 7,
      Os = 1,
      ps = 2,
      us = 4,
      gs = 65535,
      es = 10,
      Rs = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      Ss = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function bs(ss) {
      return Math.max(0, Math.min(gs, Math.round(ss)))
    }
    class Ws {
      constructor(ss) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(ss)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - Xs
      }
      writeFrame(ss, ds) {
        this.reserve(ws);
        const xs = this.view,
          fs = this.length;
        xs.setUint8(fs, rs), xs.setUint32(fs + 1, this.timeUnits(ss), !0), xs.setUint16(fs + 5, bs(100 * ds), !0), this.length += ws
      }
      writeState(ss, ds) {
        this.reserve(Ls);
        const xs = this.view,
          fs = this.length;
        xs.setUint8(fs, Es), xs.setUint32(fs + 1, this.timeUnits(ss), !0), xs.setUint16(fs + 5, bs(ds.backingWidth), !0), xs.setUint16(fs + 7, bs(ds.backingHeight), !0), xs.setUint16(fs + 9, bs(ds.cssWidth), !0), xs.setUint16(fs + 11, bs(ds.cssHeight), !0), xs.setUint16(fs + 13, bs(100 * ds.devicePixelRatio), !0), xs.setUint8(fs + 15, Rs.indexOf(ds.renderer)), xs.setUint16(fs + 16, null === ds.pingMs ? gs : bs(Math.min(ds.pingMs, gs - 1)), !0), xs.setUint8(fs + 18, (ds.hidden ? 1 : 0) | (7 & ds.qualityLevel) << 1), this.length += Ls
      }
      writeEvent(ss, ds) {
        this.reserve(Vs);
        const xs = this.length;
        this.view.setUint8(xs, qs), this.view.setUint32(xs + 1, this.timeUnits(ss), !0), this.view.setUint8(xs + 5, Ss.indexOf(ds)), this.length += Vs
      }
      writeActions(ss, ds) {
        this.reserve(Fs);
        const xs = this.length;
        this.view.setUint8(xs, Ns), this.view.setUint32(xs + 1, this.timeUnits(ss), !0), this.view.setUint16(xs + 5, ds, !0), this.length += Fs
      }
      writeKey(ss, ds, xs, fs, Bs) {
        this.reserve(is);
        const Gs = this.length;
        this.view.setUint8(Gs, Ks), this.view.setUint32(Gs + 1, this.timeUnits(ss), !0), this.view.setUint8(Gs + 5, ds), this.view.setUint8(Gs + 6, (xs ? Os : 0) | (fs ? ps : 0) | (Bs ? us : 0)), this.length += is
      }
      takeChunk(ss) {
        const ds = this.buffer.slice(0, this.length);
        return this.startChunk(ss), ds
      }
      startChunk(ss) {
        this.baseEpochMs = ss, this.view.setUint32(0, Bs, !0), this.view.setUint8(4, Gs), this.view.setFloat64(5, ss, !0), this.length = Xs
      }
      timeUnits(ss) {
        return Math.max(0, Math.round((ss - this.baseEpochMs) * es))
      }
      reserve(ss) {
        if (this.length + ss <= this.buffer.byteLength) return;
        const ds = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(ds).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = ds, this.view = new DataView(ds)
      }
    }

    function cs(ss) {
      const ds = new DataView(ss),
        xs = ss.byteLength < Xs ? 0 : ds.getUint8(4);
      if (xs < Ys || xs > Gs || ds.getUint32(0, !0) !== Bs) throw new Error(`Not a version ${Ys}-${Gs} replay telemetry chunk`);
      const bs = ds.getFloat64(5, !0),
        Ws = {
          baseEpochMs: bs,
          inputRecorded: xs >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        cs = ss => bs + ds.getUint32(ss, !0) / es;
      let Hs = Xs;
      for (; Hs < ss.byteLength;) {
        const ss = ds.getUint8(Hs);
        if (ss === rs) Ws.frames.push({
          atMs: cs(Hs + 1),
          cpuFrameMs: ds.getUint16(Hs + 5, !0) / 100
        }), Hs += ws;
        else if (ss === Es) {
          var vs;
          const ss = ds.getUint16(Hs + 16, !0),
            xs = ds.getUint8(Hs + 18);
          Ws.states.push({
            atMs: cs(Hs + 1),
            backingWidth: ds.getUint16(Hs + 5, !0),
            backingHeight: ds.getUint16(Hs + 7, !0),
            cssWidth: ds.getUint16(Hs + 9, !0),
            cssHeight: ds.getUint16(Hs + 11, !0),
            devicePixelRatio: ds.getUint16(Hs + 13, !0) / 100,
            renderer: null !== (vs = Rs[ds.getUint8(Hs + 15)]) && void 0 !== vs ? vs : "unknown",
            pingMs: ss === gs ? null : ss,
            hidden: 1 === (1 & xs),
            qualityLevel: xs >> 1 & 7
          }), Hs += Ls
        } else if (ss === qs) {
          var Us;
          Ws.events.push({
            atMs: cs(Hs + 1),
            event: null !== (Us = Ss[ds.getUint8(Hs + 5)]) && void 0 !== Us ? Us : "none"
          }), Hs += Vs
        } else if (ss === Ns && Ws.inputRecorded) Ws.actions.push({
          atMs: cs(Hs + 1),
          bits: ds.getUint16(Hs + 5, !0)
        }), Hs += Fs;
        else {
          if (ss !== Ks || !Ws.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ss} at byte ${Hs}`);
          {
            var Ts;
            const ss = ds.getUint8(Hs + 6);
            Ws.keys.push({
              atMs: cs(Hs + 1),
              code: null !== (Ts = fs.d[ds.getUint8(Hs + 5)]) && void 0 !== Ts ? Ts : fs.d[0],
              down: 0 !== (ss & Os),
              bound: 0 !== (ss & ps),
              inPlay: 0 !== (ss & us)
            }), Hs += is
          }
        }
      }
      return Ws
    }
  },
  38859: ss => {
    ss.exports = function(ss, ds, xs, fs) {
      var Bs = self || window;
      try {
        try {
          var Gs;
          try {
            Gs = new Bs.Blob([ss])
          } catch (Es) {
            (Gs = new(Bs.BlobBuilder || Bs.WebKitBlobBuilder || Bs.MozBlobBuilder || Bs.MSBlobBuilder)).append(ss), Gs = Gs.getBlob()
          }
          var Ys = Bs.URL || Bs.webkitURL,
            Xs = Ys.createObjectURL(Gs),
            rs = new Bs[ds](Xs, xs);
          return Ys.revokeObjectURL(Xs), rs
        } catch (Es) {
          return new Bs[ds]("data:application/javascript,".concat(encodeURIComponent(ss)), xs)
        }
      } catch (Es) {
        if (!fs) throw Error("Inline worker is not supported");
        return new Bs[ds](fs, xs)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);