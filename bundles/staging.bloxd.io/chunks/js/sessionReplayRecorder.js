export const id = 70;
export const ids = [70];
export const modules = {
  43021: (ss, Cs, ts) => {
    function ks() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function os(ss) {
      return ss instanceof Uint8Array && (!ks() || !Buffer.isBuffer(ss))
    }

    function Es(ss) {
      return ss instanceof ArrayBuffer
    }

    function Ps(ss) {
      return !!ks() && Buffer.isBuffer(ss)
    }
    var Os = ts(43029).d,
      zs = ts(43032).b,
      hs = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Cs.d = function(ss) {
      if (!os(ss) && !Es(ss) && !Ps(ss)) throw new TypeError(hs);
      var Cs = !1,
        ts = !1;
      os(ss) ? Cs = !0 : Es(ss) && (ts = !0, ss = new Uint8Array(ss));
      var ks, Os, ps, xs = new zs(ss),
        Ds = xs.maxCompressedLength();
      if (Cs ? (ks = new Uint8Array(Ds), ps = xs.compressToBuffer(ks)) : ts ? (ks = new ArrayBuffer(Ds), Os = new Uint8Array(ks), ps = xs.compressToBuffer(Os)) : (ks = Buffer.alloc(Ds), ps = xs.compressToBuffer(ks)), !ks.slice) {
        var qs = new Uint8Array(Array.prototype.slice.call(ks, 0, ps));
        if (Cs) return qs;
        if (ts) return qs.buffer;
        throw new Error("Not implemented")
      }
      return ks.slice(0, ps)
    }
  },
  43032: (ss, Cs) => {
    var ts = new Array(15);

    function ks(ss, Cs) {
      return 506832829 * ss >>> Cs
    }

    function os(ss, Cs) {
      return ss[Cs] + (ss[Cs + 1] << 8) + (ss[Cs + 2] << 16) + (ss[Cs + 3] << 24)
    }

    function Es(ss, Cs, ts) {
      return ss[Cs] === ss[ts] && ss[Cs + 1] === ss[ts + 1] && ss[Cs + 2] === ss[ts + 2] && ss[Cs + 3] === ss[ts + 3]
    }

    function Ps(ss, Cs, ts, ks, os) {
      return ts <= 60 ? (ks[os] = ts - 1 << 2, os += 1) : ts < 256 ? (ks[os] = 240, ks[os + 1] = ts - 1, os += 2) : (ks[os] = 244, ks[os + 1] = ts - 1 & 255, ks[os + 2] = ts - 1 >>> 8, os += 3),
        function(ss, Cs, ts, ks, os) {
          var Es;
          for (Es = 0; Es < os; Es++) ts[ks + Es] = ss[Cs + Es]
        }(ss, Cs, ks, os, ts), os + ts
    }

    function Os(ss, Cs, ts, ks) {
      return ks < 12 && ts < 2048 ? (ss[Cs] = 1 + (ks - 4 << 2) + (ts >>> 8 << 5), ss[Cs + 1] = 255 & ts, Cs + 2) : (ss[Cs] = 2 + (ks - 1 << 2), ss[Cs + 1] = 255 & ts, ss[Cs + 2] = ts >>> 8, Cs + 3)
    }

    function zs(ss, Cs, ts, ks) {
      for (; ks >= 68;) Cs = Os(ss, Cs, ts, 64), ks -= 64;
      return ks > 64 && (Cs = Os(ss, Cs, ts, 60), ks -= 60), Os(ss, Cs, ts, ks)
    }

    function hs(ss, Cs, Os, hs, ps) {
      for (var xs = 1; 1 << xs <= Os && xs <= 14;) xs += 1;
      var Ds = 32 - (xs -= 1);
      "undefined" === typeof ts[xs] && (ts[xs] = new Uint16Array(1 << xs));
      var qs, fs = ts[xs];
      for (qs = 0; qs < fs.length; qs++) fs[qs] = 0;
      var Hs, Ts, Ms, ws, Xs, As, Ss, us, ns, vs, ls = Cs + Os,
        Vs = Cs,
        Gs = Cs,
        as = !0;
      if (Os >= 15)
        for (Hs = ls - 15, Ms = ks(os(ss, Cs += 1), Ds); as;) {
          As = 32, ws = Cs;
          do {
            if (Ts = Ms, Ss = As >>> 5, As += 1, ws = (Cs = ws) + Ss, Cs > Hs) {
              as = !1;
              break
            }
            Ms = ks(os(ss, ws), Ds), Xs = Vs + fs[Ts], fs[Ts] = Cs - Vs
          } while (!Es(ss, Cs, Xs));
          if (!as) break;
          ps = Ps(ss, Gs, Cs - Gs, hs, ps);
          do {
            for (us = Cs, ns = 4; Cs + ns < ls && ss[Cs + ns] === ss[Xs + ns];) ns += 1;
            if (Cs += ns, ps = zs(hs, ps, us - Xs, ns), Gs = Cs, Cs >= Hs) {
              as = !1;
              break
            }
            fs[ks(os(ss, Cs - 1), Ds)] = Cs - 1 - Vs, Xs = Vs + fs[vs = ks(os(ss, Cs), Ds)], fs[vs] = Cs - Vs
          } while (Es(ss, Cs, Xs));
          if (!as) break;
          Ms = ks(os(ss, Cs += 1), Ds)
        }
      return Gs < ls && (ps = Ps(ss, Gs, ls - Gs, hs, ps)), ps
    }

    function ps(ss) {
      this.array = ss
    }
    ps.prototype.maxCompressedLength = function() {
      var ss = this.array.length;
      return 32 + ss + Math.floor(ss / 6)
    }, ps.prototype.compressToBuffer = function(ss) {
      var Cs, ts = this.array,
        ks = ts.length,
        os = 0,
        Es = 0;
      for (Es = function(ss, Cs, ts) {
          do {
            Cs[ts] = 127 & ss, (ss >>>= 7) > 0 && (Cs[ts] += 128), ts += 1
          } while (ss > 0);
          return ts
        }(ks, ss, Es); os < ks;) Es = hs(ts, os, Cs = Math.min(ks - os, 65536), ss, Es), os += Cs;
      return Es
    }, Cs.b = ps
  },
  43029: (ss, Cs) => {
    var ts = [0, 255, 65535, 16777215, 4294967295];

    function ks(ss, Cs, ts, ks, os) {
      var Es;
      for (Es = 0; Es < os; Es++) ts[ks + Es] = ss[Cs + Es]
    }

    function os(ss, Cs, ts, ks) {
      var os;
      for (os = 0; os < ks; os++) ss[Cs + os] = ss[Cs - ts + os]
    }

    function Es(ss) {
      this.array = ss, this.pos = 0
    }
    Es.prototype.readUncompressedLength = function() {
      for (var ss, Cs, ts = 0, ks = 0; ks < 32 && this.pos < this.array.length;) {
        if (ss = this.array[this.pos], this.pos += 1, (Cs = 127 & ss) << ks >>> ks !== Cs) return -1;
        if (ts |= Cs << ks, ss < 128) return ts;
        ks += 7
      }
      return -1
    }, Es.prototype.uncompressToBuffer = function(ss) {
      for (var Cs, Es, Ps, Os, zs = this.array, hs = zs.length, ps = this.pos, xs = 0; ps < zs.length;)
        if (Cs = zs[ps], ps += 1, 0 === (3 & Cs)) {
          if ((Es = 1 + (Cs >>> 2)) > 60) {
            if (ps + 3 >= hs) return !1;
            Ps = Es - 60, Es = 1 + ((Es = zs[ps] + (zs[ps + 1] << 8) + (zs[ps + 2] << 16) + (zs[ps + 3] << 24)) & ts[Ps]), ps += Ps
          }
          if (ps + Es > hs) return !1;
          ks(zs, ps, ss, xs, Es), ps += Es, xs += Es
        } else {
          switch (3 & Cs) {
            case 1:
              Es = 4 + (Cs >>> 2 & 7), Os = zs[ps] + (Cs >>> 5 << 8), ps += 1;
              break;
            case 2:
              if (ps + 1 >= hs) return !1;
              Es = 1 + (Cs >>> 2), Os = zs[ps] + (zs[ps + 1] << 8), ps += 2;
              break;
            case 3:
              if (ps + 3 >= hs) return !1;
              Es = 1 + (Cs >>> 2), Os = zs[ps] + (zs[ps + 1] << 8) + (zs[ps + 2] << 16) + (zs[ps + 3] << 24), ps += 4
          }
          if (0 === Os || Os > xs) return !1;
          os(ss, xs, Os, Es), xs += Es
        } return !0
    }, Cs.d = Es
  },
  43015: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      SessionReplayRecorder: () => Et
    });
    const ks = {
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
      os = {
        ...ks,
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
      Es = {
        desktop: ks,
        mobile: os,
        tablet: os
      };
    var Ps = ts(4482),
      Os = ts(4506),
      zs = ts(14),
      hs = ts(36499);
    const ps = [2, 4, 9, 3],
      xs = Ps.g,
      Ds = [xs.MouseInteraction, xs.MouseMove, xs.TouchMove],
      qs = [xs.MouseMove, xs.MouseInteraction, xs.Scroll, xs.ViewportResize, xs.Input, xs.TouchMove, xs.MediaInteraction, xs.Drag],
      fs = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function Hs(ss) {
      if ("object" !== typeof ss || null === ss || Array.isArray(ss)) return !1;
      const Cs = ss.timestamp;
      return "number" === typeof Cs && Cs > 0 && Cs <= 864e13
    }

    function Ts(ss) {
      var Cs;
      return ss.type === Ps.d.IncrementalSnapshot ? null === (Cs = ss.data) || void 0 === Cs ? void 0 : Cs.source : void 0
    }
    class Ms {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(ss) {
        this.eventCount++;
        const Cs = Ts(ss);
        this.timestamps.push(ss.timestamp), this.active.push(function(ss) {
          var Cs;
          return qs.includes(Ts(ss)) || ss.type === Ps.d.Custom && (null === (Cs = ss.data) || void 0 === Cs ? void 0 : Cs.tag) === Ps.q.active
        }(ss));
        const ts = function(ss) {
          var Cs;
          const ts = ss.data;
          if (ss.type === Ps.d.Custom && "$json_ld" === (null === ts || void 0 === ts ? void 0 : ts.tag)) return;
          const ks = "string" === typeof(null === ts || void 0 === ts ? void 0 : ts.href) ? ts.href.trim() : void 0,
            os = "string" === typeof(null === ts || void 0 === ts || null === (Cs = ts.payload) || void 0 === Cs ? void 0 : Cs.href) ? ts.payload.href.trim() : void 0;
          return ks || os || void 0
        }(ss);
        ts && this.addUrl(ts), Cs === xs.MouseInteraction && ps.includes(ss.data.type) && this.clickCount++, Cs === xs.Input && this.keypressCount++, Ds.includes(Cs) && this.mouseActivityCount++;
        const ks = ss.data;
        if (ss.type === Ps.d.Plugin && "rrweb/console@1" === (null === ks || void 0 === ks ? void 0 : ks.plugin)) {
          var os;
          const ss = fs.get(null === (os = ks.payload) || void 0 === os ? void 0 : os.level);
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
        const Cs = ss.slice(0, hs.l);
        this.firstUrl ??= Cs, this.urls.size < hs.j && !this.urls.has(Cs) && this.urlsLength + Cs.length <= hs.g && (this.urls.add(Cs), this.urlsLength += Cs.length)
      }
      activeMs() {
        var ss;
        const Cs = this.timestamps.map(((ss, Cs) => Cs)).sort(((ss, Cs) => this.timestamps[ss] - this.timestamps[Cs]));
        let ts = 0,
          ks = null,
          os = 0;
        for (const Ps of Cs) {
          const ss = this.timestamps[Ps],
            Cs = this.active[Ps],
            Os = !ks || Cs && !ks.isActive || ks.isActive && os + 5e3 < ss;
          var Es;
          if (os = Cs ? ss : os, Os) null !== (Es = ks) && void 0 !== Es && Es.isActive && (ts += Math.max(1, ks.end - ks.start)), ks = {
            start: ss,
            end: ss,
            isActive: Cs
          };
          else ks.end = ss
        }
        return null !== (ss = ks) && void 0 !== ss && ss.isActive && (ts += Math.max(1, ks.end - ks.start)), Math.floor(ts)
      }
    }
    const ws = hs.e / 3;
    class Xs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = ss, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Ms, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get Ix() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(ss) {
        const Cs = ss.events.filter(Hs),
          ts = Cs.map((Cs => JSON.stringify([ss.windowId, Cs]) + "\n"));
        if (0 === ts.length) return [];
        const ks = [],
          os = ts.reduce(((ss, Cs) => ss + Cs.length), 0);
        !this.Ix && this.chars + os > this.chunkChars && ks.push(this.finish());
        let Es = !1;
        return Cs.forEach(((ss, Cs) => {
          const os = ts[Cs];
          !this.Ix && this.chars + os.length > this.chunkChars && (ks.push(this.finish()), Es = !1), Es || (this.counter.addMessage(), Es = !0), this.counter.addEvent(ss), this.lines.push(os), this.chars += os.length, this.startMs = Math.min(this.startMs, ss.timestamp), this.endMs = Math.max(this.endMs, ss.timestamp), this.holdsSnapshot ||= ss.type === Ps.d.FullSnapshot || ss.type === Ps.d.Meta
        })), ks.filter((ss => null !== ss))
      }
      finish() {
        if (this.Ix) return null;
        const {
          startMs: ss,
          endMs: Cs,
          counter: ts,
          holdsSnapshot: ks,
          chunkIndex: os,
          tailedChars: Es
        } = this, Ps = {
          text: this.lines.join(""),
          startMs: ss,
          endMs: Cs,
          counter: ts,
          holdsSnapshot: ks,
          chunkIndex: os,
          tailedChars: Es
        };
        return this.reset(), Ps
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > ws) return null;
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
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Ms, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function As(ss) {
      let {
        text: Cs
      } = ss;
      return Cs.length <= ws
    }

    function Ss(ss) {
      const {
        text: Cs,
        startMs: ts,
        endMs: ks,
        counter: os,
        chunkIndex: Es,
        tailedChars: Ps
      } = ss;
      return Ps !== Cs.length && As(ss) ? {
        chunkIndex: Es,
        fromChar: Ps,
        text: Cs.slice(Ps),
        startMs: ts,
        endMs: ks,
        summary: os.finish(0)
      } : null
    }

    function us(ss, Cs) {
      let {
        startMs: ts,
        endMs: ks,
        counter: os,
        holdsSnapshot: Es
      } = ss, {
        bytes: Ps,
        inflatedBytes: Os
      } = Cs;
      return Ps.byteLength > hs.c || Os > hs.e ? (console.warn(`Session replay: dropped a ${Os}-byte page recording chunk, over the size limits`), null) : {
        bytes: Ps,
        startMs: ts,
        endMs: ks,
        summary: os.finish(Os),
        holdsSnapshot: Es
      }
    }
    var ns = ts(43018);
    class vs {
      constructor(ss, Cs, ts, ks, os) {
        this.uploader = ss, this.timing = Cs, this.journal = ts, this.packer = ks, this.exit = os, this.writer = new Xs, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(ss) {
        this.pack(this.writer.add(ss)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const Cs = this.journal;
        null === Cs || null !== this.tailTimer || this.writer.Ix || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const ss = this.writer.takeTail();
          null !== ss && Cs.domTail(ss)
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
        if (!this.tickedSinceVideoCut || this.writer.Ix) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const ss = this.packing[this.packing.length - 1];
        return void 0 !== ss ? new Promise((Cs => {
          const ts = ss.onQueued;
          ss.onQueued = () => {
            null === ts || void 0 === ts || ts(), Cs()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(ss) {
        const Cs = ss.filter((ss => {
            const Cs = function(ss) {
              let {
                text: Cs
              } = ss;
              return Cs.length <= hs.e || (console.warn(`Session replay: dropped a page recording chunk of ${Cs.length} characters, over the size limits`), !1)
            }(ss);
            var ts;
            Cs || (null === (ts = this.journal) || void 0 === ts || ts.domTailDropped(ss.chunkIndex));
            return Cs
          })),
          ts = this.journalWorks() && Cs.every((ss => As(ss))) && this.packing.every((ss => ss.journalled));
        if (this.timing.packsNow(ts)) {
          for (const ss of Cs) this.packing.push({
            text: ss,
            packed: null,
            journalled: this.tailHolds(ss)
          });
          for (const ss of [...this.packing]) this.packHere(ss);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const ks of Cs) {
          const ss = null === this.journal ? null : Ss(ks);
          null !== ss && this.journal.domTail(ss);
          const Cs = {
            text: ks,
            packed: null,
            journalled: this.tailHolds(ks)
          };
          this.packing.push(Cs), this.packer.pack(ks.text).then((ss => {
            Cs.packed = ss, this.queuePacked()
          }), (() => {
            this.packHere(Cs), this.queuePacked()
          }))
        }
      }
      packHere(ss) {
        const Cs = this.packing.indexOf(ss);
        if (!(Cs < 0)) try {
          ss.packed ??= (0, ns.c)(ss.text.text)
        } catch (os) {
          var ts, ks;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", os), this.packing.splice(Cs, 1), null === (ts = this.journal) || void 0 === ts || ts.domTailDropped(ss.text.chunkIndex), null === (ks = ss.onQueued) || void 0 === ks || ks.call(ss)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(ss) {
        return this.journalWorks() && As(ss)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: ss,
            packed: Cs,
            onQueued: ts
          } = this.packing.shift();
          this.enqueue(ss.chunkIndex, us(ss, Cs)), null === ts || void 0 === ts || ts()
        }
      }
      enqueue(ss, Cs) {
        var ts, ks;
        if (null === Cs) return void(null === (ks = this.journal) || void 0 === ks || ks.domTailDropped(ss));
        const {
          startMs: os,
          endMs: Es,
          summary: Ps,
          holdsSnapshot: Os
        } = Cs, zs = Cs.bytes.buffer, hs = {
          startMs: os,
          endMs: Es,
          byteLength: zs.byteLength,
          summary: Ps
        }, ps = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: zs,
          meta: {
            type: "dom",
            chunk: hs
          },
          dropLast: Os
        };
        if (null !== (ts = this.exit) && void 0 !== ts && ts.takes(zs.byteLength)) return void this.exit.send(ps, ss);
        const xs = this.uploader.enqueue(ps);
        var Ds, qs;
        null === xs ? null === (Ds = this.journal) || void 0 === Ds || Ds.domTailDropped(ss) : null === (qs = this.journal) || void 0 === qs || qs.domQueued(xs, zs, hs, ss)
      }
    }
    var ls = ts(43040),
      Vs = ts(43060),
      Gs = ts(5144),
      as = ts(43043),
      Fs = ts(8422),
      Bs = ts(43052),
      bs = ts(43068),
      cs = ts(43073),
      Ks = ts(43079);

    function Rs() {
      return (0, Bs.c)().manifestUrl
    }
    const Ls = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class gs {
      constructor(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = Cs, this.sendEnabled = ts, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...Ls,
          ...ks
        };
        const os = Math.round((0, as.d)());
        this.manifest = {
          recordingId: ss,
          startedAtMs: os,
          endedAtMs: os,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(ss, Cs, ts) {
        const ks = {
            sequence: ss,
            ...Cs,
            startMs: Math.round(Cs.startMs),
            endMs: Math.round(Cs.endMs),
            ...null === ts ? {} : {
              parts: ts
            }
          },
          os = this.manifest.videoSegments.findIndex((Cs => Cs.sequence === ss)); - 1 === os ? this.manifest.videoSegments.push(ks) : this.manifest.videoSegments[os] = ks, this.sendSoon()
      }
      setStill(ss, Cs) {
        var ts, ks;
        ss > (null !== (ts = null === (ks = this.manifest.still) || void 0 === ks ? void 0 : ks.atMs) && void 0 !== ts ? ts : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(ss),
          sequence: Cs
        }, this.sendSoon())
      }
      addTelemetrySegment(ss, Cs, ts) {
        this.manifest.telemetrySegments.push({
          sequence: ss,
          startMs: Math.round(Cs),
          endMs: Math.round(ts)
        }), this.sendSoon()
      }
      addDomSegment(ss) {
        this.pendingDom.add(ss), this.sendSoon(2e3)
      }
      addCreatorGrant(ss, Cs) {
        this.creatorGrants.set(ss, Cs)
      }
      gameJoined(ss) {
        this.gameLeft(), this.manifest.games.push({
          ...ss,
          joinedAtMs: Math.round((0, as.d)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(ss) {
        const Cs = this.manifest.games.at(-1);
        return !(!Cs || (null === ss ? null !== Cs.leftAtMs : Cs.gameNameWithVariation !== ss)) && (Cs.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(ss) {
        const Cs = this.manifest.games.at(-1);
        Cs && null === Cs.leftAtMs && (Cs[ss] = !0)
      }
      updateCurrentStay(ss) {
        var Cs, ts, ks;
        const os = this.manifest.games.at(-1);
        if (!os || null !== os.leftAtMs) return !1;
        const Es = (0, Fs.o)(os.furthestStep, ss.furthestStep),
          Ps = Math.max(null !== (Cs = os.unboundKeyPresses) && void 0 !== Cs ? Cs : 0, null !== (ts = ss.unboundKeyPresses) && void 0 !== ts ? ts : 0);
        return (Es !== os.furthestStep || Ps !== (null !== (ks = os.unboundKeyPresses) && void 0 !== ks ? ks : 0)) && (void 0 !== Es && (os.furthestStep = Es), Ps > 0 && (os.unboundKeyPresses = Ps), !0)
      }
      gameLeft() {
        const ss = this.manifest.games.at(-1);
        ss && null === ss.leftAtMs && (ss.leftAtMs = Math.round((0, as.d)()))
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
        var Cs;
        if (this.sending) return void(this.queuedSend = Us(null !== (Cs = this.queuedSend) && void 0 !== Cs ? Cs : [], ss));
        const ts = this.prepareSend(ss);
        null !== ts && (this.sending = !0, this.postInTurn(ts).then((ss => {
          this.sending = !1, this.retries = "retryLater" === ss ? this.retries + 1 : 0;
          const Cs = this.queuedSend;
          null !== Cs ? (this.queuedSend = null, this.send(Cs)) : "retryLater" === ss && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: ts
          }
          of null !== (Cs = this.prepareSend(ss)) && void 0 !== Cs ? Cs : []) {
          var Cs;
          bs.e.sendBeacon(Rs(), JSON.stringify(ts)) || (0, cs.c)(Rs(), ts)
        }
      }
      async postInTurn(ss) {
        for (const {
            request: Cs,
            items: ts
          }
          of ss) {
          const ss = await (0, cs.c)(Rs(), Cs);
          if ("retryLater" === ss) return ss;
          for (const Cs of ts) Cs.ack("uploaded" === ss);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(ss, Cs) {
        const ts = Date.now() + ss;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= ts) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const ks = setTimeout((() => {
          this.send(Cs())
        }), ss);
        this.sendTimer = {
          timer: ks,
          dueMs: ts
        }
      }
      prepareSend(ss) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, as.d)());
        const Cs = this.pendingItems(ss);
        return this.options.onSend({
          ...this.manifest,
          games: Cs.flatMap((ss => "games" === ss.list ? [ss.value] : []))
        }), (0, Ks.c)(this.requestBase(this.manifest.endedAtMs), Cs)
      }
      requestBase(ss) {
        const {
          recordingId: Cs,
          startedAtMs: ts,
          still: ks
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: Cs,
            startedAtMs: ts,
            endedAtMs: ss,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === ks ? {} : {
              still: ks
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(ss) {
        const Cs = [];
        for (const ks of this.creatorGrants.values()) this.ackedGrants.has(ks) || Cs.push({
          list: "creatorGrants",
          value: ks,
          ack: () => {
            this.ackedGrants.add(ks)
          }
        });
        for (const ks of this.manifest.games) {
          const ss = JSON.stringify(ks);
          this.ackedGames.get(ks) !== ss && Cs.push({
            list: "games",
            value: {
              ...ks
            },
            ack: () => {
              this.ackedGames.set(ks, ss)
            }
          })
        }
        for (const ks of this.manifest.videoSegments) this.ackedVideo.get(ks.sequence) !== ks && Cs.push({
          list: "videoSegments",
          value: ks,
          ack: ss => {
            this.ackedVideo.set(ks.sequence, ks), ss && this.options.onListed({
              list: "videoSegments",
              value: ks
            })
          }
        });
        const ts = new Set;
        for (const ks of this.manifest.telemetrySegments) ts.add(ks.sequence), this.ackedTelemetry.has(ks) || Cs.push({
          list: "telemetrySegments",
          value: ks,
          ack: ss => {
            this.ackedTelemetry.add(ks), ss && this.options.onListed({
              list: "telemetrySegments",
              value: ks
            })
          }
        });
        for (const ks of this.pendingDom) Cs.push({
          list: "domSegments",
          value: ks,
          ack: ss => {
            this.pendingDom.delete(ks), ss && this.options.onListed({
              list: "domSegments",
              value: ks
            })
          }
        });
        for (const ks of Us([], ss)) ts.has(ks.sequence) || Cs.push({
          list: "telemetrySegments",
          value: ks,
          ack: () => {}
        });
        return Cs
      }
    }

    function Us(ss, Cs) {
      const ts = [...ss];
      for (const ks of Cs) ts.some((ss => ss.sequence === ks.sequence)) || ts.push({
        sequence: ks.sequence,
        startMs: Math.round(ks.startMs),
        endMs: Math.round(ks.endMs)
      });
      return ts
    }
    class ys {
      constructor(ss, Cs, ts, ks) {
        this.manifest = ss, this.uploader = Cs, this.journal = ts, this.leaving = ks
      }
      takes(ss) {
        return this.leaving() && ss <= Vs.e
      }
      send(ss, Cs) {
        var ts;
        const ks = this.uploader.takeSequence("dom"),
          {
            chunk: os
          } = ss.meta;
        null === (ts = this.journal) || void 0 === ts || ts.domQueued(ks, ss.bytes, os, Cs);
        const Es = this.manifest.requestBase(Math.max(Math.round((0, as.d)()), os.endMs)),
          Ps = {
            ...Es,
            manifest: {
              ...Es.manifest,
              domSegments: [{
                sequence: ks,
                ...os
              }]
            },
            domChunks: [(0, Gs.h)(new Uint8Array(ss.bytes))]
          };
        (0, cs.c)(Rs(), Ps).then((Cs => {
          var ts;
          "uploaded" === Cs ? null === (ts = this.journal) || void 0 === ts || ts.domSettled(ks) : this.uploader.enqueue({
            ...ss,
            sequence: ks
          })
        }))
      }
    }
    var Ws = ts(4799),
      is = ts(91),
      rs = ts(100),
      Zs = ts(21),
      Qs = ts(6178);
    const Is = {
      logStats: !1
    };

    function Ys(ss) {
      const Cs = Zs.i.getItem(ss);
      return "number" === typeof Cs && Number.isFinite(Cs) ? Cs : null
    }

    function ds(ss, Cs, ts, ks) {
      const os = Zs.i.getItem(ss);
      return os === Cs ? [(0, is.getOperatingSystem)()] : os === ts ? [] : ks
    }

    function es(ss) {
      const Cs = Zs.i.getItem("replayGrab");
      return "stream" === Cs ? [(0, Ws.e)()] : "videoFrame" === Cs || "bitmap" === Cs ? [] : ss
    }
    var Ns = ts(36492),
      ms = ts(1444),
      sC = ts(43085),
      CC = ts(43094);

    function tC(ss) {
      return `replayJoiner/${ss}`
    }
    class kC {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bs.e;
        this.baseUrl = ss, this.keepalive = Cs
      }
      postPart(ss, Cs) {
        const ts = (0, sC.f)(ss, Cs),
          ks = Ns.s + (0, Ns.x)(ts.size);
        return this.post(Ns.j, ts, ts.size, ks, ss.sequence)
      }
      finish(ss) {
        const Cs = JSON.stringify(ss);
        return this.post(Ns.e, Cs, (0, bs.h)(Cs), 2 * Ns.s, ss.sequence)
      }
      release(ss) {
        return !this.keepalive.isInFlight(tC(ss.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Ns.o}`, JSON.stringify(ss))
      }
      async post(ss, Cs, ts, ks, os) {
        const Es = `${this.baseUrl}${ss}`,
          Ps = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Cs,
            signal: (0, ms.A)(ks)
          },
          Os = ts <= bs.d ? await this.keepalive.fetch(Es, Ps, ts, tC(os)) : await fetch(Es, Ps);
        if (!Os.ok) throw new CC.c(`Part joiner ${ss} failed with ${Os.status}`, Os.status);
        return await Os.json()
      }
    }

    function oC(ss) {
      return {
        releaseUrl: `${ss.url}${Ns.o}`,
        token: ss.token,
        relay: {
          url: `${ss.url}${Ns.m}`,
          maxBytes: Ns.h
        }
      }
    }
    var EC = ts(6194);

    function PC(ss) {
      return {
        ...ss,
        videoSegments: [],
        telemetrySegments: [],
        games: ss.games.map((ss => ({
          ...ss
        })))
      }
    }
    class OC {
      constructor(ss, Cs, ts, ks) {
        var os;
        this.journal = ss, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: Cs.recordingId,
          uploadToken: Cs.uploadToken,
          expiresAtMs: Cs.expiresAtMs,
          nextVideoSequence: 0,
          manifest: PC(ts),
          endpoints: ks,
          lateUploadUntilMs: Cs.expiresAtMs + Vs.i,
          ...void 0 === Cs.partJoiner ? {} : {
            partJoiner: oC(Cs.partJoiner)
          }
        }, null === (os = navigator.locks) || void 0 === os || os.request((0, EC.r)(Cs.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(ss) {
        this.record.manifest = PC(ss), this.putRecording()
      }
      videoQueued(ss, Cs) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, Cs + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), ss, Cs)
      }
      videoPartLanded(ss, Cs, ts) {
        this.landedVideo.set(ss, {
          segmentId: ss,
          ...Cs
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: ss,
          ...Cs
        }, ts)
      }
      telemetryQueued(ss, Cs, ts, ks) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ss,
          startMs: ts,
          endMs: ks,
          bytes: Cs
        })
      }
      videoUploaded(ss) {
        this.journal.removeVideoChunks(this.record.recordingId, ss)
      }
      videoSettled(ss) {
        this.landedVideo.delete(ss), this.journal.removeVideo(this.record.recordingId, ss)
      }
      telemetryLanded(ss, Cs, ts, ks) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ss,
          startMs: ts,
          endMs: ks,
          bytes: Cs,
          landed: !0
        })
      }
      telemetrySettled(ss) {
        this.journal.removeTelemetry(this.record.recordingId, ss)
      }
      domQueued(ss, Cs, ts, ks) {
        var os;
        this.record.nextDomSequence = Math.max(null !== (os = this.record.nextDomSequence) && void 0 !== os ? os : 0, ss + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: ss,
          chunk: ts,
          bytes: Cs
        }, ks)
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
      domLanded(ss, Cs) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: ss,
          chunk: Cs,
          bytes: null
        })
      }
      domSettled(ss) {
        this.journal.removeDom(this.record.recordingId, ss)
      }
      setMarker() {
        Zs.i.setItem(EC.m, !0)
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
    class zC {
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
            sequence: Cs,
            meta: ts
          } = ss;
          return "telemetry" === ts.type ? [{
            sequence: Cs,
            startMs: ts.startMs,
            endMs: ts.endMs
          }] : []
        }))
      }
    }
    var hC = ts(38790),
      pC = ts.n(hC);

    function xC() {
      return pC()('/*! For license information please see sessionReplayVideo.worker.8792cd8b.worker.js.LICENSE.txt */\n(()=>{var ss={11:()=>{}},Cs={};function ts(ks){var os=Cs[ks];if(void 0!==os)return os.exports;var Es=Cs[ks]={exports:{}};return ss[ks](Es,Es.exports,ts),Es.exports}(()=>{var ss,Cs=Object.getPrototypeOf?ss=>Object.getPrototypeOf(ss):ss=>ss.__proto__;ts.t=function(ks,os){if(1&os&&(ks=this(ks)),8&os)return ks;if("object"===typeof ks&&ks){if(4&os&&ks.__esModule)return ks;if(16&os&&"function"===typeof ks.then)return ks}var Es=Object.create(null);ts.r(Es);var Ps={};ss=ss||[null,Cs({}),Cs([]),Cs(Cs)];for(var Os=2&os&&ks;"object"==typeof Os&&!~ss.indexOf(Os);Os=Cs(Os))Object.getOwnPropertyNames(Os).forEach((ss=>Ps[ss]=()=>ks[ss]));return Ps.default=()=>ks,ts.d(Es,Ps),Es}})(),ts.d=(ss,Cs)=>{for(var ks in Cs)ts.o(Cs,ks)&&!ts.o(ss,ks)&&Object.defineProperty(ss,ks,{enumerable:!0,get:Cs[ks]})},ts.o=(ss,Cs)=>Object.prototype.hasOwnProperty.call(ss,Cs),ts.r=ss=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ss,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ss,"__esModule",{value:!0})};const ks="bloxdSessionReplayTails";const os=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"];function Es(ss){return new Promise(((Cs,ts)=>{ss.onsuccess=()=>{Cs(ss.result)},ss.onerror=()=>{ts(ss.error)}}))}function Ps(ss){return new Promise(((Cs,ts)=>{ss.oncomplete=()=>{Cs()},ss.onerror=()=>{ts(ss.error)},ss.onabort=()=>{var Cs;ts(null!==(Cs=ss.error)&&void 0!==Cs?Cs:new Error("IndexedDB transaction aborted"))}}))}function Os(ss){return IDBKeyRange.bound([ss],[ss,[]])}function zs(ss,Cs){return IDBKeyRange.bound([ss,Cs],[ss,Cs,[]])}class hs{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(ss){this.write(["recordings"],(Cs=>{Cs.objectStore("recordings").put(ss)}))}putVideoSequence(ss,Cs,ts){this.write(["recordings","videoSequences"],(ks=>{ks.objectStore("recordings").put(ss),ks.objectStore("videoSequences").put({recordingId:ss.recordingId,segmentId:Cs,sequence:ts})}))}appendVideo(ss,Cs){this.write(["videoHeaders","videoChunks"],(ts=>{ts.objectStore("videoHeaders").put(ss);const ks=ts.objectStore("videoChunks");for(const ss of Cs)ks.put(ss)}))}putVideoProgress(ss,Cs){this.write(["videoProgress","videoChunks"],(ts=>{if(ts.objectStore("videoProgress").put(ss),Cs>0){const{recordingId:ks,segmentId:os}=ss;ts.objectStore("videoChunks").delete(IDBKeyRange.bound([ks,os,0],[ks,os,Cs],!1,!0))}}))}removeVideoChunks(ss,Cs){this.write(["videoChunks"],(ts=>{ts.objectStore("videoChunks").delete(zs(ss,Cs))}))}removeVideo(ss,Cs){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(ts=>{ts.objectStore("videoHeaders").delete([ss,Cs]),ts.objectStore("videoChunks").delete(zs(ss,Cs)),ts.objectStore("videoSequences").delete([ss,Cs]),ts.objectStore("videoProgress").delete([ss,Cs])}))}putTelemetry(ss){this.write(["telemetry"],(Cs=>{Cs.objectStore("telemetry").put(ss)}))}removeTelemetry(ss,Cs){this.write(["telemetry"],(ts=>{ts.objectStore("telemetry").delete([ss,Cs])}))}putDom(ss){this.write(["dom"],(Cs=>{Cs.objectStore("dom").put(ss)}))}queueDom(ss,Cs,ts){this.write(["recordings","dom","domTail"],(ks=>{ks.objectStore("recordings").put(ss),ks.objectStore("dom").put(Cs),ks.objectStore("domTail").delete(zs(Cs.recordingId,ts))}),(ks=>{console.warn(`Session replay couldn\'t journal page recording chunk ${Cs.sequence}; a closing tab may lose it.`,ks),this.write(["recordings","domTail"],(ks=>{ks.objectStore("recordings").put(ss),ks.objectStore("domTail").delete(zs(Cs.recordingId,ts))}))}))}putDomTail(ss){this.tailRecordings.add(ss.recordingId),this.write(["domTail"],(Cs=>{Cs.objectStore("domTail").put(ss)}))}removeDomTail(ss,Cs){this.write(["domTail"],(ts=>{ts.objectStore("domTail").delete(zs(ss,Cs))}))}removeDom(ss,Cs){this.write(["dom"],(ts=>{ts.objectStore("dom").delete([ss,Cs])}))}async listRecordings(){const ss=await this.open();return await Es(ss.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(ss){const Cs=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"],"readonly"),ts=Os(ss.recordingId),ks=ss=>Es(Cs.objectStore(ss).getAll(ts)),[os,Ps,zs,hs,ps,xs,Ds]=await Promise.all([ks("videoHeaders"),ks("videoChunks"),ks("videoSequences"),ks("videoProgress"),ks("telemetry"),ks("dom"),ks("domTail")]);return{recording:ss,telemetry:ps,dom:xs,domTails:Ds,video:os.map((ss=>{var Cs,ts,ks;return{header:ss,sequence:null!==(Cs=null===(ts=zs.find((Cs=>Cs.segmentId===ss.segmentId)))||void 0===ts?void 0:ts.sequence)&&void 0!==Cs?Cs:null,progress:null!==(ks=hs.find((Cs=>Cs.segmentId===ss.segmentId)))&&void 0!==ks?ks:null,chunks:Ps.filter((Cs=>Cs.segmentId===ss.segmentId))}}))}}async deleteRecording(ss){const Cs=(await this.open()).transaction([...os],"readwrite");Cs.objectStore("recordings").delete(ss);for(const ts of os.slice(1))Cs.objectStore(ts).delete(Os(ss));await Ps(Cs)}async forgetSent(ss,Cs){const ts=(await this.open()).transaction([...os],"readwrite"),{recordingId:ks}=ss;ts.objectStore("recordings").put(ss);for(const os of Cs.videoSegmentIds)ts.objectStore("videoHeaders").delete([ks,os]),ts.objectStore("videoChunks").delete(zs(ks,os)),ts.objectStore("videoSequences").delete([ks,os]),ts.objectStore("videoProgress").delete([ks,os]);for(const os of Cs.telemetrySequences)ts.objectStore("telemetry").delete([ks,os]);for(const os of Cs.domSequences)ts.objectStore("dom").delete([ks,os]);for(const os of Cs.domTailChunks)ts.objectStore("domTail").delete(zs(ks,os));await Ps(ts)}write(ss,Cs){let ts=arguments.length>2&&void 0!==arguments[2]?arguments[2]:ss=>{this.fail(ss)};if(this.failed)return;const ks=ks=>{try{var os;const Es=ks.transaction(ss,"readwrite");Cs(Es),null===(os=Es.commit)||void 0===os||os.call(Es),Ps(Es).catch(ts)}catch(Es){ts(Es)}};null===this.db?this.open().then(ks,(ss=>{this.fail(ss)})):ks(this.db)}fail(ss){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",ss),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const ss=ss=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",ss)};try{const Cs=this.db.transaction(["domTail"],"readwrite");for(const ss of this.tailRecordings)Cs.objectStore("domTail").delete(Os(ss));Ps(Cs).catch(ss)}catch(Cs){ss(Cs)}}open(){return this.opening??=new Promise(((ss,Cs)=>{const ts=indexedDB.open(ks,4);ts.onupgradeneeded=ss=>{const Cs=ts.result;ss.oldVersion<1&&(Cs.createObjectStore("recordings",{keyPath:"recordingId"}),Cs.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),Cs.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),Cs.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),Cs.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),ss.oldVersion<2&&Cs.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),ss.oldVersion<3&&Cs.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),Cs.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]})};let os=!1;ts.onblocked=()=>{os=!0,Cs(new Error("An older tab holds the upload journal at an earlier version"))},ts.onsuccess=()=>{os?ts.result.close():(this.db=ts.result,this.db.onversionchange=()=>{var ss;this.dropTails(),null===(ss=this.db)||void 0===ss||ss.close(),this.db=null,this.opening=null},ss(ts.result))},ts.onerror=()=>{Cs(ts.error)}})),this.opening}}const ps=.56,xs=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:ps},{fpsScale:.5,areaScale:ps},{fpsScale:1/3,areaScale:ps},{fpsScale:1/6,areaScale:ps},{fpsScale:0,areaScale:ps}];function Ds(ss,Cs){const{maxFps:ts,maxMacroblocks:ks}=ss;return{maxFps:Math.max(Math.min(2,ts),Math.round(ts*Cs.fpsScale)),maxMacroblocks:Math.max(Math.min(510,ks),Math.floor(ks*Cs.areaScale))}}class qs{constructor(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:xs.length-1;this.lowestLevel=ss,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return xs[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(ss){this.firstSampleMs??=ss.nowMs;const Cs=null!==ss.pingMs&&ss.pingMs>300,ts=ss.nowMs-this.firstSampleMs>=3e4;ts&&(null!==ss.gameFps&&ss.gameFps<24||Cs)?this.gameStrugglingSinceMs??=ss.nowMs:this.gameStrugglingSinceMs=null,ts&&ss.encoderBackpressureDrops>0?this.backpressureSinceMs??=ss.nowMs:this.backpressureSinceMs=null;const ks=null!==this.backpressureSinceMs&&ss.nowMs-this.backpressureSinceMs>=3e3,os=ks||null!==this.gameStrugglingSinceMs&&ss.nowMs-this.gameStrugglingSinceMs>=1e4,Es=this.steppedDownForGameFps?45:24,Ps=0===ss.encoderBackpressureDrops&&!Cs&&(null===ss.gameFps||ss.gameFps>=Es);return os?(this.healthySinceMs=null,this.level<this.lowestLevel&&ss.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=ss.nowMs,this.lastChangeReason=ks?"encoderBackpressure":Cs?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):Ps&&0!==this.level?(this.healthySinceMs??=ss.nowMs,ss.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=ss.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function fs(ss,Cs){return ss.width===Cs.width&&ss.height===Cs.height}function Hs(ss){return Math.max(2,2*Math.floor(ss/2))}function Ts(ss){return Math.ceil(ss.width/16)*Math.ceil(ss.height/16)}function Ms(ss,Cs,ts){const ks=ss.bitrate*Ts(Cs)/ss.maxMacroblocks;return ts*Math.min(ss.bitrate,Math.max(ss.minBitrate,ks/ts))}class ws{constructor(ss){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/ss}setMaxFps(ss){const Cs=1e3/ss;this.nextDueMs+=Cs-this.intervalMs,this.intervalMs=Cs}shouldKeep(ss){return!(ss<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=ss-this.nextDueMs>this.intervalMs?ss+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const Xs=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],As=["variable","constant"],Ss=["realtime","quality"],us=["quality","realtime"];class ns{constructor(){this.canvas=null,this.context=null}scale(ss,Cs){if(ss.displayWidth===Cs.width&&ss.displayHeight===Cs.height)return ss;return this.contextFor(Cs).drawImage(ss,0,0,Cs.width,Cs.height),new VideoFrame(this.canvas,{timestamp:ss.timestamp,alpha:"discard"})}contextFor(ss){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(ss.width,ss.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===ss.width&&this.canvas.height===ss.height||(this.canvas.width=ss.width,this.canvas.height=ss.height),this.context}}const vs=[...[.7,.6,.5,.42,.35].map((ss=>({width:640,quality:ss}))),{width:480,quality:.35},{width:360,quality:.35}],ls=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class Vs{constructor(ss,Cs){this.steps=ss,this.targetBytes=Cs,this.index=0}get step(){return this.steps[this.index]}record(ss){ss>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):ss<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class Gs{constructor(ss){this.post=ss,this.full=new Vs(vs,28e3),this.small=new Vs(ls,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(ss,Cs){if(!(this.failed||this.encoding||ss.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=ss.timestamp;try{const ts=as(ss,ss.displayWidth,ss.displayHeight,this.full.step.width),ks=as(ts,ts.width,ts.height,this.small.step.width);this.encoding=!0,this.encode(ts,ks,Cs).finally((()=>{this.encoding=!1}))}catch(ts){this.fail(ts)}}}async encode(ss,Cs,ts){try{const[ks,os]=await Promise.all([ss.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),Cs.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(ks.size),this.small.record(os.size);const Es=await ks.arrayBuffer(),Ps=os.size<=8192?await os.arrayBuffer():null;this.post({type:"still",bytes:Es,small:Ps,atMs:ts},null===Ps?[Es]:[Es,Ps])}catch(ks){this.fail(ks)}}fail(ss){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",ss)}}function as(ss,Cs,ts,ks){const os=Math.min(ks,Cs),Es=Math.max(1,Math.round(ts*os/Cs)),Ps=new OffscreenCanvas(os,Es),Os=Ps.getContext("2d");if(null===Os)throw new Error("no 2D context");return Os.drawImage(ss,0,0,os,Es),Ps}let Fs=Date.now()-performance.now();function Bs(){const ss=performance.now(),Cs=Date.now();return Math.abs(Cs-(ss+Fs))>20&&(Fs=Cs-ss),ss+Fs}function bs(ss){if(!ss)throw new Error("Assertion failed.")}const cs=Math.PI/180,Ks=(Math.PI,[1,0,0,0,1,0,0,0,1]),Rs=ss=>{const Cs=ss*cs,ts=Math.round(Math.cos(Cs)),ks=Math.round(Math.sin(Cs));return[ts,ks,0,-ks,ts,0,0,0,1]},Ls=(ss,Cs)=>[1,0,0,0,1,0,ss,Cs,1],gs=(ss,Cs)=>{const ts=new Array(9);for(let ks=0;ks<3;ks++)for(let os=0;os<3;os++)ts[3*ks+os]=ss[3*ks]*Cs[os]+ss[3*ks+1]*Cs[3+os]+ss[3*ks+2]*Cs[6+os];return ts},Us=ss=>ss&&ss[ss.length-1],ys=ss=>ss>=0&&ss<2**32,Ws=ss=>{let Cs=0;for(;0===ss.readBits(1)&&Cs<32;)Cs++;if(Cs>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<Cs)-1+ss.readBits(Cs)},is=ss=>{const Cs=Ws(ss);return 0===(1&Cs)?-(Cs>>1):Cs+1>>1},rs=ss=>ss.constructor===Uint8Array?ss:ArrayBuffer.isView(ss)?new Uint8Array(ss.buffer,ss.byteOffset,ss.byteLength):new Uint8Array(ss),Zs=ss=>ss.constructor===DataView?ss:ArrayBuffer.isView(ss)?new DataView(ss.buffer,ss.byteOffset,ss.byteLength):new DataView(ss),Qs="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const Cs=new Uint8Array(3*ss.length);let ts=0;for(let ks=0;ks<ss.length;ks++){let os=ss.charCodeAt(ks);if(os<128)Cs[ts++]=os;else if(os<2048)Cs[ts++]=192|os>>6,Cs[ts++]=128|63&os;else if(os<55296||os>57343)Cs[ts++]=224|os>>12,Cs[ts++]=128|os>>6&63,Cs[ts++]=128|63&os;else{const Es=ks+1<ss.length?ss.charCodeAt(ks+1):0;os<56320&&Es>=56320&&Es<=57343?(os=65536+(os-55296<<10)+(Es-56320),ks++,Cs[ts++]=240|os>>18,Cs[ts++]=128|os>>12&63,Cs[ts++]=128|os>>6&63,Cs[ts++]=128|63&os):(Cs[ts++]=239,Cs[ts++]=191,Cs[ts++]=189)}}return Cs.slice(0,ts)}},Is=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new Qs),Ys={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},ds={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},es={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Ns=ss=>!ss||null==ss.primaries&&null==ss.transfer&&null==ss.matrix&&null==ss.fullRange,ms=ss=>ss instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&ss instanceof SharedArrayBuffer||ArrayBuffer.isView(ss);class sC{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let ss;const Cs=new Promise((Cs=>{let ts=!1;ss=()=>{ts||(Cs(),this.pending--,ts=!0)}})),ts=this.currentPromise;return this.currentPromise=Cs,this.pending++,await ts,ss}}const CC=()=>{let ss,Cs;return{promise:new Promise(((ts,ks)=>{ss=ts,Cs=ks})),resolve:ss,reject:Cs}},tC=ss=>{throw new Error(`Unexpected value: ${ss}`)},kC=(ss,Cs,ts,ks)=>{ts>>>=0,ts&=16777215,ks?(ss.setUint8(Cs,255&ts),ss.setUint8(Cs+1,ts>>>8&255),ss.setUint8(Cs+2,ts>>>16&255)):(ss.setUint8(Cs,ts>>>16&255),ss.setUint8(Cs+1,ts>>>8&255),ss.setUint8(Cs+2,255&ts))},oC="und",EC=ss=>{let Cs=0;for(;0!==ss;)ss&=ss-1,Cs++;return Cs},PC=/^[a-z]{3}$/,OC=1e6*(1+Number.EPSILON);const zC=(async()=>{})().constructor,hC=ss=>ss instanceof zC||ss instanceof Promise||"function"===typeof ss?.then,pC=function*(ss){for(const Cs in ss){const ts=ss[Cs];void 0!==ts&&(yield{key:Cs,value:ts})}},xC=ss=>"number"===typeof ss&&!Number.isNaN(ss),DC=ss=>{bs(Number.isInteger(ss.num)),bs(Number.isInteger(ss.den)),bs(0!==ss.den);let Cs=Math.abs(ss.num),ts=Math.abs(ss.den);for(;0!==ts;){const ss=Cs%ts;Cs=ts,ts=ss}const ks=Cs||1;return{num:ss.num/ks,den:ss.den/ks}};new Map,new Map;const qC=ss=>Array.isArray(ss)?ss:[ss];class fC{constructor(){this._listeners=new Map}on(ss,Cs,ts){this._listeners.has(ss)||this._listeners.set(ss,new Set);const ks={Kx:Cs,once:ts?.once??!1};return this._listeners.get(ss).add(ks),()=>{this._listeners.get(ss)?.delete(ks)}}_emit(){for(var ss=arguments.length,Cs=new Array(ss),ts=0;ts<ss;ts++)Cs[ts]=arguments[ts];const[ks,os]=Cs,Es=this._listeners.get(ks);if(Es)for(const Os of Es){try{Os.Kx(os)}catch(Ps){console.error(Ps)}Os.once&&Es.delete(Os)}}}const HC=ss=>null!==ss&&"object"===typeof ss&&Object.getPrototypeOf(ss)===Object.prototype&&Object.values(ss).every((ss=>"string"===typeof ss));class TC{constructor(ss,Cs){if(this.data=ss,this.mimeType=Cs,!(ss instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof Cs)throw new TypeError("mimeType must be a string.")}}class MC{constructor(ss,Cs,ts,ks){if(this.data=ss,this.mimeType=Cs,this.name=ts,this.description=ks,!(ss instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==Cs&&"string"!==typeof Cs)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==ts&&"string"!==typeof ts)throw new TypeError("name, when provided, must be a string.");if(void 0!==ks&&"string"!==typeof ks)throw new TypeError("description, when provided, must be a string.")}}class wC{constructor(ss){this.bytes=ss,this.pos=0}seekToByte(ss){this.pos=8*ss}readBit(){const ss=Math.floor(this.pos/8),Cs=this.bytes[ss]??0,ts=7-(7&this.pos),ks=(Cs&1<<ts)>>ts;return this.pos++,ks}readBits(ss){if(1===ss)return this.readBit();let Cs=0;for(let ts=0;ts<ss;ts++)Cs<<=1,Cs|=this.readBit();return Cs}writeBits(ss,Cs){const ts=this.pos+ss;for(let ks=this.pos;ks<ts;ks++){const ss=Math.floor(ks/8);let os=this.bytes[ss];const Es=7-(7&ks);os&=~(1<<Es),os|=(Cs&1<<ts-ks-1)>>ts-ks-1<<Es,this.bytes[ss]=os}this.pos=ts}copyBits(ss,Cs){let ts=0;for(;ts<ss-7;ts+=8)this.writeBits(8,Cs.readBits(8));const ks=ss-ts;ks>0&&this.writeBits(ks,Cs.readBits(ks))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const ss=this.pos/8,Cs=this.bytes[ss]??0;return this.pos+=8,Cs}skipBits(ss){this.pos+=ss}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const ss=new wC(this.bytes);return ss.pos=this.pos,ss}}const XC=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],AC=[-1,1,2,3,4,5,6,8],SC=ss=>{const Cs=5===ss.objectType||29===ss.objectType,ts=29===ss.objectType,ks=Cs?ss.outputSampleRate/2:ss.outputSampleRate,os=ts?1:ss.outputNumberOfChannels,Es=AC.indexOf(os);if(-1===Es)throw new TypeError(`Unsupported number of channels: ${ss.outputNumberOfChannels}`);let Ps=16;ss.objectType>=32&&(Ps+=6),15===vC(ks)&&(Ps+=24),Cs&&(Ps+=9,15===vC(ss.outputSampleRate)&&(Ps+=24));const Os=Math.ceil(Ps/8),zs=new Uint8Array(Os),hs=new wC(zs);return uC(hs,ss.objectType),nC(hs,ks),hs.writeBits(4,Es),Cs&&(nC(hs,ss.outputSampleRate),uC(hs,2)),hs.writeBits(3,0),zs},uC=(ss,Cs)=>{Cs<32?ss.writeBits(5,Cs):(ss.writeBits(5,31),ss.writeBits(6,Cs-32))},nC=(ss,Cs)=>{const ts=vC(Cs);ss.writeBits(4,ts),15===ts&&ss.writeBits(24,Cs)},vC=ss=>{const Cs=XC.indexOf(ss);return-1===Cs?15:Cs};var lC;!function(ss){ss[ss.Silent=0]="Silent",ss[ss.Errors=1]="Errors",ss[ss.Warnings=2]="Warnings",ss[ss.Info=3]="Info"}(lC||(lC={}));class VC{constructor(){}static get level(){return VC._level}static set level(ss){if(ss!==lC.Silent&&ss!==lC.Errors&&ss!==lC.Warnings&&ss!==lC.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");VC._level=ss}static get _emitter(){return VC._emitterInstance??=new fC}static on(ss,Cs,ts){return VC._emitter.on(ss,Cs,ts)}static _error(){for(var ss=arguments.length,Cs=new Array(ss),ts=0;ts<ss;ts++)Cs[ts]=arguments[ts];VC._emitter._emit("error",Cs),VC._level>=lC.Errors&&console.error(...Cs)}static _warn(){for(var ss=arguments.length,Cs=new Array(ss),ts=0;ts<ss;ts++)Cs[ts]=arguments[ts];VC._emitter._emit("warn",Cs),VC._level>=lC.Warnings&&console.warn(...Cs)}static _info(){for(var ss=arguments.length,Cs=new Array(ss),ts=0;ts<ss;ts++)Cs[ts]=arguments[ts];VC._emitter._emit("info",Cs),VC._level>=lC.Info&&console.info(...Cs)}}VC._level=lC.Info,VC._emitterInstance=null;const GC=[48e3,44100,32e3],aC=[24e3,22050,16e3],FC="Mediabunny v1.61.3";var BC,bC;!function(ss){ss[ss.NON_IDR_SLICE=1]="NON_IDR_SLICE",ss[ss.SLICE_DPA=2]="SLICE_DPA",ss[ss.SLICE_DPB=3]="SLICE_DPB",ss[ss.SLICE_DPC=4]="SLICE_DPC",ss[ss.IDR=5]="IDR",ss[ss.SEI=6]="SEI",ss[ss.SPS=7]="SPS",ss[ss.PPS=8]="PPS",ss[ss.AUD=9]="AUD",ss[ss.SPS_EXT=13]="SPS_EXT"}(BC||(BC={})),function(ss){ss[ss.RASL_N=8]="RASL_N",ss[ss.RASL_R=9]="RASL_R",ss[ss.BLA_W_LP=16]="BLA_W_LP",ss[ss.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",ss[ss.VPS_NUT=32]="VPS_NUT",ss[ss.SPS_NUT=33]="SPS_NUT",ss[ss.PPS_NUT=34]="PPS_NUT",ss[ss.AUD_NUT=35]="AUD_NUT",ss[ss.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",ss[ss.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(bC||(bC={}));const cC=function*(ss){let Cs=0,ts=-1;for(;Cs<ss.length-2;){const ks=ss.indexOf(0,Cs);if(-1===ks||ks>=ss.length-2)break;Cs=ks;let os=0;Cs+3<ss.length&&0===ss[Cs+1]&&0===ss[Cs+2]&&1===ss[Cs+3]?os=4:0===ss[Cs+1]&&1===ss[Cs+2]&&(os=3),0!==os?(-1!==ts&&Cs>ts&&(yield{offset:ts,length:Cs-ts}),ts=Cs+os,Cs=ts):Cs++}-1!==ts&&ts<ss.length&&(yield{offset:ts,length:ss.length-ts})},KC=ss=>31&ss,RC=ss=>{const Cs=[],ts=ss.length;for(let ks=0;ks<ts;ks++)ks+2<ts&&0===ss[ks]&&0===ss[ks+1]&&3===ss[ks+2]?(Cs.push(0,0),ks+=2):Cs.push(ss[ks]);return new Uint8Array(Cs)},LC=(new Uint8Array([0,0,0,1]),(ss,Cs)=>{const ts=ss.reduce(((ss,ts)=>ss+Cs+ts.byteLength),0),ks=new Uint8Array(ts);let os=0;for(const Es of ss){const ss=new DataView(ks.buffer,ks.byteOffset,ks.byteLength);switch(Cs){case 1:ss.setUint8(os,Es.byteLength);break;case 2:ss.setUint16(os,Es.byteLength,!1);break;case 3:kC(ss,os,Es.byteLength,!1);break;case 4:ss.setUint32(os,Es.byteLength,!1)}os+=Cs,ks.set(Es,os),os+=Es.byteLength}return ks}),gC=ss=>{try{const Cs=[],ts=[],ks=[];for(const Os of cC(ss)){const os=ss.subarray(Os.offset,Os.offset+Os.length),Es=KC(os[0]);Es===BC.SPS?Cs.push(os):Es===BC.PPS?ts.push(os):Es===BC.SPS_EXT&&ks.push(os)}if(0===Cs.length)return null;if(0===ts.length)return null;const os=Cs[0],Es=yC(os);bs(null!==Es);const Ps=100===Es.profileIdc||110===Es.profileIdc||122===Es.profileIdc||144===Es.profileIdc;return{configurationVersion:1,avcProfileIndication:Es.profileIdc,profileCompatibility:Es.constraintFlags,avcLevelIndication:Es.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:Cs,pictureParameterSets:ts,chromaFormat:Ps?Es.chromaFormatIdc:null,bitDepthLumaMinus8:Ps?Es.bitDepthLumaMinus8:null,bitDepthChromaMinus8:Ps?Es.bitDepthChromaMinus8:null,sequenceParameterSetExt:Ps?ks:null}}catch(Cs){return VC._error("Error building AVC Decoder Configuration Record:",Cs),null}},UC={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},yC=ss=>{try{const Cs=RC(ss),ts=new wC(Cs);ts.skipBits(1),ts.skipBits(2);if(7!==ts.readBits(5))return null;const ks=ts.readAlignedByte(),os=ts.readAlignedByte(),Es=ts.readAlignedByte();Ws(ts);let Ps=1,Os=0,zs=0,hs=0;if(100===ks||110===ks||122===ks||244===ks||44===ks||83===ks||86===ks||118===ks||128===ks){Ps=Ws(ts),3===Ps&&(hs=ts.readBits(1)),Os=Ws(ts),zs=Ws(ts),ts.skipBits(1);if(ts.readBits(1))for(let ss=0;ss<(3!==Ps?8:12);ss++){if(ts.readBits(1)){const Cs=ss<6?16:64;let ks=8,os=8;for(let ss=0;ss<Cs;ss++){if(0!==os){os=(ks+is(ts)+256)%256}ks=0===os?ks:os}}}}Ws(ts);const ps=Ws(ts);if(0===ps)Ws(ts);else if(1===ps){ts.skipBits(1),is(ts),is(ts);const ss=Ws(ts);for(let Cs=0;Cs<ss;Cs++)is(ts)}Ws(ts),ts.skipBits(1);const xs=Ws(ts),Ds=Ws(ts),qs=16*(xs+1),fs=16*(Ds+1);let Hs=qs,Ts=fs;const Ms=ts.readBits(1);Ms||ts.skipBits(1),ts.skipBits(1);if(ts.readBits(1)){const ss=Ws(ts),Cs=Ws(ts),ks=Ws(ts),os=Ws(ts);let Es,Os;if(0===(0===hs?Ps:0))Es=1,Os=2-Ms;else{Es=3===Ps?1:2,Os=(1===Ps?2:1)*(2-Ms)}Hs-=Es*(ss+Cs),Ts-=Os*(ks+os)}let ws=2,Xs=2,As=2,Ss=0,us={num:1,den:1},ns=null,vs=null,ls=null,Vs=null;const Gs=ts.pos;if(ts.readBits(1)){if(ts.readBits(1)){const ss=ts.readBits(8);if(255===ss)us={num:ts.readBits(16),den:ts.readBits(16)};else{const Cs=UC[ss];Cs&&(us=Cs)}}ts.readBits(1)&&ts.skipBits(1);if(ts.readBits(1)){ts.skipBits(3),Ss=ts.readBits(1);ts.readBits(1)&&(ws=ts.readBits(8),Xs=ts.readBits(8),As=ts.readBits(8))}ts.readBits(1)&&(Ws(ts),Ws(ts));ts.readBits(1)&&(ts.skipBits(32),ts.skipBits(32),ts.skipBits(1));const ss=ts.readBits(1);ss&&WC(ts);const Cs=ts.readBits(1);Cs&&WC(ts),(ss||Cs)&&ts.skipBits(1),ts.skipBits(1),ls=ts.pos,Vs=ts.readBits(1),Vs&&(ts.skipBits(1),Ws(ts),Ws(ts),Ws(ts),Ws(ts),ns=Ws(ts),vs=Ws(ts))}if(null===ns){bs(null===vs);if(44!==ks&&86!==ks&&100!==ks&&110!==ks&&122!==ks&&244!==ks||!(16&os)){const ss=xs+1,Cs=(2-Ms)*(Ds+1),ts=wt.find((ss=>ss.level>=Es))??Us(wt),ks=Math.min(Math.floor(ts.maxDpbMbs/(ss*Cs)),16);ns=ks,vs=ks}else ns=0,vs=0}return bs(null!==vs),{emulationUnpreventedBytes:Cs,profileIdc:ks,constraintFlags:os,levelIdc:Es,frameMbsOnlyFlag:Ms,chromaFormatIdc:Ps,bitDepthLumaMinus8:Os,bitDepthChromaMinus8:zs,codedWidth:qs,codedHeight:fs,displayWidth:Hs,displayHeight:Ts,pixelAspectRatio:us,colourPrimaries:ws,matrixCoefficients:As,transferCharacteristics:Xs,fullRangeFlag:Ss,numReorderFrames:ns,maxDecFrameBuffering:vs,vuiParametersFlagBitOffset:Gs,bitstreamRestrictionFlagBitOffset:ls,bitstreamRestrictionFlag:Vs}}catch(Cs){return VC._error("Error parsing AVC SPS:",Cs),null}},WC=ss=>{const Cs=Ws(ss);ss.skipBits(4),ss.skipBits(4);for(let ts=0;ts<=Cs;ts++)Ws(ss),Ws(ss),ss.skipBits(1);ss.skipBits(5),ss.skipBits(5),ss.skipBits(5),ss.skipBits(5)},iC=ss=>ss>>1&63,rC=ss=>{try{const Cs=[],ts=[],ks=[],os=[];for(const zs of cC(ss)){const Es=ss.subarray(zs.offset,zs.offset+zs.length),Ps=iC(Es[0]);Ps===bC.VPS_NUT?Cs.push(Es):Ps===bC.SPS_NUT?ts.push(Es):Ps===bC.PPS_NUT?ks.push(Es):Ps!==bC.PREFIX_SEI_NUT&&Ps!==bC.SUFFIX_SEI_NUT||os.push(Es)}if(0===ts.length||0===ks.length)return null;const Es=(ss=>{try{const Cs=new wC(RC(ss));Cs.skipBits(16),Cs.readBits(4);const ts=Cs.readBits(3),ks=Cs.readBits(1),{general_profile_space:os,general_tier_flag:Es,general_profile_idc:Ps,general_profile_compatibility_flags:Os,general_constraint_indicator_flags:zs,general_level_idc:hs}=ZC(Cs,ts);Ws(Cs);const ps=Ws(Cs);let xs=0;3===ps&&(xs=Cs.readBits(1));const Ds=Ws(Cs),qs=Ws(Cs);let fs=Ds,Hs=qs;if(Cs.readBits(1)){const ss=Ws(Cs),ts=Ws(Cs),ks=Ws(Cs),os=Ws(Cs);let Es=1,Ps=1;const Os=0===xs?ps:0;1===Os?(Es=2,Ps=2):2===Os&&(Es=2,Ps=1),fs-=(ss+ts)*Es,Hs-=(ks+os)*Ps}const Ts=Ws(Cs),Ms=Ws(Cs);Ws(Cs);const ws=Cs.readBits(1);let Xs=0;for(let ss=ws?0:ts;ss<=ts;ss++)Ws(Cs),Xs=Ws(Cs),Ws(Cs);Ws(Cs),Ws(Cs),Ws(Cs),Ws(Cs),Ws(Cs),Ws(Cs),Cs.readBits(1)&&Cs.readBits(1)&&QC(Cs),Cs.skipBits(1),Cs.skipBits(1),Cs.readBits(1)&&(Cs.skipBits(4),Cs.skipBits(4),Ws(Cs),Ws(Cs),Cs.skipBits(1));const As=Ws(Cs);if(JC(Cs,As),Cs.readBits(1)){const ss=Ws(Cs);for(let ts=0;ts<ss;ts++)Ws(Cs),Cs.skipBits(1)}Cs.skipBits(1),Cs.skipBits(1);let Ss=2,us=2,ns=2,vs=0,ls=0,Vs={num:1,den:1};if(Cs.readBits(1)){const ss=YC(Cs,ts);Vs=ss.pixelAspectRatio,Ss=ss.colourPrimaries,us=ss.transferCharacteristics,ns=ss.matrixCoefficients,vs=ss.fullRangeFlag,ls=ss.minSpatialSegmentationIdc}return{displayWidth:fs,displayHeight:Hs,pixelAspectRatio:Vs,colourPrimaries:Ss,transferCharacteristics:us,matrixCoefficients:ns,fullRangeFlag:vs,maxDecFrameBuffering:Xs+1,spsMaxSubLayersMinus1:ts,spsTemporalIdNestingFlag:ks,generalProfileSpace:os,generalTierFlag:Es,generalProfileIdc:Ps,generalProfileCompatibilityFlags:Os,generalConstraintIndicatorFlags:zs,generalLevelIdc:hs,chromaFormatIdc:ps,bitDepthLumaMinus8:Ts,bitDepthChromaMinus8:Ms,minSpatialSegmentationIdc:ls}}catch(Cs){return VC._error("Error parsing HEVC SPS:",Cs),null}})(ts[0]);if(!Es)return null;let Ps=0;if(ks.length>0){const ss=ks[0],Cs=new wC(RC(ss));Cs.skipBits(16),Ws(Cs),Ws(Cs),Cs.skipBits(1),Cs.skipBits(1),Cs.skipBits(3),Cs.skipBits(1),Cs.skipBits(1),Ws(Cs),Ws(Cs),is(Cs),Cs.skipBits(1),Cs.skipBits(1),Cs.readBits(1)&&Ws(Cs),is(Cs),is(Cs),Cs.skipBits(1),Cs.skipBits(1),Cs.skipBits(1),Cs.skipBits(1);const ts=Cs.readBits(1),os=Cs.readBits(1);Ps=ts||os?ts&&!os?2:!ts&&os?3:0:0}const Os=[...Cs.length?[{arrayCompleteness:1,nalUnitType:bC.VPS_NUT,nalUnits:Cs}]:[],...ts.length?[{arrayCompleteness:1,nalUnitType:bC.SPS_NUT,nalUnits:ts}]:[],...ks.length?[{arrayCompleteness:1,nalUnitType:bC.PPS_NUT,nalUnits:ks}]:[],...os.length?[{arrayCompleteness:1,nalUnitType:iC(os[0][0]),nalUnits:os}]:[]];return{configurationVersion:1,generalProfileSpace:Es.generalProfileSpace,generalTierFlag:Es.generalTierFlag,generalProfileIdc:Es.generalProfileIdc,generalProfileCompatibilityFlags:Es.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:Es.generalConstraintIndicatorFlags,generalLevelIdc:Es.generalLevelIdc,minSpatialSegmentationIdc:Es.minSpatialSegmentationIdc,parallelismType:Ps,chromaFormatIdc:Es.chromaFormatIdc,bitDepthLumaMinus8:Es.bitDepthLumaMinus8,bitDepthChromaMinus8:Es.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:Es.spsMaxSubLayersMinus1+1,temporalIdNested:Es.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:Os}}catch(Cs){return VC._error("Error building HEVC Decoder Configuration Record:",Cs),null}},ZC=(ss,Cs)=>{const ts=ss.readBits(2),ks=ss.readBits(1),os=ss.readBits(5);let Es=0;for(let ps=0;ps<32;ps++)Es=Es<<1|ss.readBits(1);const Ps=new Uint8Array(6);for(let ps=0;ps<6;ps++)Ps[ps]=ss.readBits(8);const Os=ss.readBits(8),zs=[],hs=[];for(let ps=0;ps<Cs;ps++)zs.push(ss.readBits(1)),hs.push(ss.readBits(1));if(Cs>0)for(let ps=Cs;ps<8;ps++)ss.skipBits(2);for(let ps=0;ps<Cs;ps++)zs[ps]&&ss.skipBits(88),hs[ps]&&ss.skipBits(8);return{general_profile_space:ts,general_tier_flag:ks,general_profile_idc:os,general_profile_compatibility_flags:Es,general_constraint_indicator_flags:Ps,general_level_idc:Os}},QC=ss=>{for(let Cs=0;Cs<4;Cs++)for(let ts=0;ts<(3===Cs?2:6);ts++){if(ss.readBits(1)){const ts=Math.min(64,1<<4+(Cs<<1));Cs>1&&is(ss);for(let Cs=0;Cs<ts;Cs++)is(ss)}else Ws(ss)}},JC=(ss,Cs)=>{const ts=[];for(let ks=0;ks<Cs;ks++)ts[ks]=IC(ss,ks,Cs,ts)},IC=(ss,Cs,ts,ks)=>{let os=0,Es=0,Ps=0;if(0!==Cs&&(Es=ss.readBits(1)),Es){if(Cs===ts){Ps=Cs-(Ws(ss)+1)}else Ps=Cs-1;ss.readBits(1),Ws(ss);const Es=ks[Ps]??0;for(let Cs=0;Cs<=Es;Cs++){ss.readBits(1)||ss.readBits(1)}os=ks[Ps]}else{const Cs=Ws(ss),ts=Ws(ss);for(let ks=0;ks<Cs;ks++)Ws(ss),ss.readBits(1);for(let ks=0;ks<ts;ks++)Ws(ss),ss.readBits(1);os=Cs+ts}return os},YC=(ss,Cs)=>{let ts=2,ks=2,os=2,Es=0,Ps=0,Os={num:1,den:1};if(ss.readBits(1)){const Cs=ss.readBits(8);if(255===Cs)Os={num:ss.readBits(16),den:ss.readBits(16)};else{const ss=UC[Cs];ss&&(Os=ss)}}return ss.readBits(1)&&ss.readBits(1),ss.readBits(1)&&(ss.readBits(3),Es=ss.readBits(1),ss.readBits(1)&&(ts=ss.readBits(8),ks=ss.readBits(8),os=ss.readBits(8))),ss.readBits(1)&&(Ws(ss),Ws(ss)),ss.readBits(1),ss.readBits(1),ss.readBits(1),ss.readBits(1)&&(Ws(ss),Ws(ss),Ws(ss),Ws(ss)),ss.readBits(1)&&(ss.readBits(32),ss.readBits(32),ss.readBits(1)&&Ws(ss),ss.readBits(1)&&dC(ss,!0,Cs)),ss.readBits(1)&&(ss.readBits(1),ss.readBits(1),ss.readBits(1),Ps=Ws(ss),Ws(ss),Ws(ss),Ws(ss),Ws(ss)),{pixelAspectRatio:Os,colourPrimaries:ts,transferCharacteristics:ks,matrixCoefficients:os,fullRangeFlag:Es,minSpatialSegmentationIdc:Ps}},dC=(ss,Cs,ts)=>{let ks=!1,os=!1,Es=!1;Cs&&(ks=1===ss.readBits(1),os=1===ss.readBits(1),(ks||os)&&(Es=1===ss.readBits(1),Es&&(ss.readBits(8),ss.readBits(5),ss.readBits(1),ss.readBits(5)),ss.readBits(4),ss.readBits(4),Es&&ss.readBits(4),ss.readBits(5),ss.readBits(5),ss.readBits(5)));for(let Ps=0;Ps<=ts;Ps++){let Cs=!0;1===ss.readBits(1)||(Cs=1===ss.readBits(1));let ts=!1;Cs?Ws(ss):ts=1===ss.readBits(1);let Ps=1;if(!ts){Ps=Ws(ss)+1}ks&&eC(ss,Ps,Es),os&&eC(ss,Ps,Es)}},eC=(ss,Cs,ts)=>{for(let ks=0;ks<Cs;ks++)Ws(ss),Ws(ss),ts&&(Ws(ss),Ws(ss)),ss.readBits(1)};var NC;!function(ss){ss[ss.audAllowed=0]="audAllowed",ss[ss.beforeFirstVcl=1]="beforeFirstVcl",ss[ss.afterFirstVcl=2]="afterFirstVcl",ss[ss.eoBitstreamAllowed=3]="eoBitstreamAllowed",ss[ss.noMoreDataAllowed=4]="noMoreDataAllowed"}(NC||(NC={}));const mC=ss=>{const Cs=Zs(ss),ts=Cs.getUint8(9),ks=Cs.getUint16(10,!0),os=Cs.getUint32(12,!0),Es=Cs.getInt16(16,!0),Ps=Cs.getUint8(18);let Os=null;return Ps&&(Os=ss.subarray(19,21+ts)),{outputChannelCount:ts,preSkip:ks,inputSampleRate:os,outputGain:Es,channelMappingFamily:Ps,channelMappingTable:Os}};var jC;!function(ss){ss[ss.STREAMINFO=0]="STREAMINFO",ss[ss.VORBIS_COMMENT=4]="VORBIS_COMMENT",ss[ss.PICTURE=6]="PICTURE"}(jC||(jC={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const st=[1,2,3,6],Ct=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],tt=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],kt=[16,16,20,20,0,24,24,0],ot=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Et=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],Pt=[32e3,44100,48e3,0],Ot=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],zt=[512,1024,2048,4096],ht=ss=>{const Cs=pt(ss),ts=Zs(ss);let ks=Cs?4*Math.ceil(Cs.frameSize/4):0,os=null;for(;ks+4<=ss.length&&1683496997===ts.getUint32(ks);){const Cs=xt(ss.subarray(ks));if(!Cs)break;os??=Cs,ks+=Cs.frameSize}if(Cs)return{frameSize:os?ks:Cs.frameSize,sampleRate:Cs.sampleRate,numberOfChannels:Cs.numberOfChannels,sampleCount:Cs.sampleCount,channelLayout:Cs.channelLayout,pcmResolution:Cs.pcmResolution,bitRate:Cs.bitRate,core:Cs,hasExtensions:null!==os};if(!os?.asset)return null;const{asset:Es}=os;return{frameSize:ks,sampleRate:Es.sampleRate,numberOfChannels:Es.numberOfChannels,sampleCount:Es.sampleCount,channelLayout:Es.channelLayout,pcmResolution:Es.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},pt=ss=>{if(ss.length<18)return null;if(127!==ss[0]||254!==ss[1]||128!==ss[2]||1!==ss[3])return null;const Cs=new wC(ss);if(Cs.skipBits(32),Cs.skipBits(1),31!==Cs.readBits(5))return null;const ts=Cs.readBits(1),ks=Cs.readBits(7)+1;if(ks%8!==0)return null;const os=Cs.readBits(14)+1;if(os<96)return null;const Es=Cs.readBits(6);if(Es>=ot.length)return null;const Ps=Ct[Cs.readBits(4)];if(0===Ps)return null;const Os=tt[Cs.readBits(5)];if(0!==Cs.readBits(1))return null;Cs.skipBits(4),Cs.skipBits(5);const zs=Cs.readBits(2);if(3===zs)return null;Cs.skipBits(1),ts&&Cs.skipBits(16),Cs.skipBits(7);const hs=kt[Cs.readBits(3)];if(0===hs)return null;const ps=0!==zs;return{frameSize:os,sampleRate:Ps,numberOfChannels:ot[Es]+(ps?1:0),sampleCount:32*ks,channelLayout:Et[Es]|(ps?8:0),amode:Es,lfePresent:ps,bitRate:Os,pcmResolution:hs}},xt=ss=>{if(ss.length<10)return null;if(100!==ss[0]||88!==ss[1]||32!==ss[2]||37!==ss[3])return null;const Cs=new wC(ss);Cs.skipBits(32),Cs.skipBits(8);const ts=Cs.readBits(2),ks=Cs.readBits(1),os=8+4*ks,Es=16+4*ks;Cs.skipBits(os);const Ps=Cs.readBits(Es)+1,Os={frameSize:Ps,asset:null};if(!Cs.readBits(1))return Os;const zs=Pt[Cs.readBits(2)],hs=512*(Cs.readBits(3)+1);Cs.readBits(1)&&Cs.skipBits(36);const ps=Cs.readBits(3)+1,xs=Cs.readBits(3)+1,Ds=[];for(let Ms=0;Ms<ps;Ms++)Ds.push(Cs.readBits(ts+1));for(const Ms of Ds)Cs.skipBits(8*EC(Ms));if(Cs.readBits(1)){Cs.skipBits(2);const ss=Cs.readBits(2)+1<<2,ts=Cs.readBits(2)+1;Cs.skipBits(ts*ss)}for(let Ms=0;Ms<xs;Ms++)Cs.skipBits(Es);Cs.skipBits(9),Cs.skipBits(3),Cs.readBits(1)&&Cs.skipBits(4),Cs.readBits(1)&&Cs.skipBits(24),Cs.readBits(1)&&Cs.skipBits(8*(Cs.readBits(10)+1));const qs=Cs.readBits(5)+1,fs=Ot[Cs.readBits(4)],Hs=Cs.readBits(8)+1;let Ts=0;if(Cs.readBits(1)&&(Hs>2&&Cs.skipBits(1),Hs>6&&Cs.skipBits(1),Cs.readBits(1))){const ss=Cs.readBits(2)+1<<2;Ts=Cs.readBits(ss)}return 0===zs||Cs.getBitsLeft()<0?Os:{frameSize:Ps,asset:{sampleRate:fs,numberOfChannels:Hs,sampleCount:Math.round(hs*fs/zs),channelLayout:Ts,pcmResolution:qs}}},Dt=ss=>{const Cs=new Uint8Array(20),ts=Zs(Cs);ts.setUint32(0,ss.sampleRate),ts.setUint32(4,ss.bitRate),ts.setUint32(8,ss.bitRate),Cs[12]=ss.pcmResolution;const ks=ss.core&&!ss.hasExtensions?1:0,os=new wC(Cs);return os.seekToByte(13),os.writeBits(2,Math.max(zt.indexOf(ss.sampleCount),0)),os.writeBits(5,ks),os.writeBits(1,ss.core?.lfePresent?1:0),os.writeBits(6,ss.core?.amode??0),os.writeBits(14,ss.core?ss.core.frameSize-1:0),os.writeBits(1,0),os.writeBits(3,0),os.writeBits(16,ss.channelLayout),os.writeBits(1,0),os.writeBits(1,0),os.writeBits(1,0),os.writeBits(5,0),Cs},qt=["avc","hevc","vp9","av1","vp8","prores"],ft=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],Ht=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],Tt=[...Ht,...ft],Mt=["webvtt"],wt=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],Xt=["ap4x","ap4h","apch","apcn","apcs","apco"],At=["dtsc","dtsh","dtsl","dtse"],St=ss=>{const Cs=ss.split("."),ts=Number(Cs[1]),ks=Cs[2],os=(ts<<5)+Number(ks.slice(0,-1)),Es="H"===ks.slice(-1)?1:0,Ps=Number(Cs[3]);return[129,os,(Es<<7)+((8===Ps?0:1)<<6)+((12===Ps?1:0)<<5)+((Cs[4]?Number(Cs[4]):0)<<4)+((Cs[5]?Number(Cs[5][0]):1)<<3)+((Cs[5]?Number(Cs[5][1]):1)<<2)+(Cs[5]?Number(Cs[5][2]):0),0]},ut=/^pcm-([usf])(\\d+)(be)?$/,nt=ss=>{if(bs(ft.includes(ss)),"ulaw"===ss)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===ss)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const Cs=ut.exec(ss);let ts;bs(Cs),ts="u"===Cs[1]?"unsigned":"s"===Cs[1]?"signed":"float";return{dataType:ts,sampleSize:Number(Cs[2])/8,littleEndian:"be"!==Cs[3],silentValue:"pcm-u8"===ss?128:0}},vt=ss=>ss.startsWith("avc1")||ss.startsWith("avc3")?"avc":ss.startsWith("hev1")||ss.startsWith("hvc1")?"hevc":"vp8"===ss?"vp8":ss.startsWith("vp09")?"vp9":ss.startsWith("av01")?"av1":Xt.includes(ss)?"prores":"mp3"===ss||"mp4a.69"===ss||"mp4a.6B"===ss||"mp4a.6b"===ss||"mp4a.40.34"===ss?"mp3":ss.startsWith("mp4a.40.")||"mp4a.67"===ss?"aac":"opus"===ss||"Opus"===ss?"opus":"vorbis"===ss?"vorbis":"flac"===ss?"flac":"ac-3"===ss||"ac3"===ss?"ac3":"ec-3"===ss||"eac3"===ss?"eac3":At.includes(ss)?"dts":"ulaw"===ss?"ulaw":"alaw"===ss?"alaw":ut.test(ss)?ss:"webvtt"===ss?"webvtt":null,lt=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...Xt],Vt=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,Gt=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,Ft=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,Bt=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,bt=(ss,Cs)=>{if(!ss)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof ss)throw new TypeError("Video chunk metadata must be an object.");if(!ss.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof ss.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof ss.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!lt.some((Cs=>ss.decoderConfig.codec.startsWith(Cs))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ss.decoderConfig.codedWidth)||ss.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(ss.decoderConfig.codedHeight)||ss.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==ss.decoderConfig.displayAspectWidth&&(!Number.isInteger(ss.decoderConfig.displayAspectWidth)||ss.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==ss.decoderConfig.displayAspectHeight&&(!Number.isInteger(ss.decoderConfig.displayAspectHeight)||ss.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==ss.decoderConfig.displayAspectWidth!==(void 0!==ss.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==ss.decoderConfig.description&&!ms(ss.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==ss.decoderConfig.colorSpace){const{colorSpace:Cs}=ss.decoderConfig;if("object"!==typeof Cs)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const ts=Object.keys(Ys);if(null!=Cs.primaries&&!ts.includes(Cs.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${ts.join(", ")}.`);const ks=Object.keys(ds);if(null!=Cs.transfer&&!ks.includes(Cs.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${ks.join(", ")}.`);const os=Object.keys(es);if(null!=Cs.matrix&&!os.includes(Cs.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${os.join(", ")}.`);if(null!=Cs.fullRange&&"boolean"!==typeof Cs.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(ss.decoderConfig.codec.startsWith("avc1")||ss.decoderConfig.codec.startsWith("avc3")){if(!Vt.test(ss.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(ss.decoderConfig.codec.startsWith("hev1")||ss.decoderConfig.codec.startsWith("hvc1")){if(!Gt.test(ss.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(ss.decoderConfig.codec.startsWith("vp8")){if("vp8"!==ss.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(ss.decoderConfig.codec.startsWith("vp09")){if(!Ft.test(ss.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(ss.decoderConfig.codec.startsWith("av01")){if(!Bt.test(ss.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(Xt.some((Cs=>ss.decoderConfig.codec.startsWith(Cs)))&&!Xt.some((Cs=>ss.decoderConfig.codec===Cs)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Xt.join(", ")}.`);if(null!==Cs&&vt(ss.decoderConfig.codec)!==Cs)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${ss.decoderConfig.codec}\' does not fit to the track codec \'${Cs}\'.`)},ct=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],Kt=(ss,Cs)=>{if(!ss)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof ss)throw new TypeError("Audio chunk metadata must be an object.");if(!ss.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof ss.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof ss.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!ct.some((Cs=>ss.decoderConfig.codec.startsWith(Cs))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ss.decoderConfig.sampleRate)||ss.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(ss.decoderConfig.numberOfChannels)||ss.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==ss.decoderConfig.description&&!ms(ss.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(ss.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==ss.decoderConfig.codec&&"mp4a.6B"!==ss.decoderConfig.codec&&"mp4a.6b"!==ss.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(ss.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(ss.decoderConfig.codec.startsWith("mp3")||ss.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==ss.decoderConfig.codec&&"mp4a.69"!==ss.decoderConfig.codec&&"mp4a.6B"!==ss.decoderConfig.codec&&"mp4a.6b"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(ss.decoderConfig.codec.startsWith("opus")){if("opus"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(ss.decoderConfig.description&&ss.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(ss.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!ss.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(ss.decoderConfig.codec.startsWith("flac")){if("flac"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const Cs=42;if(!ss.decoderConfig.description||ss.decoderConfig.description.byteLength<Cs)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(ss.decoderConfig.codec.startsWith("ac-3")||ss.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(ss.decoderConfig.codec.startsWith("ec-3")||ss.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(ss.decoderConfig.codec.startsWith("dts")){if(!At.includes(ss.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${At.join(", ")}.`)}else if((ss.decoderConfig.codec.startsWith("pcm")||ss.decoderConfig.codec.startsWith("ulaw")||ss.decoderConfig.codec.startsWith("alaw"))&&!ft.includes(ss.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${ft.join(", ")}).`);if(null!==Cs&&vt(ss.decoderConfig.codec)!==Cs)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${ss.decoderConfig.codec}\' does not fit to the track codec \'${Cs}\'.`)},Rt=ss=>{if(!ss)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof ss)throw new TypeError("Subtitle metadata must be an object.");if(!ss.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof ss.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof ss.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var Lt;!function(ss){ss[ss.FrameCount=1]="FrameCount",ss[ss.FileSize=2]="FileSize",ss[ss.Toc=4]="Toc"}(Lt||(Lt={}));class gt{constructor(ss,Cs,ts,ks,os){this.bytes=ss,this.view=Cs,this.offset=ts,this.start=ks,this.end=os,this.bufferPos=ks-ts}static tempFromBytes(ss){return new gt(ss,Zs(ss),0,0,ss.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(ss){this.bufferPos=ss-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(ss){this.bufferPos+=ss}slice(ss){let Cs=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-ss;if(ss<this.start||ss+Cs>this.end)throw new RangeError("Slicing outside of original slice.");return new gt(this.bytes,this.view,this.offset,ss,ss+Cs)}}const Ut=(ss,Cs)=>{if(ss.filePos<ss.start||ss.filePos+Cs>ss.end)throw new RangeError(`Tried reading [${ss.filePos}, ${ss.filePos+Cs}), but slice is [${ss.start}, ${ss.end}). This is likely an internal error, please report it alongside the file that caused it.`)},yt=(ss,Cs)=>{Ut(ss,Cs);const ts=ss.bytes.subarray(ss.bufferPos,ss.bufferPos+Cs);return ss.bufferPos+=Cs,ts};var Wt,it;!function(ss){ss[ss.Unsynchronisation=128]="Unsynchronisation",ss[ss.ExtendedHeader=64]="ExtendedHeader",ss[ss.ExperimentalIndicator=32]="ExperimentalIndicator",ss[ss.Footer=16]="Footer"}(Wt||(Wt={})),function(ss){ss[ss.ISO_8859_1=0]="ISO_8859_1",ss[ss.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",ss[ss.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",ss[ss.UTF_8=3]="UTF_8"}(it||(it={}));class rt{constructor(ss){this.mutex=new sC,this.trackTimestampInfo=new WeakMap,this.output=ss}onTrackClose(ss){}validateTimestamp(ss,Cs,ts){let ks=this.trackTimestampInfo.get(ss);if(ks){if(ts&&(ks.maxTimestampBeforeLastKeyPacket=ks.maxTimestamp),null!==ks.maxTimestampBeforeLastKeyPacket&&Cs<ks.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Cs}s, but largest timestamp is ${ks.maxTimestampBeforeLastKeyPacket}s.`);ks.maxTimestamp=Math.max(ks.maxTimestamp,Cs)}else{if(!ts)throw new Error("First packet must be a key packet.");ks={maxTimestamp:Cs,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(ss,ks)}}}const Zt=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const Qt=ss=>{const Cs=Math.floor(ss/36e5),ts=Math.floor(ss%36e5/6e4),ks=Math.floor(ss%6e4/1e3),os=ss%1e3;return Cs.toString().padStart(2,"0")+":"+ts.toString().padStart(2,"0")+":"+ks.toString().padStart(2,"0")+"."+os.toString().padStart(3,"0")};class Jt{constructor(ss){this.writer=ss,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(ss){this.helperView.setUint32(0,ss,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(ss){this.helperView.setUint32(0,Math.floor(ss/2**32),!1),this.helperView.setUint32(4,ss,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(ss){for(let Cs=0;Cs<ss.length;Cs++)this.helperView.setUint8(Cs%8,ss.charCodeAt(Cs)),Cs%8===7&&this.writer.write(this.helper);ss.length%8!==0&&this.writer.write(this.helper.subarray(0,ss.length%8))}writeBox(ss){if(this.offsets.set(ss,this.writer.getPos()),ss.contents&&!ss.children)this.writeBoxHeader(ss,ss.size??ss.contents.byteLength+8),this.writer.write(ss.contents);else{const Cs=this.writer.getPos();if(this.writeBoxHeader(ss,0),ss.contents&&this.writer.write(ss.contents),ss.children)for(const os of ss.children)os&&this.writeBox(os);const ts=this.writer.getPos(),ks=ss.size??ts-Cs;this.writer.seek(Cs),this.writeBoxHeader(ss,ks),this.writer.seek(ts)}}writeBoxHeader(ss,Cs){this.writeU32(ss.largeSize?1:Cs),this.writeAscii(ss.type),ss.largeSize&&this.writeU64(Cs)}measureBoxHeader(ss){return 8+(ss.largeSize?8:0)}patchBox(ss){const Cs=this.offsets.get(ss);bs(void 0!==Cs);const ts=this.writer.getPos();this.writer.seek(Cs),this.writeBox(ss),this.writer.seek(ts)}measureBox(ss){if(ss.contents&&!ss.children){return this.measureBoxHeader(ss)+ss.contents.byteLength}{let Cs=this.measureBoxHeader(ss);if(ss.contents&&(Cs+=ss.contents.byteLength),ss.children)for(const ts of ss.children)ts&&(Cs+=this.measureBox(ts));return Cs}}}const It=new Uint8Array(8),Yt=new DataView(It.buffer),dt=ss=>[(ss%256+256)%256],et=ss=>(Yt.setUint16(0,ss,!1),[It[0],It[1]]),Nt=ss=>(Yt.setInt16(0,ss,!1),[It[0],It[1]]),mt=ss=>(Yt.setUint32(0,ss,!1),[It[1],It[2],It[3]]),jt=ss=>(Yt.setUint32(0,ss,!1),[It[0],It[1],It[2],It[3]]),sk=ss=>(Yt.setInt32(0,ss,!1),[It[0],It[1],It[2],It[3]]),Ck=ss=>(Yt.setUint32(0,Math.floor(ss/2**32),!1),Yt.setUint32(4,ss,!1),[It[0],It[1],It[2],It[3],It[4],It[5],It[6],It[7]]),tk=ss=>(Yt.setInt32(0,Math.floor(ss/2**32),!1),Yt.setUint32(4,ss,!1),[It[0],It[1],It[2],It[3],It[4],It[5],It[6],It[7]]),kk=ss=>(Yt.setInt16(0,256*ss,!1),[It[0],It[1]]),Ek=ss=>(Yt.setInt32(0,65536*ss,!1),[It[0],It[1],It[2],It[3]]),Pk=ss=>(Yt.setInt32(0,2**30*ss,!1),[It[0],It[1],It[2],It[3]]),Ok=(ss,Cs)=>{const ts=[];let ks=ss;do{let ss=127&ks;ks>>=7,ts.length>0&&(ss|=128),ts.push(ss),void 0!==Cs&&Cs--}while(ks>0||Cs);return ts.reverse()},zk=function(ss){let Cs=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const ts=Array(ss.length).fill(null).map(((Cs,ts)=>ss.charCodeAt(ts)));return Cs&&ts.push(0),ts},hk=ss=>[Ek(ss[0]),Ek(ss[1]),Pk(ss[2]),Ek(ss[3]),Ek(ss[4]),Pk(ss[5]),Ek(ss[6]),Ek(ss[7]),Pk(ss[8])],pk=(ss,Cs,ts)=>({type:ss,contents:Cs&&new Uint8Array(Cs.flat(10)),children:ts}),xk=(ss,Cs,ts,ks,os)=>pk(ss,[dt(Cs),mt(ts),ks??[]],os),Dk=()=>pk("styp",[zk("iso5"),jt(0),zk("iso5"),zk("iso6"),zk("mp41"),zk("cmfc"),zk("dash")]),qk=(ss,Cs)=>{const ts=Math.max(0,ss.minWrittenTimestamp);let ks=Math.max(0,ss.maxWrittenEndTimestamp-ts);return Number.isFinite(ks)||(ks=0),xk("sidx",1,0,[jt(1),jt(Qo),Ck(Io(ts,Qo)),Ck(0),et(0),et(1),jt(2147483647&Cs),jt(Io(ks,Qo)),jt(0)])},fk=ss=>({type:"mdat",largeSize:ss}),Hk=ss=>pk("moov",void 0,[Tk(ss.creationTime,ss.trackDatas),...ss.trackDatas.map((Cs=>Mk(Cs,ss.creationTime))),ss.isFragmented?oo(ss.trackDatas):null,wo(ss)]),Tk=(ss,Cs)=>{const ts=Math.max(0,...Cs.map((ss=>Math.max(0,Io(Yo(ss),Qo)+Io(ss.startTimestampOffset??0,Qo))))),ks=Math.max(0,...Cs.map((ss=>ss.track.id)))+1,os=!ys(ss)||!ys(ts),Es=os?Ck:jt;return xk("mvhd",+os,0,[Es(ss),Es(ss),jt(Qo),Es(ts),Ek(1),kk(1),Array(10).fill(0),hk(Ks),Array(24).fill(0),jt(ks)])},Mk=(ss,Cs)=>{const ts=Jo(ss),ks=null!==ss.startTimestampOffset&&0!==ss.startTimestampOffset;return pk("trak",void 0,[wk(ss,Cs),ks?Xk(ss):null,Ak(ss,Cs),void 0!==ts.name?pk("udta",void 0,[pk("name",[...Is.encode(ts.name)])]):null])},wk=(ss,Cs)=>{const ts=Math.max(0,Io(Yo(ss),Qo)+Io(ss.startTimestampOffset??0,Qo)),ks=!ys(Cs)||!ys(ts),os=ks?Ck:jt;let Es;if("video"===ss.type&&ss.track.metadata.transformationMatrix)Es=ss.track.metadata.transformationMatrix;else if("video"===ss.type){const{rotation:Cs,flip:ts}=ss.track.metadata;Es=((ss,Cs,ts)=>{const[ks,os,,Es,Ps]=ss,Os=Math.abs(ks)*Cs+Math.abs(Es)*ts,zs=Math.abs(os)*Cs+Math.abs(Ps)*ts;return gs(gs(Ls(-Cs/2,-ts/2),ss),Ls(Os/2,zs/2))})(gs(Rs(Cs??0),[ts?-1:1,0,0,0,1,0,0,0,1]),ss.info.width,ss.info.height)}else Es=Ks;let Ps=2;!1!==ss.track.metadata.disposition?.default&&(Ps|=1);const Os="video"===ss.type?0:"audio"===ss.type?1:"subtitle"===ss.type?2:tC(ss);return xk("tkhd",+ks,Ps,[os(Cs),os(Cs),jt(ss.track.id),jt(0),os(ts),Array(8).fill(0),et(0),et(Os),kk("audio"===ss.type?1:0),et(0),hk(Es),Ek("video"===ss.type?ss.info.width:0),Ek("video"===ss.type?ss.info.height:0)])},Xk=ss=>{const Cs=ss.startTimestampOffset;if(bs(null!==Cs),Cs>0){const ts=Io(Cs,Qo),ks=Io(Yo(ss),Qo),os=!ys(ts)||!ys(ks),Es=os?Ck:jt,Ps=os?tk:sk;return pk("edts",void 0,[xk("elst",os?1:0,0,[jt(2),Es(ts),Ps(-1),Ek(1),Es(ks),Ps(0),Ek(1)])])}{const ks=Io(-Cs,ss.timescale),os=Math.max(0,Io(Yo(ss),Qo)+Io(Cs,Qo)),Es=!((ts=ks)>=-(2**31)&&ts<2**31)||!ys(os),Ps=Es?Ck:jt,Os=Es?tk:sk;return pk("edts",void 0,[xk("elst",Es?1:0,0,[jt(1),Ps(os),Os(ks),Ek(1)])])}var ts},Ak=(ss,Cs)=>pk("mdia",void 0,[Sk(ss,Cs),vk(!0,uk[ss.type],nk[ss.type]),lk(ss)]),Sk=(ss,Cs)=>{const ts=Io(Yo(ss),ss.timescale),ks=!ys(Cs)||!ys(ts),os=ks?Ck:jt;return xk("mdhd",+ks,0,[os(Cs),os(Cs),jt(ss.timescale),os(ts),et(Ko(ss.track.metadata.languageCode??oC)),et(0)])},uk={video:"vide",audio:"soun",subtitle:"text"},nk={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},vk=function(ss,Cs,ts){let ks=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return xk("hdlr",0,0,[ss?zk("mhlr"):jt(0),zk(Cs),zk(ks),jt(0),jt(0),zk(ts,!0)])},lk=ss=>pk("minf",void 0,[Vk[ss.type](),Gk(),Bk(ss)]),Vk={video:()=>xk("vmhd",0,1,[et(0),et(0),et(0),et(0)]),audio:()=>xk("smhd",0,0,[et(0),et(0)]),subtitle:()=>xk("nmhd",0,0)},Gk=()=>pk("dinf",void 0,[ak()]),ak=()=>xk("dref",0,0,[jt(1)],[Fk()]),Fk=()=>xk("url ",0,1),Bk=ss=>{const Cs=ss.compositionTimeOffsetTable.length>1||ss.compositionTimeOffsetTable.some((ss=>0!==ss.sampleCompositionTimeOffset));return pk("stbl",void 0,[bk(ss),Nk(ss),Cs?to(ss):null,Cs?ko(ss):null,jk(ss),so(ss),Co(ss),mk(ss)])},bk=ss=>{let Cs;if("video"===ss.type)Cs=ck(Go(ss.track.source._codec,ss.info.decoderConfig.codec),ss);else if("audio"===ss.type){const ts=Fo(ss.track.source._codec,ss.info.decoderConfig.codec,ss.muxer.isQuickTime);bs(ts),Cs=Uk(ts,ss)}else"subtitle"===ss.type&&(Cs=ek(bo[ss.track.source._codec],ss));return bs(Cs),xk("stsd",0,0,[jt(1)],[Cs])},ck=(ss,Cs)=>pk(ss,[Array(6).fill(0),et(1),et(0),et(0),Array(12).fill(0),et(Cs.info.width),et(Cs.info.height),jt(4718592),jt(4718592),jt(0),et(1),dt(18),zk(FC),Array(13).fill(0),et(Cs.info.hasAlphaChannel?32:24),Nt(65535)],[ao[Cs.track.source._codec]?.(Cs)??null,Rk(Cs),Ns(Cs.info.decoderConfig.colorSpace)?null:Lk(Cs),Kk(Cs)]),Kk=ss=>0===ss.avgBitrate&&0===ss.maxBitrate?null:pk("btrt",[jt(0),jt(ss.maxBitrate),jt(ss.avgBitrate)]),Rk=ss=>ss.info.pixelAspectRatio.num===ss.info.pixelAspectRatio.den?null:pk("pasp",[jt(ss.info.pixelAspectRatio.num),jt(ss.info.pixelAspectRatio.den)]),Lk=ss=>{const Cs=ss.info.decoderConfig.colorSpace;return pk("colr",[zk(ss.muxer.isQuickTime?"nclc":"nclx"),et(null!=Cs?.primaries?Ys[Cs.primaries]:2),et(null!=Cs?.transfer?ds[Cs.transfer]:2),et(null!=Cs?.matrix?es[Cs.matrix]:2),ss.muxer.isQuickTime?[]:dt((Cs?.fullRange?1:0)<<7)])},gk=ss=>{if(!ss.info.decoderConfig)return null;const Cs=ss.info.decoderConfig,ts=Cs.codec.split("."),ks=Number(ts[1]),os=Number(ts[2]),Es=(Number(ts[3])<<4)+((ts[4]?Number(ts[4]):1)<<1)+(ts[8]?Number(ts[8]):Number(Cs.colorSpace?.fullRange??0)),Ps=ts[5]?Number(ts[5]):Cs.colorSpace?.primaries?Ys[Cs.colorSpace.primaries]:1,Os=ts[6]?Number(ts[6]):Cs.colorSpace?.transfer?ds[Cs.colorSpace.transfer]:1,zs=ts[7]?Number(ts[7]):Cs.colorSpace?.matrix?es[Cs.colorSpace.matrix]:1;return xk("vpcC",1,0,[dt(ks),dt(os),dt(Es),dt(Ps),dt(Os),dt(zs),et(0)])},Uk=(ss,Cs)=>{let ts,ks=0,os=16;const Es=ft.includes(Cs.track.source._codec);if(Es){const ss=Cs.track.source._codec,{sampleSize:ts}=nt(ss);os=8*ts,os>16&&(ks=1)}if(Cs.muxer.isQuickTime&&(ks=1),0===ks)ts=[Array(6).fill(0),et(1),et(ks),et(0),jt(0),et(Cs.info.numberOfChannels),et(os),et(0),et(0),et(Cs.info.sampleRate<65536?Cs.info.sampleRate:0),et(0)];else{const ss=Es?0:-2;ts=[Array(6).fill(0),et(1),et(ks),et(0),jt(0),et(Cs.info.numberOfChannels),et(Math.min(os,16)),Nt(ss),et(0),et(Cs.info.sampleRate<65536?Cs.info.sampleRate:0),et(0),Es?[jt(1),jt(os/8),jt(Cs.info.numberOfChannels*os/8)]:[jt(0),jt(0),jt(0)],jt(2)]}return pk(ss,ts,[Bo(Cs.track.source._codec,Cs.muxer.isQuickTime)?.(Cs)??null,Kk(Cs)])},yk=ss=>{let Cs;switch(ss.track.source._codec){case"aac":Cs=64;break;case"mp3":Cs=107;break;case"vorbis":Cs=221;break;default:throw new Error(`Unhandled audio codec: ${ss.track.source._codec}`)}let ts=[...dt(Cs),...dt(21),...mt(0),...jt(ss.maxBitrate),...jt(ss.avgBitrate)];if(ss.info.decoderConfig.description){const Cs=rs(ss.info.decoderConfig.description);ts=[...ts,...dt(5),...Ok(Cs.byteLength),...Cs]}return ts=[...et(1),...dt(0),...dt(4),...Ok(ts.length),...ts,...dt(6),...dt(1),...dt(2)],ts=[...dt(3),...Ok(ts.length),...ts],xk("esds",0,0,ts)},Wk=ss=>pk("wave",void 0,[ik(ss),rk(ss),pk("\\0\\0\\0\\0")]),ik=ss=>pk("frma",[zk(Fo(ss.track.source._codec,ss.info.decoderConfig.codec,ss.muxer.isQuickTime))]),rk=ss=>{const{littleEndian:Cs}=nt(ss.track.source._codec);return pk("enda",[et(+Cs)])},Zk=ss=>{let Cs=ss.info.numberOfChannels,ts=3840,ks=ss.info.sampleRate,os=0,Es=0,Ps=new Uint8Array(0);const Os=ss.info.decoderConfig?.description;if(Os){bs(Os.byteLength>=18);const ss=rs(Os),zs=mC(ss);Cs=zs.outputChannelCount,ts=zs.preSkip,ks=zs.inputSampleRate,os=zs.outputGain,Es=zs.channelMappingFamily,zs.channelMappingTable&&(Ps=zs.channelMappingTable)}return pk("dOps",[dt(0),dt(Cs),et(ts),jt(ks),Nt(os),dt(Es),...Ps])},Qk=ss=>{const Cs=ss.info.decoderConfig?.description;bs(Cs);const ts=rs(Cs);return xk("dfLa",0,0,[...ts.subarray(4)])},Jk=ss=>{const{littleEndian:Cs,sampleSize:ts}=nt(ss.track.source._codec);return xk("pcmC",0,0,[dt(+Cs),dt(8*ts)])},Ik=ss=>{bs(ss.info.primingPacket);const Cs=(ss=>{if(ss.length<7)return null;if(11!==ss[0]||119!==ss[1])return null;const Cs=new wC(ss);Cs.skipBits(16),Cs.skipBits(16);const ts=Cs.readBits(2);if(3===ts)return null;const ks=Cs.readBits(6),os=Cs.readBits(5);if(os>8)return null;const Es=Cs.readBits(3),Ps=Cs.readBits(3);return 0!==(1&Ps)&&1!==Ps&&Cs.skipBits(2),0!==(4&Ps)&&Cs.skipBits(2),2===Ps&&Cs.skipBits(2),{fscod:ts,bsid:os,bsmod:Es,acmod:Ps,lfeon:Cs.readBits(1),bitRateCode:Math.floor(ks/2)}})(ss.info.primingPacket.data);if(!Cs)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const ts=new Uint8Array(3),ks=new wC(ts);return ks.writeBits(2,Cs.fscod),ks.writeBits(5,Cs.bsid),ks.writeBits(3,Cs.bsmod),ks.writeBits(3,Cs.acmod),ks.writeBits(1,Cs.lfeon),ks.writeBits(5,Cs.bitRateCode),ks.writeBits(5,0),pk("dac3",[...ts])},Yk=ss=>{bs(ss.info.primingPacket);const Cs=(ss=>{if(ss.length<6)return null;if(11!==ss[0]||119!==ss[1])return null;const Cs=new wC(ss);Cs.skipBits(16);const ts=Cs.readBits(2);if(Cs.skipBits(3),0!==ts&&2!==ts)return null;const ks=Cs.readBits(11),os=Cs.readBits(2);let Es,Ps=0;3===os?(Ps=Cs.readBits(2),Es=3):Es=Cs.readBits(2);const Os=Cs.readBits(3),zs=Cs.readBits(1),hs=Cs.readBits(5);if(hs<11||hs>16)return null;const ps=st[Es];let xs;return xs=os<3?GC[os]/1e3:aC[Ps]/1e3,{dataRate:Math.round((ks+1)*xs/(16*ps)),substreams:[{fscod:os,fscod2:Ps,bsid:hs,bsmod:0,acmod:Os,lfeon:zs,numDepSub:0,chanLoc:0}]}})(ss.info.primingPacket.data);if(!Cs)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let ts=16;for(const Ps of Cs.substreams)ts+=23,Ps.numDepSub>0?ts+=9:ts+=1;const ks=Math.ceil(ts/8),os=new Uint8Array(ks),Es=new wC(os);Es.writeBits(13,Cs.dataRate),Es.writeBits(3,Cs.substreams.length-1);for(const Ps of Cs.substreams)Es.writeBits(2,Ps.fscod),Es.writeBits(5,Ps.bsid),Es.writeBits(1,0),Es.writeBits(1,0),Es.writeBits(3,Ps.bsmod),Es.writeBits(3,Ps.acmod),Es.writeBits(1,Ps.lfeon),Es.writeBits(3,0),Es.writeBits(4,Ps.numDepSub),Ps.numDepSub>0?Es.writeBits(9,Ps.chanLoc):Es.writeBits(1,0);return pk("dec3",[...os])},dk=ss=>{bs(ss.info.primingPacket);const Cs=ht(ss.info.primingPacket.data);if(!Cs)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return pk("ddts",[...Dt(Cs)])},ek=(ss,Cs)=>pk(ss,[Array(6).fill(0),et(1)],[co[Cs.track.source._codec](Cs),Kk(Cs)]),Nk=ss=>xk("stts",0,0,[jt(ss.timeToSampleTable.length),ss.timeToSampleTable.map((ss=>[jt(ss.sampleCount),jt(ss.sampleDelta)]))]),mk=ss=>{if(ss.samples.every((ss=>"key"===ss.type)))return null;const Cs=[...ss.samples.entries()].filter((ss=>{let[,Cs]=ss;return"key"===Cs.type}));return xk("stss",0,0,[jt(Cs.length),Cs.map((ss=>{let[Cs]=ss;return jt(Cs+1)}))])},jk=ss=>xk("stsc",0,0,[jt(ss.compactlyCodedChunkTable.length),ss.compactlyCodedChunkTable.map((ss=>[jt(ss.firstChunk),jt(ss.samplesPerChunk),jt(1)]))]),so=ss=>{if("audio"===ss.type&&ss.info.requiresPcmTransformation){const{sampleSize:Cs}=nt(ss.track.source._codec);return xk("stsz",0,0,[jt(Cs*ss.info.numberOfChannels),jt(ss.samples.reduce(((Cs,ts)=>Cs+Io(ts.duration,ss.timescale)),0))])}return xk("stsz",0,0,[jt(0),jt(ss.samples.length),ss.samples.map((ss=>jt(ss.size)))])},Co=ss=>ss.finalizedChunks.length>0&&Us(ss.finalizedChunks).offset>=2**32?xk("co64",0,0,[jt(ss.finalizedChunks.length),ss.finalizedChunks.map((ss=>Ck(ss.offset)))]):xk("stco",0,0,[jt(ss.finalizedChunks.length),ss.finalizedChunks.map((ss=>jt(ss.offset)))]),to=ss=>xk("ctts",1,0,[jt(ss.compositionTimeOffsetTable.length),ss.compositionTimeOffsetTable.map((ss=>[jt(ss.sampleCount),sk(ss.sampleCompositionTimeOffset)]))]),ko=ss=>{let Cs=1/0,ts=-1/0,ks=1/0,os=-1/0;bs(ss.compositionTimeOffsetTable.length>0),bs(ss.samples.length>0);for(let Ps=0;Ps<ss.compositionTimeOffsetTable.length;Ps++){const ks=ss.compositionTimeOffsetTable[Ps];Cs=Math.min(Cs,ks.sampleCompositionTimeOffset),ts=Math.max(ts,ks.sampleCompositionTimeOffset)}for(let Ps=0;Ps<ss.samples.length;Ps++){const Cs=ss.samples[Ps];ks=Math.min(ks,Io(Cs.timestamp,ss.timescale)),os=Math.max(os,Io(Cs.timestamp+Cs.duration,ss.timescale))}const Es=Math.max(-Cs,0);return os>=2**31?null:xk("cslg",0,0,[sk(Es),sk(Cs),sk(ts),sk(ks),sk(os)])},oo=ss=>pk("mvex",void 0,ss.map(Eo)),Eo=ss=>xk("trex",0,0,[jt(ss.track.id),jt(1),jt(0),jt(0),jt(0)]),Po=(ss,Cs)=>pk("moof",void 0,[Oo(ss),...Cs.map(ho)]),Oo=ss=>xk("mfhd",0,0,[jt(ss)]),zo=ss=>{let Cs=0,ts=0;const ks="delta"===ss.type;return ts|=+ks,Cs|=ks?1:2,Cs<<24|ts<<16},ho=ss=>pk("traf",void 0,[po(ss),xo(ss),Do(ss)]),po=ss=>{bs(ss.currentChunk);let Cs=0;Cs|=8,Cs|=16,Cs|=32,Cs|=131072;const ts=ss.currentChunk.samples[1]??ss.currentChunk.samples[0],ks={duration:ts.timescaleUnitsToNextSample,size:ts.size,flags:zo(ts)};return xk("tfhd",0,131128,[jt(ss.track.id),jt(ks.duration),jt(ks.size),jt(ks.flags)])},xo=ss=>(bs(ss.currentChunk),xk("tfdt",1,0,[Ck(Io(ss.currentChunk.startTimestamp,ss.timescale))])),Do=ss=>{bs(ss.currentChunk);const Cs=ss.currentChunk.samples.map((ss=>ss.timescaleUnitsToNextSample)),ts=ss.currentChunk.samples.map((ss=>ss.size)),ks=ss.currentChunk.samples.map(zo),os=ss.currentChunk.samples.map((Cs=>Io(Cs.timestamp-Cs.decodeTimestamp,ss.timescale))),Es=new Set(Cs),Ps=new Set(ts),Os=new Set(ks),zs=new Set(os),hs=2===Os.size&&ks[0]!==ks[1],ps=Es.size>1,xs=Ps.size>1,Ds=!hs&&Os.size>1,qs=zs.size>1||[...zs].some((ss=>0!==ss));let fs=0;return fs|=1,fs|=4*+hs,fs|=256*+ps,fs|=512*+xs,fs|=1024*+Ds,fs|=2048*+qs,xk("trun",1,fs,[jt(ss.currentChunk.samples.length),jt(ss.currentChunk.offset-ss.currentChunk.moofOffset||0),hs?jt(ks[0]):[],ss.currentChunk.samples.map(((ss,Es)=>[ps?jt(Cs[Es]):[],xs?jt(ts[Es]):[],Ds?jt(ks[Es]):[],qs?sk(os[Es]):[]]))])},qo=ss=>xk("tfra",1,0,[jt(ss.track.id),jt(63),jt(ss.finalizedChunks.length),ss.finalizedChunks.map((Cs=>[Ck(Io(Cs.samples[0].timestamp,ss.timescale)),Ck(Cs.moofOffset),jt(Cs.trafIndex+1),jt(1),jt(1)]))]),fo=()=>xk("mfro",0,0,[jt(0)]),Ho=()=>pk("vtte"),To=(ss,Cs,ts,ks,os)=>pk("vttc",void 0,[null!==os?pk("vsid",[sk(os)]):null,null!==ts?pk("iden",[...Is.encode(ts)]):null,null!==Cs?pk("ctim",[...Is.encode(Qt(Cs))]):null,null!==ks?pk("sttg",[...Is.encode(ks)]):null,pk("payl",[...Is.encode(ss)])]),Mo=ss=>pk("vtta",[...Is.encode(ss)]),wo=ss=>{const Cs=[],ts=ss.format._options.metadataFormat??"auto",ks=ss.output._metadataTags;if("mdir"===ts||"auto"===ts&&!ss.isQuickTime){const ss=no(ks);ss&&Cs.push(ss)}else if("mdta"===ts){const ss=vo(ks);ss&&Cs.push(ss)}else("udta"===ts||"auto"===ts&&ss.isQuickTime)&&Xo(Cs,ss.output._metadataTags);return 0===Cs.length?null:pk("udta",void 0,Cs)},Xo=(ss,Cs)=>{for(const{key:ts,value:ks}of pC(Cs))switch(ts){case"title":ss.push(Ao("\\xa9nam",ks));break;case"description":ss.push(Ao("\\xa9des",ks));break;case"artist":ss.push(Ao("\\xa9ART",ks));break;case"album":ss.push(Ao("\\xa9alb",ks));break;case"albumArtist":ss.push(Ao("albr",ks));break;case"genre":ss.push(Ao("\\xa9gen",ks));break;case"date":ss.push(Ao("\\xa9day",ks.toISOString().slice(0,10)));break;case"comment":ss.push(Ao("\\xa9cmt",ks));break;case"lyrics":ss.push(Ao("\\xa9lyr",ks));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:tC(ts)}if(Cs.raw)for(const ts in Cs.raw){const ks=Cs.raw[ts];null==ks||4!==ts.length||ss.some((ss=>ss.type===ts))||("string"===typeof ks?ss.push(Ao(ts,ks)):ks instanceof Uint8Array&&ss.push(pk(ts,Array.from(ks))))}},Ao=(ss,Cs)=>{const ts=Is.encode(Cs);return pk(ss,[et(ts.length),et(Ko("und")),Array.from(ts)])},So={"image/jpeg":13,"image/png":14,"image/bmp":27},uo=(ss,Cs)=>{const ts=[];for(const{key:ks,value:os}of pC(ss))switch(ks){case"title":ts.push({key:Cs?"title":"\\xa9nam",value:Vo(os)});break;case"description":ts.push({key:Cs?"description":"\\xa9des",value:Vo(os)});break;case"artist":ts.push({key:Cs?"artist":"\\xa9ART",value:Vo(os)});break;case"album":ts.push({key:Cs?"album":"\\xa9alb",value:Vo(os)});break;case"albumArtist":ts.push({key:Cs?"album_artist":"aART",value:Vo(os)});break;case"comment":ts.push({key:Cs?"comment":"\\xa9cmt",value:Vo(os)});break;case"genre":ts.push({key:Cs?"genre":"\\xa9gen",value:Vo(os)});break;case"beatsPerMinute":Cs||ts.push({key:"tmpo",value:pk("data",[jt(21),jt(0),et(os)])});break;case"lyrics":ts.push({key:Cs?"lyrics":"\\xa9lyr",value:Vo(os)});break;case"date":ts.push({key:Cs?"date":"\\xa9day",value:Vo(os.toISOString().slice(0,10))});break;case"images":for(const ss of os)"coverFront"===ss.kind&&ts.push({key:"covr",value:pk("data",[jt(So[ss.mimeType]??0),jt(0),Array.from(ss.data)])});break;case"trackNumber":if(Cs){const Cs=void 0!==ss.tracksTotal?`${os}/${ss.tracksTotal}`:os.toString();ts.push({key:"track",value:Vo(Cs)})}else ts.push({key:"trkn",value:pk("data",[jt(0),jt(0),et(0),et(os),et(ss.tracksTotal??0),et(0)])});break;case"discNumber":Cs||ts.push({key:"disc",value:pk("data",[jt(0),jt(0),et(0),et(os),et(ss.discsTotal??0),et(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:tC(ks)}if(ss.raw)for(const ks in ss.raw){const os=ss.raw[ks];null==os||!Cs&&4!==ks.length||ts.some((ss=>ss.key===ks))||("string"===typeof os?ts.push({key:ks,value:Vo(os)}):os instanceof Uint8Array?ts.push({key:ks,value:pk("data",[jt(0),jt(0),Array.from(os)])}):os instanceof TC&&ts.push({key:ks,value:pk("data",[jt(So[os.mimeType]??0),jt(0),Array.from(os.data)])}))}return ts},no=ss=>{const Cs=uo(ss,!1);return 0===Cs.length?null:xk("meta",0,0,void 0,[vk(!1,"mdir","","appl"),pk("ilst",void 0,Cs.map((ss=>pk(ss.key,void 0,[ss.value]))))])},vo=ss=>{const Cs=uo(ss,!0);return 0===Cs.length?null:pk("meta",void 0,[vk(!1,"mdta",""),xk("keys",0,0,[jt(Cs.length)],Cs.map((ss=>pk("mdta",[...Is.encode(ss.key)])))),pk("ilst",void 0,Cs.map(((ss,Cs)=>{const ts=String.fromCharCode(...jt(Cs+1));return pk(ts,void 0,[ss.value])})))])},Vo=ss=>pk("data",[jt(1),jt(0),...Is.encode(ss)]),Go=(ss,Cs)=>{switch(ss){case"avc":return Cs.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return Cs}},ao={avc:ss=>ss.info.decoderConfig&&pk("avcC",[...rs(ss.info.decoderConfig.description)]),hevc:ss=>ss.info.decoderConfig&&pk("hvcC",[...rs(ss.info.decoderConfig.description)]),vp8:gk,vp9:gk,av1:ss=>pk("av1C",St(ss.info.decoderConfig.codec)),prores:null},Fo=(ss,Cs,ts)=>{switch(ss){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return Cs}if(ts)switch(ss){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(ss){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},Bo=(ss,Cs)=>{switch(ss){case"aac":case"mp3":case"vorbis":return yk;case"opus":return Zk;case"flac":return Qk;case"ac3":return Ik;case"eac3":return Yk;case"dts":return dk}if(Cs)switch(ss){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Wk}else switch(ss){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Jk}return null},bo={webvtt:"wvtt"},co={webvtt:ss=>pk("vttC",[...Is.encode(ss.info.config.description)])},Ko=ss=>{bs(3===ss.length);let Cs=0;for(let ts=0;ts<3;ts++)Cs<<=5,Cs+=ss.charCodeAt(ts)-96;return Cs};class Ro{constructor(ss,Cs){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,ss._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=ss,ss._setMonotonicity(Cs),ss._writerAcquired=!0}start(){bs(!this.started),this.target._start(),this.started=!0}write(ss){bs(this.started&&!this.finalized),this.maybeTrackWrites(ss),this.target._write(ss,this.pos),this.pos+=ss.byteLength}seek(ss){this.pos=ss}getPos(){return this.pos}async flush(){return bs(this.started&&!this.finalized),this.target._flush()}async finalize(){bs(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(ss){if(!this.trackedWrites)return;let Cs=this.getPos();if(Cs<this.trackedStart){if(Cs+ss.byteLength<=this.trackedStart)return;ss=ss.subarray(this.trackedStart-Cs),Cs=0}const ts=Cs+ss.byteLength-this.trackedStart;let ks=this.trackedWrites.byteLength;for(;ks<ts;)ks*=2;if(ks!==this.trackedWrites.byteLength){const ss=new Uint8Array(ks);ss.set(this.trackedWrites,0),this.trackedWrites=ss}this.trackedWrites.set(ss,Cs-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,Cs+ss.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const ss={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,ss}}ts(11);class Lo extends fC{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(ss){!1!==this._monotonicity&&(this._monotonicity=ss)}_dispatchWrite(ss,Cs){this.onwrite?.(ss,Cs),this._emit("write",{start:ss,end:Cs})}slice(ss){if(!Number.isInteger(ss)||ss<0)throw new TypeError("offset must be a non-negative integer.");return new io(this,ss)}}const go=65536,Uo=2**32;class yo extends Lo{constructor(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!ss||"object"!==typeof ss)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==ss.onFinalize&&"function"!==typeof ss.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=ss,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(go,{maxByteLength:Uo})}catch{this._buffer=new ArrayBuffer(go),this._supportsResize=!1}else this._buffer=new ArrayBuffer(go);this._bytes=new Uint8Array(this._buffer)}_ensureSize(ss){let Cs=this._buffer.byteLength;for(;Cs<ss;)Cs*=2;if(Cs!==this._buffer.byteLength){if(Cs>Uo)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(Cs);else{const ss=new ArrayBuffer(Cs),ts=new Uint8Array(ss);ts.set(this._bytes,0),this._buffer=ss,this._bytes=ts}}}_start(){}_write(ss,Cs){this._ensureSize(Cs+ss.byteLength),this._bytes.set(ss,Cs),this._maxPos=Math.max(this._maxPos,Cs+ss.byteLength),this._dispatchWrite(Cs,Cs+ss.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(ss,Cs){return this._bytes.slice(ss,Cs)}}class Wo extends Lo{_start(){}_write(ss,Cs){this._dispatchWrite(Cs,Cs+ss.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class io extends Lo{constructor(ss,Cs){super(),this._baseTarget=ss,this._offset=Cs}_start(){}_write(ss,Cs){this._baseTarget._write(ss,this._offset+Cs),this._dispatchWrite(Cs,Cs+ss.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(ss){super._setMonotonicity(ss),this._baseTarget._setMonotonicity(ss)}}class ro{constructor(ss,Cs){if(this.rootPath=ss,this.getTarget=Cs,"string"!==typeof ss)throw new TypeError("rootPath must be a string.");if("function"!==typeof Cs)throw new TypeError("getTarget must be a function.")}}const Zo=ss=>{const Cs=ss.filePos,ts=yt(ss,9),ks=new wC(ts);if(4095!==ks.readBits(12))return null;ks.skipBits(1);if(0!==ks.readBits(2))return null;const os=ks.readBits(1),Es=ks.readBits(2)+1,Ps=ks.readBits(4);if(15===Ps)return null;ks.skipBits(1);const Os=ks.readBits(3);if(0===Os)throw new Error("ADTS frames with channel configuration 0 are not supported.");ks.skipBits(1),ks.skipBits(1),ks.skipBits(1),ks.skipBits(1);const zs=ks.readBits(13);ks.skipBits(11);const hs=ks.readBits(2)+1;if(1!==hs)throw new Error("ADTS frames with more than one AAC frame are not supported.");let ps=null;return 1===os?ss.filePos-=2:ps=ks.readBits(16),{objectType:Es,samplingFrequencyIndex:Ps,channelConfiguration:Os,frameLength:zs,numberOfAacFrames:hs,crcCheck:ps,startPos:Cs}},Qo=57600,Jo=ss=>{const Cs={},ts=ss.track;return void 0!==ts.metadata.name&&(Cs.name=ts.metadata.name),Cs},Io=function(ss,Cs){const ts=ss*Cs;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(ts):ts},Yo=ss=>{if(0===ss.samples.length)return 0;let Cs=1/0,ts=-1/0;for(let ks=0;ks<ss.samples.length;ks++){const os=ss.samples[ks];os.timestamp<Cs&&(Cs=os.timestamp),os.timestamp+os.duration>ts&&(ts=os.timestamp+os.duration)}return Cs===1/0?0:ts-Cs};class eo extends rt{constructor(ss,Cs){super(ss),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new yo,this.auxWriter=new Ro(this.auxTarget,!1),this.auxBoxWriter=new Jt(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=CC(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=Cs,this.formatOptions={...Cs._options},this.isQuickTime=Cs instanceof XE,this.isCmaf=Cs instanceof wE,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(Cs instanceof wE?1/0:1),this.auxWriter.start()}async start(){const ss=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((ss=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:ss instanceof yo)),this.boxWriter=new Jt(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof yo&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const ss=await this.output._getInitTarget(),Cs=new Ro(ss,!0);Cs.start(),this.initWriter=Cs,this.initBoxWriter=new Jt(Cs)}const Cs=this.output.tracks.some((ss=>ss.isVideoTrack()&&"avc"===ss.source._codec));{const ss=this.initBoxWriter??this.boxWriter;if(bs(ss),this.formatOptions.onFtyp&&ss.writer.startTrackingWrites(),ss.writeBox((ss=>{const Cs=512;return ss.isQuickTime?pk("ftyp",[zk("qt  "),jt(Cs),zk("qt  ")]):ss.fragmented?ss.cmaf?pk("ftyp",[zk("iso5"),jt(Cs),zk("iso5"),zk("iso6"),zk("mp41"),zk("cmfc"),zk("dash")]):pk("ftyp",[zk("iso5"),jt(Cs),zk("iso5"),zk("iso6"),zk("mp41")]):pk("ftyp",[zk("isom"),jt(Cs),zk("isom"),ss.holdsAvc?zk("avc1"):[],zk("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:Cs,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:Cs,start:ts}=ss.writer.stopTrackingWrites();this.formatOptions.onFtyp(Cs,ts)}this.ftypSize=ss.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const ts of this.output.tracks)if(void 0===ts.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(bs(this.writer),bs(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=fk(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const ts of this.output.tracks)ts.isVideoTrack()&&ts.metadata.decoderConfig?this.getVideoTrackData(ts,ts.metadata.primingPacket??null,{decoderConfig:ts.metadata.decoderConfig}):ts.isAudioTrack()&&ts.metadata.decoderConfig&&this.getAudioTrackData(ts,ts.metadata.primingPacket??null,{decoderConfig:ts.metadata.decoderConfig});ss()}allTracksAreKnown(){for(const ss of this.output.tracks)if(!ss.source._closed&&!this.trackDatas.some((Cs=>Cs.track===ss)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const ss=this.trackDatas.map((ss=>{if("video"===ss.type)return ss.info.decoderConfig.codec;if("audio"===ss.type)return ss.info.decoderConfig.codec;return{webvtt:"wvtt"}[ss.track.source._codec]}));return(ss=>{let Cs=(ss.hasVideo?"video/":ss.hasAudio?"audio/":"application/")+(ss.isQuickTime?"quicktime":"mp4");ss.codecStrings.length>0&&(Cs+=`; codecs="${[...new Set(ss.codecStrings)].join(", ")}"`);return Cs})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((ss=>"video"===ss.type)),hasAudio:this.trackDatas.some((ss=>"audio"===ss.type)),codecStrings:ss})}getVideoTrackData(ss,Cs,ts){const ks=this.trackDatas.find((Cs=>Cs.track===ss));if(ks)return ks;bt(ts,ss.source._codec),bs(ts),bs(ts.decoderConfig);const os={...ts.decoderConfig};bs(void 0!==os.codedWidth),bs(void 0!==os.codedHeight);let Es=!1;if("avc"!==ss.source._codec||os.description){if("hevc"===ss.source._codec&&!os.description){if(!Cs)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const ss=rC(Cs.data);if(!ss)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");os.description=(ss=>{const Cs=[];Cs.push(ss.configurationVersion),Cs.push((3&ss.generalProfileSpace)<<6|(1&ss.generalTierFlag)<<5|31&ss.generalProfileIdc),Cs.push(ss.generalProfileCompatibilityFlags>>>24&255),Cs.push(ss.generalProfileCompatibilityFlags>>>16&255),Cs.push(ss.generalProfileCompatibilityFlags>>>8&255),Cs.push(255&ss.generalProfileCompatibilityFlags),Cs.push(...ss.generalConstraintIndicatorFlags),Cs.push(255&ss.generalLevelIdc),Cs.push(240|ss.minSpatialSegmentationIdc>>8&15),Cs.push(255&ss.minSpatialSegmentationIdc),Cs.push(252|3&ss.parallelismType),Cs.push(252|3&ss.chromaFormatIdc),Cs.push(248|7&ss.bitDepthLumaMinus8),Cs.push(248|7&ss.bitDepthChromaMinus8),Cs.push(ss.avgFrameRate>>8&255),Cs.push(255&ss.avgFrameRate),Cs.push((3&ss.constantFrameRate)<<6|(7&ss.numTemporalLayers)<<3|(1&ss.temporalIdNested)<<2|3&ss.lengthSizeMinusOne),Cs.push(255&ss.arrays.length);for(const ts of ss.arrays){Cs.push((1&ts.arrayCompleteness)<<7|63&ts.nalUnitType),Cs.push(ts.nalUnits.length>>8&255),Cs.push(255&ts.nalUnits.length);for(const ss of ts.nalUnits){Cs.push(ss.length>>8&255),Cs.push(255&ss.length);for(let ts=0;ts<ss.length;ts++)Cs.push(ss[ts])}}return new Uint8Array(Cs)})(ss),Es=!0}}else{if(!Cs)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const ss=gC(Cs.data);if(!ss)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");os.description=(ss=>{const Cs=[];Cs.push(ss.configurationVersion),Cs.push(ss.avcProfileIndication),Cs.push(ss.profileCompatibility),Cs.push(ss.avcLevelIndication),Cs.push(252|3&ss.lengthSizeMinusOne),Cs.push(224|31&ss.sequenceParameterSets.length);for(const ts of ss.sequenceParameterSets){const ss=ts.byteLength;Cs.push(ss>>8),Cs.push(255&ss);for(let ks=0;ks<ss;ks++)Cs.push(ts[ks])}Cs.push(ss.pictureParameterSets.length);for(const ts of ss.pictureParameterSets){const ss=ts.byteLength;Cs.push(ss>>8),Cs.push(255&ss);for(let ks=0;ks<ss;ks++)Cs.push(ts[ks])}if((100===ss.avcProfileIndication||110===ss.avcProfileIndication||122===ss.avcProfileIndication||144===ss.avcProfileIndication)&&null!==ss.chromaFormat){bs(null!==ss.bitDepthLumaMinus8),bs(null!==ss.bitDepthChromaMinus8),bs(null!==ss.sequenceParameterSetExt),Cs.push(252|3&ss.chromaFormat),Cs.push(248|7&ss.bitDepthLumaMinus8),Cs.push(248|7&ss.bitDepthChromaMinus8),Cs.push(ss.sequenceParameterSetExt.length);for(const ts of ss.sequenceParameterSetExt){const ss=ts.byteLength;Cs.push(ss>>8),Cs.push(255&ss);for(let ks=0;ks<ss;ks++)Cs.push(ts[ks])}}return new Uint8Array(Cs)})(ss),Es=!0}const Ps=((ss,Cs)=>{const ts=ss<0?-1:1;let ks=0,os=1,Es=1,Ps=0,Os=ss=Math.abs(ss);for(;;){const ss=Math.floor(Os),zs=ss*Es+ks,hs=ss*Ps+os;if(hs>Cs)return{num:ts*Es,den:Ps};if(ks=Es,os=Ps,Es=zs,Ps=hs,Os=1/(Os-ss),!isFinite(Os))break}return{num:ts*Es,den:Ps}})(1/(ss.metadata.frameRate??Qo),1e6).den,Os=os.displayAspectWidth,zs=os.displayAspectHeight,hs=void 0===Os||void 0===zs?{num:1,den:1}:DC({num:Os*os.codedHeight,den:zs*os.codedWidth}),ps="ap4h"===os.codec||"ap4x"===os.codec,xs={muxer:this,track:ss,type:"video",info:{width:os.codedWidth,height:os.codedHeight,pixelAspectRatio:hs,decoderConfig:os,requiresAnnexBTransformation:Es,hasAlphaChannel:ps},timescale:Ps,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ss.source._nominalBitrate??ss.metadata.averageBitrate??0,maxBitrate:ss.source._nominalBitrate??ss.metadata.bitrate??0};return this.trackDatas.push(xs),this.trackDatas.sort(((ss,Cs)=>ss.track.id-Cs.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),xs}getAudioTrackData(ss,Cs,ts){const ks=this.trackDatas.find((Cs=>Cs.track===ss));if(ks)return ks;Kt(ts,ss.source._codec),bs(ts),bs(ts.decoderConfig);const os={...ts.decoderConfig};let Es=!1;if("aac"===ss.source._codec&&!os.description){if(!Cs)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const ss=Zo(gt.tempFromBytes(Cs.data));if(!ss)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const ts=XC[ss.samplingFrequencyIndex],ks=AC[ss.channelConfiguration];if(void 0===ts||void 0===ks)throw new Error("Invalid ADTS frame header.");os.description=SC({objectType:ss.objectType,outputSampleRate:ts,outputNumberOfChannels:ks}),Es=!0}if(!Cs){if("ac3"===ss.source._codec||"eac3"===ss.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===ss.source._codec)throw new Error("DTS requires a priming packet.")}const Ps={muxer:this,track:ss,type:"audio",info:{numberOfChannels:ts.decoderConfig.numberOfChannels,sampleRate:ts.decoderConfig.sampleRate,decoderConfig:os,requiresPcmTransformation:!this.isFragmented&&ft.includes(ss.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:Es,primingPacket:Cs},timescale:os.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ss.source._nominalBitrate??ss.metadata.averageBitrate??0,maxBitrate:ss.source._nominalBitrate??ss.metadata.bitrate??0};return this.trackDatas.push(Ps),this.trackDatas.sort(((ss,Cs)=>ss.track.id-Cs.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Ps}getSubtitleTrackData(ss,Cs){const ts=this.trackDatas.find((Cs=>Cs.track===ss));if(ts)return ts;Rt(Cs),bs(Cs),bs(Cs.config);const ks={muxer:this,track:ss,type:"subtitle",info:{config:Cs.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ss.source._nominalBitrate??ss.metadata.averageBitrate??0,maxBitrate:ss.source._nominalBitrate??ss.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(ks),this.trackDatas.sort(((ss,Cs)=>ss.track.id-Cs.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),ks}async addEncodedVideoPacket(ss,Cs,ts){const ks=await this.mutex.acquire();try{const ks=this.getVideoTrackData(ss,Cs,ts);let os=Cs.data;if(ks.info.requiresAnnexBTransformation){const ss=[...cC(os)].map((ss=>os.subarray(ss.offset,ss.offset+ss.length)));if(0===ss.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");os=LC(ss,4)}this.validateTimestamp(ks.track,Cs.timestamp,"key"===Cs.type);const Es=this.createSampleForTrack(ks,os,Cs.timestamp,Cs.duration,Cs.type);await this.registerSample(ks,Es)}finally{ks()}}async addEncodedAudioPacket(ss,Cs,ts){const ks=await this.mutex.acquire();try{const ks=this.getAudioTrackData(ss,Cs,ts);let os=Cs.data;if(ks.info.requiresAdtsStripping){const ss=Zo(gt.tempFromBytes(os));if(!ss)throw new Error("Expected ADTS frame, didn\'t get one.");const Cs=null===ss.crcCheck?7:9;os=os.subarray(Cs)}this.validateTimestamp(ks.track,Cs.timestamp,"key"===Cs.type);let Es=Cs.timestamp,Ps=Cs.duration;if(ks.info.requiresPcmTransformation){const ss=nt(ks.info.decoderConfig.codec).sampleSize*ks.info.numberOfChannels;if(Ps=os.byteLength/ss/ks.info.sampleRate,null!==ks.info.expectedNextPcmPacketTimestamp){const ss=Es-ks.info.expectedNextPcmPacketTimestamp;if(ss<.01)Es=ks.info.expectedNextPcmPacketTimestamp;else{const Cs=await this.padWithSilence(ks,ks.info.expectedNextPcmPacketTimestamp,ss);Es=ks.info.expectedNextPcmPacketTimestamp+Cs}}ks.info.expectedNextPcmPacketTimestamp=Es+Ps}const Os=this.createSampleForTrack(ks,os,Es,Ps,Cs.type);await this.registerSample(ks,Os)}finally{ks()}}async padWithSilence(ss,Cs,ts){const ks=Io(ts,ss.timescale);if(ts=ks/ss.timescale,ks>0){const{sampleSize:os,silentValue:Es}=nt(ss.info.decoderConfig.codec),Ps=ks*ss.info.numberOfChannels,Os=new Uint8Array(os*Ps).fill(Es),zs=this.createSampleForTrack(ss,new Uint8Array(Os.buffer),Cs,ts,"key");await this.registerSample(ss,zs)}return ts}async addSubtitleCue(ss,Cs,ts){const ks=await this.mutex.acquire();try{const ks=this.getSubtitleTrackData(ss,ts);this.validateTimestamp(ks.track,Cs.timestamp,!0),"webvtt"===ss.source._codec&&(ks.cueQueue.push(Cs),await this.processWebVTTCues(ks,Cs.timestamp))}finally{ks()}}async processWebVTTCues(ss,Cs){for(;ss.cueQueue.length>0;){ss.lastCueEndTimestamp??=Math.min(0,ss.cueQueue[0].timestamp);const ts=new Set([]);for(const zs of ss.cueQueue)bs(zs.timestamp<=Cs),bs(ss.lastCueEndTimestamp<=zs.timestamp+zs.duration),ts.add(Math.max(zs.timestamp,ss.lastCueEndTimestamp)),ts.add(zs.timestamp+zs.duration);const ks=[...ts].sort(((ss,Cs)=>ss-Cs)),os=ks[0],Es=ks[1]??os;if(Cs<Es)break;if(ss.lastCueEndTimestamp<os){this.auxWriter.seek(0);const Cs=Ho();this.auxBoxWriter.writeBox(Cs);const ts=this.auxTarget._getSlice(0,this.auxWriter.getPos()),ks=this.createSampleForTrack(ss,ts,ss.lastCueEndTimestamp,os-ss.lastCueEndTimestamp,"key");await this.registerSample(ss,ks),ss.lastCueEndTimestamp=os}this.auxWriter.seek(0);for(let Cs=0;Cs<ss.cueQueue.length;Cs++){const ts=ss.cueQueue[Cs];if(ts.timestamp>=Es)break;Zt.lastIndex=0;const ks=Zt.test(ts.text),Ps=ts.timestamp+ts.duration;let Os=ss.cueToSourceId.get(ts);if(void 0===Os&&Es<Ps&&(Os=ss.nextSourceId++,ss.cueToSourceId.set(ts,Os)),ts.notes){const ss=Mo(ts.notes);this.auxBoxWriter.writeBox(ss)}const zs=To(ts.text,ks?os:null,ts.identifier??null,ts.settings??null,Os??null);this.auxBoxWriter.writeBox(zs),Ps===Es&&ss.cueQueue.splice(Cs--,1)}const Ps=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Os=this.createSampleForTrack(ss,Ps,os,Es-os,"key");await this.registerSample(ss,Os),ss.lastCueEndTimestamp=Es}}createSampleForTrack(ss,Cs,ts,ks,os){return{timestamp:ts,decodeTimestamp:ts,duration:ks,data:Cs,size:Cs.byteLength,type:os,timescaleUnitsToNextSample:Io(ks,ss.timescale)}}processTimestamps(ss,Cs){if(0===ss.timestampProcessingQueue.length)return;if("audio"===ss.type&&ss.info.requiresPcmTransformation){bs(!this.isFragmented),ss.startTimestampOffset??=ss.timestampProcessingQueue[0].timestamp;let Cs=0;for(let ts=0;ts<ss.timestampProcessingQueue.length;ts++){const ks=ss.timestampProcessingQueue[ts];Cs+=Io(ks.duration,ss.timescale)}if(0===ss.timeToSampleTable.length)ss.timeToSampleTable.push({sampleCount:Cs,sampleDelta:1});else{Us(ss.timeToSampleTable).sampleCount+=Cs}return void(ss.timestampProcessingQueue.length=0)}const ts=ss.timestampProcessingQueue.map((ss=>ss.timestamp)).sort(((ss,Cs)=>ss-Cs));this.isFragmented?ss.startTimestampOffset??=Math.min(ts[0],0):ss.startTimestampOffset??=ts[0];for(let ks=0;ks<ss.timestampProcessingQueue.length;ks++){const Cs=ss.timestampProcessingQueue[ks];Cs.decodeTimestamp=ts[ks];const os=Io(Cs.timestamp-Cs.decodeTimestamp,ss.timescale),Es=Io(Cs.duration,ss.timescale);if(null!==ss.lastTimescaleUnits){bs(ss.lastSample);const ts=Io(Cs.decodeTimestamp,ss.timescale,!1),ks=Math.round(ts-ss.lastTimescaleUnits);if(bs(ks>=0),ss.lastTimescaleUnits+=ks,ss.lastSample.timescaleUnitsToNextSample=ks,!this.isFragmented){let Cs=Us(ss.timeToSampleTable);if(bs(Cs),1===Cs.sampleCount){Cs.sampleDelta=ks;const ts=ss.timeToSampleTable[ss.timeToSampleTable.length-2];ts&&ts.sampleDelta===ks&&(ts.sampleCount++,ss.timeToSampleTable.pop(),Cs=ts)}else Cs.sampleDelta!==ks&&(Cs.sampleCount--,ss.timeToSampleTable.push(Cs={sampleCount:1,sampleDelta:ks}));Cs.sampleDelta===Es?Cs.sampleCount++:ss.timeToSampleTable.push({sampleCount:1,sampleDelta:Es});const ts=Us(ss.compositionTimeOffsetTable);bs(ts),ts.sampleCompositionTimeOffset===os?ts.sampleCount++:ss.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:os})}}else ss.lastTimescaleUnits=Io(Cs.decodeTimestamp,ss.timescale,!1),this.isFragmented||(ss.timeToSampleTable.push({sampleCount:1,sampleDelta:Es}),ss.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:os}));ss.lastSample=Cs}if(ss.timestampProcessingQueue.length=0,bs(ss.lastSample),bs(null!==ss.lastTimescaleUnits),void 0!==Cs&&0===ss.lastSample.timescaleUnitsToNextSample){bs("key"===Cs.type);const ts=Io(Cs.timestamp,ss.timescale,!1),ks=Math.round(ts-ss.lastTimescaleUnits);ss.lastSample.timescaleUnitsToNextSample=ks}}async registerSample(ss,Cs){"key"===Cs.type&&this.processTimestamps(ss,Cs),ss.timestampProcessingQueue.push(Cs),this.isFragmented?(ss.sampleQueue.push(Cs),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(ss,Cs):await this.addSampleToTrack(ss,Cs)}async addSampleToTrack(ss,Cs){if(!this.isFragmented&&(ss.samples.push(Cs),"reserve"===this.fastStart)){const Cs=ss.track.metadata.maximumPacketCount;if(bs(void 0!==Cs),ss.samples.length>Cs)throw new Error(`Track #${ss.track.id} has already reached the maximum packet count (${Cs}). Either add less packets or increase the maximum packet count.`)}let ts=!1;if(ss.currentChunk){ss.currentChunk.startTimestamp=Math.min(ss.currentChunk.startTimestamp,Cs.timestamp);const ks=Cs.timestamp-ss.currentChunk.startTimestamp;if(this.isFragmented){const os=this.trackDatas.every((ts=>{if(ss===ts)return"key"===Cs.type;const ks=ts.sampleQueue[0];return ks?"key"===ks.type:ts.closed}));ks>=this.minimumFragmentDuration&&os&&Cs.timestamp>this.maxWrittenTimestamp&&(ts=!0,await this.finalizeFragment())}else ts=ks>=.5}else ts=!0;ts&&(ss.currentChunk&&await this.finalizeCurrentChunk(ss),ss.currentChunk={startTimestamp:Cs.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),bs(ss.currentChunk),ss.currentChunk.samples.push(Cs),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,Cs.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,Cs.timestamp+Cs.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,Cs.timestamp))}async finalizeCurrentChunk(ss){if(bs(!this.isFragmented),bs(this.writer),!ss.currentChunk)return;ss.finalizedChunks.push(ss.currentChunk),this.finalizedChunks.push(ss.currentChunk);let Cs=ss.currentChunk.samples.length;if("audio"===ss.type&&ss.info.requiresPcmTransformation&&(Cs=ss.currentChunk.samples.reduce(((Cs,ts)=>Cs+Io(ts.duration,ss.timescale)),0)),0!==ss.compactlyCodedChunkTable.length&&Us(ss.compactlyCodedChunkTable).samplesPerChunk===Cs||ss.compactlyCodedChunkTable.push({firstChunk:ss.finalizedChunks.length,samplesPerChunk:Cs}),"in-memory"!==this.fastStart){ss.currentChunk.offset=this.writer.getPos();for(const Cs of ss.currentChunk.samples)bs(Cs.data),this.writer.write(Cs.data),Cs.data=null;await this.writer.flush()}else ss.currentChunk.offset=0}async interleaveSamples(){let ss=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(bs(this.isFragmented),ss||this.allTracksAreKnown())ss:for(;;){let Cs=null,ts=1/0;for(const os of this.trackDatas){if(!ss&&0===os.sampleQueue.length&&!os.closed)break ss;os.sampleQueue.length>0&&os.sampleQueue[0].timestamp<ts&&(Cs=os,ts=os.sampleQueue[0].timestamp)}if(!Cs)break;const ks=Cs.sampleQueue.shift();await this.addSampleToTrack(Cs,ks)}}async finalizeFragment(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(bs(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const ss=this.initBoxWriter??this.boxWriter;bs(ss),this.formatOptions.onMoov&&ss.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const Cs=Hk(this);if(ss.writeBox(Cs),this.formatOptions.onMoov){const{data:Cs,start:ts}=ss.writer.stopTrackingWrites();this.formatOptions.onMoov(Cs,ts)}if(this.isCmaf){bs(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new Jt(this.writer);const ss=this.boxWriter.measureBox(Dk()),Cs=this.boxWriter.measureBox(qk(this,0));this.segmentHeaderSize=ss+Cs,this.writer.seek(this.segmentHeaderSize)}}bs(this.writer),bs(this.boxWriter);const Cs=this.trackDatas.filter((ss=>ss.currentChunk));if(0===Cs.length)return void(ss&&await this.writer.flush());const ts=this.nextFragmentNumber++,ks=Po(ts,Cs),os=this.writer.getPos(),Es=os+this.boxWriter.measureBox(ks);let Ps=Es+8,Os=1/0;for(let Ds=0;Ds<Cs.length;Ds++){const ss=Cs[Ds];bs(ss.currentChunk),bs(null!==ss.startTimestampOffset),ss.currentChunk.offset=Ps,ss.currentChunk.moofOffset=os,ss.currentChunk.trafIndex=Ds,ss.currentChunk.startTimestamp-=ss.startTimestampOffset;for(const Cs of ss.currentChunk.samples)Ps+=Cs.size,Cs.timestamp-=ss.startTimestampOffset,Cs.decodeTimestamp-=ss.startTimestampOffset;Os=Math.min(Os,ss.currentChunk.startTimestamp)}const zs=Ps-Es,hs=zs>=2**32;if(hs)for(const Ds of Cs)Ds.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const ps=Po(ts,Cs);if(this.boxWriter.writeBox(ps),this.formatOptions.onMoof){const{data:ss,start:Cs}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(ss,Cs,Os)}bs(this.writer.getPos()===Es),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const xs=fk(hs);xs.size=zs,this.boxWriter.writeBox(xs),this.writer.seek(Es+(hs?16:8));for(const Ds of Cs)for(const ss of Ds.currentChunk.samples)this.writer.write(ss.data),ss.data=null;if(this.formatOptions.onMdat){const{data:ss,start:Cs}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ss,Cs)}for(const Ds of Cs)Ds.finalizedChunks.push(Ds.currentChunk),this.finalizedChunks.push(Ds.currentChunk),Ds.currentChunk=null;ss&&await this.writer.flush()}async registerSampleFastStartReserve(ss,Cs){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(ss,Cs)):ss.sampleQueue.push(Cs)}async createFastStartReserveMdat(){bs(this.writer),bs(this.boxWriter),this.ensureOneEnabledTrack();const ss=Hk(this),Cs=this.boxWriter.measureBox(ss)+this.computeSampleTableSizeUpperBound()+4096;bs(null!==this.ftypSize),this.writer.seek(this.ftypSize+Cs),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=fk(!0),this.boxWriter.writeBox(this.mdat);for(const ts of this.trackDatas){for(const ss of ts.sampleQueue)await this.addSampleToTrack(ts,ss);ts.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){bs("reserve"===this.fastStart);let ss=0;for(const Cs of this.trackDatas){const ts=Cs.track.metadata.maximumPacketCount;bs(void 0!==ts),ss+=8*Math.ceil(2/3*ts),ss+=4*ts,ss+=8*Math.ceil(2/3*ts),ss+=12*Math.ceil(2/3*ts),ss+=4*ts,ss+=8*ts}return ss}async onTrackClose(ss){const Cs=await this.mutex.acquire(),ts=this.trackDatas.find((Cs=>Cs.track===ss));ts&&(ts.closed=!0,"subtitle"===ts.type&&"webvtt"===ss.source._codec&&await this.processWebVTTCues(ts,1/0),this.processTimestamps(ts)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),Cs()}ensureOneEnabledTrack(){for(const ss of["video","audio","subtitle"]){const Cs=this.trackDatas.filter((Cs=>Cs.type===ss));if(0===Cs.length)continue;if(!Cs.some((ss=>!1!==ss.track.metadata.disposition?.default))){const ss=Cs[0];ss.track.metadata.disposition={...ss.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){bs(this.isFragmented);const ss=await this.mutex.acquire();try{for(const ss of this.trackDatas)"subtitle"===ss.type&&"webvtt"===ss.track.source._codec&&await this.processWebVTTCues(ss,1/0),this.processTimestamps(ss);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{ss()}}async finalize(){const ss=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const ts of this.trackDatas)ts.closed=!0,"subtitle"===ts.type&&"webvtt"===ts.track.source._codec&&await this.processWebVTTCues(ts,1/0),this.processTimestamps(ts);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const ts of this.trackDatas){await this.finalizeCurrentChunk(ts);const ss=Yo(ts);if(ss>0){let Cs=0;for(const ss of ts.samples)Cs+=ss.size;ts.avgBitrate=Math.round(8*Cs/ss)}else ts.avgBitrate=0;let Cs=0,ks=0,os=0;for(let Es=0;Es<ts.samples.length;Es++){const ss=ts.samples[Es];for(ks+=ss.size;ss.decodeTimestamp-ts.samples[Cs].decodeTimestamp>=1;)ks-=ts.samples[Cs].size,Cs++;os=Math.max(os,ks)}if(ts.maxBitrate=8*os,null!==ts.startTimestampOffset)for(let Es=0;Es<ts.samples.length;Es++){const ss=ts.samples[Es];ss.timestamp-=ts.startTimestampOffset,ss.decodeTimestamp-=ts.startTimestampOffset}}if(bs(this.writer),bs(this.boxWriter),"in-memory"===this.fastStart){let ss;this.mdat=fk(!1);for(let ts=0;ts<2;ts++){const Cs=Hk(this),ts=this.boxWriter.measureBox(Cs);ss=this.boxWriter.measureBox(this.mdat);let ks=this.writer.getPos()+ts+ss;for(const os of this.finalizedChunks){os.offset=ks;for(const{data:Cs}of os.samples)bs(Cs),ks+=Cs.byteLength,ss+=Cs.byteLength}if(ks<2**32)break;ss>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const Cs=Hk(this);if(this.boxWriter.writeBox(Cs),this.formatOptions.onMoov){const{data:ss,start:Cs}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ss,Cs)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=ss,this.boxWriter.writeBox(this.mdat);for(const ts of this.finalizedChunks)for(const ss of ts.samples)bs(ss.data),this.writer.write(ss.data),ss.data=null;if(this.formatOptions.onMdat){const{data:ss,start:Cs}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ss,Cs)}}else if(this.isFragmented)if(this.isCmaf){const ss=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(Dk()),this.boxWriter.writeBox(qk(this,ss))}else{const ss=this.writer.getPos(),ts=(Cs=this.trackDatas,pk("mfra",void 0,[...Cs.map(qo),fo()]));this.boxWriter.writeBox(ts);const ks=this.writer.getPos()-ss;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(ks)}else{bs(this.mdat);const ss=this.boxWriter.offsets.get(this.mdat);bs(void 0!==ss);const Cs=this.writer.getPos()-ss;if(this.mdat.size=Cs,this.mdat.largeSize=Cs>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:ss,start:Cs}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ss,Cs)}const ts=Hk(this);if("reserve"===this.fastStart){bs(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(ts);const ss=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:ss})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(ts);if(this.formatOptions.onMoov){const{data:ss,start:Cs}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ss,Cs)}}var Cs;ss()}}var No;!function(ss){ss[ss.EBML=440786851]="EBML",ss[ss.EBMLVersion=17030]="EBMLVersion",ss[ss.EBMLReadVersion=17143]="EBMLReadVersion",ss[ss.EBMLMaxIDLength=17138]="EBMLMaxIDLength",ss[ss.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",ss[ss.DocType=17026]="DocType",ss[ss.DocTypeVersion=17031]="DocTypeVersion",ss[ss.DocTypeReadVersion=17029]="DocTypeReadVersion",ss[ss.Void=236]="Void",ss[ss.Segment=408125543]="Segment",ss[ss.SeekHead=290298740]="SeekHead",ss[ss.Seek=19899]="Seek",ss[ss.SeekID=21419]="SeekID",ss[ss.SeekPosition=21420]="SeekPosition",ss[ss.Duration=17545]="Duration",ss[ss.Info=357149030]="Info",ss[ss.TimestampScale=2807729]="TimestampScale",ss[ss.MuxingApp=19840]="MuxingApp",ss[ss.WritingApp=22337]="WritingApp",ss[ss.Tracks=374648427]="Tracks",ss[ss.TrackEntry=174]="TrackEntry",ss[ss.TrackNumber=215]="TrackNumber",ss[ss.TrackUID=29637]="TrackUID",ss[ss.TrackType=131]="TrackType",ss[ss.FlagEnabled=185]="FlagEnabled",ss[ss.FlagDefault=136]="FlagDefault",ss[ss.FlagForced=21930]="FlagForced",ss[ss.FlagOriginal=21934]="FlagOriginal",ss[ss.FlagHearingImpaired=21931]="FlagHearingImpaired",ss[ss.FlagVisualImpaired=21932]="FlagVisualImpaired",ss[ss.FlagCommentary=21935]="FlagCommentary",ss[ss.FlagLacing=156]="FlagLacing",ss[ss.Name=21358]="Name",ss[ss.Language=2274716]="Language",ss[ss.LanguageBCP47=2274717]="LanguageBCP47",ss[ss.CodecID=134]="CodecID",ss[ss.CodecPrivate=25506]="CodecPrivate",ss[ss.CodecDelay=22186]="CodecDelay",ss[ss.SeekPreRoll=22203]="SeekPreRoll",ss[ss.DefaultDuration=2352003]="DefaultDuration",ss[ss.Video=224]="Video",ss[ss.PixelWidth=176]="PixelWidth",ss[ss.PixelHeight=186]="PixelHeight",ss[ss.DisplayWidth=21680]="DisplayWidth",ss[ss.DisplayHeight=21690]="DisplayHeight",ss[ss.DisplayUnit=21682]="DisplayUnit",ss[ss.AlphaMode=21440]="AlphaMode",ss[ss.Audio=225]="Audio",ss[ss.SamplingFrequency=181]="SamplingFrequency",ss[ss.Channels=159]="Channels",ss[ss.BitDepth=25188]="BitDepth",ss[ss.SimpleBlock=163]="SimpleBlock",ss[ss.BlockGroup=160]="BlockGroup",ss[ss.Block=161]="Block",ss[ss.BlockAdditions=30113]="BlockAdditions",ss[ss.BlockMore=166]="BlockMore",ss[ss.BlockAdditional=165]="BlockAdditional",ss[ss.BlockAddID=238]="BlockAddID",ss[ss.BlockDuration=155]="BlockDuration",ss[ss.ReferenceBlock=251]="ReferenceBlock",ss[ss.Cluster=524531317]="Cluster",ss[ss.Timestamp=231]="Timestamp",ss[ss.Cues=475249515]="Cues",ss[ss.CuePoint=187]="CuePoint",ss[ss.CueTime=179]="CueTime",ss[ss.CueTrackPositions=183]="CueTrackPositions",ss[ss.CueTrack=247]="CueTrack",ss[ss.CueClusterPosition=241]="CueClusterPosition",ss[ss.Colour=21936]="Colour",ss[ss.MatrixCoefficients=21937]="MatrixCoefficients",ss[ss.TransferCharacteristics=21946]="TransferCharacteristics",ss[ss.Primaries=21947]="Primaries",ss[ss.Range=21945]="Range",ss[ss.Projection=30320]="Projection",ss[ss.ProjectionType=30321]="ProjectionType",ss[ss.ProjectionPoseYaw=30323]="ProjectionPoseYaw",ss[ss.ProjectionPosePitch=30324]="ProjectionPosePitch",ss[ss.ProjectionPoseRoll=30325]="ProjectionPoseRoll",ss[ss.Attachments=423732329]="Attachments",ss[ss.AttachedFile=24999]="AttachedFile",ss[ss.FileDescription=18046]="FileDescription",ss[ss.FileName=18030]="FileName",ss[ss.FileMediaType=18016]="FileMediaType",ss[ss.FileData=18012]="FileData",ss[ss.FileUID=18094]="FileUID",ss[ss.Chapters=272869232]="Chapters",ss[ss.Tags=307544935]="Tags",ss[ss.Tag=29555]="Tag",ss[ss.Targets=25536]="Targets",ss[ss.TargetTypeValue=26826]="TargetTypeValue",ss[ss.TargetType=25546]="TargetType",ss[ss.TagTrackUID=25541]="TagTrackUID",ss[ss.TagEditionUID=25545]="TagEditionUID",ss[ss.TagChapterUID=25540]="TagChapterUID",ss[ss.TagAttachmentUID=25542]="TagAttachmentUID",ss[ss.SimpleTag=26568]="SimpleTag",ss[ss.TagName=17827]="TagName",ss[ss.TagLanguage=17530]="TagLanguage",ss[ss.TagString=17543]="TagString",ss[ss.TagBinary=17541]="TagBinary",ss[ss.ContentEncodings=28032]="ContentEncodings",ss[ss.ContentEncoding=25152]="ContentEncoding",ss[ss.ContentEncodingOrder=20529]="ContentEncodingOrder",ss[ss.ContentEncodingScope=20530]="ContentEncodingScope",ss[ss.ContentCompression=20532]="ContentCompression",ss[ss.ContentCompAlgo=16980]="ContentCompAlgo",ss[ss.ContentCompSettings=16981]="ContentCompSettings",ss[ss.ContentEncryption=20533]="ContentEncryption"}(No||(No={}));No.EBML,No.Segment,No.SeekHead,No.Info,No.Cluster,No.Tracks,No.Cues,No.Attachments,No.Chapters,No.Tags;const mo=new Uint32Array(256);for(let UE=0;UE<256;UE++){let ss=UE<<24;for(let Cs=0;Cs<8;Cs++)ss=2147483648&ss?ss<<1^79764919:ss<<1;mo[UE]=ss>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const jo=new Uint32Array(256);for(let UE=0;UE<256;UE++){let ss=UE<<24;for(let Cs=0;Cs<8;Cs++)ss=2147483648&ss?ss<<1^79764919:ss<<1;jo[UE]=ss>>>0&4294967295}const sE=ss=>{let Cs=4294967295;for(let ts=0;ts<ss.length;ts++){const ks=ss[ts];Cs=(Cs<<8^jo[Cs>>>24^ks])>>>0}return Cs},CE=new Uint8Array(16);{const ss=Zs(CE);CE[0]=0,ss.setUint16(1,45069,!1),ss.setUint16(3,1,!1),CE[5]=193,CE[6]=0,CE[7]=0,ss.setUint16(8,1,!1),ss.setUint16(10,61440,!1),ss.setUint32(12,sE(CE.subarray(0,12)),!1)}const tE=new Uint8Array(0);class kE{constructor(ss,Cs,ts,ks){let os=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,Es=arguments.length>5?arguments[5]:void 0,Ps=arguments.length>6?arguments[6]:void 0;if(this.data=ss,this.type=Cs,this.timestamp=ts,this.duration=ks,this.sequenceNumber=os,ss===tE&&void 0===Es)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===Es&&(Es=ss.byteLength),!(ss instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==Cs&&"delta"!==Cs)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(ts))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(ks)||ks<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(os))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(Es)||Es<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==Ps&&("object"!==typeof Ps||!Ps))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==Ps?.alpha&&!(Ps.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==Ps?.alphaByteLength&&(!Number.isInteger(Ps.alphaByteLength)||Ps.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=Es,this.sideData=Ps??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===tE}get microsecondTimestamp(){return Math.trunc(OC*this.timestamp)}get microsecondDuration(){return Math.trunc(OC*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:ss,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(ss,Cs){if(!(ss instanceof EncodedVideoChunk||ss instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const ts=new Uint8Array(ss.byteLength);return ss.copyTo(ts),new kE(ts,ss.type,ss.timestamp/1e6,(ss.duration??0)/1e6,void 0,void 0,Cs)}clone(ss){if(void 0!==ss&&("object"!==typeof ss||null===ss))throw new TypeError("options, when provided, must be an object.");if(void 0!==ss?.data&&!(ss.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==ss?.type&&"key"!==ss.type&&"delta"!==ss.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==ss?.timestamp&&!Number.isFinite(ss.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==ss?.duration&&!Number.isFinite(ss.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==ss?.sequenceNumber&&!Number.isFinite(ss.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==ss?.sideData&&("object"!==typeof ss.sideData||null===ss.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new kE(ss?.data??this.data,ss?.type??this.type,ss?.timestamp??this.timestamp,ss?.duration??this.duration,ss?.sequenceNumber??this.sequenceNumber,this.byteLength,ss?.sideData??this.sideData)}}var oE;!function(ss){ss[ss.PCM=1]="PCM",ss[ss.IEEE_FLOAT=3]="IEEE_FLOAT",ss[ss.ALAW=6]="ALAW",ss[ss.MULAW=7]="MULAW",ss[ss.EXTENSIBLE=65534]="EXTENSIBLE"}(oE||(oE={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let EE=-1/0,PE=-1/0,OE=null;"undefined"!==typeof FinalizationRegistry&&(OE=new FinalizationRegistry((ss=>{const Cs=performance.now();"video"===ss.type?(Cs-EE>=1e3&&(VC._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),EE=Cs),"undefined"!==typeof VideoFrame&&ss.data instanceof VideoFrame&&ss.data.close()):(Cs-PE>=1e3&&(VC._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),PE=Cs),"undefined"!==typeof AudioData&&ss.data instanceof AudioData&&ss.data.close())})));const zE=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(zE);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class hE{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(ss){}close(){if(this._closingPromise)return;const ss=this._connectedTrack;if(!ss)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===ss.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==ss.output.state&&"finalized"!==ss.output.state&&ss.output._muxer.onTrackClose(ss)})()}async _flushOrWaitForOngoingClose(ss){return this._closingPromise??=(async()=>{await this._flushAndClose(ss),this._closed=!0})()}}class pE extends hE{constructor(ss){if(super(),!qt.includes(ss))throw new TypeError(`Invalid video codec \'${ss}\'. Must be one of: ${qt.join(", ")}.`);this._codec=ss}}const xE=(ss,Cs)=>{if(ss.metadata.hasOnlyKeyPackets&&"key"!==Cs.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class DE extends pE{constructor(ss){super(ss)}add(ss,Cs){if(!(ss instanceof kE))throw new TypeError("packet must be an EncodedPacket.");if(ss.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==Cs&&(!Cs||"object"!==typeof Cs))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),xE(this._connectedTrack,ss),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,ss,Cs)}}class qE extends hE{constructor(ss){if(super(),!Tt.includes(ss))throw new TypeError(`Invalid audio codec \'${ss}\'. Must be one of: ${Tt.join(", ")}.`);this._codec=ss}}class fE extends hE{constructor(ss){if(super(),!Mt.includes(ss))throw new TypeError(`Invalid subtitle codec \'${ss}\'. Must be one of: ${Mt.join(", ")}.`);this._codec=ss}}class HE{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((ss=>qt.includes(ss)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((ss=>Tt.includes(ss)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((ss=>Mt.includes(ss)))}_codecUnsupportedHint(ss){return""}_isFragmentedIsobmff(){return!1}}class TE extends HE{constructor(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!ss||"object"!==typeof ss)throw new TypeError("options must be an object.");if(void 0!==ss.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(ss.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==ss.minimumFragmentDuration&&(!xC(ss.minimumFragmentDuration)||ss.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==ss.onFtyp&&"function"!==typeof ss.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==ss.onMoov&&"function"!==typeof ss.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==ss.onMdat&&"function"!==typeof ss.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==ss.onMoof&&"function"!==typeof ss.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==ss.metadataFormat&&!["mdir","mdta","udta","auto"].includes(ss.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=ss}getSupportedTrackCounts(){const ss=2**32-1;return{video:{min:0,max:ss},audio:{min:0,max:ss},subtitle:{min:0,max:ss},total:{min:0,max:ss}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(ss){return new eo(ss,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class ME extends TE{constructor(ss){super(ss)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...qt,...Ht,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Mt]}_codecUnsupportedHint(ss){return(new XE).getSupportedCodecs().includes(ss)?" Switching to MOV will grant support for this codec.":""}}class wE extends TE{constructor(ss){super(ss)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...qt,...Ht,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Mt]}}class XE extends TE{constructor(ss){super(ss)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...qt,...Tt]}_codecUnsupportedHint(ss){return(new ME).getSupportedCodecs().includes(ss)?" Switching to MP4 will grant support for this codec.":""}}const AE=["video","audio","subtitle"];class SE{constructor(ss,Cs,ts,ks,os){this.id=ss,this.output=Cs,this.type=ts,this.source=ks,this.metadata=os}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(ss){if(!(ss instanceof SE))throw new TypeError("other must be an OutputTrack.");if(this===ss)return!1;const Cs=qC(this.metadata.group),ts=qC(ss.metadata.group);for(const ks of Cs){if(this.type!==ss.type&&ts.some((ss=>ks===ss)))return!0;if(ts.some((ss=>ks._pairedGroups.has(ss))))return!0}return!1}}class uE extends SE{constructor(ss,Cs,ts,ks){super(ss,Cs,"video",ts,ks)}}class nE extends SE{constructor(ss,Cs,ts,ks){super(ss,Cs,"audio",ts,ks)}}class vE extends SE{constructor(ss,Cs,ts,ks){super(ss,Cs,"subtitle",ts,ks)}}class lE{constructor(){this._pairedGroups=new Set}pairWith(ss){if(!(ss instanceof lE))throw new TypeError("other must be an OutputTrackGroup.");if(this===ss)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(ss),ss._pairedGroups.add(this)}}const VE=ss=>{if(!ss||"object"!==typeof ss)throw new TypeError("metadata must be an object.");if(void 0!==ss.languageCode&&(Cs=ss.languageCode,!PC.test(Cs)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var Cs;if(void 0!==ss.name&&"string"!==typeof ss.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==ss.disposition&&(ss=>{if(!ss||"object"!==typeof ss)throw new TypeError("disposition must be an object.");if(void 0!==ss.default&&"boolean"!==typeof ss.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==ss.primary&&"boolean"!==typeof ss.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==ss.forced&&"boolean"!==typeof ss.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==ss.original&&"boolean"!==typeof ss.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==ss.commentary&&"boolean"!==typeof ss.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==ss.hearingImpaired&&"boolean"!==typeof ss.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==ss.visuallyImpaired&&"boolean"!==typeof ss.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(ss.disposition),void 0!==ss.maximumPacketCount&&(!Number.isInteger(ss.maximumPacketCount)||ss.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==ss.bitrate&&(!Number.isFinite(ss.bitrate)||ss.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==ss.averageBitrate&&(!Number.isFinite(ss.averageBitrate)||ss.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==ss.group&&!(ss.group instanceof lE)&&(!Array.isArray(ss.group)||ss.group.some((ss=>!(ss instanceof lE)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class GE extends fC{get target(){const ss="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(ss);const Cs=this._getRootTarget();if(hC(Cs))throw new TypeError(ss);return Cs}constructor(ss){if(super(),this.state="pending",this.defaultTrackGroup=new lE,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new sC,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!ss||"object"!==typeof ss)throw new TypeError("options must be an object.");if(!(ss.format instanceof HE))throw new TypeError("options.format must be an OutputFormat.");if(!(ss.target instanceof Lo||ss.target instanceof ro))throw new TypeError("options.target must be a Target or a PathedTarget.");if(ss.target instanceof Lo&&this._rememberTarget(ss.target),void 0!==ss.initTarget&&!(ss.initTarget instanceof Lo)&&"function"!==typeof ss.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==ss.onFinalize&&"function"!==typeof ss.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=ss.format,this.oD=ss.target,this._onFinalize=ss.onFinalize??null,this._initTarget=ss.initTarget??null,this._initTarget instanceof Lo&&this._rememberTarget(this._initTarget),this._muxer=ss.format._createMuxer(this)}_getTargetValidated(ss){bs(this.oD instanceof ro);const Cs=this.oD.getTarget(ss),ts=ss=>{if(!(ss instanceof Lo))throw new TypeError("getTarget must return a Target.");return ss};return hC(Cs)?Cs.then(ts):ts(Cs)}async _getTarget(ss){bs(this.oD instanceof ro);const Cs=await this._getTargetValidated(ss);return this._emit("target",{target:Cs,request:ss,isRoot:ss.isRoot}),"canceled"===this.state?await Cs._close():this._rememberTarget(Cs),Cs}_rememberTarget(ss){this._unfinalizedTargets.add(ss),ss.on("finalized",(()=>this._unfinalizedTargets.delete(ss)),{once:!0})}async _getInitTarget(){if(bs(null!==this._initTarget),this._initTarget instanceof Lo)return this._initTarget;const ss=await this._initTarget();return"canceled"===this.state?await ss._close():this._rememberTarget(ss),ss}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.oD instanceof Lo)return this._emit("target",{target:this.oD,request:null,isRoot:!0}),this._rootTarget=this.oD,this.oD;const ss={path:this.oD.rootPath,isRoot:!0,mimeType:this.format.mimeType},Cs=this._getTargetValidated(ss),ts=Cs=>("canceled"===this.state?Cs._close():this._rememberTarget(Cs),this._emit("target",{target:Cs,request:ss,isRoot:!0}),this._rootTarget=Cs,Cs);return hC(Cs)?this._rootTargetPromise=Cs.then(ts):ts(Cs)}_getRootWriter(ss){return this._rootWriterPromise??=(async()=>{const Cs=await this._getRootTarget(),ts=new Ro(Cs,"boolean"===typeof ss?ss:ss(Cs));return ts.start(),ts})()}addVideoTrack(ss){let Cs=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ss instanceof pE))throw new TypeError("source must be a VideoSource.");if(VE(Cs),void 0!==Cs.rotation&&![0,90,180,270].includes(Cs.rotation))throw new TypeError(`Invalid video rotation: ${Cs.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==Cs.flip&&"boolean"!==typeof Cs.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==Cs.transformationMatrix&&(!Array.isArray(Cs.transformationMatrix)||9!==Cs.transformationMatrix.length||!Cs.transformationMatrix.every((ss=>Number.isFinite(ss)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==Cs.frameRate&&(!Number.isFinite(Cs.frameRate)||Cs.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${Cs.frameRate}. Must be a positive number.`);if(void 0!==Cs.hasOnlyKeyPackets&&"boolean"!==typeof Cs.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==Cs.canBeTransparent&&"boolean"!==typeof Cs.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==Cs.decoderConfig&&bt({decoderConfig:Cs.decoderConfig},ss._codec),void 0!==Cs.primingPacket){if(!(Cs.primingPacket instanceof kE))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Cs.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const ts={...Cs};return ts.group??=this.defaultTrackGroup,this._addTrack(new uE(this.tracks.length+1,this,ss,ts))}addAudioTrack(ss){let Cs=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ss instanceof qE))throw new TypeError("source must be an AudioSource.");if(VE(Cs),void 0!==Cs.decoderConfig&&Kt({decoderConfig:Cs.decoderConfig},ss._codec),void 0!==Cs.primingPacket){if(!(Cs.primingPacket instanceof kE))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Cs.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const ts={...Cs};return ts.group??=this.defaultTrackGroup,this._addTrack(new nE(this.tracks.length+1,this,ss,ts))}addSubtitleTrack(ss){let Cs=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ss instanceof fE))throw new TypeError("source must be a SubtitleSource.");VE(Cs);const ts={...Cs};return ts.group??=this.defaultTrackGroup,this._addTrack(new vE(this.tracks.length+1,this,ss,ts))}setMetadataTags(ss){if((ss=>{if(!ss||"object"!==typeof ss)throw new TypeError("tags must be an object.");if(void 0!==ss.title&&"string"!==typeof ss.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==ss.description&&"string"!==typeof ss.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==ss.artist&&"string"!==typeof ss.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==ss.album&&"string"!==typeof ss.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==ss.albumArtist&&"string"!==typeof ss.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==ss.trackNumber&&(!Number.isInteger(ss.trackNumber)||ss.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==ss.tracksTotal&&(!Number.isInteger(ss.tracksTotal)||ss.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==ss.discNumber&&(!Number.isInteger(ss.discNumber)||ss.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==ss.discsTotal&&(!Number.isInteger(ss.discsTotal)||ss.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==ss.genre&&"string"!==typeof ss.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==ss.date&&(!(ss.date instanceof Date)||Number.isNaN(ss.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==ss.beatsPerMinute&&(!Number.isInteger(ss.beatsPerMinute)||ss.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==ss.lyrics&&"string"!==typeof ss.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==ss.images){if(!Array.isArray(ss.images))throw new TypeError("tags.images, when provided, must be an array.");for(const Cs of ss.images){if(!Cs||"object"!==typeof Cs)throw new TypeError("Each image in tags.images must be an object.");if(!(Cs.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof Cs.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(Cs.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==ss.comment&&"string"!==typeof ss.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==ss.raw){if(!ss.raw||"object"!==typeof ss.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const Cs of Object.values(ss.raw))if(null!==Cs&&"string"!==typeof Cs&&(!Array.isArray(Cs)||!Cs.every((ss=>"string"===typeof ss)))&&!(Cs instanceof Uint8Array)&&!(Cs instanceof TC)&&!(Cs instanceof MC)&&!HC(Cs))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(ss),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=ss}_addTrack(ss){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(ss.source._connectedTrack)throw new Error("Source is already used for a track.");const Cs=this.format.getSupportedTrackCounts(),ts=this.tracks.reduce(((Cs,ts)=>Cs+(ts.type===ss.type?1:0)),0),ks=Cs[ss.type].max;if(ts===ks)throw new Error(0===ks?`${this.format._name} does not support ${ss.type} tracks.`:`${this.format._name} does not support more than ${ks} ${ss.type} track`+(1===ks?"":"s")+".");const os=Cs.total.max;if(this.tracks.length===os)throw new Error(`${this.format._name} does not support more than ${os} tracks`+(1===os?"":"s")+" in total.");if(ss.isVideoTrack()){const Cs=this.format.getSupportedVideoCodecs();if(0===Cs.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(ss.source._codec));if(!Cs.includes(ss.source._codec))throw new Error(`Codec \'${ss.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${Cs.map((ss=>`\'${ss}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ss.source._codec))}else if(ss.isAudioTrack()){const Cs=this.format.getSupportedAudioCodecs();if(0===Cs.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(ss.source._codec));if(!Cs.includes(ss.source._codec))throw new Error(`Codec \'${ss.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Cs.map((ss=>`\'${ss}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ss.source._codec))}else if(ss.isSubtitleTrack()){const Cs=this.format.getSupportedSubtitleCodecs();if(0===Cs.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(ss.source._codec));if(!Cs.includes(ss.source._codec))throw new Error(`Codec \'${ss.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Cs.map((ss=>`\'${ss}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ss.source._codec))}return this.tracks.push(ss),ss.source._connectedTrack=ss,ss}hasEnoughTracks(){const ss=this.format.getSupportedTrackCounts();for(const ts of AE){if(this.tracks.reduce(((ss,Cs)=>ss+(Cs.type===ts?1:0)),0)<ss[ts].min)return!1}const Cs=ss.total.min;return!(this.tracks.length<Cs)}async start(){const ss=this.format.getSupportedTrackCounts();for(const ts of AE){const Cs=this.tracks.reduce(((ss,Cs)=>ss+(Cs.type===ts?1:0)),0),ks=ss[ts].min;if(Cs<ks)throw new Error(ks===ss[ts].max?`${this.format._name} requires exactly ${ks} ${ts} track${1===ks?"":"s"}.`:`${this.format._name} requires at least ${ks} ${ts} track${1===ks?"":"s"}.`)}const Cs=ss.total.min;if(this.tracks.length<Cs)throw new Error(Cs===ss.total.max?`${this.format._name} requires exactly ${Cs} track`+(1===Cs?"":"s")+".":`${this.format._name} requires at least ${Cs} track`+(1===Cs?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(VC._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const ss=this._mutex.acquire();try{await this._muxer.start();const ss=this.tracks.map((ss=>ss.source._start()));await Promise.all(ss)}finally{(await ss)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const ss=await this._mutex.acquire();try{const ss=this.tracks.map((ss=>ss.source._flushOrWaitForOngoingClose(!0)));await Promise.all(ss),await Promise.all([...this._unfinalizedTargets].map((ss=>ss._close()))),this._unfinalizedTargets.clear()}finally{ss()}})():void("finalized"===this.state&&VC._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(VC._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const ss=await this._mutex.acquire();try{const ss=this.tracks.map((ss=>ss.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(ss),await this._muxer.finalize(),this._rootWriterPromise){const ss=await this._rootWriterPromise;ss.finalized||(await ss.flush(),await ss.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(Cs){throw this.state="canceled",Cs}finally{await Promise.all([...this._unfinalizedTargets].map((ss=>ss._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),ss()}})()}}class aE{constructor(ss,Cs,ts,ks,os){this.frameDurationS=ts,this.onFragment=os,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=Cs,this.lastTimestampUs=Cs;const Es=ss=>{this.boxes.push(ss)};this.output=new GE({format:new ME({fastStart:"fragmented",minimumFragmentDuration:ks,onFtyp:Es,onMoov:Es,onMoof:Es,onMdat:ss=>{Es(ss),this.fragmentDone()}}),target:new Wo}),this.source=new DE(ss),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(ss,Cs){const ts=new Uint8Array(ss.byteLength);ss.copyTo(ts),this.addData(ts,ss.type,ss.timestamp,Cs)}addData(ss,Cs,ts,ks){const os=new kE(ss,Cs,(ts-this.firstTimestampUs)/1e6,this.frameDurationS),Es=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,ts),this.pending=this.pending.then((()=>(this.addingTimestampUs=ts,this.source.add(os,Es?{decoderConfig:ks}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var ss;const Cs=FE(this.boxes);this.boxes=[],this.onFragment({bytes:Cs,endUs:null!==(ss=this.addingTimestampUs)&&void 0!==ss?ss:this.lastTimestampUs+1e6*this.frameDurationS})}}function FE(ss){const Cs=new Uint8Array(ss.reduce(((ss,Cs)=>ss+Cs.byteLength),0));let ts=0;for(const ks of ss)Cs.set(ks,ts),ts+=ks.byteLength;return Cs}class BE{constructor(ss,Cs,ts,ks){this.plan=ss,this.emit=ts,this.onSlotsLow=ks,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=Cs}get partCount(){return this.nextIndex}addFragment(ss){let{bytes:Cs,endUs:ts}=ss;this.pendingBytes>0&&this.pendingBytes+Cs.byteLength>this.plan.maxBytes&&this.emitPending();let ks=0;for(;Cs.byteLength-ks>this.plan.maxBytes-this.pendingBytes;){const ss=this.plan.maxBytes-this.pendingBytes;this.hold(Cs.subarray(ks,ks+ss)),ks+=ss,this.emitPending()}this.hold(Cs.subarray(ks)),this.completeUntilUs=ts,ts-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(ss){this.pending.push(ss),this.pendingBytes+=ss.byteLength}emitPending(){var ss;const Cs=FE(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(ss=this.completeUntilUs)&&void 0!==ss?ss:this.partStartUs,this.emit({index:this.nextIndex++,bytes:Cs,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class bE{constructor(ss,Cs,ts,ks){let os=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,Es=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=ss,this.partPlan=Cs,this.post=ts,this.onSegmentEncoded=ks,this.journal=os,this.onMuxFailed=Es,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(ss){const Cs=Bs()-ss;(Cs<this.epochOffsetMs||Cs-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=Cs)}recordingMs(ss){return ss/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(ss){const Cs=null===this.segment?0:(ss-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||Cs>=this.segmentDurationMs))&&(this.pendingCutUs=ss);const ts=this.keyFrameMissed||this.pendingCutUs===ss;return this.cutRequested=!1,this.keyFrameMissed=!1,ts}onChunk(ss,Cs,ts){if(null!==Cs&&void 0!==Cs&&Cs.decoderConfig&&(this.decoderConfig=Cs.decoderConfig),null!==this.pendingCutUs&&ss.timestamp>=this.pendingCutUs){if("key"!==ss.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(ss.timestamp,ts),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const ks=this.segment;if(null===ks.journalHeader)return ks.mp4.add(ss,this.decoderConfig),ss.byteLength;const os=new Uint8Array(ss.byteLength);return ss.copyTo(os),ks.mp4.addData(os,ss.type,ss.timestamp,this.decoderConfig),ks.chunkTimestampsUs.push(ss.timestamp),ks.unjournaled.push({recordingId:ks.journalHeader.recordingId,segmentId:ks.journalId,index:ks.chunkCount++,timestampUs:ss.timestamp,key:"key"===ss.type,data:os}),performance.now()-ks.lastJournalMs>=250&&this.journalChunks(ks),ss.byteLength}openSegment(ss,Cs){const ts=this.nextJournalId++,ks=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:ts,containerCodec:Cs.containerCodec,codec:Cs.codec,width:Cs.width,height:Cs.height,fps:Cs.fps,decoderConfig:this.decoderConfig,firstTimestampUs:ss,epochOffsetMs:this.epochOffsetMs}:null,os=[],Es=new BE(this.partPlan,ss,(Es=>{this.postPart(ts,Cs,ss,Es,null===ks?null:os)}),(()=>{var ss;(null===(ss=this.segment)||void 0===ss?void 0:ss.journalId)===ts&&this.requestCut()})),Ps=this.partPlan.keyframeIntervalMs/1e3*.9,Os=new aE(Cs.containerCodec,ss,1/Cs.fps,Ps,(ss=>{Es.addFragment(ss)}));return this.post({type:"videoSegmentOpened",journalId:ts}),{mp4:Os,parts:Es,format:Cs,journalId:ts,journalHeader:ks,unjournaled:[],chunkTimestampsUs:os,chunkCount:0,lastJournalMs:performance.now()}}postPart(ss,Cs,ts,ks,os){const{width:Es,height:Ps,codec:Os,fps:zs}=Cs,{startMs:hs}=function(ss,Cs,ts,ks){const os=ss/1e3+ts;return{startMs:os,endMs:os+Cs/1e3+1e3/ks}}(ts,0,this.epochOffsetMs,zs),{completeUntilUs:ps}=ks,xs=null===ps?hs:this.recordingMs(ps),Ds=ks.bytes.buffer,qs=null===os||null===ps?null:function(ss,Cs){let ts=0,ks=ss.length;for(;ts<ks;){const os=ts+ks>>1;ss[os]<Cs?ts=os+1:ks=os}return ts}(os,ps);this.post({type:"videoPart",journalId:ss,index:ks.index,bytes:Ds,meta:{startMs:hs,endMs:xs,width:Es,height:Ps,codec:Os},completeUntilUs:ps,completeUntilIndex:qs},[Ds])}journalChunks(ss){const Cs=ss.journalHeader;null!==this.journal&&null!==Cs&&0!==ss.unjournaled.length&&(Cs.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...Cs},ss.unjournaled),ss.unjournaled=[],ss.lastJournalMs=performance.now())}closeSegment(ss){const Cs=this.segment;this.segment=null,this.pendingCutUs=null,null!==Cs&&(ss&&this.onSegmentEncoded(),this.journalChunks(Cs),this.finishing=this.finishing.then((async()=>{let ss=null;try{await Cs.mp4.finish()}catch(ts){ss=ts}Cs.parts.finish(),this.post({type:"videoSegmentClosed",journalId:Cs.journalId,parts:Cs.parts.partCount}),null!==ss&&(console.error("Failed to finish a session replay video segment.",ss),this.onMuxFailed(ss instanceof Error?ss.message:String(ss)))})).catch((ss=>{console.error("Failed to close a session replay video segment.",ss)})))}whenFinished(){return this.finishing}}function cE(ss,Cs){return null!==ss&&Cs>=ss}class KE{constructor(ss,Cs,ts,ks,os){let Es=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=ss,this.cssSize=ts,this.post=ks,this.encoderPreference=os,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new ns,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new qs(function(ss){const Cs=xs.map((Cs=>Ds(ss,Cs)));let ts=Cs.length-1;for(;ts>0&&Cs[ts].maxFps===Cs[ts-1].maxFps&&Cs[ts].maxMacroblocks===Cs[ts-1].maxMacroblocks;)ts--;return ts}(ss)),this.limiter=new ws(ss.maxFps),this.captureFps=ss.maxFps,this.segmenter=new bE(ss.segmentDurationMs,Cs,ks,(()=>{this.encoderFailures=0}),Es,(ss=>{this.stopVideo(`Muxer failed: ${ss}`)})),this.still=new Gs(ks),this.stats=this.emptyStats()}handleFrame(ss,Cs,ts){const ks=performance.now();try{this.stats.deliveredFrames++;const os=ss.timestamp/1e3;if(this.segmenter.noteFrameArrival(os),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(os))return void this.stats.droppedForFpsCap++;if(this.still.offer(ss,this.segmenter.recordingMs(ss.timestamp)),null===ts)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(Cs),this.noteCaptureFps(ts,ks),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(cE(this.rebuildDueMs,ks)||cE(this.fpsRebuildDueMs,ks)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=cE(this.rebuildDueMs,ks)?null:this.rebuildDueMs,this.fpsRebuildDueMs=cE(this.fpsRebuildDueMs,ks)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,ss)}finally{ss.close();const Cs=performance.now()-ks;this.stats.workerBusyMs+=Cs,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,Cs),this.maybePostStats(ks)}}resize(ss){0!==ss.width&&0!==ss.height&&(this.cssSize=ss,this.scheduleRebuildIfSizeChanged())}updateHealth(ss,Cs){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const ts=this.quality.getLevelIndex(),ks=this.levelLimits().maxMacroblocks,os=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:ss,pingMs:Cs});if(this.backpressureDropsSinceHealth=0,os){const{maxFps:ss,maxMacroblocks:Cs}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:ss,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(ss),this.quality.getLevelIndex()<ts?this.rebuildDueMs=performance.now()+2e3:(null===this.active||Cs!==ks||ss<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(ss){return this.hidden=ss,ss?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(ss){this.suspended=!0;const Cs=this.operations.then(ss).catch((ss=>{console.error("Session replay encoder operation failed.",ss)})).finally((()=>{this.operations===Cs&&(this.suspended=!1)}));return this.operations=Cs,Cs}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var ss;null===(ss=this.active)||void 0===ss||ss.encoder.close(),this.active=null}async drainAndCloseSegment(){const ss=this.active;null===ss||await async function(ss,Cs){let ts;const ks=new Promise((ss=>{ts=setTimeout((()=>{ss(!1)}),Cs)}));try{return await Promise.race([ss.then((()=>!0)),ks])}finally{clearTimeout(ts)}}(ss.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(ss,"flush timed out")}encode(ss,Cs){const ts=this.segmenter.needsKeyFrame(Cs.timestamp)||Cs.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;ts&&(this.lastKeyframeUs=Cs.timestamp);const ks=this.scaleToEncoder(ss,Cs);try{ss.encoder.encode(ks,{keyFrame:ts})}catch(os){return void(os instanceof DOMException&&("InvalidStateError"===os.name||"EncodingError"===os.name)?this.failEncoder(ss,os.message):++this.refusedFrames>=30?this.failEncoder(ss,`refused 30 frames in a row: ${String(os)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",os))}finally{ks!==Cs&&ks.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(ss,Cs){let ts=Cs;if(!this.scalerFailed)try{ts=this.scaler.scale(Cs,ss.size)}catch(ks){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",ks)}return ts.displayWidth===ss.size.width&&ts.displayHeight===ss.size.height||(ss.sentMismatchedFrame=!0),ts}onEncoderOutput(ss,Cs,ts){const ks=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(ss,Cs,{containerCodec:ts.candidate.containerCodec,codec:ts.candidate.config.codec,width:ts.size.width,height:ts.size.height,fps:ts.fps}),this.stats.workerBusyMs+=performance.now()-ks}noteBackingSize(ss){null!==this.backingSize&&fs(this.backingSize,ss)||(this.backingSize=ss,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(ss,Cs){this.captureFps=ss,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=Cs+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(ss){return!fs(ss.size,this.targetSize())||ss.maxMacroblocks!==this.levelLimits().maxMacroblocks||ss.fps!==this.encodeFps()}targetSize(){var ss;return function(ss,Cs,ts){const ks=Cs.width*Cs.height<ss.width*ss.height?Cs:ss;let os=Hs(Math.max(ks.width,64)),Es=Hs(Math.max(ks.height,64));if(Ts({width:os,height:Es})>ts){const ss=os,Cs=Es;for(os=Hs(os*Math.sqrt(16*ts*16/(os*Es))),Es=Hs(os*Cs/ss);Ts({width:os,height:Es})>ts;)os-=2,Es=Hs(os*Cs/ss)}return{width:os,height:Es}}(this.cssSize,null!==(ss=this.backingSize)&&void 0!==ss?ss:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||fs(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const ss=performance.now(),Cs=this.encodeFps(),ts=this.targetSize(),{maxMacroblocks:ks}=this.levelLimits(),os=ks/this.config.maxMacroblocks,Es=function(ss){const Cs={width:ss.width,height:ss.height,bitrate:ss.bitrate,framerate:ss.maxFps},ts=[],ks=[ss.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],os=ss.preferQualityLatency?us:Ss;for(const Es of ks)for(const ss of Xs)for(const ks of As)for(const Ps of os)ts.push({config:{...Cs,codec:ss,hardwareAcceleration:Es,bitrateMode:ks,latencyMode:Ps,avc:{format:"avc"}},containerCodec:"avc"});return ts.push({config:{...Cs,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),ts}({...ts,bitrate:Math.round(Ms(this.config,ts,os)*Cs/this.config.maxFps),maxFps:Cs,...this.encoderPreference});let Ps=null,Os=0;for(let xs=this.firstViableCandidate;xs<Es.length&&null===Ps;xs++){const ss=await VideoEncoder.isConfigSupported(Es[xs].config).catch((ss=>(console.warn("VideoEncoder.isConfigSupported threw.",Es[xs].config,ss),null)));null!==ss&&void 0!==ss&&ss.supported&&(Ps=Es[xs],Os=xs,this.firstViableCandidate=xs)}if(null===Ps)return void this.markUnavailable(`No supported encoder config at ${ts.width}x${ts.height}`);const zs=new VideoEncoder({output:(ss,Cs)=>{this.onEncoderOutput(ss,Cs,hs)},error:ss=>{this.failEncoder(hs,ss.message)}}),hs={encoder:zs,candidates:Es,candidateIndex:Os,candidate:Ps,size:ts,fps:Cs,maxMacroblocks:ks,sentMismatchedFrame:!1};this.active=hs,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=cE(this.rebuildDueMs,ss)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{zs.configure(Ps.config)}catch(ps){return void this.failEncoder(hs,ps instanceof Error?ps.message:String(ps))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return Ds(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(ss,Cs){console.error("Session replay encoder failed.",ss.candidate.config,Cs),this.active===ss&&(this.active=null,"closed"!==ss.encoder.state&&ss.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(ss,Cs,ts){var ks;let os=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const Es=null===(ks=ss[Cs])||void 0===ks?void 0:ks.config.hardwareAcceleration;if(!("prefer-hardware"===Es&&ts||"no-preference"!==Es&&os))return Cs+1;for(let Ps=Cs+1;Ps<ss.length;Ps++)if(ss[Ps].config.hardwareAcceleration!==Es)return Ps;return ss.length}(ss.candidates,ss.candidateIndex,ss.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${Cs}`))}stopVideo(ss){if(this.unavailable)return;const Cs=this.active;this.active=null,null!==Cs&&"closed"!==Cs.encoder.state&&Cs.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(ss)}markUnavailable(ss){console.warn(`Session replay video stopped: ${ss}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:ss})}))}maybePostStats(ss){var Cs,ts,ks,os;const Es=ss-this.statsWindowStartMs;if(Es<5e3)return;const Ps=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:Es,qualityLevel:this.quality.getLevelIndex(),codec:null!==(Cs=null===Ps||void 0===Ps?void 0:Ps.candidate.config.codec)&&void 0!==Cs?Cs:null,hardwareAcceleration:null!==(ts=null===Ps||void 0===Ps?void 0:Ps.candidate.config.hardwareAcceleration)&&void 0!==ts?ts:null,encodeWidth:null!==(ks=null===Ps||void 0===Ps?void 0:Ps.size.width)&&void 0!==ks?ks:0,encodeHeight:null!==(os=null===Ps||void 0===Ps?void 0:Ps.size.height)&&void 0!==os?os:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=ss}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let RE=null,LE=0;function gE(ss){let Cs=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(ss,{transfer:Cs})}self.onmessage=ss=>{const Cs=ss.data;switch(Cs.type){case"init":RE=new KE(Cs.videoConfig,Cs.partPlan,Cs.cssSize,gE,Cs.encoderPreference,Cs.journalRecordingId&&hs.supported?{recordingId:Cs.journalRecordingId,journal:new hs}:null);break;case"frame":if(null===RE){console.warn("Session replay video worker got a frame before its pipeline started"),Cs.image.close();break}!function(ss,Cs,ts,ks,os){if(Cs instanceof VideoFrame)return void ss.handleFrame(Cs,ks,os);let Es;try{Es=new VideoFrame(Cs,{timestamp:ts})}catch(Ps){return 0===LE++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",Ps),void(30===LE&&ss.stopVideo(`Bitmap frames keep failing: ${Ps instanceof Error?Ps.message:String(Ps)}`))}finally{Cs.close()}LE=0,ss.handleFrame(Es,ks,os)}(RE,Cs.image,Cs.timestampUs,Cs.sq,Cs.captureFps);break;case"resize":RE.resize(Cs.cssSize);break;case"health":RE.updateHealth(Cs.gameFps,Cs.pingMs);break;case"hidden":RE.setHidden(Cs.hidden);break;case"flush":RE.flushSegment();break;case"cut":RE.cutAtNextFrame();break;case"gameJoined":RE.gameJoined()}}})();', "Worker", void 0, ts.p + "sessionReplayVideo.worker.8792cd8b.worker.js")
    }

    function DC(ss) {
      return Math.max(2, 2 * Math.floor(ss / 2))
    }

    function qC(ss) {
      return Math.ceil(ss.width / 16) * Math.ceil(ss.height / 16)
    }
    class fC {
      constructor(ss) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / ss
      }
      setMaxFps(ss) {
        const Cs = 1e3 / ss;
        this.nextDueMs += Cs - this.intervalMs, this.intervalMs = Cs
      }
      shouldKeep(ss) {
        return !(ss < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = ss - this.nextDueMs > this.intervalMs ? ss + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class HC {
      constructor(ss, Cs, ts) {
        this.budgetMsPerSecond = ss, this.minFps = Cs, this.smoothedCostMs = ts
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(ss) {
        const Cs = this.paused ? .5 : .05;
        this.smoothedCostMs += (ss - this.smoothedCostMs) * Cs
      }
      maxFps(ss) {
        return this.paused ? .1 : Math.min(ss, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class TC {
      static isSupported() {
        const ss = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== ss && "requestFrame" in ss.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(ss, Cs, ts) {
        this.onFrame = Cs, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = ss.captureStream(0);
        const ks = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in ks ? ks : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(ts), this.video.requestVideoFrameCallback(this.onVideoFrame)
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
    class MC {
      constructor(ss, Cs, ts, ks, os) {
        this.worker = ss, this.grab = ks, this.events = os, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = ts.msPerSecond, this.frameCostFloorMs = ts.frameCostFloorMs, this.budget = new HC(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = Cs, this.captureFps = this.budgetedFps(), this.frameLimiter = new fC(this.captureFps)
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
          const Cs = new TC(ss.canvas, (ss => {
            this.onStreamFrame(ss)
          }), (ss => {
            this.stream === Cs && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${ss instanceof Error?ss.message:String(ss)}`))
          }));
          this.stream = Cs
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
          Cs = this.render;
        if (null === Cs) return;
        const ts = performance.now();
        if (null !== this.pendingGrab) {
          if (ts - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(ss)) return;
        const ks = {
          startMs: ts,
          timestampUs: Math.round(1e3 * ss),
          sq: {
            width: Cs.canvas.width,
            height: Cs.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, ks) : "bitmap" === this.grab.path ? this.grabBitmap(Cs.canvas, ks) : this.grabVideoFrame(Cs.canvas, ks)
      }
      requestStreamFrame(ss, Cs) {
        this.pendingGrab = Cs;
        try {
          ss.request()
        } catch (ts) {
          return this.pendingGrab = null, void this.grabFailed(ts)
        }
        Cs.syncMs = performance.now() - Cs.startMs
      }
      grabVideoFrame(ss, Cs) {
        let ts;
        try {
          ts = new VideoFrame(ss, {
            timestamp: Cs.timestampUs
          })
        } catch (ks) {
          return void this.grabFailed(ks)
        }
        this.deliver(ts, Cs), this.recordCost(Math.max(2 * (performance.now() - Cs.startMs), this.frameCostFloorMs))
      }
      grabBitmap(ss, Cs) {
        const ts = this.grab.cssSize(),
          ks = function(ss, Cs, ts) {
            const ks = Cs.width * Cs.height < ss.width * ss.height ? Cs : ss;
            let os = DC(Math.max(ks.width, 64)),
              Es = DC(Math.max(ks.height, 64));
            if (qC({
                width: os,
                height: Es
              }) > ts) {
              const ss = os,
                Cs = Es;
              for (os = DC(os * Math.sqrt(16 * ts * 16 / (os * Es))), Es = DC(os * Cs / ss); qC({
                  width: os,
                  height: Es
                }) > ts;) os -= 2, Es = DC(os * Cs / ss)
            }
            return {
              width: os,
              height: Es
            }
          }(0 === ts.width ? Cs.sq : ts, Cs.sq, this.grab.maxMacroblocks);
        this.pendingGrab = Cs, createImageBitmap(ss, {
          resizeWidth: ks.width,
          resizeHeight: ks.height,
          resizeQuality: "low"
        }).then((ss => {
          this.pendingGrab === Cs ? (this.pendingGrab = null, this.deliverMeasured(ss, Cs)) : ss.close()
        }), (ss => {
          this.pendingGrab === Cs && (this.pendingGrab = null, this.grabFailed(ss))
        })), Cs.syncMs = performance.now() - Cs.startMs
      }
      onStreamFrame(ss) {
        const Cs = this.pendingGrab;
        if (null === Cs) return;
        this.pendingGrab = null;
        const ts = performance.now();
        let ks;
        try {
          ks = new VideoFrame(ss, {
            timestamp: Cs.timestampUs
          })
        } catch (os) {
          return void this.grabFailed(os)
        }
        Cs.syncMs += performance.now() - ts, this.deliverMeasured(ks, Cs)
      }
      deliverMeasured(ss, Cs) {
        const ts = performance.now();
        this.deliver(ss, Cs), this.recordCost(Math.max(Cs.syncMs + performance.now() - ts, this.frameCostFloorMs))
      }
      deliver(ss, Cs) {
        const ts = {
          type: "frame",
          image: ss,
          timestampUs: Cs.timestampUs,
          sq: Cs.sq,
          captureFps: Cs.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(ts, [ss])
        } catch (ks) {
          return ss.close(), void this.grabFailed(ks)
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
        const Cs = this.budgetMsPerSecond > 0 && this.budget.paused;
        Cs !== this.paused && (this.paused = Cs, this.events.pausedChanged(Cs, this.budget.averageCostMs), Cs && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var wC = ts(1540);
    class XC {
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
        const Cs = (0, wC.V)().gameRender();
        if (null === Cs || Cs.canvas === this.canvas) return Cs;
        const ts = null !== this.canvas;
        return this.canvas = Cs.canvas, this.observe(Cs.canvas, null !== (ss = Cs.contextEvents) && void 0 !== ss ? ss : Cs.canvas), ts ? this.events.onCanvasSwapped(Cs) : this.events.onFirstCanvas(Cs), Cs
      }
      stop() {
        var ss, Cs;
        null === (ss = this.resizeObserver) || void 0 === ss || ss.disconnect(), null === (Cs = this.listeners) || void 0 === Cs || Cs.abort()
      }
      observe(ss, Cs) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: ts
        } = this.listeners;
        Cs.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: ts
        }), Cs.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: ts
        });
        const ks = ss.getBoundingClientRect();
        this.size = {
          width: Math.round(ks.width),
          height: Math.round(ks.height)
        }, this.resizeObserver = new ResizeObserver((ss => {
          const Cs = ss[ss.length - 1].contentRect,
            ts = {
              width: Math.round(Cs.width),
              height: Math.round(Cs.height)
            };
          0 !== ts.width && 0 !== ts.height && (this.size = ts, this.events.onResized(ts))
        })), this.resizeObserver.observe(ss)
      }
    }
    const AC = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      SC = 12e4;
    class uC extends Error {
      constructor(ss, Cs) {
        super(Cs), this.reason = ss
      }
    }
    class nC {
      constructor(ss, Cs, ts, ks, os) {
        this.access = ss, this.uploadToken = Cs, this.transport = ts, this.callbacks = ks, this.options = os, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      open(ss, Cs) {
        this.segments.set(ss, {
          journalId: ss,
          sequence: Cs,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(ss, Cs) {
        const ts = this.segments.get(ss);
        if (void 0 !== ts) {
          ts.parts.push(Cs), ts.bytes += Cs.bytes.byteLength, !ts.cut && null === ts.totalParts && ts.bytes > this.options.maxHeldBytes / 2 && (ts.cut = !0, this.callbacks.cut());
          for (const ss of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(ss, "byteCap"), this.downUntilMs = this.options.nowMs() + SC
          }
          this.pump()
        }
      }
      close(ss, Cs) {
        const ts = this.segments.get(ss);
        void 0 !== ts && (ts.totalParts = Cs, this.pump())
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
        for (const Cs of this.segments.values()) ss += Cs.bytes;
        return ss
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let Cs = this.nextWork(); null !== Cs; Cs = this.nextWork()) try {
            await this.advance(Cs)
          } catch (ss) {
            const ts = ss instanceof uC ? ss.reason : "unreachable",
              ks = "unreachable" === ts || "refused" === ts;
            console.warn(`Session replay part joiner failed on video segment ${Cs.sequence}; uploading ${ks?"every held segment":"it"} straight to storage.`, ss), "unreachable" === ts && (this.downUntilMs = this.options.nowMs() + SC);
            for (const os of ks ? [...this.segments.values()] : [Cs]) this.handBack(os, ts)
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
        for (let Cs = 0; this.owns(ss.journalId); Cs++) {
          const ts = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: ss.sequence,
            parts: ss.parts.length
          })));
          if (!this.owns(ss.journalId)) return;
          if ("stored" === ts.outcome && ts.stored.parts === ss.parts.length) return this.segments.delete(ss.journalId), void this.callbacks.stored(ss.journalId, ss.sequence, ts.stored);
          if ("missing" !== ts.outcome || Cs >= 2) throw this.failure(ts);
          for (const Cs of ts.parts) {
            if (!this.owns(ss.journalId)) return;
            const ts = ss.parts[Cs];
            if (void 0 === ts) throw new uC("missing", `the joiner asked for part ${Cs} of ${ss.parts.length}`);
            this.expectHeld(await this.sendPart(ss, ts))
          }
        }
      }
      sendPart(ss, Cs) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: ss.sequence,
          index: Cs.index,
          meta: {
            ...Cs.meta,
            startMs: Math.round(Cs.meta.startMs),
            endMs: Math.round(Cs.meta.endMs)
          },
          completeUntilUs: Cs.completeUntilUs
        }, Cs.bytes)))
      }
      expectHeld(ss) {
        if ("buffered" !== ss.outcome) throw this.failure(ss)
      }
      failure(ss) {
        if ("refused" === ss.outcome) return this.refused = !0, new uC("refused", `refused: ${ss.reason}`);
        const Cs = "stored" === ss.outcome ? "shortStored" : "missing" === ss.outcome ? "missing" : "closed";
        return new uC(Cs, `answered ${ss.outcome}`)
      }
      async request(ss) {
        for (let ts = 1;; ts++) {
          try {
            return await ss()
          } catch (Cs) {
            if (ts >= 3) throw Cs
          }
          await this.options.wait(1e3 * 2 ** (ts - 1))
        }
      }
      handBack(ss, Cs) {
        this.segments.delete(ss.journalId) && (this.stats.handBacks[Cs]++, this.callbacks.handBack(ss.journalId, ss.sequence, ss.parts, ss.totalParts))
      }
    }
    const vC = bs.d;
    class lC {
      constructor(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = ss, this.uploadToken = Cs, this.nextTelemetrySequence = ts, this.queuedDomAfter = ks, this.nowMs = os, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(ss, Cs, ts, ks, os) {
        const Es = this.segment(ss, Cs, ts, ks);
        if (void 0 === os) return void this.request(Es, 0);
        const Ps = os.then((() => {
          this.stopped || this.segments.get(GC(ss, Cs)) !== Es || Es.requested || this.request(Es, 0), this.videoDue === Ps && (this.videoDue = null)
        }));
        this.videoDue = Ps
      }
      async takeDom(ss) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, ss);
        const Cs = this.dom;
        if ((null === Cs || void 0 === Cs ? void 0 : Cs.sequence) !== ss) return;
        this.dom = null;
        const ts = await Cs.upload;
        return void 0 !== ts && VC(ts, this.nowMs()) ? ts.upload : void 0
      }
      async get(ss, Cs, ts, ks, os) {
        const Es = this.segment(ss, Cs, ts, os),
          Ps = Es.requests.find((ss => ks >= ss.first && ks < ss.end));
        if (void 0 === this.valid(Es, ks) && void 0 !== Ps) {
          const ss = await Ps.answer.catch((() => null));
          if (null !== ss && "rejected" in ss) return ss
        }
        let Os = this.valid(Es, ks);
        if (void 0 === Os) {
          const ss = await this.request(Es, ks).answer;
          if ("rejected" in ss) return ss;
          Os = ss[0]
        }
        return Os
      }
      takeTelemetry(ss) {
        const Cs = this.telemetry;
        if ((null === Cs || void 0 === Cs ? void 0 : Cs.sequence) === ss) return this.telemetry = null, VC(Cs.hO, this.nowMs()) ? Cs.hO.target : void 0
      }
      peek(ss, Cs, ts) {
        const ks = this.segments.get(GC(ss, Cs));
        return void 0 === ks ? void 0 : this.valid(ks, ts)
      }
      expire(ss, Cs, ts) {
        const ks = this.segments.get(GC(ss, Cs)),
          os = null === ks || void 0 === ks ? void 0 : ks.hO.get(ts);
        if (void 0 !== ks && void 0 !== os)
          for (const [Es, Ps] of ks.hO) Ps.expiresAtMs <= os.expiresAtMs && ks.hO.delete(Es)
      }
      stop() {
        this.stopped = !0
      }
      forget(ss, Cs) {
        this.segments.delete(GC(ss, Cs))
      }
      segment(ss, Cs, ts, ks) {
        const os = GC(ss, Cs);
        let Es = this.segments.get(os);
        return void 0 === Es && (Es = {
          kind: ss,
          sequence: Cs,
          contentType: ts,
          slots: ks,
          hO: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(os, Es)), Es
      }
      valid(ss, Cs) {
        const ts = ss.hO.get(Cs);
        return void 0 !== ts && VC(ts, this.nowMs()) ? ts.target : void 0
      }
      telemetryToAskFor() {
        const ss = this.nextTelemetrySequence(),
          Cs = this.telemetry;
        return this.telemetryAsked === ss || null !== Cs && Cs.sequence === ss && VC(Cs.hO, this.nowMs()) ? null : ss
      }
      domToAskFor() {
        var ss;
        const Cs = this.queuedDomAfter(this.domTaken);
        return null === Cs || Cs.sequence === (null === (ss = this.dom) || void 0 === ss ? void 0 : ss.sequence) ? null : Cs
      }
      request(ss, Cs) {
        const ts = Cs < ss.slots.count ? ss.slots.count : Cs + 1,
          ks = this.nowMs();
        ss.requested = !0;
        const os = "video" === ss.kind ? this.telemetryToAskFor() : null;
        null !== os && (this.telemetryAsked = os);
        const Es = "video" === ss.kind ? this.domToAskFor() : null,
          Ps = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: ss.kind,
            sequence: ss.sequence,
            contentType: ss.contentType,
            parts: {
              first: Cs,
              count: ts - Cs,
              maxBytes: ss.slots.maxBytes
            },
            ...null === os ? {} : {
              nextTelemetry: {
                sequence: os,
                maxBytes: vC
              }
            },
            ...null === Es ? {} : {
              dom: Es
            }
          });
        if (null !== Es) {
          const ss = Ps.then((ss => {
            if ("rejected" in ss || void 0 === ss.domUpload) return;
            const {
              expiresInSecs: Cs,
              ...ts
            } = ss.domUpload;
            return {
              upload: ts,
              expiresAtMs: ks + 1e3 * Cs
            }
          }), (() => {
            var ss;
            (null === (ss = this.dom) || void 0 === ss ? void 0 : ss.sequence) === Es.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: Es.sequence,
            upload: ss
          }
        }
        const Os = Ps.then((ts => {
            var Es, Ps;
            if ("rejected" in ts) return ts;
            const Os = ks + 1e3 * ts.expiresInSecs;
            ts.targets.forEach(((ts, ks) => {
              ss.hO.set(Cs + ks, {
                target: ts,
                expiresAtMs: Os
              })
            }));
            return null !== os && os >= this.nextTelemetrySequence() && (null !== (Es = null === (Ps = this.telemetry) || void 0 === Ps ? void 0 : Ps.sequence) && void 0 !== Es ? Es : -1) <= os && void 0 !== ts.telemetryTarget && (this.telemetry = {
              sequence: os,
              hO: {
                target: ts.telemetryTarget,
                expiresAtMs: Os
              }
            }), ts.targets
          })),
          zs = {
            first: Cs,
            end: ts,
            answer: Os
          };
        ss.requests.push(zs);
        const hs = () => {
          ss.requests.splice(ss.requests.indexOf(zs), 1), null !== os && this.telemetryAsked === os && (this.telemetryAsked = null)
        };
        return Os.then(hs, hs), zs
      }
    }

    function VC(ss, Cs) {
      return ss.expiresAtMs - 6e4 > Cs
    }

    function GC(ss, Cs) {
      return `${ss}:${Cs}`
    }
    const aC = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function FC(ss) {
      return new Promise((Cs => {
        const ts = () => {
            clearTimeout(ks), window.removeEventListener("online", ts), Cs()
          },
          ks = setTimeout(ts, ss);
        window.addEventListener("online", ts)
      }))
    }
    const BC = ["video", "dom"],
      bC = "video",
      cC = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      KC = "an earlier part of its segment was dropped",
      RC = new Set([403, 408, 409, 429]),
      LC = new Set(["RequestTimeout", "IncompleteBody"]);
    class gC {
      constructor(ss, Cs, ts, ks) {
        this.transport = ss, this.uploadToken = Cs, this.options = ts, this.callbacks = ks, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new lC(ss, Cs, (() => {
          var ss;
          return null !== (ss = this.nextSequence.get("telemetry")) && void 0 !== ss ? ss : 0
        }), (ss => {
          const Cs = this.queue.find((Cs => "dom" === Cs.kind && Cs.sequence > ss));
          return void 0 === Cs ? null : {
            sequence: Cs.sequence,
            byteLength: Cs.bytes.byteLength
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
            kind: Cs,
            sequence: ts,
            meta: ks
          } = ss;
          return {
            kind: Cs,
            sequence: ts,
            meta: ks
          }
        }))
      }
      openSegment(ss, Cs, ts, ks) {
        const os = this.takeSequence(ss);
        return this.prefetchTargets(ss, os, Cs, ts, ks), os
      }
      prefetchTargets(ss, Cs, ts, ks, os) {
        this.stopped || this.targets.prefetch(ss, Cs, ts, ks, os)
      }
      peekTarget(ss, Cs, ts) {
        return this.targets.peek(ss, Cs, ts)
      }
      closeSegment(ss, Cs) {
        this.targets.forget(ss, Cs), ss === bC && this.brokenSegments.delete(Cs)
      }
      enqueue(ss) {
        var Cs, ts, ks;
        const os = null !== (Cs = null !== (ts = null === (ks = ss.part) || void 0 === ks ? void 0 : ks.sequence) && void 0 !== ts ? ts : ss.sequence) && void 0 !== Cs ? Cs : null;
        if (this.stopped) return this.callbacks.onDropped(ss, "uploader stopped", os), null;
        if (null !== os && ss.kind === bC && this.brokenSegments.has(os)) return this.callbacks.onDropped(ss, KC, os), null;
        "still" === ss.kind && this.removeQueued(ss.kind);
        const Es = {
            ...ss,
            sequence: null !== os && void 0 !== os ? os : this.takeSequence(ss.kind)
          },
          Ps = this.queue.findIndex(((Cs, ts) => (ts > 0 || !this.uploadInFlight) && cC[Cs.kind] > cC[ss.kind]));
        return this.queue.splice(-1 === Ps ? this.queue.length : Ps, 0, Es), this.queuedBytes += ss.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(Es) ? Es.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const ss of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= ss.bytes.byteLength, this.callbacks.onDropped(ss, "uploader stopped", ss.sequence)
      }
      takeSequence(ss) {
        var Cs;
        const ts = null !== (Cs = this.nextSequence.get(ss)) && void 0 !== Cs ? Cs : 0;
        return this.nextSequence.set(ss, ts + 1), ts
      }
      removeQueued(ss) {
        for (let Cs = this.queue.length - 1; Cs >= (this.uploadInFlight ? 1 : 0); Cs--)
          if (this.queue[Cs].kind === ss) {
            const [ss] = this.queue.splice(Cs, 1);
            this.queuedBytes -= ss.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const ss of BC)
          for (const Cs of [!1, !0])
            for (let ts = this.uploadInFlight ? 1 : 0; ts < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const ks = this.queue[ts];
              if (ks.kind !== ss || !0 === ks.dropLast && !Cs) {
                ts++;
                continue
              }
              const [os] = this.queue.splice(ts, 1);
              this.queuedBytes -= os.bytes.byteLength, this.callbacks.onDropped(os, "backlog over cap", os.sequence), this.segmentBroken(os)
            }
      }
      segmentBroken(ss) {
        if (void 0 !== ss.part && ss.kind === bC) {
          this.brokenSegments.add(ss.sequence);
          for (let Cs = this.queue.length - 1; Cs >= (this.uploadInFlight ? 1 : 0); Cs--) {
            const ts = this.queue[Cs];
            ts.kind === bC && void 0 !== ts.part && ts.sequence === ss.sequence && (this.queue.splice(Cs, 1), this.queuedBytes -= ts.bytes.byteLength, this.callbacks.onDropped(ts, KC, ts.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const ss = this.queue[0];
            this.uploadInFlight = !0;
            const Cs = await this.upload(ss);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= ss.bytes.byteLength, "uploaded" !== Cs.type ? (this.callbacks.onDropped(ss, Cs.reason, ss.sequence), this.segmentBroken(ss), "refused" !== Cs.type || this.stopped || "telemetry" !== ss.kind || (console.warn(`Session replay uploads refused (${Cs.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(Cs.reason))) : this.callbacks.onUploaded(ss, ss.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(ss) {
        let Cs = null,
          ts = 0;
        for (let os = 1;; os++) {
          try {
            if (null === Cs) {
              const ts = await this.requestTarget(ss);
              if ("rejected" in ts) {
                if (!ts.retryable) return {
                  type: "refused",
                  reason: ts.reason
                };
                throw new Error(`rejected for now: ${ts.reason}`)
              }
              Cs = ts
            }
            try {
              "put" === Cs.type ? await this.transport.put(Cs.url, ss.bytes, ss.contentType, Cs.ifNoneMatch) : await this.transport.post(Cs.target, ss.bytes, ss.contentType)
            } catch (ks) {
              if (ks instanceof CC.c && null !== ks.status && ks.status < 500 && !RC.has(ks.status) && (null === ks.storageCode || !LC.has(ks.storageCode))) return console.warn(`Session replay ${ss.kind} segment ${ss.sequence} refused by storage:`, ks), {
                type: "dropped",
                reason: ks.message
              };
              throw ks
            }
            return {
              type: "uploaded"
            }
          } catch (ks) {
            const os = ks instanceof Error ? ks.message : String(ks),
              Es = void 0 === ss.part ? "" : ` part ${ss.part.index}`;
            if (console.warn(`Session replay ${ss.kind} segment ${ss.sequence}${Es} upload failed:`, ks), ks instanceof CC.c && (403 === ks.status && (Cs = null, void 0 !== ss.part && this.targets.expire(ss.kind, ss.sequence, ss.part.index)), ++ts >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: os
            }
          }
          const Es = Math.min(3e4, this.options.baseBackoffMs * 2 ** (os - 1));
          if (await this.options.wait(Es * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(ss) {
        const {
          part: Cs
        } = ss;
        if (void 0 !== Cs) {
          const ts = await this.targets.get(ss.kind, ss.sequence, ss.contentType, Cs.index, Cs.slots);
          return "rejected" in ts ? ts : {
            type: "post",
            target: ts
          }
        }
        const ts = "dom" === ss.kind ? await this.targets.takeDom(ss.sequence) : void 0;
        if (void 0 !== ts) return {
          type: "put",
          url: ts.uploadUrl,
          ifNoneMatch: ts.ifNoneMatch
        };
        const ks = "telemetry" === ss.kind && ss.bytes.byteLength <= vC ? this.targets.takeTelemetry(ss.sequence) : void 0;
        if (void 0 !== ks) return {
          type: "post",
          target: ks
        };
        const os = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: ss.kind,
          sequence: ss.sequence,
          contentType: ss.contentType,
          byteLength: ss.bytes.byteLength
        });
        return "rejected" in os ? os : {
          type: "put",
          url: os.uploadUrl,
          ifNoneMatch: os.ifNoneMatch
        }
      }
    }
    class UC {
      constructor(ss, Cs, ts, ks, os) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = ss, this.slots = Cs, this.manifest = ts, this.journal = ks, this.cut = os, this.joiner = Es, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(ss, Cs) {
        switch (ss.type) {
          case "videoSegmentOpened": {
            var ts, ks;
            if (null !== (ts = this.joiner) && void 0 !== ts && ts.accepting) {
              var os;
              const Cs = this.uploader.takeSequence("video");
              this.joiner.open(ss.journalId, Cs), this.openJournalId = ss.journalId, null === (os = this.journal) || void 0 === os || os.videoQueued(ss.journalId, Cs);
              break
            }
            const Es = this.uploader.openSegment("video", "video/mp4", this.slots, Cs);
            this.segments.set(ss.journalId, {
              sequence: Es,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = ss.journalId, null === (ks = this.journal) || void 0 === ks || ks.videoQueued(ss.journalId, Es);
            break
          }
          case "videoPart": {
            var Es;
            if (null !== (Es = this.joiner) && void 0 !== Es && Es.owns(ss.journalId)) {
              const {
                index: Cs,
                bytes: ts,
                meta: ks,
                completeUntilUs: os,
                completeUntilIndex: Es
              } = ss;
              this.joiner.addPart(ss.journalId, {
                index: Cs,
                bytes: ts,
                meta: ks,
                completeUntilUs: os,
                completeUntilIndex: Es
              });
              break
            }
            const Cs = this.segments.get(ss.journalId);
            void 0 !== Cs && this.enqueuePart(ss.journalId, Cs.sequence, ss);
            break
          }
          case "videoSegmentClosed": {
            var Ps;
            if (null !== (Ps = this.joiner) && void 0 !== Ps && Ps.owns(ss.journalId)) {
              var Os;
              if (this.openJournalId === ss.journalId && (this.openJournalId = null), ss.parts > 0) this.joiner.close(ss.journalId, ss.parts);
              else this.joiner.forget(ss.journalId), null === (Os = this.journal) || void 0 === Os || Os.videoSettled(ss.journalId);
              break
            }
            const Cs = this.segments.get(ss.journalId);
            if (void 0 === Cs) break;
            Cs.totalParts = ss.parts, this.openJournalId === ss.journalId && (this.openJournalId = null), this.maybeDone(ss.journalId, Cs);
            break
          }
        }
      }
      joinedStored(ss, Cs, ts) {
        this.manifest.setVideoSegment(Cs, ts.meta, null), this.storedWhole.set(Cs, ss)
      }
      joinedHandedBack(ss, Cs, ts, ks) {
        const os = {
          sequence: Cs,
          settledParts: 0,
          totalParts: ks,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(ss, os), this.uploader.prefetchTargets("video", Cs, "video/mp4", this.slots);
        for (const Es of ts) this.enqueuePart(ss, Cs, Es)
      }
      enqueuePart(ss, Cs, ts) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: ts.bytes,
          meta: {
            type: "video",
            meta: ts.meta,
            journalId: ss,
            index: ts.index,
            completeUntilUs: ts.completeUntilUs,
            completeUntilIndex: ts.completeUntilIndex
          },
          part: {
            sequence: Cs,
            index: ts.index,
            slots: this.slots
          }
        })
      }
      landed(ss, Cs) {
        if (null !== ss.completeUntilUs && ss.meta.endMs > ss.meta.startMs) {
          var ts, ks;
          const os = this.segments.get(ss.journalId);
          void 0 !== os && (os.landedParts = ss.index + 1), this.manifest.setVideoSegment(Cs, ss.meta, ss.index + 1), null === (ts = this.journal) || void 0 === ts || ts.videoPartLanded(ss.journalId, {
            partsLanded: ss.index + 1,
            completeUntilUs: ss.completeUntilUs,
            meta: ss.meta
          }, null !== (ks = ss.completeUntilIndex) && void 0 !== ks ? ks : 0)
        }
        this.settled(ss)
      }
      dropped(ss) {
        this.settled(ss), ss.journalId === this.openJournalId && ss.journalId !== this.cutJournalId && (this.cutJournalId = ss.journalId, this.cut())
      }
      listed(ss, Cs) {
        if (null !== Cs)
          for (const [ks, os] of this.segments) os.sequence === ss && (os.listedParts = Math.max(os.listedParts, Cs), this.maybeDone(ks, os));
        else {
          const Cs = this.storedWhole.get(ss);
          var ts;
          void 0 !== Cs && (this.storedWhole.delete(ss), null === (ts = this.journal) || void 0 === ts || ts.videoSettled(Cs))
        }
      }
      settled(ss) {
        const Cs = this.segments.get(ss.journalId);
        void 0 !== Cs && (Cs.settledParts++, this.maybeDone(ss.journalId, Cs))
      }
      maybeDone(ss, Cs) {
        if (null === Cs.totalParts || Cs.settledParts < Cs.totalParts) return;
        const ts = Cs.listedParts >= Cs.landedParts;
        var ks, os;
        Cs.uploaded || (Cs.uploaded = !0, this.uploader.closeSegment("video", Cs.sequence), ts || null === (ks = this.journal) || void 0 === ks || ks.videoUploaded(ss));
        ts && (this.segments.delete(ss), null === (os = this.journal) || void 0 === os || os.videoSettled(ss))
      }
    }
    var yC = ts(4794),
      WC = ts(6170);
    class iC {
      constructor(ss, Cs) {
        this.deps = ss, this.videoStatus = Cs, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new XC({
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
        } catch (Cs) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", Cs), this.videoUnavailable(`video couldn't start: ${Cs instanceof Error?Cs.message:String(Cs)}`)
        }
      }
      startVideo(ss, Cs) {
        var ts, ks, os;
        const Es = new xC,
          Ps = (0, Vs.q)(Cs),
          Os = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          zs = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => hs), Os),
          hs = new UC(this.deps.uploader, Ps, this.deps.manifest, this.deps.journal, Os, zs);
        Es.onmessage = ss => {
          this.onWorkerMessage(ss.data, hs)
        }, Es.onerror = ss => {
          console.error("Session replay video worker error.", ss.message), this.worker === Es && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${ss.message||"it didn't load"}`))
        }, this.worker = Es, this.uploads = hs, this.joiner = zs, this.deps.debug.joiner = null !== (ts = null === zs || void 0 === zs ? void 0 : zs.stats) && void 0 !== ts ? ts : null, this.videoStarted = !0, this.deps.stills.start();
        const ps = (0, is.getOperatingSystem)(),
          xs = (0, Ws.e)();
        this.postToWorker({
          type: "init",
          videoConfig: Cs,
          partPlan: {
            ...Ps,
            partDurationMs: Cs.partDurationMs,
            keyframeIntervalMs: Cs.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: Cs.softwareEncoderPlatforms.includes(ps),
            preferQualityLatency: "ios" === ps
          },
          journalRecordingId: null !== (ks = null === (os = this.deps.journal) || void 0 === os ? void 0 : os.recordingId) && void 0 !== ks ? ks : null
        });
        const Ds = function(ss, Cs, ts, ks) {
          const os = ks && ss.streamGrabEngines.includes(ts) ? "stream" : ss.videoFrameGrabPlatforms.includes(Cs) ? "videoFrame" : "bitmap";
          return {
            path: os,
            frameCostFloorMs: Math.max(ss.captureFrameCostFloorMs, "stream" === os ? 2.5 : 0, "ios" === Cs ? 3.5 : 0)
          }
        }(Cs, ps, xs, TC.isSupported() && !ss.renderer.endsWith("webgpu"));
        this.capture = new MC(Es, Cs.maxFps, {
          msPerSecond: Cs.captureBudgetMsPerSecond,
          frameCostFloorMs: Ds.frameCostFloorMs
        }, {
          path: Ds.path,
          maxMacroblocks: Cs.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: ss => {
            this.endVideo(), this.videoStopped("stopped_error", ss)
          },
          pausedChanged: WC.f
        }), this.capture.start(ss)
      }
      createJoiner(ss, Cs, ts) {
        return new nC(ss, this.deps.recording.uploadToken, new kC(ss.url), {
          stored: (ss, ts, ks) => {
            Cs().joinedStored(ss, ts, ks), this.deps.pageExit.segmentLanded()
          },
          handBack: (ss, ts, ks, os) => {
            Cs().joinedHandedBack(ss, ts, ks, os)
          },
          cut: ts
        }, {
          wait: FC,
          nowMs: Date.now,
          maxHeldBytes: AC[this.deps.platformType]
        })
      }
      onWorkerMessage(ss, Cs) {
        var ts, ks, os, Es;
        switch (ss.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            Cs.onWorkerMessage(ss, "videoSegmentOpened" === ss.type ? null === (ts = this.deps.dom()) || void 0 === ts ? void 0 : ts.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(ss, document.hidden);
            break;
          case "stats":
            os = this.deps.debug, Es = ss.stats, os.workerStats.push(Es), os.workerStats.length > 120 && os.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(ss.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = ss.level, null === (ks = this.capture) || void 0 === ks || ks.setMaxFps(ss.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, as.d)(),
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
        var Cs, ts;
        null === (Cs = this.capture) || void 0 === Cs || Cs.stop(), this.capture = null, null === (ts = this.worker) || void 0 === ts || ts.terminate(), this.worker = null, this.videoStopped("stopped_error", ss)
      }
      videoStopped(ss, Cs) {
        "recorded" !== this.videoStatus || this.deps.isStopped() || (this.deps.debug.videoUnavailableReason = Cs, "stopped_error" === ss && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(ss, Cs))
      }
      setVideoStatus(ss, Cs) {
        this.videoStatus = ss, (0, yC.m)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, WC.j)(ss, Cs)
      }
      maybeLogStats(ss) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const Cs = Math.round(1e3 * ss.encodedFrames / ss.windowMs);
        console.warn(`Session replay stats: ${Cs} fps encoded, ${ss.encodeWidth}x${ss.encodeHeight} ${ss.hardwareAcceleration}`)
      }
      onCellular() {
        "recorded" === this.videoStatus && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var ss;
        null === (ss = this.capture) || void 0 === ss || ss.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const Cs = this.worker;
        this.worker = null, setTimeout((() => {
          null === Cs || void 0 === Cs || Cs.terminate()
        }), 15e3)
      }
      postToWorker(ss) {
        var Cs;
        null === (Cs = this.worker) || void 0 === Cs || Cs.postMessage(ss)
      }
    }
    const rC = 3 * bs.d / 4,
      ZC = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var QC = ts(43103);
    const JC = {
        count: 1,
        maxBytes: Vs.l
      },
      IC = "image/jpeg";
    class YC {
      constructor(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bs.e;
        this.uploader = ss, this.manifest = Cs, this.relay = ts, this.keepalive = ks, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(ss, Cs) {
        let {
          bytes: ts,
          small: ks,
          atMs: os
        } = ss;
        const Es = ts.byteLength <= JC.maxBytes ? ts : ks;
        null !== Es && (this.latest = {
          bytes: Es,
          small: ks,
          atMs: os
        }, Cs && this.upload())
      }
      upload() {
        var ss, Cs;
        const ts = this.latest;
        if (this.stopped || null === ts || ts.atMs <= (null !== (ss = null === (Cs = this.queued) || void 0 === Cs ? void 0 : Cs.atMs) && void 0 !== ss ? ss : -1 / 0)) return;
        const ks = this.takeSequence();
        this.queued = {
          atMs: ts.atMs,
          sequence: ks
        }, this.uploader.enqueue({
          kind: "still",
          contentType: IC,
          bytes: ts.bytes,
          meta: {
            type: "still",
            atMs: ts.atMs,
            sequence: ks
          },
          part: {
            sequence: ks,
            index: 0,
            slots: JC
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
        var ss, Cs, ts, ks;
        const os = this.latest;
        if (this.stopped || null === os || os.atMs <= (null !== (ss = null === (Cs = this.manifest.contents.still) || void 0 === Cs ? void 0 : Cs.atMs) && void 0 !== ss ? ss : -1 / 0)) return;
        const Es = (null === (ts = this.queued) || void 0 === ts ? void 0 : ts.atMs) === os.atMs ? this.queued : null;
        if (null !== Es && this.keepalive.isInFlight(IC)) return void this.manifest.setStill(os.atMs, Es.sequence);
        const Ps = null !== (ks = null === Es || void 0 === Es ? void 0 : Es.sequence) && void 0 !== ks ? ks : this.nextSequence,
          Os = this.uploader.peekTarget("still", Ps, 0);
        if (void 0 !== Os)
          for (const zs of [os.bytes, os.small])
            if (null !== zs && this.sendBeacon(Os, zs)) return null === Es && this.takeSequence(), void this.manifest.setStill(os.atMs, Ps)
      }
      sendBeacon(ss, Cs) {
        var ts, ks;
        const os = null !== (ts = null === (ks = this.relay) || void 0 === ks ? void 0 : ks.beacon({
          method: "POST",
          url: ss.url,
          fields: ss.fields
        }, Cs, IC, this.keepalive)) && void 0 !== ts ? ts : null;
        if (null !== os) return os;
        const {
          form: Es,
          byteLength: Ps
        } = (0, QC.k)(ss, Cs, IC);
        return this.keepalive.sendUploadBeacon(ss.url, Es, Ps)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const ss = this.nextSequence++;
        return this.prefetchNext(), ss
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, IC, JC)
      }
    }
    var dC = ts(6185),
      eC = ts(43107),
      NC = ts(43114),
      mC = ts(43121),
      jC = ts(8430),
      st = ts(8435);

    function Ct(ss) {
      return 50 * Math.floor(ss / 50)
    }
    class tt {
      constructor() {
        this.writer = new jC.d((0, as.d)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(ss, Cs, ts) {
        null !== ss && (this.setActionBits(ss.getActionBits(), (0, as.d)()), this.setPointerLocked(ss.isPointerLocked(), (0, as.d)()), this.unsubscribers.push(ss.onKey(((ss, Cs, ks, os, Es, Ps) => {
          const Os = (0, st.f)(ss);
          Es || !ts ? this.writer.writeKey(Ct(Ps), Os, Cs, ks, os) : 0 !== Os && null === (0, st.j)(ss) && this.writer.writeKey(Ct(Ps), 0, Cs, ks, os)
        })), ss.onActions(((ss, Cs) => {
          this.setActionBits(ss, Cs)
        })), ss.onPointerLock(((ss, Cs) => {
          this.setPointerLocked(ss, Cs)
        })))), this.unsubscribers.push((0, wC.L)((() => {
          const ss = (0, wC.j)();
          this.writer.writeFrame((0, as.d)() - ss, ss), this.framesSinceFpsSample++, Cs()
        })))
      }
      writeState(ss, Cs) {
        this.writer.writeState((0, as.d)(), {
          backingWidth: ss.canvas.width,
          backingHeight: ss.canvas.height,
          cssWidth: ss.cssWidth,
          cssHeight: ss.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: ss.renderer,
          pingMs: ss.pingMs,
          hidden: Cs,
          qualityLevel: ss.qualityLevel
        })
      }
      writeEvent(ss) {
        this.writer.writeEvent((0, as.d)(), ss)
      }
      sampleFps() {
        const ss = performance.now(),
          Cs = ss - this.lastFpsSampleMs,
          ts = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = ss, this.framesSinceFpsSample = 0, 0 === ts || Cs <= 0 ? null : 1e3 * ts / Cs
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const ss = this.writer.chunkStartMs,
          Cs = (0, as.d)(),
          ts = this.writer.takeChunk(Cs);
        return 0 !== this.actionBits && this.writer.writeActions(Cs, this.actionBits), this.pointerLocked && this.writer.writeEvent(Cs, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: ts,
          startMs: ss,
          endMs: Cs
        }
      }
      stop() {
        for (const ss of this.unsubscribers) ss();
        this.unsubscribers = []
      }
      setPointerLocked(ss, Cs) {
        ss !== this.pointerLocked && (this.pointerLocked = ss, this.writer.writeEvent(Cs, ss ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(ss, Cs) {
        ss !== this.actionBits && (this.actionBits = ss, this.writer.writeActions(Ct(Cs), ss))
      }
    }
    var kt = ts(6201),
      ot = ts(43125);
    class Et {
      constructor(ss, Cs) {
        var ts;
        this.recording = ss, this.telemetry = new tt, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const ks = Cs.dryRun ? null : null !== (ts = ss.partJoiner) && void 0 !== ts ? ts : null,
          os = null === ks ? null : (0, sC.g)(oC(ks)),
          Ps = Cs.dryRun ? new QC.d : new QC.g((0, Bs.c)().segmentUploadUrl, {
            relay: os
          }),
          Os = Cs.dryRun ? function(ss) {
            var Cs, ts, ks, os;
            const Ps = Es[ss],
              Os = Ys("replayLowMemoryFps");
            return {
              ...Ps,
              maxFps: null !== (Cs = Ys("replayMaxFps")) && void 0 !== Cs ? Cs : Ps.maxFps,
              maxMacroblocks: null !== (ts = Ys("replayMaxMacroblocks")) && void 0 !== ts ? ts : Ps.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (ks = Ys("replayCaptureBudgetMs")) && void 0 !== ks ? ks : Ps.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (os = Ys("replayCaptureCostFloorMs")) && void 0 !== os ? os : Ps.captureFrameCostFloorMs,
              softwareEncoderPlatforms: ds("replayEncoder", "software", "hardware", Ps.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: ds("replayGrab", "videoFrame", "bitmap", Ps.videoFrameGrabPlatforms),
              streamGrabEngines: es(Ps.streamGrabEngines),
              lowMemoryVideo: null === Os ? Ps.lowMemoryVideo : {
                ...Ps.lowMemoryVideo,
                maxFps: Os
              }
            }
          }(Cs.platformType) : ss.videoConfig && (hs = ss.videoConfig, ps = Cs.platformType, {
            ...Es[ps],
            ...hs
          });
        var hs, ps;
        const xs = (0, kt.b)(Os);
        this.videoConfig = Os && (0, kt.f)(Os), (0, yC.m)("recorded" === xs ? "video" : "dom_only", ss), this.manifest = new gs(ss.recordingId, ss.uploadToken, !Cs.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: ss.expiresAtMs - 6e4,
          onSend: ss => {
            var Cs;
            null === (Cs = this.journal) || void 0 === Cs || Cs.manifestSent(ss)
          },
          onListed: ss => {
            let {
              list: Cs,
              value: ts
            } = ss;
            var ks, os;
            if ("videoSegments" === Cs) null === (ks = this.video.uploads) || void 0 === ks || ks.listed(ts.sequence, null !== (os = ts.parts) && void 0 !== os ? os : null);
            else if ("telemetrySegments" === Cs) {
              var Es;
              null === (Es = this.journal) || void 0 === Es || Es.telemetrySettled(ts.sequence)
            } else {
              var Ps;
              null === (Ps = this.journal) || void 0 === Ps || Ps.domSettled(ts.sequence)
            }
          }
        }), !Cs.dryRun && mC.b.supported && (this.journal = new OC(new mC.b, ss, this.manifest.contents, (0, Bs.c)())), this.debug = function() {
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
        }(), this.uploader = new gC(Ps, ss.uploadToken, {
          ...aC,
          maxBacklogBytes: ZC[Cs.platformType],
          wait: FC
        }, {
          onUploaded: (ss, Cs) => {
            var ts;
            this.debug.uploadedBytesByKind[ss.kind] = (null !== (ts = this.debug.uploadedBytesByKind[ss.kind]) && void 0 !== ts ? ts : 0) + ss.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ss.meta, Cs, ss.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (ss, Cs, ts) => {
            var ks;
            if (console.warn(`Session replay dropped a ${ss.kind} segment: ${Cs}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ss.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (ks = this.video.uploads) || void 0 === ks || ks.dropped(ss.meta);
            else if ("still" === ss.meta.type) this.stills.dropped(ss.meta);
            else if ("telemetry" === ss.meta.type && null !== ts) {
              var os;
              null === (os = this.journal) || void 0 === os || os.telemetrySettled(ts)
            } else if ("dom" === ss.meta.type && null !== ts) {
              var Es;
              null === (Es = this.journal) || void 0 === Es || Es.domSettled(ts)
            }
          },
          onStopped: ss => {
            this.stop(`uploads refused: ${ss}`)
          }
        }), this.stills = new YC(this.uploader, this.manifest, os), this.pageExit = new zC({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var ss, Cs;
            null === (ss = this.dom) || void 0 === ss || ss.cut(), null === (Cs = this.dom) || void 0 === Cs || Cs.cutAfterNextBatch()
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
        }), this.video = new iC({
          recording: ss,
          videoConfig: this.videoConfig,
          joinerAccess: ks,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: Cs.dryRun ? {
            logStats: !0 === Zs.i.getItem("replayLogStats")
          } : Is,
          platformType: Cs.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, xs);
        const Ds = Cs.dryRun ? function() {
          var ss;
          const Cs = null !== (ss = (0, Qs.f)() ? rs.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ss ? ss : Zs.i.getItem("replayPostHogHost");
          return "string" === typeof Cs && Cs.length > 0 ? {
            apiHost: Cs,
            projectApiKey: "dry-run"
          } : null
        }() : ss.posthog;
        if (this.ownFpsMonitor = null === Ds ? new ot.d({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, zs.j.subscribe("sessionReplayLowFps", (ss => {
            let {
              low: Cs
            } = ss;
            this.isStopped || this.onLowFps(Cs)
          })), zs.j.subscribe("sessionReplayStayProgress", (ss => {
            !this.isStopped && this.manifest.updateCurrentStay(ss) && this.manifest.sendSoon()
          })), zs.j.subscribe("sessionReplayGameQuit", (ss => {
            let {
              reasons: Cs,
              gameName: ts
            } = ss;
            Cs.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(ts) && this.pageExit.sendManifest()
          })), null !== Cs.currentGame && (this.listStay(Cs.currentGame), zs.j.vx("sessionReplayStayOpened", Cs.currentGame.gameNameWithVariation)), this.start(ss.expiresAtMs), this.dom = null, null !== Ds) {
          const ts = new vs(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: ss => this.isStopped || this.pageExit.isHiding || document.hidden && !ss
          }, this.journal, new ls.b, Cs.dryRun ? null : new ys(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = ts, (0, WC.c)({
            recording: ss,
            posthog: Ds,
            videoStatus: this.video.videoStatus,
            dryRun: Cs.dryRun,
            onDomBatch: ss => {
              ts.add(ss)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var ss, Cs;
        return null !== (ss = null === (Cs = this.videoConfig) || void 0 === Cs ? void 0 : Cs.manifestIntervalMs) && void 0 !== ss ? ss : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(ss) {
        const {
          lobbyName: Cs,
          ...ts
        } = ss;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Cs ? ts : {
          ...ts,
          lobbyName: Cs
        })
      }
      gameJoined(ss) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(ss), zs.j.vx("sessionReplayStayOpened", ss.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(ss, Cs) {
        this.isStopped || (this.manifest.addCreatorGrant(ss, Cs), this.manifest.send())
      }
      onLowFps(ss) {
        this.lowFpsOpen = ss, ss && this.manifest.flagCurrentGame("lowFps")
      }
      start(ss) {
        const Cs = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var ss;
          this.flushTelemetry(), null === (ss = this.dom) || void 0 === ss || ss.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, ss - Date.now() - 6e4))), this.pageExit.listen(Cs), this.telemetry.attach((0, NC.c)(), (() => {
          var ss;
          null === (ss = this.video.capture) || void 0 === ss || ss.onAfterRender()
        }), (0, Ps.w)(this.recording));
        for (const ts of ["error", "unhandledrejection"]) window.addEventListener(ts, (ss => {
          (0, eC.b)(ss) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: Cs
        });
        (0, kt.d)((() => {
          this.video.onCellular()
        }), Cs), null !== this.journal && (0, dC.c)(Cs)
      }
      stop(ss) {
        var Cs, ts;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${ss}`), this.debug.stoppedReason = ss, this.lifetime.abort();
          for (const ss of this.timers) clearTimeout(ss);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, WC.k)(), this.telemetry.stop(), this.flushTelemetry(), null === (Cs = this.dom) || void 0 === Cs || Cs.cut(), null === (ts = this.dom) || void 0 === ts || ts.close(), this.video.endVideo(), this.manifest.send(), (0, yC.m)("events_only", this.recording)
        }
      }
      onStateTick() {
        var ss, Cs;
        const ts = this.video.canvasWatch.check();
        if (null === ts) return;
        const {
          cssSize: ks
        } = this.video.canvasWatch, os = Os.d.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (ss = ts.backing) && void 0 !== ss ? ss : ts.canvas,
          cssWidth: ks.width,
          cssHeight: ks.height,
          renderer: ts.renderer,
          pingMs: os,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= rC && this.flushTelemetry();
        const Es = this.telemetry.sampleFps(),
          Ps = document.hidden ? null : Es;
        if (null === (Cs = this.ownFpsMonitor) || void 0 === Cs || Cs.addSample(Ps, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: Ps,
            pingMs: os
          }), null !== this.video.capture) {
          const {
            averageMs: ss,
            fps: Cs,
            grabPath: ts
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: ss,
            budgetFps: Cs,
            grabPath: ts
          }
        }
      }
      onSegmentUploaded(ss, Cs, ts) {
        var ks;
        if ("video" === ss.type) null === (ks = this.video.uploads) || void 0 === ks || ks.landed(ss, Cs);
        else if ("still" === ss.type) this.stills.landed(ss);
        else if ("dom" === ss.type) {
          var os;
          null === (os = this.journal) || void 0 === os || os.domLanded(Cs, ss.chunk), this.manifest.addDomSegment({
            sequence: Cs,
            ...ss.chunk
          })
        } else {
          var Es;
          null === (Es = this.journal) || void 0 === Es || Es.telemetryLanded(Cs, ts, ss.startMs, ss.endMs), this.manifest.addTelemetrySegment(Cs, ss.startMs, ss.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: ss,
          startMs: Cs,
          endMs: ts
        } = this.telemetry.takeChunk(), ks = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: ss,
          meta: {
            type: "telemetry",
            startMs: Cs,
            endMs: ts
          }
        });
        var os;
        null !== ks && (null === (os = this.journal) || void 0 === os || os.telemetryQueued(ks, ss, Cs, ts));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  36499: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks,
      e: () => os,
      g: () => Os,
      j: () => Es,
      l: () => Ps
    });
    const ks = 4194304,
      os = 16777216,
      Es = 25,
      Ps = 4096,
      Os = 8192
  },
  36492: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      h: () => zs,
      j: () => os,
      m: () => Os,
      o: () => Ps,
      s: () => ps,
      t: () => hs,
      x: () => xs
    });
    var ks = ts(36499);
    const os = "/v1/part",
      Es = "/v1/finish",
      Ps = "/v1/release",
      Os = "/v1/relay",
      zs = ks.c,
      hs = 6e4,
      ps = 15e3;

    function xs(ss) {
      return Math.ceil(ss / 16384 * 1e3)
    }
  },
  8430: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Vs,
      g: () => Gs
    });
    var ks = ts(8435);
    const os = 827609666,
      Es = 2,
      Ps = 1,
      Os = 13,
      zs = 1,
      hs = 2,
      ps = 3,
      xs = 4,
      Ds = 5,
      qs = 7,
      fs = 19,
      Hs = 6,
      Ts = 7,
      Ms = 7,
      ws = 1,
      Xs = 2,
      As = 4,
      Ss = 65535,
      us = 10,
      ns = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      vs = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function ls(ss) {
      return Math.max(0, Math.min(Ss, Math.round(ss)))
    }
    class Vs {
      constructor(ss) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(ss)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - Os
      }
      writeFrame(ss, Cs) {
        this.reserve(qs);
        const ts = this.view,
          ks = this.length;
        ts.setUint8(ks, zs), ts.setUint32(ks + 1, this.timeUnits(ss), !0), ts.setUint16(ks + 5, ls(100 * Cs), !0), this.length += qs
      }
      writeState(ss, Cs) {
        this.reserve(fs);
        const ts = this.view,
          ks = this.length;
        ts.setUint8(ks, hs), ts.setUint32(ks + 1, this.timeUnits(ss), !0), ts.setUint16(ks + 5, ls(Cs.backingWidth), !0), ts.setUint16(ks + 7, ls(Cs.backingHeight), !0), ts.setUint16(ks + 9, ls(Cs.cssWidth), !0), ts.setUint16(ks + 11, ls(Cs.cssHeight), !0), ts.setUint16(ks + 13, ls(100 * Cs.devicePixelRatio), !0), ts.setUint8(ks + 15, ns.indexOf(Cs.renderer)), ts.setUint16(ks + 16, null === Cs.pingMs ? Ss : ls(Math.min(Cs.pingMs, Ss - 1)), !0), ts.setUint8(ks + 18, (Cs.hidden ? 1 : 0) | (7 & Cs.qualityLevel) << 1), this.length += fs
      }
      writeEvent(ss, Cs) {
        this.reserve(Hs);
        const ts = this.length;
        this.view.setUint8(ts, ps), this.view.setUint32(ts + 1, this.timeUnits(ss), !0), this.view.setUint8(ts + 5, vs.indexOf(Cs)), this.length += Hs
      }
      writeActions(ss, Cs) {
        this.reserve(Ts);
        const ts = this.length;
        this.view.setUint8(ts, xs), this.view.setUint32(ts + 1, this.timeUnits(ss), !0), this.view.setUint16(ts + 5, Cs, !0), this.length += Ts
      }
      writeKey(ss, Cs, ts, ks, os) {
        this.reserve(Ms);
        const Es = this.length;
        this.view.setUint8(Es, Ds), this.view.setUint32(Es + 1, this.timeUnits(ss), !0), this.view.setUint8(Es + 5, Cs), this.view.setUint8(Es + 6, (ts ? ws : 0) | (ks ? Xs : 0) | (os ? As : 0)), this.length += Ms
      }
      takeChunk(ss) {
        const Cs = this.buffer.slice(0, this.length);
        return this.startChunk(ss), Cs
      }
      startChunk(ss) {
        this.baseEpochMs = ss, this.view.setUint32(0, os, !0), this.view.setUint8(4, Es), this.view.setFloat64(5, ss, !0), this.length = Os
      }
      timeUnits(ss) {
        return Math.max(0, Math.round((ss - this.baseEpochMs) * us))
      }
      reserve(ss) {
        if (this.length + ss <= this.buffer.byteLength) return;
        const Cs = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(Cs).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = Cs, this.view = new DataView(Cs)
      }
    }

    function Gs(ss) {
      const Cs = new DataView(ss),
        ts = ss.byteLength < Os ? 0 : Cs.getUint8(4);
      if (ts < Ps || ts > Es || Cs.getUint32(0, !0) !== os) throw new Error(`Not a version ${Ps}-${Es} replay telemetry chunk`);
      const ls = Cs.getFloat64(5, !0),
        Vs = {
          baseEpochMs: ls,
          inputRecorded: ts >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        Gs = ss => ls + Cs.getUint32(ss, !0) / us;
      let as = Os;
      for (; as < ss.byteLength;) {
        const ss = Cs.getUint8(as);
        if (ss === zs) Vs.frames.push({
          atMs: Gs(as + 1),
          cpuFrameMs: Cs.getUint16(as + 5, !0) / 100
        }), as += qs;
        else if (ss === hs) {
          var Fs;
          const ss = Cs.getUint16(as + 16, !0),
            ts = Cs.getUint8(as + 18);
          Vs.states.push({
            atMs: Gs(as + 1),
            backingWidth: Cs.getUint16(as + 5, !0),
            backingHeight: Cs.getUint16(as + 7, !0),
            cssWidth: Cs.getUint16(as + 9, !0),
            cssHeight: Cs.getUint16(as + 11, !0),
            devicePixelRatio: Cs.getUint16(as + 13, !0) / 100,
            renderer: null !== (Fs = ns[Cs.getUint8(as + 15)]) && void 0 !== Fs ? Fs : "unknown",
            pingMs: ss === Ss ? null : ss,
            hidden: 1 === (1 & ts),
            qualityLevel: ts >> 1 & 7
          }), as += fs
        } else if (ss === ps) {
          var Bs;
          Vs.events.push({
            atMs: Gs(as + 1),
            event: null !== (Bs = vs[Cs.getUint8(as + 5)]) && void 0 !== Bs ? Bs : "none"
          }), as += Hs
        } else if (ss === xs && Vs.inputRecorded) Vs.actions.push({
          atMs: Gs(as + 1),
          bits: Cs.getUint16(as + 5, !0)
        }), as += Ts;
        else {
          if (ss !== Ds || !Vs.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ss} at byte ${as}`);
          {
            var bs;
            const ss = Cs.getUint8(as + 6);
            Vs.keys.push({
              atMs: Gs(as + 1),
              code: null !== (bs = ks.c[Cs.getUint8(as + 5)]) && void 0 !== bs ? bs : ks.c[0],
              down: 0 !== (ss & ws),
              bound: 0 !== (ss & Xs),
              inPlay: 0 !== (ss & As)
            }), as += Ms
          }
        }
      }
      return Vs
    }
  },
  38790: ss => {
    ss.exports = function(ss, Cs, ts, ks) {
      var os = self || window;
      try {
        try {
          var Es;
          try {
            Es = new os.Blob([ss])
          } catch (hs) {
            (Es = new(os.BlobBuilder || os.WebKitBlobBuilder || os.MozBlobBuilder || os.MSBlobBuilder)).append(ss), Es = Es.getBlob()
          }
          var Ps = os.URL || os.webkitURL,
            Os = Ps.createObjectURL(Es),
            zs = new os[Cs](Os, ts);
          return Ps.revokeObjectURL(Os), zs
        } catch (hs) {
          return new os[Cs]("data:application/javascript,".concat(encodeURIComponent(ss)), ts)
        }
      } catch (hs) {
        if (!ks) throw Error("Inline worker is not supported");
        return new os[Cs](ks, ts)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);