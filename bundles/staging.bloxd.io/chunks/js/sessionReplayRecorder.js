export const id = 70;
export const ids = [70];
export const modules = {
  43928: (ss, ws, Gs) => {
    function us() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function ns(ss) {
      return ss instanceof Uint8Array && (!us() || !Buffer.isBuffer(ss))
    }

    function cs(ss) {
      return ss instanceof ArrayBuffer
    }

    function Es(ss) {
      return !!us() && Buffer.isBuffer(ss)
    }
    var Ks = Gs(43934).e,
      bs = Gs(43941).c,
      os = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    ws.b = function(ss) {
      if (!ns(ss) && !cs(ss) && !Es(ss)) throw new TypeError(os);
      var ws = !1,
        Gs = !1;
      ns(ss) ? ws = !0 : cs(ss) && (Gs = !0, ss = new Uint8Array(ss));
      var us, Ks, Zs, Us = new bs(ss),
        Ps = Us.maxCompressedLength();
      if (ws ? (us = new Uint8Array(Ps), Zs = Us.compressToBuffer(us)) : Gs ? (us = new ArrayBuffer(Ps), Ks = new Uint8Array(us), Zs = Us.compressToBuffer(Ks)) : (us = Buffer.alloc(Ps), Zs = Us.compressToBuffer(us)), !us.slice) {
        var xs = new Uint8Array(Array.prototype.slice.call(us, 0, Zs));
        if (ws) return xs;
        if (Gs) return xs.buffer;
        throw new Error("Not implemented")
      }
      return us.slice(0, Zs)
    }
  },
  43941: (ss, ws) => {
    var Gs = new Array(15);

    function us(ss, ws) {
      return 506832829 * ss >>> ws
    }

    function ns(ss, ws) {
      return ss[ws] + (ss[ws + 1] << 8) + (ss[ws + 2] << 16) + (ss[ws + 3] << 24)
    }

    function cs(ss, ws, Gs) {
      return ss[ws] === ss[Gs] && ss[ws + 1] === ss[Gs + 1] && ss[ws + 2] === ss[Gs + 2] && ss[ws + 3] === ss[Gs + 3]
    }

    function Es(ss, ws, Gs, us, ns) {
      return Gs <= 60 ? (us[ns] = Gs - 1 << 2, ns += 1) : Gs < 256 ? (us[ns] = 240, us[ns + 1] = Gs - 1, ns += 2) : (us[ns] = 244, us[ns + 1] = Gs - 1 & 255, us[ns + 2] = Gs - 1 >>> 8, ns += 3),
        function(ss, ws, Gs, us, ns) {
          var cs;
          for (cs = 0; cs < ns; cs++) Gs[us + cs] = ss[ws + cs]
        }(ss, ws, us, ns, Gs), ns + Gs
    }

    function Ks(ss, ws, Gs, us) {
      return us < 12 && Gs < 2048 ? (ss[ws] = 1 + (us - 4 << 2) + (Gs >>> 8 << 5), ss[ws + 1] = 255 & Gs, ws + 2) : (ss[ws] = 2 + (us - 1 << 2), ss[ws + 1] = 255 & Gs, ss[ws + 2] = Gs >>> 8, ws + 3)
    }

    function bs(ss, ws, Gs, us) {
      for (; us >= 68;) ws = Ks(ss, ws, Gs, 64), us -= 64;
      return us > 64 && (ws = Ks(ss, ws, Gs, 60), us -= 60), Ks(ss, ws, Gs, us)
    }

    function os(ss, ws, Ks, os, Zs) {
      for (var Us = 1; 1 << Us <= Ks && Us <= 14;) Us += 1;
      var Ps = 32 - (Us -= 1);
      "undefined" === typeof Gs[Us] && (Gs[Us] = new Uint16Array(1 << Us));
      var xs, qs = Gs[Us];
      for (xs = 0; xs < qs.length; xs++) qs[xs] = 0;
      var ks, Qs, Ms, ls, Cs, ms, gs, rs, Ds, ys, Fs = ws + Ks,
        zs = ws,
        Os = ws,
        Is = !0;
      if (Ks >= 15)
        for (ks = Fs - 15, Ms = us(ns(ss, ws += 1), Ps); Is;) {
          ms = 32, ls = ws;
          do {
            if (Qs = Ms, gs = ms >>> 5, ms += 1, ls = (ws = ls) + gs, ws > ks) {
              Is = !1;
              break
            }
            Ms = us(ns(ss, ls), Ps), Cs = zs + qs[Qs], qs[Qs] = ws - zs
          } while (!cs(ss, ws, Cs));
          if (!Is) break;
          Zs = Es(ss, Os, ws - Os, os, Zs);
          do {
            for (rs = ws, Ds = 4; ws + Ds < Fs && ss[ws + Ds] === ss[Cs + Ds];) Ds += 1;
            if (ws += Ds, Zs = bs(os, Zs, rs - Cs, Ds), Os = ws, ws >= ks) {
              Is = !1;
              break
            }
            qs[us(ns(ss, ws - 1), Ps)] = ws - 1 - zs, Cs = zs + qs[ys = us(ns(ss, ws), Ps)], qs[ys] = ws - zs
          } while (cs(ss, ws, Cs));
          if (!Is) break;
          Ms = us(ns(ss, ws += 1), Ps)
        }
      return Os < Fs && (Zs = Es(ss, Os, Fs - Os, os, Zs)), Zs
    }

    function Zs(ss) {
      this.array = ss
    }
    Zs.prototype.maxCompressedLength = function() {
      var ss = this.array.length;
      return 32 + ss + Math.floor(ss / 6)
    }, Zs.prototype.compressToBuffer = function(ss) {
      var ws, Gs = this.array,
        us = Gs.length,
        ns = 0,
        cs = 0;
      for (cs = function(ss, ws, Gs) {
          do {
            ws[Gs] = 127 & ss, (ss >>>= 7) > 0 && (ws[Gs] += 128), Gs += 1
          } while (ss > 0);
          return Gs
        }(us, ss, cs); ns < us;) cs = os(Gs, ns, ws = Math.min(us - ns, 65536), ss, cs), ns += ws;
      return cs
    }, ws.c = Zs
  },
  43934: (ss, ws) => {
    var Gs = [0, 255, 65535, 16777215, 4294967295];

    function us(ss, ws, Gs, us, ns) {
      var cs;
      for (cs = 0; cs < ns; cs++) Gs[us + cs] = ss[ws + cs]
    }

    function ns(ss, ws, Gs, us) {
      var ns;
      for (ns = 0; ns < us; ns++) ss[ws + ns] = ss[ws - Gs + ns]
    }

    function cs(ss) {
      this.array = ss, this.pos = 0
    }
    cs.prototype.readUncompressedLength = function() {
      for (var ss, ws, Gs = 0, us = 0; us < 32 && this.pos < this.array.length;) {
        if (ss = this.array[this.pos], this.pos += 1, (ws = 127 & ss) << us >>> us !== ws) return -1;
        if (Gs |= ws << us, ss < 128) return Gs;
        us += 7
      }
      return -1
    }, cs.prototype.uncompressToBuffer = function(ss) {
      for (var ws, cs, Es, Ks, bs = this.array, os = bs.length, Zs = this.pos, Us = 0; Zs < bs.length;)
        if (ws = bs[Zs], Zs += 1, 0 === (3 & ws)) {
          if ((cs = 1 + (ws >>> 2)) > 60) {
            if (Zs + 3 >= os) return !1;
            Es = cs - 60, cs = 1 + ((cs = bs[Zs] + (bs[Zs + 1] << 8) + (bs[Zs + 2] << 16) + (bs[Zs + 3] << 24)) & Gs[Es]), Zs += Es
          }
          if (Zs + cs > os) return !1;
          us(bs, Zs, ss, Us, cs), Zs += cs, Us += cs
        } else {
          switch (3 & ws) {
            case 1:
              cs = 4 + (ws >>> 2 & 7), Ks = bs[Zs] + (ws >>> 5 << 8), Zs += 1;
              break;
            case 2:
              if (Zs + 1 >= os) return !1;
              cs = 1 + (ws >>> 2), Ks = bs[Zs] + (bs[Zs + 1] << 8), Zs += 2;
              break;
            case 3:
              if (Zs + 3 >= os) return !1;
              cs = 1 + (ws >>> 2), Ks = bs[Zs] + (bs[Zs + 1] << 8) + (bs[Zs + 2] << 16) + (bs[Zs + 3] << 24), Zs += 4
          }
          if (0 === Ks || Ks > Us) return !1;
          ns(ss, Us, Ks, cs), Us += cs
        } return !0
    }, ws.e = cs
  },
  43919: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      SessionReplayRecorder: () => EG
    });
    const us = {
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
      ns = {
        ...us,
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
      cs = {
        desktop: us,
        mobile: {
          ...ns,
          maxFps: 5
        },
        tablet: ns
      };
    var Es = Gs(5088),
      Ks = Gs(5123),
      bs = Gs(25),
      os = Gs(37300);
    const Zs = [2, 4, 9, 3],
      Us = Es.d,
      Ps = [Us.MouseInteraction, Us.MouseMove, Us.TouchMove],
      xs = [Us.MouseMove, Us.MouseInteraction, Us.Scroll, Us.ViewportResize, Us.Input, Us.TouchMove, Us.MediaInteraction, Us.Drag],
      qs = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function ks(ss) {
      if ("object" !== typeof ss || null === ss || Array.isArray(ss)) return !1;
      const ws = ss.timestamp;
      return "number" === typeof ws && ws > 0 && ws <= 864e13
    }

    function Qs(ss) {
      var ws;
      return ss.type === Es.c.IncrementalSnapshot ? null === (ws = ss.data) || void 0 === ws ? void 0 : ws.source : void 0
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
        const ws = Qs(ss);
        this.timestamps.push(ss.timestamp), this.active.push(function(ss) {
          var ws;
          return xs.includes(Qs(ss)) || ss.type === Es.c.Custom && (null === (ws = ss.data) || void 0 === ws ? void 0 : ws.tag) === Es.n.active
        }(ss));
        const Gs = function(ss) {
          var ws;
          const Gs = ss.data;
          if (ss.type === Es.c.Custom && "$json_ld" === (null === Gs || void 0 === Gs ? void 0 : Gs.tag)) return;
          const us = "string" === typeof(null === Gs || void 0 === Gs ? void 0 : Gs.href) ? Gs.href.trim() : void 0,
            ns = "string" === typeof(null === Gs || void 0 === Gs || null === (ws = Gs.payload) || void 0 === ws ? void 0 : ws.href) ? Gs.payload.href.trim() : void 0;
          return us || ns || void 0
        }(ss);
        Gs && this.addUrl(Gs), ws === Us.MouseInteraction && Zs.includes(ss.data.type) && this.clickCount++, ws === Us.Input && this.keypressCount++, Ps.includes(ws) && this.mouseActivityCount++;
        const us = ss.data;
        if (ss.type === Es.c.Plugin && "rrweb/console@1" === (null === us || void 0 === us ? void 0 : us.plugin)) {
          var ns;
          const ss = qs.get(null === (ns = us.payload) || void 0 === ns ? void 0 : ns.level);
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
        const ws = ss.slice(0, os.q);
        this.firstUrl ??= ws, this.urls.size < os.m && !this.urls.has(ws) && this.urlsLength + ws.length <= os.i && (this.urls.add(ws), this.urlsLength += ws.length)
      }
      activeMs() {
        var ss;
        const ws = this.timestamps.map(((ss, ws) => ws)).sort(((ss, ws) => this.timestamps[ss] - this.timestamps[ws]));
        let Gs = 0,
          us = null,
          ns = 0;
        for (const Es of ws) {
          const ss = this.timestamps[Es],
            ws = this.active[Es],
            Ks = !us || ws && !us.isActive || us.isActive && ns + 5e3 < ss;
          var cs;
          if (ns = ws ? ss : ns, Ks) null !== (cs = us) && void 0 !== cs && cs.isActive && (Gs += Math.max(1, us.end - us.start)), us = {
            start: ss,
            end: ss,
            isActive: ws
          };
          else us.end = ss
        }
        return null !== (ss = us) && void 0 !== ss && ss.isActive && (Gs += Math.max(1, us.end - us.start)), Math.floor(Gs)
      }
    }
    const ls = os.e / 3;
    class Cs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = ss, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Ms, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get eo() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(ss) {
        const ws = ss.events.filter(ks),
          Gs = ws.map((ws => JSON.stringify([ss.windowId, ws]) + "\n"));
        if (0 === Gs.length) return [];
        const us = [],
          ns = Gs.reduce(((ss, ws) => ss + ws.length), 0);
        !this.eo && this.chars + ns > this.chunkChars && us.push(this.finish());
        let cs = !1;
        return ws.forEach(((ss, ws) => {
          const ns = Gs[ws];
          !this.eo && this.chars + ns.length > this.chunkChars && (us.push(this.finish()), cs = !1), cs || (this.counter.addMessage(), cs = !0), this.counter.addEvent(ss), this.lines.push(ns), this.chars += ns.length, this.startMs = Math.min(this.startMs, ss.timestamp), this.endMs = Math.max(this.endMs, ss.timestamp), this.holdsSnapshot ||= ss.type === Es.c.FullSnapshot || ss.type === Es.c.Meta
        })), us.filter((ss => null !== ss))
      }
      finish() {
        if (this.eo) return null;
        const {
          startMs: ss,
          endMs: ws,
          counter: Gs,
          holdsSnapshot: us,
          chunkIndex: ns,
          tailedChars: cs
        } = this, Es = {
          text: this.lines.join(""),
          startMs: ss,
          endMs: ws,
          counter: Gs,
          holdsSnapshot: us,
          chunkIndex: ns,
          tailedChars: cs
        };
        return this.reset(), Es
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > ls) return null;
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

    function ms(ss) {
      let {
        text: ws
      } = ss;
      return ws.length <= ls
    }

    function gs(ss) {
      const {
        text: ws,
        startMs: Gs,
        endMs: us,
        counter: ns,
        chunkIndex: cs,
        tailedChars: Es
      } = ss;
      return Es !== ws.length && ms(ss) ? {
        chunkIndex: cs,
        fromChar: Es,
        text: ws.slice(Es),
        startMs: Gs,
        endMs: us,
        summary: ns.finish(0)
      } : null
    }

    function rs(ss, ws) {
      let {
        startMs: Gs,
        endMs: us,
        counter: ns,
        holdsSnapshot: cs
      } = ss, {
        bytes: Es,
        inflatedBytes: Ks
      } = ws;
      return Es.byteLength > os.d || Ks > os.e ? (console.warn(`Session replay: dropped a ${Ks}-byte page recording chunk, over the size limits`), null) : {
        bytes: Es,
        startMs: Gs,
        endMs: us,
        summary: ns.finish(Ks),
        holdsSnapshot: cs
      }
    }
    var Ds = Gs(43925);
    class ys {
      constructor(ss, ws, Gs, us, ns) {
        this.uploader = ss, this.timing = ws, this.journal = Gs, this.packer = us, this.exit = ns, this.writer = new Cs, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(ss) {
        this.pack(this.writer.add(ss)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const ws = this.journal;
        null === ws || null !== this.tailTimer || this.writer.eo || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const ss = this.writer.takeTail();
          null !== ss && ws.domTail(ss)
        }), 1e3))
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
        if (!this.tickedSinceVideoCut || this.writer.eo) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const ss = this.packing[this.packing.length - 1];
        return void 0 !== ss ? new Promise((ws => {
          const Gs = ss.onQueued;
          ss.onQueued = () => {
            null === Gs || void 0 === Gs || Gs(), ws()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(ss) {
        const ws = ss.filter((ss => {
            const ws = function(ss) {
              let {
                text: ws
              } = ss;
              return ws.length <= os.e || (console.warn(`Session replay: dropped a page recording chunk of ${ws.length} characters, over the size limits`), !1)
            }(ss);
            var Gs;
            ws || (null === (Gs = this.journal) || void 0 === Gs || Gs.domTailDropped(ss.chunkIndex));
            return ws
          })),
          Gs = this.journalWorks() && ws.every((ss => ms(ss))) && this.packing.every((ss => ss.journalled));
        if (this.timing.packsNow(Gs)) {
          for (const ss of ws) this.packing.push({
            text: ss,
            packed: null,
            journalled: this.tailHolds(ss)
          });
          for (const ss of [...this.packing]) this.packHere(ss);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const us of ws) {
          const ss = null === this.journal ? null : gs(us);
          null !== ss && this.journal.domTail(ss);
          const ws = {
            text: us,
            packed: null,
            journalled: this.tailHolds(us)
          };
          this.packing.push(ws), this.packer.pack(us.text).then((ss => {
            ws.packed = ss, this.queuePacked()
          }), (() => {
            this.packHere(ws), this.queuePacked()
          }))
        }
      }
      packHere(ss) {
        const ws = this.packing.indexOf(ss);
        if (!(ws < 0)) try {
          ss.packed ??= (0, Ds.b)(ss.text.text)
        } catch (ns) {
          var Gs, us;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", ns), this.packing.splice(ws, 1), null === (Gs = this.journal) || void 0 === Gs || Gs.domTailDropped(ss.text.chunkIndex), null === (us = ss.onQueued) || void 0 === us || us.call(ss)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(ss) {
        return this.journalWorks() && ms(ss)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: ss,
            packed: ws,
            onQueued: Gs
          } = this.packing.shift();
          this.enqueue(ss.chunkIndex, rs(ss, ws)), null === Gs || void 0 === Gs || Gs()
        }
      }
      enqueue(ss, ws) {
        var Gs, us;
        if (null === ws) return void(null === (us = this.journal) || void 0 === us || us.domTailDropped(ss));
        const {
          startMs: ns,
          endMs: cs,
          summary: Es,
          holdsSnapshot: Ks
        } = ws, bs = ws.bytes.buffer, os = {
          startMs: ns,
          endMs: cs,
          byteLength: bs.byteLength,
          summary: Es
        }, Zs = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: bs,
          meta: {
            type: "dom",
            chunk: os
          },
          dropLast: Ks
        };
        if (null !== (Gs = this.exit) && void 0 !== Gs && Gs.takes(bs.byteLength)) return void this.exit.send(Zs, ss);
        const Us = this.uploader.enqueue(Zs);
        var Ps, xs;
        null === Us ? null === (Ps = this.journal) || void 0 === Ps || Ps.domTailDropped(ss) : null === (xs = this.journal) || void 0 === xs || xs.domQueued(Us, bs, os, ss)
      }
    }
    var Fs = Gs(43945),
      zs = Gs(43954),
      Os = Gs(5548),
      Is = Gs(43947),
      es = Gs(8754),
      Bs = Gs(43951),
      Hs = Gs(43970),
      Ts = Gs(43975),
      hs = Gs(43981);

    function Ss() {
      return (0, Bs.c)().manifestUrl
    }
    const ts = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class Rs {
      constructor(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = ws, this.sendEnabled = Gs, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...ts,
          ...us
        };
        const ns = Math.round((0, Is.c)());
        this.manifest = {
          recordingId: ss,
          startedAtMs: ns,
          endedAtMs: ns,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(ss, ws, Gs) {
        const us = {
            sequence: ss,
            ...ws,
            startMs: Math.round(ws.startMs),
            endMs: Math.round(ws.endMs),
            ...null === Gs ? {} : {
              parts: Gs
            }
          },
          ns = this.manifest.videoSegments.findIndex((ws => ws.sequence === ss)); - 1 === ns ? this.manifest.videoSegments.push(us) : this.manifest.videoSegments[ns] = us, this.sendSoon()
      }
      setStill(ss, ws) {
        var Gs, us;
        ss > (null !== (Gs = null === (us = this.manifest.still) || void 0 === us ? void 0 : us.atMs) && void 0 !== Gs ? Gs : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(ss),
          sequence: ws
        }, this.sendSoon())
      }
      addTelemetrySegment(ss, ws, Gs) {
        this.manifest.telemetrySegments.push({
          sequence: ss,
          startMs: Math.round(ws),
          endMs: Math.round(Gs)
        }), this.sendSoon()
      }
      addDomSegment(ss) {
        this.pendingDom.add(ss), this.sendSoon(2e3)
      }
      addCreatorGrant(ss, ws) {
        this.creatorGrants.set(ss, ws)
      }
      gameJoined(ss) {
        this.gameLeft(), this.manifest.games.push({
          ...ss,
          joinedAtMs: Math.round((0, Is.c)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(ss) {
        const ws = this.manifest.games.at(-1);
        return !(!ws || (null === ss ? null !== ws.leftAtMs : ws.gameNameWithVariation !== ss)) && (ws.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(ss) {
        const ws = this.manifest.games.at(-1);
        ws && null === ws.leftAtMs && (ws[ss] = !0)
      }
      updateCurrentStay(ss) {
        var ws, Gs, us;
        const ns = this.manifest.games.at(-1);
        if (!ns || null !== ns.leftAtMs) return !1;
        const cs = (0, es.k)(ns.furthestStep, ss.furthestStep),
          Es = Math.max(null !== (ws = ns.unboundKeyPresses) && void 0 !== ws ? ws : 0, null !== (Gs = ss.unboundKeyPresses) && void 0 !== Gs ? Gs : 0);
        return (cs !== ns.furthestStep || Es !== (null !== (us = ns.unboundKeyPresses) && void 0 !== us ? us : 0)) && (void 0 !== cs && (ns.furthestStep = cs), Es > 0 && (ns.unboundKeyPresses = Es), !0)
      }
      gameLeft() {
        const ss = this.manifest.games.at(-1);
        ss && null === ss.leftAtMs && (ss.leftAtMs = Math.round((0, Is.c)()))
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
        var ws;
        if (this.sending) return void(this.queuedSend = Ws(null !== (ws = this.queuedSend) && void 0 !== ws ? ws : [], ss));
        const Gs = this.prepareSend(ss);
        null !== Gs && (this.sending = !0, this.postInTurn(Gs).then((ss => {
          this.sending = !1, this.retries = "retryLater" === ss ? this.retries + 1 : 0;
          const ws = this.queuedSend;
          null !== ws ? (this.queuedSend = null, this.send(ws)) : "retryLater" === ss && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: Gs
          }
          of null !== (ws = this.prepareSend(ss)) && void 0 !== ws ? ws : []) {
          var ws;
          Hs.d.sendBeacon(Ss(), JSON.stringify(Gs)) || (0, Ts.e)(Ss(), Gs)
        }
      }
      async postInTurn(ss) {
        for (const {
            request: ws,
            items: Gs
          }
          of ss) {
          const ss = await (0, Ts.e)(Ss(), ws);
          if ("retryLater" === ss) return ss;
          for (const ws of Gs) ws.ack("uploaded" === ss);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(ss, ws) {
        const Gs = Date.now() + ss;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= Gs) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const us = setTimeout((() => {
          this.send(ws())
        }), ss);
        this.sendTimer = {
          timer: us,
          dueMs: Gs
        }
      }
      prepareSend(ss) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, Is.c)());
        const ws = this.pendingItems(ss);
        return this.options.onSend({
          ...this.manifest,
          games: ws.flatMap((ss => "games" === ss.list ? [ss.value] : []))
        }), (0, hs.b)(this.requestBase(this.manifest.endedAtMs), ws)
      }
      requestBase(ss) {
        const {
          recordingId: ws,
          startedAtMs: Gs,
          still: us
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: ws,
            startedAtMs: Gs,
            endedAtMs: ss,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === us ? {} : {
              still: us
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(ss) {
        const ws = [];
        for (const us of this.creatorGrants.values()) this.ackedGrants.has(us) || ws.push({
          list: "creatorGrants",
          value: us,
          ack: () => {
            this.ackedGrants.add(us)
          }
        });
        for (const us of this.manifest.games) {
          const ss = JSON.stringify(us);
          this.ackedGames.get(us) !== ss && ws.push({
            list: "games",
            value: {
              ...us
            },
            ack: () => {
              this.ackedGames.set(us, ss)
            }
          })
        }
        for (const us of this.manifest.videoSegments) this.ackedVideo.get(us.sequence) !== us && ws.push({
          list: "videoSegments",
          value: us,
          ack: ss => {
            this.ackedVideo.set(us.sequence, us), ss && this.options.onListed({
              list: "videoSegments",
              value: us
            })
          }
        });
        const Gs = new Set;
        for (const us of this.manifest.telemetrySegments) Gs.add(us.sequence), this.ackedTelemetry.has(us) || ws.push({
          list: "telemetrySegments",
          value: us,
          ack: ss => {
            this.ackedTelemetry.add(us), ss && this.options.onListed({
              list: "telemetrySegments",
              value: us
            })
          }
        });
        for (const us of this.pendingDom) ws.push({
          list: "domSegments",
          value: us,
          ack: ss => {
            this.pendingDom.delete(us), ss && this.options.onListed({
              list: "domSegments",
              value: us
            })
          }
        });
        for (const us of Ws([], ss)) Gs.has(us.sequence) || ws.push({
          list: "telemetrySegments",
          value: us,
          ack: () => {}
        });
        return ws
      }
    }

    function Ws(ss, ws) {
      const Gs = [...ss];
      for (const us of ws) Gs.some((ss => ss.sequence === us.sequence)) || Gs.push({
        sequence: us.sequence,
        startMs: Math.round(us.startMs),
        endMs: Math.round(us.endMs)
      });
      return Gs
    }
    class Vs {
      constructor(ss, ws, Gs, us) {
        this.manifest = ss, this.uploader = ws, this.journal = Gs, this.leaving = us
      }
      takes(ss) {
        return this.leaving() && ss <= zs.d
      }
      send(ss, ws) {
        var Gs;
        const us = this.uploader.takeSequence("dom"),
          {
            chunk: ns
          } = ss.meta;
        null === (Gs = this.journal) || void 0 === Gs || Gs.domQueued(us, ss.bytes, ns, ws);
        const cs = this.manifest.requestBase(Math.max(Math.round((0, Is.c)()), ns.endMs)),
          Es = {
            ...cs,
            manifest: {
              ...cs.manifest,
              domSegments: [{
                sequence: us,
                ...ns
              }]
            },
            domChunks: [(0, Os.h)(new Uint8Array(ss.bytes))]
          };
        (0, Ts.e)(Ss(), Es).then((ws => {
          var Gs;
          "uploaded" === ws ? null === (Gs = this.journal) || void 0 === Gs || Gs.domSettled(us) : this.uploader.enqueue({
            ...ss,
            sequence: us
          })
        }))
      }
    }
    var Ls = Gs(5418),
      ps = Gs(100),
      vs = Gs(110),
      Ys = Gs(41),
      as = Gs(6561);
    const fs = {
      logStats: !1
    };

    function Ns(ss) {
      const ws = Ys.f.getItem(ss);
      return "number" === typeof ws && Number.isFinite(ws) ? ws : null
    }

    function Xs(ss, ws, Gs, us) {
      const ns = Ys.f.getItem(ss);
      return ns === ws ? [(0, ps.getOperatingSystem)()] : ns === Gs ? [] : us
    }

    function As(ss) {
      const ws = Ys.f.getItem("replayGrab");
      return "stream" === ws ? [(0, Ls.d)()] : "videoFrame" === ws || "bitmap" === ws ? [] : ss
    }
    var ds = Gs(37291),
      is = Gs(1412),
      sw = Gs(43990),
      ww = Gs(43998);

    function Gw(ss) {
      return `replayJoiner/${ss}`
    }
    class uw {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hs.d;
        this.baseUrl = ss, this.keepalive = ws
      }
      postPart(ss, ws) {
        const Gs = (0, sw.f)(ss, ws),
          us = ds.p + (0, ds.x)(Gs.size);
        return this.post(ds.j, Gs, Gs.size, us, ss.sequence)
      }
      finish(ss) {
        const ws = JSON.stringify(ss);
        return this.post(ds.d, ws, (0, Hs.e)(ws), 2 * ds.p, ss.sequence)
      }
      release(ss) {
        return !this.keepalive.isInFlight(Gw(ss.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${ds.n}`, JSON.stringify(ss))
      }
      async post(ss, ws, Gs, us, ns) {
        const cs = `${this.baseUrl}${ss}`,
          Es = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: ws,
            signal: (0, is.x)(us)
          },
          Ks = Gs <= Hs.b ? await this.keepalive.fetch(cs, Es, Gs, Gw(ns)) : await fetch(cs, Es);
        if (!Ks.ok) throw new ww.d(`Part joiner ${ss} failed with ${Ks.status}`, Ks.status);
        return await Ks.json()
      }
    }

    function nw(ss) {
      return {
        releaseUrl: `${ss.url}${ds.n}`,
        token: ss.token,
        relay: {
          url: `${ss.url}${ds.m}`,
          maxBytes: ds.f
        }
      }
    }
    var Ew = Gs(6575);

    function Jw(ss) {
      return {
        ...ss,
        videoSegments: [],
        telemetrySegments: [],
        games: ss.games.map((ss => ({
          ...ss
        })))
      }
    }
    class Kw {
      constructor(ss, ws, Gs, us) {
        var ns;
        this.journal = ss, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: ws.recordingId,
          uploadToken: ws.uploadToken,
          expiresAtMs: ws.expiresAtMs,
          nextVideoSequence: 0,
          manifest: Jw(Gs),
          endpoints: us,
          lateUploadUntilMs: ws.expiresAtMs + zs.g,
          ...void 0 === ws.partJoiner ? {} : {
            partJoiner: nw(ws.partJoiner)
          }
        }, null === (ns = navigator.locks) || void 0 === ns || ns.request((0, Ew.w)(ws.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(ss) {
        this.record.manifest = Jw(ss), this.putRecording()
      }
      videoQueued(ss, ws) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, ws + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), ss, ws)
      }
      videoPartLanded(ss, ws, Gs) {
        this.landedVideo.set(ss, {
          segmentId: ss,
          ...ws
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: ss,
          ...ws
        }, Gs)
      }
      telemetryQueued(ss, ws, Gs, us) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ss,
          startMs: Gs,
          endMs: us,
          bytes: ws
        })
      }
      videoUploaded(ss) {
        this.journal.removeVideoChunks(this.record.recordingId, ss)
      }
      videoSettled(ss) {
        this.landedVideo.delete(ss), this.journal.removeVideo(this.record.recordingId, ss)
      }
      telemetryLanded(ss, ws, Gs, us) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ss,
          startMs: Gs,
          endMs: us,
          bytes: ws,
          landed: !0
        })
      }
      telemetrySettled(ss) {
        this.journal.removeTelemetry(this.record.recordingId, ss)
      }
      domQueued(ss, ws, Gs, us) {
        var ns;
        this.record.nextDomSequence = Math.max(null !== (ns = this.record.nextDomSequence) && void 0 !== ns ? ns : 0, ss + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: ss,
          chunk: Gs,
          bytes: ws
        }, us)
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
      domLanded(ss, ws) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: ss,
          chunk: ws,
          bytes: null
        })
      }
      domSettled(ss) {
        this.journal.removeDom(this.record.recordingId, ss)
      }
      timelineQueued(ss) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: ss.uuid,
          event: ss
        })
      }
      timelineSettled(ss) {
        this.journal.removeTimeline(this.record.recordingId, ss)
      }
      setMarker() {
        Ys.f.setItem(Ew.m, !0)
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
    class jw {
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
            sequence: ws,
            meta: Gs
          } = ss;
          return "telemetry" === Gs.type ? [{
            sequence: ws,
            startMs: Gs.startMs,
            endMs: Gs.endMs
          }] : []
        }))
      }
    }
    var bw = Gs(39478),
      ow = Gs.n(bw);

    function Zw() {
      return ow()('/*! For license information please see sessionReplayVideo.worker.356ebea2.worker.js.LICENSE.txt */\n(()=>{var ss={7:()=>{}},ws={};function Gs(us){var ns=ws[us];if(void 0!==ns)return ns.exports;var cs=ws[us]={exports:{}};return ss[us](cs,cs.exports,Gs),cs.exports}(()=>{var ss,ws=Object.getPrototypeOf?ss=>Object.getPrototypeOf(ss):ss=>ss.__proto__;Gs.t=function(us,ns){if(1&ns&&(us=this(us)),8&ns)return us;if("object"===typeof us&&us){if(4&ns&&us.__esModule)return us;if(16&ns&&"function"===typeof us.then)return us}var cs=Object.create(null);Gs.r(cs);var Es={};ss=ss||[null,ws({}),ws([]),ws(ws)];for(var Ks=2&ns&&us;"object"==typeof Ks&&!~ss.indexOf(Ks);Ks=ws(Ks))Object.getOwnPropertyNames(Ks).forEach((ss=>Es[ss]=()=>us[ss]));return Es.default=()=>us,Gs.d(cs,Es),cs}})(),Gs.d=(ss,ws)=>{for(var us in ws)Gs.o(ws,us)&&!Gs.o(ss,us)&&Object.defineProperty(ss,us,{enumerable:!0,get:ws[us]})},Gs.o=(ss,ws)=>Object.prototype.hasOwnProperty.call(ss,ws),Gs.r=ss=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ss,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ss,"__esModule",{value:!0})};const us="bloxdSessionReplayTails";const ns=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function cs(ss){return new Promise(((ws,Gs)=>{ss.onsuccess=()=>{ws(ss.result)},ss.onerror=()=>{Gs(ss.error)}}))}function Es(ss){return new Promise(((ws,Gs)=>{ss.oncomplete=()=>{ws()},ss.onerror=()=>{Gs(ss.error)},ss.onabort=()=>{var ws;Gs(null!==(ws=ss.error)&&void 0!==ws?ws:new Error("IndexedDB transaction aborted"))}}))}function Ks(ss){return IDBKeyRange.bound([ss],[ss,[]])}function bs(ss,ws){return IDBKeyRange.bound([ss,ws],[ss,ws,[]])}class os{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(ss){this.write(["recordings"],(ws=>{ws.objectStore("recordings").put(ss)}))}putVideoSequence(ss,ws,Gs){this.write(["recordings","videoSequences"],(us=>{us.objectStore("recordings").put(ss),us.objectStore("videoSequences").put({recordingId:ss.recordingId,segmentId:ws,sequence:Gs})}))}appendVideo(ss,ws){this.write(["videoHeaders","videoChunks"],(Gs=>{Gs.objectStore("videoHeaders").put(ss);const us=Gs.objectStore("videoChunks");for(const ss of ws)us.put(ss)}))}putVideoProgress(ss,ws){this.write(["videoProgress","videoChunks"],(Gs=>{if(Gs.objectStore("videoProgress").put(ss),ws>0){const{recordingId:us,segmentId:ns}=ss;Gs.objectStore("videoChunks").delete(IDBKeyRange.bound([us,ns,0],[us,ns,ws],!1,!0))}}))}removeVideoChunks(ss,ws){this.write(["videoChunks"],(Gs=>{Gs.objectStore("videoChunks").delete(bs(ss,ws))}))}removeVideo(ss,ws){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(Gs=>{Gs.objectStore("videoHeaders").delete([ss,ws]),Gs.objectStore("videoChunks").delete(bs(ss,ws)),Gs.objectStore("videoSequences").delete([ss,ws]),Gs.objectStore("videoProgress").delete([ss,ws])}))}putTelemetry(ss){this.write(["telemetry"],(ws=>{ws.objectStore("telemetry").put(ss)}))}removeTelemetry(ss,ws){this.write(["telemetry"],(Gs=>{Gs.objectStore("telemetry").delete([ss,ws])}))}putDom(ss){this.write(["dom"],(ws=>{ws.objectStore("dom").put(ss)}))}queueDom(ss,ws,Gs){this.write(["recordings","dom","domTail"],(us=>{us.objectStore("recordings").put(ss),us.objectStore("dom").put(ws),us.objectStore("domTail").delete(bs(ws.recordingId,Gs))}),(us=>{console.warn(`Session replay couldn\'t journal page recording chunk ${ws.sequence}; a closing tab may lose it.`,us),this.write(["recordings","domTail"],(us=>{us.objectStore("recordings").put(ss),us.objectStore("domTail").delete(bs(ws.recordingId,Gs))}))}))}putDomTail(ss){this.tailRecordings.add(ss.recordingId),this.write(["domTail"],(ws=>{ws.objectStore("domTail").put(ss)}))}removeDomTail(ss,ws){this.write(["domTail"],(Gs=>{Gs.objectStore("domTail").delete(bs(ss,ws))}))}removeDom(ss,ws){this.write(["dom"],(Gs=>{Gs.objectStore("dom").delete([ss,ws])}))}putTimeline(ss){this.write(["timeline"],(ws=>{ws.objectStore("timeline").put(ss)}))}removeTimeline(ss,ws){0!==ws.length&&this.write(["timeline"],(Gs=>{const us=Gs.objectStore("timeline");for(const ns of ws)us.delete([ss,ns])}))}async listRecordings(){const ss=await this.open();return await cs(ss.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(ss){const ws=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),Gs=Ks(ss.recordingId),us=ss=>cs(ws.objectStore(ss).getAll(Gs)),[ns,Es,bs,os,Zs,Us,Ps,xs]=await Promise.all([us("videoHeaders"),us("videoChunks"),us("videoSequences"),us("videoProgress"),us("telemetry"),us("dom"),us("domTail"),us("timeline")]);return{recording:ss,telemetry:Zs,dom:Us,domTails:Ps,timeline:xs,video:ns.map((ss=>{var ws,Gs,us;return{header:ss,sequence:null!==(ws=null===(Gs=bs.find((ws=>ws.segmentId===ss.segmentId)))||void 0===Gs?void 0:Gs.sequence)&&void 0!==ws?ws:null,progress:null!==(us=os.find((ws=>ws.segmentId===ss.segmentId)))&&void 0!==us?us:null,chunks:Es.filter((ws=>ws.segmentId===ss.segmentId))}}))}}async deleteRecording(ss){const ws=(await this.open()).transaction([...ns],"readwrite");ws.objectStore("recordings").delete(ss);for(const Gs of ns.slice(1))ws.objectStore(Gs).delete(Ks(ss));await Es(ws)}async forgetSent(ss,ws){const Gs=(await this.open()).transaction([...ns],"readwrite"),{recordingId:us}=ss;Gs.objectStore("recordings").put(ss);for(const ns of ws.videoSegmentIds)Gs.objectStore("videoHeaders").delete([us,ns]),Gs.objectStore("videoChunks").delete(bs(us,ns)),Gs.objectStore("videoSequences").delete([us,ns]),Gs.objectStore("videoProgress").delete([us,ns]);for(const ns of ws.telemetrySequences)Gs.objectStore("telemetry").delete([us,ns]);for(const ns of ws.domSequences)Gs.objectStore("dom").delete([us,ns]);for(const ns of ws.domTailChunks)Gs.objectStore("domTail").delete(bs(us,ns));for(const ns of ws.timelineUuids)Gs.objectStore("timeline").delete([us,ns]);await Es(Gs)}write(ss,ws){let Gs=arguments.length>2&&void 0!==arguments[2]?arguments[2]:ss=>{this.fail(ss)};if(this.failed)return;const us=us=>{try{var ns;const cs=us.transaction(ss,"readwrite");ws(cs),null===(ns=cs.commit)||void 0===ns||ns.call(cs),Es(cs).catch(Gs)}catch(cs){Gs(cs)}};null===this.db?this.open().then(us,(ss=>{this.fail(ss)})):us(this.db)}fail(ss){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",ss),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const ss=ss=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",ss)};try{const ws=this.db.transaction(["domTail"],"readwrite");for(const ss of this.tailRecordings)ws.objectStore("domTail").delete(Ks(ss));Es(ws).catch(ss)}catch(ws){ss(ws)}}open(){return this.opening??=new Promise(((ss,ws)=>{const Gs=indexedDB.open(us,5);Gs.onupgradeneeded=ss=>{const ws=Gs.result;ss.oldVersion<1&&(ws.createObjectStore("recordings",{keyPath:"recordingId"}),ws.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),ws.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),ws.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),ws.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),ss.oldVersion<2&&ws.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),ss.oldVersion<3&&ws.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),ss.oldVersion<4&&ws.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),ws.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let ns=!1;Gs.onblocked=()=>{ns=!0,ws(new Error("An older tab holds the upload journal at an earlier version"))},Gs.onsuccess=()=>{ns?Gs.result.close():(this.db=Gs.result,this.db.onversionchange=()=>{var ss;this.dropTails(),null===(ss=this.db)||void 0===ss||ss.close(),this.db=null,this.opening=null},ss(Gs.result))},Gs.onerror=()=>{ws(Gs.error)}})),this.opening}}const Zs=.56,Us=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:Zs},{fpsScale:.5,areaScale:Zs},{fpsScale:1/3,areaScale:Zs},{fpsScale:1/6,areaScale:Zs},{fpsScale:0,areaScale:Zs}];function Ps(ss,ws){const{maxFps:Gs,maxMacroblocks:us}=ss;return{maxFps:Math.max(Math.min(2,Gs),Math.round(Gs*ws.fpsScale)),maxMacroblocks:Math.max(Math.min(510,us),Math.floor(us*ws.areaScale))}}class xs{constructor(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Us.length-1;this.lowestLevel=ss,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return Us[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(ss){this.firstSampleMs??=ss.nowMs;const ws=null!==ss.pingMs&&ss.pingMs>300,Gs=ss.nowMs-this.firstSampleMs>=3e4;Gs&&(null!==ss.gameFps&&ss.gameFps<24||ws)?this.gameStrugglingSinceMs??=ss.nowMs:this.gameStrugglingSinceMs=null,Gs&&ss.encoderBackpressureDrops>0?this.backpressureSinceMs??=ss.nowMs:this.backpressureSinceMs=null;const us=null!==this.backpressureSinceMs&&ss.nowMs-this.backpressureSinceMs>=3e3,ns=us||null!==this.gameStrugglingSinceMs&&ss.nowMs-this.gameStrugglingSinceMs>=1e4,cs=this.steppedDownForGameFps?45:24,Es=0===ss.encoderBackpressureDrops&&!ws&&(null===ss.gameFps||ss.gameFps>=cs);return ns?(this.healthySinceMs=null,this.level<this.lowestLevel&&ss.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=ss.nowMs,this.lastChangeReason=us?"encoderBackpressure":ws?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):Es&&0!==this.level?(this.healthySinceMs??=ss.nowMs,ss.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=ss.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function qs(ss,ws){return ss.width===ws.width&&ss.height===ws.height}function ks(ss){return Math.max(2,2*Math.floor(ss/2))}function Qs(ss){return Math.ceil(ss.width/16)*Math.ceil(ss.height/16)}function Ms(ss,ws,Gs){const us=ss.bitrate*Qs(ws)/ss.maxMacroblocks;return Gs*Math.min(ss.bitrate,Math.max(ss.minBitrate,us/Gs))}class ls{constructor(ss){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/ss}setMaxFps(ss){const ws=1e3/ss;this.nextDueMs+=ws-this.intervalMs,this.intervalMs=ws}shouldKeep(ss){return!(ss<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=ss-this.nextDueMs>this.intervalMs?ss+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const Cs=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],ms=["variable","constant"],gs=["realtime","quality"],rs=["quality","realtime"];class Ds{constructor(){this.canvas=null,this.context=null}scale(ss,ws){if(ss.displayWidth===ws.width&&ss.displayHeight===ws.height)return ss;return this.contextFor(ws).drawImage(ss,0,0,ws.width,ws.height),new VideoFrame(this.canvas,{timestamp:ss.timestamp,alpha:"discard"})}contextFor(ss){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(ss.width,ss.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===ss.width&&this.canvas.height===ss.height||(this.canvas.width=ss.width,this.canvas.height=ss.height),this.context}}const ys=[...[.7,.6,.5,.42,.35].map((ss=>({width:640,quality:ss}))),{width:480,quality:.35},{width:360,quality:.35}],Fs=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class zs{constructor(ss,ws){this.steps=ss,this.targetBytes=ws,this.index=0}get step(){return this.steps[this.index]}record(ss){ss>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):ss<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class Os{constructor(ss){this.post=ss,this.full=new zs(ys,28e3),this.small=new zs(Fs,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(ss,ws){if(!(this.failed||this.encoding||ss.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=ss.timestamp;try{const Gs=Is(ss,ss.displayWidth,ss.displayHeight,this.full.step.width),us=Is(Gs,Gs.width,Gs.height,this.small.step.width);this.encoding=!0,this.encode(Gs,us,ws).finally((()=>{this.encoding=!1}))}catch(Gs){this.fail(Gs)}}}async encode(ss,ws,Gs){try{const[us,ns]=await Promise.all([ss.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),ws.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(us.size),this.small.record(ns.size);const cs=await us.arrayBuffer(),Es=ns.size<=8192?await ns.arrayBuffer():null;this.post({type:"still",bytes:cs,small:Es,atMs:Gs},null===Es?[cs]:[cs,Es])}catch(us){this.fail(us)}}fail(ss){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",ss)}}function Is(ss,ws,Gs,us){const ns=Math.min(us,ws),cs=Math.max(1,Math.round(Gs*ns/ws)),Es=new OffscreenCanvas(ns,cs),Ks=Es.getContext("2d");if(null===Ks)throw new Error("no 2D context");return Ks.drawImage(ss,0,0,ns,cs),Es}let es=Date.now()-performance.now();function Bs(){const ss=performance.now(),ws=Date.now();return Math.abs(ws-(ss+es))>20&&(es=ws-ss),ss+es}function Hs(ss){if(!ss)throw new Error("Assertion failed.")}const Ts=Math.PI/180,hs=(Math.PI,[1,0,0,0,1,0,0,0,1]),Ss=ss=>{const ws=ss*Ts,Gs=Math.round(Math.cos(ws)),us=Math.round(Math.sin(ws));return[Gs,us,0,-us,Gs,0,0,0,1]},ts=(ss,ws)=>[1,0,0,0,1,0,ss,ws,1],Rs=(ss,ws)=>{const Gs=new Array(9);for(let us=0;us<3;us++)for(let ns=0;ns<3;ns++)Gs[3*us+ns]=ss[3*us]*ws[ns]+ss[3*us+1]*ws[3+ns]+ss[3*us+2]*ws[6+ns];return Gs},Ws=ss=>ss&&ss[ss.length-1],Vs=ss=>ss>=0&&ss<2**32,Ls=ss=>{let ws=0;for(;0===ss.readBits(1)&&ws<32;)ws++;if(ws>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<ws)-1+ss.readBits(ws)},ps=ss=>{const ws=Ls(ss);return 0===(1&ws)?-(ws>>1):ws+1>>1},vs=ss=>ss.constructor===Uint8Array?ss:ArrayBuffer.isView(ss)?new Uint8Array(ss.buffer,ss.byteOffset,ss.byteLength):new Uint8Array(ss),Ys=ss=>ss.constructor===DataView?ss:ArrayBuffer.isView(ss)?new DataView(ss.buffer,ss.byteOffset,ss.byteLength):new DataView(ss),as="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const ws=new Uint8Array(3*ss.length);let Gs=0;for(let us=0;us<ss.length;us++){let ns=ss.charCodeAt(us);if(ns<128)ws[Gs++]=ns;else if(ns<2048)ws[Gs++]=192|ns>>6,ws[Gs++]=128|63&ns;else if(ns<55296||ns>57343)ws[Gs++]=224|ns>>12,ws[Gs++]=128|ns>>6&63,ws[Gs++]=128|63&ns;else{const cs=us+1<ss.length?ss.charCodeAt(us+1):0;ns<56320&&cs>=56320&&cs<=57343?(ns=65536+(ns-55296<<10)+(cs-56320),us++,ws[Gs++]=240|ns>>18,ws[Gs++]=128|ns>>12&63,ws[Gs++]=128|ns>>6&63,ws[Gs++]=128|63&ns):(ws[Gs++]=239,ws[Gs++]=191,ws[Gs++]=189)}}return ws.slice(0,Gs)}},fs=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new as),Ns={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},Xs={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},As={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},ds=ss=>!ss||null==ss.primaries&&null==ss.transfer&&null==ss.matrix&&null==ss.fullRange,is=ss=>ss instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&ss instanceof SharedArrayBuffer||ArrayBuffer.isView(ss);class sw{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let ss;const ws=new Promise((ws=>{let Gs=!1;ss=()=>{Gs||(ws(),this.pending--,Gs=!0)}})),Gs=this.currentPromise;return this.currentPromise=ws,this.pending++,await Gs,ss}}const ww=()=>{let ss,ws;return{promise:new Promise(((Gs,us)=>{ss=Gs,ws=us})),resolve:ss,reject:ws}},Gw=ss=>{throw new Error(`Unexpected value: ${ss}`)},uw=(ss,ws,Gs,us)=>{Gs>>>=0,Gs&=16777215,us?(ss.setUint8(ws,255&Gs),ss.setUint8(ws+1,Gs>>>8&255),ss.setUint8(ws+2,Gs>>>16&255)):(ss.setUint8(ws,Gs>>>16&255),ss.setUint8(ws+1,Gs>>>8&255),ss.setUint8(ws+2,255&Gs))},nw="und",Ew=ss=>{let ws=0;for(;0!==ss;)ss&=ss-1,ws++;return ws},Jw=/^[a-z]{3}$/,Kw=1e6*(1+Number.EPSILON);const jw=(async()=>{})().constructor,bw=ss=>ss instanceof jw||ss instanceof Promise||"function"===typeof ss?.then,ow=function*(ss){for(const ws in ss){const Gs=ss[ws];void 0!==Gs&&(yield{key:ws,value:Gs})}},Zw=ss=>"number"===typeof ss&&!Number.isNaN(ss),Uw=ss=>{Hs(Number.isInteger(ss.num)),Hs(Number.isInteger(ss.den)),Hs(0!==ss.den);let ws=Math.abs(ss.num),Gs=Math.abs(ss.den);for(;0!==Gs;){const ss=ws%Gs;ws=Gs,Gs=ss}const us=ws||1;return{num:ss.num/us,den:ss.den/us}};new Map,new Map;const Pw=ss=>Array.isArray(ss)?ss:[ss];class xw{constructor(){this._listeners=new Map}on(ss,ws,Gs){this._listeners.has(ss)||this._listeners.set(ss,new Set);const us={ko:ws,once:Gs?.once??!1};return this._listeners.get(ss).add(us),()=>{this._listeners.get(ss)?.delete(us)}}_emit(){for(var ss=arguments.length,ws=new Array(ss),Gs=0;Gs<ss;Gs++)ws[Gs]=arguments[Gs];const[us,ns]=ws,cs=this._listeners.get(us);if(cs)for(const Ks of cs){try{Ks.ko(ns)}catch(Es){console.error(Es)}Ks.once&&cs.delete(Ks)}}}const qw=ss=>null!==ss&&"object"===typeof ss&&Object.getPrototypeOf(ss)===Object.prototype&&Object.values(ss).every((ss=>"string"===typeof ss));class kw{constructor(ss,ws){if(this.data=ss,this.mimeType=ws,!(ss instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof ws)throw new TypeError("mimeType must be a string.")}}class Qw{constructor(ss,ws,Gs,us){if(this.data=ss,this.mimeType=ws,this.name=Gs,this.description=us,!(ss instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==ws&&"string"!==typeof ws)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==Gs&&"string"!==typeof Gs)throw new TypeError("name, when provided, must be a string.");if(void 0!==us&&"string"!==typeof us)throw new TypeError("description, when provided, must be a string.")}}class Mw{constructor(ss){this.bytes=ss,this.pos=0}seekToByte(ss){this.pos=8*ss}readBit(){const ss=Math.floor(this.pos/8),ws=this.bytes[ss]??0,Gs=7-(7&this.pos),us=(ws&1<<Gs)>>Gs;return this.pos++,us}readBits(ss){if(1===ss)return this.readBit();let ws=0;for(let Gs=0;Gs<ss;Gs++)ws<<=1,ws|=this.readBit();return ws}writeBits(ss,ws){const Gs=this.pos+ss;for(let us=this.pos;us<Gs;us++){const ss=Math.floor(us/8);let ns=this.bytes[ss];const cs=7-(7&us);ns&=~(1<<cs),ns|=(ws&1<<Gs-us-1)>>Gs-us-1<<cs,this.bytes[ss]=ns}this.pos=Gs}copyBits(ss,ws){let Gs=0;for(;Gs<ss-7;Gs+=8)this.writeBits(8,ws.readBits(8));const us=ss-Gs;us>0&&this.writeBits(us,ws.readBits(us))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const ss=this.pos/8,ws=this.bytes[ss]??0;return this.pos+=8,ws}skipBits(ss){this.pos+=ss}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const ss=new Mw(this.bytes);return ss.pos=this.pos,ss}}const lw=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Cw=[-1,1,2,3,4,5,6,8],mw=ss=>{const ws=5===ss.objectType||29===ss.objectType,Gs=29===ss.objectType,us=ws?ss.outputSampleRate/2:ss.outputSampleRate,ns=Gs?1:ss.outputNumberOfChannels,cs=Cw.indexOf(ns);if(-1===cs)throw new TypeError(`Unsupported number of channels: ${ss.outputNumberOfChannels}`);let Es=16;ss.objectType>=32&&(Es+=6),15===Dw(us)&&(Es+=24),ws&&(Es+=9,15===Dw(ss.outputSampleRate)&&(Es+=24));const Ks=Math.ceil(Es/8),bs=new Uint8Array(Ks),os=new Mw(bs);return gw(os,ss.objectType),rw(os,us),os.writeBits(4,cs),ws&&(rw(os,ss.outputSampleRate),gw(os,2)),os.writeBits(3,0),bs},gw=(ss,ws)=>{ws<32?ss.writeBits(5,ws):(ss.writeBits(5,31),ss.writeBits(6,ws-32))},rw=(ss,ws)=>{const Gs=Dw(ws);ss.writeBits(4,Gs),15===Gs&&ss.writeBits(24,ws)},Dw=ss=>{const ws=lw.indexOf(ss);return-1===ws?15:ws};var yw;!function(ss){ss[ss.Silent=0]="Silent",ss[ss.Errors=1]="Errors",ss[ss.Warnings=2]="Warnings",ss[ss.Info=3]="Info"}(yw||(yw={}));class Fw{constructor(){}static get level(){return Fw._level}static set level(ss){if(ss!==yw.Silent&&ss!==yw.Errors&&ss!==yw.Warnings&&ss!==yw.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");Fw._level=ss}static get _emitter(){return Fw._emitterInstance??=new xw}static on(ss,ws,Gs){return Fw._emitter.on(ss,ws,Gs)}static _error(){for(var ss=arguments.length,ws=new Array(ss),Gs=0;Gs<ss;Gs++)ws[Gs]=arguments[Gs];Fw._emitter._emit("error",ws),Fw._level>=yw.Errors&&console.error(...ws)}static _warn(){for(var ss=arguments.length,ws=new Array(ss),Gs=0;Gs<ss;Gs++)ws[Gs]=arguments[Gs];Fw._emitter._emit("warn",ws),Fw._level>=yw.Warnings&&console.warn(...ws)}static _info(){for(var ss=arguments.length,ws=new Array(ss),Gs=0;Gs<ss;Gs++)ws[Gs]=arguments[Gs];Fw._emitter._emit("info",ws),Fw._level>=yw.Info&&console.info(...ws)}}Fw._level=yw.Info,Fw._emitterInstance=null;const zw=[48e3,44100,32e3],Ow=[24e3,22050,16e3],Iw="Mediabunny v1.61.3";var ew,Bw;!function(ss){ss[ss.NON_IDR_SLICE=1]="NON_IDR_SLICE",ss[ss.SLICE_DPA=2]="SLICE_DPA",ss[ss.SLICE_DPB=3]="SLICE_DPB",ss[ss.SLICE_DPC=4]="SLICE_DPC",ss[ss.IDR=5]="IDR",ss[ss.SEI=6]="SEI",ss[ss.SPS=7]="SPS",ss[ss.PPS=8]="PPS",ss[ss.AUD=9]="AUD",ss[ss.SPS_EXT=13]="SPS_EXT"}(ew||(ew={})),function(ss){ss[ss.RASL_N=8]="RASL_N",ss[ss.RASL_R=9]="RASL_R",ss[ss.BLA_W_LP=16]="BLA_W_LP",ss[ss.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",ss[ss.VPS_NUT=32]="VPS_NUT",ss[ss.SPS_NUT=33]="SPS_NUT",ss[ss.PPS_NUT=34]="PPS_NUT",ss[ss.AUD_NUT=35]="AUD_NUT",ss[ss.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",ss[ss.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(Bw||(Bw={}));const Hw=function*(ss){let ws=0,Gs=-1;for(;ws<ss.length-2;){const us=ss.indexOf(0,ws);if(-1===us||us>=ss.length-2)break;ws=us;let ns=0;ws+3<ss.length&&0===ss[ws+1]&&0===ss[ws+2]&&1===ss[ws+3]?ns=4:0===ss[ws+1]&&1===ss[ws+2]&&(ns=3),0!==ns?(-1!==Gs&&ws>Gs&&(yield{offset:Gs,length:ws-Gs}),Gs=ws+ns,ws=Gs):ws++}-1!==Gs&&Gs<ss.length&&(yield{offset:Gs,length:ss.length-Gs})},Tw=ss=>31&ss,hw=ss=>{const ws=[],Gs=ss.length;for(let us=0;us<Gs;us++)us+2<Gs&&0===ss[us]&&0===ss[us+1]&&3===ss[us+2]?(ws.push(0,0),us+=2):ws.push(ss[us]);return new Uint8Array(ws)},Sw=(new Uint8Array([0,0,0,1]),(ss,ws)=>{const Gs=ss.reduce(((ss,Gs)=>ss+ws+Gs.byteLength),0),us=new Uint8Array(Gs);let ns=0;for(const cs of ss){const ss=new DataView(us.buffer,us.byteOffset,us.byteLength);switch(ws){case 1:ss.setUint8(ns,cs.byteLength);break;case 2:ss.setUint16(ns,cs.byteLength,!1);break;case 3:uw(ss,ns,cs.byteLength,!1);break;case 4:ss.setUint32(ns,cs.byteLength,!1)}ns+=ws,us.set(cs,ns),ns+=cs.byteLength}return us}),tw=ss=>{try{const ws=[],Gs=[],us=[];for(const Ks of Hw(ss)){const ns=ss.subarray(Ks.offset,Ks.offset+Ks.length),cs=Tw(ns[0]);cs===ew.SPS?ws.push(ns):cs===ew.PPS?Gs.push(ns):cs===ew.SPS_EXT&&us.push(ns)}if(0===ws.length)return null;if(0===Gs.length)return null;const ns=ws[0],cs=Ww(ns);Hs(null!==cs);const Es=100===cs.profileIdc||110===cs.profileIdc||122===cs.profileIdc||144===cs.profileIdc;return{configurationVersion:1,avcProfileIndication:cs.profileIdc,profileCompatibility:cs.constraintFlags,avcLevelIndication:cs.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:ws,pictureParameterSets:Gs,chromaFormat:Es?cs.chromaFormatIdc:null,bitDepthLumaMinus8:Es?cs.bitDepthLumaMinus8:null,bitDepthChromaMinus8:Es?cs.bitDepthChromaMinus8:null,sequenceParameterSetExt:Es?us:null}}catch(ws){return Fw._error("Error building AVC Decoder Configuration Record:",ws),null}},Rw={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},Ww=ss=>{try{const ws=hw(ss),Gs=new Mw(ws);Gs.skipBits(1),Gs.skipBits(2);if(7!==Gs.readBits(5))return null;const us=Gs.readAlignedByte(),ns=Gs.readAlignedByte(),cs=Gs.readAlignedByte();Ls(Gs);let Es=1,Ks=0,bs=0,os=0;if(100===us||110===us||122===us||244===us||44===us||83===us||86===us||118===us||128===us){Es=Ls(Gs),3===Es&&(os=Gs.readBits(1)),Ks=Ls(Gs),bs=Ls(Gs),Gs.skipBits(1);if(Gs.readBits(1))for(let ss=0;ss<(3!==Es?8:12);ss++){if(Gs.readBits(1)){const ws=ss<6?16:64;let us=8,ns=8;for(let ss=0;ss<ws;ss++){if(0!==ns){ns=(us+ps(Gs)+256)%256}us=0===ns?us:ns}}}}Ls(Gs);const Zs=Ls(Gs);if(0===Zs)Ls(Gs);else if(1===Zs){Gs.skipBits(1),ps(Gs),ps(Gs);const ss=Ls(Gs);for(let ws=0;ws<ss;ws++)ps(Gs)}Ls(Gs),Gs.skipBits(1);const Us=Ls(Gs),Ps=Ls(Gs),xs=16*(Us+1),qs=16*(Ps+1);let ks=xs,Qs=qs;const Ms=Gs.readBits(1);Ms||Gs.skipBits(1),Gs.skipBits(1);if(Gs.readBits(1)){const ss=Ls(Gs),ws=Ls(Gs),us=Ls(Gs),ns=Ls(Gs);let cs,Ks;if(0===(0===os?Es:0))cs=1,Ks=2-Ms;else{cs=3===Es?1:2,Ks=(1===Es?2:1)*(2-Ms)}ks-=cs*(ss+ws),Qs-=Ks*(us+ns)}let ls=2,Cs=2,ms=2,gs=0,rs={num:1,den:1},Ds=null,ys=null,Fs=null,zs=null;const Os=Gs.pos;if(Gs.readBits(1)){if(Gs.readBits(1)){const ss=Gs.readBits(8);if(255===ss)rs={num:Gs.readBits(16),den:Gs.readBits(16)};else{const ws=Rw[ss];ws&&(rs=ws)}}Gs.readBits(1)&&Gs.skipBits(1);if(Gs.readBits(1)){Gs.skipBits(3),gs=Gs.readBits(1);Gs.readBits(1)&&(ls=Gs.readBits(8),Cs=Gs.readBits(8),ms=Gs.readBits(8))}Gs.readBits(1)&&(Ls(Gs),Ls(Gs));Gs.readBits(1)&&(Gs.skipBits(32),Gs.skipBits(32),Gs.skipBits(1));const ss=Gs.readBits(1);ss&&Vw(Gs);const ws=Gs.readBits(1);ws&&Vw(Gs),(ss||ws)&&Gs.skipBits(1),Gs.skipBits(1),Fs=Gs.pos,zs=Gs.readBits(1),zs&&(Gs.skipBits(1),Ls(Gs),Ls(Gs),Ls(Gs),Ls(Gs),Ds=Ls(Gs),ys=Ls(Gs))}if(null===Ds){Hs(null===ys);if(44!==us&&86!==us&&100!==us&&110!==us&&122!==us&&244!==us||!(16&ns)){const ss=Us+1,ws=(2-Ms)*(Ps+1),Gs=MG.find((ss=>ss.level>=cs))??Ws(MG),us=Math.min(Math.floor(Gs.maxDpbMbs/(ss*ws)),16);Ds=us,ys=us}else Ds=0,ys=0}return Hs(null!==ys),{emulationUnpreventedBytes:ws,profileIdc:us,constraintFlags:ns,levelIdc:cs,frameMbsOnlyFlag:Ms,chromaFormatIdc:Es,bitDepthLumaMinus8:Ks,bitDepthChromaMinus8:bs,codedWidth:xs,codedHeight:qs,displayWidth:ks,displayHeight:Qs,pixelAspectRatio:rs,colourPrimaries:ls,matrixCoefficients:ms,transferCharacteristics:Cs,fullRangeFlag:gs,numReorderFrames:Ds,maxDecFrameBuffering:ys,vuiParametersFlagBitOffset:Os,bitstreamRestrictionFlagBitOffset:Fs,bitstreamRestrictionFlag:zs}}catch(ws){return Fw._error("Error parsing AVC SPS:",ws),null}},Vw=ss=>{const ws=Ls(ss);ss.skipBits(4),ss.skipBits(4);for(let Gs=0;Gs<=ws;Gs++)Ls(ss),Ls(ss),ss.skipBits(1);ss.skipBits(5),ss.skipBits(5),ss.skipBits(5),ss.skipBits(5)},Lw=ss=>ss>>1&63,pw=ss=>{try{const ws=[],Gs=[],us=[],ns=[];for(const bs of Hw(ss)){const cs=ss.subarray(bs.offset,bs.offset+bs.length),Es=Lw(cs[0]);Es===Bw.VPS_NUT?ws.push(cs):Es===Bw.SPS_NUT?Gs.push(cs):Es===Bw.PPS_NUT?us.push(cs):Es!==Bw.PREFIX_SEI_NUT&&Es!==Bw.SUFFIX_SEI_NUT||ns.push(cs)}if(0===Gs.length||0===us.length)return null;const cs=(ss=>{try{const ws=new Mw(hw(ss));ws.skipBits(16),ws.readBits(4);const Gs=ws.readBits(3),us=ws.readBits(1),{general_profile_space:ns,general_tier_flag:cs,general_profile_idc:Es,general_profile_compatibility_flags:Ks,general_constraint_indicator_flags:bs,general_level_idc:os}=vw(ws,Gs);Ls(ws);const Zs=Ls(ws);let Us=0;3===Zs&&(Us=ws.readBits(1));const Ps=Ls(ws),xs=Ls(ws);let qs=Ps,ks=xs;if(ws.readBits(1)){const ss=Ls(ws),Gs=Ls(ws),us=Ls(ws),ns=Ls(ws);let cs=1,Es=1;const Ks=0===Us?Zs:0;1===Ks?(cs=2,Es=2):2===Ks&&(cs=2,Es=1),qs-=(ss+Gs)*cs,ks-=(us+ns)*Es}const Qs=Ls(ws),Ms=Ls(ws);Ls(ws);const ls=ws.readBits(1);let Cs=0;for(let ss=ls?0:Gs;ss<=Gs;ss++)Ls(ws),Cs=Ls(ws),Ls(ws);Ls(ws),Ls(ws),Ls(ws),Ls(ws),Ls(ws),Ls(ws),ws.readBits(1)&&ws.readBits(1)&&Yw(ws),ws.skipBits(1),ws.skipBits(1),ws.readBits(1)&&(ws.skipBits(4),ws.skipBits(4),Ls(ws),Ls(ws),ws.skipBits(1));const ms=Ls(ws);if(aw(ws,ms),ws.readBits(1)){const ss=Ls(ws);for(let Gs=0;Gs<ss;Gs++)Ls(ws),ws.skipBits(1)}ws.skipBits(1),ws.skipBits(1);let gs=2,rs=2,Ds=2,ys=0,Fs=0,zs={num:1,den:1};if(ws.readBits(1)){const ss=Nw(ws,Gs);zs=ss.pixelAspectRatio,gs=ss.colourPrimaries,rs=ss.transferCharacteristics,Ds=ss.matrixCoefficients,ys=ss.fullRangeFlag,Fs=ss.minSpatialSegmentationIdc}return{displayWidth:qs,displayHeight:ks,pixelAspectRatio:zs,colourPrimaries:gs,transferCharacteristics:rs,matrixCoefficients:Ds,fullRangeFlag:ys,maxDecFrameBuffering:Cs+1,spsMaxSubLayersMinus1:Gs,spsTemporalIdNestingFlag:us,generalProfileSpace:ns,generalTierFlag:cs,generalProfileIdc:Es,generalProfileCompatibilityFlags:Ks,generalConstraintIndicatorFlags:bs,generalLevelIdc:os,chromaFormatIdc:Zs,bitDepthLumaMinus8:Qs,bitDepthChromaMinus8:Ms,minSpatialSegmentationIdc:Fs}}catch(ws){return Fw._error("Error parsing HEVC SPS:",ws),null}})(Gs[0]);if(!cs)return null;let Es=0;if(us.length>0){const ss=us[0],ws=new Mw(hw(ss));ws.skipBits(16),Ls(ws),Ls(ws),ws.skipBits(1),ws.skipBits(1),ws.skipBits(3),ws.skipBits(1),ws.skipBits(1),Ls(ws),Ls(ws),ps(ws),ws.skipBits(1),ws.skipBits(1),ws.readBits(1)&&Ls(ws),ps(ws),ps(ws),ws.skipBits(1),ws.skipBits(1),ws.skipBits(1),ws.skipBits(1);const Gs=ws.readBits(1),ns=ws.readBits(1);Es=Gs||ns?Gs&&!ns?2:!Gs&&ns?3:0:0}const Ks=[...ws.length?[{arrayCompleteness:1,nalUnitType:Bw.VPS_NUT,nalUnits:ws}]:[],...Gs.length?[{arrayCompleteness:1,nalUnitType:Bw.SPS_NUT,nalUnits:Gs}]:[],...us.length?[{arrayCompleteness:1,nalUnitType:Bw.PPS_NUT,nalUnits:us}]:[],...ns.length?[{arrayCompleteness:1,nalUnitType:Lw(ns[0][0]),nalUnits:ns}]:[]];return{configurationVersion:1,generalProfileSpace:cs.generalProfileSpace,generalTierFlag:cs.generalTierFlag,generalProfileIdc:cs.generalProfileIdc,generalProfileCompatibilityFlags:cs.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:cs.generalConstraintIndicatorFlags,generalLevelIdc:cs.generalLevelIdc,minSpatialSegmentationIdc:cs.minSpatialSegmentationIdc,parallelismType:Es,chromaFormatIdc:cs.chromaFormatIdc,bitDepthLumaMinus8:cs.bitDepthLumaMinus8,bitDepthChromaMinus8:cs.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:cs.spsMaxSubLayersMinus1+1,temporalIdNested:cs.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:Ks}}catch(ws){return Fw._error("Error building HEVC Decoder Configuration Record:",ws),null}},vw=(ss,ws)=>{const Gs=ss.readBits(2),us=ss.readBits(1),ns=ss.readBits(5);let cs=0;for(let Zs=0;Zs<32;Zs++)cs=cs<<1|ss.readBits(1);const Es=new Uint8Array(6);for(let Zs=0;Zs<6;Zs++)Es[Zs]=ss.readBits(8);const Ks=ss.readBits(8),bs=[],os=[];for(let Zs=0;Zs<ws;Zs++)bs.push(ss.readBits(1)),os.push(ss.readBits(1));if(ws>0)for(let Zs=ws;Zs<8;Zs++)ss.skipBits(2);for(let Zs=0;Zs<ws;Zs++)bs[Zs]&&ss.skipBits(88),os[Zs]&&ss.skipBits(8);return{general_profile_space:Gs,general_tier_flag:us,general_profile_idc:ns,general_profile_compatibility_flags:cs,general_constraint_indicator_flags:Es,general_level_idc:Ks}},Yw=ss=>{for(let ws=0;ws<4;ws++)for(let Gs=0;Gs<(3===ws?2:6);Gs++){if(ss.readBits(1)){const Gs=Math.min(64,1<<4+(ws<<1));ws>1&&ps(ss);for(let ws=0;ws<Gs;ws++)ps(ss)}else Ls(ss)}},aw=(ss,ws)=>{const Gs=[];for(let us=0;us<ws;us++)Gs[us]=fw(ss,us,ws,Gs)},fw=(ss,ws,Gs,us)=>{let ns=0,cs=0,Es=0;if(0!==ws&&(cs=ss.readBits(1)),cs){if(ws===Gs){Es=ws-(Ls(ss)+1)}else Es=ws-1;ss.readBits(1),Ls(ss);const cs=us[Es]??0;for(let ws=0;ws<=cs;ws++){ss.readBits(1)||ss.readBits(1)}ns=us[Es]}else{const ws=Ls(ss),Gs=Ls(ss);for(let us=0;us<ws;us++)Ls(ss),ss.readBits(1);for(let us=0;us<Gs;us++)Ls(ss),ss.readBits(1);ns=ws+Gs}return ns},Nw=(ss,ws)=>{let Gs=2,us=2,ns=2,cs=0,Es=0,Ks={num:1,den:1};if(ss.readBits(1)){const ws=ss.readBits(8);if(255===ws)Ks={num:ss.readBits(16),den:ss.readBits(16)};else{const ss=Rw[ws];ss&&(Ks=ss)}}return ss.readBits(1)&&ss.readBits(1),ss.readBits(1)&&(ss.readBits(3),cs=ss.readBits(1),ss.readBits(1)&&(Gs=ss.readBits(8),us=ss.readBits(8),ns=ss.readBits(8))),ss.readBits(1)&&(Ls(ss),Ls(ss)),ss.readBits(1),ss.readBits(1),ss.readBits(1),ss.readBits(1)&&(Ls(ss),Ls(ss),Ls(ss),Ls(ss)),ss.readBits(1)&&(ss.readBits(32),ss.readBits(32),ss.readBits(1)&&Ls(ss),ss.readBits(1)&&Xw(ss,!0,ws)),ss.readBits(1)&&(ss.readBits(1),ss.readBits(1),ss.readBits(1),Es=Ls(ss),Ls(ss),Ls(ss),Ls(ss),Ls(ss)),{pixelAspectRatio:Ks,colourPrimaries:Gs,transferCharacteristics:us,matrixCoefficients:ns,fullRangeFlag:cs,minSpatialSegmentationIdc:Es}},Xw=(ss,ws,Gs)=>{let us=!1,ns=!1,cs=!1;ws&&(us=1===ss.readBits(1),ns=1===ss.readBits(1),(us||ns)&&(cs=1===ss.readBits(1),cs&&(ss.readBits(8),ss.readBits(5),ss.readBits(1),ss.readBits(5)),ss.readBits(4),ss.readBits(4),cs&&ss.readBits(4),ss.readBits(5),ss.readBits(5),ss.readBits(5)));for(let Es=0;Es<=Gs;Es++){let ws=!0;1===ss.readBits(1)||(ws=1===ss.readBits(1));let Gs=!1;ws?Ls(ss):Gs=1===ss.readBits(1);let Es=1;if(!Gs){Es=Ls(ss)+1}us&&Aw(ss,Es,cs),ns&&Aw(ss,Es,cs)}},Aw=(ss,ws,Gs)=>{for(let us=0;us<ws;us++)Ls(ss),Ls(ss),Gs&&(Ls(ss),Ls(ss)),ss.readBits(1)};var dw;!function(ss){ss[ss.audAllowed=0]="audAllowed",ss[ss.beforeFirstVcl=1]="beforeFirstVcl",ss[ss.afterFirstVcl=2]="afterFirstVcl",ss[ss.eoBitstreamAllowed=3]="eoBitstreamAllowed",ss[ss.noMoreDataAllowed=4]="noMoreDataAllowed"}(dw||(dw={}));const iw=ss=>{const ws=Ys(ss),Gs=ws.getUint8(9),us=ws.getUint16(10,!0),ns=ws.getUint32(12,!0),cs=ws.getInt16(16,!0),Es=ws.getUint8(18);let Ks=null;return Es&&(Ks=ss.subarray(19,21+Gs)),{outputChannelCount:Gs,preSkip:us,inputSampleRate:ns,outputGain:cs,channelMappingFamily:Es,channelMappingTable:Ks}};var sG;!function(ss){ss[ss.STREAMINFO=0]="STREAMINFO",ss[ss.VORBIS_COMMENT=4]="VORBIS_COMMENT",ss[ss.PICTURE=6]="PICTURE"}(sG||(sG={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const wG=[1,2,3,6],GG=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],uG=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],nG=[16,16,20,20,0,24,24,0],cG=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],EG=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],JG=[32e3,44100,48e3,0],KG=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],jG=[512,1024,2048,4096],bG=ss=>{const ws=oG(ss),Gs=Ys(ss);let us=ws?4*Math.ceil(ws.frameSize/4):0,ns=null;for(;us+4<=ss.length&&1683496997===Gs.getUint32(us);){const ws=ZG(ss.subarray(us));if(!ws)break;ns??=ws,us+=ws.frameSize}if(ws)return{frameSize:ns?us:ws.frameSize,sampleRate:ws.sampleRate,numberOfChannels:ws.numberOfChannels,sampleCount:ws.sampleCount,channelLayout:ws.channelLayout,pcmResolution:ws.pcmResolution,bitRate:ws.bitRate,core:ws,hasExtensions:null!==ns};if(!ns?.asset)return null;const{asset:cs}=ns;return{frameSize:us,sampleRate:cs.sampleRate,numberOfChannels:cs.numberOfChannels,sampleCount:cs.sampleCount,channelLayout:cs.channelLayout,pcmResolution:cs.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},oG=ss=>{if(ss.length<18)return null;if(127!==ss[0]||254!==ss[1]||128!==ss[2]||1!==ss[3])return null;const ws=new Mw(ss);if(ws.skipBits(32),ws.skipBits(1),31!==ws.readBits(5))return null;const Gs=ws.readBits(1),us=ws.readBits(7)+1;if(us%8!==0)return null;const ns=ws.readBits(14)+1;if(ns<96)return null;const cs=ws.readBits(6);if(cs>=cG.length)return null;const Es=GG[ws.readBits(4)];if(0===Es)return null;const Ks=uG[ws.readBits(5)];if(0!==ws.readBits(1))return null;ws.skipBits(4),ws.skipBits(5);const bs=ws.readBits(2);if(3===bs)return null;ws.skipBits(1),Gs&&ws.skipBits(16),ws.skipBits(7);const os=nG[ws.readBits(3)];if(0===os)return null;const Zs=0!==bs;return{frameSize:ns,sampleRate:Es,numberOfChannels:cG[cs]+(Zs?1:0),sampleCount:32*us,channelLayout:EG[cs]|(Zs?8:0),amode:cs,lfePresent:Zs,bitRate:Ks,pcmResolution:os}},ZG=ss=>{if(ss.length<10)return null;if(100!==ss[0]||88!==ss[1]||32!==ss[2]||37!==ss[3])return null;const ws=new Mw(ss);ws.skipBits(32),ws.skipBits(8);const Gs=ws.readBits(2),us=ws.readBits(1),ns=8+4*us,cs=16+4*us;ws.skipBits(ns);const Es=ws.readBits(cs)+1,Ks={frameSize:Es,asset:null};if(!ws.readBits(1))return Ks;const bs=JG[ws.readBits(2)],os=512*(ws.readBits(3)+1);ws.readBits(1)&&ws.skipBits(36);const Zs=ws.readBits(3)+1,Us=ws.readBits(3)+1,Ps=[];for(let Ms=0;Ms<Zs;Ms++)Ps.push(ws.readBits(Gs+1));for(const Ms of Ps)ws.skipBits(8*Ew(Ms));if(ws.readBits(1)){ws.skipBits(2);const ss=ws.readBits(2)+1<<2,Gs=ws.readBits(2)+1;ws.skipBits(Gs*ss)}for(let Ms=0;Ms<Us;Ms++)ws.skipBits(cs);ws.skipBits(9),ws.skipBits(3),ws.readBits(1)&&ws.skipBits(4),ws.readBits(1)&&ws.skipBits(24),ws.readBits(1)&&ws.skipBits(8*(ws.readBits(10)+1));const xs=ws.readBits(5)+1,qs=KG[ws.readBits(4)],ks=ws.readBits(8)+1;let Qs=0;if(ws.readBits(1)&&(ks>2&&ws.skipBits(1),ks>6&&ws.skipBits(1),ws.readBits(1))){const ss=ws.readBits(2)+1<<2;Qs=ws.readBits(ss)}return 0===bs||ws.getBitsLeft()<0?Ks:{frameSize:Es,asset:{sampleRate:qs,numberOfChannels:ks,sampleCount:Math.round(os*qs/bs),channelLayout:Qs,pcmResolution:xs}}},UG=ss=>{const ws=new Uint8Array(20),Gs=Ys(ws);Gs.setUint32(0,ss.sampleRate),Gs.setUint32(4,ss.bitRate),Gs.setUint32(8,ss.bitRate),ws[12]=ss.pcmResolution;const us=ss.core&&!ss.hasExtensions?1:0,ns=new Mw(ws);return ns.seekToByte(13),ns.writeBits(2,Math.max(jG.indexOf(ss.sampleCount),0)),ns.writeBits(5,us),ns.writeBits(1,ss.core?.lfePresent?1:0),ns.writeBits(6,ss.core?.amode??0),ns.writeBits(14,ss.core?ss.core.frameSize-1:0),ns.writeBits(1,0),ns.writeBits(3,0),ns.writeBits(16,ss.channelLayout),ns.writeBits(1,0),ns.writeBits(1,0),ns.writeBits(1,0),ns.writeBits(5,0),ws},PG=["avc","hevc","vp9","av1","vp8","prores"],xG=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],qG=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],kG=[...qG,...xG],QG=["webvtt"],MG=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],lG=["ap4x","ap4h","apch","apcn","apcs","apco"],CG=["dtsc","dtsh","dtsl","dtse"],mG=ss=>{const ws=ss.split("."),Gs=Number(ws[1]),us=ws[2],ns=(Gs<<5)+Number(us.slice(0,-1)),cs="H"===us.slice(-1)?1:0,Es=Number(ws[3]);return[129,ns,(cs<<7)+((8===Es?0:1)<<6)+((12===Es?1:0)<<5)+((ws[4]?Number(ws[4]):0)<<4)+((ws[5]?Number(ws[5][0]):1)<<3)+((ws[5]?Number(ws[5][1]):1)<<2)+(ws[5]?Number(ws[5][2]):0),0]},gG=/^pcm-([usf])(\\d+)(be)?$/,rG=ss=>{if(Hs(xG.includes(ss)),"ulaw"===ss)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===ss)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const ws=gG.exec(ss);let Gs;Hs(ws),Gs="u"===ws[1]?"unsigned":"s"===ws[1]?"signed":"float";return{dataType:Gs,sampleSize:Number(ws[2])/8,littleEndian:"be"!==ws[3],silentValue:"pcm-u8"===ss?128:0}},DG=ss=>ss.startsWith("avc1")||ss.startsWith("avc3")?"avc":ss.startsWith("hev1")||ss.startsWith("hvc1")?"hevc":"vp8"===ss?"vp8":ss.startsWith("vp09")?"vp9":ss.startsWith("av01")?"av1":lG.includes(ss)?"prores":"mp3"===ss||"mp4a.69"===ss||"mp4a.6B"===ss||"mp4a.6b"===ss||"mp4a.40.34"===ss?"mp3":ss.startsWith("mp4a.40.")||"mp4a.67"===ss?"aac":"opus"===ss||"Opus"===ss?"opus":"vorbis"===ss?"vorbis":"flac"===ss?"flac":"ac-3"===ss||"ac3"===ss?"ac3":"ec-3"===ss||"eac3"===ss?"eac3":CG.includes(ss)?"dts":"ulaw"===ss?"ulaw":"alaw"===ss?"alaw":gG.test(ss)?ss:"webvtt"===ss?"webvtt":null,yG=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...lG],FG=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,zG=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,OG=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,IG=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,eG=(ss,ws)=>{if(!ss)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof ss)throw new TypeError("Video chunk metadata must be an object.");if(!ss.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof ss.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof ss.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!yG.some((ws=>ss.decoderConfig.codec.startsWith(ws))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ss.decoderConfig.codedWidth)||ss.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(ss.decoderConfig.codedHeight)||ss.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==ss.decoderConfig.displayAspectWidth&&(!Number.isInteger(ss.decoderConfig.displayAspectWidth)||ss.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==ss.decoderConfig.displayAspectHeight&&(!Number.isInteger(ss.decoderConfig.displayAspectHeight)||ss.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==ss.decoderConfig.displayAspectWidth!==(void 0!==ss.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==ss.decoderConfig.description&&!is(ss.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==ss.decoderConfig.colorSpace){const{colorSpace:ws}=ss.decoderConfig;if("object"!==typeof ws)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const Gs=Object.keys(Ns);if(null!=ws.primaries&&!Gs.includes(ws.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Gs.join(", ")}.`);const us=Object.keys(Xs);if(null!=ws.transfer&&!us.includes(ws.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${us.join(", ")}.`);const ns=Object.keys(As);if(null!=ws.matrix&&!ns.includes(ws.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${ns.join(", ")}.`);if(null!=ws.fullRange&&"boolean"!==typeof ws.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(ss.decoderConfig.codec.startsWith("avc1")||ss.decoderConfig.codec.startsWith("avc3")){if(!FG.test(ss.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(ss.decoderConfig.codec.startsWith("hev1")||ss.decoderConfig.codec.startsWith("hvc1")){if(!zG.test(ss.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(ss.decoderConfig.codec.startsWith("vp8")){if("vp8"!==ss.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(ss.decoderConfig.codec.startsWith("vp09")){if(!OG.test(ss.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(ss.decoderConfig.codec.startsWith("av01")){if(!IG.test(ss.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(lG.some((ws=>ss.decoderConfig.codec.startsWith(ws)))&&!lG.some((ws=>ss.decoderConfig.codec===ws)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${lG.join(", ")}.`);if(null!==ws&&DG(ss.decoderConfig.codec)!==ws)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${ss.decoderConfig.codec}\' does not fit to the track codec \'${ws}\'.`)},BG=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],HG=(ss,ws)=>{if(!ss)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof ss)throw new TypeError("Audio chunk metadata must be an object.");if(!ss.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof ss.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof ss.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!BG.some((ws=>ss.decoderConfig.codec.startsWith(ws))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ss.decoderConfig.sampleRate)||ss.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(ss.decoderConfig.numberOfChannels)||ss.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==ss.decoderConfig.description&&!is(ss.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(ss.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==ss.decoderConfig.codec&&"mp4a.6B"!==ss.decoderConfig.codec&&"mp4a.6b"!==ss.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(ss.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(ss.decoderConfig.codec.startsWith("mp3")||ss.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==ss.decoderConfig.codec&&"mp4a.69"!==ss.decoderConfig.codec&&"mp4a.6B"!==ss.decoderConfig.codec&&"mp4a.6b"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(ss.decoderConfig.codec.startsWith("opus")){if("opus"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(ss.decoderConfig.description&&ss.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(ss.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!ss.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(ss.decoderConfig.codec.startsWith("flac")){if("flac"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const ws=42;if(!ss.decoderConfig.description||ss.decoderConfig.description.byteLength<ws)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(ss.decoderConfig.codec.startsWith("ac-3")||ss.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(ss.decoderConfig.codec.startsWith("ec-3")||ss.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(ss.decoderConfig.codec.startsWith("dts")){if(!CG.includes(ss.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${CG.join(", ")}.`)}else if((ss.decoderConfig.codec.startsWith("pcm")||ss.decoderConfig.codec.startsWith("ulaw")||ss.decoderConfig.codec.startsWith("alaw"))&&!xG.includes(ss.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${xG.join(", ")}).`);if(null!==ws&&DG(ss.decoderConfig.codec)!==ws)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${ss.decoderConfig.codec}\' does not fit to the track codec \'${ws}\'.`)},TG=ss=>{if(!ss)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof ss)throw new TypeError("Subtitle metadata must be an object.");if(!ss.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof ss.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof ss.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var hG;!function(ss){ss[ss.FrameCount=1]="FrameCount",ss[ss.FileSize=2]="FileSize",ss[ss.Toc=4]="Toc"}(hG||(hG={}));class SG{constructor(ss,ws,Gs,us,ns){this.bytes=ss,this.view=ws,this.offset=Gs,this.start=us,this.end=ns,this.bufferPos=us-Gs}static tempFromBytes(ss){return new SG(ss,Ys(ss),0,0,ss.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(ss){this.bufferPos=ss-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(ss){this.bufferPos+=ss}slice(ss){let ws=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-ss;if(ss<this.start||ss+ws>this.end)throw new RangeError("Slicing outside of original slice.");return new SG(this.bytes,this.view,this.offset,ss,ss+ws)}}const tG=(ss,ws)=>{if(ss.filePos<ss.start||ss.filePos+ws>ss.end)throw new RangeError(`Tried reading [${ss.filePos}, ${ss.filePos+ws}), but slice is [${ss.start}, ${ss.end}). This is likely an internal error, please report it alongside the file that caused it.`)},RG=(ss,ws)=>{tG(ss,ws);const Gs=ss.bytes.subarray(ss.bufferPos,ss.bufferPos+ws);return ss.bufferPos+=ws,Gs};var WG,VG;!function(ss){ss[ss.Unsynchronisation=128]="Unsynchronisation",ss[ss.ExtendedHeader=64]="ExtendedHeader",ss[ss.ExperimentalIndicator=32]="ExperimentalIndicator",ss[ss.Footer=16]="Footer"}(WG||(WG={})),function(ss){ss[ss.ISO_8859_1=0]="ISO_8859_1",ss[ss.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",ss[ss.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",ss[ss.UTF_8=3]="UTF_8"}(VG||(VG={}));class LG{constructor(ss){this.mutex=new sw,this.trackTimestampInfo=new WeakMap,this.output=ss}onTrackClose(ss){}validateTimestamp(ss,ws,Gs){let us=this.trackTimestampInfo.get(ss);if(us){if(Gs&&(us.maxTimestampBeforeLastKeyPacket=us.maxTimestamp),null!==us.maxTimestampBeforeLastKeyPacket&&ws<us.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${ws}s, but largest timestamp is ${us.maxTimestampBeforeLastKeyPacket}s.`);us.maxTimestamp=Math.max(us.maxTimestamp,ws)}else{if(!Gs)throw new Error("First packet must be a key packet.");us={maxTimestamp:ws,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(ss,us)}}}const pG=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const vG=ss=>{const ws=Math.floor(ss/36e5),Gs=Math.floor(ss%36e5/6e4),us=Math.floor(ss%6e4/1e3),ns=ss%1e3;return ws.toString().padStart(2,"0")+":"+Gs.toString().padStart(2,"0")+":"+us.toString().padStart(2,"0")+"."+ns.toString().padStart(3,"0")};class YG{constructor(ss){this.writer=ss,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(ss){this.helperView.setUint32(0,ss,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(ss){this.helperView.setUint32(0,Math.floor(ss/2**32),!1),this.helperView.setUint32(4,ss,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(ss){for(let ws=0;ws<ss.length;ws++)this.helperView.setUint8(ws%8,ss.charCodeAt(ws)),ws%8===7&&this.writer.write(this.helper);ss.length%8!==0&&this.writer.write(this.helper.subarray(0,ss.length%8))}writeBox(ss){if(this.offsets.set(ss,this.writer.getPos()),ss.contents&&!ss.children)this.writeBoxHeader(ss,ss.size??ss.contents.byteLength+8),this.writer.write(ss.contents);else{const ws=this.writer.getPos();if(this.writeBoxHeader(ss,0),ss.contents&&this.writer.write(ss.contents),ss.children)for(const ns of ss.children)ns&&this.writeBox(ns);const Gs=this.writer.getPos(),us=ss.size??Gs-ws;this.writer.seek(ws),this.writeBoxHeader(ss,us),this.writer.seek(Gs)}}writeBoxHeader(ss,ws){this.writeU32(ss.largeSize?1:ws),this.writeAscii(ss.type),ss.largeSize&&this.writeU64(ws)}measureBoxHeader(ss){return 8+(ss.largeSize?8:0)}patchBox(ss){const ws=this.offsets.get(ss);Hs(void 0!==ws);const Gs=this.writer.getPos();this.writer.seek(ws),this.writeBox(ss),this.writer.seek(Gs)}measureBox(ss){if(ss.contents&&!ss.children){return this.measureBoxHeader(ss)+ss.contents.byteLength}{let ws=this.measureBoxHeader(ss);if(ss.contents&&(ws+=ss.contents.byteLength),ss.children)for(const Gs of ss.children)Gs&&(ws+=this.measureBox(Gs));return ws}}}const aG=new Uint8Array(8),fG=new DataView(aG.buffer),NG=ss=>[(ss%256+256)%256],XG=ss=>(fG.setUint16(0,ss,!1),[aG[0],aG[1]]),AG=ss=>(fG.setInt16(0,ss,!1),[aG[0],aG[1]]),dG=ss=>(fG.setUint32(0,ss,!1),[aG[1],aG[2],aG[3]]),iG=ss=>(fG.setUint32(0,ss,!1),[aG[0],aG[1],aG[2],aG[3]]),su=ss=>(fG.setInt32(0,ss,!1),[aG[0],aG[1],aG[2],aG[3]]),wu=ss=>(fG.setUint32(0,Math.floor(ss/2**32),!1),fG.setUint32(4,ss,!1),[aG[0],aG[1],aG[2],aG[3],aG[4],aG[5],aG[6],aG[7]]),Gu=ss=>(fG.setInt32(0,Math.floor(ss/2**32),!1),fG.setUint32(4,ss,!1),[aG[0],aG[1],aG[2],aG[3],aG[4],aG[5],aG[6],aG[7]]),uu=ss=>(fG.setInt16(0,256*ss,!1),[aG[0],aG[1]]),nu=ss=>(fG.setInt32(0,65536*ss,!1),[aG[0],aG[1],aG[2],aG[3]]),cu=ss=>(fG.setInt32(0,2**30*ss,!1),[aG[0],aG[1],aG[2],aG[3]]),Eu=(ss,ws)=>{const Gs=[];let us=ss;do{let ss=127&us;us>>=7,Gs.length>0&&(ss|=128),Gs.push(ss),void 0!==ws&&ws--}while(us>0||ws);return Gs.reverse()},Ju=function(ss){let ws=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const Gs=Array(ss.length).fill(null).map(((ws,Gs)=>ss.charCodeAt(Gs)));return ws&&Gs.push(0),Gs},Ku=ss=>[nu(ss[0]),nu(ss[1]),cu(ss[2]),nu(ss[3]),nu(ss[4]),cu(ss[5]),nu(ss[6]),nu(ss[7]),cu(ss[8])],ju=(ss,ws,Gs)=>({type:ss,contents:ws&&new Uint8Array(ws.flat(10)),children:Gs}),bu=(ss,ws,Gs,us,ns)=>ju(ss,[NG(ws),dG(Gs),us??[]],ns),ou=()=>ju("styp",[Ju("iso5"),iG(0),Ju("iso5"),Ju("iso6"),Ju("mp41"),Ju("cmfc"),Ju("dash")]),Zu=(ss,ws)=>{const Gs=Math.max(0,ss.minWrittenTimestamp);let us=Math.max(0,ss.maxWrittenEndTimestamp-Gs);return Number.isFinite(us)||(us=0),bu("sidx",1,0,[iG(1),iG(vn),wu(an(Gs,vn)),wu(0),XG(0),XG(1),iG(2147483647&ws),iG(an(us,vn)),iG(0)])},Uu=ss=>({type:"mdat",largeSize:ss}),Pu=ss=>ju("moov",void 0,[xu(ss.creationTime,ss.trackDatas),...ss.trackDatas.map((ws=>qu(ws,ss.creationTime))),ss.isFragmented?un(ss.trackDatas):null,Qn(ss)]),xu=(ss,ws)=>{const Gs=Math.max(0,...ws.map((ss=>Math.max(0,an(fn(ss),vn)+an(ss.startTimestampOffset??0,vn))))),us=Math.max(0,...ws.map((ss=>ss.track.id)))+1,ns=!Vs(ss)||!Vs(Gs),cs=ns?wu:iG;return bu("mvhd",+ns,0,[cs(ss),cs(ss),iG(vn),cs(Gs),nu(1),uu(1),Array(10).fill(0),Ku(hs),Array(24).fill(0),iG(us)])},qu=(ss,ws)=>{const Gs=Yn(ss),us=null!==ss.startTimestampOffset&&0!==ss.startTimestampOffset;return ju("trak",void 0,[ku(ss,ws),us?Qu(ss):null,Mu(ss,ws),void 0!==Gs.name?ju("udta",void 0,[ju("name",[...fs.encode(Gs.name)])]):null])},ku=(ss,ws)=>{const Gs=Math.max(0,an(fn(ss),vn)+an(ss.startTimestampOffset??0,vn)),us=!Vs(ws)||!Vs(Gs),ns=us?wu:iG;let cs;if("video"===ss.type&&ss.track.metadata.transformationMatrix)cs=ss.track.metadata.transformationMatrix;else if("video"===ss.type){const{rotation:ws,flip:Gs}=ss.track.metadata;cs=((ss,ws,Gs)=>{const[us,ns,,cs,Es]=ss,Ks=Math.abs(us)*ws+Math.abs(cs)*Gs,bs=Math.abs(ns)*ws+Math.abs(Es)*Gs;return Rs(Rs(ts(-ws/2,-Gs/2),ss),ts(Ks/2,bs/2))})(Rs(Ss(ws??0),[Gs?-1:1,0,0,0,1,0,0,0,1]),ss.info.width,ss.info.height)}else cs=hs;let Es=2;!1!==ss.track.metadata.disposition?.default&&(Es|=1);const Ks="video"===ss.type?0:"audio"===ss.type?1:"subtitle"===ss.type?2:Gw(ss);return bu("tkhd",+us,Es,[ns(ws),ns(ws),iG(ss.track.id),iG(0),ns(Gs),Array(8).fill(0),XG(0),XG(Ks),uu("audio"===ss.type?1:0),XG(0),Ku(cs),nu("video"===ss.type?ss.info.width:0),nu("video"===ss.type?ss.info.height:0)])},Qu=ss=>{const ws=ss.startTimestampOffset;if(Hs(null!==ws),ws>0){const Gs=an(ws,vn),us=an(fn(ss),vn),ns=!Vs(Gs)||!Vs(us),cs=ns?wu:iG,Es=ns?Gu:su;return ju("edts",void 0,[bu("elst",ns?1:0,0,[iG(2),cs(Gs),Es(-1),nu(1),cs(us),Es(0),nu(1)])])}{const us=an(-ws,ss.timescale),ns=Math.max(0,an(fn(ss),vn)+an(ws,vn)),cs=!((Gs=us)>=-(2**31)&&Gs<2**31)||!Vs(ns),Es=cs?wu:iG,Ks=cs?Gu:su;return ju("edts",void 0,[bu("elst",cs?1:0,0,[iG(1),Es(ns),Ks(us),nu(1)])])}var Gs},Mu=(ss,ws)=>ju("mdia",void 0,[lu(ss,ws),gu(!0,Cu[ss.type],mu[ss.type]),ru(ss)]),lu=(ss,ws)=>{const Gs=an(fn(ss),ss.timescale),us=!Vs(ws)||!Vs(Gs),ns=us?wu:iG;return bu("mdhd",+us,0,[ns(ws),ns(ws),iG(ss.timescale),ns(Gs),XG(Hn(ss.track.metadata.languageCode??nw)),XG(0)])},Cu={video:"vide",audio:"soun",subtitle:"text"},mu={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},gu=function(ss,ws,Gs){let us=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return bu("hdlr",0,0,[ss?Ju("mhlr"):iG(0),Ju(ws),Ju(us),iG(0),iG(0),Ju(Gs,!0)])},ru=ss=>ju("minf",void 0,[Du[ss.type](),yu(),Ou(ss)]),Du={video:()=>bu("vmhd",0,1,[XG(0),XG(0),XG(0),XG(0)]),audio:()=>bu("smhd",0,0,[XG(0),XG(0)]),subtitle:()=>bu("nmhd",0,0)},yu=()=>ju("dinf",void 0,[Fu()]),Fu=()=>bu("dref",0,0,[iG(1)],[zu()]),zu=()=>bu("url ",0,1),Ou=ss=>{const ws=ss.compositionTimeOffsetTable.length>1||ss.compositionTimeOffsetTable.some((ss=>0!==ss.sampleCompositionTimeOffset));return ju("stbl",void 0,[Iu(ss),Xu(ss),ws?wn(ss):null,ws?Gn(ss):null,du(ss),iu(ss),sn(ss),Au(ss)])},Iu=ss=>{let ws;if("video"===ss.type)ws=eu(Fn(ss.track.source._codec,ss.info.decoderConfig.codec),ss);else if("audio"===ss.type){const Gs=On(ss.track.source._codec,ss.info.decoderConfig.codec,ss.muxer.isQuickTime);Hs(Gs),ws=Su(Gs,ss)}else"subtitle"===ss.type&&(ws=Nu(en[ss.track.source._codec],ss));return Hs(ws),bu("stsd",0,0,[iG(1)],[ws])},eu=(ss,ws)=>ju(ss,[Array(6).fill(0),XG(1),XG(0),XG(0),Array(12).fill(0),XG(ws.info.width),XG(ws.info.height),iG(4718592),iG(4718592),iG(0),XG(1),NG(18),Ju(Iw),Array(13).fill(0),XG(ws.info.hasAlphaChannel?32:24),AG(65535)],[zn[ws.track.source._codec]?.(ws)??null,Hu(ws),ds(ws.info.decoderConfig.colorSpace)?null:Tu(ws),Bu(ws)]),Bu=ss=>0===ss.avgBitrate&&0===ss.maxBitrate?null:ju("btrt",[iG(0),iG(ss.maxBitrate),iG(ss.avgBitrate)]),Hu=ss=>ss.info.pixelAspectRatio.num===ss.info.pixelAspectRatio.den?null:ju("pasp",[iG(ss.info.pixelAspectRatio.num),iG(ss.info.pixelAspectRatio.den)]),Tu=ss=>{const ws=ss.info.decoderConfig.colorSpace;return ju("colr",[Ju(ss.muxer.isQuickTime?"nclc":"nclx"),XG(null!=ws?.primaries?Ns[ws.primaries]:2),XG(null!=ws?.transfer?Xs[ws.transfer]:2),XG(null!=ws?.matrix?As[ws.matrix]:2),ss.muxer.isQuickTime?[]:NG((ws?.fullRange?1:0)<<7)])},hu=ss=>{if(!ss.info.decoderConfig)return null;const ws=ss.info.decoderConfig,Gs=ws.codec.split("."),us=Number(Gs[1]),ns=Number(Gs[2]),cs=(Number(Gs[3])<<4)+((Gs[4]?Number(Gs[4]):1)<<1)+(Gs[8]?Number(Gs[8]):Number(ws.colorSpace?.fullRange??0)),Es=Gs[5]?Number(Gs[5]):ws.colorSpace?.primaries?Ns[ws.colorSpace.primaries]:1,Ks=Gs[6]?Number(Gs[6]):ws.colorSpace?.transfer?Xs[ws.colorSpace.transfer]:1,bs=Gs[7]?Number(Gs[7]):ws.colorSpace?.matrix?As[ws.colorSpace.matrix]:1;return bu("vpcC",1,0,[NG(us),NG(ns),NG(cs),NG(Es),NG(Ks),NG(bs),XG(0)])},Su=(ss,ws)=>{let Gs,us=0,ns=16;const cs=xG.includes(ws.track.source._codec);if(cs){const ss=ws.track.source._codec,{sampleSize:Gs}=rG(ss);ns=8*Gs,ns>16&&(us=1)}if(ws.muxer.isQuickTime&&(us=1),0===us)Gs=[Array(6).fill(0),XG(1),XG(us),XG(0),iG(0),XG(ws.info.numberOfChannels),XG(ns),XG(0),XG(0),XG(ws.info.sampleRate<65536?ws.info.sampleRate:0),XG(0)];else{const ss=cs?0:-2;Gs=[Array(6).fill(0),XG(1),XG(us),XG(0),iG(0),XG(ws.info.numberOfChannels),XG(Math.min(ns,16)),AG(ss),XG(0),XG(ws.info.sampleRate<65536?ws.info.sampleRate:0),XG(0),cs?[iG(1),iG(ns/8),iG(ws.info.numberOfChannels*ns/8)]:[iG(0),iG(0),iG(0)],iG(2)]}return ju(ss,Gs,[In(ws.track.source._codec,ws.muxer.isQuickTime)?.(ws)??null,Bu(ws)])},tu=ss=>{let ws;switch(ss.track.source._codec){case"aac":ws=64;break;case"mp3":ws=107;break;case"vorbis":ws=221;break;default:throw new Error(`Unhandled audio codec: ${ss.track.source._codec}`)}let Gs=[...NG(ws),...NG(21),...dG(0),...iG(ss.maxBitrate),...iG(ss.avgBitrate)];if(ss.info.decoderConfig.description){const ws=vs(ss.info.decoderConfig.description);Gs=[...Gs,...NG(5),...Eu(ws.byteLength),...ws]}return Gs=[...XG(1),...NG(0),...NG(4),...Eu(Gs.length),...Gs,...NG(6),...NG(1),...NG(2)],Gs=[...NG(3),...Eu(Gs.length),...Gs],bu("esds",0,0,Gs)},Ru=ss=>ju("wave",void 0,[Wu(ss),Vu(ss),ju("\\0\\0\\0\\0")]),Wu=ss=>ju("frma",[Ju(On(ss.track.source._codec,ss.info.decoderConfig.codec,ss.muxer.isQuickTime))]),Vu=ss=>{const{littleEndian:ws}=rG(ss.track.source._codec);return ju("enda",[XG(+ws)])},Lu=ss=>{let ws=ss.info.numberOfChannels,Gs=3840,us=ss.info.sampleRate,ns=0,cs=0,Es=new Uint8Array(0);const Ks=ss.info.decoderConfig?.description;if(Ks){Hs(Ks.byteLength>=18);const ss=vs(Ks),bs=iw(ss);ws=bs.outputChannelCount,Gs=bs.preSkip,us=bs.inputSampleRate,ns=bs.outputGain,cs=bs.channelMappingFamily,bs.channelMappingTable&&(Es=bs.channelMappingTable)}return ju("dOps",[NG(0),NG(ws),XG(Gs),iG(us),AG(ns),NG(cs),...Es])},pu=ss=>{const ws=ss.info.decoderConfig?.description;Hs(ws);const Gs=vs(ws);return bu("dfLa",0,0,[...Gs.subarray(4)])},vu=ss=>{const{littleEndian:ws,sampleSize:Gs}=rG(ss.track.source._codec);return bu("pcmC",0,0,[NG(+ws),NG(8*Gs)])},Yu=ss=>{Hs(ss.info.primingPacket);const ws=(ss=>{if(ss.length<7)return null;if(11!==ss[0]||119!==ss[1])return null;const ws=new Mw(ss);ws.skipBits(16),ws.skipBits(16);const Gs=ws.readBits(2);if(3===Gs)return null;const us=ws.readBits(6),ns=ws.readBits(5);if(ns>8)return null;const cs=ws.readBits(3),Es=ws.readBits(3);return 0!==(1&Es)&&1!==Es&&ws.skipBits(2),0!==(4&Es)&&ws.skipBits(2),2===Es&&ws.skipBits(2),{fscod:Gs,bsid:ns,bsmod:cs,acmod:Es,lfeon:ws.readBits(1),bitRateCode:Math.floor(us/2)}})(ss.info.primingPacket.data);if(!ws)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const Gs=new Uint8Array(3),us=new Mw(Gs);return us.writeBits(2,ws.fscod),us.writeBits(5,ws.bsid),us.writeBits(3,ws.bsmod),us.writeBits(3,ws.acmod),us.writeBits(1,ws.lfeon),us.writeBits(5,ws.bitRateCode),us.writeBits(5,0),ju("dac3",[...Gs])},au=ss=>{Hs(ss.info.primingPacket);const ws=(ss=>{if(ss.length<6)return null;if(11!==ss[0]||119!==ss[1])return null;const ws=new Mw(ss);ws.skipBits(16);const Gs=ws.readBits(2);if(ws.skipBits(3),0!==Gs&&2!==Gs)return null;const us=ws.readBits(11),ns=ws.readBits(2);let cs,Es=0;3===ns?(Es=ws.readBits(2),cs=3):cs=ws.readBits(2);const Ks=ws.readBits(3),bs=ws.readBits(1),os=ws.readBits(5);if(os<11||os>16)return null;const Zs=wG[cs];let Us;return Us=ns<3?zw[ns]/1e3:Ow[Es]/1e3,{dataRate:Math.round((us+1)*Us/(16*Zs)),substreams:[{fscod:ns,fscod2:Es,bsid:os,bsmod:0,acmod:Ks,lfeon:bs,numDepSub:0,chanLoc:0}]}})(ss.info.primingPacket.data);if(!ws)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let Gs=16;for(const Es of ws.substreams)Gs+=23,Es.numDepSub>0?Gs+=9:Gs+=1;const us=Math.ceil(Gs/8),ns=new Uint8Array(us),cs=new Mw(ns);cs.writeBits(13,ws.dataRate),cs.writeBits(3,ws.substreams.length-1);for(const Es of ws.substreams)cs.writeBits(2,Es.fscod),cs.writeBits(5,Es.bsid),cs.writeBits(1,0),cs.writeBits(1,0),cs.writeBits(3,Es.bsmod),cs.writeBits(3,Es.acmod),cs.writeBits(1,Es.lfeon),cs.writeBits(3,0),cs.writeBits(4,Es.numDepSub),Es.numDepSub>0?cs.writeBits(9,Es.chanLoc):cs.writeBits(1,0);return ju("dec3",[...ns])},fu=ss=>{Hs(ss.info.primingPacket);const ws=bG(ss.info.primingPacket.data);if(!ws)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return ju("ddts",[...UG(ws)])},Nu=(ss,ws)=>ju(ss,[Array(6).fill(0),XG(1)],[Bn[ws.track.source._codec](ws),Bu(ws)]),Xu=ss=>bu("stts",0,0,[iG(ss.timeToSampleTable.length),ss.timeToSampleTable.map((ss=>[iG(ss.sampleCount),iG(ss.sampleDelta)]))]),Au=ss=>{if(ss.samples.every((ss=>"key"===ss.type)))return null;const ws=[...ss.samples.entries()].filter((ss=>{let[,ws]=ss;return"key"===ws.type}));return bu("stss",0,0,[iG(ws.length),ws.map((ss=>{let[ws]=ss;return iG(ws+1)}))])},du=ss=>bu("stsc",0,0,[iG(ss.compactlyCodedChunkTable.length),ss.compactlyCodedChunkTable.map((ss=>[iG(ss.firstChunk),iG(ss.samplesPerChunk),iG(1)]))]),iu=ss=>{if("audio"===ss.type&&ss.info.requiresPcmTransformation){const{sampleSize:ws}=rG(ss.track.source._codec);return bu("stsz",0,0,[iG(ws*ss.info.numberOfChannels),iG(ss.samples.reduce(((ws,Gs)=>ws+an(Gs.duration,ss.timescale)),0))])}return bu("stsz",0,0,[iG(0),iG(ss.samples.length),ss.samples.map((ss=>iG(ss.size)))])},sn=ss=>ss.finalizedChunks.length>0&&Ws(ss.finalizedChunks).offset>=2**32?bu("co64",0,0,[iG(ss.finalizedChunks.length),ss.finalizedChunks.map((ss=>wu(ss.offset)))]):bu("stco",0,0,[iG(ss.finalizedChunks.length),ss.finalizedChunks.map((ss=>iG(ss.offset)))]),wn=ss=>bu("ctts",1,0,[iG(ss.compositionTimeOffsetTable.length),ss.compositionTimeOffsetTable.map((ss=>[iG(ss.sampleCount),su(ss.sampleCompositionTimeOffset)]))]),Gn=ss=>{let ws=1/0,Gs=-1/0,us=1/0,ns=-1/0;Hs(ss.compositionTimeOffsetTable.length>0),Hs(ss.samples.length>0);for(let Es=0;Es<ss.compositionTimeOffsetTable.length;Es++){const us=ss.compositionTimeOffsetTable[Es];ws=Math.min(ws,us.sampleCompositionTimeOffset),Gs=Math.max(Gs,us.sampleCompositionTimeOffset)}for(let Es=0;Es<ss.samples.length;Es++){const ws=ss.samples[Es];us=Math.min(us,an(ws.timestamp,ss.timescale)),ns=Math.max(ns,an(ws.timestamp+ws.duration,ss.timescale))}const cs=Math.max(-ws,0);return ns>=2**31?null:bu("cslg",0,0,[su(cs),su(ws),su(Gs),su(us),su(ns)])},un=ss=>ju("mvex",void 0,ss.map(nn)),nn=ss=>bu("trex",0,0,[iG(ss.track.id),iG(1),iG(0),iG(0),iG(0)]),cn=(ss,ws)=>ju("moof",void 0,[En(ss),...ws.map(Kn)]),En=ss=>bu("mfhd",0,0,[iG(ss)]),Jn=ss=>{let ws=0,Gs=0;const us="delta"===ss.type;return Gs|=+us,ws|=us?1:2,ws<<24|Gs<<16},Kn=ss=>ju("traf",void 0,[jn(ss),bn(ss),Zn(ss)]),jn=ss=>{Hs(ss.currentChunk);let ws=0;ws|=8,ws|=16,ws|=32,ws|=131072;const Gs=ss.currentChunk.samples[1]??ss.currentChunk.samples[0],us={duration:Gs.timescaleUnitsToNextSample,size:Gs.size,flags:Jn(Gs)};return bu("tfhd",0,131128,[iG(ss.track.id),iG(us.duration),iG(us.size),iG(us.flags)])},bn=ss=>(Hs(ss.currentChunk),bu("tfdt",1,0,[wu(an(ss.currentChunk.startTimestamp,ss.timescale))])),Zn=ss=>{Hs(ss.currentChunk);const ws=ss.currentChunk.samples.map((ss=>ss.timescaleUnitsToNextSample)),Gs=ss.currentChunk.samples.map((ss=>ss.size)),us=ss.currentChunk.samples.map(Jn),ns=ss.currentChunk.samples.map((ws=>an(ws.timestamp-ws.decodeTimestamp,ss.timescale))),cs=new Set(ws),Es=new Set(Gs),Ks=new Set(us),bs=new Set(ns),os=2===Ks.size&&us[0]!==us[1],Zs=cs.size>1,Us=Es.size>1,Ps=!os&&Ks.size>1,xs=bs.size>1||[...bs].some((ss=>0!==ss));let qs=0;return qs|=1,qs|=4*+os,qs|=256*+Zs,qs|=512*+Us,qs|=1024*+Ps,qs|=2048*+xs,bu("trun",1,qs,[iG(ss.currentChunk.samples.length),iG(ss.currentChunk.offset-ss.currentChunk.moofOffset||0),os?iG(us[0]):[],ss.currentChunk.samples.map(((ss,cs)=>[Zs?iG(ws[cs]):[],Us?iG(Gs[cs]):[],Ps?iG(us[cs]):[],xs?su(ns[cs]):[]]))])},Un=ss=>bu("tfra",1,0,[iG(ss.track.id),iG(63),iG(ss.finalizedChunks.length),ss.finalizedChunks.map((ws=>[wu(an(ws.samples[0].timestamp,ss.timescale)),wu(ws.moofOffset),iG(ws.trafIndex+1),iG(1),iG(1)]))]),Pn=()=>bu("mfro",0,0,[iG(0)]),xn=()=>ju("vtte"),qn=(ss,ws,Gs,us,ns)=>ju("vttc",void 0,[null!==ns?ju("vsid",[su(ns)]):null,null!==Gs?ju("iden",[...fs.encode(Gs)]):null,null!==ws?ju("ctim",[...fs.encode(vG(ws))]):null,null!==us?ju("sttg",[...fs.encode(us)]):null,ju("payl",[...fs.encode(ss)])]),kn=ss=>ju("vtta",[...fs.encode(ss)]),Qn=ss=>{const ws=[],Gs=ss.format._options.metadataFormat??"auto",us=ss.output._metadataTags;if("mdir"===Gs||"auto"===Gs&&!ss.isQuickTime){const ss=rn(us);ss&&ws.push(ss)}else if("mdta"===Gs){const ss=Dn(us);ss&&ws.push(ss)}else("udta"===Gs||"auto"===Gs&&ss.isQuickTime)&&Mn(ws,ss.output._metadataTags);return 0===ws.length?null:ju("udta",void 0,ws)},Mn=(ss,ws)=>{for(const{key:Gs,value:us}of ow(ws))switch(Gs){case"title":ss.push(Cn("\\xa9nam",us));break;case"description":ss.push(Cn("\\xa9des",us));break;case"artist":ss.push(Cn("\\xa9ART",us));break;case"album":ss.push(Cn("\\xa9alb",us));break;case"albumArtist":ss.push(Cn("albr",us));break;case"genre":ss.push(Cn("\\xa9gen",us));break;case"date":ss.push(Cn("\\xa9day",us.toISOString().slice(0,10)));break;case"comment":ss.push(Cn("\\xa9cmt",us));break;case"lyrics":ss.push(Cn("\\xa9lyr",us));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:Gw(Gs)}if(ws.raw)for(const Gs in ws.raw){const us=ws.raw[Gs];null==us||4!==Gs.length||ss.some((ss=>ss.type===Gs))||("string"===typeof us?ss.push(Cn(Gs,us)):us instanceof Uint8Array&&ss.push(ju(Gs,Array.from(us))))}},Cn=(ss,ws)=>{const Gs=fs.encode(ws);return ju(ss,[XG(Gs.length),XG(Hn("und")),Array.from(Gs)])},mn={"image/jpeg":13,"image/png":14,"image/bmp":27},gn=(ss,ws)=>{const Gs=[];for(const{key:us,value:ns}of ow(ss))switch(us){case"title":Gs.push({key:ws?"title":"\\xa9nam",value:yn(ns)});break;case"description":Gs.push({key:ws?"description":"\\xa9des",value:yn(ns)});break;case"artist":Gs.push({key:ws?"artist":"\\xa9ART",value:yn(ns)});break;case"album":Gs.push({key:ws?"album":"\\xa9alb",value:yn(ns)});break;case"albumArtist":Gs.push({key:ws?"album_artist":"aART",value:yn(ns)});break;case"comment":Gs.push({key:ws?"comment":"\\xa9cmt",value:yn(ns)});break;case"genre":Gs.push({key:ws?"genre":"\\xa9gen",value:yn(ns)});break;case"beatsPerMinute":ws||Gs.push({key:"tmpo",value:ju("data",[iG(21),iG(0),XG(ns)])});break;case"lyrics":Gs.push({key:ws?"lyrics":"\\xa9lyr",value:yn(ns)});break;case"date":Gs.push({key:ws?"date":"\\xa9day",value:yn(ns.toISOString().slice(0,10))});break;case"images":for(const ss of ns)"coverFront"===ss.kind&&Gs.push({key:"covr",value:ju("data",[iG(mn[ss.mimeType]??0),iG(0),Array.from(ss.data)])});break;case"trackNumber":if(ws){const ws=void 0!==ss.tracksTotal?`${ns}/${ss.tracksTotal}`:ns.toString();Gs.push({key:"track",value:yn(ws)})}else Gs.push({key:"trkn",value:ju("data",[iG(0),iG(0),XG(0),XG(ns),XG(ss.tracksTotal??0),XG(0)])});break;case"discNumber":ws||Gs.push({key:"disc",value:ju("data",[iG(0),iG(0),XG(0),XG(ns),XG(ss.discsTotal??0),XG(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:Gw(us)}if(ss.raw)for(const us in ss.raw){const ns=ss.raw[us];null==ns||!ws&&4!==us.length||Gs.some((ss=>ss.key===us))||("string"===typeof ns?Gs.push({key:us,value:yn(ns)}):ns instanceof Uint8Array?Gs.push({key:us,value:ju("data",[iG(0),iG(0),Array.from(ns)])}):ns instanceof kw&&Gs.push({key:us,value:ju("data",[iG(mn[ns.mimeType]??0),iG(0),Array.from(ns.data)])}))}return Gs},rn=ss=>{const ws=gn(ss,!1);return 0===ws.length?null:bu("meta",0,0,void 0,[gu(!1,"mdir","","appl"),ju("ilst",void 0,ws.map((ss=>ju(ss.key,void 0,[ss.value]))))])},Dn=ss=>{const ws=gn(ss,!0);return 0===ws.length?null:ju("meta",void 0,[gu(!1,"mdta",""),bu("keys",0,0,[iG(ws.length)],ws.map((ss=>ju("mdta",[...fs.encode(ss.key)])))),ju("ilst",void 0,ws.map(((ss,ws)=>{const Gs=String.fromCharCode(...iG(ws+1));return ju(Gs,void 0,[ss.value])})))])},yn=ss=>ju("data",[iG(1),iG(0),...fs.encode(ss)]),Fn=(ss,ws)=>{switch(ss){case"avc":return ws.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return ws}},zn={avc:ss=>ss.info.decoderConfig&&ju("avcC",[...vs(ss.info.decoderConfig.description)]),hevc:ss=>ss.info.decoderConfig&&ju("hvcC",[...vs(ss.info.decoderConfig.description)]),vp8:hu,vp9:hu,av1:ss=>ju("av1C",mG(ss.info.decoderConfig.codec)),prores:null},On=(ss,ws,Gs)=>{switch(ss){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return ws}if(Gs)switch(ss){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(ss){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},In=(ss,ws)=>{switch(ss){case"aac":case"mp3":case"vorbis":return tu;case"opus":return Lu;case"flac":return pu;case"ac3":return Yu;case"eac3":return au;case"dts":return fu}if(ws)switch(ss){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Ru}else switch(ss){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return vu}return null},en={webvtt:"wvtt"},Bn={webvtt:ss=>ju("vttC",[...fs.encode(ss.info.config.description)])},Hn=ss=>{Hs(3===ss.length);let ws=0;for(let Gs=0;Gs<3;Gs++)ws<<=5,ws+=ss.charCodeAt(Gs)-96;return ws};class Tn{constructor(ss,ws){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,ss._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=ss,ss._setMonotonicity(ws),ss._writerAcquired=!0}start(){Hs(!this.started),this.target._start(),this.started=!0}write(ss){Hs(this.started&&!this.finalized),this.maybeTrackWrites(ss),this.target._write(ss,this.pos),this.pos+=ss.byteLength}seek(ss){this.pos=ss}getPos(){return this.pos}async flush(){return Hs(this.started&&!this.finalized),this.target._flush()}async finalize(){Hs(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(ss){if(!this.trackedWrites)return;let ws=this.getPos();if(ws<this.trackedStart){if(ws+ss.byteLength<=this.trackedStart)return;ss=ss.subarray(this.trackedStart-ws),ws=0}const Gs=ws+ss.byteLength-this.trackedStart;let us=this.trackedWrites.byteLength;for(;us<Gs;)us*=2;if(us!==this.trackedWrites.byteLength){const ss=new Uint8Array(us);ss.set(this.trackedWrites,0),this.trackedWrites=ss}this.trackedWrites.set(ss,ws-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,ws+ss.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const ss={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,ss}}Gs(7);class hn extends xw{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(ss){!1!==this._monotonicity&&(this._monotonicity=ss)}_dispatchWrite(ss,ws){this.onwrite?.(ss,ws),this._emit("write",{start:ss,end:ws})}slice(ss){if(!Number.isInteger(ss)||ss<0)throw new TypeError("offset must be a non-negative integer.");return new Vn(this,ss)}}const Sn=65536,tn=2**32;class Rn extends hn{constructor(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!ss||"object"!==typeof ss)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==ss.onFinalize&&"function"!==typeof ss.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=ss,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Sn,{maxByteLength:tn})}catch{this._buffer=new ArrayBuffer(Sn),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Sn);this._bytes=new Uint8Array(this._buffer)}_ensureSize(ss){let ws=this._buffer.byteLength;for(;ws<ss;)ws*=2;if(ws!==this._buffer.byteLength){if(ws>tn)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(ws);else{const ss=new ArrayBuffer(ws),Gs=new Uint8Array(ss);Gs.set(this._bytes,0),this._buffer=ss,this._bytes=Gs}}}_start(){}_write(ss,ws){this._ensureSize(ws+ss.byteLength),this._bytes.set(ss,ws),this._maxPos=Math.max(this._maxPos,ws+ss.byteLength),this._dispatchWrite(ws,ws+ss.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(ss,ws){return this._bytes.slice(ss,ws)}}class Wn extends hn{_start(){}_write(ss,ws){this._dispatchWrite(ws,ws+ss.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class Vn extends hn{constructor(ss,ws){super(),this._baseTarget=ss,this._offset=ws}_start(){}_write(ss,ws){this._baseTarget._write(ss,this._offset+ws),this._dispatchWrite(ws,ws+ss.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(ss){super._setMonotonicity(ss),this._baseTarget._setMonotonicity(ss)}}class Ln{constructor(ss,ws){if(this.rootPath=ss,this.getTarget=ws,"string"!==typeof ss)throw new TypeError("rootPath must be a string.");if("function"!==typeof ws)throw new TypeError("getTarget must be a function.")}}const pn=ss=>{const ws=ss.filePos,Gs=RG(ss,9),us=new Mw(Gs);if(4095!==us.readBits(12))return null;us.skipBits(1);if(0!==us.readBits(2))return null;const ns=us.readBits(1),cs=us.readBits(2)+1,Es=us.readBits(4);if(15===Es)return null;us.skipBits(1);const Ks=us.readBits(3);if(0===Ks)throw new Error("ADTS frames with channel configuration 0 are not supported.");us.skipBits(1),us.skipBits(1),us.skipBits(1),us.skipBits(1);const bs=us.readBits(13);us.skipBits(11);const os=us.readBits(2)+1;if(1!==os)throw new Error("ADTS frames with more than one AAC frame are not supported.");let Zs=null;return 1===ns?ss.filePos-=2:Zs=us.readBits(16),{objectType:cs,samplingFrequencyIndex:Es,channelConfiguration:Ks,frameLength:bs,numberOfAacFrames:os,crcCheck:Zs,startPos:ws}},vn=57600,Yn=ss=>{const ws={},Gs=ss.track;return void 0!==Gs.metadata.name&&(ws.name=Gs.metadata.name),ws},an=function(ss,ws){const Gs=ss*ws;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(Gs):Gs},fn=ss=>{if(0===ss.samples.length)return 0;let ws=1/0,Gs=-1/0;for(let us=0;us<ss.samples.length;us++){const ns=ss.samples[us];ns.timestamp<ws&&(ws=ns.timestamp),ns.timestamp+ns.duration>Gs&&(Gs=ns.timestamp+ns.duration)}return ws===1/0?0:Gs-ws};class Nn extends LG{constructor(ss,ws){super(ss),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new Rn,this.auxWriter=new Tn(this.auxTarget,!1),this.auxBoxWriter=new YG(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=ww(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=ws,this.formatOptions={...ws._options},this.isQuickTime=ws instanceof Mc,this.isCmaf=ws instanceof Qc,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(ws instanceof Qc?1/0:1),this.auxWriter.start()}async start(){const ss=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((ss=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:ss instanceof Rn)),this.boxWriter=new YG(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof Rn&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const ss=await this.output._getInitTarget(),ws=new Tn(ss,!0);ws.start(),this.initWriter=ws,this.initBoxWriter=new YG(ws)}const ws=this.output.tracks.some((ss=>ss.isVideoTrack()&&"avc"===ss.source._codec));{const ss=this.initBoxWriter??this.boxWriter;if(Hs(ss),this.formatOptions.onFtyp&&ss.writer.startTrackingWrites(),ss.writeBox((ss=>{const ws=512;return ss.isQuickTime?ju("ftyp",[Ju("qt  "),iG(ws),Ju("qt  ")]):ss.fragmented?ss.cmaf?ju("ftyp",[Ju("iso5"),iG(ws),Ju("iso5"),Ju("iso6"),Ju("mp41"),Ju("cmfc"),Ju("dash")]):ju("ftyp",[Ju("iso5"),iG(ws),Ju("iso5"),Ju("iso6"),Ju("mp41")]):ju("ftyp",[Ju("isom"),iG(ws),Ju("isom"),ss.holdsAvc?Ju("avc1"):[],Ju("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:ws,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:ws,start:Gs}=ss.writer.stopTrackingWrites();this.formatOptions.onFtyp(ws,Gs)}this.ftypSize=ss.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const Gs of this.output.tracks)if(void 0===Gs.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(Hs(this.writer),Hs(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Uu(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const Gs of this.output.tracks)Gs.isVideoTrack()&&Gs.metadata.decoderConfig?this.getVideoTrackData(Gs,Gs.metadata.primingPacket??null,{decoderConfig:Gs.metadata.decoderConfig}):Gs.isAudioTrack()&&Gs.metadata.decoderConfig&&this.getAudioTrackData(Gs,Gs.metadata.primingPacket??null,{decoderConfig:Gs.metadata.decoderConfig});ss()}allTracksAreKnown(){for(const ss of this.output.tracks)if(!ss.source._closed&&!this.trackDatas.some((ws=>ws.track===ss)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const ss=this.trackDatas.map((ss=>{if("video"===ss.type)return ss.info.decoderConfig.codec;if("audio"===ss.type)return ss.info.decoderConfig.codec;return{webvtt:"wvtt"}[ss.track.source._codec]}));return(ss=>{let ws=(ss.hasVideo?"video/":ss.hasAudio?"audio/":"application/")+(ss.isQuickTime?"quicktime":"mp4");ss.codecStrings.length>0&&(ws+=`; codecs="${[...new Set(ss.codecStrings)].join(", ")}"`);return ws})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((ss=>"video"===ss.type)),hasAudio:this.trackDatas.some((ss=>"audio"===ss.type)),codecStrings:ss})}getVideoTrackData(ss,ws,Gs){const us=this.trackDatas.find((ws=>ws.track===ss));if(us)return us;eG(Gs,ss.source._codec),Hs(Gs),Hs(Gs.decoderConfig);const ns={...Gs.decoderConfig};Hs(void 0!==ns.codedWidth),Hs(void 0!==ns.codedHeight);let cs=!1;if("avc"!==ss.source._codec||ns.description){if("hevc"===ss.source._codec&&!ns.description){if(!ws)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const ss=pw(ws.data);if(!ss)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");ns.description=(ss=>{const ws=[];ws.push(ss.configurationVersion),ws.push((3&ss.generalProfileSpace)<<6|(1&ss.generalTierFlag)<<5|31&ss.generalProfileIdc),ws.push(ss.generalProfileCompatibilityFlags>>>24&255),ws.push(ss.generalProfileCompatibilityFlags>>>16&255),ws.push(ss.generalProfileCompatibilityFlags>>>8&255),ws.push(255&ss.generalProfileCompatibilityFlags),ws.push(...ss.generalConstraintIndicatorFlags),ws.push(255&ss.generalLevelIdc),ws.push(240|ss.minSpatialSegmentationIdc>>8&15),ws.push(255&ss.minSpatialSegmentationIdc),ws.push(252|3&ss.parallelismType),ws.push(252|3&ss.chromaFormatIdc),ws.push(248|7&ss.bitDepthLumaMinus8),ws.push(248|7&ss.bitDepthChromaMinus8),ws.push(ss.avgFrameRate>>8&255),ws.push(255&ss.avgFrameRate),ws.push((3&ss.constantFrameRate)<<6|(7&ss.numTemporalLayers)<<3|(1&ss.temporalIdNested)<<2|3&ss.lengthSizeMinusOne),ws.push(255&ss.arrays.length);for(const Gs of ss.arrays){ws.push((1&Gs.arrayCompleteness)<<7|63&Gs.nalUnitType),ws.push(Gs.nalUnits.length>>8&255),ws.push(255&Gs.nalUnits.length);for(const ss of Gs.nalUnits){ws.push(ss.length>>8&255),ws.push(255&ss.length);for(let Gs=0;Gs<ss.length;Gs++)ws.push(ss[Gs])}}return new Uint8Array(ws)})(ss),cs=!0}}else{if(!ws)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const ss=tw(ws.data);if(!ss)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");ns.description=(ss=>{const ws=[];ws.push(ss.configurationVersion),ws.push(ss.avcProfileIndication),ws.push(ss.profileCompatibility),ws.push(ss.avcLevelIndication),ws.push(252|3&ss.lengthSizeMinusOne),ws.push(224|31&ss.sequenceParameterSets.length);for(const Gs of ss.sequenceParameterSets){const ss=Gs.byteLength;ws.push(ss>>8),ws.push(255&ss);for(let us=0;us<ss;us++)ws.push(Gs[us])}ws.push(ss.pictureParameterSets.length);for(const Gs of ss.pictureParameterSets){const ss=Gs.byteLength;ws.push(ss>>8),ws.push(255&ss);for(let us=0;us<ss;us++)ws.push(Gs[us])}if((100===ss.avcProfileIndication||110===ss.avcProfileIndication||122===ss.avcProfileIndication||144===ss.avcProfileIndication)&&null!==ss.chromaFormat){Hs(null!==ss.bitDepthLumaMinus8),Hs(null!==ss.bitDepthChromaMinus8),Hs(null!==ss.sequenceParameterSetExt),ws.push(252|3&ss.chromaFormat),ws.push(248|7&ss.bitDepthLumaMinus8),ws.push(248|7&ss.bitDepthChromaMinus8),ws.push(ss.sequenceParameterSetExt.length);for(const Gs of ss.sequenceParameterSetExt){const ss=Gs.byteLength;ws.push(ss>>8),ws.push(255&ss);for(let us=0;us<ss;us++)ws.push(Gs[us])}}return new Uint8Array(ws)})(ss),cs=!0}const Es=((ss,ws)=>{const Gs=ss<0?-1:1;let us=0,ns=1,cs=1,Es=0,Ks=ss=Math.abs(ss);for(;;){const ss=Math.floor(Ks),bs=ss*cs+us,os=ss*Es+ns;if(os>ws)return{num:Gs*cs,den:Es};if(us=cs,ns=Es,cs=bs,Es=os,Ks=1/(Ks-ss),!isFinite(Ks))break}return{num:Gs*cs,den:Es}})(1/(ss.metadata.frameRate??vn),1e6).den,Ks=ns.displayAspectWidth,bs=ns.displayAspectHeight,os=void 0===Ks||void 0===bs?{num:1,den:1}:Uw({num:Ks*ns.codedHeight,den:bs*ns.codedWidth}),Zs="ap4h"===ns.codec||"ap4x"===ns.codec,Us={muxer:this,track:ss,type:"video",info:{width:ns.codedWidth,height:ns.codedHeight,pixelAspectRatio:os,decoderConfig:ns,requiresAnnexBTransformation:cs,hasAlphaChannel:Zs},timescale:Es,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ss.source._nominalBitrate??ss.metadata.averageBitrate??0,maxBitrate:ss.source._nominalBitrate??ss.metadata.bitrate??0};return this.trackDatas.push(Us),this.trackDatas.sort(((ss,ws)=>ss.track.id-ws.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Us}getAudioTrackData(ss,ws,Gs){const us=this.trackDatas.find((ws=>ws.track===ss));if(us)return us;HG(Gs,ss.source._codec),Hs(Gs),Hs(Gs.decoderConfig);const ns={...Gs.decoderConfig};let cs=!1;if("aac"===ss.source._codec&&!ns.description){if(!ws)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const ss=pn(SG.tempFromBytes(ws.data));if(!ss)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const Gs=lw[ss.samplingFrequencyIndex],us=Cw[ss.channelConfiguration];if(void 0===Gs||void 0===us)throw new Error("Invalid ADTS frame header.");ns.description=mw({objectType:ss.objectType,outputSampleRate:Gs,outputNumberOfChannels:us}),cs=!0}if(!ws){if("ac3"===ss.source._codec||"eac3"===ss.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===ss.source._codec)throw new Error("DTS requires a priming packet.")}const Es={muxer:this,track:ss,type:"audio",info:{numberOfChannels:Gs.decoderConfig.numberOfChannels,sampleRate:Gs.decoderConfig.sampleRate,decoderConfig:ns,requiresPcmTransformation:!this.isFragmented&&xG.includes(ss.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:cs,primingPacket:ws},timescale:ns.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ss.source._nominalBitrate??ss.metadata.averageBitrate??0,maxBitrate:ss.source._nominalBitrate??ss.metadata.bitrate??0};return this.trackDatas.push(Es),this.trackDatas.sort(((ss,ws)=>ss.track.id-ws.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Es}getSubtitleTrackData(ss,ws){const Gs=this.trackDatas.find((ws=>ws.track===ss));if(Gs)return Gs;TG(ws),Hs(ws),Hs(ws.config);const us={muxer:this,track:ss,type:"subtitle",info:{config:ws.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ss.source._nominalBitrate??ss.metadata.averageBitrate??0,maxBitrate:ss.source._nominalBitrate??ss.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(us),this.trackDatas.sort(((ss,ws)=>ss.track.id-ws.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),us}async addEncodedVideoPacket(ss,ws,Gs){const us=await this.mutex.acquire();try{const us=this.getVideoTrackData(ss,ws,Gs);let ns=ws.data;if(us.info.requiresAnnexBTransformation){const ss=[...Hw(ns)].map((ss=>ns.subarray(ss.offset,ss.offset+ss.length)));if(0===ss.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");ns=Sw(ss,4)}this.validateTimestamp(us.track,ws.timestamp,"key"===ws.type);const cs=this.createSampleForTrack(us,ns,ws.timestamp,ws.duration,ws.type);await this.registerSample(us,cs)}finally{us()}}async addEncodedAudioPacket(ss,ws,Gs){const us=await this.mutex.acquire();try{const us=this.getAudioTrackData(ss,ws,Gs);let ns=ws.data;if(us.info.requiresAdtsStripping){const ss=pn(SG.tempFromBytes(ns));if(!ss)throw new Error("Expected ADTS frame, didn\'t get one.");const ws=null===ss.crcCheck?7:9;ns=ns.subarray(ws)}this.validateTimestamp(us.track,ws.timestamp,"key"===ws.type);let cs=ws.timestamp,Es=ws.duration;if(us.info.requiresPcmTransformation){const ss=rG(us.info.decoderConfig.codec).sampleSize*us.info.numberOfChannels;if(Es=ns.byteLength/ss/us.info.sampleRate,null!==us.info.expectedNextPcmPacketTimestamp){const ss=cs-us.info.expectedNextPcmPacketTimestamp;if(ss<.01)cs=us.info.expectedNextPcmPacketTimestamp;else{const ws=await this.padWithSilence(us,us.info.expectedNextPcmPacketTimestamp,ss);cs=us.info.expectedNextPcmPacketTimestamp+ws}}us.info.expectedNextPcmPacketTimestamp=cs+Es}const Ks=this.createSampleForTrack(us,ns,cs,Es,ws.type);await this.registerSample(us,Ks)}finally{us()}}async padWithSilence(ss,ws,Gs){const us=an(Gs,ss.timescale);if(Gs=us/ss.timescale,us>0){const{sampleSize:ns,silentValue:cs}=rG(ss.info.decoderConfig.codec),Es=us*ss.info.numberOfChannels,Ks=new Uint8Array(ns*Es).fill(cs),bs=this.createSampleForTrack(ss,new Uint8Array(Ks.buffer),ws,Gs,"key");await this.registerSample(ss,bs)}return Gs}async addSubtitleCue(ss,ws,Gs){const us=await this.mutex.acquire();try{const us=this.getSubtitleTrackData(ss,Gs);this.validateTimestamp(us.track,ws.timestamp,!0),"webvtt"===ss.source._codec&&(us.cueQueue.push(ws),await this.processWebVTTCues(us,ws.timestamp))}finally{us()}}async processWebVTTCues(ss,ws){for(;ss.cueQueue.length>0;){ss.lastCueEndTimestamp??=Math.min(0,ss.cueQueue[0].timestamp);const Gs=new Set([]);for(const bs of ss.cueQueue)Hs(bs.timestamp<=ws),Hs(ss.lastCueEndTimestamp<=bs.timestamp+bs.duration),Gs.add(Math.max(bs.timestamp,ss.lastCueEndTimestamp)),Gs.add(bs.timestamp+bs.duration);const us=[...Gs].sort(((ss,ws)=>ss-ws)),ns=us[0],cs=us[1]??ns;if(ws<cs)break;if(ss.lastCueEndTimestamp<ns){this.auxWriter.seek(0);const ws=xn();this.auxBoxWriter.writeBox(ws);const Gs=this.auxTarget._getSlice(0,this.auxWriter.getPos()),us=this.createSampleForTrack(ss,Gs,ss.lastCueEndTimestamp,ns-ss.lastCueEndTimestamp,"key");await this.registerSample(ss,us),ss.lastCueEndTimestamp=ns}this.auxWriter.seek(0);for(let ws=0;ws<ss.cueQueue.length;ws++){const Gs=ss.cueQueue[ws];if(Gs.timestamp>=cs)break;pG.lastIndex=0;const us=pG.test(Gs.text),Es=Gs.timestamp+Gs.duration;let Ks=ss.cueToSourceId.get(Gs);if(void 0===Ks&&cs<Es&&(Ks=ss.nextSourceId++,ss.cueToSourceId.set(Gs,Ks)),Gs.notes){const ss=kn(Gs.notes);this.auxBoxWriter.writeBox(ss)}const bs=qn(Gs.text,us?ns:null,Gs.identifier??null,Gs.settings??null,Ks??null);this.auxBoxWriter.writeBox(bs),Es===cs&&ss.cueQueue.splice(ws--,1)}const Es=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Ks=this.createSampleForTrack(ss,Es,ns,cs-ns,"key");await this.registerSample(ss,Ks),ss.lastCueEndTimestamp=cs}}createSampleForTrack(ss,ws,Gs,us,ns){return{timestamp:Gs,decodeTimestamp:Gs,duration:us,data:ws,size:ws.byteLength,type:ns,timescaleUnitsToNextSample:an(us,ss.timescale)}}processTimestamps(ss,ws){if(0===ss.timestampProcessingQueue.length)return;if("audio"===ss.type&&ss.info.requiresPcmTransformation){Hs(!this.isFragmented),ss.startTimestampOffset??=ss.timestampProcessingQueue[0].timestamp;let ws=0;for(let Gs=0;Gs<ss.timestampProcessingQueue.length;Gs++){const us=ss.timestampProcessingQueue[Gs];ws+=an(us.duration,ss.timescale)}if(0===ss.timeToSampleTable.length)ss.timeToSampleTable.push({sampleCount:ws,sampleDelta:1});else{Ws(ss.timeToSampleTable).sampleCount+=ws}return void(ss.timestampProcessingQueue.length=0)}const Gs=ss.timestampProcessingQueue.map((ss=>ss.timestamp)).sort(((ss,ws)=>ss-ws));this.isFragmented?ss.startTimestampOffset??=Math.min(Gs[0],0):ss.startTimestampOffset??=Gs[0];for(let us=0;us<ss.timestampProcessingQueue.length;us++){const ws=ss.timestampProcessingQueue[us];ws.decodeTimestamp=Gs[us];const ns=an(ws.timestamp-ws.decodeTimestamp,ss.timescale),cs=an(ws.duration,ss.timescale);if(null!==ss.lastTimescaleUnits){Hs(ss.lastSample);const Gs=an(ws.decodeTimestamp,ss.timescale,!1),us=Math.round(Gs-ss.lastTimescaleUnits);if(Hs(us>=0),ss.lastTimescaleUnits+=us,ss.lastSample.timescaleUnitsToNextSample=us,!this.isFragmented){let ws=Ws(ss.timeToSampleTable);if(Hs(ws),1===ws.sampleCount){ws.sampleDelta=us;const Gs=ss.timeToSampleTable[ss.timeToSampleTable.length-2];Gs&&Gs.sampleDelta===us&&(Gs.sampleCount++,ss.timeToSampleTable.pop(),ws=Gs)}else ws.sampleDelta!==us&&(ws.sampleCount--,ss.timeToSampleTable.push(ws={sampleCount:1,sampleDelta:us}));ws.sampleDelta===cs?ws.sampleCount++:ss.timeToSampleTable.push({sampleCount:1,sampleDelta:cs});const Gs=Ws(ss.compositionTimeOffsetTable);Hs(Gs),Gs.sampleCompositionTimeOffset===ns?Gs.sampleCount++:ss.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:ns})}}else ss.lastTimescaleUnits=an(ws.decodeTimestamp,ss.timescale,!1),this.isFragmented||(ss.timeToSampleTable.push({sampleCount:1,sampleDelta:cs}),ss.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:ns}));ss.lastSample=ws}if(ss.timestampProcessingQueue.length=0,Hs(ss.lastSample),Hs(null!==ss.lastTimescaleUnits),void 0!==ws&&0===ss.lastSample.timescaleUnitsToNextSample){Hs("key"===ws.type);const Gs=an(ws.timestamp,ss.timescale,!1),us=Math.round(Gs-ss.lastTimescaleUnits);ss.lastSample.timescaleUnitsToNextSample=us}}async registerSample(ss,ws){"key"===ws.type&&this.processTimestamps(ss,ws),ss.timestampProcessingQueue.push(ws),this.isFragmented?(ss.sampleQueue.push(ws),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(ss,ws):await this.addSampleToTrack(ss,ws)}async addSampleToTrack(ss,ws){if(!this.isFragmented&&(ss.samples.push(ws),"reserve"===this.fastStart)){const ws=ss.track.metadata.maximumPacketCount;if(Hs(void 0!==ws),ss.samples.length>ws)throw new Error(`Track #${ss.track.id} has already reached the maximum packet count (${ws}). Either add less packets or increase the maximum packet count.`)}let Gs=!1;if(ss.currentChunk){ss.currentChunk.startTimestamp=Math.min(ss.currentChunk.startTimestamp,ws.timestamp);const us=ws.timestamp-ss.currentChunk.startTimestamp;if(this.isFragmented){const ns=this.trackDatas.every((Gs=>{if(ss===Gs)return"key"===ws.type;const us=Gs.sampleQueue[0];return us?"key"===us.type:Gs.closed}));us>=this.minimumFragmentDuration&&ns&&ws.timestamp>this.maxWrittenTimestamp&&(Gs=!0,await this.finalizeFragment())}else Gs=us>=.5}else Gs=!0;Gs&&(ss.currentChunk&&await this.finalizeCurrentChunk(ss),ss.currentChunk={startTimestamp:ws.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),Hs(ss.currentChunk),ss.currentChunk.samples.push(ws),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,ws.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,ws.timestamp+ws.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,ws.timestamp))}async finalizeCurrentChunk(ss){if(Hs(!this.isFragmented),Hs(this.writer),!ss.currentChunk)return;ss.finalizedChunks.push(ss.currentChunk),this.finalizedChunks.push(ss.currentChunk);let ws=ss.currentChunk.samples.length;if("audio"===ss.type&&ss.info.requiresPcmTransformation&&(ws=ss.currentChunk.samples.reduce(((ws,Gs)=>ws+an(Gs.duration,ss.timescale)),0)),0!==ss.compactlyCodedChunkTable.length&&Ws(ss.compactlyCodedChunkTable).samplesPerChunk===ws||ss.compactlyCodedChunkTable.push({firstChunk:ss.finalizedChunks.length,samplesPerChunk:ws}),"in-memory"!==this.fastStart){ss.currentChunk.offset=this.writer.getPos();for(const ws of ss.currentChunk.samples)Hs(ws.data),this.writer.write(ws.data),ws.data=null;await this.writer.flush()}else ss.currentChunk.offset=0}async interleaveSamples(){let ss=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(Hs(this.isFragmented),ss||this.allTracksAreKnown())ss:for(;;){let ws=null,Gs=1/0;for(const ns of this.trackDatas){if(!ss&&0===ns.sampleQueue.length&&!ns.closed)break ss;ns.sampleQueue.length>0&&ns.sampleQueue[0].timestamp<Gs&&(ws=ns,Gs=ns.sampleQueue[0].timestamp)}if(!ws)break;const us=ws.sampleQueue.shift();await this.addSampleToTrack(ws,us)}}async finalizeFragment(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(Hs(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const ss=this.initBoxWriter??this.boxWriter;Hs(ss),this.formatOptions.onMoov&&ss.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const ws=Pu(this);if(ss.writeBox(ws),this.formatOptions.onMoov){const{data:ws,start:Gs}=ss.writer.stopTrackingWrites();this.formatOptions.onMoov(ws,Gs)}if(this.isCmaf){Hs(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new YG(this.writer);const ss=this.boxWriter.measureBox(ou()),ws=this.boxWriter.measureBox(Zu(this,0));this.segmentHeaderSize=ss+ws,this.writer.seek(this.segmentHeaderSize)}}Hs(this.writer),Hs(this.boxWriter);const ws=this.trackDatas.filter((ss=>ss.currentChunk));if(0===ws.length)return void(ss&&await this.writer.flush());const Gs=this.nextFragmentNumber++,us=cn(Gs,ws),ns=this.writer.getPos(),cs=ns+this.boxWriter.measureBox(us);let Es=cs+8,Ks=1/0;for(let Ps=0;Ps<ws.length;Ps++){const ss=ws[Ps];Hs(ss.currentChunk),Hs(null!==ss.startTimestampOffset),ss.currentChunk.offset=Es,ss.currentChunk.moofOffset=ns,ss.currentChunk.trafIndex=Ps,ss.currentChunk.startTimestamp-=ss.startTimestampOffset;for(const ws of ss.currentChunk.samples)Es+=ws.size,ws.timestamp-=ss.startTimestampOffset,ws.decodeTimestamp-=ss.startTimestampOffset;Ks=Math.min(Ks,ss.currentChunk.startTimestamp)}const bs=Es-cs,os=bs>=2**32;if(os)for(const Ps of ws)Ps.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const Zs=cn(Gs,ws);if(this.boxWriter.writeBox(Zs),this.formatOptions.onMoof){const{data:ss,start:ws}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(ss,ws,Ks)}Hs(this.writer.getPos()===cs),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const Us=Uu(os);Us.size=bs,this.boxWriter.writeBox(Us),this.writer.seek(cs+(os?16:8));for(const Ps of ws)for(const ss of Ps.currentChunk.samples)this.writer.write(ss.data),ss.data=null;if(this.formatOptions.onMdat){const{data:ss,start:ws}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ss,ws)}for(const Ps of ws)Ps.finalizedChunks.push(Ps.currentChunk),this.finalizedChunks.push(Ps.currentChunk),Ps.currentChunk=null;ss&&await this.writer.flush()}async registerSampleFastStartReserve(ss,ws){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(ss,ws)):ss.sampleQueue.push(ws)}async createFastStartReserveMdat(){Hs(this.writer),Hs(this.boxWriter),this.ensureOneEnabledTrack();const ss=Pu(this),ws=this.boxWriter.measureBox(ss)+this.computeSampleTableSizeUpperBound()+4096;Hs(null!==this.ftypSize),this.writer.seek(this.ftypSize+ws),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Uu(!0),this.boxWriter.writeBox(this.mdat);for(const Gs of this.trackDatas){for(const ss of Gs.sampleQueue)await this.addSampleToTrack(Gs,ss);Gs.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){Hs("reserve"===this.fastStart);let ss=0;for(const ws of this.trackDatas){const Gs=ws.track.metadata.maximumPacketCount;Hs(void 0!==Gs),ss+=8*Math.ceil(2/3*Gs),ss+=4*Gs,ss+=8*Math.ceil(2/3*Gs),ss+=12*Math.ceil(2/3*Gs),ss+=4*Gs,ss+=8*Gs}return ss}async onTrackClose(ss){const ws=await this.mutex.acquire(),Gs=this.trackDatas.find((ws=>ws.track===ss));Gs&&(Gs.closed=!0,"subtitle"===Gs.type&&"webvtt"===ss.source._codec&&await this.processWebVTTCues(Gs,1/0),this.processTimestamps(Gs)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),ws()}ensureOneEnabledTrack(){for(const ss of["video","audio","subtitle"]){const ws=this.trackDatas.filter((ws=>ws.type===ss));if(0===ws.length)continue;if(!ws.some((ss=>!1!==ss.track.metadata.disposition?.default))){const ss=ws[0];ss.track.metadata.disposition={...ss.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){Hs(this.isFragmented);const ss=await this.mutex.acquire();try{for(const ss of this.trackDatas)"subtitle"===ss.type&&"webvtt"===ss.track.source._codec&&await this.processWebVTTCues(ss,1/0),this.processTimestamps(ss);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{ss()}}async finalize(){const ss=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const Gs of this.trackDatas)Gs.closed=!0,"subtitle"===Gs.type&&"webvtt"===Gs.track.source._codec&&await this.processWebVTTCues(Gs,1/0),this.processTimestamps(Gs);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const Gs of this.trackDatas){await this.finalizeCurrentChunk(Gs);const ss=fn(Gs);if(ss>0){let ws=0;for(const ss of Gs.samples)ws+=ss.size;Gs.avgBitrate=Math.round(8*ws/ss)}else Gs.avgBitrate=0;let ws=0,us=0,ns=0;for(let cs=0;cs<Gs.samples.length;cs++){const ss=Gs.samples[cs];for(us+=ss.size;ss.decodeTimestamp-Gs.samples[ws].decodeTimestamp>=1;)us-=Gs.samples[ws].size,ws++;ns=Math.max(ns,us)}if(Gs.maxBitrate=8*ns,null!==Gs.startTimestampOffset)for(let cs=0;cs<Gs.samples.length;cs++){const ss=Gs.samples[cs];ss.timestamp-=Gs.startTimestampOffset,ss.decodeTimestamp-=Gs.startTimestampOffset}}if(Hs(this.writer),Hs(this.boxWriter),"in-memory"===this.fastStart){let ss;this.mdat=Uu(!1);for(let Gs=0;Gs<2;Gs++){const ws=Pu(this),Gs=this.boxWriter.measureBox(ws);ss=this.boxWriter.measureBox(this.mdat);let us=this.writer.getPos()+Gs+ss;for(const ns of this.finalizedChunks){ns.offset=us;for(const{data:ws}of ns.samples)Hs(ws),us+=ws.byteLength,ss+=ws.byteLength}if(us<2**32)break;ss>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const ws=Pu(this);if(this.boxWriter.writeBox(ws),this.formatOptions.onMoov){const{data:ss,start:ws}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ss,ws)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=ss,this.boxWriter.writeBox(this.mdat);for(const Gs of this.finalizedChunks)for(const ss of Gs.samples)Hs(ss.data),this.writer.write(ss.data),ss.data=null;if(this.formatOptions.onMdat){const{data:ss,start:ws}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ss,ws)}}else if(this.isFragmented)if(this.isCmaf){const ss=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(ou()),this.boxWriter.writeBox(Zu(this,ss))}else{const ss=this.writer.getPos(),Gs=(ws=this.trackDatas,ju("mfra",void 0,[...ws.map(Un),Pn()]));this.boxWriter.writeBox(Gs);const us=this.writer.getPos()-ss;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(us)}else{Hs(this.mdat);const ss=this.boxWriter.offsets.get(this.mdat);Hs(void 0!==ss);const ws=this.writer.getPos()-ss;if(this.mdat.size=ws,this.mdat.largeSize=ws>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:ss,start:ws}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ss,ws)}const Gs=Pu(this);if("reserve"===this.fastStart){Hs(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Gs);const ss=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:ss})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Gs);if(this.formatOptions.onMoov){const{data:ss,start:ws}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ss,ws)}}var ws;ss()}}var Xn;!function(ss){ss[ss.EBML=440786851]="EBML",ss[ss.EBMLVersion=17030]="EBMLVersion",ss[ss.EBMLReadVersion=17143]="EBMLReadVersion",ss[ss.EBMLMaxIDLength=17138]="EBMLMaxIDLength",ss[ss.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",ss[ss.DocType=17026]="DocType",ss[ss.DocTypeVersion=17031]="DocTypeVersion",ss[ss.DocTypeReadVersion=17029]="DocTypeReadVersion",ss[ss.Void=236]="Void",ss[ss.Segment=408125543]="Segment",ss[ss.SeekHead=290298740]="SeekHead",ss[ss.Seek=19899]="Seek",ss[ss.SeekID=21419]="SeekID",ss[ss.SeekPosition=21420]="SeekPosition",ss[ss.Duration=17545]="Duration",ss[ss.Info=357149030]="Info",ss[ss.TimestampScale=2807729]="TimestampScale",ss[ss.MuxingApp=19840]="MuxingApp",ss[ss.WritingApp=22337]="WritingApp",ss[ss.Tracks=374648427]="Tracks",ss[ss.TrackEntry=174]="TrackEntry",ss[ss.TrackNumber=215]="TrackNumber",ss[ss.TrackUID=29637]="TrackUID",ss[ss.TrackType=131]="TrackType",ss[ss.FlagEnabled=185]="FlagEnabled",ss[ss.FlagDefault=136]="FlagDefault",ss[ss.FlagForced=21930]="FlagForced",ss[ss.FlagOriginal=21934]="FlagOriginal",ss[ss.FlagHearingImpaired=21931]="FlagHearingImpaired",ss[ss.FlagVisualImpaired=21932]="FlagVisualImpaired",ss[ss.FlagCommentary=21935]="FlagCommentary",ss[ss.FlagLacing=156]="FlagLacing",ss[ss.Name=21358]="Name",ss[ss.Language=2274716]="Language",ss[ss.LanguageBCP47=2274717]="LanguageBCP47",ss[ss.CodecID=134]="CodecID",ss[ss.CodecPrivate=25506]="CodecPrivate",ss[ss.CodecDelay=22186]="CodecDelay",ss[ss.SeekPreRoll=22203]="SeekPreRoll",ss[ss.DefaultDuration=2352003]="DefaultDuration",ss[ss.Video=224]="Video",ss[ss.PixelWidth=176]="PixelWidth",ss[ss.PixelHeight=186]="PixelHeight",ss[ss.DisplayWidth=21680]="DisplayWidth",ss[ss.DisplayHeight=21690]="DisplayHeight",ss[ss.DisplayUnit=21682]="DisplayUnit",ss[ss.AlphaMode=21440]="AlphaMode",ss[ss.Audio=225]="Audio",ss[ss.SamplingFrequency=181]="SamplingFrequency",ss[ss.Channels=159]="Channels",ss[ss.BitDepth=25188]="BitDepth",ss[ss.SimpleBlock=163]="SimpleBlock",ss[ss.BlockGroup=160]="BlockGroup",ss[ss.Block=161]="Block",ss[ss.BlockAdditions=30113]="BlockAdditions",ss[ss.BlockMore=166]="BlockMore",ss[ss.BlockAdditional=165]="BlockAdditional",ss[ss.BlockAddID=238]="BlockAddID",ss[ss.BlockDuration=155]="BlockDuration",ss[ss.ReferenceBlock=251]="ReferenceBlock",ss[ss.Cluster=524531317]="Cluster",ss[ss.Timestamp=231]="Timestamp",ss[ss.Cues=475249515]="Cues",ss[ss.CuePoint=187]="CuePoint",ss[ss.CueTime=179]="CueTime",ss[ss.CueTrackPositions=183]="CueTrackPositions",ss[ss.CueTrack=247]="CueTrack",ss[ss.CueClusterPosition=241]="CueClusterPosition",ss[ss.Colour=21936]="Colour",ss[ss.MatrixCoefficients=21937]="MatrixCoefficients",ss[ss.TransferCharacteristics=21946]="TransferCharacteristics",ss[ss.Primaries=21947]="Primaries",ss[ss.Range=21945]="Range",ss[ss.Projection=30320]="Projection",ss[ss.ProjectionType=30321]="ProjectionType",ss[ss.ProjectionPoseYaw=30323]="ProjectionPoseYaw",ss[ss.ProjectionPosePitch=30324]="ProjectionPosePitch",ss[ss.ProjectionPoseRoll=30325]="ProjectionPoseRoll",ss[ss.Attachments=423732329]="Attachments",ss[ss.AttachedFile=24999]="AttachedFile",ss[ss.FileDescription=18046]="FileDescription",ss[ss.FileName=18030]="FileName",ss[ss.FileMediaType=18016]="FileMediaType",ss[ss.FileData=18012]="FileData",ss[ss.FileUID=18094]="FileUID",ss[ss.Chapters=272869232]="Chapters",ss[ss.Tags=307544935]="Tags",ss[ss.Tag=29555]="Tag",ss[ss.Targets=25536]="Targets",ss[ss.TargetTypeValue=26826]="TargetTypeValue",ss[ss.TargetType=25546]="TargetType",ss[ss.TagTrackUID=25541]="TagTrackUID",ss[ss.TagEditionUID=25545]="TagEditionUID",ss[ss.TagChapterUID=25540]="TagChapterUID",ss[ss.TagAttachmentUID=25542]="TagAttachmentUID",ss[ss.SimpleTag=26568]="SimpleTag",ss[ss.TagName=17827]="TagName",ss[ss.TagLanguage=17530]="TagLanguage",ss[ss.TagString=17543]="TagString",ss[ss.TagBinary=17541]="TagBinary",ss[ss.ContentEncodings=28032]="ContentEncodings",ss[ss.ContentEncoding=25152]="ContentEncoding",ss[ss.ContentEncodingOrder=20529]="ContentEncodingOrder",ss[ss.ContentEncodingScope=20530]="ContentEncodingScope",ss[ss.ContentCompression=20532]="ContentCompression",ss[ss.ContentCompAlgo=16980]="ContentCompAlgo",ss[ss.ContentCompSettings=16981]="ContentCompSettings",ss[ss.ContentEncryption=20533]="ContentEncryption"}(Xn||(Xn={}));Xn.EBML,Xn.Segment,Xn.SeekHead,Xn.Info,Xn.Cluster,Xn.Tracks,Xn.Cues,Xn.Attachments,Xn.Chapters,Xn.Tags;const An=new Uint32Array(256);for(let tc=0;tc<256;tc++){let ss=tc<<24;for(let ws=0;ws<8;ws++)ss=2147483648&ss?ss<<1^79764919:ss<<1;An[tc]=ss>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const dn=new Uint32Array(256);for(let tc=0;tc<256;tc++){let ss=tc<<24;for(let ws=0;ws<8;ws++)ss=2147483648&ss?ss<<1^79764919:ss<<1;dn[tc]=ss>>>0&4294967295}const sc=ss=>{let ws=4294967295;for(let Gs=0;Gs<ss.length;Gs++){const us=ss[Gs];ws=(ws<<8^dn[ws>>>24^us])>>>0}return ws},wc=new Uint8Array(16);{const ss=Ys(wc);wc[0]=0,ss.setUint16(1,45069,!1),ss.setUint16(3,1,!1),wc[5]=193,wc[6]=0,wc[7]=0,ss.setUint16(8,1,!1),ss.setUint16(10,61440,!1),ss.setUint32(12,sc(wc.subarray(0,12)),!1)}const Gc=new Uint8Array(0);class uc{constructor(ss,ws,Gs,us){let ns=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,cs=arguments.length>5?arguments[5]:void 0,Es=arguments.length>6?arguments[6]:void 0;if(this.data=ss,this.type=ws,this.timestamp=Gs,this.duration=us,this.sequenceNumber=ns,ss===Gc&&void 0===cs)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===cs&&(cs=ss.byteLength),!(ss instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==ws&&"delta"!==ws)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(Gs))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(us)||us<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(ns))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(cs)||cs<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==Es&&("object"!==typeof Es||!Es))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==Es?.alpha&&!(Es.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==Es?.alphaByteLength&&(!Number.isInteger(Es.alphaByteLength)||Es.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=cs,this.sideData=Es??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===Gc}get microsecondTimestamp(){return Math.trunc(Kw*this.timestamp)}get microsecondDuration(){return Math.trunc(Kw*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:ss,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(ss,ws){if(!(ss instanceof EncodedVideoChunk||ss instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const Gs=new Uint8Array(ss.byteLength);return ss.copyTo(Gs),new uc(Gs,ss.type,ss.timestamp/1e6,(ss.duration??0)/1e6,void 0,void 0,ws)}clone(ss){if(void 0!==ss&&("object"!==typeof ss||null===ss))throw new TypeError("options, when provided, must be an object.");if(void 0!==ss?.data&&!(ss.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==ss?.type&&"key"!==ss.type&&"delta"!==ss.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==ss?.timestamp&&!Number.isFinite(ss.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==ss?.duration&&!Number.isFinite(ss.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==ss?.sequenceNumber&&!Number.isFinite(ss.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==ss?.sideData&&("object"!==typeof ss.sideData||null===ss.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new uc(ss?.data??this.data,ss?.type??this.type,ss?.timestamp??this.timestamp,ss?.duration??this.duration,ss?.sequenceNumber??this.sequenceNumber,this.byteLength,ss?.sideData??this.sideData)}}var nc;!function(ss){ss[ss.PCM=1]="PCM",ss[ss.IEEE_FLOAT=3]="IEEE_FLOAT",ss[ss.ALAW=6]="ALAW",ss[ss.MULAW=7]="MULAW",ss[ss.EXTENSIBLE=65534]="EXTENSIBLE"}(nc||(nc={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let cc=-1/0,Ec=-1/0,Jc=null;"undefined"!==typeof FinalizationRegistry&&(Jc=new FinalizationRegistry((ss=>{const ws=performance.now();"video"===ss.type?(ws-cc>=1e3&&(Fw._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),cc=ws),"undefined"!==typeof VideoFrame&&ss.data instanceof VideoFrame&&ss.data.close()):(ws-Ec>=1e3&&(Fw._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),Ec=ws),"undefined"!==typeof AudioData&&ss.data instanceof AudioData&&ss.data.close())})));const Kc=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(Kc);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class jc{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(ss){}close(){if(this._closingPromise)return;const ss=this._connectedTrack;if(!ss)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===ss.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==ss.output.state&&"finalized"!==ss.output.state&&ss.output._muxer.onTrackClose(ss)})()}async _flushOrWaitForOngoingClose(ss){return this._closingPromise??=(async()=>{await this._flushAndClose(ss),this._closed=!0})()}}class bc extends jc{constructor(ss){if(super(),!PG.includes(ss))throw new TypeError(`Invalid video codec \'${ss}\'. Must be one of: ${PG.join(", ")}.`);this._codec=ss}}const oc=(ss,ws)=>{if(ss.metadata.hasOnlyKeyPackets&&"key"!==ws.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class Zc extends bc{constructor(ss){super(ss)}add(ss,ws){if(!(ss instanceof uc))throw new TypeError("packet must be an EncodedPacket.");if(ss.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==ws&&(!ws||"object"!==typeof ws))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),oc(this._connectedTrack,ss),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,ss,ws)}}class Uc extends jc{constructor(ss){if(super(),!kG.includes(ss))throw new TypeError(`Invalid audio codec \'${ss}\'. Must be one of: ${kG.join(", ")}.`);this._codec=ss}}class Pc extends jc{constructor(ss){if(super(),!QG.includes(ss))throw new TypeError(`Invalid subtitle codec \'${ss}\'. Must be one of: ${QG.join(", ")}.`);this._codec=ss}}class xc{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((ss=>PG.includes(ss)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((ss=>kG.includes(ss)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((ss=>QG.includes(ss)))}_codecUnsupportedHint(ss){return""}_isFragmentedIsobmff(){return!1}}class qc extends xc{constructor(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!ss||"object"!==typeof ss)throw new TypeError("options must be an object.");if(void 0!==ss.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(ss.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==ss.minimumFragmentDuration&&(!Zw(ss.minimumFragmentDuration)||ss.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==ss.onFtyp&&"function"!==typeof ss.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==ss.onMoov&&"function"!==typeof ss.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==ss.onMdat&&"function"!==typeof ss.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==ss.onMoof&&"function"!==typeof ss.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==ss.metadataFormat&&!["mdir","mdta","udta","auto"].includes(ss.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=ss}getSupportedTrackCounts(){const ss=2**32-1;return{video:{min:0,max:ss},audio:{min:0,max:ss},subtitle:{min:0,max:ss},total:{min:0,max:ss}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(ss){return new Nn(ss,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class kc extends qc{constructor(ss){super(ss)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...PG,...qG,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...QG]}_codecUnsupportedHint(ss){return(new Mc).getSupportedCodecs().includes(ss)?" Switching to MOV will grant support for this codec.":""}}class Qc extends qc{constructor(ss){super(ss)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...PG,...qG,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...QG]}}class Mc extends qc{constructor(ss){super(ss)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...PG,...kG]}_codecUnsupportedHint(ss){return(new kc).getSupportedCodecs().includes(ss)?" Switching to MP4 will grant support for this codec.":""}}const lc=["video","audio","subtitle"];class Cc{constructor(ss,ws,Gs,us,ns){this.id=ss,this.output=ws,this.type=Gs,this.source=us,this.metadata=ns}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(ss){if(!(ss instanceof Cc))throw new TypeError("other must be an OutputTrack.");if(this===ss)return!1;const ws=Pw(this.metadata.group),Gs=Pw(ss.metadata.group);for(const us of ws){if(this.type!==ss.type&&Gs.some((ss=>us===ss)))return!0;if(Gs.some((ss=>us._pairedGroups.has(ss))))return!0}return!1}}class mc extends Cc{constructor(ss,ws,Gs,us){super(ss,ws,"video",Gs,us)}}class gc extends Cc{constructor(ss,ws,Gs,us){super(ss,ws,"audio",Gs,us)}}class rc extends Cc{constructor(ss,ws,Gs,us){super(ss,ws,"subtitle",Gs,us)}}class Dc{constructor(){this._pairedGroups=new Set}pairWith(ss){if(!(ss instanceof Dc))throw new TypeError("other must be an OutputTrackGroup.");if(this===ss)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(ss),ss._pairedGroups.add(this)}}const yc=ss=>{if(!ss||"object"!==typeof ss)throw new TypeError("metadata must be an object.");if(void 0!==ss.languageCode&&(ws=ss.languageCode,!Jw.test(ws)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var ws;if(void 0!==ss.name&&"string"!==typeof ss.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==ss.disposition&&(ss=>{if(!ss||"object"!==typeof ss)throw new TypeError("disposition must be an object.");if(void 0!==ss.default&&"boolean"!==typeof ss.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==ss.primary&&"boolean"!==typeof ss.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==ss.forced&&"boolean"!==typeof ss.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==ss.original&&"boolean"!==typeof ss.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==ss.commentary&&"boolean"!==typeof ss.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==ss.hearingImpaired&&"boolean"!==typeof ss.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==ss.visuallyImpaired&&"boolean"!==typeof ss.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(ss.disposition),void 0!==ss.maximumPacketCount&&(!Number.isInteger(ss.maximumPacketCount)||ss.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==ss.bitrate&&(!Number.isFinite(ss.bitrate)||ss.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==ss.averageBitrate&&(!Number.isFinite(ss.averageBitrate)||ss.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==ss.group&&!(ss.group instanceof Dc)&&(!Array.isArray(ss.group)||ss.group.some((ss=>!(ss instanceof Dc)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class Fc extends xw{get target(){const ss="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(ss);const ws=this._getRootTarget();if(bw(ws))throw new TypeError(ss);return ws}constructor(ss){if(super(),this.state="pending",this.defaultTrackGroup=new Dc,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new sw,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!ss||"object"!==typeof ss)throw new TypeError("options must be an object.");if(!(ss.format instanceof xc))throw new TypeError("options.format must be an OutputFormat.");if(!(ss.target instanceof hn||ss.target instanceof Ln))throw new TypeError("options.target must be a Target or a PathedTarget.");if(ss.target instanceof hn&&this._rememberTarget(ss.target),void 0!==ss.initTarget&&!(ss.initTarget instanceof hn)&&"function"!==typeof ss.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==ss.onFinalize&&"function"!==typeof ss.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=ss.format,this.Yo=ss.target,this._onFinalize=ss.onFinalize??null,this._initTarget=ss.initTarget??null,this._initTarget instanceof hn&&this._rememberTarget(this._initTarget),this._muxer=ss.format._createMuxer(this)}_getTargetValidated(ss){Hs(this.Yo instanceof Ln);const ws=this.Yo.getTarget(ss),Gs=ss=>{if(!(ss instanceof hn))throw new TypeError("getTarget must return a Target.");return ss};return bw(ws)?ws.then(Gs):Gs(ws)}async _getTarget(ss){Hs(this.Yo instanceof Ln);const ws=await this._getTargetValidated(ss);return this._emit("target",{target:ws,request:ss,isRoot:ss.isRoot}),"canceled"===this.state?await ws._close():this._rememberTarget(ws),ws}_rememberTarget(ss){this._unfinalizedTargets.add(ss),ss.on("finalized",(()=>this._unfinalizedTargets.delete(ss)),{once:!0})}async _getInitTarget(){if(Hs(null!==this._initTarget),this._initTarget instanceof hn)return this._initTarget;const ss=await this._initTarget();return"canceled"===this.state?await ss._close():this._rememberTarget(ss),ss}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.Yo instanceof hn)return this._emit("target",{target:this.Yo,request:null,isRoot:!0}),this._rootTarget=this.Yo,this.Yo;const ss={path:this.Yo.rootPath,isRoot:!0,mimeType:this.format.mimeType},ws=this._getTargetValidated(ss),Gs=ws=>("canceled"===this.state?ws._close():this._rememberTarget(ws),this._emit("target",{target:ws,request:ss,isRoot:!0}),this._rootTarget=ws,ws);return bw(ws)?this._rootTargetPromise=ws.then(Gs):Gs(ws)}_getRootWriter(ss){return this._rootWriterPromise??=(async()=>{const ws=await this._getRootTarget(),Gs=new Tn(ws,"boolean"===typeof ss?ss:ss(ws));return Gs.start(),Gs})()}addVideoTrack(ss){let ws=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ss instanceof bc))throw new TypeError("source must be a VideoSource.");if(yc(ws),void 0!==ws.rotation&&![0,90,180,270].includes(ws.rotation))throw new TypeError(`Invalid video rotation: ${ws.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==ws.flip&&"boolean"!==typeof ws.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==ws.transformationMatrix&&(!Array.isArray(ws.transformationMatrix)||9!==ws.transformationMatrix.length||!ws.transformationMatrix.every((ss=>Number.isFinite(ss)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==ws.frameRate&&(!Number.isFinite(ws.frameRate)||ws.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${ws.frameRate}. Must be a positive number.`);if(void 0!==ws.hasOnlyKeyPackets&&"boolean"!==typeof ws.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==ws.canBeTransparent&&"boolean"!==typeof ws.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==ws.decoderConfig&&eG({decoderConfig:ws.decoderConfig},ss._codec),void 0!==ws.primingPacket){if(!(ws.primingPacket instanceof uc))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===ws.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Gs={...ws};return Gs.group??=this.defaultTrackGroup,this._addTrack(new mc(this.tracks.length+1,this,ss,Gs))}addAudioTrack(ss){let ws=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ss instanceof Uc))throw new TypeError("source must be an AudioSource.");if(yc(ws),void 0!==ws.decoderConfig&&HG({decoderConfig:ws.decoderConfig},ss._codec),void 0!==ws.primingPacket){if(!(ws.primingPacket instanceof uc))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===ws.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Gs={...ws};return Gs.group??=this.defaultTrackGroup,this._addTrack(new gc(this.tracks.length+1,this,ss,Gs))}addSubtitleTrack(ss){let ws=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ss instanceof Pc))throw new TypeError("source must be a SubtitleSource.");yc(ws);const Gs={...ws};return Gs.group??=this.defaultTrackGroup,this._addTrack(new rc(this.tracks.length+1,this,ss,Gs))}setMetadataTags(ss){if((ss=>{if(!ss||"object"!==typeof ss)throw new TypeError("tags must be an object.");if(void 0!==ss.title&&"string"!==typeof ss.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==ss.description&&"string"!==typeof ss.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==ss.artist&&"string"!==typeof ss.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==ss.album&&"string"!==typeof ss.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==ss.albumArtist&&"string"!==typeof ss.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==ss.trackNumber&&(!Number.isInteger(ss.trackNumber)||ss.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==ss.tracksTotal&&(!Number.isInteger(ss.tracksTotal)||ss.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==ss.discNumber&&(!Number.isInteger(ss.discNumber)||ss.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==ss.discsTotal&&(!Number.isInteger(ss.discsTotal)||ss.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==ss.genre&&"string"!==typeof ss.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==ss.date&&(!(ss.date instanceof Date)||Number.isNaN(ss.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==ss.beatsPerMinute&&(!Number.isInteger(ss.beatsPerMinute)||ss.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==ss.lyrics&&"string"!==typeof ss.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==ss.images){if(!Array.isArray(ss.images))throw new TypeError("tags.images, when provided, must be an array.");for(const ws of ss.images){if(!ws||"object"!==typeof ws)throw new TypeError("Each image in tags.images must be an object.");if(!(ws.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof ws.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(ws.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==ss.comment&&"string"!==typeof ss.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==ss.raw){if(!ss.raw||"object"!==typeof ss.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const ws of Object.values(ss.raw))if(null!==ws&&"string"!==typeof ws&&(!Array.isArray(ws)||!ws.every((ss=>"string"===typeof ss)))&&!(ws instanceof Uint8Array)&&!(ws instanceof kw)&&!(ws instanceof Qw)&&!qw(ws))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(ss),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=ss}_addTrack(ss){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(ss.source._connectedTrack)throw new Error("Source is already used for a track.");const ws=this.format.getSupportedTrackCounts(),Gs=this.tracks.reduce(((ws,Gs)=>ws+(Gs.type===ss.type?1:0)),0),us=ws[ss.type].max;if(Gs===us)throw new Error(0===us?`${this.format._name} does not support ${ss.type} tracks.`:`${this.format._name} does not support more than ${us} ${ss.type} track`+(1===us?"":"s")+".");const ns=ws.total.max;if(this.tracks.length===ns)throw new Error(`${this.format._name} does not support more than ${ns} tracks`+(1===ns?"":"s")+" in total.");if(ss.isVideoTrack()){const ws=this.format.getSupportedVideoCodecs();if(0===ws.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(ss.source._codec));if(!ws.includes(ss.source._codec))throw new Error(`Codec \'${ss.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${ws.map((ss=>`\'${ss}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ss.source._codec))}else if(ss.isAudioTrack()){const ws=this.format.getSupportedAudioCodecs();if(0===ws.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(ss.source._codec));if(!ws.includes(ss.source._codec))throw new Error(`Codec \'${ss.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${ws.map((ss=>`\'${ss}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ss.source._codec))}else if(ss.isSubtitleTrack()){const ws=this.format.getSupportedSubtitleCodecs();if(0===ws.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(ss.source._codec));if(!ws.includes(ss.source._codec))throw new Error(`Codec \'${ss.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${ws.map((ss=>`\'${ss}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ss.source._codec))}return this.tracks.push(ss),ss.source._connectedTrack=ss,ss}hasEnoughTracks(){const ss=this.format.getSupportedTrackCounts();for(const Gs of lc){if(this.tracks.reduce(((ss,ws)=>ss+(ws.type===Gs?1:0)),0)<ss[Gs].min)return!1}const ws=ss.total.min;return!(this.tracks.length<ws)}async start(){const ss=this.format.getSupportedTrackCounts();for(const Gs of lc){const ws=this.tracks.reduce(((ss,ws)=>ss+(ws.type===Gs?1:0)),0),us=ss[Gs].min;if(ws<us)throw new Error(us===ss[Gs].max?`${this.format._name} requires exactly ${us} ${Gs} track${1===us?"":"s"}.`:`${this.format._name} requires at least ${us} ${Gs} track${1===us?"":"s"}.`)}const ws=ss.total.min;if(this.tracks.length<ws)throw new Error(ws===ss.total.max?`${this.format._name} requires exactly ${ws} track`+(1===ws?"":"s")+".":`${this.format._name} requires at least ${ws} track`+(1===ws?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(Fw._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const ss=this._mutex.acquire();try{await this._muxer.start();const ss=this.tracks.map((ss=>ss.source._start()));await Promise.all(ss)}finally{(await ss)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const ss=await this._mutex.acquire();try{const ss=this.tracks.map((ss=>ss.source._flushOrWaitForOngoingClose(!0)));await Promise.all(ss),await Promise.all([...this._unfinalizedTargets].map((ss=>ss._close()))),this._unfinalizedTargets.clear()}finally{ss()}})():void("finalized"===this.state&&Fw._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Fw._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const ss=await this._mutex.acquire();try{const ss=this.tracks.map((ss=>ss.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(ss),await this._muxer.finalize(),this._rootWriterPromise){const ss=await this._rootWriterPromise;ss.finalized||(await ss.flush(),await ss.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(ws){throw this.state="canceled",ws}finally{await Promise.all([...this._unfinalizedTargets].map((ss=>ss._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),ss()}})()}}class zc{constructor(ss,ws,Gs,us,ns){this.frameDurationS=Gs,this.onFragment=ns,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=ws,this.lastTimestampUs=ws;const cs=ss=>{this.boxes.push(ss)};this.output=new Fc({format:new kc({fastStart:"fragmented",minimumFragmentDuration:us,onFtyp:cs,onMoov:cs,onMoof:cs,onMdat:ss=>{cs(ss),this.fragmentDone()}}),target:new Wn}),this.source=new Zc(ss),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(ss,ws){const Gs=new Uint8Array(ss.byteLength);ss.copyTo(Gs),this.addData(Gs,ss.type,ss.timestamp,ws)}addData(ss,ws,Gs,us){const ns=new uc(ss,ws,(Gs-this.firstTimestampUs)/1e6,this.frameDurationS),cs=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,Gs),this.pending=this.pending.then((()=>(this.addingTimestampUs=Gs,this.source.add(ns,cs?{decoderConfig:us}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var ss;const ws=Oc(this.boxes);this.boxes=[],this.onFragment({bytes:ws,endUs:null!==(ss=this.addingTimestampUs)&&void 0!==ss?ss:this.lastTimestampUs+1e6*this.frameDurationS})}}function Oc(ss){const ws=new Uint8Array(ss.reduce(((ss,ws)=>ss+ws.byteLength),0));let Gs=0;for(const us of ss)ws.set(us,Gs),Gs+=us.byteLength;return ws}class Ic{constructor(ss,ws,Gs,us){this.plan=ss,this.emit=Gs,this.onSlotsLow=us,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=ws}get partCount(){return this.nextIndex}addFragment(ss){let{bytes:ws,endUs:Gs}=ss;this.pendingBytes>0&&this.pendingBytes+ws.byteLength>this.plan.maxBytes&&this.emitPending();let us=0;for(;ws.byteLength-us>this.plan.maxBytes-this.pendingBytes;){const ss=this.plan.maxBytes-this.pendingBytes;this.hold(ws.subarray(us,us+ss)),us+=ss,this.emitPending()}this.hold(ws.subarray(us)),this.completeUntilUs=Gs,Gs-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(ss){this.pending.push(ss),this.pendingBytes+=ss.byteLength}emitPending(){var ss;const ws=Oc(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(ss=this.completeUntilUs)&&void 0!==ss?ss:this.partStartUs,this.emit({index:this.nextIndex++,bytes:ws,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class ec{constructor(ss,ws,Gs,us){let ns=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,cs=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=ss,this.partPlan=ws,this.post=Gs,this.onSegmentEncoded=us,this.journal=ns,this.onMuxFailed=cs,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(ss){const ws=Bs()-ss;(ws<this.epochOffsetMs||ws-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=ws)}recordingMs(ss){return ss/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(ss){const ws=null===this.segment?0:(ss-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||ws>=this.segmentDurationMs))&&(this.pendingCutUs=ss);const Gs=this.keyFrameMissed||this.pendingCutUs===ss;return this.cutRequested=!1,this.keyFrameMissed=!1,Gs}onChunk(ss,ws,Gs){if(null!==ws&&void 0!==ws&&ws.decoderConfig&&(this.decoderConfig=ws.decoderConfig),null!==this.pendingCutUs&&ss.timestamp>=this.pendingCutUs){if("key"!==ss.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(ss.timestamp,Gs),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const us=this.segment;if(null===us.journalHeader)return us.mp4.add(ss,this.decoderConfig),ss.byteLength;const ns=new Uint8Array(ss.byteLength);return ss.copyTo(ns),us.mp4.addData(ns,ss.type,ss.timestamp,this.decoderConfig),us.chunkTimestampsUs.push(ss.timestamp),us.unjournaled.push({recordingId:us.journalHeader.recordingId,segmentId:us.journalId,index:us.chunkCount++,timestampUs:ss.timestamp,key:"key"===ss.type,data:ns}),performance.now()-us.lastJournalMs>=250&&this.journalChunks(us),ss.byteLength}openSegment(ss,ws){const Gs=this.nextJournalId++,us=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:Gs,containerCodec:ws.containerCodec,codec:ws.codec,width:ws.width,height:ws.height,fps:ws.fps,decoderConfig:this.decoderConfig,firstTimestampUs:ss,epochOffsetMs:this.epochOffsetMs}:null,ns=[],cs=new Ic(this.partPlan,ss,(cs=>{this.postPart(Gs,ws,ss,cs,null===us?null:ns)}),(()=>{var ss;(null===(ss=this.segment)||void 0===ss?void 0:ss.journalId)===Gs&&this.requestCut()})),Es=this.partPlan.keyframeIntervalMs/1e3*.9,Ks=new zc(ws.containerCodec,ss,1/ws.fps,Es,(ss=>{cs.addFragment(ss)}));return this.post({type:"videoSegmentOpened",journalId:Gs}),{mp4:Ks,parts:cs,format:ws,journalId:Gs,journalHeader:us,unjournaled:[],chunkTimestampsUs:ns,chunkCount:0,lastJournalMs:performance.now()}}postPart(ss,ws,Gs,us,ns){const{width:cs,height:Es,codec:Ks,fps:bs}=ws,{startMs:os}=function(ss,ws,Gs,us){const ns=ss/1e3+Gs;return{startMs:ns,endMs:ns+ws/1e3+1e3/us}}(Gs,0,this.epochOffsetMs,bs),{completeUntilUs:Zs}=us,Us=null===Zs?os:this.recordingMs(Zs),Ps=us.bytes.buffer,xs=null===ns||null===Zs?null:function(ss,ws){let Gs=0,us=ss.length;for(;Gs<us;){const ns=Gs+us>>1;ss[ns]<ws?Gs=ns+1:us=ns}return Gs}(ns,Zs);this.post({type:"videoPart",journalId:ss,index:us.index,bytes:Ps,meta:{startMs:os,endMs:Us,width:cs,height:Es,codec:Ks},completeUntilUs:Zs,completeUntilIndex:xs},[Ps])}journalChunks(ss){const ws=ss.journalHeader;null!==this.journal&&null!==ws&&0!==ss.unjournaled.length&&(ws.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...ws},ss.unjournaled),ss.unjournaled=[],ss.lastJournalMs=performance.now())}closeSegment(ss){const ws=this.segment;this.segment=null,this.pendingCutUs=null,null!==ws&&(ss&&this.onSegmentEncoded(),this.journalChunks(ws),this.finishing=this.finishing.then((async()=>{let ss=null;try{await ws.mp4.finish()}catch(Gs){ss=Gs}ws.parts.finish(),this.post({type:"videoSegmentClosed",journalId:ws.journalId,parts:ws.parts.partCount}),null!==ss&&(console.error("Failed to finish a session replay video segment.",ss),this.onMuxFailed(ss instanceof Error?ss.message:String(ss)))})).catch((ss=>{console.error("Failed to close a session replay video segment.",ss)})))}whenFinished(){return this.finishing}}function Bc(ss,ws){return null!==ss&&ws>=ss}class Hc{constructor(ss,ws,Gs,us,ns){let cs=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=ss,this.cssSize=Gs,this.post=us,this.encoderPreference=ns,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new Ds,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new xs(function(ss){const ws=Us.map((ws=>Ps(ss,ws)));let Gs=ws.length-1;for(;Gs>0&&ws[Gs].maxFps===ws[Gs-1].maxFps&&ws[Gs].maxMacroblocks===ws[Gs-1].maxMacroblocks;)Gs--;return Gs}(ss)),this.limiter=new ls(ss.maxFps),this.captureFps=ss.maxFps,this.segmenter=new ec(ss.segmentDurationMs,ws,us,(()=>{this.encoderFailures=0}),cs,(ss=>{this.stopVideo(`Muxer failed: ${ss}`)})),this.still=new Os(us),this.stats=this.emptyStats()}handleFrame(ss,ws,Gs){const us=performance.now();try{this.stats.deliveredFrames++;const ns=ss.timestamp/1e3;if(this.segmenter.noteFrameArrival(ns),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(ns))return void this.stats.droppedForFpsCap++;if(this.still.offer(ss,this.segmenter.recordingMs(ss.timestamp)),null===Gs)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(ws),this.noteCaptureFps(Gs,us),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(Bc(this.rebuildDueMs,us)||Bc(this.fpsRebuildDueMs,us)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=Bc(this.rebuildDueMs,us)?null:this.rebuildDueMs,this.fpsRebuildDueMs=Bc(this.fpsRebuildDueMs,us)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,ss)}finally{ss.close();const ws=performance.now()-us;this.stats.workerBusyMs+=ws,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,ws),this.maybePostStats(us)}}resize(ss){0!==ss.width&&0!==ss.height&&(this.cssSize=ss,this.scheduleRebuildIfSizeChanged())}updateHealth(ss,ws){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const Gs=this.quality.getLevelIndex(),us=this.levelLimits().maxMacroblocks,ns=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:ss,pingMs:ws});if(this.backpressureDropsSinceHealth=0,ns){const{maxFps:ss,maxMacroblocks:ws}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:ss,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(ss),this.quality.getLevelIndex()<Gs?this.rebuildDueMs=performance.now()+2e3:(null===this.active||ws!==us||ss<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(ss){return this.hidden=ss,ss?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(ss){this.suspended=!0;const ws=this.operations.then(ss).catch((ss=>{console.error("Session replay encoder operation failed.",ss)})).finally((()=>{this.operations===ws&&(this.suspended=!1)}));return this.operations=ws,ws}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var ss;null===(ss=this.active)||void 0===ss||ss.encoder.close(),this.active=null}async drainAndCloseSegment(){const ss=this.active;null===ss||await async function(ss,ws){let Gs;const us=new Promise((ss=>{Gs=setTimeout((()=>{ss(!1)}),ws)}));try{return await Promise.race([ss.then((()=>!0)),us])}finally{clearTimeout(Gs)}}(ss.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(ss,"flush timed out")}encode(ss,ws){const Gs=this.segmenter.needsKeyFrame(ws.timestamp)||ws.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;Gs&&(this.lastKeyframeUs=ws.timestamp);const us=this.scaleToEncoder(ss,ws);try{ss.encoder.encode(us,{keyFrame:Gs})}catch(ns){return void(ns instanceof DOMException&&("InvalidStateError"===ns.name||"EncodingError"===ns.name)?this.failEncoder(ss,ns.message):++this.refusedFrames>=30?this.failEncoder(ss,`refused 30 frames in a row: ${String(ns)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",ns))}finally{us!==ws&&us.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(ss,ws){let Gs=ws;if(!this.scalerFailed)try{Gs=this.scaler.scale(ws,ss.size)}catch(us){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",us)}return Gs.displayWidth===ss.size.width&&Gs.displayHeight===ss.size.height||(ss.sentMismatchedFrame=!0),Gs}onEncoderOutput(ss,ws,Gs){const us=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(ss,ws,{containerCodec:Gs.candidate.containerCodec,codec:Gs.candidate.config.codec,width:Gs.size.width,height:Gs.size.height,fps:Gs.fps}),this.stats.workerBusyMs+=performance.now()-us}noteBackingSize(ss){null!==this.backingSize&&qs(this.backingSize,ss)||(this.backingSize=ss,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(ss,ws){this.captureFps=ss,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=ws+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(ss){return!qs(ss.size,this.targetSize())||ss.maxMacroblocks!==this.levelLimits().maxMacroblocks||ss.fps!==this.encodeFps()}targetSize(){var ss;return function(ss,ws,Gs){const us=ws.width*ws.height<ss.width*ss.height?ws:ss;let ns=ks(Math.max(us.width,64)),cs=ks(Math.max(us.height,64));if(Qs({width:ns,height:cs})>Gs){const ss=ns,ws=cs;for(ns=ks(ns*Math.sqrt(16*Gs*16/(ns*cs))),cs=ks(ns*ws/ss);Qs({width:ns,height:cs})>Gs;)ns-=2,cs=ks(ns*ws/ss)}return{width:ns,height:cs}}(this.cssSize,null!==(ss=this.backingSize)&&void 0!==ss?ss:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||qs(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const ss=performance.now(),ws=this.encodeFps(),Gs=this.targetSize(),{maxMacroblocks:us}=this.levelLimits(),ns=us/this.config.maxMacroblocks,cs=function(ss){const ws={width:ss.width,height:ss.height,bitrate:ss.bitrate,framerate:ss.maxFps},Gs=[],us=[ss.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],ns=ss.preferQualityLatency?rs:gs;for(const cs of us)for(const ss of Cs)for(const us of ms)for(const Es of ns)Gs.push({config:{...ws,codec:ss,hardwareAcceleration:cs,bitrateMode:us,latencyMode:Es,avc:{format:"avc"}},containerCodec:"avc"});return Gs.push({config:{...ws,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),Gs}({...Gs,bitrate:Math.round(Ms(this.config,Gs,ns)*ws/this.config.maxFps),maxFps:ws,...this.encoderPreference});let Es=null,Ks=0;for(let Us=this.firstViableCandidate;Us<cs.length&&null===Es;Us++){const ss=await VideoEncoder.isConfigSupported(cs[Us].config).catch((ss=>(console.warn("VideoEncoder.isConfigSupported threw.",cs[Us].config,ss),null)));null!==ss&&void 0!==ss&&ss.supported&&(Es=cs[Us],Ks=Us,this.firstViableCandidate=Us)}if(null===Es)return void this.markUnavailable(`No supported encoder config at ${Gs.width}x${Gs.height}`);const bs=new VideoEncoder({output:(ss,ws)=>{this.onEncoderOutput(ss,ws,os)},error:ss=>{this.failEncoder(os,ss.message)}}),os={encoder:bs,candidates:cs,candidateIndex:Ks,candidate:Es,size:Gs,fps:ws,maxMacroblocks:us,sentMismatchedFrame:!1};this.active=os,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=Bc(this.rebuildDueMs,ss)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{bs.configure(Es.config)}catch(Zs){return void this.failEncoder(os,Zs instanceof Error?Zs.message:String(Zs))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return Ps(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(ss,ws){console.error("Session replay encoder failed.",ss.candidate.config,ws),this.active===ss&&(this.active=null,"closed"!==ss.encoder.state&&ss.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(ss,ws,Gs){var us;let ns=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const cs=null===(us=ss[ws])||void 0===us?void 0:us.config.hardwareAcceleration;if(!("prefer-hardware"===cs&&Gs||"no-preference"!==cs&&ns))return ws+1;for(let Es=ws+1;Es<ss.length;Es++)if(ss[Es].config.hardwareAcceleration!==cs)return Es;return ss.length}(ss.candidates,ss.candidateIndex,ss.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${ws}`))}stopVideo(ss){if(this.unavailable)return;const ws=this.active;this.active=null,null!==ws&&"closed"!==ws.encoder.state&&ws.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(ss)}markUnavailable(ss){console.warn(`Session replay video stopped: ${ss}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:ss})}))}maybePostStats(ss){var ws,Gs,us,ns;const cs=ss-this.statsWindowStartMs;if(cs<5e3)return;const Es=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:cs,qualityLevel:this.quality.getLevelIndex(),codec:null!==(ws=null===Es||void 0===Es?void 0:Es.candidate.config.codec)&&void 0!==ws?ws:null,hardwareAcceleration:null!==(Gs=null===Es||void 0===Es?void 0:Es.candidate.config.hardwareAcceleration)&&void 0!==Gs?Gs:null,encodeWidth:null!==(us=null===Es||void 0===Es?void 0:Es.size.width)&&void 0!==us?us:0,encodeHeight:null!==(ns=null===Es||void 0===Es?void 0:Es.size.height)&&void 0!==ns?ns:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=ss}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let Tc=null,hc=0;function Sc(ss){let ws=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(ss,{transfer:ws})}self.onmessage=ss=>{const ws=ss.data;switch(ws.type){case"init":Tc=new Hc(ws.videoConfig,ws.partPlan,ws.cssSize,Sc,ws.encoderPreference,ws.journalRecordingId&&os.supported?{recordingId:ws.journalRecordingId,journal:new os}:null);break;case"frame":if(null===Tc){console.warn("Session replay video worker got a frame before its pipeline started"),ws.image.close();break}!function(ss,ws,Gs,us,ns){if(ws instanceof VideoFrame)return void ss.handleFrame(ws,us,ns);let cs;try{cs=new VideoFrame(ws,{timestamp:Gs})}catch(Es){return 0===hc++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",Es),void(30===hc&&ss.stopVideo(`Bitmap frames keep failing: ${Es instanceof Error?Es.message:String(Es)}`))}finally{ws.close()}hc=0,ss.handleFrame(cs,us,ns)}(Tc,ws.image,ws.timestampUs,ws.nZ,ws.captureFps);break;case"resize":Tc.resize(ws.cssSize);break;case"health":Tc.updateHealth(ws.gameFps,ws.pingMs);break;case"hidden":Tc.setHidden(ws.hidden);break;case"flush":Tc.flushSegment();break;case"cut":Tc.cutAtNextFrame();break;case"gameJoined":Tc.gameJoined()}}})();', "Worker", void 0, Gs.p + "sessionReplayVideo.worker.356ebea2.worker.js")
    }

    function Uw(ss) {
      return Math.max(2, 2 * Math.floor(ss / 2))
    }

    function Pw(ss) {
      return Math.ceil(ss.width / 16) * Math.ceil(ss.height / 16)
    }
    class xw {
      constructor(ss) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / ss
      }
      setMaxFps(ss) {
        const ws = 1e3 / ss;
        this.nextDueMs += ws - this.intervalMs, this.intervalMs = ws
      }
      shouldKeep(ss) {
        return !(ss < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = ss - this.nextDueMs > this.intervalMs ? ss + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class qw {
      constructor(ss, ws, Gs) {
        this.budgetMsPerSecond = ss, this.minFps = ws, this.smoothedCostMs = Gs
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(ss) {
        const ws = this.paused ? .5 : .05;
        this.smoothedCostMs += (ss - this.smoothedCostMs) * ws
      }
      maxFps(ss) {
        return this.paused ? .1 : Math.min(ss, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class kw {
      static isSupported() {
        const ss = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== ss && "requestFrame" in ss.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(ss, ws, Gs) {
        this.onFrame = ws, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = ss.captureStream(0);
        const us = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in us ? us : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Gs), this.video.requestVideoFrameCallback(this.onVideoFrame)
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
    class Qw {
      constructor(ss, ws, Gs, us, ns) {
        this.worker = ss, this.grab = us, this.events = ns, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = Gs.msPerSecond, this.frameCostFloorMs = Gs.frameCostFloorMs, this.budget = new qw(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = ws, this.captureFps = this.budgetedFps(), this.frameLimiter = new xw(this.captureFps)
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
          const ws = new kw(ss.canvas, (ss => {
            this.onStreamFrame(ss)
          }), (ss => {
            this.stream === ws && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${ss instanceof Error?ss.message:String(ss)}`))
          }));
          this.stream = ws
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
          ws = this.render;
        if (null === ws) return;
        const Gs = performance.now();
        if (null !== this.pendingGrab) {
          if (Gs - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(ss)) return;
        const us = {
          startMs: Gs,
          timestampUs: Math.round(1e3 * ss),
          nZ: {
            width: ws.canvas.width,
            height: ws.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, us) : "bitmap" === this.grab.path ? this.grabBitmap(ws.canvas, us) : this.grabVideoFrame(ws.canvas, us)
      }
      requestStreamFrame(ss, ws) {
        this.pendingGrab = ws;
        try {
          ss.request()
        } catch (Gs) {
          return this.pendingGrab = null, void this.grabFailed(Gs)
        }
        ws.syncMs = performance.now() - ws.startMs
      }
      grabVideoFrame(ss, ws) {
        let Gs;
        try {
          Gs = new VideoFrame(ss, {
            timestamp: ws.timestampUs
          })
        } catch (us) {
          return void this.grabFailed(us)
        }
        this.deliver(Gs, ws), this.recordCost(Math.max(2 * (performance.now() - ws.startMs), this.frameCostFloorMs))
      }
      grabBitmap(ss, ws) {
        const Gs = this.grab.cssSize(),
          us = function(ss, ws, Gs) {
            const us = ws.width * ws.height < ss.width * ss.height ? ws : ss;
            let ns = Uw(Math.max(us.width, 64)),
              cs = Uw(Math.max(us.height, 64));
            if (Pw({
                width: ns,
                height: cs
              }) > Gs) {
              const ss = ns,
                ws = cs;
              for (ns = Uw(ns * Math.sqrt(16 * Gs * 16 / (ns * cs))), cs = Uw(ns * ws / ss); Pw({
                  width: ns,
                  height: cs
                }) > Gs;) ns -= 2, cs = Uw(ns * ws / ss)
            }
            return {
              width: ns,
              height: cs
            }
          }(0 === Gs.width ? ws.nZ : Gs, ws.nZ, this.grab.maxMacroblocks);
        this.pendingGrab = ws, createImageBitmap(ss, {
          resizeWidth: us.width,
          resizeHeight: us.height,
          resizeQuality: "low"
        }).then((ss => {
          this.pendingGrab === ws ? (this.pendingGrab = null, this.deliverMeasured(ss, ws)) : ss.close()
        }), (ss => {
          this.pendingGrab === ws && (this.pendingGrab = null, this.grabFailed(ss))
        })), ws.syncMs = performance.now() - ws.startMs
      }
      onStreamFrame(ss) {
        const ws = this.pendingGrab;
        if (null === ws) return;
        this.pendingGrab = null;
        const Gs = performance.now();
        let us;
        try {
          us = new VideoFrame(ss, {
            timestamp: ws.timestampUs
          })
        } catch (ns) {
          return void this.grabFailed(ns)
        }
        ws.syncMs += performance.now() - Gs, this.deliverMeasured(us, ws)
      }
      deliverMeasured(ss, ws) {
        const Gs = performance.now();
        this.deliver(ss, ws), this.recordCost(Math.max(ws.syncMs + performance.now() - Gs, this.frameCostFloorMs))
      }
      deliver(ss, ws) {
        const Gs = {
          type: "frame",
          image: ss,
          timestampUs: ws.timestampUs,
          nZ: ws.nZ,
          captureFps: ws.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(Gs, [ss])
        } catch (us) {
          return ss.close(), void this.grabFailed(us)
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
        const ws = this.budgetMsPerSecond > 0 && this.budget.paused;
        ws !== this.paused && (this.paused = ws, this.events.pausedChanged(ws, this.budget.averageCostMs), ws && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var Mw = Gs(1505);
    class lw {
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
        const ws = (0, Mw.cb)().gameRender();
        if (null === ws || ws.canvas === this.canvas) return ws;
        const Gs = null !== this.canvas;
        return this.canvas = ws.canvas, this.observe(ws.canvas, null !== (ss = ws.contextEvents) && void 0 !== ss ? ss : ws.canvas), Gs ? this.events.onCanvasSwapped(ws) : this.events.onFirstCanvas(ws), ws
      }
      stop() {
        var ss, ws;
        null === (ss = this.resizeObserver) || void 0 === ss || ss.disconnect(), null === (ws = this.listeners) || void 0 === ws || ws.abort()
      }
      observe(ss, ws) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: Gs
        } = this.listeners;
        ws.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: Gs
        }), ws.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: Gs
        });
        const us = ss.getBoundingClientRect();
        this.size = {
          width: Math.round(us.width),
          height: Math.round(us.height)
        }, this.resizeObserver = new ResizeObserver((ss => {
          const ws = ss[ss.length - 1].contentRect,
            Gs = {
              width: Math.round(ws.width),
              height: Math.round(ws.height)
            };
          0 !== Gs.width && 0 !== Gs.height && (this.size = Gs, this.events.onResized(Gs))
        })), this.resizeObserver.observe(ss)
      }
    }
    const Cw = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      mw = 12e4;
    class gw extends Error {
      constructor(ss, ws) {
        super(ws), this.reason = ss
      }
    }
    class rw {
      constructor(ss, ws, Gs, us, ns) {
        this.access = ss, this.uploadToken = ws, this.transport = Gs, this.callbacks = us, this.options = ns, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      open(ss, ws) {
        this.segments.set(ss, {
          journalId: ss,
          sequence: ws,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(ss, ws) {
        const Gs = this.segments.get(ss);
        if (void 0 !== Gs) {
          Gs.parts.push(ws), Gs.bytes += ws.bytes.byteLength, !Gs.cut && null === Gs.totalParts && Gs.bytes > this.options.maxHeldBytes / 2 && (Gs.cut = !0, this.callbacks.cut());
          for (const ss of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(ss, "byteCap"), this.downUntilMs = this.options.nowMs() + mw
          }
          this.pump()
        }
      }
      close(ss, ws) {
        const Gs = this.segments.get(ss);
        void 0 !== Gs && (Gs.totalParts = ws, this.pump())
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
        for (const ws of this.segments.values()) ss += ws.bytes;
        return ss
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let ws = this.nextWork(); null !== ws; ws = this.nextWork()) try {
            await this.advance(ws)
          } catch (ss) {
            const Gs = ss instanceof gw ? ss.reason : "unreachable",
              us = "unreachable" === Gs || "refused" === Gs;
            console.warn(`Session replay part joiner failed on video segment ${ws.sequence}; uploading ${us?"every held segment":"it"} straight to storage.`, ss), "unreachable" === Gs && (this.downUntilMs = this.options.nowMs() + mw);
            for (const ns of us ? [...this.segments.values()] : [ws]) this.handBack(ns, Gs)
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
        for (let ws = 0; this.owns(ss.journalId); ws++) {
          const Gs = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: ss.sequence,
            parts: ss.parts.length
          })));
          if (!this.owns(ss.journalId)) return;
          if ("stored" === Gs.outcome && Gs.stored.parts === ss.parts.length) return this.segments.delete(ss.journalId), void this.callbacks.stored(ss.journalId, ss.sequence, Gs.stored);
          if ("missing" !== Gs.outcome || ws >= 2) throw this.failure(Gs);
          for (const ws of Gs.parts) {
            if (!this.owns(ss.journalId)) return;
            const Gs = ss.parts[ws];
            if (void 0 === Gs) throw new gw("missing", `the joiner asked for part ${ws} of ${ss.parts.length}`);
            this.expectHeld(await this.sendPart(ss, Gs))
          }
        }
      }
      sendPart(ss, ws) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: ss.sequence,
          index: ws.index,
          meta: {
            ...ws.meta,
            startMs: Math.round(ws.meta.startMs),
            endMs: Math.round(ws.meta.endMs)
          },
          completeUntilUs: ws.completeUntilUs
        }, ws.bytes)))
      }
      expectHeld(ss) {
        if ("buffered" !== ss.outcome) throw this.failure(ss)
      }
      failure(ss) {
        if ("refused" === ss.outcome) return this.refused = !0, new gw("refused", `refused: ${ss.reason}`);
        const ws = "stored" === ss.outcome ? "shortStored" : "missing" === ss.outcome ? "missing" : "closed";
        return new gw(ws, `answered ${ss.outcome}`)
      }
      async request(ss) {
        for (let Gs = 1;; Gs++) {
          try {
            return await ss()
          } catch (ws) {
            if (Gs >= 3) throw ws
          }
          await this.options.wait(1e3 * 2 ** (Gs - 1))
        }
      }
      handBack(ss, ws) {
        this.segments.delete(ss.journalId) && (this.stats.handBacks[ws]++, this.callbacks.handBack(ss.journalId, ss.sequence, ss.parts, ss.totalParts))
      }
    }
    const Dw = Hs.b;
    class yw {
      constructor(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = ss, this.uploadToken = ws, this.nextTelemetrySequence = Gs, this.queuedDomAfter = us, this.nowMs = ns, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(ss, ws, Gs, us, ns) {
        const cs = this.segment(ss, ws, Gs, us);
        if (void 0 === ns) return void this.request(cs, 0);
        const Es = ns.then((() => {
          this.stopped || this.segments.get(zw(ss, ws)) !== cs || cs.requested || this.request(cs, 0), this.videoDue === Es && (this.videoDue = null)
        }));
        this.videoDue = Es
      }
      async takeDom(ss) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, ss);
        const ws = this.dom;
        if ((null === ws || void 0 === ws ? void 0 : ws.sequence) !== ss) return;
        this.dom = null;
        const Gs = await ws.upload;
        return void 0 !== Gs && Fw(Gs, this.nowMs()) ? Gs.upload : void 0
      }
      async get(ss, ws, Gs, us, ns) {
        const cs = this.segment(ss, ws, Gs, ns),
          Es = cs.requests.find((ss => us >= ss.first && us < ss.end));
        if (void 0 === this.valid(cs, us) && void 0 !== Es) {
          const ss = await Es.answer.catch((() => null));
          if (null !== ss && "rejected" in ss) return ss
        }
        let Ks = this.valid(cs, us);
        if (void 0 === Ks) {
          const ss = await this.request(cs, us).answer;
          if ("rejected" in ss) return ss;
          Ks = ss[0]
        }
        return Ks
      }
      takeTelemetry(ss) {
        const ws = this.telemetry;
        if ((null === ws || void 0 === ws ? void 0 : ws.sequence) === ss) return this.telemetry = null, Fw(ws.held, this.nowMs()) ? ws.held.target : void 0
      }
      peek(ss, ws, Gs) {
        const us = this.segments.get(zw(ss, ws));
        return void 0 === us ? void 0 : this.valid(us, Gs)
      }
      expire(ss, ws, Gs) {
        const us = this.segments.get(zw(ss, ws)),
          ns = null === us || void 0 === us ? void 0 : us.held.get(Gs);
        if (void 0 !== us && void 0 !== ns)
          for (const [cs, Es] of us.held) Es.expiresAtMs <= ns.expiresAtMs && us.held.delete(cs)
      }
      stop() {
        this.stopped = !0
      }
      forget(ss, ws) {
        this.segments.delete(zw(ss, ws))
      }
      segment(ss, ws, Gs, us) {
        const ns = zw(ss, ws);
        let cs = this.segments.get(ns);
        return void 0 === cs && (cs = {
          kind: ss,
          sequence: ws,
          contentType: Gs,
          slots: us,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(ns, cs)), cs
      }
      valid(ss, ws) {
        const Gs = ss.held.get(ws);
        return void 0 !== Gs && Fw(Gs, this.nowMs()) ? Gs.target : void 0
      }
      telemetryToAskFor() {
        const ss = this.nextTelemetrySequence(),
          ws = this.telemetry;
        return this.telemetryAsked === ss || null !== ws && ws.sequence === ss && Fw(ws.held, this.nowMs()) ? null : ss
      }
      domToAskFor() {
        var ss;
        const ws = this.queuedDomAfter(this.domTaken);
        return null === ws || ws.sequence === (null === (ss = this.dom) || void 0 === ss ? void 0 : ss.sequence) ? null : ws
      }
      request(ss, ws) {
        const Gs = ws < ss.slots.count ? ss.slots.count : ws + 1,
          us = this.nowMs();
        ss.requested = !0;
        const ns = "video" === ss.kind ? this.telemetryToAskFor() : null;
        null !== ns && (this.telemetryAsked = ns);
        const cs = "video" === ss.kind ? this.domToAskFor() : null,
          Es = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: ss.kind,
            sequence: ss.sequence,
            contentType: ss.contentType,
            parts: {
              first: ws,
              count: Gs - ws,
              maxBytes: ss.slots.maxBytes
            },
            ...null === ns ? {} : {
              nextTelemetry: {
                sequence: ns,
                maxBytes: Dw
              }
            },
            ...null === cs ? {} : {
              dom: cs
            }
          });
        if (null !== cs) {
          const ss = Es.then((ss => {
            if ("rejected" in ss || void 0 === ss.domUpload) return;
            const {
              expiresInSecs: ws,
              ...Gs
            } = ss.domUpload;
            return {
              upload: Gs,
              expiresAtMs: us + 1e3 * ws
            }
          }), (() => {
            var ss;
            (null === (ss = this.dom) || void 0 === ss ? void 0 : ss.sequence) === cs.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: cs.sequence,
            upload: ss
          }
        }
        const Ks = Es.then((Gs => {
            var cs, Es;
            if ("rejected" in Gs) return Gs;
            const Ks = us + 1e3 * Gs.expiresInSecs;
            Gs.targets.forEach(((Gs, us) => {
              ss.held.set(ws + us, {
                target: Gs,
                expiresAtMs: Ks
              })
            }));
            return null !== ns && ns >= this.nextTelemetrySequence() && (null !== (cs = null === (Es = this.telemetry) || void 0 === Es ? void 0 : Es.sequence) && void 0 !== cs ? cs : -1) <= ns && void 0 !== Gs.telemetryTarget && (this.telemetry = {
              sequence: ns,
              held: {
                target: Gs.telemetryTarget,
                expiresAtMs: Ks
              }
            }), Gs.targets
          })),
          bs = {
            first: ws,
            end: Gs,
            answer: Ks
          };
        ss.requests.push(bs);
        const os = () => {
          ss.requests.splice(ss.requests.indexOf(bs), 1), null !== ns && this.telemetryAsked === ns && (this.telemetryAsked = null)
        };
        return Ks.then(os, os), bs
      }
    }

    function Fw(ss, ws) {
      return ss.expiresAtMs - 6e4 > ws
    }

    function zw(ss, ws) {
      return `${ss}:${ws}`
    }
    const Ow = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function Iw(ss) {
      return new Promise((ws => {
        const Gs = () => {
            clearTimeout(us), window.removeEventListener("online", Gs), ws()
          },
          us = setTimeout(Gs, ss);
        window.addEventListener("online", Gs)
      }))
    }
    const ew = ["video", "dom"],
      Bw = "video",
      Hw = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      Tw = "an earlier part of its segment was dropped",
      hw = new Set([403, 408, 409, 429]),
      Sw = new Set(["RequestTimeout", "IncompleteBody"]);
    class tw {
      constructor(ss, ws, Gs, us) {
        this.transport = ss, this.uploadToken = ws, this.options = Gs, this.callbacks = us, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new yw(ss, ws, (() => {
          var ss;
          return null !== (ss = this.nextSequence.get("telemetry")) && void 0 !== ss ? ss : 0
        }), (ss => {
          const ws = this.queue.find((ws => "dom" === ws.kind && ws.sequence > ss));
          return void 0 === ws ? null : {
            sequence: ws.sequence,
            byteLength: ws.bytes.byteLength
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
            kind: ws,
            sequence: Gs,
            meta: us
          } = ss;
          return {
            kind: ws,
            sequence: Gs,
            meta: us
          }
        }))
      }
      openSegment(ss, ws, Gs, us) {
        const ns = this.takeSequence(ss);
        return this.prefetchTargets(ss, ns, ws, Gs, us), ns
      }
      prefetchTargets(ss, ws, Gs, us, ns) {
        this.stopped || this.targets.prefetch(ss, ws, Gs, us, ns)
      }
      peekTarget(ss, ws, Gs) {
        return this.targets.peek(ss, ws, Gs)
      }
      closeSegment(ss, ws) {
        this.targets.forget(ss, ws), ss === Bw && this.brokenSegments.delete(ws)
      }
      enqueue(ss) {
        var ws, Gs, us;
        const ns = null !== (ws = null !== (Gs = null === (us = ss.part) || void 0 === us ? void 0 : us.sequence) && void 0 !== Gs ? Gs : ss.sequence) && void 0 !== ws ? ws : null;
        if (this.stopped) return this.callbacks.onDropped(ss, "uploader stopped", ns), null;
        if (null !== ns && ss.kind === Bw && this.brokenSegments.has(ns)) return this.callbacks.onDropped(ss, Tw, ns), null;
        "still" === ss.kind && this.removeQueued(ss.kind);
        const cs = {
            ...ss,
            sequence: null !== ns && void 0 !== ns ? ns : this.takeSequence(ss.kind)
          },
          Es = this.queue.findIndex(((ws, Gs) => (Gs > 0 || !this.uploadInFlight) && Hw[ws.kind] > Hw[ss.kind]));
        return this.queue.splice(-1 === Es ? this.queue.length : Es, 0, cs), this.queuedBytes += ss.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(cs) ? cs.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const ss of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= ss.bytes.byteLength, this.callbacks.onDropped(ss, "uploader stopped", ss.sequence)
      }
      takeSequence(ss) {
        var ws;
        const Gs = null !== (ws = this.nextSequence.get(ss)) && void 0 !== ws ? ws : 0;
        return this.nextSequence.set(ss, Gs + 1), Gs
      }
      removeQueued(ss) {
        for (let ws = this.queue.length - 1; ws >= (this.uploadInFlight ? 1 : 0); ws--)
          if (this.queue[ws].kind === ss) {
            const [ss] = this.queue.splice(ws, 1);
            this.queuedBytes -= ss.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const ss of ew)
          for (const ws of [!1, !0])
            for (let Gs = this.uploadInFlight ? 1 : 0; Gs < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const us = this.queue[Gs];
              if (us.kind !== ss || !0 === us.dropLast && !ws) {
                Gs++;
                continue
              }
              const [ns] = this.queue.splice(Gs, 1);
              this.queuedBytes -= ns.bytes.byteLength, this.callbacks.onDropped(ns, "backlog over cap", ns.sequence), this.segmentBroken(ns)
            }
      }
      segmentBroken(ss) {
        if (void 0 !== ss.part && ss.kind === Bw) {
          this.brokenSegments.add(ss.sequence);
          for (let ws = this.queue.length - 1; ws >= (this.uploadInFlight ? 1 : 0); ws--) {
            const Gs = this.queue[ws];
            Gs.kind === Bw && void 0 !== Gs.part && Gs.sequence === ss.sequence && (this.queue.splice(ws, 1), this.queuedBytes -= Gs.bytes.byteLength, this.callbacks.onDropped(Gs, Tw, Gs.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const ss = this.queue[0];
            this.uploadInFlight = !0;
            const ws = await this.upload(ss);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= ss.bytes.byteLength, "uploaded" !== ws.type ? (this.callbacks.onDropped(ss, ws.reason, ss.sequence), this.segmentBroken(ss), "refused" !== ws.type || this.stopped || "telemetry" !== ss.kind || (console.warn(`Session replay uploads refused (${ws.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(ws.reason))) : this.callbacks.onUploaded(ss, ss.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(ss) {
        let ws = null,
          Gs = 0;
        for (let ns = 1;; ns++) {
          try {
            if (null === ws) {
              const Gs = await this.requestTarget(ss);
              if ("rejected" in Gs) {
                if (!Gs.retryable) return {
                  type: "refused",
                  reason: Gs.reason
                };
                throw new Error(`rejected for now: ${Gs.reason}`)
              }
              ws = Gs
            }
            try {
              "put" === ws.type ? await this.transport.put(ws.url, ss.bytes, ss.contentType, ws.ifNoneMatch) : await this.transport.post(ws.target, ss.bytes, ss.contentType)
            } catch (us) {
              if (us instanceof ww.d && null !== us.status && us.status < 500 && !hw.has(us.status) && (null === us.storageCode || !Sw.has(us.storageCode))) return console.warn(`Session replay ${ss.kind} segment ${ss.sequence} refused by storage:`, us), {
                type: "dropped",
                reason: us.message
              };
              throw us
            }
            return {
              type: "uploaded"
            }
          } catch (us) {
            const ns = us instanceof Error ? us.message : String(us),
              cs = void 0 === ss.part ? "" : ` part ${ss.part.index}`;
            if (console.warn(`Session replay ${ss.kind} segment ${ss.sequence}${cs} upload failed:`, us), us instanceof ww.d && (403 === us.status && (ws = null, void 0 !== ss.part && this.targets.expire(ss.kind, ss.sequence, ss.part.index)), ++Gs >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: ns
            }
          }
          const cs = Math.min(3e4, this.options.baseBackoffMs * 2 ** (ns - 1));
          if (await this.options.wait(cs * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(ss) {
        const {
          part: ws
        } = ss;
        if (void 0 !== ws) {
          const Gs = await this.targets.get(ss.kind, ss.sequence, ss.contentType, ws.index, ws.slots);
          return "rejected" in Gs ? Gs : {
            type: "post",
            target: Gs
          }
        }
        const Gs = "dom" === ss.kind ? await this.targets.takeDom(ss.sequence) : void 0;
        if (void 0 !== Gs) return {
          type: "put",
          url: Gs.uploadUrl,
          ifNoneMatch: Gs.ifNoneMatch
        };
        const us = "telemetry" === ss.kind && ss.bytes.byteLength <= Dw ? this.targets.takeTelemetry(ss.sequence) : void 0;
        if (void 0 !== us) return {
          type: "post",
          target: us
        };
        const ns = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: ss.kind,
          sequence: ss.sequence,
          contentType: ss.contentType,
          byteLength: ss.bytes.byteLength
        });
        return "rejected" in ns ? ns : {
          type: "put",
          url: ns.uploadUrl,
          ifNoneMatch: ns.ifNoneMatch
        }
      }
    }
    class Rw {
      constructor(ss, ws, Gs, us, ns) {
        let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = ss, this.slots = ws, this.manifest = Gs, this.journal = us, this.cut = ns, this.joiner = cs, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(ss, ws) {
        switch (ss.type) {
          case "videoSegmentOpened": {
            var Gs, us;
            if (null !== (Gs = this.joiner) && void 0 !== Gs && Gs.accepting) {
              var ns;
              const ws = this.uploader.takeSequence("video");
              this.joiner.open(ss.journalId, ws), this.openJournalId = ss.journalId, null === (ns = this.journal) || void 0 === ns || ns.videoQueued(ss.journalId, ws);
              break
            }
            const cs = this.uploader.openSegment("video", "video/mp4", this.slots, ws);
            this.segments.set(ss.journalId, {
              sequence: cs,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = ss.journalId, null === (us = this.journal) || void 0 === us || us.videoQueued(ss.journalId, cs);
            break
          }
          case "videoPart": {
            var cs;
            if (null !== (cs = this.joiner) && void 0 !== cs && cs.owns(ss.journalId)) {
              const {
                index: ws,
                bytes: Gs,
                meta: us,
                completeUntilUs: ns,
                completeUntilIndex: cs
              } = ss;
              this.joiner.addPart(ss.journalId, {
                index: ws,
                bytes: Gs,
                meta: us,
                completeUntilUs: ns,
                completeUntilIndex: cs
              });
              break
            }
            const ws = this.segments.get(ss.journalId);
            void 0 !== ws && this.enqueuePart(ss.journalId, ws.sequence, ss);
            break
          }
          case "videoSegmentClosed": {
            var Es;
            if (null !== (Es = this.joiner) && void 0 !== Es && Es.owns(ss.journalId)) {
              var Ks;
              if (this.openJournalId === ss.journalId && (this.openJournalId = null), ss.parts > 0) this.joiner.close(ss.journalId, ss.parts);
              else this.joiner.forget(ss.journalId), null === (Ks = this.journal) || void 0 === Ks || Ks.videoSettled(ss.journalId);
              break
            }
            const ws = this.segments.get(ss.journalId);
            if (void 0 === ws) break;
            ws.totalParts = ss.parts, this.openJournalId === ss.journalId && (this.openJournalId = null), this.maybeDone(ss.journalId, ws);
            break
          }
        }
      }
      joinedStored(ss, ws, Gs) {
        this.manifest.setVideoSegment(ws, Gs.meta, null), this.storedWhole.set(ws, ss)
      }
      joinedHandedBack(ss, ws, Gs, us) {
        const ns = {
          sequence: ws,
          settledParts: 0,
          totalParts: us,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(ss, ns), this.uploader.prefetchTargets("video", ws, "video/mp4", this.slots);
        for (const cs of Gs) this.enqueuePart(ss, ws, cs)
      }
      enqueuePart(ss, ws, Gs) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: Gs.bytes,
          meta: {
            type: "video",
            meta: Gs.meta,
            journalId: ss,
            index: Gs.index,
            completeUntilUs: Gs.completeUntilUs,
            completeUntilIndex: Gs.completeUntilIndex
          },
          part: {
            sequence: ws,
            index: Gs.index,
            slots: this.slots
          }
        })
      }
      landed(ss, ws) {
        if (null !== ss.completeUntilUs && ss.meta.endMs > ss.meta.startMs) {
          var Gs, us;
          const ns = this.segments.get(ss.journalId);
          void 0 !== ns && (ns.landedParts = ss.index + 1), this.manifest.setVideoSegment(ws, ss.meta, ss.index + 1), null === (Gs = this.journal) || void 0 === Gs || Gs.videoPartLanded(ss.journalId, {
            partsLanded: ss.index + 1,
            completeUntilUs: ss.completeUntilUs,
            meta: ss.meta
          }, null !== (us = ss.completeUntilIndex) && void 0 !== us ? us : 0)
        }
        this.settled(ss)
      }
      dropped(ss) {
        this.settled(ss), ss.journalId === this.openJournalId && ss.journalId !== this.cutJournalId && (this.cutJournalId = ss.journalId, this.cut())
      }
      listed(ss, ws) {
        if (null !== ws)
          for (const [us, ns] of this.segments) ns.sequence === ss && (ns.listedParts = Math.max(ns.listedParts, ws), this.maybeDone(us, ns));
        else {
          const ws = this.storedWhole.get(ss);
          var Gs;
          void 0 !== ws && (this.storedWhole.delete(ss), null === (Gs = this.journal) || void 0 === Gs || Gs.videoSettled(ws))
        }
      }
      settled(ss) {
        const ws = this.segments.get(ss.journalId);
        void 0 !== ws && (ws.settledParts++, this.maybeDone(ss.journalId, ws))
      }
      maybeDone(ss, ws) {
        if (null === ws.totalParts || ws.settledParts < ws.totalParts) return;
        const Gs = ws.listedParts >= ws.landedParts;
        var us, ns;
        ws.uploaded || (ws.uploaded = !0, this.uploader.closeSegment("video", ws.sequence), Gs || null === (us = this.journal) || void 0 === us || us.videoUploaded(ss));
        Gs && (this.segments.delete(ss), null === (ns = this.journal) || void 0 === ns || ns.videoSettled(ss))
      }
    }
    var Ww = Gs(5413),
      Vw = Gs(6582),
      Lw = Gs(6558);
    class pw {
      constructor(ss, ws) {
        this.deps = ss, this.videoStatus = ws, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new lw({
          onFirstCanvas: ss => {
            void 0 === ss.noVideo ? this.attachToCanvas(ss) : (0, Vw.m)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = ss.noVideo, this.setVideoStatus("unsupported", null))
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
        if (null !== this.deps.videoConfig && "no_game" === this.videoStatus) try {
          this.startVideo(ss, this.deps.videoConfig), this.setVideoStatus("not_filmed", null)
        } catch (ws) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", ws), this.videoUnavailable(`video couldn't start: ${ws instanceof Error?ws.message:String(ws)}`)
        }
      }
      startVideo(ss, ws) {
        var Gs, us, ns;
        const cs = new Zw,
          Es = (0, zs.p)(ws),
          Ks = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          bs = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => os), Ks),
          os = new Rw(this.deps.uploader, Es, this.deps.manifest, this.deps.journal, Ks, bs);
        cs.onmessage = ss => {
          this.onWorkerMessage(ss.data, os)
        }, cs.onerror = ss => {
          console.error("Session replay video worker error.", ss.message), this.worker === cs && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${ss.message||"it didn't load"}`))
        }, this.worker = cs, this.uploads = os, this.joiner = bs, this.deps.debug.joiner = null !== (Gs = null === bs || void 0 === bs ? void 0 : bs.stats) && void 0 !== Gs ? Gs : null, this.videoStarted = !0, this.deps.stills.start();
        const Zs = (0, ps.getOperatingSystem)(),
          Us = (0, Ls.d)();
        this.postToWorker({
          type: "init",
          videoConfig: ws,
          partPlan: {
            ...Es,
            partDurationMs: ws.partDurationMs,
            keyframeIntervalMs: ws.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: ws.softwareEncoderPlatforms.includes(Zs),
            preferQualityLatency: "ios" === Zs
          },
          journalRecordingId: null !== (us = null === (ns = this.deps.journal) || void 0 === ns ? void 0 : ns.recordingId) && void 0 !== us ? us : null
        });
        const Ps = function(ss, ws, Gs, us) {
          const ns = us && ss.streamGrabEngines.includes(Gs) ? "stream" : ss.videoFrameGrabPlatforms.includes(ws) ? "videoFrame" : "bitmap";
          return {
            path: ns,
            frameCostFloorMs: Math.max(ss.captureFrameCostFloorMs, "stream" === ns ? 2.5 : 0, "ios" === ws ? 3.5 : 0)
          }
        }(ws, Zs, Us, kw.isSupported() && !ss.renderer.endsWith("webgpu"));
        this.capture = new Qw(cs, ws.maxFps, {
          msPerSecond: ws.captureBudgetMsPerSecond,
          frameCostFloorMs: Ps.frameCostFloorMs
        }, {
          path: Ps.path,
          maxMacroblocks: ws.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: ss => {
            this.endVideo(), this.videoStopped("stopped_error", ss)
          },
          pausedChanged: Lw.k
        }), this.capture.start(ss)
      }
      createJoiner(ss, ws, Gs) {
        return new rw(ss, this.deps.recording.uploadToken, new uw(ss.url), {
          stored: (ss, Gs, us) => {
            ws().joinedStored(ss, Gs, us), this.deps.pageExit.segmentLanded()
          },
          handBack: (ss, Gs, us, ns) => {
            ws().joinedHandedBack(ss, Gs, us, ns)
          },
          cut: Gs
        }, {
          wait: Iw,
          nowMs: Date.now,
          maxHeldBytes: Cw[this.deps.platformType]
        })
      }
      onWorkerMessage(ss, ws) {
        var Gs, us, ns, cs;
        switch (ss.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), ws.onWorkerMessage(ss, "videoSegmentOpened" === ss.type ? null === (Gs = this.deps.dom()) || void 0 === Gs ? void 0 : Gs.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(ss, document.hidden);
            break;
          case "stats":
            ns = this.deps.debug, cs = ss.stats, ns.workerStats.push(cs), ns.workerStats.length > 120 && ns.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(ss.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = ss.level, null === (us = this.capture) || void 0 === us || us.setMaxFps(ss.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, Is.c)(),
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
        var ws, Gs;
        null === (ws = this.capture) || void 0 === ws || ws.stop(), this.capture = null, null === (Gs = this.worker) || void 0 === Gs || Gs.terminate(), this.worker = null, this.videoStopped("stopped_error", ss)
      }
      videoStopped(ss, ws) {
        (0, Vw.m)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = ws, "stopped_error" === ss && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(ss, ws))
      }
      setVideoStatus(ss, ws) {
        this.videoStatus = ss, (0, Vw.m)(ss) || (0, Ww.h)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, Lw.l)(ss, ws)
      }
      maybeLogStats(ss) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const ws = Math.round(1e3 * ss.encodedFrames / ss.windowMs);
        console.warn(`Session replay stats: ${ws} fps encoded, ${ss.encodeWidth}x${ss.encodeHeight} ${ss.hardwareAcceleration}`)
      }
      onCellular() {
        (0, Vw.m)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var ss;
        null === (ss = this.capture) || void 0 === ss || ss.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const ws = this.worker;
        this.worker = null, setTimeout((() => {
          null === ws || void 0 === ws || ws.terminate()
        }), 15e3)
      }
      postToWorker(ss) {
        var ws;
        null === (ws = this.worker) || void 0 === ws || ws.postMessage(ss)
      }
    }
    const vw = 3 * Hs.b / 4,
      Yw = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var aw = Gs(44001);
    const fw = {
        count: 1,
        maxBytes: zs.k
      },
      Nw = "image/jpeg";
    class Xw {
      constructor(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hs.d;
        this.uploader = ss, this.manifest = ws, this.relay = Gs, this.keepalive = us, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(ss, ws) {
        let {
          bytes: Gs,
          small: us,
          atMs: ns
        } = ss;
        const cs = Gs.byteLength <= fw.maxBytes ? Gs : us;
        null !== cs && (this.latest = {
          bytes: cs,
          small: us,
          atMs: ns
        }, ws && this.upload())
      }
      upload() {
        var ss, ws;
        const Gs = this.latest;
        if (this.stopped || null === Gs || Gs.atMs <= (null !== (ss = null === (ws = this.queued) || void 0 === ws ? void 0 : ws.atMs) && void 0 !== ss ? ss : -1 / 0)) return;
        const us = this.takeSequence();
        this.queued = {
          atMs: Gs.atMs,
          sequence: us
        }, this.uploader.enqueue({
          kind: "still",
          contentType: Nw,
          bytes: Gs.bytes,
          meta: {
            type: "still",
            atMs: Gs.atMs,
            sequence: us
          },
          part: {
            sequence: us,
            index: 0,
            slots: fw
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
        var ss, ws, Gs, us;
        const ns = this.latest;
        if (this.stopped || null === ns || ns.atMs <= (null !== (ss = null === (ws = this.manifest.contents.still) || void 0 === ws ? void 0 : ws.atMs) && void 0 !== ss ? ss : -1 / 0)) return;
        const cs = (null === (Gs = this.queued) || void 0 === Gs ? void 0 : Gs.atMs) === ns.atMs ? this.queued : null;
        if (null !== cs && this.keepalive.isInFlight(Nw)) return void this.manifest.setStill(ns.atMs, cs.sequence);
        const Es = null !== (us = null === cs || void 0 === cs ? void 0 : cs.sequence) && void 0 !== us ? us : this.nextSequence,
          Ks = this.uploader.peekTarget("still", Es, 0);
        if (void 0 !== Ks)
          for (const bs of [ns.bytes, ns.small])
            if (null !== bs && this.sendBeacon(Ks, bs)) return null === cs && this.takeSequence(), void this.manifest.setStill(ns.atMs, Es)
      }
      sendBeacon(ss, ws) {
        var Gs, us;
        const ns = null !== (Gs = null === (us = this.relay) || void 0 === us ? void 0 : us.beacon({
          method: "POST",
          url: ss.url,
          fields: ss.fields
        }, ws, Nw, this.keepalive)) && void 0 !== Gs ? Gs : null;
        if (null !== ns) return ns;
        const {
          form: cs,
          byteLength: Es
        } = (0, aw.j)(ss, ws, Nw);
        return this.keepalive.sendUploadBeacon(ss.url, cs, Es)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const ss = this.nextSequence++;
        return this.prefetchNext(), ss
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, Nw, fw)
      }
    }
    var Aw = Gs(6569),
      dw = Gs(44009),
      iw = Gs(44017),
      sG = Gs(44026),
      wG = Gs(8757),
      GG = Gs(8762);

    function uG(ss) {
      return 50 * Math.floor(ss / 50)
    }
    class nG {
      constructor() {
        this.writer = new wG.c((0, Is.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(ss, ws, Gs) {
        null !== ss && (this.setActionBits(ss.getActionBits(), (0, Is.c)()), this.setPointerLocked(ss.isPointerLocked(), (0, Is.c)()), this.unsubscribers.push(ss.onKey(((ss, ws, us, ns, cs, Es) => {
          const Ks = (0, GG.c)(ss);
          cs || !Gs ? this.writer.writeKey(uG(Es), Ks, ws, us, ns) : 0 !== Ks && null === (0, GG.g)(ss) && this.writer.writeKey(uG(Es), 0, ws, us, ns)
        })), ss.onActions(((ss, ws) => {
          this.setActionBits(ss, ws)
        })), ss.onPointerLock(((ss, ws) => {
          this.setPointerLocked(ss, ws)
        })))), this.unsubscribers.push((0, Mw.W)((() => {
          const ss = (0, Mw.i)();
          this.writer.writeFrame((0, Is.c)() - ss, ss), this.framesSinceFpsSample++, ws()
        })))
      }
      writeState(ss, ws) {
        this.writer.writeState((0, Is.c)(), {
          backingWidth: ss.canvas.width,
          backingHeight: ss.canvas.height,
          cssWidth: ss.cssWidth,
          cssHeight: ss.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: ss.renderer,
          pingMs: ss.pingMs,
          hidden: ws,
          qualityLevel: ss.qualityLevel
        })
      }
      writeEvent(ss) {
        this.writer.writeEvent((0, Is.c)(), ss)
      }
      sampleFps() {
        const ss = performance.now(),
          ws = ss - this.lastFpsSampleMs,
          Gs = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = ss, this.framesSinceFpsSample = 0, 0 === Gs || ws <= 0 ? null : 1e3 * Gs / ws
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const ss = this.writer.chunkStartMs,
          ws = (0, Is.c)(),
          Gs = this.writer.takeChunk(ws);
        return 0 !== this.actionBits && this.writer.writeActions(ws, this.actionBits), this.pointerLocked && this.writer.writeEvent(ws, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: Gs,
          startMs: ss,
          endMs: ws
        }
      }
      stop() {
        for (const ss of this.unsubscribers) ss();
        this.unsubscribers = []
      }
      setPointerLocked(ss, ws) {
        ss !== this.pointerLocked && (this.pointerLocked = ss, this.writer.writeEvent(ws, ss ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(ss, ws) {
        ss !== this.actionBits && (this.actionBits = ss, this.writer.writeActions(uG(ws), ss))
      }
    }
    var cG = Gs(44034);
    class EG {
      constructor(ss, ws) {
        var Gs;
        this.recording = ss, this.telemetry = new nG, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const us = ws.dryRun ? null : null !== (Gs = ss.partJoiner) && void 0 !== Gs ? Gs : null,
          ns = null === us ? null : (0, sw.h)(nw(us)),
          Es = ws.dryRun ? new aw.e : new aw.f((0, Bs.c)().segmentUploadUrl, {
            relay: ns
          }),
          Ks = ws.dryRun ? function(ss) {
            var ws, Gs, us, ns;
            const Es = cs[ss],
              Ks = Ns("replayLowMemoryFps");
            return {
              ...Es,
              maxFps: null !== (ws = Ns("replayMaxFps")) && void 0 !== ws ? ws : Es.maxFps,
              maxMacroblocks: null !== (Gs = Ns("replayMaxMacroblocks")) && void 0 !== Gs ? Gs : Es.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (us = Ns("replayCaptureBudgetMs")) && void 0 !== us ? us : Es.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (ns = Ns("replayCaptureCostFloorMs")) && void 0 !== ns ? ns : Es.captureFrameCostFloorMs,
              softwareEncoderPlatforms: Xs("replayEncoder", "software", "hardware", Es.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: Xs("replayGrab", "videoFrame", "bitmap", Es.videoFrameGrabPlatforms),
              streamGrabEngines: As(Es.streamGrabEngines),
              lowMemoryVideo: null === Ks ? Es.lowMemoryVideo : {
                ...Es.lowMemoryVideo,
                maxFps: Ks
              }
            }
          }(ws.platformType) : ss.videoConfig && (os = ss.videoConfig, Zs = ws.platformType, {
            ...cs[Zs],
            ...os
          });
        var os, Zs;
        const Us = (0, Vw.d)(Ks);
        this.videoConfig = Ks && (0, Vw.g)(Ks), (0, Ww.h)((0, Vw.m)(Us) ? "video" : "dom_only", ss), this.manifest = new Rs(ss.recordingId, ss.uploadToken, !ws.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: ss.expiresAtMs - 6e4,
          onSend: ss => {
            var ws;
            null === (ws = this.journal) || void 0 === ws || ws.manifestSent(ss)
          },
          onListed: ss => {
            let {
              list: ws,
              value: Gs
            } = ss;
            var us, ns;
            if ("videoSegments" === ws) null === (us = this.video.uploads) || void 0 === us || us.listed(Gs.sequence, null !== (ns = Gs.parts) && void 0 !== ns ? ns : null);
            else if ("telemetrySegments" === ws) {
              var cs;
              null === (cs = this.journal) || void 0 === cs || cs.telemetrySettled(Gs.sequence)
            } else {
              var Es;
              null === (Es = this.journal) || void 0 === Es || Es.domSettled(Gs.sequence)
            }
          }
        }), !ws.dryRun && sG.d.supported && (this.journal = new Kw(new sG.d, ss, this.manifest.contents, (0, Bs.c)())), this.debug = function() {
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
        }(), this.uploader = new tw(Es, ss.uploadToken, {
          ...Ow,
          maxBacklogBytes: Yw[ws.platformType],
          wait: Iw
        }, {
          onUploaded: (ss, ws) => {
            var Gs;
            this.debug.uploadedBytesByKind[ss.kind] = (null !== (Gs = this.debug.uploadedBytesByKind[ss.kind]) && void 0 !== Gs ? Gs : 0) + ss.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ss.meta, ws, ss.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (ss, ws, Gs) => {
            var us;
            if (console.warn(`Session replay dropped a ${ss.kind} segment: ${ws}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ss.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (us = this.video.uploads) || void 0 === us || us.dropped(ss.meta);
            else if ("still" === ss.meta.type) this.stills.dropped(ss.meta);
            else if ("telemetry" === ss.meta.type && null !== Gs) {
              var ns;
              null === (ns = this.journal) || void 0 === ns || ns.telemetrySettled(Gs)
            } else if ("dom" === ss.meta.type && null !== Gs) {
              var cs;
              null === (cs = this.journal) || void 0 === cs || cs.domSettled(Gs)
            }
          },
          onStopped: ss => {
            this.stop(`uploads refused: ${ss}`)
          }
        }), this.stills = new Xw(this.uploader, this.manifest, ns), this.pageExit = new jw({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var ss, ws;
            null === (ss = this.dom) || void 0 === ss || ss.cut(), null === (ws = this.dom) || void 0 === ws || ws.cutAfterNextBatch()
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
        }), this.video = new pw({
          recording: ss,
          videoConfig: this.videoConfig,
          joinerAccess: us,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: ws.dryRun ? {
            logStats: !0 === Ys.f.getItem("replayLogStats")
          } : fs,
          platformType: ws.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, Us);
        const Ps = ws.dryRun ? function() {
          var ss;
          const ws = null !== (ss = (0, as.f)() ? vs.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ss ? ss : Ys.f.getItem("replayPostHogHost");
          return "string" === typeof ws && ws.length > 0 ? {
            apiHost: ws,
            projectApiKey: "dry-run"
          } : null
        }() : ss.posthog;
        if (this.ownFpsMonitor = null === Ps ? new cG.b({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, bs.j.subscribe("sessionReplayLowFps", (ss => {
            let {
              low: ws
            } = ss;
            this.isStopped || this.onLowFps(ws)
          })), bs.j.subscribe("sessionReplayStayProgress", (ss => {
            !this.isStopped && this.manifest.updateCurrentStay(ss) && this.manifest.sendSoon()
          })), bs.j.subscribe("sessionReplayGameQuit", (ss => {
            let {
              reasons: ws,
              gameName: Gs
            } = ss;
            ws.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(Gs) && this.pageExit.sendManifest()
          })), null !== ws.currentGame && (this.listStay(ws.currentGame), bs.j.bo("sessionReplayStayOpened", ws.currentGame.gameNameWithVariation)), this.start(ss.expiresAtMs), this.dom = null, null !== Ps) {
          const Gs = new ys(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: ss => this.isStopped || this.pageExit.isHiding || document.hidden && !ss
          }, this.journal, new Fs.d, ws.dryRun ? null : new Vs(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = Gs, (0, Lw.d)({
            recording: ss,
            posthog: Ps,
            videoStatus: this.video.videoStatus,
            dryRun: ws.dryRun,
            timelineJournal: this.journal,
            onDomBatch: ss => {
              Gs.add(ss)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var ss, ws;
        return null !== (ss = null === (ws = this.videoConfig) || void 0 === ws ? void 0 : ws.manifestIntervalMs) && void 0 !== ss ? ss : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(ss) {
        const {
          lobbyName: ws,
          ...Gs
        } = ss;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === ws ? Gs : {
          ...Gs,
          lobbyName: ws
        })
      }
      gameJoined(ss) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(ss), bs.j.bo("sessionReplayStayOpened", ss.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(ss, ws) {
        this.isStopped || (this.manifest.addCreatorGrant(ss, ws), this.manifest.send())
      }
      onLowFps(ss) {
        this.lowFpsOpen = ss, ss && this.manifest.flagCurrentGame("lowFps")
      }
      start(ss) {
        const ws = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var ss;
          this.flushTelemetry(), null === (ss = this.dom) || void 0 === ss || ss.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, ss - Date.now() - 6e4))), this.pageExit.listen(ws), this.telemetry.attach((0, iw.c)(), (() => {
          var ss;
          null === (ss = this.video.capture) || void 0 === ss || ss.onAfterRender()
        }), (0, Es.u)(this.recording));
        for (const Gs of ["error", "unhandledrejection"]) window.addEventListener(Gs, (ss => {
          (0, dw.e)(ss) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: ws
        });
        (0, Vw.f)((() => {
          this.video.onCellular()
        }), ws), null !== this.journal && (0, Aw.d)(ws)
      }
      stop(ss) {
        var ws, Gs;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${ss}`), this.debug.stoppedReason = ss, this.lifetime.abort();
          for (const ss of this.timers) clearTimeout(ss);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, Lw.p)(), this.telemetry.stop(), this.flushTelemetry(), null === (ws = this.dom) || void 0 === ws || ws.cut(), null === (Gs = this.dom) || void 0 === Gs || Gs.close(), this.video.endVideo(), this.manifest.send(), (0, Ww.h)("events_only", this.recording)
        }
      }
      onStateTick() {
        var ss, ws;
        const Gs = this.video.canvasWatch.check();
        if (null === Gs) return;
        const {
          cssSize: us
        } = this.video.canvasWatch, ns = Ks.d.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (ss = Gs.backing) && void 0 !== ss ? ss : Gs.canvas,
          cssWidth: us.width,
          cssHeight: us.height,
          renderer: Gs.renderer,
          pingMs: ns,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= vw && this.flushTelemetry();
        const cs = this.telemetry.sampleFps(),
          Es = document.hidden ? null : cs;
        if (null === (ws = this.ownFpsMonitor) || void 0 === ws || ws.addSample(Es, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: Es,
            pingMs: ns
          }), null !== this.video.capture) {
          const {
            averageMs: ss,
            fps: ws,
            grabPath: Gs
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: ss,
            budgetFps: ws,
            grabPath: Gs
          }
        }
      }
      onSegmentUploaded(ss, ws, Gs) {
        var us;
        if ("video" === ss.type) null === (us = this.video.uploads) || void 0 === us || us.landed(ss, ws);
        else if ("still" === ss.type) this.stills.landed(ss);
        else if ("dom" === ss.type) {
          var ns;
          null === (ns = this.journal) || void 0 === ns || ns.domLanded(ws, ss.chunk), this.manifest.addDomSegment({
            sequence: ws,
            ...ss.chunk
          })
        } else {
          var cs;
          null === (cs = this.journal) || void 0 === cs || cs.telemetryLanded(ws, Gs, ss.startMs, ss.endMs), this.manifest.addTelemetrySegment(ws, ss.startMs, ss.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: ss,
          startMs: ws,
          endMs: Gs
        } = this.telemetry.takeChunk(), us = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: ss,
          meta: {
            type: "telemetry",
            startMs: ws,
            endMs: Gs
          }
        });
        var ns;
        null !== us && (null === (ns = this.journal) || void 0 === ns || ns.telemetryQueued(us, ss, ws, Gs));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  37300: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us,
      e: () => ns,
      i: () => Ks,
      m: () => cs,
      q: () => Es
    });
    const us = 4194304,
      ns = 16777216,
      cs = 25,
      Es = 4096,
      Ks = 8192
  },
  37291: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      f: () => bs,
      j: () => ns,
      m: () => Ks,
      n: () => Es,
      p: () => Zs,
      t: () => os,
      x: () => Us
    });
    var us = Gs(37300);
    const ns = "/v1/part",
      cs = "/v1/finish",
      Es = "/v1/release",
      Ks = "/v1/relay",
      bs = us.d,
      os = 6e4,
      Zs = 15e3;

    function Us(ss) {
      return Math.ceil(ss / 16384 * 1e3)
    }
  },
  8757: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => zs,
      f: () => Os
    });
    var us = Gs(8762);
    const ns = 827609666,
      cs = 2,
      Es = 1,
      Ks = 13,
      bs = 1,
      os = 2,
      Zs = 3,
      Us = 4,
      Ps = 5,
      xs = 7,
      qs = 19,
      ks = 6,
      Qs = 7,
      Ms = 7,
      ls = 1,
      Cs = 2,
      ms = 4,
      gs = 65535,
      rs = 10,
      Ds = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      ys = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function Fs(ss) {
      return Math.max(0, Math.min(gs, Math.round(ss)))
    }
    class zs {
      constructor(ss) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(ss)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - Ks
      }
      writeFrame(ss, ws) {
        this.reserve(xs);
        const Gs = this.view,
          us = this.length;
        Gs.setUint8(us, bs), Gs.setUint32(us + 1, this.timeUnits(ss), !0), Gs.setUint16(us + 5, Fs(100 * ws), !0), this.length += xs
      }
      writeState(ss, ws) {
        this.reserve(qs);
        const Gs = this.view,
          us = this.length;
        Gs.setUint8(us, os), Gs.setUint32(us + 1, this.timeUnits(ss), !0), Gs.setUint16(us + 5, Fs(ws.backingWidth), !0), Gs.setUint16(us + 7, Fs(ws.backingHeight), !0), Gs.setUint16(us + 9, Fs(ws.cssWidth), !0), Gs.setUint16(us + 11, Fs(ws.cssHeight), !0), Gs.setUint16(us + 13, Fs(100 * ws.devicePixelRatio), !0), Gs.setUint8(us + 15, Ds.indexOf(ws.renderer)), Gs.setUint16(us + 16, null === ws.pingMs ? gs : Fs(Math.min(ws.pingMs, gs - 1)), !0), Gs.setUint8(us + 18, (ws.hidden ? 1 : 0) | (7 & ws.qualityLevel) << 1), this.length += qs
      }
      writeEvent(ss, ws) {
        this.reserve(ks);
        const Gs = this.length;
        this.view.setUint8(Gs, Zs), this.view.setUint32(Gs + 1, this.timeUnits(ss), !0), this.view.setUint8(Gs + 5, ys.indexOf(ws)), this.length += ks
      }
      writeActions(ss, ws) {
        this.reserve(Qs);
        const Gs = this.length;
        this.view.setUint8(Gs, Us), this.view.setUint32(Gs + 1, this.timeUnits(ss), !0), this.view.setUint16(Gs + 5, ws, !0), this.length += Qs
      }
      writeKey(ss, ws, Gs, us, ns) {
        this.reserve(Ms);
        const cs = this.length;
        this.view.setUint8(cs, Ps), this.view.setUint32(cs + 1, this.timeUnits(ss), !0), this.view.setUint8(cs + 5, ws), this.view.setUint8(cs + 6, (Gs ? ls : 0) | (us ? Cs : 0) | (ns ? ms : 0)), this.length += Ms
      }
      takeChunk(ss) {
        const ws = this.buffer.slice(0, this.length);
        return this.startChunk(ss), ws
      }
      startChunk(ss) {
        this.baseEpochMs = ss, this.view.setUint32(0, ns, !0), this.view.setUint8(4, cs), this.view.setFloat64(5, ss, !0), this.length = Ks
      }
      timeUnits(ss) {
        return Math.max(0, Math.round((ss - this.baseEpochMs) * rs))
      }
      reserve(ss) {
        if (this.length + ss <= this.buffer.byteLength) return;
        const ws = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(ws).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = ws, this.view = new DataView(ws)
      }
    }

    function Os(ss) {
      const ws = new DataView(ss),
        Gs = ss.byteLength < Ks ? 0 : ws.getUint8(4);
      if (Gs < Es || Gs > cs || ws.getUint32(0, !0) !== ns) throw new Error(`Not a version ${Es}-${cs} replay telemetry chunk`);
      const Fs = ws.getFloat64(5, !0),
        zs = {
          baseEpochMs: Fs,
          inputRecorded: Gs >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        Os = ss => Fs + ws.getUint32(ss, !0) / rs;
      let Is = Ks;
      for (; Is < ss.byteLength;) {
        const ss = ws.getUint8(Is);
        if (ss === bs) zs.frames.push({
          atMs: Os(Is + 1),
          cpuFrameMs: ws.getUint16(Is + 5, !0) / 100
        }), Is += xs;
        else if (ss === os) {
          var es;
          const ss = ws.getUint16(Is + 16, !0),
            Gs = ws.getUint8(Is + 18);
          zs.states.push({
            atMs: Os(Is + 1),
            backingWidth: ws.getUint16(Is + 5, !0),
            backingHeight: ws.getUint16(Is + 7, !0),
            cssWidth: ws.getUint16(Is + 9, !0),
            cssHeight: ws.getUint16(Is + 11, !0),
            devicePixelRatio: ws.getUint16(Is + 13, !0) / 100,
            renderer: null !== (es = Ds[ws.getUint8(Is + 15)]) && void 0 !== es ? es : "unknown",
            pingMs: ss === gs ? null : ss,
            hidden: 1 === (1 & Gs),
            qualityLevel: Gs >> 1 & 7
          }), Is += qs
        } else if (ss === Zs) {
          var Bs;
          zs.events.push({
            atMs: Os(Is + 1),
            event: null !== (Bs = ys[ws.getUint8(Is + 5)]) && void 0 !== Bs ? Bs : "none"
          }), Is += ks
        } else if (ss === Us && zs.inputRecorded) zs.actions.push({
          atMs: Os(Is + 1),
          bits: ws.getUint16(Is + 5, !0)
        }), Is += Qs;
        else {
          if (ss !== Ps || !zs.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ss} at byte ${Is}`);
          {
            var Hs;
            const ss = ws.getUint8(Is + 6);
            zs.keys.push({
              atMs: Os(Is + 1),
              code: null !== (Hs = us.b[ws.getUint8(Is + 5)]) && void 0 !== Hs ? Hs : us.b[0],
              down: 0 !== (ss & ls),
              bound: 0 !== (ss & Cs),
              inPlay: 0 !== (ss & ms)
            }), Is += Ms
          }
        }
      }
      return zs
    }
  },
  39478: ss => {
    ss.exports = function(ss, ws, Gs, us) {
      var ns = self || window;
      try {
        try {
          var cs;
          try {
            cs = new ns.Blob([ss])
          } catch (os) {
            (cs = new(ns.BlobBuilder || ns.WebKitBlobBuilder || ns.MozBlobBuilder || ns.MSBlobBuilder)).append(ss), cs = cs.getBlob()
          }
          var Es = ns.URL || ns.webkitURL,
            Ks = Es.createObjectURL(cs),
            bs = new ns[ws](Ks, Gs);
          return Es.revokeObjectURL(Ks), bs
        } catch (os) {
          return new ns[ws]("data:application/javascript,".concat(encodeURIComponent(ss)), Gs)
        }
      } catch (os) {
        if (!us) throw Error("Inline worker is not supported");
        return new ns[ws](us, Gs)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);