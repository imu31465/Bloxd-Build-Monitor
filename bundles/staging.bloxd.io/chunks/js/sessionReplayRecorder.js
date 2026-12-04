export const id = 70;
export const ids = [70];
export const modules = {
  42964: (ss, Ms, qs) => {
    function Ps() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function as(ss) {
      return ss instanceof Uint8Array && (!Ps() || !Buffer.isBuffer(ss))
    }

    function Ys(ss) {
      return ss instanceof ArrayBuffer
    }

    function bs(ss) {
      return !!Ps() && Buffer.isBuffer(ss)
    }
    var gs = qs(42966).b,
      vs = qs(42971).d,
      Fs = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Ms.e = function(ss) {
      if (!as(ss) && !Ys(ss) && !bs(ss)) throw new TypeError(Fs);
      var Ms = !1,
        qs = !1;
      as(ss) ? Ms = !0 : Ys(ss) && (qs = !0, ss = new Uint8Array(ss));
      var Ps, gs, zs, Xs = new vs(ss),
        ds = Xs.maxCompressedLength();
      if (Ms ? (Ps = new Uint8Array(ds), zs = Xs.compressToBuffer(Ps)) : qs ? (Ps = new ArrayBuffer(ds), gs = new Uint8Array(Ps), zs = Xs.compressToBuffer(gs)) : (Ps = Buffer.alloc(ds), zs = Xs.compressToBuffer(Ps)), !Ps.slice) {
        var os = new Uint8Array(Array.prototype.slice.call(Ps, 0, zs));
        if (Ms) return os;
        if (qs) return os.buffer;
        throw new Error("Not implemented")
      }
      return Ps.slice(0, zs)
    }
  },
  42971: (ss, Ms) => {
    var qs = new Array(15);

    function Ps(ss, Ms) {
      return 506832829 * ss >>> Ms
    }

    function as(ss, Ms) {
      return ss[Ms] + (ss[Ms + 1] << 8) + (ss[Ms + 2] << 16) + (ss[Ms + 3] << 24)
    }

    function Ys(ss, Ms, qs) {
      return ss[Ms] === ss[qs] && ss[Ms + 1] === ss[qs + 1] && ss[Ms + 2] === ss[qs + 2] && ss[Ms + 3] === ss[qs + 3]
    }

    function bs(ss, Ms, qs, Ps, as) {
      return qs <= 60 ? (Ps[as] = qs - 1 << 2, as += 1) : qs < 256 ? (Ps[as] = 240, Ps[as + 1] = qs - 1, as += 2) : (Ps[as] = 244, Ps[as + 1] = qs - 1 & 255, Ps[as + 2] = qs - 1 >>> 8, as += 3),
        function(ss, Ms, qs, Ps, as) {
          var Ys;
          for (Ys = 0; Ys < as; Ys++) qs[Ps + Ys] = ss[Ms + Ys]
        }(ss, Ms, Ps, as, qs), as + qs
    }

    function gs(ss, Ms, qs, Ps) {
      return Ps < 12 && qs < 2048 ? (ss[Ms] = 1 + (Ps - 4 << 2) + (qs >>> 8 << 5), ss[Ms + 1] = 255 & qs, Ms + 2) : (ss[Ms] = 2 + (Ps - 1 << 2), ss[Ms + 1] = 255 & qs, ss[Ms + 2] = qs >>> 8, Ms + 3)
    }

    function vs(ss, Ms, qs, Ps) {
      for (; Ps >= 68;) Ms = gs(ss, Ms, qs, 64), Ps -= 64;
      return Ps > 64 && (Ms = gs(ss, Ms, qs, 60), Ps -= 60), gs(ss, Ms, qs, Ps)
    }

    function Fs(ss, Ms, gs, Fs, zs) {
      for (var Xs = 1; 1 << Xs <= gs && Xs <= 14;) Xs += 1;
      var ds = 32 - (Xs -= 1);
      "undefined" === typeof qs[Xs] && (qs[Xs] = new Uint16Array(1 << Xs));
      var os, Bs = qs[Xs];
      for (os = 0; os < Bs.length; os++) Bs[os] = 0;
      var Os, is, Ds, ts, Gs, Zs, Us, Qs, Ws, Es, cs = Ms + gs,
        Ss = Ms,
        ps = Ms,
        Hs = !0;
      if (gs >= 15)
        for (Os = cs - 15, Ds = Ps(as(ss, Ms += 1), ds); Hs;) {
          Zs = 32, ts = Ms;
          do {
            if (is = Ds, Us = Zs >>> 5, Zs += 1, ts = (Ms = ts) + Us, Ms > Os) {
              Hs = !1;
              break
            }
            Ds = Ps(as(ss, ts), ds), Gs = Ss + Bs[is], Bs[is] = Ms - Ss
          } while (!Ys(ss, Ms, Gs));
          if (!Hs) break;
          zs = bs(ss, ps, Ms - ps, Fs, zs);
          do {
            for (Qs = Ms, Ws = 4; Ms + Ws < cs && ss[Ms + Ws] === ss[Gs + Ws];) Ws += 1;
            if (Ms += Ws, zs = vs(Fs, zs, Qs - Gs, Ws), ps = Ms, Ms >= Os) {
              Hs = !1;
              break
            }
            Bs[Ps(as(ss, Ms - 1), ds)] = Ms - 1 - Ss, Gs = Ss + Bs[Es = Ps(as(ss, Ms), ds)], Bs[Es] = Ms - Ss
          } while (Ys(ss, Ms, Gs));
          if (!Hs) break;
          Ds = Ps(as(ss, Ms += 1), ds)
        }
      return ps < cs && (zs = bs(ss, ps, cs - ps, Fs, zs)), zs
    }

    function zs(ss) {
      this.array = ss
    }
    zs.prototype.maxCompressedLength = function() {
      var ss = this.array.length;
      return 32 + ss + Math.floor(ss / 6)
    }, zs.prototype.compressToBuffer = function(ss) {
      var Ms, qs = this.array,
        Ps = qs.length,
        as = 0,
        Ys = 0;
      for (Ys = function(ss, Ms, qs) {
          do {
            Ms[qs] = 127 & ss, (ss >>>= 7) > 0 && (Ms[qs] += 128), qs += 1
          } while (ss > 0);
          return qs
        }(Ps, ss, Ys); as < Ps;) Ys = Fs(qs, as, Ms = Math.min(Ps - as, 65536), ss, Ys), as += Ms;
      return Ys
    }, Ms.d = zs
  },
  42966: (ss, Ms) => {
    var qs = [0, 255, 65535, 16777215, 4294967295];

    function Ps(ss, Ms, qs, Ps, as) {
      var Ys;
      for (Ys = 0; Ys < as; Ys++) qs[Ps + Ys] = ss[Ms + Ys]
    }

    function as(ss, Ms, qs, Ps) {
      var as;
      for (as = 0; as < Ps; as++) ss[Ms + as] = ss[Ms - qs + as]
    }

    function Ys(ss) {
      this.array = ss, this.pos = 0
    }
    Ys.prototype.readUncompressedLength = function() {
      for (var ss, Ms, qs = 0, Ps = 0; Ps < 32 && this.pos < this.array.length;) {
        if (ss = this.array[this.pos], this.pos += 1, (Ms = 127 & ss) << Ps >>> Ps !== Ms) return -1;
        if (qs |= Ms << Ps, ss < 128) return qs;
        Ps += 7
      }
      return -1
    }, Ys.prototype.uncompressToBuffer = function(ss) {
      for (var Ms, Ys, bs, gs, vs = this.array, Fs = vs.length, zs = this.pos, Xs = 0; zs < vs.length;)
        if (Ms = vs[zs], zs += 1, 0 === (3 & Ms)) {
          if ((Ys = 1 + (Ms >>> 2)) > 60) {
            if (zs + 3 >= Fs) return !1;
            bs = Ys - 60, Ys = 1 + ((Ys = vs[zs] + (vs[zs + 1] << 8) + (vs[zs + 2] << 16) + (vs[zs + 3] << 24)) & qs[bs]), zs += bs
          }
          if (zs + Ys > Fs) return !1;
          Ps(vs, zs, ss, Xs, Ys), zs += Ys, Xs += Ys
        } else {
          switch (3 & Ms) {
            case 1:
              Ys = 4 + (Ms >>> 2 & 7), gs = vs[zs] + (Ms >>> 5 << 8), zs += 1;
              break;
            case 2:
              if (zs + 1 >= Fs) return !1;
              Ys = 1 + (Ms >>> 2), gs = vs[zs] + (vs[zs + 1] << 8), zs += 2;
              break;
            case 3:
              if (zs + 3 >= Fs) return !1;
              Ys = 1 + (Ms >>> 2), gs = vs[zs] + (vs[zs + 1] << 8) + (vs[zs + 2] << 16) + (vs[zs + 3] << 24), zs += 4
          }
          if (0 === gs || gs > Xs) return !1;
          as(ss, Xs, gs, Ys), Xs += Ys
        } return !0
    }, Ms.b = Ys
  },
  42951: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      SessionReplayRecorder: () => Yq
    });
    const Ps = {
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
      as = {
        ...Ps,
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
      Ys = {
        desktop: Ps,
        mobile: as,
        tablet: as
      };
    var bs = qs(4394),
      gs = qs(4417),
      vs = qs(28),
      Fs = qs(36415);
    const zs = [2, 4, 9, 3],
      Xs = bs.d,
      ds = [Xs.MouseInteraction, Xs.MouseMove, Xs.TouchMove],
      os = [Xs.MouseMove, Xs.MouseInteraction, Xs.Scroll, Xs.ViewportResize, Xs.Input, Xs.TouchMove, Xs.MediaInteraction, Xs.Drag],
      Bs = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function Os(ss) {
      if ("object" !== typeof ss || null === ss || Array.isArray(ss)) return !1;
      const Ms = ss.timestamp;
      return "number" === typeof Ms && Ms > 0 && Ms <= 864e13
    }

    function is(ss) {
      var Ms;
      return ss.type === bs.b.IncrementalSnapshot ? null === (Ms = ss.data) || void 0 === Ms ? void 0 : Ms.source : void 0
    }
    class Ds {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(ss) {
        this.eventCount++;
        const Ms = is(ss);
        this.timestamps.push(ss.timestamp), this.active.push(function(ss) {
          var Ms;
          return os.includes(is(ss)) || ss.type === bs.b.Custom && (null === (Ms = ss.data) || void 0 === Ms ? void 0 : Ms.tag) === bs.m.active
        }(ss));
        const qs = function(ss) {
          var Ms;
          const qs = ss.data;
          if (ss.type === bs.b.Custom && "$json_ld" === (null === qs || void 0 === qs ? void 0 : qs.tag)) return;
          const Ps = "string" === typeof(null === qs || void 0 === qs ? void 0 : qs.href) ? qs.href.trim() : void 0,
            as = "string" === typeof(null === qs || void 0 === qs || null === (Ms = qs.payload) || void 0 === Ms ? void 0 : Ms.href) ? qs.payload.href.trim() : void 0;
          return Ps || as || void 0
        }(ss);
        qs && this.addUrl(qs), Ms === Xs.MouseInteraction && zs.includes(ss.data.type) && this.clickCount++, Ms === Xs.Input && this.keypressCount++, ds.includes(Ms) && this.mouseActivityCount++;
        const Ps = ss.data;
        if (ss.type === bs.b.Plugin && "rrweb/console@1" === (null === Ps || void 0 === Ps ? void 0 : Ps.plugin)) {
          var as;
          const ss = Bs.get(null === (as = Ps.payload) || void 0 === as ? void 0 : as.level);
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
        const Ms = ss.slice(0, Fs.k);
        this.firstUrl ??= Ms, this.urls.size < Fs.i && !this.urls.has(Ms) && this.urlsLength + Ms.length <= Fs.e && (this.urls.add(Ms), this.urlsLength += Ms.length)
      }
      activeMs() {
        var ss;
        const Ms = this.timestamps.map(((ss, Ms) => Ms)).sort(((ss, Ms) => this.timestamps[ss] - this.timestamps[Ms]));
        let qs = 0,
          Ps = null,
          as = 0;
        for (const bs of Ms) {
          const ss = this.timestamps[bs],
            Ms = this.active[bs],
            gs = !Ps || Ms && !Ps.isActive || Ps.isActive && as + 5e3 < ss;
          var Ys;
          if (as = Ms ? ss : as, gs) null !== (Ys = Ps) && void 0 !== Ys && Ys.isActive && (qs += Math.max(1, Ps.end - Ps.start)), Ps = {
            start: ss,
            end: ss,
            isActive: Ms
          };
          else Ps.end = ss
        }
        return null !== (ss = Ps) && void 0 !== ss && ss.isActive && (qs += Math.max(1, Ps.end - Ps.start)), Math.floor(qs)
      }
    }
    const ts = Fs.d / 3;
    class Gs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = ss, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Ds, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get FX() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(ss) {
        const Ms = ss.events.filter(Os),
          qs = Ms.map((Ms => JSON.stringify([ss.windowId, Ms]) + "\n"));
        if (0 === qs.length) return [];
        const Ps = [],
          as = qs.reduce(((ss, Ms) => ss + Ms.length), 0);
        !this.FX && this.chars + as > this.chunkChars && Ps.push(this.finish());
        let Ys = !1;
        return Ms.forEach(((ss, Ms) => {
          const as = qs[Ms];
          !this.FX && this.chars + as.length > this.chunkChars && (Ps.push(this.finish()), Ys = !1), Ys || (this.counter.addMessage(), Ys = !0), this.counter.addEvent(ss), this.lines.push(as), this.chars += as.length, this.startMs = Math.min(this.startMs, ss.timestamp), this.endMs = Math.max(this.endMs, ss.timestamp), this.holdsSnapshot ||= ss.type === bs.b.FullSnapshot || ss.type === bs.b.Meta
        })), Ps.filter((ss => null !== ss))
      }
      finish() {
        if (this.FX) return null;
        const {
          startMs: ss,
          endMs: Ms,
          counter: qs,
          holdsSnapshot: Ps,
          chunkIndex: as,
          tailedChars: Ys
        } = this, bs = {
          text: this.lines.join(""),
          startMs: ss,
          endMs: Ms,
          counter: qs,
          holdsSnapshot: Ps,
          chunkIndex: as,
          tailedChars: Ys
        };
        return this.reset(), bs
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > ts) return null;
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
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Ds, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function Zs(ss) {
      let {
        text: Ms
      } = ss;
      return Ms.length <= ts
    }

    function Us(ss) {
      const {
        text: Ms,
        startMs: qs,
        endMs: Ps,
        counter: as,
        chunkIndex: Ys,
        tailedChars: bs
      } = ss;
      return bs !== Ms.length && Zs(ss) ? {
        chunkIndex: Ys,
        fromChar: bs,
        text: Ms.slice(bs),
        startMs: qs,
        endMs: Ps,
        summary: as.finish(0)
      } : null
    }

    function Qs(ss, Ms) {
      let {
        startMs: qs,
        endMs: Ps,
        counter: as,
        holdsSnapshot: Ys
      } = ss, {
        bytes: bs,
        inflatedBytes: gs
      } = Ms;
      return bs.byteLength > Fs.c || gs > Fs.d ? (console.warn(`Session replay: dropped a ${gs}-byte page recording chunk, over the size limits`), null) : {
        bytes: bs,
        startMs: qs,
        endMs: Ps,
        summary: as.finish(gs),
        holdsSnapshot: Ys
      }
    }
    var Ws = qs(42955);
    class Es {
      constructor(ss, Ms, qs, Ps, as) {
        this.uploader = ss, this.timing = Ms, this.journal = qs, this.packer = Ps, this.exit = as, this.writer = new Gs, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(ss) {
        this.pack(this.writer.add(ss)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const Ms = this.journal;
        null === Ms || null !== this.tailTimer || this.writer.FX || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const ss = this.writer.takeTail();
          null !== ss && Ms.domTail(ss)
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
        if (!this.tickedSinceVideoCut || this.writer.FX) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const ss = this.packing[this.packing.length - 1];
        return void 0 !== ss ? new Promise((Ms => {
          const qs = ss.onQueued;
          ss.onQueued = () => {
            null === qs || void 0 === qs || qs(), Ms()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(ss) {
        const Ms = ss.filter((ss => {
            const Ms = function(ss) {
              let {
                text: Ms
              } = ss;
              return Ms.length <= Fs.d || (console.warn(`Session replay: dropped a page recording chunk of ${Ms.length} characters, over the size limits`), !1)
            }(ss);
            var qs;
            Ms || (null === (qs = this.journal) || void 0 === qs || qs.domTailDropped(ss.chunkIndex));
            return Ms
          })),
          qs = this.journalWorks() && Ms.every((ss => Zs(ss))) && this.packing.every((ss => ss.journalled));
        if (this.timing.packsNow(qs)) {
          for (const ss of Ms) this.packing.push({
            text: ss,
            packed: null,
            journalled: this.tailHolds(ss)
          });
          for (const ss of [...this.packing]) this.packHere(ss);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const Ps of Ms) {
          const ss = null === this.journal ? null : Us(Ps);
          null !== ss && this.journal.domTail(ss);
          const Ms = {
            text: Ps,
            packed: null,
            journalled: this.tailHolds(Ps)
          };
          this.packing.push(Ms), this.packer.pack(Ps.text).then((ss => {
            Ms.packed = ss, this.queuePacked()
          }), (() => {
            this.packHere(Ms), this.queuePacked()
          }))
        }
      }
      packHere(ss) {
        const Ms = this.packing.indexOf(ss);
        if (!(Ms < 0)) try {
          ss.packed ??= (0, Ws.c)(ss.text.text)
        } catch (as) {
          var qs, Ps;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", as), this.packing.splice(Ms, 1), null === (qs = this.journal) || void 0 === qs || qs.domTailDropped(ss.text.chunkIndex), null === (Ps = ss.onQueued) || void 0 === Ps || Ps.call(ss)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(ss) {
        return this.journalWorks() && Zs(ss)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: ss,
            packed: Ms,
            onQueued: qs
          } = this.packing.shift();
          this.enqueue(ss.chunkIndex, Qs(ss, Ms)), null === qs || void 0 === qs || qs()
        }
      }
      enqueue(ss, Ms) {
        var qs, Ps;
        if (null === Ms) return void(null === (Ps = this.journal) || void 0 === Ps || Ps.domTailDropped(ss));
        const {
          startMs: as,
          endMs: Ys,
          summary: bs,
          holdsSnapshot: gs
        } = Ms, vs = Ms.bytes.buffer, Fs = {
          startMs: as,
          endMs: Ys,
          byteLength: vs.byteLength,
          summary: bs
        }, zs = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: vs,
          meta: {
            type: "dom",
            chunk: Fs
          },
          dropLast: gs
        };
        if (null !== (qs = this.exit) && void 0 !== qs && qs.takes(vs.byteLength)) return void this.exit.send(zs, ss);
        const Xs = this.uploader.enqueue(zs);
        var ds, os;
        null === Xs ? null === (ds = this.journal) || void 0 === ds || ds.domTailDropped(ss) : null === (os = this.journal) || void 0 === os || os.domQueued(Xs, vs, Fs, ss)
      }
    }
    var cs = qs(42977),
      Ss = qs(42994),
      ps = qs(5046),
      Hs = qs(42985),
      Ks = qs(8214),
      ns = qs(42990),
      Is = qs(42998),
      ks = qs(43005),
      xs = qs(43009);

    function Ls() {
      return (0, ns.b)().manifestUrl
    }
    const Ts = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class ls {
      constructor(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = Ms, this.sendEnabled = qs, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...Ts,
          ...Ps
        };
        const as = Math.round((0, Hs.c)());
        this.manifest = {
          recordingId: ss,
          startedAtMs: as,
          endedAtMs: as,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(ss, Ms, qs) {
        const Ps = {
            sequence: ss,
            ...Ms,
            startMs: Math.round(Ms.startMs),
            endMs: Math.round(Ms.endMs),
            ...null === qs ? {} : {
              parts: qs
            }
          },
          as = this.manifest.videoSegments.findIndex((Ms => Ms.sequence === ss)); - 1 === as ? this.manifest.videoSegments.push(Ps) : this.manifest.videoSegments[as] = Ps, this.sendSoon()
      }
      setStill(ss, Ms) {
        var qs, Ps;
        ss > (null !== (qs = null === (Ps = this.manifest.still) || void 0 === Ps ? void 0 : Ps.atMs) && void 0 !== qs ? qs : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(ss),
          sequence: Ms
        }, this.sendSoon())
      }
      addTelemetrySegment(ss, Ms, qs) {
        this.manifest.telemetrySegments.push({
          sequence: ss,
          startMs: Math.round(Ms),
          endMs: Math.round(qs)
        }), this.sendSoon()
      }
      addDomSegment(ss) {
        this.pendingDom.add(ss), this.sendSoon(2e3)
      }
      addCreatorGrant(ss, Ms) {
        this.creatorGrants.set(ss, Ms)
      }
      gameJoined(ss) {
        this.gameLeft(), this.manifest.games.push({
          ...ss,
          joinedAtMs: Math.round((0, Hs.c)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(ss) {
        const Ms = this.manifest.games.at(-1);
        return !(!Ms || (null === ss ? null !== Ms.leftAtMs : Ms.gameNameWithVariation !== ss)) && (Ms.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(ss) {
        const Ms = this.manifest.games.at(-1);
        Ms && null === Ms.leftAtMs && (Ms[ss] = !0)
      }
      updateCurrentStay(ss) {
        var Ms, qs, Ps;
        const as = this.manifest.games.at(-1);
        if (!as || null !== as.leftAtMs) return !1;
        const Ys = (0, Ks.l)(as.furthestStep, ss.furthestStep),
          bs = Math.max(null !== (Ms = as.unboundKeyPresses) && void 0 !== Ms ? Ms : 0, null !== (qs = ss.unboundKeyPresses) && void 0 !== qs ? qs : 0);
        return (Ys !== as.furthestStep || bs !== (null !== (Ps = as.unboundKeyPresses) && void 0 !== Ps ? Ps : 0)) && (void 0 !== Ys && (as.furthestStep = Ys), bs > 0 && (as.unboundKeyPresses = bs), !0)
      }
      gameLeft() {
        const ss = this.manifest.games.at(-1);
        ss && null === ss.leftAtMs && (ss.leftAtMs = Math.round((0, Hs.c)()))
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
        var Ms;
        if (this.sending) return void(this.queuedSend = As(null !== (Ms = this.queuedSend) && void 0 !== Ms ? Ms : [], ss));
        const qs = this.prepareSend(ss);
        null !== qs && (this.sending = !0, this.postInTurn(qs).then((ss => {
          this.sending = !1, this.retries = "retryLater" === ss ? this.retries + 1 : 0;
          const Ms = this.queuedSend;
          null !== Ms ? (this.queuedSend = null, this.send(Ms)) : "retryLater" === ss && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: qs
          }
          of null !== (Ms = this.prepareSend(ss)) && void 0 !== Ms ? Ms : []) {
          var Ms;
          Is.h.sendBeacon(Ls(), JSON.stringify(qs)) || (0, ks.c)(Ls(), qs)
        }
      }
      async postInTurn(ss) {
        for (const {
            request: Ms,
            items: qs
          }
          of ss) {
          const ss = await (0, ks.c)(Ls(), Ms);
          if ("retryLater" === ss) return ss;
          for (const Ms of qs) Ms.ack("uploaded" === ss);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(ss, Ms) {
        const qs = Date.now() + ss;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= qs) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const Ps = setTimeout((() => {
          this.send(Ms())
        }), ss);
        this.sendTimer = {
          timer: Ps,
          dueMs: qs
        }
      }
      prepareSend(ss) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, Hs.c)());
        const Ms = this.pendingItems(ss);
        return this.options.onSend({
          ...this.manifest,
          games: Ms.flatMap((ss => "games" === ss.list ? [ss.value] : []))
        }), (0, xs.d)(this.requestBase(this.manifest.endedAtMs), Ms)
      }
      requestBase(ss) {
        const {
          recordingId: Ms,
          startedAtMs: qs,
          still: Ps
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: Ms,
            startedAtMs: qs,
            endedAtMs: ss,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === Ps ? {} : {
              still: Ps
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(ss) {
        const Ms = [];
        for (const Ps of this.creatorGrants.values()) this.ackedGrants.has(Ps) || Ms.push({
          list: "creatorGrants",
          value: Ps,
          ack: () => {
            this.ackedGrants.add(Ps)
          }
        });
        for (const Ps of this.manifest.games) {
          const ss = JSON.stringify(Ps);
          this.ackedGames.get(Ps) !== ss && Ms.push({
            list: "games",
            value: {
              ...Ps
            },
            ack: () => {
              this.ackedGames.set(Ps, ss)
            }
          })
        }
        for (const Ps of this.manifest.videoSegments) this.ackedVideo.get(Ps.sequence) !== Ps && Ms.push({
          list: "videoSegments",
          value: Ps,
          ack: ss => {
            this.ackedVideo.set(Ps.sequence, Ps), ss && this.options.onListed({
              list: "videoSegments",
              value: Ps
            })
          }
        });
        const qs = new Set;
        for (const Ps of this.manifest.telemetrySegments) qs.add(Ps.sequence), this.ackedTelemetry.has(Ps) || Ms.push({
          list: "telemetrySegments",
          value: Ps,
          ack: ss => {
            this.ackedTelemetry.add(Ps), ss && this.options.onListed({
              list: "telemetrySegments",
              value: Ps
            })
          }
        });
        for (const Ps of this.pendingDom) Ms.push({
          list: "domSegments",
          value: Ps,
          ack: ss => {
            this.pendingDom.delete(Ps), ss && this.options.onListed({
              list: "domSegments",
              value: Ps
            })
          }
        });
        for (const Ps of As([], ss)) qs.has(Ps.sequence) || Ms.push({
          list: "telemetrySegments",
          value: Ps,
          ack: () => {}
        });
        return Ms
      }
    }

    function As(ss, Ms) {
      const qs = [...ss];
      for (const Ps of Ms) qs.some((ss => ss.sequence === Ps.sequence)) || qs.push({
        sequence: Ps.sequence,
        startMs: Math.round(Ps.startMs),
        endMs: Math.round(Ps.endMs)
      });
      return qs
    }
    class fs {
      constructor(ss, Ms, qs, Ps) {
        this.manifest = ss, this.uploader = Ms, this.journal = qs, this.leaving = Ps
      }
      takes(ss) {
        return this.leaving() && ss <= Ss.c
      }
      send(ss, Ms) {
        var qs;
        const Ps = this.uploader.takeSequence("dom"),
          {
            chunk: as
          } = ss.meta;
        null === (qs = this.journal) || void 0 === qs || qs.domQueued(Ps, ss.bytes, as, Ms);
        const Ys = this.manifest.requestBase(Math.max(Math.round((0, Hs.c)()), as.endMs)),
          bs = {
            ...Ys,
            manifest: {
              ...Ys.manifest,
              domSegments: [{
                sequence: Ps,
                ...as
              }]
            },
            domChunks: [(0, ps.g)(new Uint8Array(ss.bytes))]
          };
        (0, ks.c)(Ls(), bs).then((Ms => {
          var qs;
          "uploaded" === Ms ? null === (qs = this.journal) || void 0 === qs || qs.domSettled(Ps) : this.uploader.enqueue({
            ...ss,
            sequence: Ps
          })
        }))
      }
    }
    var Rs = qs(4700),
      ys = qs(90),
      Cs = qs(103),
      es = qs(36),
      hs = qs(6062);
    const Ns = {
      logStats: !1
    };

    function us(ss) {
      const Ms = es.h.getItem(ss);
      return "number" === typeof Ms && Number.isFinite(Ms) ? Ms : null
    }

    function Vs(ss, Ms, qs, Ps) {
      const as = es.h.getItem(ss);
      return as === Ms ? [(0, ys.getOperatingSystem)()] : as === qs ? [] : Ps
    }

    function ws(ss) {
      const Ms = es.h.getItem("replayGrab");
      return "stream" === Ms ? [(0, Rs.b)()] : "videoFrame" === Ms || "bitmap" === Ms ? [] : ss
    }
    var rs = qs(36409),
      ms = qs(1492),
      sM = qs(43015),
      MM = qs(43023);

    function qM(ss) {
      return `replayJoiner/${ss}`
    }
    class PM {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Is.h;
        this.baseUrl = ss, this.keepalive = Ms
      }
      postPart(ss, Ms) {
        const qs = (0, sM.e)(ss, Ms),
          Ps = rs.s + (0, rs.v)(qs.size);
        return this.post(rs.k, qs, qs.size, Ps, ss.sequence)
      }
      finish(ss) {
        const Ms = JSON.stringify(ss);
        return this.post(rs.e, Ms, (0, Is.l)(Ms), 2 * rs.s, ss.sequence)
      }
      release(ss) {
        return !this.keepalive.isInFlight(qM(ss.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${rs.r}`, JSON.stringify(ss))
      }
      async post(ss, Ms, qs, Ps, as) {
        const Ys = `${this.baseUrl}${ss}`,
          bs = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Ms,
            signal: (0, ms.u)(Ps)
          },
          gs = qs <= Is.d ? await this.keepalive.fetch(Ys, bs, qs, qM(as)) : await fetch(Ys, bs);
        if (!gs.ok) throw new MM.b(`Part joiner ${ss} failed with ${gs.status}`, gs.status);
        return await gs.json()
      }
    }

    function aM(ss) {
      return {
        releaseUrl: `${ss.url}${rs.r}`,
        token: ss.token,
        relay: {
          url: `${ss.url}${rs.n}`,
          maxBytes: rs.i
        }
      }
    }
    var YM = qs(6070);

    function bM(ss) {
      return {
        ...ss,
        videoSegments: [],
        telemetrySegments: [],
        games: ss.games.map((ss => ({
          ...ss
        })))
      }
    }
    class gM {
      constructor(ss, Ms, qs, Ps) {
        var as;
        this.journal = ss, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: Ms.recordingId,
          uploadToken: Ms.uploadToken,
          expiresAtMs: Ms.expiresAtMs,
          nextVideoSequence: 0,
          manifest: bM(qs),
          endpoints: Ps,
          lateUploadUntilMs: Ms.expiresAtMs + Ss.e,
          ...void 0 === Ms.partJoiner ? {} : {
            partJoiner: aM(Ms.partJoiner)
          }
        }, null === (as = navigator.locks) || void 0 === as || as.request((0, YM.s)(Ms.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(ss) {
        this.record.manifest = bM(ss), this.putRecording()
      }
      videoQueued(ss, Ms) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, Ms + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), ss, Ms)
      }
      videoPartLanded(ss, Ms, qs) {
        this.landedVideo.set(ss, {
          segmentId: ss,
          ...Ms
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: ss,
          ...Ms
        }, qs)
      }
      telemetryQueued(ss, Ms, qs, Ps) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ss,
          startMs: qs,
          endMs: Ps,
          bytes: Ms
        })
      }
      videoUploaded(ss) {
        this.journal.removeVideoChunks(this.record.recordingId, ss)
      }
      videoSettled(ss) {
        this.landedVideo.delete(ss), this.journal.removeVideo(this.record.recordingId, ss)
      }
      telemetryLanded(ss, Ms, qs, Ps) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ss,
          startMs: qs,
          endMs: Ps,
          bytes: Ms,
          landed: !0
        })
      }
      telemetrySettled(ss) {
        this.journal.removeTelemetry(this.record.recordingId, ss)
      }
      domQueued(ss, Ms, qs, Ps) {
        var as;
        this.record.nextDomSequence = Math.max(null !== (as = this.record.nextDomSequence) && void 0 !== as ? as : 0, ss + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: ss,
          chunk: qs,
          bytes: Ms
        }, Ps)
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
      domLanded(ss, Ms) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: ss,
          chunk: Ms,
          bytes: null
        })
      }
      domSettled(ss) {
        this.journal.removeDom(this.record.recordingId, ss)
      }
      setMarker() {
        es.h.setItem(YM.k, !0)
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
    class vM {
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
            sequence: Ms,
            meta: qs
          } = ss;
          return "telemetry" === qs.type ? [{
            sequence: Ms,
            startMs: qs.startMs,
            endMs: qs.endMs
          }] : []
        }))
      }
    }
    var FM = qs(38639),
      zM = qs.n(FM);

    function XM() {
      return zM()('/*! For license information please see sessionReplayVideo.worker.aa66185f.worker.js.LICENSE.txt */\n(()=>{var ss={7:()=>{}},Ms={};function qs(Ps){var as=Ms[Ps];if(void 0!==as)return as.exports;var Ys=Ms[Ps]={exports:{}};return ss[Ps](Ys,Ys.exports,qs),Ys.exports}(()=>{var ss,Ms=Object.getPrototypeOf?ss=>Object.getPrototypeOf(ss):ss=>ss.__proto__;qs.t=function(Ps,as){if(1&as&&(Ps=this(Ps)),8&as)return Ps;if("object"===typeof Ps&&Ps){if(4&as&&Ps.__esModule)return Ps;if(16&as&&"function"===typeof Ps.then)return Ps}var Ys=Object.create(null);qs.r(Ys);var bs={};ss=ss||[null,Ms({}),Ms([]),Ms(Ms)];for(var gs=2&as&&Ps;"object"==typeof gs&&!~ss.indexOf(gs);gs=Ms(gs))Object.getOwnPropertyNames(gs).forEach((ss=>bs[ss]=()=>Ps[ss]));return bs.default=()=>Ps,qs.d(Ys,bs),Ys}})(),qs.d=(ss,Ms)=>{for(var Ps in Ms)qs.o(Ms,Ps)&&!qs.o(ss,Ps)&&Object.defineProperty(ss,Ps,{enumerable:!0,get:Ms[Ps]})},qs.o=(ss,Ms)=>Object.prototype.hasOwnProperty.call(ss,Ms),qs.r=ss=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ss,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ss,"__esModule",{value:!0})};const Ps="bloxdSessionReplayTails";const as=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"];function Ys(ss){return new Promise(((Ms,qs)=>{ss.onsuccess=()=>{Ms(ss.result)},ss.onerror=()=>{qs(ss.error)}}))}function bs(ss){return new Promise(((Ms,qs)=>{ss.oncomplete=()=>{Ms()},ss.onerror=()=>{qs(ss.error)},ss.onabort=()=>{var Ms;qs(null!==(Ms=ss.error)&&void 0!==Ms?Ms:new Error("IndexedDB transaction aborted"))}}))}function gs(ss){return IDBKeyRange.bound([ss],[ss,[]])}function vs(ss,Ms){return IDBKeyRange.bound([ss,Ms],[ss,Ms,[]])}class Fs{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(ss){this.write(["recordings"],(Ms=>{Ms.objectStore("recordings").put(ss)}))}putVideoSequence(ss,Ms,qs){this.write(["recordings","videoSequences"],(Ps=>{Ps.objectStore("recordings").put(ss),Ps.objectStore("videoSequences").put({recordingId:ss.recordingId,segmentId:Ms,sequence:qs})}))}appendVideo(ss,Ms){this.write(["videoHeaders","videoChunks"],(qs=>{qs.objectStore("videoHeaders").put(ss);const Ps=qs.objectStore("videoChunks");for(const ss of Ms)Ps.put(ss)}))}putVideoProgress(ss,Ms){this.write(["videoProgress","videoChunks"],(qs=>{if(qs.objectStore("videoProgress").put(ss),Ms>0){const{recordingId:Ps,segmentId:as}=ss;qs.objectStore("videoChunks").delete(IDBKeyRange.bound([Ps,as,0],[Ps,as,Ms],!1,!0))}}))}removeVideoChunks(ss,Ms){this.write(["videoChunks"],(qs=>{qs.objectStore("videoChunks").delete(vs(ss,Ms))}))}removeVideo(ss,Ms){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(qs=>{qs.objectStore("videoHeaders").delete([ss,Ms]),qs.objectStore("videoChunks").delete(vs(ss,Ms)),qs.objectStore("videoSequences").delete([ss,Ms]),qs.objectStore("videoProgress").delete([ss,Ms])}))}putTelemetry(ss){this.write(["telemetry"],(Ms=>{Ms.objectStore("telemetry").put(ss)}))}removeTelemetry(ss,Ms){this.write(["telemetry"],(qs=>{qs.objectStore("telemetry").delete([ss,Ms])}))}putDom(ss){this.write(["dom"],(Ms=>{Ms.objectStore("dom").put(ss)}))}queueDom(ss,Ms,qs){this.write(["recordings","dom","domTail"],(Ps=>{Ps.objectStore("recordings").put(ss),Ps.objectStore("dom").put(Ms),Ps.objectStore("domTail").delete(vs(Ms.recordingId,qs))}),(Ps=>{console.warn(`Session replay couldn\'t journal page recording chunk ${Ms.sequence}; a closing tab may lose it.`,Ps),this.write(["recordings","domTail"],(Ps=>{Ps.objectStore("recordings").put(ss),Ps.objectStore("domTail").delete(vs(Ms.recordingId,qs))}))}))}putDomTail(ss){this.tailRecordings.add(ss.recordingId),this.write(["domTail"],(Ms=>{Ms.objectStore("domTail").put(ss)}))}removeDomTail(ss,Ms){this.write(["domTail"],(qs=>{qs.objectStore("domTail").delete(vs(ss,Ms))}))}removeDom(ss,Ms){this.write(["dom"],(qs=>{qs.objectStore("dom").delete([ss,Ms])}))}async listRecordings(){const ss=await this.open();return await Ys(ss.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(ss){const Ms=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"],"readonly"),qs=gs(ss.recordingId),Ps=ss=>Ys(Ms.objectStore(ss).getAll(qs)),[as,bs,vs,Fs,zs,Xs,ds]=await Promise.all([Ps("videoHeaders"),Ps("videoChunks"),Ps("videoSequences"),Ps("videoProgress"),Ps("telemetry"),Ps("dom"),Ps("domTail")]);return{recording:ss,telemetry:zs,dom:Xs,domTails:ds,video:as.map((ss=>{var Ms,qs,Ps;return{header:ss,sequence:null!==(Ms=null===(qs=vs.find((Ms=>Ms.segmentId===ss.segmentId)))||void 0===qs?void 0:qs.sequence)&&void 0!==Ms?Ms:null,progress:null!==(Ps=Fs.find((Ms=>Ms.segmentId===ss.segmentId)))&&void 0!==Ps?Ps:null,chunks:bs.filter((Ms=>Ms.segmentId===ss.segmentId))}}))}}async deleteRecording(ss){const Ms=(await this.open()).transaction([...as],"readwrite");Ms.objectStore("recordings").delete(ss);for(const qs of as.slice(1))Ms.objectStore(qs).delete(gs(ss));await bs(Ms)}async forgetSent(ss,Ms){const qs=(await this.open()).transaction([...as],"readwrite"),{recordingId:Ps}=ss;qs.objectStore("recordings").put(ss);for(const as of Ms.videoSegmentIds)qs.objectStore("videoHeaders").delete([Ps,as]),qs.objectStore("videoChunks").delete(vs(Ps,as)),qs.objectStore("videoSequences").delete([Ps,as]),qs.objectStore("videoProgress").delete([Ps,as]);for(const as of Ms.telemetrySequences)qs.objectStore("telemetry").delete([Ps,as]);for(const as of Ms.domSequences)qs.objectStore("dom").delete([Ps,as]);for(const as of Ms.domTailChunks)qs.objectStore("domTail").delete(vs(Ps,as));await bs(qs)}write(ss,Ms){let qs=arguments.length>2&&void 0!==arguments[2]?arguments[2]:ss=>{this.fail(ss)};if(this.failed)return;const Ps=Ps=>{try{var as;const Ys=Ps.transaction(ss,"readwrite");Ms(Ys),null===(as=Ys.commit)||void 0===as||as.call(Ys),bs(Ys).catch(qs)}catch(Ys){qs(Ys)}};null===this.db?this.open().then(Ps,(ss=>{this.fail(ss)})):Ps(this.db)}fail(ss){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",ss),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const ss=ss=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",ss)};try{const Ms=this.db.transaction(["domTail"],"readwrite");for(const ss of this.tailRecordings)Ms.objectStore("domTail").delete(gs(ss));bs(Ms).catch(ss)}catch(Ms){ss(Ms)}}open(){return this.opening??=new Promise(((ss,Ms)=>{const qs=indexedDB.open(Ps,4);qs.onupgradeneeded=ss=>{const Ms=qs.result;ss.oldVersion<1&&(Ms.createObjectStore("recordings",{keyPath:"recordingId"}),Ms.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),Ms.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),Ms.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),Ms.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),ss.oldVersion<2&&Ms.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),ss.oldVersion<3&&Ms.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),Ms.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]})};let as=!1;qs.onblocked=()=>{as=!0,Ms(new Error("An older tab holds the upload journal at an earlier version"))},qs.onsuccess=()=>{as?qs.result.close():(this.db=qs.result,this.db.onversionchange=()=>{var ss;this.dropTails(),null===(ss=this.db)||void 0===ss||ss.close(),this.db=null,this.opening=null},ss(qs.result))},qs.onerror=()=>{Ms(qs.error)}})),this.opening}}const zs=.56,Xs=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:zs},{fpsScale:.5,areaScale:zs},{fpsScale:1/3,areaScale:zs},{fpsScale:1/6,areaScale:zs},{fpsScale:0,areaScale:zs}];function ds(ss,Ms){const{maxFps:qs,maxMacroblocks:Ps}=ss;return{maxFps:Math.max(Math.min(2,qs),Math.round(qs*Ms.fpsScale)),maxMacroblocks:Math.max(Math.min(510,Ps),Math.floor(Ps*Ms.areaScale))}}class os{constructor(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Xs.length-1;this.lowestLevel=ss,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return Xs[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(ss){this.firstSampleMs??=ss.nowMs;const Ms=null!==ss.pingMs&&ss.pingMs>300,qs=ss.nowMs-this.firstSampleMs>=3e4;qs&&(null!==ss.gameFps&&ss.gameFps<24||Ms)?this.gameStrugglingSinceMs??=ss.nowMs:this.gameStrugglingSinceMs=null,qs&&ss.encoderBackpressureDrops>0?this.backpressureSinceMs??=ss.nowMs:this.backpressureSinceMs=null;const Ps=null!==this.backpressureSinceMs&&ss.nowMs-this.backpressureSinceMs>=3e3,as=Ps||null!==this.gameStrugglingSinceMs&&ss.nowMs-this.gameStrugglingSinceMs>=1e4,Ys=this.steppedDownForGameFps?45:24,bs=0===ss.encoderBackpressureDrops&&!Ms&&(null===ss.gameFps||ss.gameFps>=Ys);return as?(this.healthySinceMs=null,this.level<this.lowestLevel&&ss.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=ss.nowMs,this.lastChangeReason=Ps?"encoderBackpressure":Ms?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):bs&&0!==this.level?(this.healthySinceMs??=ss.nowMs,ss.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=ss.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function Bs(ss,Ms){return ss.width===Ms.width&&ss.height===Ms.height}function Os(ss){return Math.max(2,2*Math.floor(ss/2))}function is(ss){return Math.ceil(ss.width/16)*Math.ceil(ss.height/16)}function Ds(ss,Ms,qs){const Ps=ss.bitrate*is(Ms)/ss.maxMacroblocks;return qs*Math.min(ss.bitrate,Math.max(ss.minBitrate,Ps/qs))}class ts{constructor(ss){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/ss}setMaxFps(ss){const Ms=1e3/ss;this.nextDueMs+=Ms-this.intervalMs,this.intervalMs=Ms}shouldKeep(ss){return!(ss<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=ss-this.nextDueMs>this.intervalMs?ss+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const Gs=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],Zs=["variable","constant"],Us=["realtime","quality"],Qs=["quality","realtime"];class Ws{constructor(){this.canvas=null,this.context=null}scale(ss,Ms){if(ss.displayWidth===Ms.width&&ss.displayHeight===Ms.height)return ss;return this.contextFor(Ms).drawImage(ss,0,0,Ms.width,Ms.height),new VideoFrame(this.canvas,{timestamp:ss.timestamp,alpha:"discard"})}contextFor(ss){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(ss.width,ss.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===ss.width&&this.canvas.height===ss.height||(this.canvas.width=ss.width,this.canvas.height=ss.height),this.context}}const Es=[...[.7,.6,.5,.42,.35].map((ss=>({width:640,quality:ss}))),{width:480,quality:.35},{width:360,quality:.35}],cs=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class Ss{constructor(ss,Ms){this.steps=ss,this.targetBytes=Ms,this.index=0}get step(){return this.steps[this.index]}record(ss){ss>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):ss<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class ps{constructor(ss){this.post=ss,this.full=new Ss(Es,28e3),this.small=new Ss(cs,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(ss,Ms){if(!(this.failed||this.encoding||ss.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=ss.timestamp;try{const qs=Hs(ss,ss.displayWidth,ss.displayHeight,this.full.step.width),Ps=Hs(qs,qs.width,qs.height,this.small.step.width);this.encoding=!0,this.encode(qs,Ps,Ms).finally((()=>{this.encoding=!1}))}catch(qs){this.fail(qs)}}}async encode(ss,Ms,qs){try{const[Ps,as]=await Promise.all([ss.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),Ms.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(Ps.size),this.small.record(as.size);const Ys=await Ps.arrayBuffer(),bs=as.size<=8192?await as.arrayBuffer():null;this.post({type:"still",bytes:Ys,small:bs,atMs:qs},null===bs?[Ys]:[Ys,bs])}catch(Ps){this.fail(Ps)}}fail(ss){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",ss)}}function Hs(ss,Ms,qs,Ps){const as=Math.min(Ps,Ms),Ys=Math.max(1,Math.round(qs*as/Ms)),bs=new OffscreenCanvas(as,Ys),gs=bs.getContext("2d");if(null===gs)throw new Error("no 2D context");return gs.drawImage(ss,0,0,as,Ys),bs}let Ks=Date.now()-performance.now();function ns(){const ss=performance.now(),Ms=Date.now();return Math.abs(Ms-(ss+Ks))>20&&(Ks=Ms-ss),ss+Ks}function Is(ss){if(!ss)throw new Error("Assertion failed.")}const ks=Math.PI/180,xs=(Math.PI,[1,0,0,0,1,0,0,0,1]),Ls=ss=>{const Ms=ss*ks,qs=Math.round(Math.cos(Ms)),Ps=Math.round(Math.sin(Ms));return[qs,Ps,0,-Ps,qs,0,0,0,1]},Ts=(ss,Ms)=>[1,0,0,0,1,0,ss,Ms,1],ls=(ss,Ms)=>{const qs=new Array(9);for(let Ps=0;Ps<3;Ps++)for(let as=0;as<3;as++)qs[3*Ps+as]=ss[3*Ps]*Ms[as]+ss[3*Ps+1]*Ms[3+as]+ss[3*Ps+2]*Ms[6+as];return qs},As=ss=>ss&&ss[ss.length-1],fs=ss=>ss>=0&&ss<2**32,Rs=ss=>{let Ms=0;for(;0===ss.readBits(1)&&Ms<32;)Ms++;if(Ms>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<Ms)-1+ss.readBits(Ms)},ys=ss=>{const Ms=Rs(ss);return 0===(1&Ms)?-(Ms>>1):Ms+1>>1},Cs=ss=>ss.constructor===Uint8Array?ss:ArrayBuffer.isView(ss)?new Uint8Array(ss.buffer,ss.byteOffset,ss.byteLength):new Uint8Array(ss),es=ss=>ss.constructor===DataView?ss:ArrayBuffer.isView(ss)?new DataView(ss.buffer,ss.byteOffset,ss.byteLength):new DataView(ss),hs="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const Ms=new Uint8Array(3*ss.length);let qs=0;for(let Ps=0;Ps<ss.length;Ps++){let as=ss.charCodeAt(Ps);if(as<128)Ms[qs++]=as;else if(as<2048)Ms[qs++]=192|as>>6,Ms[qs++]=128|63&as;else if(as<55296||as>57343)Ms[qs++]=224|as>>12,Ms[qs++]=128|as>>6&63,Ms[qs++]=128|63&as;else{const Ys=Ps+1<ss.length?ss.charCodeAt(Ps+1):0;as<56320&&Ys>=56320&&Ys<=57343?(as=65536+(as-55296<<10)+(Ys-56320),Ps++,Ms[qs++]=240|as>>18,Ms[qs++]=128|as>>12&63,Ms[qs++]=128|as>>6&63,Ms[qs++]=128|63&as):(Ms[qs++]=239,Ms[qs++]=191,Ms[qs++]=189)}}return Ms.slice(0,qs)}},Ns=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new hs),us={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},Vs={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},ws={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},rs=ss=>!ss||null==ss.primaries&&null==ss.transfer&&null==ss.matrix&&null==ss.fullRange,ms=ss=>ss instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&ss instanceof SharedArrayBuffer||ArrayBuffer.isView(ss);class sM{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let ss;const Ms=new Promise((Ms=>{let qs=!1;ss=()=>{qs||(Ms(),this.pending--,qs=!0)}})),qs=this.currentPromise;return this.currentPromise=Ms,this.pending++,await qs,ss}}const MM=()=>{let ss,Ms;return{promise:new Promise(((qs,Ps)=>{ss=qs,Ms=Ps})),resolve:ss,reject:Ms}},qM=ss=>{throw new Error(`Unexpected value: ${ss}`)},PM=(ss,Ms,qs,Ps)=>{qs>>>=0,qs&=16777215,Ps?(ss.setUint8(Ms,255&qs),ss.setUint8(Ms+1,qs>>>8&255),ss.setUint8(Ms+2,qs>>>16&255)):(ss.setUint8(Ms,qs>>>16&255),ss.setUint8(Ms+1,qs>>>8&255),ss.setUint8(Ms+2,255&qs))},aM="und",YM=ss=>{let Ms=0;for(;0!==ss;)ss&=ss-1,Ms++;return Ms},bM=/^[a-z]{3}$/,gM=1e6*(1+Number.EPSILON);const vM=(async()=>{})().constructor,FM=ss=>ss instanceof vM||ss instanceof Promise||"function"===typeof ss?.then,zM=function*(ss){for(const Ms in ss){const qs=ss[Ms];void 0!==qs&&(yield{key:Ms,value:qs})}},XM=ss=>"number"===typeof ss&&!Number.isNaN(ss),dM=ss=>{Is(Number.isInteger(ss.num)),Is(Number.isInteger(ss.den)),Is(0!==ss.den);let Ms=Math.abs(ss.num),qs=Math.abs(ss.den);for(;0!==qs;){const ss=Ms%qs;Ms=qs,qs=ss}const Ps=Ms||1;return{num:ss.num/Ps,den:ss.den/Ps}};new Map,new Map;const oM=ss=>Array.isArray(ss)?ss:[ss];class BM{constructor(){this._listeners=new Map}on(ss,Ms,qs){this._listeners.has(ss)||this._listeners.set(ss,new Set);const Ps={jz:Ms,once:qs?.once??!1};return this._listeners.get(ss).add(Ps),()=>{this._listeners.get(ss)?.delete(Ps)}}_emit(){for(var ss=arguments.length,Ms=new Array(ss),qs=0;qs<ss;qs++)Ms[qs]=arguments[qs];const[Ps,as]=Ms,Ys=this._listeners.get(Ps);if(Ys)for(const gs of Ys){try{gs.jz(as)}catch(bs){console.error(bs)}gs.once&&Ys.delete(gs)}}}const OM=ss=>null!==ss&&"object"===typeof ss&&Object.getPrototypeOf(ss)===Object.prototype&&Object.values(ss).every((ss=>"string"===typeof ss));class JM{constructor(ss,Ms){if(this.data=ss,this.mimeType=Ms,!(ss instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof Ms)throw new TypeError("mimeType must be a string.")}}class iM{constructor(ss,Ms,qs,Ps){if(this.data=ss,this.mimeType=Ms,this.name=qs,this.description=Ps,!(ss instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==Ms&&"string"!==typeof Ms)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==qs&&"string"!==typeof qs)throw new TypeError("name, when provided, must be a string.");if(void 0!==Ps&&"string"!==typeof Ps)throw new TypeError("description, when provided, must be a string.")}}class DM{constructor(ss){this.bytes=ss,this.pos=0}seekToByte(ss){this.pos=8*ss}readBit(){const ss=Math.floor(this.pos/8),Ms=this.bytes[ss]??0,qs=7-(7&this.pos),Ps=(Ms&1<<qs)>>qs;return this.pos++,Ps}readBits(ss){if(1===ss)return this.readBit();let Ms=0;for(let qs=0;qs<ss;qs++)Ms<<=1,Ms|=this.readBit();return Ms}writeBits(ss,Ms){const qs=this.pos+ss;for(let Ps=this.pos;Ps<qs;Ps++){const ss=Math.floor(Ps/8);let as=this.bytes[ss];const Ys=7-(7&Ps);as&=~(1<<Ys),as|=(Ms&1<<qs-Ps-1)>>qs-Ps-1<<Ys,this.bytes[ss]=as}this.pos=qs}copyBits(ss,Ms){let qs=0;for(;qs<ss-7;qs+=8)this.writeBits(8,Ms.readBits(8));const Ps=ss-qs;Ps>0&&this.writeBits(Ps,Ms.readBits(Ps))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const ss=this.pos/8,Ms=this.bytes[ss]??0;return this.pos+=8,Ms}skipBits(ss){this.pos+=ss}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const ss=new DM(this.bytes);return ss.pos=this.pos,ss}}const tM=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],GM=[-1,1,2,3,4,5,6,8],ZM=ss=>{const Ms=5===ss.objectType||29===ss.objectType,qs=29===ss.objectType,Ps=Ms?ss.outputSampleRate/2:ss.outputSampleRate,as=qs?1:ss.outputNumberOfChannels,Ys=GM.indexOf(as);if(-1===Ys)throw new TypeError(`Unsupported number of channels: ${ss.outputNumberOfChannels}`);let bs=16;ss.objectType>=32&&(bs+=6),15===WM(Ps)&&(bs+=24),Ms&&(bs+=9,15===WM(ss.outputSampleRate)&&(bs+=24));const gs=Math.ceil(bs/8),vs=new Uint8Array(gs),Fs=new DM(vs);return UM(Fs,ss.objectType),QM(Fs,Ps),Fs.writeBits(4,Ys),Ms&&(QM(Fs,ss.outputSampleRate),UM(Fs,2)),Fs.writeBits(3,0),vs},UM=(ss,Ms)=>{Ms<32?ss.writeBits(5,Ms):(ss.writeBits(5,31),ss.writeBits(6,Ms-32))},QM=(ss,Ms)=>{const qs=WM(Ms);ss.writeBits(4,qs),15===qs&&ss.writeBits(24,Ms)},WM=ss=>{const Ms=tM.indexOf(ss);return-1===Ms?15:Ms};var EM;!function(ss){ss[ss.Silent=0]="Silent",ss[ss.Errors=1]="Errors",ss[ss.Warnings=2]="Warnings",ss[ss.Info=3]="Info"}(EM||(EM={}));class cM{constructor(){}static get level(){return cM._level}static set level(ss){if(ss!==EM.Silent&&ss!==EM.Errors&&ss!==EM.Warnings&&ss!==EM.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");cM._level=ss}static get _emitter(){return cM._emitterInstance??=new BM}static on(ss,Ms,qs){return cM._emitter.on(ss,Ms,qs)}static _error(){for(var ss=arguments.length,Ms=new Array(ss),qs=0;qs<ss;qs++)Ms[qs]=arguments[qs];cM._emitter._emit("error",Ms),cM._level>=EM.Errors&&console.error(...Ms)}static _warn(){for(var ss=arguments.length,Ms=new Array(ss),qs=0;qs<ss;qs++)Ms[qs]=arguments[qs];cM._emitter._emit("warn",Ms),cM._level>=EM.Warnings&&console.warn(...Ms)}static _info(){for(var ss=arguments.length,Ms=new Array(ss),qs=0;qs<ss;qs++)Ms[qs]=arguments[qs];cM._emitter._emit("info",Ms),cM._level>=EM.Info&&console.info(...Ms)}}cM._level=EM.Info,cM._emitterInstance=null;const SM=[48e3,44100,32e3],pM=[24e3,22050,16e3],HM="Mediabunny v1.61.3";var KM,nM;!function(ss){ss[ss.NON_IDR_SLICE=1]="NON_IDR_SLICE",ss[ss.SLICE_DPA=2]="SLICE_DPA",ss[ss.SLICE_DPB=3]="SLICE_DPB",ss[ss.SLICE_DPC=4]="SLICE_DPC",ss[ss.IDR=5]="IDR",ss[ss.SEI=6]="SEI",ss[ss.SPS=7]="SPS",ss[ss.PPS=8]="PPS",ss[ss.AUD=9]="AUD",ss[ss.SPS_EXT=13]="SPS_EXT"}(KM||(KM={})),function(ss){ss[ss.RASL_N=8]="RASL_N",ss[ss.RASL_R=9]="RASL_R",ss[ss.BLA_W_LP=16]="BLA_W_LP",ss[ss.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",ss[ss.VPS_NUT=32]="VPS_NUT",ss[ss.SPS_NUT=33]="SPS_NUT",ss[ss.PPS_NUT=34]="PPS_NUT",ss[ss.AUD_NUT=35]="AUD_NUT",ss[ss.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",ss[ss.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(nM||(nM={}));const IM=function*(ss){let Ms=0,qs=-1;for(;Ms<ss.length-2;){const Ps=ss.indexOf(0,Ms);if(-1===Ps||Ps>=ss.length-2)break;Ms=Ps;let as=0;Ms+3<ss.length&&0===ss[Ms+1]&&0===ss[Ms+2]&&1===ss[Ms+3]?as=4:0===ss[Ms+1]&&1===ss[Ms+2]&&(as=3),0!==as?(-1!==qs&&Ms>qs&&(yield{offset:qs,length:Ms-qs}),qs=Ms+as,Ms=qs):Ms++}-1!==qs&&qs<ss.length&&(yield{offset:qs,length:ss.length-qs})},kM=ss=>31&ss,xM=ss=>{const Ms=[],qs=ss.length;for(let Ps=0;Ps<qs;Ps++)Ps+2<qs&&0===ss[Ps]&&0===ss[Ps+1]&&3===ss[Ps+2]?(Ms.push(0,0),Ps+=2):Ms.push(ss[Ps]);return new Uint8Array(Ms)},LM=(new Uint8Array([0,0,0,1]),(ss,Ms)=>{const qs=ss.reduce(((ss,qs)=>ss+Ms+qs.byteLength),0),Ps=new Uint8Array(qs);let as=0;for(const Ys of ss){const ss=new DataView(Ps.buffer,Ps.byteOffset,Ps.byteLength);switch(Ms){case 1:ss.setUint8(as,Ys.byteLength);break;case 2:ss.setUint16(as,Ys.byteLength,!1);break;case 3:PM(ss,as,Ys.byteLength,!1);break;case 4:ss.setUint32(as,Ys.byteLength,!1)}as+=Ms,Ps.set(Ys,as),as+=Ys.byteLength}return Ps}),TM=ss=>{try{const Ms=[],qs=[],Ps=[];for(const gs of IM(ss)){const as=ss.subarray(gs.offset,gs.offset+gs.length),Ys=kM(as[0]);Ys===KM.SPS?Ms.push(as):Ys===KM.PPS?qs.push(as):Ys===KM.SPS_EXT&&Ps.push(as)}if(0===Ms.length)return null;if(0===qs.length)return null;const as=Ms[0],Ys=AM(as);Is(null!==Ys);const bs=100===Ys.profileIdc||110===Ys.profileIdc||122===Ys.profileIdc||144===Ys.profileIdc;return{configurationVersion:1,avcProfileIndication:Ys.profileIdc,profileCompatibility:Ys.constraintFlags,avcLevelIndication:Ys.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:Ms,pictureParameterSets:qs,chromaFormat:bs?Ys.chromaFormatIdc:null,bitDepthLumaMinus8:bs?Ys.bitDepthLumaMinus8:null,bitDepthChromaMinus8:bs?Ys.bitDepthChromaMinus8:null,sequenceParameterSetExt:bs?Ps:null}}catch(Ms){return cM._error("Error building AVC Decoder Configuration Record:",Ms),null}},lM={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},AM=ss=>{try{const Ms=xM(ss),qs=new DM(Ms);qs.skipBits(1),qs.skipBits(2);if(7!==qs.readBits(5))return null;const Ps=qs.readAlignedByte(),as=qs.readAlignedByte(),Ys=qs.readAlignedByte();Rs(qs);let bs=1,gs=0,vs=0,Fs=0;if(100===Ps||110===Ps||122===Ps||244===Ps||44===Ps||83===Ps||86===Ps||118===Ps||128===Ps){bs=Rs(qs),3===bs&&(Fs=qs.readBits(1)),gs=Rs(qs),vs=Rs(qs),qs.skipBits(1);if(qs.readBits(1))for(let ss=0;ss<(3!==bs?8:12);ss++){if(qs.readBits(1)){const Ms=ss<6?16:64;let Ps=8,as=8;for(let ss=0;ss<Ms;ss++){if(0!==as){as=(Ps+ys(qs)+256)%256}Ps=0===as?Ps:as}}}}Rs(qs);const zs=Rs(qs);if(0===zs)Rs(qs);else if(1===zs){qs.skipBits(1),ys(qs),ys(qs);const ss=Rs(qs);for(let Ms=0;Ms<ss;Ms++)ys(qs)}Rs(qs),qs.skipBits(1);const Xs=Rs(qs),ds=Rs(qs),os=16*(Xs+1),Bs=16*(ds+1);let Os=os,is=Bs;const Ds=qs.readBits(1);Ds||qs.skipBits(1),qs.skipBits(1);if(qs.readBits(1)){const ss=Rs(qs),Ms=Rs(qs),Ps=Rs(qs),as=Rs(qs);let Ys,gs;if(0===(0===Fs?bs:0))Ys=1,gs=2-Ds;else{Ys=3===bs?1:2,gs=(1===bs?2:1)*(2-Ds)}Os-=Ys*(ss+Ms),is-=gs*(Ps+as)}let ts=2,Gs=2,Zs=2,Us=0,Qs={num:1,den:1},Ws=null,Es=null,cs=null,Ss=null;const ps=qs.pos;if(qs.readBits(1)){if(qs.readBits(1)){const ss=qs.readBits(8);if(255===ss)Qs={num:qs.readBits(16),den:qs.readBits(16)};else{const Ms=lM[ss];Ms&&(Qs=Ms)}}qs.readBits(1)&&qs.skipBits(1);if(qs.readBits(1)){qs.skipBits(3),Us=qs.readBits(1);qs.readBits(1)&&(ts=qs.readBits(8),Gs=qs.readBits(8),Zs=qs.readBits(8))}qs.readBits(1)&&(Rs(qs),Rs(qs));qs.readBits(1)&&(qs.skipBits(32),qs.skipBits(32),qs.skipBits(1));const ss=qs.readBits(1);ss&&fM(qs);const Ms=qs.readBits(1);Ms&&fM(qs),(ss||Ms)&&qs.skipBits(1),qs.skipBits(1),cs=qs.pos,Ss=qs.readBits(1),Ss&&(qs.skipBits(1),Rs(qs),Rs(qs),Rs(qs),Rs(qs),Ws=Rs(qs),Es=Rs(qs))}if(null===Ws){Is(null===Es);if(44!==Ps&&86!==Ps&&100!==Ps&&110!==Ps&&122!==Ps&&244!==Ps||!(16&as)){const ss=Xs+1,Ms=(2-Ds)*(ds+1),qs=Dq.find((ss=>ss.level>=Ys))??As(Dq),Ps=Math.min(Math.floor(qs.maxDpbMbs/(ss*Ms)),16);Ws=Ps,Es=Ps}else Ws=0,Es=0}return Is(null!==Es),{emulationUnpreventedBytes:Ms,profileIdc:Ps,constraintFlags:as,levelIdc:Ys,frameMbsOnlyFlag:Ds,chromaFormatIdc:bs,bitDepthLumaMinus8:gs,bitDepthChromaMinus8:vs,codedWidth:os,codedHeight:Bs,displayWidth:Os,displayHeight:is,pixelAspectRatio:Qs,colourPrimaries:ts,matrixCoefficients:Zs,transferCharacteristics:Gs,fullRangeFlag:Us,numReorderFrames:Ws,maxDecFrameBuffering:Es,vuiParametersFlagBitOffset:ps,bitstreamRestrictionFlagBitOffset:cs,bitstreamRestrictionFlag:Ss}}catch(Ms){return cM._error("Error parsing AVC SPS:",Ms),null}},fM=ss=>{const Ms=Rs(ss);ss.skipBits(4),ss.skipBits(4);for(let qs=0;qs<=Ms;qs++)Rs(ss),Rs(ss),ss.skipBits(1);ss.skipBits(5),ss.skipBits(5),ss.skipBits(5),ss.skipBits(5)},RM=ss=>ss>>1&63,yM=ss=>{try{const Ms=[],qs=[],Ps=[],as=[];for(const vs of IM(ss)){const Ys=ss.subarray(vs.offset,vs.offset+vs.length),bs=RM(Ys[0]);bs===nM.VPS_NUT?Ms.push(Ys):bs===nM.SPS_NUT?qs.push(Ys):bs===nM.PPS_NUT?Ps.push(Ys):bs!==nM.PREFIX_SEI_NUT&&bs!==nM.SUFFIX_SEI_NUT||as.push(Ys)}if(0===qs.length||0===Ps.length)return null;const Ys=(ss=>{try{const Ms=new DM(xM(ss));Ms.skipBits(16),Ms.readBits(4);const qs=Ms.readBits(3),Ps=Ms.readBits(1),{general_profile_space:as,general_tier_flag:Ys,general_profile_idc:bs,general_profile_compatibility_flags:gs,general_constraint_indicator_flags:vs,general_level_idc:Fs}=CM(Ms,qs);Rs(Ms);const zs=Rs(Ms);let Xs=0;3===zs&&(Xs=Ms.readBits(1));const ds=Rs(Ms),os=Rs(Ms);let Bs=ds,Os=os;if(Ms.readBits(1)){const ss=Rs(Ms),qs=Rs(Ms),Ps=Rs(Ms),as=Rs(Ms);let Ys=1,bs=1;const gs=0===Xs?zs:0;1===gs?(Ys=2,bs=2):2===gs&&(Ys=2,bs=1),Bs-=(ss+qs)*Ys,Os-=(Ps+as)*bs}const is=Rs(Ms),Ds=Rs(Ms);Rs(Ms);const ts=Ms.readBits(1);let Gs=0;for(let ss=ts?0:qs;ss<=qs;ss++)Rs(Ms),Gs=Rs(Ms),Rs(Ms);Rs(Ms),Rs(Ms),Rs(Ms),Rs(Ms),Rs(Ms),Rs(Ms),Ms.readBits(1)&&Ms.readBits(1)&&eM(Ms),Ms.skipBits(1),Ms.skipBits(1),Ms.readBits(1)&&(Ms.skipBits(4),Ms.skipBits(4),Rs(Ms),Rs(Ms),Ms.skipBits(1));const Zs=Rs(Ms);if(hM(Ms,Zs),Ms.readBits(1)){const ss=Rs(Ms);for(let qs=0;qs<ss;qs++)Rs(Ms),Ms.skipBits(1)}Ms.skipBits(1),Ms.skipBits(1);let Us=2,Qs=2,Ws=2,Es=0,cs=0,Ss={num:1,den:1};if(Ms.readBits(1)){const ss=uM(Ms,qs);Ss=ss.pixelAspectRatio,Us=ss.colourPrimaries,Qs=ss.transferCharacteristics,Ws=ss.matrixCoefficients,Es=ss.fullRangeFlag,cs=ss.minSpatialSegmentationIdc}return{displayWidth:Bs,displayHeight:Os,pixelAspectRatio:Ss,colourPrimaries:Us,transferCharacteristics:Qs,matrixCoefficients:Ws,fullRangeFlag:Es,maxDecFrameBuffering:Gs+1,spsMaxSubLayersMinus1:qs,spsTemporalIdNestingFlag:Ps,generalProfileSpace:as,generalTierFlag:Ys,generalProfileIdc:bs,generalProfileCompatibilityFlags:gs,generalConstraintIndicatorFlags:vs,generalLevelIdc:Fs,chromaFormatIdc:zs,bitDepthLumaMinus8:is,bitDepthChromaMinus8:Ds,minSpatialSegmentationIdc:cs}}catch(Ms){return cM._error("Error parsing HEVC SPS:",Ms),null}})(qs[0]);if(!Ys)return null;let bs=0;if(Ps.length>0){const ss=Ps[0],Ms=new DM(xM(ss));Ms.skipBits(16),Rs(Ms),Rs(Ms),Ms.skipBits(1),Ms.skipBits(1),Ms.skipBits(3),Ms.skipBits(1),Ms.skipBits(1),Rs(Ms),Rs(Ms),ys(Ms),Ms.skipBits(1),Ms.skipBits(1),Ms.readBits(1)&&Rs(Ms),ys(Ms),ys(Ms),Ms.skipBits(1),Ms.skipBits(1),Ms.skipBits(1),Ms.skipBits(1);const qs=Ms.readBits(1),as=Ms.readBits(1);bs=qs||as?qs&&!as?2:!qs&&as?3:0:0}const gs=[...Ms.length?[{arrayCompleteness:1,nalUnitType:nM.VPS_NUT,nalUnits:Ms}]:[],...qs.length?[{arrayCompleteness:1,nalUnitType:nM.SPS_NUT,nalUnits:qs}]:[],...Ps.length?[{arrayCompleteness:1,nalUnitType:nM.PPS_NUT,nalUnits:Ps}]:[],...as.length?[{arrayCompleteness:1,nalUnitType:RM(as[0][0]),nalUnits:as}]:[]];return{configurationVersion:1,generalProfileSpace:Ys.generalProfileSpace,generalTierFlag:Ys.generalTierFlag,generalProfileIdc:Ys.generalProfileIdc,generalProfileCompatibilityFlags:Ys.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:Ys.generalConstraintIndicatorFlags,generalLevelIdc:Ys.generalLevelIdc,minSpatialSegmentationIdc:Ys.minSpatialSegmentationIdc,parallelismType:bs,chromaFormatIdc:Ys.chromaFormatIdc,bitDepthLumaMinus8:Ys.bitDepthLumaMinus8,bitDepthChromaMinus8:Ys.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:Ys.spsMaxSubLayersMinus1+1,temporalIdNested:Ys.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:gs}}catch(Ms){return cM._error("Error building HEVC Decoder Configuration Record:",Ms),null}},CM=(ss,Ms)=>{const qs=ss.readBits(2),Ps=ss.readBits(1),as=ss.readBits(5);let Ys=0;for(let zs=0;zs<32;zs++)Ys=Ys<<1|ss.readBits(1);const bs=new Uint8Array(6);for(let zs=0;zs<6;zs++)bs[zs]=ss.readBits(8);const gs=ss.readBits(8),vs=[],Fs=[];for(let zs=0;zs<Ms;zs++)vs.push(ss.readBits(1)),Fs.push(ss.readBits(1));if(Ms>0)for(let zs=Ms;zs<8;zs++)ss.skipBits(2);for(let zs=0;zs<Ms;zs++)vs[zs]&&ss.skipBits(88),Fs[zs]&&ss.skipBits(8);return{general_profile_space:qs,general_tier_flag:Ps,general_profile_idc:as,general_profile_compatibility_flags:Ys,general_constraint_indicator_flags:bs,general_level_idc:gs}},eM=ss=>{for(let Ms=0;Ms<4;Ms++)for(let qs=0;qs<(3===Ms?2:6);qs++){if(ss.readBits(1)){const qs=Math.min(64,1<<4+(Ms<<1));Ms>1&&ys(ss);for(let Ms=0;Ms<qs;Ms++)ys(ss)}else Rs(ss)}},hM=(ss,Ms)=>{const qs=[];for(let Ps=0;Ps<Ms;Ps++)qs[Ps]=NM(ss,Ps,Ms,qs)},NM=(ss,Ms,qs,Ps)=>{let as=0,Ys=0,bs=0;if(0!==Ms&&(Ys=ss.readBits(1)),Ys){if(Ms===qs){bs=Ms-(Rs(ss)+1)}else bs=Ms-1;ss.readBits(1),Rs(ss);const Ys=Ps[bs]??0;for(let Ms=0;Ms<=Ys;Ms++){ss.readBits(1)||ss.readBits(1)}as=Ps[bs]}else{const Ms=Rs(ss),qs=Rs(ss);for(let Ps=0;Ps<Ms;Ps++)Rs(ss),ss.readBits(1);for(let Ps=0;Ps<qs;Ps++)Rs(ss),ss.readBits(1);as=Ms+qs}return as},uM=(ss,Ms)=>{let qs=2,Ps=2,as=2,Ys=0,bs=0,gs={num:1,den:1};if(ss.readBits(1)){const Ms=ss.readBits(8);if(255===Ms)gs={num:ss.readBits(16),den:ss.readBits(16)};else{const ss=lM[Ms];ss&&(gs=ss)}}return ss.readBits(1)&&ss.readBits(1),ss.readBits(1)&&(ss.readBits(3),Ys=ss.readBits(1),ss.readBits(1)&&(qs=ss.readBits(8),Ps=ss.readBits(8),as=ss.readBits(8))),ss.readBits(1)&&(Rs(ss),Rs(ss)),ss.readBits(1),ss.readBits(1),ss.readBits(1),ss.readBits(1)&&(Rs(ss),Rs(ss),Rs(ss),Rs(ss)),ss.readBits(1)&&(ss.readBits(32),ss.readBits(32),ss.readBits(1)&&Rs(ss),ss.readBits(1)&&VM(ss,!0,Ms)),ss.readBits(1)&&(ss.readBits(1),ss.readBits(1),ss.readBits(1),bs=Rs(ss),Rs(ss),Rs(ss),Rs(ss),Rs(ss)),{pixelAspectRatio:gs,colourPrimaries:qs,transferCharacteristics:Ps,matrixCoefficients:as,fullRangeFlag:Ys,minSpatialSegmentationIdc:bs}},VM=(ss,Ms,qs)=>{let Ps=!1,as=!1,Ys=!1;Ms&&(Ps=1===ss.readBits(1),as=1===ss.readBits(1),(Ps||as)&&(Ys=1===ss.readBits(1),Ys&&(ss.readBits(8),ss.readBits(5),ss.readBits(1),ss.readBits(5)),ss.readBits(4),ss.readBits(4),Ys&&ss.readBits(4),ss.readBits(5),ss.readBits(5),ss.readBits(5)));for(let bs=0;bs<=qs;bs++){let Ms=!0;1===ss.readBits(1)||(Ms=1===ss.readBits(1));let qs=!1;Ms?Rs(ss):qs=1===ss.readBits(1);let bs=1;if(!qs){bs=Rs(ss)+1}Ps&&wM(ss,bs,Ys),as&&wM(ss,bs,Ys)}},wM=(ss,Ms,qs)=>{for(let Ps=0;Ps<Ms;Ps++)Rs(ss),Rs(ss),qs&&(Rs(ss),Rs(ss)),ss.readBits(1)};var rM;!function(ss){ss[ss.audAllowed=0]="audAllowed",ss[ss.beforeFirstVcl=1]="beforeFirstVcl",ss[ss.afterFirstVcl=2]="afterFirstVcl",ss[ss.eoBitstreamAllowed=3]="eoBitstreamAllowed",ss[ss.noMoreDataAllowed=4]="noMoreDataAllowed"}(rM||(rM={}));const jM=ss=>{const Ms=es(ss),qs=Ms.getUint8(9),Ps=Ms.getUint16(10,!0),as=Ms.getUint32(12,!0),Ys=Ms.getInt16(16,!0),bs=Ms.getUint8(18);let gs=null;return bs&&(gs=ss.subarray(19,21+qs)),{outputChannelCount:qs,preSkip:Ps,inputSampleRate:as,outputGain:Ys,channelMappingFamily:bs,channelMappingTable:gs}};var mM;!function(ss){ss[ss.STREAMINFO=0]="STREAMINFO",ss[ss.VORBIS_COMMENT=4]="VORBIS_COMMENT",ss[ss.PICTURE=6]="PICTURE"}(mM||(mM={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const sq=[1,2,3,6],Mq=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],qq=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],Pq=[16,16,20,20,0,24,24,0],aq=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Yq=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],bq=[32e3,44100,48e3,0],gq=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],vq=[512,1024,2048,4096],Fq=ss=>{const Ms=zq(ss),qs=es(ss);let Ps=Ms?4*Math.ceil(Ms.frameSize/4):0,as=null;for(;Ps+4<=ss.length&&1683496997===qs.getUint32(Ps);){const Ms=Xq(ss.subarray(Ps));if(!Ms)break;as??=Ms,Ps+=Ms.frameSize}if(Ms)return{frameSize:as?Ps:Ms.frameSize,sampleRate:Ms.sampleRate,numberOfChannels:Ms.numberOfChannels,sampleCount:Ms.sampleCount,channelLayout:Ms.channelLayout,pcmResolution:Ms.pcmResolution,bitRate:Ms.bitRate,core:Ms,hasExtensions:null!==as};if(!as?.asset)return null;const{asset:Ys}=as;return{frameSize:Ps,sampleRate:Ys.sampleRate,numberOfChannels:Ys.numberOfChannels,sampleCount:Ys.sampleCount,channelLayout:Ys.channelLayout,pcmResolution:Ys.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},zq=ss=>{if(ss.length<18)return null;if(127!==ss[0]||254!==ss[1]||128!==ss[2]||1!==ss[3])return null;const Ms=new DM(ss);if(Ms.skipBits(32),Ms.skipBits(1),31!==Ms.readBits(5))return null;const qs=Ms.readBits(1),Ps=Ms.readBits(7)+1;if(Ps%8!==0)return null;const as=Ms.readBits(14)+1;if(as<96)return null;const Ys=Ms.readBits(6);if(Ys>=aq.length)return null;const bs=Mq[Ms.readBits(4)];if(0===bs)return null;const gs=qq[Ms.readBits(5)];if(0!==Ms.readBits(1))return null;Ms.skipBits(4),Ms.skipBits(5);const vs=Ms.readBits(2);if(3===vs)return null;Ms.skipBits(1),qs&&Ms.skipBits(16),Ms.skipBits(7);const Fs=Pq[Ms.readBits(3)];if(0===Fs)return null;const zs=0!==vs;return{frameSize:as,sampleRate:bs,numberOfChannels:aq[Ys]+(zs?1:0),sampleCount:32*Ps,channelLayout:Yq[Ys]|(zs?8:0),amode:Ys,lfePresent:zs,bitRate:gs,pcmResolution:Fs}},Xq=ss=>{if(ss.length<10)return null;if(100!==ss[0]||88!==ss[1]||32!==ss[2]||37!==ss[3])return null;const Ms=new DM(ss);Ms.skipBits(32),Ms.skipBits(8);const qs=Ms.readBits(2),Ps=Ms.readBits(1),as=8+4*Ps,Ys=16+4*Ps;Ms.skipBits(as);const bs=Ms.readBits(Ys)+1,gs={frameSize:bs,asset:null};if(!Ms.readBits(1))return gs;const vs=bq[Ms.readBits(2)],Fs=512*(Ms.readBits(3)+1);Ms.readBits(1)&&Ms.skipBits(36);const zs=Ms.readBits(3)+1,Xs=Ms.readBits(3)+1,ds=[];for(let Ds=0;Ds<zs;Ds++)ds.push(Ms.readBits(qs+1));for(const Ds of ds)Ms.skipBits(8*YM(Ds));if(Ms.readBits(1)){Ms.skipBits(2);const ss=Ms.readBits(2)+1<<2,qs=Ms.readBits(2)+1;Ms.skipBits(qs*ss)}for(let Ds=0;Ds<Xs;Ds++)Ms.skipBits(Ys);Ms.skipBits(9),Ms.skipBits(3),Ms.readBits(1)&&Ms.skipBits(4),Ms.readBits(1)&&Ms.skipBits(24),Ms.readBits(1)&&Ms.skipBits(8*(Ms.readBits(10)+1));const os=Ms.readBits(5)+1,Bs=gq[Ms.readBits(4)],Os=Ms.readBits(8)+1;let is=0;if(Ms.readBits(1)&&(Os>2&&Ms.skipBits(1),Os>6&&Ms.skipBits(1),Ms.readBits(1))){const ss=Ms.readBits(2)+1<<2;is=Ms.readBits(ss)}return 0===vs||Ms.getBitsLeft()<0?gs:{frameSize:bs,asset:{sampleRate:Bs,numberOfChannels:Os,sampleCount:Math.round(Fs*Bs/vs),channelLayout:is,pcmResolution:os}}},dq=ss=>{const Ms=new Uint8Array(20),qs=es(Ms);qs.setUint32(0,ss.sampleRate),qs.setUint32(4,ss.bitRate),qs.setUint32(8,ss.bitRate),Ms[12]=ss.pcmResolution;const Ps=ss.core&&!ss.hasExtensions?1:0,as=new DM(Ms);return as.seekToByte(13),as.writeBits(2,Math.max(vq.indexOf(ss.sampleCount),0)),as.writeBits(5,Ps),as.writeBits(1,ss.core?.lfePresent?1:0),as.writeBits(6,ss.core?.amode??0),as.writeBits(14,ss.core?ss.core.frameSize-1:0),as.writeBits(1,0),as.writeBits(3,0),as.writeBits(16,ss.channelLayout),as.writeBits(1,0),as.writeBits(1,0),as.writeBits(1,0),as.writeBits(5,0),Ms},oq=["avc","hevc","vp9","av1","vp8","prores"],Bq=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],Oq=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],Jq=[...Oq,...Bq],iq=["webvtt"],Dq=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],tq=["ap4x","ap4h","apch","apcn","apcs","apco"],Gq=["dtsc","dtsh","dtsl","dtse"],Zq=ss=>{const Ms=ss.split("."),qs=Number(Ms[1]),Ps=Ms[2],as=(qs<<5)+Number(Ps.slice(0,-1)),Ys="H"===Ps.slice(-1)?1:0,bs=Number(Ms[3]);return[129,as,(Ys<<7)+((8===bs?0:1)<<6)+((12===bs?1:0)<<5)+((Ms[4]?Number(Ms[4]):0)<<4)+((Ms[5]?Number(Ms[5][0]):1)<<3)+((Ms[5]?Number(Ms[5][1]):1)<<2)+(Ms[5]?Number(Ms[5][2]):0),0]},Uq=/^pcm-([usf])(\\d+)(be)?$/,Qq=ss=>{if(Is(Bq.includes(ss)),"ulaw"===ss)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===ss)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const Ms=Uq.exec(ss);let qs;Is(Ms),qs="u"===Ms[1]?"unsigned":"s"===Ms[1]?"signed":"float";return{dataType:qs,sampleSize:Number(Ms[2])/8,littleEndian:"be"!==Ms[3],silentValue:"pcm-u8"===ss?128:0}},Wq=ss=>ss.startsWith("avc1")||ss.startsWith("avc3")?"avc":ss.startsWith("hev1")||ss.startsWith("hvc1")?"hevc":"vp8"===ss?"vp8":ss.startsWith("vp09")?"vp9":ss.startsWith("av01")?"av1":tq.includes(ss)?"prores":"mp3"===ss||"mp4a.69"===ss||"mp4a.6B"===ss||"mp4a.6b"===ss||"mp4a.40.34"===ss?"mp3":ss.startsWith("mp4a.40.")||"mp4a.67"===ss?"aac":"opus"===ss||"Opus"===ss?"opus":"vorbis"===ss?"vorbis":"flac"===ss?"flac":"ac-3"===ss||"ac3"===ss?"ac3":"ec-3"===ss||"eac3"===ss?"eac3":Gq.includes(ss)?"dts":"ulaw"===ss?"ulaw":"alaw"===ss?"alaw":Uq.test(ss)?ss:"webvtt"===ss?"webvtt":null,Eq=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...tq],cq=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,Sq=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,pq=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,Hq=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,Kq=(ss,Ms)=>{if(!ss)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof ss)throw new TypeError("Video chunk metadata must be an object.");if(!ss.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof ss.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof ss.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!Eq.some((Ms=>ss.decoderConfig.codec.startsWith(Ms))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ss.decoderConfig.codedWidth)||ss.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(ss.decoderConfig.codedHeight)||ss.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==ss.decoderConfig.displayAspectWidth&&(!Number.isInteger(ss.decoderConfig.displayAspectWidth)||ss.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==ss.decoderConfig.displayAspectHeight&&(!Number.isInteger(ss.decoderConfig.displayAspectHeight)||ss.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==ss.decoderConfig.displayAspectWidth!==(void 0!==ss.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==ss.decoderConfig.description&&!ms(ss.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==ss.decoderConfig.colorSpace){const{colorSpace:Ms}=ss.decoderConfig;if("object"!==typeof Ms)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const qs=Object.keys(us);if(null!=Ms.primaries&&!qs.includes(Ms.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${qs.join(", ")}.`);const Ps=Object.keys(Vs);if(null!=Ms.transfer&&!Ps.includes(Ms.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Ps.join(", ")}.`);const as=Object.keys(ws);if(null!=Ms.matrix&&!as.includes(Ms.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${as.join(", ")}.`);if(null!=Ms.fullRange&&"boolean"!==typeof Ms.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(ss.decoderConfig.codec.startsWith("avc1")||ss.decoderConfig.codec.startsWith("avc3")){if(!cq.test(ss.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(ss.decoderConfig.codec.startsWith("hev1")||ss.decoderConfig.codec.startsWith("hvc1")){if(!Sq.test(ss.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(ss.decoderConfig.codec.startsWith("vp8")){if("vp8"!==ss.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(ss.decoderConfig.codec.startsWith("vp09")){if(!pq.test(ss.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(ss.decoderConfig.codec.startsWith("av01")){if(!Hq.test(ss.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(tq.some((Ms=>ss.decoderConfig.codec.startsWith(Ms)))&&!tq.some((Ms=>ss.decoderConfig.codec===Ms)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${tq.join(", ")}.`);if(null!==Ms&&Wq(ss.decoderConfig.codec)!==Ms)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${ss.decoderConfig.codec}\' does not fit to the track codec \'${Ms}\'.`)},nq=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],Iq=(ss,Ms)=>{if(!ss)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof ss)throw new TypeError("Audio chunk metadata must be an object.");if(!ss.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof ss.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof ss.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!nq.some((Ms=>ss.decoderConfig.codec.startsWith(Ms))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ss.decoderConfig.sampleRate)||ss.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(ss.decoderConfig.numberOfChannels)||ss.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==ss.decoderConfig.description&&!ms(ss.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(ss.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==ss.decoderConfig.codec&&"mp4a.6B"!==ss.decoderConfig.codec&&"mp4a.6b"!==ss.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(ss.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(ss.decoderConfig.codec.startsWith("mp3")||ss.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==ss.decoderConfig.codec&&"mp4a.69"!==ss.decoderConfig.codec&&"mp4a.6B"!==ss.decoderConfig.codec&&"mp4a.6b"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(ss.decoderConfig.codec.startsWith("opus")){if("opus"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(ss.decoderConfig.description&&ss.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(ss.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!ss.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(ss.decoderConfig.codec.startsWith("flac")){if("flac"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const Ms=42;if(!ss.decoderConfig.description||ss.decoderConfig.description.byteLength<Ms)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(ss.decoderConfig.codec.startsWith("ac-3")||ss.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(ss.decoderConfig.codec.startsWith("ec-3")||ss.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(ss.decoderConfig.codec.startsWith("dts")){if(!Gq.includes(ss.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Gq.join(", ")}.`)}else if((ss.decoderConfig.codec.startsWith("pcm")||ss.decoderConfig.codec.startsWith("ulaw")||ss.decoderConfig.codec.startsWith("alaw"))&&!Bq.includes(ss.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Bq.join(", ")}).`);if(null!==Ms&&Wq(ss.decoderConfig.codec)!==Ms)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${ss.decoderConfig.codec}\' does not fit to the track codec \'${Ms}\'.`)},kq=ss=>{if(!ss)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof ss)throw new TypeError("Subtitle metadata must be an object.");if(!ss.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof ss.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof ss.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var xq;!function(ss){ss[ss.FrameCount=1]="FrameCount",ss[ss.FileSize=2]="FileSize",ss[ss.Toc=4]="Toc"}(xq||(xq={}));class Lq{constructor(ss,Ms,qs,Ps,as){this.bytes=ss,this.view=Ms,this.offset=qs,this.start=Ps,this.end=as,this.bufferPos=Ps-qs}static tempFromBytes(ss){return new Lq(ss,es(ss),0,0,ss.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(ss){this.bufferPos=ss-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(ss){this.bufferPos+=ss}slice(ss){let Ms=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-ss;if(ss<this.start||ss+Ms>this.end)throw new RangeError("Slicing outside of original slice.");return new Lq(this.bytes,this.view,this.offset,ss,ss+Ms)}}const Tq=(ss,Ms)=>{if(ss.filePos<ss.start||ss.filePos+Ms>ss.end)throw new RangeError(`Tried reading [${ss.filePos}, ${ss.filePos+Ms}), but slice is [${ss.start}, ${ss.end}). This is likely an internal error, please report it alongside the file that caused it.`)},lq=(ss,Ms)=>{Tq(ss,Ms);const qs=ss.bytes.subarray(ss.bufferPos,ss.bufferPos+Ms);return ss.bufferPos+=Ms,qs};var Aq,fq;!function(ss){ss[ss.Unsynchronisation=128]="Unsynchronisation",ss[ss.ExtendedHeader=64]="ExtendedHeader",ss[ss.ExperimentalIndicator=32]="ExperimentalIndicator",ss[ss.Footer=16]="Footer"}(Aq||(Aq={})),function(ss){ss[ss.ISO_8859_1=0]="ISO_8859_1",ss[ss.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",ss[ss.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",ss[ss.UTF_8=3]="UTF_8"}(fq||(fq={}));class Rq{constructor(ss){this.mutex=new sM,this.trackTimestampInfo=new WeakMap,this.output=ss}onTrackClose(ss){}validateTimestamp(ss,Ms,qs){let Ps=this.trackTimestampInfo.get(ss);if(Ps){if(qs&&(Ps.maxTimestampBeforeLastKeyPacket=Ps.maxTimestamp),null!==Ps.maxTimestampBeforeLastKeyPacket&&Ms<Ps.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Ms}s, but largest timestamp is ${Ps.maxTimestampBeforeLastKeyPacket}s.`);Ps.maxTimestamp=Math.max(Ps.maxTimestamp,Ms)}else{if(!qs)throw new Error("First packet must be a key packet.");Ps={maxTimestamp:Ms,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(ss,Ps)}}}const yq=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const Cq=ss=>{const Ms=Math.floor(ss/36e5),qs=Math.floor(ss%36e5/6e4),Ps=Math.floor(ss%6e4/1e3),as=ss%1e3;return Ms.toString().padStart(2,"0")+":"+qs.toString().padStart(2,"0")+":"+Ps.toString().padStart(2,"0")+"."+as.toString().padStart(3,"0")};class eq{constructor(ss){this.writer=ss,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(ss){this.helperView.setUint32(0,ss,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(ss){this.helperView.setUint32(0,Math.floor(ss/2**32),!1),this.helperView.setUint32(4,ss,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(ss){for(let Ms=0;Ms<ss.length;Ms++)this.helperView.setUint8(Ms%8,ss.charCodeAt(Ms)),Ms%8===7&&this.writer.write(this.helper);ss.length%8!==0&&this.writer.write(this.helper.subarray(0,ss.length%8))}writeBox(ss){if(this.offsets.set(ss,this.writer.getPos()),ss.contents&&!ss.children)this.writeBoxHeader(ss,ss.size??ss.contents.byteLength+8),this.writer.write(ss.contents);else{const Ms=this.writer.getPos();if(this.writeBoxHeader(ss,0),ss.contents&&this.writer.write(ss.contents),ss.children)for(const as of ss.children)as&&this.writeBox(as);const qs=this.writer.getPos(),Ps=ss.size??qs-Ms;this.writer.seek(Ms),this.writeBoxHeader(ss,Ps),this.writer.seek(qs)}}writeBoxHeader(ss,Ms){this.writeU32(ss.largeSize?1:Ms),this.writeAscii(ss.type),ss.largeSize&&this.writeU64(Ms)}measureBoxHeader(ss){return 8+(ss.largeSize?8:0)}patchBox(ss){const Ms=this.offsets.get(ss);Is(void 0!==Ms);const qs=this.writer.getPos();this.writer.seek(Ms),this.writeBox(ss),this.writer.seek(qs)}measureBox(ss){if(ss.contents&&!ss.children){return this.measureBoxHeader(ss)+ss.contents.byteLength}{let Ms=this.measureBoxHeader(ss);if(ss.contents&&(Ms+=ss.contents.byteLength),ss.children)for(const qs of ss.children)qs&&(Ms+=this.measureBox(qs));return Ms}}}const hq=new Uint8Array(8),Nq=new DataView(hq.buffer),uq=ss=>[(ss%256+256)%256],Vq=ss=>(Nq.setUint16(0,ss,!1),[hq[0],hq[1]]),wq=ss=>(Nq.setInt16(0,ss,!1),[hq[0],hq[1]]),rq=ss=>(Nq.setUint32(0,ss,!1),[hq[1],hq[2],hq[3]]),jq=ss=>(Nq.setUint32(0,ss,!1),[hq[0],hq[1],hq[2],hq[3]]),mq=ss=>(Nq.setInt32(0,ss,!1),[hq[0],hq[1],hq[2],hq[3]]),sP=ss=>(Nq.setUint32(0,Math.floor(ss/2**32),!1),Nq.setUint32(4,ss,!1),[hq[0],hq[1],hq[2],hq[3],hq[4],hq[5],hq[6],hq[7]]),MP=ss=>(Nq.setInt32(0,Math.floor(ss/2**32),!1),Nq.setUint32(4,ss,!1),[hq[0],hq[1],hq[2],hq[3],hq[4],hq[5],hq[6],hq[7]]),qP=ss=>(Nq.setInt16(0,256*ss,!1),[hq[0],hq[1]]),PP=ss=>(Nq.setInt32(0,65536*ss,!1),[hq[0],hq[1],hq[2],hq[3]]),aP=ss=>(Nq.setInt32(0,2**30*ss,!1),[hq[0],hq[1],hq[2],hq[3]]),YP=(ss,Ms)=>{const qs=[];let Ps=ss;do{let ss=127&Ps;Ps>>=7,qs.length>0&&(ss|=128),qs.push(ss),void 0!==Ms&&Ms--}while(Ps>0||Ms);return qs.reverse()},bP=function(ss){let Ms=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const qs=Array(ss.length).fill(null).map(((Ms,qs)=>ss.charCodeAt(qs)));return Ms&&qs.push(0),qs},gP=ss=>[PP(ss[0]),PP(ss[1]),aP(ss[2]),PP(ss[3]),PP(ss[4]),aP(ss[5]),PP(ss[6]),PP(ss[7]),aP(ss[8])],vP=(ss,Ms,qs)=>({type:ss,contents:Ms&&new Uint8Array(Ms.flat(10)),children:qs}),FP=(ss,Ms,qs,Ps,as)=>vP(ss,[uq(Ms),rq(qs),Ps??[]],as),zP=()=>vP("styp",[bP("iso5"),jq(0),bP("iso5"),bP("iso6"),bP("mp41"),bP("cmfc"),bP("dash")]),XP=(ss,Ms)=>{const qs=Math.max(0,ss.minWrittenTimestamp);let Ps=Math.max(0,ss.maxWrittenEndTimestamp-qs);return Number.isFinite(Ps)||(Ps=0),FP("sidx",1,0,[jq(1),jq(Ra),sP(Ca(qs,Ra)),sP(0),Vq(0),Vq(1),jq(2147483647&Ms),jq(Ca(Ps,Ra)),jq(0)])},dP=ss=>({type:"mdat",largeSize:ss}),oP=ss=>vP("moov",void 0,[BP(ss.creationTime,ss.trackDatas),...ss.trackDatas.map((Ms=>OP(Ms,ss.creationTime))),ss.isFragmented?qa(ss.trackDatas):null,Ja(ss)]),BP=(ss,Ms)=>{const qs=Math.max(0,...Ms.map((ss=>Math.max(0,Ca(ea(ss),Ra)+Ca(ss.startTimestampOffset??0,Ra))))),Ps=Math.max(0,...Ms.map((ss=>ss.track.id)))+1,as=!fs(ss)||!fs(qs),Ys=as?sP:jq;return FP("mvhd",+as,0,[Ys(ss),Ys(ss),jq(Ra),Ys(qs),PP(1),qP(1),Array(10).fill(0),gP(xs),Array(24).fill(0),jq(Ps)])},OP=(ss,Ms)=>{const qs=ya(ss),Ps=null!==ss.startTimestampOffset&&0!==ss.startTimestampOffset;return vP("trak",void 0,[JP(ss,Ms),Ps?iP(ss):null,DP(ss,Ms),void 0!==qs.name?vP("udta",void 0,[vP("name",[...Ns.encode(qs.name)])]):null])},JP=(ss,Ms)=>{const qs=Math.max(0,Ca(ea(ss),Ra)+Ca(ss.startTimestampOffset??0,Ra)),Ps=!fs(Ms)||!fs(qs),as=Ps?sP:jq;let Ys;if("video"===ss.type&&ss.track.metadata.transformationMatrix)Ys=ss.track.metadata.transformationMatrix;else if("video"===ss.type){const{rotation:Ms,flip:qs}=ss.track.metadata;Ys=((ss,Ms,qs)=>{const[Ps,as,,Ys,bs]=ss,gs=Math.abs(Ps)*Ms+Math.abs(Ys)*qs,vs=Math.abs(as)*Ms+Math.abs(bs)*qs;return ls(ls(Ts(-Ms/2,-qs/2),ss),Ts(gs/2,vs/2))})(ls(Ls(Ms??0),[qs?-1:1,0,0,0,1,0,0,0,1]),ss.info.width,ss.info.height)}else Ys=xs;let bs=2;!1!==ss.track.metadata.disposition?.default&&(bs|=1);const gs="video"===ss.type?0:"audio"===ss.type?1:"subtitle"===ss.type?2:qM(ss);return FP("tkhd",+Ps,bs,[as(Ms),as(Ms),jq(ss.track.id),jq(0),as(qs),Array(8).fill(0),Vq(0),Vq(gs),qP("audio"===ss.type?1:0),Vq(0),gP(Ys),PP("video"===ss.type?ss.info.width:0),PP("video"===ss.type?ss.info.height:0)])},iP=ss=>{const Ms=ss.startTimestampOffset;if(Is(null!==Ms),Ms>0){const qs=Ca(Ms,Ra),Ps=Ca(ea(ss),Ra),as=!fs(qs)||!fs(Ps),Ys=as?sP:jq,bs=as?MP:mq;return vP("edts",void 0,[FP("elst",as?1:0,0,[jq(2),Ys(qs),bs(-1),PP(1),Ys(Ps),bs(0),PP(1)])])}{const Ps=Ca(-Ms,ss.timescale),as=Math.max(0,Ca(ea(ss),Ra)+Ca(Ms,Ra)),Ys=!((qs=Ps)>=-(2**31)&&qs<2**31)||!fs(as),bs=Ys?sP:jq,gs=Ys?MP:mq;return vP("edts",void 0,[FP("elst",Ys?1:0,0,[jq(1),bs(as),gs(Ps),PP(1)])])}var qs},DP=(ss,Ms)=>vP("mdia",void 0,[tP(ss,Ms),UP(!0,GP[ss.type],ZP[ss.type]),QP(ss)]),tP=(ss,Ms)=>{const qs=Ca(ea(ss),ss.timescale),Ps=!fs(Ms)||!fs(qs),as=Ps?sP:jq;return FP("mdhd",+Ps,0,[as(Ms),as(Ms),jq(ss.timescale),as(qs),Vq(Ka(ss.track.metadata.languageCode??aM)),Vq(0)])},GP={video:"vide",audio:"soun",subtitle:"text"},ZP={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},UP=function(ss,Ms,qs){let Ps=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return FP("hdlr",0,0,[ss?bP("mhlr"):jq(0),bP(Ms),bP(Ps),jq(0),jq(0),bP(qs,!0)])},QP=ss=>vP("minf",void 0,[WP[ss.type](),EP(),pP(ss)]),WP={video:()=>FP("vmhd",0,1,[Vq(0),Vq(0),Vq(0),Vq(0)]),audio:()=>FP("smhd",0,0,[Vq(0),Vq(0)]),subtitle:()=>FP("nmhd",0,0)},EP=()=>vP("dinf",void 0,[cP()]),cP=()=>FP("dref",0,0,[jq(1)],[SP()]),SP=()=>FP("url ",0,1),pP=ss=>{const Ms=ss.compositionTimeOffsetTable.length>1||ss.compositionTimeOffsetTable.some((ss=>0!==ss.sampleCompositionTimeOffset));return vP("stbl",void 0,[HP(ss),VP(ss),Ms?sa(ss):null,Ms?Ma(ss):null,rP(ss),jP(ss),mP(ss),wP(ss)])},HP=ss=>{let Ms;if("video"===ss.type)Ms=KP(Wa(ss.track.source._codec,ss.info.decoderConfig.codec),ss);else if("audio"===ss.type){const qs=ca(ss.track.source._codec,ss.info.decoderConfig.codec,ss.muxer.isQuickTime);Is(qs),Ms=LP(qs,ss)}else"subtitle"===ss.type&&(Ms=uP(pa[ss.track.source._codec],ss));return Is(Ms),FP("stsd",0,0,[jq(1)],[Ms])},KP=(ss,Ms)=>vP(ss,[Array(6).fill(0),Vq(1),Vq(0),Vq(0),Array(12).fill(0),Vq(Ms.info.width),Vq(Ms.info.height),jq(4718592),jq(4718592),jq(0),Vq(1),uq(18),bP(HM),Array(13).fill(0),Vq(Ms.info.hasAlphaChannel?32:24),wq(65535)],[Ea[Ms.track.source._codec]?.(Ms)??null,IP(Ms),rs(Ms.info.decoderConfig.colorSpace)?null:kP(Ms),nP(Ms)]),nP=ss=>0===ss.avgBitrate&&0===ss.maxBitrate?null:vP("btrt",[jq(0),jq(ss.maxBitrate),jq(ss.avgBitrate)]),IP=ss=>ss.info.pixelAspectRatio.num===ss.info.pixelAspectRatio.den?null:vP("pasp",[jq(ss.info.pixelAspectRatio.num),jq(ss.info.pixelAspectRatio.den)]),kP=ss=>{const Ms=ss.info.decoderConfig.colorSpace;return vP("colr",[bP(ss.muxer.isQuickTime?"nclc":"nclx"),Vq(null!=Ms?.primaries?us[Ms.primaries]:2),Vq(null!=Ms?.transfer?Vs[Ms.transfer]:2),Vq(null!=Ms?.matrix?ws[Ms.matrix]:2),ss.muxer.isQuickTime?[]:uq((Ms?.fullRange?1:0)<<7)])},xP=ss=>{if(!ss.info.decoderConfig)return null;const Ms=ss.info.decoderConfig,qs=Ms.codec.split("."),Ps=Number(qs[1]),as=Number(qs[2]),Ys=(Number(qs[3])<<4)+((qs[4]?Number(qs[4]):1)<<1)+(qs[8]?Number(qs[8]):Number(Ms.colorSpace?.fullRange??0)),bs=qs[5]?Number(qs[5]):Ms.colorSpace?.primaries?us[Ms.colorSpace.primaries]:1,gs=qs[6]?Number(qs[6]):Ms.colorSpace?.transfer?Vs[Ms.colorSpace.transfer]:1,vs=qs[7]?Number(qs[7]):Ms.colorSpace?.matrix?ws[Ms.colorSpace.matrix]:1;return FP("vpcC",1,0,[uq(Ps),uq(as),uq(Ys),uq(bs),uq(gs),uq(vs),Vq(0)])},LP=(ss,Ms)=>{let qs,Ps=0,as=16;const Ys=Bq.includes(Ms.track.source._codec);if(Ys){const ss=Ms.track.source._codec,{sampleSize:qs}=Qq(ss);as=8*qs,as>16&&(Ps=1)}if(Ms.muxer.isQuickTime&&(Ps=1),0===Ps)qs=[Array(6).fill(0),Vq(1),Vq(Ps),Vq(0),jq(0),Vq(Ms.info.numberOfChannels),Vq(as),Vq(0),Vq(0),Vq(Ms.info.sampleRate<65536?Ms.info.sampleRate:0),Vq(0)];else{const ss=Ys?0:-2;qs=[Array(6).fill(0),Vq(1),Vq(Ps),Vq(0),jq(0),Vq(Ms.info.numberOfChannels),Vq(Math.min(as,16)),wq(ss),Vq(0),Vq(Ms.info.sampleRate<65536?Ms.info.sampleRate:0),Vq(0),Ys?[jq(1),jq(as/8),jq(Ms.info.numberOfChannels*as/8)]:[jq(0),jq(0),jq(0)],jq(2)]}return vP(ss,qs,[Sa(Ms.track.source._codec,Ms.muxer.isQuickTime)?.(Ms)??null,nP(Ms)])},TP=ss=>{let Ms;switch(ss.track.source._codec){case"aac":Ms=64;break;case"mp3":Ms=107;break;case"vorbis":Ms=221;break;default:throw new Error(`Unhandled audio codec: ${ss.track.source._codec}`)}let qs=[...uq(Ms),...uq(21),...rq(0),...jq(ss.maxBitrate),...jq(ss.avgBitrate)];if(ss.info.decoderConfig.description){const Ms=Cs(ss.info.decoderConfig.description);qs=[...qs,...uq(5),...YP(Ms.byteLength),...Ms]}return qs=[...Vq(1),...uq(0),...uq(4),...YP(qs.length),...qs,...uq(6),...uq(1),...uq(2)],qs=[...uq(3),...YP(qs.length),...qs],FP("esds",0,0,qs)},lP=ss=>vP("wave",void 0,[AP(ss),fP(ss),vP("\\0\\0\\0\\0")]),AP=ss=>vP("frma",[bP(ca(ss.track.source._codec,ss.info.decoderConfig.codec,ss.muxer.isQuickTime))]),fP=ss=>{const{littleEndian:Ms}=Qq(ss.track.source._codec);return vP("enda",[Vq(+Ms)])},RP=ss=>{let Ms=ss.info.numberOfChannels,qs=3840,Ps=ss.info.sampleRate,as=0,Ys=0,bs=new Uint8Array(0);const gs=ss.info.decoderConfig?.description;if(gs){Is(gs.byteLength>=18);const ss=Cs(gs),vs=jM(ss);Ms=vs.outputChannelCount,qs=vs.preSkip,Ps=vs.inputSampleRate,as=vs.outputGain,Ys=vs.channelMappingFamily,vs.channelMappingTable&&(bs=vs.channelMappingTable)}return vP("dOps",[uq(0),uq(Ms),Vq(qs),jq(Ps),wq(as),uq(Ys),...bs])},yP=ss=>{const Ms=ss.info.decoderConfig?.description;Is(Ms);const qs=Cs(Ms);return FP("dfLa",0,0,[...qs.subarray(4)])},CP=ss=>{const{littleEndian:Ms,sampleSize:qs}=Qq(ss.track.source._codec);return FP("pcmC",0,0,[uq(+Ms),uq(8*qs)])},eP=ss=>{Is(ss.info.primingPacket);const Ms=(ss=>{if(ss.length<7)return null;if(11!==ss[0]||119!==ss[1])return null;const Ms=new DM(ss);Ms.skipBits(16),Ms.skipBits(16);const qs=Ms.readBits(2);if(3===qs)return null;const Ps=Ms.readBits(6),as=Ms.readBits(5);if(as>8)return null;const Ys=Ms.readBits(3),bs=Ms.readBits(3);return 0!==(1&bs)&&1!==bs&&Ms.skipBits(2),0!==(4&bs)&&Ms.skipBits(2),2===bs&&Ms.skipBits(2),{fscod:qs,bsid:as,bsmod:Ys,acmod:bs,lfeon:Ms.readBits(1),bitRateCode:Math.floor(Ps/2)}})(ss.info.primingPacket.data);if(!Ms)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const qs=new Uint8Array(3),Ps=new DM(qs);return Ps.writeBits(2,Ms.fscod),Ps.writeBits(5,Ms.bsid),Ps.writeBits(3,Ms.bsmod),Ps.writeBits(3,Ms.acmod),Ps.writeBits(1,Ms.lfeon),Ps.writeBits(5,Ms.bitRateCode),Ps.writeBits(5,0),vP("dac3",[...qs])},hP=ss=>{Is(ss.info.primingPacket);const Ms=(ss=>{if(ss.length<6)return null;if(11!==ss[0]||119!==ss[1])return null;const Ms=new DM(ss);Ms.skipBits(16);const qs=Ms.readBits(2);if(Ms.skipBits(3),0!==qs&&2!==qs)return null;const Ps=Ms.readBits(11),as=Ms.readBits(2);let Ys,bs=0;3===as?(bs=Ms.readBits(2),Ys=3):Ys=Ms.readBits(2);const gs=Ms.readBits(3),vs=Ms.readBits(1),Fs=Ms.readBits(5);if(Fs<11||Fs>16)return null;const zs=sq[Ys];let Xs;return Xs=as<3?SM[as]/1e3:pM[bs]/1e3,{dataRate:Math.round((Ps+1)*Xs/(16*zs)),substreams:[{fscod:as,fscod2:bs,bsid:Fs,bsmod:0,acmod:gs,lfeon:vs,numDepSub:0,chanLoc:0}]}})(ss.info.primingPacket.data);if(!Ms)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let qs=16;for(const bs of Ms.substreams)qs+=23,bs.numDepSub>0?qs+=9:qs+=1;const Ps=Math.ceil(qs/8),as=new Uint8Array(Ps),Ys=new DM(as);Ys.writeBits(13,Ms.dataRate),Ys.writeBits(3,Ms.substreams.length-1);for(const bs of Ms.substreams)Ys.writeBits(2,bs.fscod),Ys.writeBits(5,bs.bsid),Ys.writeBits(1,0),Ys.writeBits(1,0),Ys.writeBits(3,bs.bsmod),Ys.writeBits(3,bs.acmod),Ys.writeBits(1,bs.lfeon),Ys.writeBits(3,0),Ys.writeBits(4,bs.numDepSub),bs.numDepSub>0?Ys.writeBits(9,bs.chanLoc):Ys.writeBits(1,0);return vP("dec3",[...as])},NP=ss=>{Is(ss.info.primingPacket);const Ms=Fq(ss.info.primingPacket.data);if(!Ms)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return vP("ddts",[...dq(Ms)])},uP=(ss,Ms)=>vP(ss,[Array(6).fill(0),Vq(1)],[Ha[Ms.track.source._codec](Ms),nP(Ms)]),VP=ss=>FP("stts",0,0,[jq(ss.timeToSampleTable.length),ss.timeToSampleTable.map((ss=>[jq(ss.sampleCount),jq(ss.sampleDelta)]))]),wP=ss=>{if(ss.samples.every((ss=>"key"===ss.type)))return null;const Ms=[...ss.samples.entries()].filter((ss=>{let[,Ms]=ss;return"key"===Ms.type}));return FP("stss",0,0,[jq(Ms.length),Ms.map((ss=>{let[Ms]=ss;return jq(Ms+1)}))])},rP=ss=>FP("stsc",0,0,[jq(ss.compactlyCodedChunkTable.length),ss.compactlyCodedChunkTable.map((ss=>[jq(ss.firstChunk),jq(ss.samplesPerChunk),jq(1)]))]),jP=ss=>{if("audio"===ss.type&&ss.info.requiresPcmTransformation){const{sampleSize:Ms}=Qq(ss.track.source._codec);return FP("stsz",0,0,[jq(Ms*ss.info.numberOfChannels),jq(ss.samples.reduce(((Ms,qs)=>Ms+Ca(qs.duration,ss.timescale)),0))])}return FP("stsz",0,0,[jq(0),jq(ss.samples.length),ss.samples.map((ss=>jq(ss.size)))])},mP=ss=>ss.finalizedChunks.length>0&&As(ss.finalizedChunks).offset>=2**32?FP("co64",0,0,[jq(ss.finalizedChunks.length),ss.finalizedChunks.map((ss=>sP(ss.offset)))]):FP("stco",0,0,[jq(ss.finalizedChunks.length),ss.finalizedChunks.map((ss=>jq(ss.offset)))]),sa=ss=>FP("ctts",1,0,[jq(ss.compositionTimeOffsetTable.length),ss.compositionTimeOffsetTable.map((ss=>[jq(ss.sampleCount),mq(ss.sampleCompositionTimeOffset)]))]),Ma=ss=>{let Ms=1/0,qs=-1/0,Ps=1/0,as=-1/0;Is(ss.compositionTimeOffsetTable.length>0),Is(ss.samples.length>0);for(let bs=0;bs<ss.compositionTimeOffsetTable.length;bs++){const Ps=ss.compositionTimeOffsetTable[bs];Ms=Math.min(Ms,Ps.sampleCompositionTimeOffset),qs=Math.max(qs,Ps.sampleCompositionTimeOffset)}for(let bs=0;bs<ss.samples.length;bs++){const Ms=ss.samples[bs];Ps=Math.min(Ps,Ca(Ms.timestamp,ss.timescale)),as=Math.max(as,Ca(Ms.timestamp+Ms.duration,ss.timescale))}const Ys=Math.max(-Ms,0);return as>=2**31?null:FP("cslg",0,0,[mq(Ys),mq(Ms),mq(qs),mq(Ps),mq(as)])},qa=ss=>vP("mvex",void 0,ss.map(Pa)),Pa=ss=>FP("trex",0,0,[jq(ss.track.id),jq(1),jq(0),jq(0),jq(0)]),aa=(ss,Ms)=>vP("moof",void 0,[Ya(ss),...Ms.map(ga)]),Ya=ss=>FP("mfhd",0,0,[jq(ss)]),ba=ss=>{let Ms=0,qs=0;const Ps="delta"===ss.type;return qs|=+Ps,Ms|=Ps?1:2,Ms<<24|qs<<16},ga=ss=>vP("traf",void 0,[va(ss),Fa(ss),za(ss)]),va=ss=>{Is(ss.currentChunk);let Ms=0;Ms|=8,Ms|=16,Ms|=32,Ms|=131072;const qs=ss.currentChunk.samples[1]??ss.currentChunk.samples[0],Ps={duration:qs.timescaleUnitsToNextSample,size:qs.size,flags:ba(qs)};return FP("tfhd",0,131128,[jq(ss.track.id),jq(Ps.duration),jq(Ps.size),jq(Ps.flags)])},Fa=ss=>(Is(ss.currentChunk),FP("tfdt",1,0,[sP(Ca(ss.currentChunk.startTimestamp,ss.timescale))])),za=ss=>{Is(ss.currentChunk);const Ms=ss.currentChunk.samples.map((ss=>ss.timescaleUnitsToNextSample)),qs=ss.currentChunk.samples.map((ss=>ss.size)),Ps=ss.currentChunk.samples.map(ba),as=ss.currentChunk.samples.map((Ms=>Ca(Ms.timestamp-Ms.decodeTimestamp,ss.timescale))),Ys=new Set(Ms),bs=new Set(qs),gs=new Set(Ps),vs=new Set(as),Fs=2===gs.size&&Ps[0]!==Ps[1],zs=Ys.size>1,Xs=bs.size>1,ds=!Fs&&gs.size>1,os=vs.size>1||[...vs].some((ss=>0!==ss));let Bs=0;return Bs|=1,Bs|=4*+Fs,Bs|=256*+zs,Bs|=512*+Xs,Bs|=1024*+ds,Bs|=2048*+os,FP("trun",1,Bs,[jq(ss.currentChunk.samples.length),jq(ss.currentChunk.offset-ss.currentChunk.moofOffset||0),Fs?jq(Ps[0]):[],ss.currentChunk.samples.map(((ss,Ys)=>[zs?jq(Ms[Ys]):[],Xs?jq(qs[Ys]):[],ds?jq(Ps[Ys]):[],os?mq(as[Ys]):[]]))])},Xa=ss=>FP("tfra",1,0,[jq(ss.track.id),jq(63),jq(ss.finalizedChunks.length),ss.finalizedChunks.map((Ms=>[sP(Ca(Ms.samples[0].timestamp,ss.timescale)),sP(Ms.moofOffset),jq(Ms.trafIndex+1),jq(1),jq(1)]))]),da=()=>FP("mfro",0,0,[jq(0)]),oa=()=>vP("vtte"),Ba=(ss,Ms,qs,Ps,as)=>vP("vttc",void 0,[null!==as?vP("vsid",[mq(as)]):null,null!==qs?vP("iden",[...Ns.encode(qs)]):null,null!==Ms?vP("ctim",[...Ns.encode(Cq(Ms))]):null,null!==Ps?vP("sttg",[...Ns.encode(Ps)]):null,vP("payl",[...Ns.encode(ss)])]),Oa=ss=>vP("vtta",[...Ns.encode(ss)]),Ja=ss=>{const Ms=[],qs=ss.format._options.metadataFormat??"auto",Ps=ss.output._metadataTags;if("mdir"===qs||"auto"===qs&&!ss.isQuickTime){const ss=Za(Ps);ss&&Ms.push(ss)}else if("mdta"===qs){const ss=Ua(Ps);ss&&Ms.push(ss)}else("udta"===qs||"auto"===qs&&ss.isQuickTime)&&ia(Ms,ss.output._metadataTags);return 0===Ms.length?null:vP("udta",void 0,Ms)},ia=(ss,Ms)=>{for(const{key:qs,value:Ps}of zM(Ms))switch(qs){case"title":ss.push(Da("\\xa9nam",Ps));break;case"description":ss.push(Da("\\xa9des",Ps));break;case"artist":ss.push(Da("\\xa9ART",Ps));break;case"album":ss.push(Da("\\xa9alb",Ps));break;case"albumArtist":ss.push(Da("albr",Ps));break;case"genre":ss.push(Da("\\xa9gen",Ps));break;case"date":ss.push(Da("\\xa9day",Ps.toISOString().slice(0,10)));break;case"comment":ss.push(Da("\\xa9cmt",Ps));break;case"lyrics":ss.push(Da("\\xa9lyr",Ps));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:qM(qs)}if(Ms.raw)for(const qs in Ms.raw){const Ps=Ms.raw[qs];null==Ps||4!==qs.length||ss.some((ss=>ss.type===qs))||("string"===typeof Ps?ss.push(Da(qs,Ps)):Ps instanceof Uint8Array&&ss.push(vP(qs,Array.from(Ps))))}},Da=(ss,Ms)=>{const qs=Ns.encode(Ms);return vP(ss,[Vq(qs.length),Vq(Ka("und")),Array.from(qs)])},ta={"image/jpeg":13,"image/png":14,"image/bmp":27},Ga=(ss,Ms)=>{const qs=[];for(const{key:Ps,value:as}of zM(ss))switch(Ps){case"title":qs.push({key:Ms?"title":"\\xa9nam",value:Qa(as)});break;case"description":qs.push({key:Ms?"description":"\\xa9des",value:Qa(as)});break;case"artist":qs.push({key:Ms?"artist":"\\xa9ART",value:Qa(as)});break;case"album":qs.push({key:Ms?"album":"\\xa9alb",value:Qa(as)});break;case"albumArtist":qs.push({key:Ms?"album_artist":"aART",value:Qa(as)});break;case"comment":qs.push({key:Ms?"comment":"\\xa9cmt",value:Qa(as)});break;case"genre":qs.push({key:Ms?"genre":"\\xa9gen",value:Qa(as)});break;case"beatsPerMinute":Ms||qs.push({key:"tmpo",value:vP("data",[jq(21),jq(0),Vq(as)])});break;case"lyrics":qs.push({key:Ms?"lyrics":"\\xa9lyr",value:Qa(as)});break;case"date":qs.push({key:Ms?"date":"\\xa9day",value:Qa(as.toISOString().slice(0,10))});break;case"images":for(const ss of as)"coverFront"===ss.kind&&qs.push({key:"covr",value:vP("data",[jq(ta[ss.mimeType]??0),jq(0),Array.from(ss.data)])});break;case"trackNumber":if(Ms){const Ms=void 0!==ss.tracksTotal?`${as}/${ss.tracksTotal}`:as.toString();qs.push({key:"track",value:Qa(Ms)})}else qs.push({key:"trkn",value:vP("data",[jq(0),jq(0),Vq(0),Vq(as),Vq(ss.tracksTotal??0),Vq(0)])});break;case"discNumber":Ms||qs.push({key:"disc",value:vP("data",[jq(0),jq(0),Vq(0),Vq(as),Vq(ss.discsTotal??0),Vq(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:qM(Ps)}if(ss.raw)for(const Ps in ss.raw){const as=ss.raw[Ps];null==as||!Ms&&4!==Ps.length||qs.some((ss=>ss.key===Ps))||("string"===typeof as?qs.push({key:Ps,value:Qa(as)}):as instanceof Uint8Array?qs.push({key:Ps,value:vP("data",[jq(0),jq(0),Array.from(as)])}):as instanceof JM&&qs.push({key:Ps,value:vP("data",[jq(ta[as.mimeType]??0),jq(0),Array.from(as.data)])}))}return qs},Za=ss=>{const Ms=Ga(ss,!1);return 0===Ms.length?null:FP("meta",0,0,void 0,[UP(!1,"mdir","","appl"),vP("ilst",void 0,Ms.map((ss=>vP(ss.key,void 0,[ss.value]))))])},Ua=ss=>{const Ms=Ga(ss,!0);return 0===Ms.length?null:vP("meta",void 0,[UP(!1,"mdta",""),FP("keys",0,0,[jq(Ms.length)],Ms.map((ss=>vP("mdta",[...Ns.encode(ss.key)])))),vP("ilst",void 0,Ms.map(((ss,Ms)=>{const qs=String.fromCharCode(...jq(Ms+1));return vP(qs,void 0,[ss.value])})))])},Qa=ss=>vP("data",[jq(1),jq(0),...Ns.encode(ss)]),Wa=(ss,Ms)=>{switch(ss){case"avc":return Ms.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return Ms}},Ea={avc:ss=>ss.info.decoderConfig&&vP("avcC",[...Cs(ss.info.decoderConfig.description)]),hevc:ss=>ss.info.decoderConfig&&vP("hvcC",[...Cs(ss.info.decoderConfig.description)]),vp8:xP,vp9:xP,av1:ss=>vP("av1C",Zq(ss.info.decoderConfig.codec)),prores:null},ca=(ss,Ms,qs)=>{switch(ss){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return Ms}if(qs)switch(ss){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(ss){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},Sa=(ss,Ms)=>{switch(ss){case"aac":case"mp3":case"vorbis":return TP;case"opus":return RP;case"flac":return yP;case"ac3":return eP;case"eac3":return hP;case"dts":return NP}if(Ms)switch(ss){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return lP}else switch(ss){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return CP}return null},pa={webvtt:"wvtt"},Ha={webvtt:ss=>vP("vttC",[...Ns.encode(ss.info.config.description)])},Ka=ss=>{Is(3===ss.length);let Ms=0;for(let qs=0;qs<3;qs++)Ms<<=5,Ms+=ss.charCodeAt(qs)-96;return Ms};class na{constructor(ss,Ms){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,ss._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=ss,ss._setMonotonicity(Ms),ss._writerAcquired=!0}start(){Is(!this.started),this.target._start(),this.started=!0}write(ss){Is(this.started&&!this.finalized),this.maybeTrackWrites(ss),this.target._write(ss,this.pos),this.pos+=ss.byteLength}seek(ss){this.pos=ss}getPos(){return this.pos}async flush(){return Is(this.started&&!this.finalized),this.target._flush()}async finalize(){Is(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(ss){if(!this.trackedWrites)return;let Ms=this.getPos();if(Ms<this.trackedStart){if(Ms+ss.byteLength<=this.trackedStart)return;ss=ss.subarray(this.trackedStart-Ms),Ms=0}const qs=Ms+ss.byteLength-this.trackedStart;let Ps=this.trackedWrites.byteLength;for(;Ps<qs;)Ps*=2;if(Ps!==this.trackedWrites.byteLength){const ss=new Uint8Array(Ps);ss.set(this.trackedWrites,0),this.trackedWrites=ss}this.trackedWrites.set(ss,Ms-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,Ms+ss.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const ss={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,ss}}qs(7);class Ia extends BM{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(ss){!1!==this._monotonicity&&(this._monotonicity=ss)}_dispatchWrite(ss,Ms){this.onwrite?.(ss,Ms),this._emit("write",{start:ss,end:Ms})}slice(ss){if(!Number.isInteger(ss)||ss<0)throw new TypeError("offset must be a non-negative integer.");return new la(this,ss)}}const ka=65536,xa=2**32;class La extends Ia{constructor(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!ss||"object"!==typeof ss)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==ss.onFinalize&&"function"!==typeof ss.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=ss,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(ka,{maxByteLength:xa})}catch{this._buffer=new ArrayBuffer(ka),this._supportsResize=!1}else this._buffer=new ArrayBuffer(ka);this._bytes=new Uint8Array(this._buffer)}_ensureSize(ss){let Ms=this._buffer.byteLength;for(;Ms<ss;)Ms*=2;if(Ms!==this._buffer.byteLength){if(Ms>xa)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(Ms);else{const ss=new ArrayBuffer(Ms),qs=new Uint8Array(ss);qs.set(this._bytes,0),this._buffer=ss,this._bytes=qs}}}_start(){}_write(ss,Ms){this._ensureSize(Ms+ss.byteLength),this._bytes.set(ss,Ms),this._maxPos=Math.max(this._maxPos,Ms+ss.byteLength),this._dispatchWrite(Ms,Ms+ss.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(ss,Ms){return this._bytes.slice(ss,Ms)}}class Ta extends Ia{_start(){}_write(ss,Ms){this._dispatchWrite(Ms,Ms+ss.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class la extends Ia{constructor(ss,Ms){super(),this._baseTarget=ss,this._offset=Ms}_start(){}_write(ss,Ms){this._baseTarget._write(ss,this._offset+Ms),this._dispatchWrite(Ms,Ms+ss.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(ss){super._setMonotonicity(ss),this._baseTarget._setMonotonicity(ss)}}class Aa{constructor(ss,Ms){if(this.rootPath=ss,this.getTarget=Ms,"string"!==typeof ss)throw new TypeError("rootPath must be a string.");if("function"!==typeof Ms)throw new TypeError("getTarget must be a function.")}}const fa=ss=>{const Ms=ss.filePos,qs=lq(ss,9),Ps=new DM(qs);if(4095!==Ps.readBits(12))return null;Ps.skipBits(1);if(0!==Ps.readBits(2))return null;const as=Ps.readBits(1),Ys=Ps.readBits(2)+1,bs=Ps.readBits(4);if(15===bs)return null;Ps.skipBits(1);const gs=Ps.readBits(3);if(0===gs)throw new Error("ADTS frames with channel configuration 0 are not supported.");Ps.skipBits(1),Ps.skipBits(1),Ps.skipBits(1),Ps.skipBits(1);const vs=Ps.readBits(13);Ps.skipBits(11);const Fs=Ps.readBits(2)+1;if(1!==Fs)throw new Error("ADTS frames with more than one AAC frame are not supported.");let zs=null;return 1===as?ss.filePos-=2:zs=Ps.readBits(16),{objectType:Ys,samplingFrequencyIndex:bs,channelConfiguration:gs,frameLength:vs,numberOfAacFrames:Fs,crcCheck:zs,startPos:Ms}},Ra=57600,ya=ss=>{const Ms={},qs=ss.track;return void 0!==qs.metadata.name&&(Ms.name=qs.metadata.name),Ms},Ca=function(ss,Ms){const qs=ss*Ms;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(qs):qs},ea=ss=>{if(0===ss.samples.length)return 0;let Ms=1/0,qs=-1/0;for(let Ps=0;Ps<ss.samples.length;Ps++){const as=ss.samples[Ps];as.timestamp<Ms&&(Ms=as.timestamp),as.timestamp+as.duration>qs&&(qs=as.timestamp+as.duration)}return Ms===1/0?0:qs-Ms};class ha extends Rq{constructor(ss,Ms){super(ss),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new La,this.auxWriter=new na(this.auxTarget,!1),this.auxBoxWriter=new eq(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=MM(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=Ms,this.formatOptions={...Ms._options},this.isQuickTime=Ms instanceof OY,this.isCmaf=Ms instanceof BY,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(Ms instanceof BY?1/0:1),this.auxWriter.start()}async start(){const ss=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((ss=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:ss instanceof La)),this.boxWriter=new eq(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof La&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const ss=await this.output._getInitTarget(),Ms=new na(ss,!0);Ms.start(),this.initWriter=Ms,this.initBoxWriter=new eq(Ms)}const Ms=this.output.tracks.some((ss=>ss.isVideoTrack()&&"avc"===ss.source._codec));{const ss=this.initBoxWriter??this.boxWriter;if(Is(ss),this.formatOptions.onFtyp&&ss.writer.startTrackingWrites(),ss.writeBox((ss=>{const Ms=512;return ss.isQuickTime?vP("ftyp",[bP("qt  "),jq(Ms),bP("qt  ")]):ss.fragmented?ss.cmaf?vP("ftyp",[bP("iso5"),jq(Ms),bP("iso5"),bP("iso6"),bP("mp41"),bP("cmfc"),bP("dash")]):vP("ftyp",[bP("iso5"),jq(Ms),bP("iso5"),bP("iso6"),bP("mp41")]):vP("ftyp",[bP("isom"),jq(Ms),bP("isom"),ss.holdsAvc?bP("avc1"):[],bP("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:Ms,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:Ms,start:qs}=ss.writer.stopTrackingWrites();this.formatOptions.onFtyp(Ms,qs)}this.ftypSize=ss.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const qs of this.output.tracks)if(void 0===qs.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(Is(this.writer),Is(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=dP(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const qs of this.output.tracks)qs.isVideoTrack()&&qs.metadata.decoderConfig?this.getVideoTrackData(qs,qs.metadata.primingPacket??null,{decoderConfig:qs.metadata.decoderConfig}):qs.isAudioTrack()&&qs.metadata.decoderConfig&&this.getAudioTrackData(qs,qs.metadata.primingPacket??null,{decoderConfig:qs.metadata.decoderConfig});ss()}allTracksAreKnown(){for(const ss of this.output.tracks)if(!ss.source._closed&&!this.trackDatas.some((Ms=>Ms.track===ss)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const ss=this.trackDatas.map((ss=>{if("video"===ss.type)return ss.info.decoderConfig.codec;if("audio"===ss.type)return ss.info.decoderConfig.codec;return{webvtt:"wvtt"}[ss.track.source._codec]}));return(ss=>{let Ms=(ss.hasVideo?"video/":ss.hasAudio?"audio/":"application/")+(ss.isQuickTime?"quicktime":"mp4");ss.codecStrings.length>0&&(Ms+=`; codecs="${[...new Set(ss.codecStrings)].join(", ")}"`);return Ms})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((ss=>"video"===ss.type)),hasAudio:this.trackDatas.some((ss=>"audio"===ss.type)),codecStrings:ss})}getVideoTrackData(ss,Ms,qs){const Ps=this.trackDatas.find((Ms=>Ms.track===ss));if(Ps)return Ps;Kq(qs,ss.source._codec),Is(qs),Is(qs.decoderConfig);const as={...qs.decoderConfig};Is(void 0!==as.codedWidth),Is(void 0!==as.codedHeight);let Ys=!1;if("avc"!==ss.source._codec||as.description){if("hevc"===ss.source._codec&&!as.description){if(!Ms)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const ss=yM(Ms.data);if(!ss)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");as.description=(ss=>{const Ms=[];Ms.push(ss.configurationVersion),Ms.push((3&ss.generalProfileSpace)<<6|(1&ss.generalTierFlag)<<5|31&ss.generalProfileIdc),Ms.push(ss.generalProfileCompatibilityFlags>>>24&255),Ms.push(ss.generalProfileCompatibilityFlags>>>16&255),Ms.push(ss.generalProfileCompatibilityFlags>>>8&255),Ms.push(255&ss.generalProfileCompatibilityFlags),Ms.push(...ss.generalConstraintIndicatorFlags),Ms.push(255&ss.generalLevelIdc),Ms.push(240|ss.minSpatialSegmentationIdc>>8&15),Ms.push(255&ss.minSpatialSegmentationIdc),Ms.push(252|3&ss.parallelismType),Ms.push(252|3&ss.chromaFormatIdc),Ms.push(248|7&ss.bitDepthLumaMinus8),Ms.push(248|7&ss.bitDepthChromaMinus8),Ms.push(ss.avgFrameRate>>8&255),Ms.push(255&ss.avgFrameRate),Ms.push((3&ss.constantFrameRate)<<6|(7&ss.numTemporalLayers)<<3|(1&ss.temporalIdNested)<<2|3&ss.lengthSizeMinusOne),Ms.push(255&ss.arrays.length);for(const qs of ss.arrays){Ms.push((1&qs.arrayCompleteness)<<7|63&qs.nalUnitType),Ms.push(qs.nalUnits.length>>8&255),Ms.push(255&qs.nalUnits.length);for(const ss of qs.nalUnits){Ms.push(ss.length>>8&255),Ms.push(255&ss.length);for(let qs=0;qs<ss.length;qs++)Ms.push(ss[qs])}}return new Uint8Array(Ms)})(ss),Ys=!0}}else{if(!Ms)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const ss=TM(Ms.data);if(!ss)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");as.description=(ss=>{const Ms=[];Ms.push(ss.configurationVersion),Ms.push(ss.avcProfileIndication),Ms.push(ss.profileCompatibility),Ms.push(ss.avcLevelIndication),Ms.push(252|3&ss.lengthSizeMinusOne),Ms.push(224|31&ss.sequenceParameterSets.length);for(const qs of ss.sequenceParameterSets){const ss=qs.byteLength;Ms.push(ss>>8),Ms.push(255&ss);for(let Ps=0;Ps<ss;Ps++)Ms.push(qs[Ps])}Ms.push(ss.pictureParameterSets.length);for(const qs of ss.pictureParameterSets){const ss=qs.byteLength;Ms.push(ss>>8),Ms.push(255&ss);for(let Ps=0;Ps<ss;Ps++)Ms.push(qs[Ps])}if((100===ss.avcProfileIndication||110===ss.avcProfileIndication||122===ss.avcProfileIndication||144===ss.avcProfileIndication)&&null!==ss.chromaFormat){Is(null!==ss.bitDepthLumaMinus8),Is(null!==ss.bitDepthChromaMinus8),Is(null!==ss.sequenceParameterSetExt),Ms.push(252|3&ss.chromaFormat),Ms.push(248|7&ss.bitDepthLumaMinus8),Ms.push(248|7&ss.bitDepthChromaMinus8),Ms.push(ss.sequenceParameterSetExt.length);for(const qs of ss.sequenceParameterSetExt){const ss=qs.byteLength;Ms.push(ss>>8),Ms.push(255&ss);for(let Ps=0;Ps<ss;Ps++)Ms.push(qs[Ps])}}return new Uint8Array(Ms)})(ss),Ys=!0}const bs=((ss,Ms)=>{const qs=ss<0?-1:1;let Ps=0,as=1,Ys=1,bs=0,gs=ss=Math.abs(ss);for(;;){const ss=Math.floor(gs),vs=ss*Ys+Ps,Fs=ss*bs+as;if(Fs>Ms)return{num:qs*Ys,den:bs};if(Ps=Ys,as=bs,Ys=vs,bs=Fs,gs=1/(gs-ss),!isFinite(gs))break}return{num:qs*Ys,den:bs}})(1/(ss.metadata.frameRate??Ra),1e6).den,gs=as.displayAspectWidth,vs=as.displayAspectHeight,Fs=void 0===gs||void 0===vs?{num:1,den:1}:dM({num:gs*as.codedHeight,den:vs*as.codedWidth}),zs="ap4h"===as.codec||"ap4x"===as.codec,Xs={muxer:this,track:ss,type:"video",info:{width:as.codedWidth,height:as.codedHeight,pixelAspectRatio:Fs,decoderConfig:as,requiresAnnexBTransformation:Ys,hasAlphaChannel:zs},timescale:bs,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ss.source._nominalBitrate??ss.metadata.averageBitrate??0,maxBitrate:ss.source._nominalBitrate??ss.metadata.bitrate??0};return this.trackDatas.push(Xs),this.trackDatas.sort(((ss,Ms)=>ss.track.id-Ms.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Xs}getAudioTrackData(ss,Ms,qs){const Ps=this.trackDatas.find((Ms=>Ms.track===ss));if(Ps)return Ps;Iq(qs,ss.source._codec),Is(qs),Is(qs.decoderConfig);const as={...qs.decoderConfig};let Ys=!1;if("aac"===ss.source._codec&&!as.description){if(!Ms)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const ss=fa(Lq.tempFromBytes(Ms.data));if(!ss)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const qs=tM[ss.samplingFrequencyIndex],Ps=GM[ss.channelConfiguration];if(void 0===qs||void 0===Ps)throw new Error("Invalid ADTS frame header.");as.description=ZM({objectType:ss.objectType,outputSampleRate:qs,outputNumberOfChannels:Ps}),Ys=!0}if(!Ms){if("ac3"===ss.source._codec||"eac3"===ss.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===ss.source._codec)throw new Error("DTS requires a priming packet.")}const bs={muxer:this,track:ss,type:"audio",info:{numberOfChannels:qs.decoderConfig.numberOfChannels,sampleRate:qs.decoderConfig.sampleRate,decoderConfig:as,requiresPcmTransformation:!this.isFragmented&&Bq.includes(ss.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:Ys,primingPacket:Ms},timescale:as.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ss.source._nominalBitrate??ss.metadata.averageBitrate??0,maxBitrate:ss.source._nominalBitrate??ss.metadata.bitrate??0};return this.trackDatas.push(bs),this.trackDatas.sort(((ss,Ms)=>ss.track.id-Ms.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),bs}getSubtitleTrackData(ss,Ms){const qs=this.trackDatas.find((Ms=>Ms.track===ss));if(qs)return qs;kq(Ms),Is(Ms),Is(Ms.config);const Ps={muxer:this,track:ss,type:"subtitle",info:{config:Ms.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ss.source._nominalBitrate??ss.metadata.averageBitrate??0,maxBitrate:ss.source._nominalBitrate??ss.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(Ps),this.trackDatas.sort(((ss,Ms)=>ss.track.id-Ms.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Ps}async addEncodedVideoPacket(ss,Ms,qs){const Ps=await this.mutex.acquire();try{const Ps=this.getVideoTrackData(ss,Ms,qs);let as=Ms.data;if(Ps.info.requiresAnnexBTransformation){const ss=[...IM(as)].map((ss=>as.subarray(ss.offset,ss.offset+ss.length)));if(0===ss.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");as=LM(ss,4)}this.validateTimestamp(Ps.track,Ms.timestamp,"key"===Ms.type);const Ys=this.createSampleForTrack(Ps,as,Ms.timestamp,Ms.duration,Ms.type);await this.registerSample(Ps,Ys)}finally{Ps()}}async addEncodedAudioPacket(ss,Ms,qs){const Ps=await this.mutex.acquire();try{const Ps=this.getAudioTrackData(ss,Ms,qs);let as=Ms.data;if(Ps.info.requiresAdtsStripping){const ss=fa(Lq.tempFromBytes(as));if(!ss)throw new Error("Expected ADTS frame, didn\'t get one.");const Ms=null===ss.crcCheck?7:9;as=as.subarray(Ms)}this.validateTimestamp(Ps.track,Ms.timestamp,"key"===Ms.type);let Ys=Ms.timestamp,bs=Ms.duration;if(Ps.info.requiresPcmTransformation){const ss=Qq(Ps.info.decoderConfig.codec).sampleSize*Ps.info.numberOfChannels;if(bs=as.byteLength/ss/Ps.info.sampleRate,null!==Ps.info.expectedNextPcmPacketTimestamp){const ss=Ys-Ps.info.expectedNextPcmPacketTimestamp;if(ss<.01)Ys=Ps.info.expectedNextPcmPacketTimestamp;else{const Ms=await this.padWithSilence(Ps,Ps.info.expectedNextPcmPacketTimestamp,ss);Ys=Ps.info.expectedNextPcmPacketTimestamp+Ms}}Ps.info.expectedNextPcmPacketTimestamp=Ys+bs}const gs=this.createSampleForTrack(Ps,as,Ys,bs,Ms.type);await this.registerSample(Ps,gs)}finally{Ps()}}async padWithSilence(ss,Ms,qs){const Ps=Ca(qs,ss.timescale);if(qs=Ps/ss.timescale,Ps>0){const{sampleSize:as,silentValue:Ys}=Qq(ss.info.decoderConfig.codec),bs=Ps*ss.info.numberOfChannels,gs=new Uint8Array(as*bs).fill(Ys),vs=this.createSampleForTrack(ss,new Uint8Array(gs.buffer),Ms,qs,"key");await this.registerSample(ss,vs)}return qs}async addSubtitleCue(ss,Ms,qs){const Ps=await this.mutex.acquire();try{const Ps=this.getSubtitleTrackData(ss,qs);this.validateTimestamp(Ps.track,Ms.timestamp,!0),"webvtt"===ss.source._codec&&(Ps.cueQueue.push(Ms),await this.processWebVTTCues(Ps,Ms.timestamp))}finally{Ps()}}async processWebVTTCues(ss,Ms){for(;ss.cueQueue.length>0;){ss.lastCueEndTimestamp??=Math.min(0,ss.cueQueue[0].timestamp);const qs=new Set([]);for(const vs of ss.cueQueue)Is(vs.timestamp<=Ms),Is(ss.lastCueEndTimestamp<=vs.timestamp+vs.duration),qs.add(Math.max(vs.timestamp,ss.lastCueEndTimestamp)),qs.add(vs.timestamp+vs.duration);const Ps=[...qs].sort(((ss,Ms)=>ss-Ms)),as=Ps[0],Ys=Ps[1]??as;if(Ms<Ys)break;if(ss.lastCueEndTimestamp<as){this.auxWriter.seek(0);const Ms=oa();this.auxBoxWriter.writeBox(Ms);const qs=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Ps=this.createSampleForTrack(ss,qs,ss.lastCueEndTimestamp,as-ss.lastCueEndTimestamp,"key");await this.registerSample(ss,Ps),ss.lastCueEndTimestamp=as}this.auxWriter.seek(0);for(let Ms=0;Ms<ss.cueQueue.length;Ms++){const qs=ss.cueQueue[Ms];if(qs.timestamp>=Ys)break;yq.lastIndex=0;const Ps=yq.test(qs.text),bs=qs.timestamp+qs.duration;let gs=ss.cueToSourceId.get(qs);if(void 0===gs&&Ys<bs&&(gs=ss.nextSourceId++,ss.cueToSourceId.set(qs,gs)),qs.notes){const ss=Oa(qs.notes);this.auxBoxWriter.writeBox(ss)}const vs=Ba(qs.text,Ps?as:null,qs.identifier??null,qs.settings??null,gs??null);this.auxBoxWriter.writeBox(vs),bs===Ys&&ss.cueQueue.splice(Ms--,1)}const bs=this.auxTarget._getSlice(0,this.auxWriter.getPos()),gs=this.createSampleForTrack(ss,bs,as,Ys-as,"key");await this.registerSample(ss,gs),ss.lastCueEndTimestamp=Ys}}createSampleForTrack(ss,Ms,qs,Ps,as){return{timestamp:qs,decodeTimestamp:qs,duration:Ps,data:Ms,size:Ms.byteLength,type:as,timescaleUnitsToNextSample:Ca(Ps,ss.timescale)}}processTimestamps(ss,Ms){if(0===ss.timestampProcessingQueue.length)return;if("audio"===ss.type&&ss.info.requiresPcmTransformation){Is(!this.isFragmented),ss.startTimestampOffset??=ss.timestampProcessingQueue[0].timestamp;let Ms=0;for(let qs=0;qs<ss.timestampProcessingQueue.length;qs++){const Ps=ss.timestampProcessingQueue[qs];Ms+=Ca(Ps.duration,ss.timescale)}if(0===ss.timeToSampleTable.length)ss.timeToSampleTable.push({sampleCount:Ms,sampleDelta:1});else{As(ss.timeToSampleTable).sampleCount+=Ms}return void(ss.timestampProcessingQueue.length=0)}const qs=ss.timestampProcessingQueue.map((ss=>ss.timestamp)).sort(((ss,Ms)=>ss-Ms));this.isFragmented?ss.startTimestampOffset??=Math.min(qs[0],0):ss.startTimestampOffset??=qs[0];for(let Ps=0;Ps<ss.timestampProcessingQueue.length;Ps++){const Ms=ss.timestampProcessingQueue[Ps];Ms.decodeTimestamp=qs[Ps];const as=Ca(Ms.timestamp-Ms.decodeTimestamp,ss.timescale),Ys=Ca(Ms.duration,ss.timescale);if(null!==ss.lastTimescaleUnits){Is(ss.lastSample);const qs=Ca(Ms.decodeTimestamp,ss.timescale,!1),Ps=Math.round(qs-ss.lastTimescaleUnits);if(Is(Ps>=0),ss.lastTimescaleUnits+=Ps,ss.lastSample.timescaleUnitsToNextSample=Ps,!this.isFragmented){let Ms=As(ss.timeToSampleTable);if(Is(Ms),1===Ms.sampleCount){Ms.sampleDelta=Ps;const qs=ss.timeToSampleTable[ss.timeToSampleTable.length-2];qs&&qs.sampleDelta===Ps&&(qs.sampleCount++,ss.timeToSampleTable.pop(),Ms=qs)}else Ms.sampleDelta!==Ps&&(Ms.sampleCount--,ss.timeToSampleTable.push(Ms={sampleCount:1,sampleDelta:Ps}));Ms.sampleDelta===Ys?Ms.sampleCount++:ss.timeToSampleTable.push({sampleCount:1,sampleDelta:Ys});const qs=As(ss.compositionTimeOffsetTable);Is(qs),qs.sampleCompositionTimeOffset===as?qs.sampleCount++:ss.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:as})}}else ss.lastTimescaleUnits=Ca(Ms.decodeTimestamp,ss.timescale,!1),this.isFragmented||(ss.timeToSampleTable.push({sampleCount:1,sampleDelta:Ys}),ss.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:as}));ss.lastSample=Ms}if(ss.timestampProcessingQueue.length=0,Is(ss.lastSample),Is(null!==ss.lastTimescaleUnits),void 0!==Ms&&0===ss.lastSample.timescaleUnitsToNextSample){Is("key"===Ms.type);const qs=Ca(Ms.timestamp,ss.timescale,!1),Ps=Math.round(qs-ss.lastTimescaleUnits);ss.lastSample.timescaleUnitsToNextSample=Ps}}async registerSample(ss,Ms){"key"===Ms.type&&this.processTimestamps(ss,Ms),ss.timestampProcessingQueue.push(Ms),this.isFragmented?(ss.sampleQueue.push(Ms),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(ss,Ms):await this.addSampleToTrack(ss,Ms)}async addSampleToTrack(ss,Ms){if(!this.isFragmented&&(ss.samples.push(Ms),"reserve"===this.fastStart)){const Ms=ss.track.metadata.maximumPacketCount;if(Is(void 0!==Ms),ss.samples.length>Ms)throw new Error(`Track #${ss.track.id} has already reached the maximum packet count (${Ms}). Either add less packets or increase the maximum packet count.`)}let qs=!1;if(ss.currentChunk){ss.currentChunk.startTimestamp=Math.min(ss.currentChunk.startTimestamp,Ms.timestamp);const Ps=Ms.timestamp-ss.currentChunk.startTimestamp;if(this.isFragmented){const as=this.trackDatas.every((qs=>{if(ss===qs)return"key"===Ms.type;const Ps=qs.sampleQueue[0];return Ps?"key"===Ps.type:qs.closed}));Ps>=this.minimumFragmentDuration&&as&&Ms.timestamp>this.maxWrittenTimestamp&&(qs=!0,await this.finalizeFragment())}else qs=Ps>=.5}else qs=!0;qs&&(ss.currentChunk&&await this.finalizeCurrentChunk(ss),ss.currentChunk={startTimestamp:Ms.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),Is(ss.currentChunk),ss.currentChunk.samples.push(Ms),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,Ms.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,Ms.timestamp+Ms.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,Ms.timestamp))}async finalizeCurrentChunk(ss){if(Is(!this.isFragmented),Is(this.writer),!ss.currentChunk)return;ss.finalizedChunks.push(ss.currentChunk),this.finalizedChunks.push(ss.currentChunk);let Ms=ss.currentChunk.samples.length;if("audio"===ss.type&&ss.info.requiresPcmTransformation&&(Ms=ss.currentChunk.samples.reduce(((Ms,qs)=>Ms+Ca(qs.duration,ss.timescale)),0)),0!==ss.compactlyCodedChunkTable.length&&As(ss.compactlyCodedChunkTable).samplesPerChunk===Ms||ss.compactlyCodedChunkTable.push({firstChunk:ss.finalizedChunks.length,samplesPerChunk:Ms}),"in-memory"!==this.fastStart){ss.currentChunk.offset=this.writer.getPos();for(const Ms of ss.currentChunk.samples)Is(Ms.data),this.writer.write(Ms.data),Ms.data=null;await this.writer.flush()}else ss.currentChunk.offset=0}async interleaveSamples(){let ss=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(Is(this.isFragmented),ss||this.allTracksAreKnown())ss:for(;;){let Ms=null,qs=1/0;for(const as of this.trackDatas){if(!ss&&0===as.sampleQueue.length&&!as.closed)break ss;as.sampleQueue.length>0&&as.sampleQueue[0].timestamp<qs&&(Ms=as,qs=as.sampleQueue[0].timestamp)}if(!Ms)break;const Ps=Ms.sampleQueue.shift();await this.addSampleToTrack(Ms,Ps)}}async finalizeFragment(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(Is(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const ss=this.initBoxWriter??this.boxWriter;Is(ss),this.formatOptions.onMoov&&ss.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const Ms=oP(this);if(ss.writeBox(Ms),this.formatOptions.onMoov){const{data:Ms,start:qs}=ss.writer.stopTrackingWrites();this.formatOptions.onMoov(Ms,qs)}if(this.isCmaf){Is(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new eq(this.writer);const ss=this.boxWriter.measureBox(zP()),Ms=this.boxWriter.measureBox(XP(this,0));this.segmentHeaderSize=ss+Ms,this.writer.seek(this.segmentHeaderSize)}}Is(this.writer),Is(this.boxWriter);const Ms=this.trackDatas.filter((ss=>ss.currentChunk));if(0===Ms.length)return void(ss&&await this.writer.flush());const qs=this.nextFragmentNumber++,Ps=aa(qs,Ms),as=this.writer.getPos(),Ys=as+this.boxWriter.measureBox(Ps);let bs=Ys+8,gs=1/0;for(let ds=0;ds<Ms.length;ds++){const ss=Ms[ds];Is(ss.currentChunk),Is(null!==ss.startTimestampOffset),ss.currentChunk.offset=bs,ss.currentChunk.moofOffset=as,ss.currentChunk.trafIndex=ds,ss.currentChunk.startTimestamp-=ss.startTimestampOffset;for(const Ms of ss.currentChunk.samples)bs+=Ms.size,Ms.timestamp-=ss.startTimestampOffset,Ms.decodeTimestamp-=ss.startTimestampOffset;gs=Math.min(gs,ss.currentChunk.startTimestamp)}const vs=bs-Ys,Fs=vs>=2**32;if(Fs)for(const ds of Ms)ds.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const zs=aa(qs,Ms);if(this.boxWriter.writeBox(zs),this.formatOptions.onMoof){const{data:ss,start:Ms}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(ss,Ms,gs)}Is(this.writer.getPos()===Ys),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const Xs=dP(Fs);Xs.size=vs,this.boxWriter.writeBox(Xs),this.writer.seek(Ys+(Fs?16:8));for(const ds of Ms)for(const ss of ds.currentChunk.samples)this.writer.write(ss.data),ss.data=null;if(this.formatOptions.onMdat){const{data:ss,start:Ms}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ss,Ms)}for(const ds of Ms)ds.finalizedChunks.push(ds.currentChunk),this.finalizedChunks.push(ds.currentChunk),ds.currentChunk=null;ss&&await this.writer.flush()}async registerSampleFastStartReserve(ss,Ms){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(ss,Ms)):ss.sampleQueue.push(Ms)}async createFastStartReserveMdat(){Is(this.writer),Is(this.boxWriter),this.ensureOneEnabledTrack();const ss=oP(this),Ms=this.boxWriter.measureBox(ss)+this.computeSampleTableSizeUpperBound()+4096;Is(null!==this.ftypSize),this.writer.seek(this.ftypSize+Ms),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=dP(!0),this.boxWriter.writeBox(this.mdat);for(const qs of this.trackDatas){for(const ss of qs.sampleQueue)await this.addSampleToTrack(qs,ss);qs.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){Is("reserve"===this.fastStart);let ss=0;for(const Ms of this.trackDatas){const qs=Ms.track.metadata.maximumPacketCount;Is(void 0!==qs),ss+=8*Math.ceil(2/3*qs),ss+=4*qs,ss+=8*Math.ceil(2/3*qs),ss+=12*Math.ceil(2/3*qs),ss+=4*qs,ss+=8*qs}return ss}async onTrackClose(ss){const Ms=await this.mutex.acquire(),qs=this.trackDatas.find((Ms=>Ms.track===ss));qs&&(qs.closed=!0,"subtitle"===qs.type&&"webvtt"===ss.source._codec&&await this.processWebVTTCues(qs,1/0),this.processTimestamps(qs)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),Ms()}ensureOneEnabledTrack(){for(const ss of["video","audio","subtitle"]){const Ms=this.trackDatas.filter((Ms=>Ms.type===ss));if(0===Ms.length)continue;if(!Ms.some((ss=>!1!==ss.track.metadata.disposition?.default))){const ss=Ms[0];ss.track.metadata.disposition={...ss.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){Is(this.isFragmented);const ss=await this.mutex.acquire();try{for(const ss of this.trackDatas)"subtitle"===ss.type&&"webvtt"===ss.track.source._codec&&await this.processWebVTTCues(ss,1/0),this.processTimestamps(ss);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{ss()}}async finalize(){const ss=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const qs of this.trackDatas)qs.closed=!0,"subtitle"===qs.type&&"webvtt"===qs.track.source._codec&&await this.processWebVTTCues(qs,1/0),this.processTimestamps(qs);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const qs of this.trackDatas){await this.finalizeCurrentChunk(qs);const ss=ea(qs);if(ss>0){let Ms=0;for(const ss of qs.samples)Ms+=ss.size;qs.avgBitrate=Math.round(8*Ms/ss)}else qs.avgBitrate=0;let Ms=0,Ps=0,as=0;for(let Ys=0;Ys<qs.samples.length;Ys++){const ss=qs.samples[Ys];for(Ps+=ss.size;ss.decodeTimestamp-qs.samples[Ms].decodeTimestamp>=1;)Ps-=qs.samples[Ms].size,Ms++;as=Math.max(as,Ps)}if(qs.maxBitrate=8*as,null!==qs.startTimestampOffset)for(let Ys=0;Ys<qs.samples.length;Ys++){const ss=qs.samples[Ys];ss.timestamp-=qs.startTimestampOffset,ss.decodeTimestamp-=qs.startTimestampOffset}}if(Is(this.writer),Is(this.boxWriter),"in-memory"===this.fastStart){let ss;this.mdat=dP(!1);for(let qs=0;qs<2;qs++){const Ms=oP(this),qs=this.boxWriter.measureBox(Ms);ss=this.boxWriter.measureBox(this.mdat);let Ps=this.writer.getPos()+qs+ss;for(const as of this.finalizedChunks){as.offset=Ps;for(const{data:Ms}of as.samples)Is(Ms),Ps+=Ms.byteLength,ss+=Ms.byteLength}if(Ps<2**32)break;ss>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const Ms=oP(this);if(this.boxWriter.writeBox(Ms),this.formatOptions.onMoov){const{data:ss,start:Ms}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ss,Ms)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=ss,this.boxWriter.writeBox(this.mdat);for(const qs of this.finalizedChunks)for(const ss of qs.samples)Is(ss.data),this.writer.write(ss.data),ss.data=null;if(this.formatOptions.onMdat){const{data:ss,start:Ms}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ss,Ms)}}else if(this.isFragmented)if(this.isCmaf){const ss=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(zP()),this.boxWriter.writeBox(XP(this,ss))}else{const ss=this.writer.getPos(),qs=(Ms=this.trackDatas,vP("mfra",void 0,[...Ms.map(Xa),da()]));this.boxWriter.writeBox(qs);const Ps=this.writer.getPos()-ss;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(Ps)}else{Is(this.mdat);const ss=this.boxWriter.offsets.get(this.mdat);Is(void 0!==ss);const Ms=this.writer.getPos()-ss;if(this.mdat.size=Ms,this.mdat.largeSize=Ms>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:ss,start:Ms}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ss,Ms)}const qs=oP(this);if("reserve"===this.fastStart){Is(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(qs);const ss=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:ss})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(qs);if(this.formatOptions.onMoov){const{data:ss,start:Ms}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ss,Ms)}}var Ms;ss()}}var Na;!function(ss){ss[ss.EBML=440786851]="EBML",ss[ss.EBMLVersion=17030]="EBMLVersion",ss[ss.EBMLReadVersion=17143]="EBMLReadVersion",ss[ss.EBMLMaxIDLength=17138]="EBMLMaxIDLength",ss[ss.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",ss[ss.DocType=17026]="DocType",ss[ss.DocTypeVersion=17031]="DocTypeVersion",ss[ss.DocTypeReadVersion=17029]="DocTypeReadVersion",ss[ss.Void=236]="Void",ss[ss.Segment=408125543]="Segment",ss[ss.SeekHead=290298740]="SeekHead",ss[ss.Seek=19899]="Seek",ss[ss.SeekID=21419]="SeekID",ss[ss.SeekPosition=21420]="SeekPosition",ss[ss.Duration=17545]="Duration",ss[ss.Info=357149030]="Info",ss[ss.TimestampScale=2807729]="TimestampScale",ss[ss.MuxingApp=19840]="MuxingApp",ss[ss.WritingApp=22337]="WritingApp",ss[ss.Tracks=374648427]="Tracks",ss[ss.TrackEntry=174]="TrackEntry",ss[ss.TrackNumber=215]="TrackNumber",ss[ss.TrackUID=29637]="TrackUID",ss[ss.TrackType=131]="TrackType",ss[ss.FlagEnabled=185]="FlagEnabled",ss[ss.FlagDefault=136]="FlagDefault",ss[ss.FlagForced=21930]="FlagForced",ss[ss.FlagOriginal=21934]="FlagOriginal",ss[ss.FlagHearingImpaired=21931]="FlagHearingImpaired",ss[ss.FlagVisualImpaired=21932]="FlagVisualImpaired",ss[ss.FlagCommentary=21935]="FlagCommentary",ss[ss.FlagLacing=156]="FlagLacing",ss[ss.Name=21358]="Name",ss[ss.Language=2274716]="Language",ss[ss.LanguageBCP47=2274717]="LanguageBCP47",ss[ss.CodecID=134]="CodecID",ss[ss.CodecPrivate=25506]="CodecPrivate",ss[ss.CodecDelay=22186]="CodecDelay",ss[ss.SeekPreRoll=22203]="SeekPreRoll",ss[ss.DefaultDuration=2352003]="DefaultDuration",ss[ss.Video=224]="Video",ss[ss.PixelWidth=176]="PixelWidth",ss[ss.PixelHeight=186]="PixelHeight",ss[ss.DisplayWidth=21680]="DisplayWidth",ss[ss.DisplayHeight=21690]="DisplayHeight",ss[ss.DisplayUnit=21682]="DisplayUnit",ss[ss.AlphaMode=21440]="AlphaMode",ss[ss.Audio=225]="Audio",ss[ss.SamplingFrequency=181]="SamplingFrequency",ss[ss.Channels=159]="Channels",ss[ss.BitDepth=25188]="BitDepth",ss[ss.SimpleBlock=163]="SimpleBlock",ss[ss.BlockGroup=160]="BlockGroup",ss[ss.Block=161]="Block",ss[ss.BlockAdditions=30113]="BlockAdditions",ss[ss.BlockMore=166]="BlockMore",ss[ss.BlockAdditional=165]="BlockAdditional",ss[ss.BlockAddID=238]="BlockAddID",ss[ss.BlockDuration=155]="BlockDuration",ss[ss.ReferenceBlock=251]="ReferenceBlock",ss[ss.Cluster=524531317]="Cluster",ss[ss.Timestamp=231]="Timestamp",ss[ss.Cues=475249515]="Cues",ss[ss.CuePoint=187]="CuePoint",ss[ss.CueTime=179]="CueTime",ss[ss.CueTrackPositions=183]="CueTrackPositions",ss[ss.CueTrack=247]="CueTrack",ss[ss.CueClusterPosition=241]="CueClusterPosition",ss[ss.Colour=21936]="Colour",ss[ss.MatrixCoefficients=21937]="MatrixCoefficients",ss[ss.TransferCharacteristics=21946]="TransferCharacteristics",ss[ss.Primaries=21947]="Primaries",ss[ss.Range=21945]="Range",ss[ss.Projection=30320]="Projection",ss[ss.ProjectionType=30321]="ProjectionType",ss[ss.ProjectionPoseYaw=30323]="ProjectionPoseYaw",ss[ss.ProjectionPosePitch=30324]="ProjectionPosePitch",ss[ss.ProjectionPoseRoll=30325]="ProjectionPoseRoll",ss[ss.Attachments=423732329]="Attachments",ss[ss.AttachedFile=24999]="AttachedFile",ss[ss.FileDescription=18046]="FileDescription",ss[ss.FileName=18030]="FileName",ss[ss.FileMediaType=18016]="FileMediaType",ss[ss.FileData=18012]="FileData",ss[ss.FileUID=18094]="FileUID",ss[ss.Chapters=272869232]="Chapters",ss[ss.Tags=307544935]="Tags",ss[ss.Tag=29555]="Tag",ss[ss.Targets=25536]="Targets",ss[ss.TargetTypeValue=26826]="TargetTypeValue",ss[ss.TargetType=25546]="TargetType",ss[ss.TagTrackUID=25541]="TagTrackUID",ss[ss.TagEditionUID=25545]="TagEditionUID",ss[ss.TagChapterUID=25540]="TagChapterUID",ss[ss.TagAttachmentUID=25542]="TagAttachmentUID",ss[ss.SimpleTag=26568]="SimpleTag",ss[ss.TagName=17827]="TagName",ss[ss.TagLanguage=17530]="TagLanguage",ss[ss.TagString=17543]="TagString",ss[ss.TagBinary=17541]="TagBinary",ss[ss.ContentEncodings=28032]="ContentEncodings",ss[ss.ContentEncoding=25152]="ContentEncoding",ss[ss.ContentEncodingOrder=20529]="ContentEncodingOrder",ss[ss.ContentEncodingScope=20530]="ContentEncodingScope",ss[ss.ContentCompression=20532]="ContentCompression",ss[ss.ContentCompAlgo=16980]="ContentCompAlgo",ss[ss.ContentCompSettings=16981]="ContentCompSettings",ss[ss.ContentEncryption=20533]="ContentEncryption"}(Na||(Na={}));Na.EBML,Na.Segment,Na.SeekHead,Na.Info,Na.Cluster,Na.Tracks,Na.Cues,Na.Attachments,Na.Chapters,Na.Tags;const ua=new Uint32Array(256);for(let kY=0;kY<256;kY++){let ss=kY<<24;for(let Ms=0;Ms<8;Ms++)ss=2147483648&ss?ss<<1^79764919:ss<<1;ua[kY]=ss>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const Va=new Uint32Array(256);for(let kY=0;kY<256;kY++){let ss=kY<<24;for(let Ms=0;Ms<8;Ms++)ss=2147483648&ss?ss<<1^79764919:ss<<1;Va[kY]=ss>>>0&4294967295}const wa=ss=>{let Ms=4294967295;for(let qs=0;qs<ss.length;qs++){const Ps=ss[qs];Ms=(Ms<<8^Va[Ms>>>24^Ps])>>>0}return Ms},ra=new Uint8Array(16);{const ss=es(ra);ra[0]=0,ss.setUint16(1,45069,!1),ss.setUint16(3,1,!1),ra[5]=193,ra[6]=0,ra[7]=0,ss.setUint16(8,1,!1),ss.setUint16(10,61440,!1),ss.setUint32(12,wa(ra.subarray(0,12)),!1)}const ja=new Uint8Array(0);class ma{constructor(ss,Ms,qs,Ps){let as=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,Ys=arguments.length>5?arguments[5]:void 0,bs=arguments.length>6?arguments[6]:void 0;if(this.data=ss,this.type=Ms,this.timestamp=qs,this.duration=Ps,this.sequenceNumber=as,ss===ja&&void 0===Ys)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===Ys&&(Ys=ss.byteLength),!(ss instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==Ms&&"delta"!==Ms)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(qs))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(Ps)||Ps<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(as))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(Ys)||Ys<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==bs&&("object"!==typeof bs||!bs))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==bs?.alpha&&!(bs.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==bs?.alphaByteLength&&(!Number.isInteger(bs.alphaByteLength)||bs.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=Ys,this.sideData=bs??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===ja}get microsecondTimestamp(){return Math.trunc(gM*this.timestamp)}get microsecondDuration(){return Math.trunc(gM*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:ss,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(ss,Ms){if(!(ss instanceof EncodedVideoChunk||ss instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const qs=new Uint8Array(ss.byteLength);return ss.copyTo(qs),new ma(qs,ss.type,ss.timestamp/1e6,(ss.duration??0)/1e6,void 0,void 0,Ms)}clone(ss){if(void 0!==ss&&("object"!==typeof ss||null===ss))throw new TypeError("options, when provided, must be an object.");if(void 0!==ss?.data&&!(ss.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==ss?.type&&"key"!==ss.type&&"delta"!==ss.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==ss?.timestamp&&!Number.isFinite(ss.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==ss?.duration&&!Number.isFinite(ss.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==ss?.sequenceNumber&&!Number.isFinite(ss.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==ss?.sideData&&("object"!==typeof ss.sideData||null===ss.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new ma(ss?.data??this.data,ss?.type??this.type,ss?.timestamp??this.timestamp,ss?.duration??this.duration,ss?.sequenceNumber??this.sequenceNumber,this.byteLength,ss?.sideData??this.sideData)}}var sY;!function(ss){ss[ss.PCM=1]="PCM",ss[ss.IEEE_FLOAT=3]="IEEE_FLOAT",ss[ss.ALAW=6]="ALAW",ss[ss.MULAW=7]="MULAW",ss[ss.EXTENSIBLE=65534]="EXTENSIBLE"}(sY||(sY={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let MY=-1/0,qY=-1/0,PY=null;"undefined"!==typeof FinalizationRegistry&&(PY=new FinalizationRegistry((ss=>{const Ms=performance.now();"video"===ss.type?(Ms-MY>=1e3&&(cM._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),MY=Ms),"undefined"!==typeof VideoFrame&&ss.data instanceof VideoFrame&&ss.data.close()):(Ms-qY>=1e3&&(cM._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),qY=Ms),"undefined"!==typeof AudioData&&ss.data instanceof AudioData&&ss.data.close())})));const aY=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(aY);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class YY{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(ss){}close(){if(this._closingPromise)return;const ss=this._connectedTrack;if(!ss)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===ss.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==ss.output.state&&"finalized"!==ss.output.state&&ss.output._muxer.onTrackClose(ss)})()}async _flushOrWaitForOngoingClose(ss){return this._closingPromise??=(async()=>{await this._flushAndClose(ss),this._closed=!0})()}}class bY extends YY{constructor(ss){if(super(),!oq.includes(ss))throw new TypeError(`Invalid video codec \'${ss}\'. Must be one of: ${oq.join(", ")}.`);this._codec=ss}}const gY=(ss,Ms)=>{if(ss.metadata.hasOnlyKeyPackets&&"key"!==Ms.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class vY extends bY{constructor(ss){super(ss)}add(ss,Ms){if(!(ss instanceof ma))throw new TypeError("packet must be an EncodedPacket.");if(ss.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==Ms&&(!Ms||"object"!==typeof Ms))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),gY(this._connectedTrack,ss),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,ss,Ms)}}class FY extends YY{constructor(ss){if(super(),!Jq.includes(ss))throw new TypeError(`Invalid audio codec \'${ss}\'. Must be one of: ${Jq.join(", ")}.`);this._codec=ss}}class zY extends YY{constructor(ss){if(super(),!iq.includes(ss))throw new TypeError(`Invalid subtitle codec \'${ss}\'. Must be one of: ${iq.join(", ")}.`);this._codec=ss}}class XY{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((ss=>oq.includes(ss)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((ss=>Jq.includes(ss)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((ss=>iq.includes(ss)))}_codecUnsupportedHint(ss){return""}_isFragmentedIsobmff(){return!1}}class dY extends XY{constructor(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!ss||"object"!==typeof ss)throw new TypeError("options must be an object.");if(void 0!==ss.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(ss.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==ss.minimumFragmentDuration&&(!XM(ss.minimumFragmentDuration)||ss.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==ss.onFtyp&&"function"!==typeof ss.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==ss.onMoov&&"function"!==typeof ss.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==ss.onMdat&&"function"!==typeof ss.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==ss.onMoof&&"function"!==typeof ss.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==ss.metadataFormat&&!["mdir","mdta","udta","auto"].includes(ss.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=ss}getSupportedTrackCounts(){const ss=2**32-1;return{video:{min:0,max:ss},audio:{min:0,max:ss},subtitle:{min:0,max:ss},total:{min:0,max:ss}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(ss){return new ha(ss,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class oY extends dY{constructor(ss){super(ss)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...oq,...Oq,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...iq]}_codecUnsupportedHint(ss){return(new OY).getSupportedCodecs().includes(ss)?" Switching to MOV will grant support for this codec.":""}}class BY extends dY{constructor(ss){super(ss)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...oq,...Oq,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...iq]}}class OY extends dY{constructor(ss){super(ss)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...oq,...Jq]}_codecUnsupportedHint(ss){return(new oY).getSupportedCodecs().includes(ss)?" Switching to MP4 will grant support for this codec.":""}}const JY=["video","audio","subtitle"];class iY{constructor(ss,Ms,qs,Ps,as){this.id=ss,this.output=Ms,this.type=qs,this.source=Ps,this.metadata=as}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(ss){if(!(ss instanceof iY))throw new TypeError("other must be an OutputTrack.");if(this===ss)return!1;const Ms=oM(this.metadata.group),qs=oM(ss.metadata.group);for(const Ps of Ms){if(this.type!==ss.type&&qs.some((ss=>Ps===ss)))return!0;if(qs.some((ss=>Ps._pairedGroups.has(ss))))return!0}return!1}}class DY extends iY{constructor(ss,Ms,qs,Ps){super(ss,Ms,"video",qs,Ps)}}class tY extends iY{constructor(ss,Ms,qs,Ps){super(ss,Ms,"audio",qs,Ps)}}class GY extends iY{constructor(ss,Ms,qs,Ps){super(ss,Ms,"subtitle",qs,Ps)}}class ZY{constructor(){this._pairedGroups=new Set}pairWith(ss){if(!(ss instanceof ZY))throw new TypeError("other must be an OutputTrackGroup.");if(this===ss)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(ss),ss._pairedGroups.add(this)}}const UY=ss=>{if(!ss||"object"!==typeof ss)throw new TypeError("metadata must be an object.");if(void 0!==ss.languageCode&&(Ms=ss.languageCode,!bM.test(Ms)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var Ms;if(void 0!==ss.name&&"string"!==typeof ss.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==ss.disposition&&(ss=>{if(!ss||"object"!==typeof ss)throw new TypeError("disposition must be an object.");if(void 0!==ss.default&&"boolean"!==typeof ss.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==ss.primary&&"boolean"!==typeof ss.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==ss.forced&&"boolean"!==typeof ss.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==ss.original&&"boolean"!==typeof ss.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==ss.commentary&&"boolean"!==typeof ss.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==ss.hearingImpaired&&"boolean"!==typeof ss.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==ss.visuallyImpaired&&"boolean"!==typeof ss.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(ss.disposition),void 0!==ss.maximumPacketCount&&(!Number.isInteger(ss.maximumPacketCount)||ss.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==ss.bitrate&&(!Number.isFinite(ss.bitrate)||ss.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==ss.averageBitrate&&(!Number.isFinite(ss.averageBitrate)||ss.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==ss.group&&!(ss.group instanceof ZY)&&(!Array.isArray(ss.group)||ss.group.some((ss=>!(ss instanceof ZY)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class QY extends BM{get target(){const ss="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(ss);const Ms=this._getRootTarget();if(FM(Ms))throw new TypeError(ss);return Ms}constructor(ss){if(super(),this.state="pending",this.defaultTrackGroup=new ZY,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new sM,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!ss||"object"!==typeof ss)throw new TypeError("options must be an object.");if(!(ss.format instanceof XY))throw new TypeError("options.format must be an OutputFormat.");if(!(ss.target instanceof Ia||ss.target instanceof Aa))throw new TypeError("options.target must be a Target or a PathedTarget.");if(ss.target instanceof Ia&&this._rememberTarget(ss.target),void 0!==ss.initTarget&&!(ss.initTarget instanceof Ia)&&"function"!==typeof ss.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==ss.onFinalize&&"function"!==typeof ss.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=ss.format,this.DX=ss.target,this._onFinalize=ss.onFinalize??null,this._initTarget=ss.initTarget??null,this._initTarget instanceof Ia&&this._rememberTarget(this._initTarget),this._muxer=ss.format._createMuxer(this)}_getTargetValidated(ss){Is(this.DX instanceof Aa);const Ms=this.DX.getTarget(ss),qs=ss=>{if(!(ss instanceof Ia))throw new TypeError("getTarget must return a Target.");return ss};return FM(Ms)?Ms.then(qs):qs(Ms)}async _getTarget(ss){Is(this.DX instanceof Aa);const Ms=await this._getTargetValidated(ss);return this._emit("target",{target:Ms,request:ss,isRoot:ss.isRoot}),"canceled"===this.state?await Ms._close():this._rememberTarget(Ms),Ms}_rememberTarget(ss){this._unfinalizedTargets.add(ss),ss.on("finalized",(()=>this._unfinalizedTargets.delete(ss)),{once:!0})}async _getInitTarget(){if(Is(null!==this._initTarget),this._initTarget instanceof Ia)return this._initTarget;const ss=await this._initTarget();return"canceled"===this.state?await ss._close():this._rememberTarget(ss),ss}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.DX instanceof Ia)return this._emit("target",{target:this.DX,request:null,isRoot:!0}),this._rootTarget=this.DX,this.DX;const ss={path:this.DX.rootPath,isRoot:!0,mimeType:this.format.mimeType},Ms=this._getTargetValidated(ss),qs=Ms=>("canceled"===this.state?Ms._close():this._rememberTarget(Ms),this._emit("target",{target:Ms,request:ss,isRoot:!0}),this._rootTarget=Ms,Ms);return FM(Ms)?this._rootTargetPromise=Ms.then(qs):qs(Ms)}_getRootWriter(ss){return this._rootWriterPromise??=(async()=>{const Ms=await this._getRootTarget(),qs=new na(Ms,"boolean"===typeof ss?ss:ss(Ms));return qs.start(),qs})()}addVideoTrack(ss){let Ms=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ss instanceof bY))throw new TypeError("source must be a VideoSource.");if(UY(Ms),void 0!==Ms.rotation&&![0,90,180,270].includes(Ms.rotation))throw new TypeError(`Invalid video rotation: ${Ms.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==Ms.flip&&"boolean"!==typeof Ms.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==Ms.transformationMatrix&&(!Array.isArray(Ms.transformationMatrix)||9!==Ms.transformationMatrix.length||!Ms.transformationMatrix.every((ss=>Number.isFinite(ss)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==Ms.frameRate&&(!Number.isFinite(Ms.frameRate)||Ms.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${Ms.frameRate}. Must be a positive number.`);if(void 0!==Ms.hasOnlyKeyPackets&&"boolean"!==typeof Ms.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==Ms.canBeTransparent&&"boolean"!==typeof Ms.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==Ms.decoderConfig&&Kq({decoderConfig:Ms.decoderConfig},ss._codec),void 0!==Ms.primingPacket){if(!(Ms.primingPacket instanceof ma))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Ms.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const qs={...Ms};return qs.group??=this.defaultTrackGroup,this._addTrack(new DY(this.tracks.length+1,this,ss,qs))}addAudioTrack(ss){let Ms=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ss instanceof FY))throw new TypeError("source must be an AudioSource.");if(UY(Ms),void 0!==Ms.decoderConfig&&Iq({decoderConfig:Ms.decoderConfig},ss._codec),void 0!==Ms.primingPacket){if(!(Ms.primingPacket instanceof ma))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Ms.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const qs={...Ms};return qs.group??=this.defaultTrackGroup,this._addTrack(new tY(this.tracks.length+1,this,ss,qs))}addSubtitleTrack(ss){let Ms=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ss instanceof zY))throw new TypeError("source must be a SubtitleSource.");UY(Ms);const qs={...Ms};return qs.group??=this.defaultTrackGroup,this._addTrack(new GY(this.tracks.length+1,this,ss,qs))}setMetadataTags(ss){if((ss=>{if(!ss||"object"!==typeof ss)throw new TypeError("tags must be an object.");if(void 0!==ss.title&&"string"!==typeof ss.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==ss.description&&"string"!==typeof ss.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==ss.artist&&"string"!==typeof ss.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==ss.album&&"string"!==typeof ss.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==ss.albumArtist&&"string"!==typeof ss.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==ss.trackNumber&&(!Number.isInteger(ss.trackNumber)||ss.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==ss.tracksTotal&&(!Number.isInteger(ss.tracksTotal)||ss.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==ss.discNumber&&(!Number.isInteger(ss.discNumber)||ss.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==ss.discsTotal&&(!Number.isInteger(ss.discsTotal)||ss.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==ss.genre&&"string"!==typeof ss.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==ss.date&&(!(ss.date instanceof Date)||Number.isNaN(ss.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==ss.beatsPerMinute&&(!Number.isInteger(ss.beatsPerMinute)||ss.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==ss.lyrics&&"string"!==typeof ss.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==ss.images){if(!Array.isArray(ss.images))throw new TypeError("tags.images, when provided, must be an array.");for(const Ms of ss.images){if(!Ms||"object"!==typeof Ms)throw new TypeError("Each image in tags.images must be an object.");if(!(Ms.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof Ms.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(Ms.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==ss.comment&&"string"!==typeof ss.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==ss.raw){if(!ss.raw||"object"!==typeof ss.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const Ms of Object.values(ss.raw))if(null!==Ms&&"string"!==typeof Ms&&(!Array.isArray(Ms)||!Ms.every((ss=>"string"===typeof ss)))&&!(Ms instanceof Uint8Array)&&!(Ms instanceof JM)&&!(Ms instanceof iM)&&!OM(Ms))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(ss),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=ss}_addTrack(ss){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(ss.source._connectedTrack)throw new Error("Source is already used for a track.");const Ms=this.format.getSupportedTrackCounts(),qs=this.tracks.reduce(((Ms,qs)=>Ms+(qs.type===ss.type?1:0)),0),Ps=Ms[ss.type].max;if(qs===Ps)throw new Error(0===Ps?`${this.format._name} does not support ${ss.type} tracks.`:`${this.format._name} does not support more than ${Ps} ${ss.type} track`+(1===Ps?"":"s")+".");const as=Ms.total.max;if(this.tracks.length===as)throw new Error(`${this.format._name} does not support more than ${as} tracks`+(1===as?"":"s")+" in total.");if(ss.isVideoTrack()){const Ms=this.format.getSupportedVideoCodecs();if(0===Ms.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(ss.source._codec));if(!Ms.includes(ss.source._codec))throw new Error(`Codec \'${ss.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${Ms.map((ss=>`\'${ss}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ss.source._codec))}else if(ss.isAudioTrack()){const Ms=this.format.getSupportedAudioCodecs();if(0===Ms.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(ss.source._codec));if(!Ms.includes(ss.source._codec))throw new Error(`Codec \'${ss.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Ms.map((ss=>`\'${ss}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ss.source._codec))}else if(ss.isSubtitleTrack()){const Ms=this.format.getSupportedSubtitleCodecs();if(0===Ms.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(ss.source._codec));if(!Ms.includes(ss.source._codec))throw new Error(`Codec \'${ss.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Ms.map((ss=>`\'${ss}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ss.source._codec))}return this.tracks.push(ss),ss.source._connectedTrack=ss,ss}hasEnoughTracks(){const ss=this.format.getSupportedTrackCounts();for(const qs of JY){if(this.tracks.reduce(((ss,Ms)=>ss+(Ms.type===qs?1:0)),0)<ss[qs].min)return!1}const Ms=ss.total.min;return!(this.tracks.length<Ms)}async start(){const ss=this.format.getSupportedTrackCounts();for(const qs of JY){const Ms=this.tracks.reduce(((ss,Ms)=>ss+(Ms.type===qs?1:0)),0),Ps=ss[qs].min;if(Ms<Ps)throw new Error(Ps===ss[qs].max?`${this.format._name} requires exactly ${Ps} ${qs} track${1===Ps?"":"s"}.`:`${this.format._name} requires at least ${Ps} ${qs} track${1===Ps?"":"s"}.`)}const Ms=ss.total.min;if(this.tracks.length<Ms)throw new Error(Ms===ss.total.max?`${this.format._name} requires exactly ${Ms} track`+(1===Ms?"":"s")+".":`${this.format._name} requires at least ${Ms} track`+(1===Ms?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(cM._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const ss=this._mutex.acquire();try{await this._muxer.start();const ss=this.tracks.map((ss=>ss.source._start()));await Promise.all(ss)}finally{(await ss)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const ss=await this._mutex.acquire();try{const ss=this.tracks.map((ss=>ss.source._flushOrWaitForOngoingClose(!0)));await Promise.all(ss),await Promise.all([...this._unfinalizedTargets].map((ss=>ss._close()))),this._unfinalizedTargets.clear()}finally{ss()}})():void("finalized"===this.state&&cM._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(cM._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const ss=await this._mutex.acquire();try{const ss=this.tracks.map((ss=>ss.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(ss),await this._muxer.finalize(),this._rootWriterPromise){const ss=await this._rootWriterPromise;ss.finalized||(await ss.flush(),await ss.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(Ms){throw this.state="canceled",Ms}finally{await Promise.all([...this._unfinalizedTargets].map((ss=>ss._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),ss()}})()}}class WY{constructor(ss,Ms,qs,Ps,as){this.frameDurationS=qs,this.onFragment=as,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=Ms,this.lastTimestampUs=Ms;const Ys=ss=>{this.boxes.push(ss)};this.output=new QY({format:new oY({fastStart:"fragmented",minimumFragmentDuration:Ps,onFtyp:Ys,onMoov:Ys,onMoof:Ys,onMdat:ss=>{Ys(ss),this.fragmentDone()}}),target:new Ta}),this.source=new vY(ss),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(ss,Ms){const qs=new Uint8Array(ss.byteLength);ss.copyTo(qs),this.addData(qs,ss.type,ss.timestamp,Ms)}addData(ss,Ms,qs,Ps){const as=new ma(ss,Ms,(qs-this.firstTimestampUs)/1e6,this.frameDurationS),Ys=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,qs),this.pending=this.pending.then((()=>(this.addingTimestampUs=qs,this.source.add(as,Ys?{decoderConfig:Ps}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var ss;const Ms=EY(this.boxes);this.boxes=[],this.onFragment({bytes:Ms,endUs:null!==(ss=this.addingTimestampUs)&&void 0!==ss?ss:this.lastTimestampUs+1e6*this.frameDurationS})}}function EY(ss){const Ms=new Uint8Array(ss.reduce(((ss,Ms)=>ss+Ms.byteLength),0));let qs=0;for(const Ps of ss)Ms.set(Ps,qs),qs+=Ps.byteLength;return Ms}class cY{constructor(ss,Ms,qs,Ps){this.plan=ss,this.emit=qs,this.onSlotsLow=Ps,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=Ms}get partCount(){return this.nextIndex}addFragment(ss){let{bytes:Ms,endUs:qs}=ss;this.pendingBytes>0&&this.pendingBytes+Ms.byteLength>this.plan.maxBytes&&this.emitPending();let Ps=0;for(;Ms.byteLength-Ps>this.plan.maxBytes-this.pendingBytes;){const ss=this.plan.maxBytes-this.pendingBytes;this.hold(Ms.subarray(Ps,Ps+ss)),Ps+=ss,this.emitPending()}this.hold(Ms.subarray(Ps)),this.completeUntilUs=qs,qs-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(ss){this.pending.push(ss),this.pendingBytes+=ss.byteLength}emitPending(){var ss;const Ms=EY(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(ss=this.completeUntilUs)&&void 0!==ss?ss:this.partStartUs,this.emit({index:this.nextIndex++,bytes:Ms,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class SY{constructor(ss,Ms,qs,Ps){let as=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,Ys=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=ss,this.partPlan=Ms,this.post=qs,this.onSegmentEncoded=Ps,this.journal=as,this.onMuxFailed=Ys,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(ss){const Ms=ns()-ss;(Ms<this.epochOffsetMs||Ms-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=Ms)}recordingMs(ss){return ss/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(ss){const Ms=null===this.segment?0:(ss-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||Ms>=this.segmentDurationMs))&&(this.pendingCutUs=ss);const qs=this.keyFrameMissed||this.pendingCutUs===ss;return this.cutRequested=!1,this.keyFrameMissed=!1,qs}onChunk(ss,Ms,qs){if(null!==Ms&&void 0!==Ms&&Ms.decoderConfig&&(this.decoderConfig=Ms.decoderConfig),null!==this.pendingCutUs&&ss.timestamp>=this.pendingCutUs){if("key"!==ss.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(ss.timestamp,qs),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const Ps=this.segment;if(null===Ps.journalHeader)return Ps.mp4.add(ss,this.decoderConfig),ss.byteLength;const as=new Uint8Array(ss.byteLength);return ss.copyTo(as),Ps.mp4.addData(as,ss.type,ss.timestamp,this.decoderConfig),Ps.chunkTimestampsUs.push(ss.timestamp),Ps.unjournaled.push({recordingId:Ps.journalHeader.recordingId,segmentId:Ps.journalId,index:Ps.chunkCount++,timestampUs:ss.timestamp,key:"key"===ss.type,data:as}),performance.now()-Ps.lastJournalMs>=250&&this.journalChunks(Ps),ss.byteLength}openSegment(ss,Ms){const qs=this.nextJournalId++,Ps=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:qs,containerCodec:Ms.containerCodec,codec:Ms.codec,width:Ms.width,height:Ms.height,fps:Ms.fps,decoderConfig:this.decoderConfig,firstTimestampUs:ss,epochOffsetMs:this.epochOffsetMs}:null,as=[],Ys=new cY(this.partPlan,ss,(Ys=>{this.postPart(qs,Ms,ss,Ys,null===Ps?null:as)}),(()=>{var ss;(null===(ss=this.segment)||void 0===ss?void 0:ss.journalId)===qs&&this.requestCut()})),bs=this.partPlan.keyframeIntervalMs/1e3*.9,gs=new WY(Ms.containerCodec,ss,1/Ms.fps,bs,(ss=>{Ys.addFragment(ss)}));return this.post({type:"videoSegmentOpened",journalId:qs}),{mp4:gs,parts:Ys,format:Ms,journalId:qs,journalHeader:Ps,unjournaled:[],chunkTimestampsUs:as,chunkCount:0,lastJournalMs:performance.now()}}postPart(ss,Ms,qs,Ps,as){const{width:Ys,height:bs,codec:gs,fps:vs}=Ms,{startMs:Fs}=function(ss,Ms,qs,Ps){const as=ss/1e3+qs;return{startMs:as,endMs:as+Ms/1e3+1e3/Ps}}(qs,0,this.epochOffsetMs,vs),{completeUntilUs:zs}=Ps,Xs=null===zs?Fs:this.recordingMs(zs),ds=Ps.bytes.buffer,os=null===as||null===zs?null:function(ss,Ms){let qs=0,Ps=ss.length;for(;qs<Ps;){const as=qs+Ps>>1;ss[as]<Ms?qs=as+1:Ps=as}return qs}(as,zs);this.post({type:"videoPart",journalId:ss,index:Ps.index,bytes:ds,meta:{startMs:Fs,endMs:Xs,width:Ys,height:bs,codec:gs},completeUntilUs:zs,completeUntilIndex:os},[ds])}journalChunks(ss){const Ms=ss.journalHeader;null!==this.journal&&null!==Ms&&0!==ss.unjournaled.length&&(Ms.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...Ms},ss.unjournaled),ss.unjournaled=[],ss.lastJournalMs=performance.now())}closeSegment(ss){const Ms=this.segment;this.segment=null,this.pendingCutUs=null,null!==Ms&&(ss&&this.onSegmentEncoded(),this.journalChunks(Ms),this.finishing=this.finishing.then((async()=>{let ss=null;try{await Ms.mp4.finish()}catch(qs){ss=qs}Ms.parts.finish(),this.post({type:"videoSegmentClosed",journalId:Ms.journalId,parts:Ms.parts.partCount}),null!==ss&&(console.error("Failed to finish a session replay video segment.",ss),this.onMuxFailed(ss instanceof Error?ss.message:String(ss)))})).catch((ss=>{console.error("Failed to close a session replay video segment.",ss)})))}whenFinished(){return this.finishing}}function pY(ss,Ms){return null!==ss&&Ms>=ss}class HY{constructor(ss,Ms,qs,Ps,as){let Ys=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=ss,this.cssSize=qs,this.post=Ps,this.encoderPreference=as,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new Ws,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new os(function(ss){const Ms=Xs.map((Ms=>ds(ss,Ms)));let qs=Ms.length-1;for(;qs>0&&Ms[qs].maxFps===Ms[qs-1].maxFps&&Ms[qs].maxMacroblocks===Ms[qs-1].maxMacroblocks;)qs--;return qs}(ss)),this.limiter=new ts(ss.maxFps),this.captureFps=ss.maxFps,this.segmenter=new SY(ss.segmentDurationMs,Ms,Ps,(()=>{this.encoderFailures=0}),Ys,(ss=>{this.stopVideo(`Muxer failed: ${ss}`)})),this.still=new ps(Ps),this.stats=this.emptyStats()}handleFrame(ss,Ms,qs){const Ps=performance.now();try{this.stats.deliveredFrames++;const as=ss.timestamp/1e3;if(this.segmenter.noteFrameArrival(as),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(as))return void this.stats.droppedForFpsCap++;if(this.still.offer(ss,this.segmenter.recordingMs(ss.timestamp)),null===qs)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(Ms),this.noteCaptureFps(qs,Ps),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(pY(this.rebuildDueMs,Ps)||pY(this.fpsRebuildDueMs,Ps)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=pY(this.rebuildDueMs,Ps)?null:this.rebuildDueMs,this.fpsRebuildDueMs=pY(this.fpsRebuildDueMs,Ps)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,ss)}finally{ss.close();const Ms=performance.now()-Ps;this.stats.workerBusyMs+=Ms,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,Ms),this.maybePostStats(Ps)}}resize(ss){0!==ss.width&&0!==ss.height&&(this.cssSize=ss,this.scheduleRebuildIfSizeChanged())}updateHealth(ss,Ms){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const qs=this.quality.getLevelIndex(),Ps=this.levelLimits().maxMacroblocks,as=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:ss,pingMs:Ms});if(this.backpressureDropsSinceHealth=0,as){const{maxFps:ss,maxMacroblocks:Ms}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:ss,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(ss),this.quality.getLevelIndex()<qs?this.rebuildDueMs=performance.now()+2e3:(null===this.active||Ms!==Ps||ss<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(ss){return this.hidden=ss,ss?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(ss){this.suspended=!0;const Ms=this.operations.then(ss).catch((ss=>{console.error("Session replay encoder operation failed.",ss)})).finally((()=>{this.operations===Ms&&(this.suspended=!1)}));return this.operations=Ms,Ms}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var ss;null===(ss=this.active)||void 0===ss||ss.encoder.close(),this.active=null}async drainAndCloseSegment(){const ss=this.active;null===ss||await async function(ss,Ms){let qs;const Ps=new Promise((ss=>{qs=setTimeout((()=>{ss(!1)}),Ms)}));try{return await Promise.race([ss.then((()=>!0)),Ps])}finally{clearTimeout(qs)}}(ss.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(ss,"flush timed out")}encode(ss,Ms){const qs=this.segmenter.needsKeyFrame(Ms.timestamp)||Ms.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;qs&&(this.lastKeyframeUs=Ms.timestamp);const Ps=this.scaleToEncoder(ss,Ms);try{ss.encoder.encode(Ps,{keyFrame:qs})}catch(as){return void(as instanceof DOMException&&("InvalidStateError"===as.name||"EncodingError"===as.name)?this.failEncoder(ss,as.message):++this.refusedFrames>=30?this.failEncoder(ss,`refused 30 frames in a row: ${String(as)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",as))}finally{Ps!==Ms&&Ps.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(ss,Ms){let qs=Ms;if(!this.scalerFailed)try{qs=this.scaler.scale(Ms,ss.size)}catch(Ps){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",Ps)}return qs.displayWidth===ss.size.width&&qs.displayHeight===ss.size.height||(ss.sentMismatchedFrame=!0),qs}onEncoderOutput(ss,Ms,qs){const Ps=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(ss,Ms,{containerCodec:qs.candidate.containerCodec,codec:qs.candidate.config.codec,width:qs.size.width,height:qs.size.height,fps:qs.fps}),this.stats.workerBusyMs+=performance.now()-Ps}noteBackingSize(ss){null!==this.backingSize&&Bs(this.backingSize,ss)||(this.backingSize=ss,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(ss,Ms){this.captureFps=ss,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=Ms+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(ss){return!Bs(ss.size,this.targetSize())||ss.maxMacroblocks!==this.levelLimits().maxMacroblocks||ss.fps!==this.encodeFps()}targetSize(){var ss;return function(ss,Ms,qs){const Ps=Ms.width*Ms.height<ss.width*ss.height?Ms:ss;let as=Os(Math.max(Ps.width,64)),Ys=Os(Math.max(Ps.height,64));if(is({width:as,height:Ys})>qs){const ss=as,Ms=Ys;for(as=Os(as*Math.sqrt(16*qs*16/(as*Ys))),Ys=Os(as*Ms/ss);is({width:as,height:Ys})>qs;)as-=2,Ys=Os(as*Ms/ss)}return{width:as,height:Ys}}(this.cssSize,null!==(ss=this.backingSize)&&void 0!==ss?ss:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||Bs(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const ss=performance.now(),Ms=this.encodeFps(),qs=this.targetSize(),{maxMacroblocks:Ps}=this.levelLimits(),as=Ps/this.config.maxMacroblocks,Ys=function(ss){const Ms={width:ss.width,height:ss.height,bitrate:ss.bitrate,framerate:ss.maxFps},qs=[],Ps=[ss.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],as=ss.preferQualityLatency?Qs:Us;for(const Ys of Ps)for(const ss of Gs)for(const Ps of Zs)for(const bs of as)qs.push({config:{...Ms,codec:ss,hardwareAcceleration:Ys,bitrateMode:Ps,latencyMode:bs,avc:{format:"avc"}},containerCodec:"avc"});return qs.push({config:{...Ms,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),qs}({...qs,bitrate:Math.round(Ds(this.config,qs,as)*Ms/this.config.maxFps),maxFps:Ms,...this.encoderPreference});let bs=null,gs=0;for(let Xs=this.firstViableCandidate;Xs<Ys.length&&null===bs;Xs++){const ss=await VideoEncoder.isConfigSupported(Ys[Xs].config).catch((ss=>(console.warn("VideoEncoder.isConfigSupported threw.",Ys[Xs].config,ss),null)));null!==ss&&void 0!==ss&&ss.supported&&(bs=Ys[Xs],gs=Xs,this.firstViableCandidate=Xs)}if(null===bs)return void this.markUnavailable(`No supported encoder config at ${qs.width}x${qs.height}`);const vs=new VideoEncoder({output:(ss,Ms)=>{this.onEncoderOutput(ss,Ms,Fs)},error:ss=>{this.failEncoder(Fs,ss.message)}}),Fs={encoder:vs,candidates:Ys,candidateIndex:gs,candidate:bs,size:qs,fps:Ms,maxMacroblocks:Ps,sentMismatchedFrame:!1};this.active=Fs,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=pY(this.rebuildDueMs,ss)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{vs.configure(bs.config)}catch(zs){return void this.failEncoder(Fs,zs instanceof Error?zs.message:String(zs))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return ds(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(ss,Ms){console.error("Session replay encoder failed.",ss.candidate.config,Ms),this.active===ss&&(this.active=null,"closed"!==ss.encoder.state&&ss.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(ss,Ms,qs){var Ps;let as=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const Ys=null===(Ps=ss[Ms])||void 0===Ps?void 0:Ps.config.hardwareAcceleration;if(!("prefer-hardware"===Ys&&qs||"no-preference"!==Ys&&as))return Ms+1;for(let bs=Ms+1;bs<ss.length;bs++)if(ss[bs].config.hardwareAcceleration!==Ys)return bs;return ss.length}(ss.candidates,ss.candidateIndex,ss.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${Ms}`))}stopVideo(ss){if(this.unavailable)return;const Ms=this.active;this.active=null,null!==Ms&&"closed"!==Ms.encoder.state&&Ms.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(ss)}markUnavailable(ss){console.warn(`Session replay video stopped: ${ss}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:ss})}))}maybePostStats(ss){var Ms,qs,Ps,as;const Ys=ss-this.statsWindowStartMs;if(Ys<5e3)return;const bs=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:Ys,qualityLevel:this.quality.getLevelIndex(),codec:null!==(Ms=null===bs||void 0===bs?void 0:bs.candidate.config.codec)&&void 0!==Ms?Ms:null,hardwareAcceleration:null!==(qs=null===bs||void 0===bs?void 0:bs.candidate.config.hardwareAcceleration)&&void 0!==qs?qs:null,encodeWidth:null!==(Ps=null===bs||void 0===bs?void 0:bs.size.width)&&void 0!==Ps?Ps:0,encodeHeight:null!==(as=null===bs||void 0===bs?void 0:bs.size.height)&&void 0!==as?as:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=ss}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let KY=null,nY=0;function IY(ss){let Ms=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(ss,{transfer:Ms})}self.onmessage=ss=>{const Ms=ss.data;switch(Ms.type){case"init":KY=new HY(Ms.videoConfig,Ms.partPlan,Ms.cssSize,IY,Ms.encoderPreference,Ms.journalRecordingId&&Fs.supported?{recordingId:Ms.journalRecordingId,journal:new Fs}:null);break;case"frame":if(null===KY){console.warn("Session replay video worker got a frame before its pipeline started"),Ms.image.close();break}!function(ss,Ms,qs,Ps,as){if(Ms instanceof VideoFrame)return void ss.handleFrame(Ms,Ps,as);let Ys;try{Ys=new VideoFrame(Ms,{timestamp:qs})}catch(bs){return 0===nY++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",bs),void(30===nY&&ss.stopVideo(`Bitmap frames keep failing: ${bs instanceof Error?bs.message:String(bs)}`))}finally{Ms.close()}nY=0,ss.handleFrame(Ys,Ps,as)}(KY,Ms.image,Ms.timestampUs,Ms.nX,Ms.captureFps);break;case"resize":KY.resize(Ms.cssSize);break;case"health":KY.updateHealth(Ms.gameFps,Ms.pingMs);break;case"hidden":KY.setHidden(Ms.hidden);break;case"flush":KY.flushSegment();break;case"cut":KY.cutAtNextFrame();break;case"gameJoined":KY.gameJoined()}}})();', "Worker", void 0, qs.p + "sessionReplayVideo.worker.aa66185f.worker.js")
    }

    function dM(ss) {
      return Math.max(2, 2 * Math.floor(ss / 2))
    }

    function oM(ss) {
      return Math.ceil(ss.width / 16) * Math.ceil(ss.height / 16)
    }
    class BM {
      constructor(ss) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / ss
      }
      setMaxFps(ss) {
        const Ms = 1e3 / ss;
        this.nextDueMs += Ms - this.intervalMs, this.intervalMs = Ms
      }
      shouldKeep(ss) {
        return !(ss < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = ss - this.nextDueMs > this.intervalMs ? ss + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class OM {
      constructor(ss, Ms, qs) {
        this.budgetMsPerSecond = ss, this.minFps = Ms, this.smoothedCostMs = qs
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(ss) {
        const Ms = this.paused ? .5 : .05;
        this.smoothedCostMs += (ss - this.smoothedCostMs) * Ms
      }
      maxFps(ss) {
        return this.paused ? .1 : Math.min(ss, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class JM {
      static isSupported() {
        const ss = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== ss && "requestFrame" in ss.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(ss, Ms, qs) {
        this.onFrame = Ms, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = ss.captureStream(0);
        const Ps = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in Ps ? Ps : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(qs), this.video.requestVideoFrameCallback(this.onVideoFrame)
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
    class iM {
      constructor(ss, Ms, qs, Ps, as) {
        this.worker = ss, this.grab = Ps, this.events = as, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = qs.msPerSecond, this.frameCostFloorMs = qs.frameCostFloorMs, this.budget = new OM(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = Ms, this.captureFps = this.budgetedFps(), this.frameLimiter = new BM(this.captureFps)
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
          const Ms = new JM(ss.canvas, (ss => {
            this.onStreamFrame(ss)
          }), (ss => {
            this.stream === Ms && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${ss instanceof Error?ss.message:String(ss)}`))
          }));
          this.stream = Ms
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
          Ms = this.render;
        if (null === Ms) return;
        const qs = performance.now();
        if (null !== this.pendingGrab) {
          if (qs - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(ss)) return;
        const Ps = {
          startMs: qs,
          timestampUs: Math.round(1e3 * ss),
          nX: {
            width: Ms.canvas.width,
            height: Ms.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, Ps) : "bitmap" === this.grab.path ? this.grabBitmap(Ms.canvas, Ps) : this.grabVideoFrame(Ms.canvas, Ps)
      }
      requestStreamFrame(ss, Ms) {
        this.pendingGrab = Ms;
        try {
          ss.request()
        } catch (qs) {
          return this.pendingGrab = null, void this.grabFailed(qs)
        }
        Ms.syncMs = performance.now() - Ms.startMs
      }
      grabVideoFrame(ss, Ms) {
        let qs;
        try {
          qs = new VideoFrame(ss, {
            timestamp: Ms.timestampUs
          })
        } catch (Ps) {
          return void this.grabFailed(Ps)
        }
        this.deliver(qs, Ms), this.recordCost(Math.max(2 * (performance.now() - Ms.startMs), this.frameCostFloorMs))
      }
      grabBitmap(ss, Ms) {
        const qs = this.grab.cssSize(),
          Ps = function(ss, Ms, qs) {
            const Ps = Ms.width * Ms.height < ss.width * ss.height ? Ms : ss;
            let as = dM(Math.max(Ps.width, 64)),
              Ys = dM(Math.max(Ps.height, 64));
            if (oM({
                width: as,
                height: Ys
              }) > qs) {
              const ss = as,
                Ms = Ys;
              for (as = dM(as * Math.sqrt(16 * qs * 16 / (as * Ys))), Ys = dM(as * Ms / ss); oM({
                  width: as,
                  height: Ys
                }) > qs;) as -= 2, Ys = dM(as * Ms / ss)
            }
            return {
              width: as,
              height: Ys
            }
          }(0 === qs.width ? Ms.nX : qs, Ms.nX, this.grab.maxMacroblocks);
        this.pendingGrab = Ms, createImageBitmap(ss, {
          resizeWidth: Ps.width,
          resizeHeight: Ps.height,
          resizeQuality: "low"
        }).then((ss => {
          this.pendingGrab === Ms ? (this.pendingGrab = null, this.deliverMeasured(ss, Ms)) : ss.close()
        }), (ss => {
          this.pendingGrab === Ms && (this.pendingGrab = null, this.grabFailed(ss))
        })), Ms.syncMs = performance.now() - Ms.startMs
      }
      onStreamFrame(ss) {
        const Ms = this.pendingGrab;
        if (null === Ms) return;
        this.pendingGrab = null;
        const qs = performance.now();
        let Ps;
        try {
          Ps = new VideoFrame(ss, {
            timestamp: Ms.timestampUs
          })
        } catch (as) {
          return void this.grabFailed(as)
        }
        Ms.syncMs += performance.now() - qs, this.deliverMeasured(Ps, Ms)
      }
      deliverMeasured(ss, Ms) {
        const qs = performance.now();
        this.deliver(ss, Ms), this.recordCost(Math.max(Ms.syncMs + performance.now() - qs, this.frameCostFloorMs))
      }
      deliver(ss, Ms) {
        const qs = {
          type: "frame",
          image: ss,
          timestampUs: Ms.timestampUs,
          nX: Ms.nX,
          captureFps: Ms.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(qs, [ss])
        } catch (Ps) {
          return ss.close(), void this.grabFailed(Ps)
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
        const Ms = this.budgetMsPerSecond > 0 && this.budget.paused;
        Ms !== this.paused && (this.paused = Ms, this.events.pausedChanged(Ms, this.budget.averageCostMs), Ms && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var DM = qs(1576);
    class tM {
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
        const Ms = (0, DM.Z)().gameRender();
        if (null === Ms || Ms.canvas === this.canvas) return Ms;
        const qs = null !== this.canvas;
        return this.canvas = Ms.canvas, this.observe(Ms.canvas, null !== (ss = Ms.contextEvents) && void 0 !== ss ? ss : Ms.canvas), qs ? this.events.onCanvasSwapped(Ms) : this.events.onFirstCanvas(Ms), Ms
      }
      stop() {
        var ss, Ms;
        null === (ss = this.resizeObserver) || void 0 === ss || ss.disconnect(), null === (Ms = this.listeners) || void 0 === Ms || Ms.abort()
      }
      observe(ss, Ms) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: qs
        } = this.listeners;
        Ms.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: qs
        }), Ms.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: qs
        });
        const Ps = ss.getBoundingClientRect();
        this.size = {
          width: Math.round(Ps.width),
          height: Math.round(Ps.height)
        }, this.resizeObserver = new ResizeObserver((ss => {
          const Ms = ss[ss.length - 1].contentRect,
            qs = {
              width: Math.round(Ms.width),
              height: Math.round(Ms.height)
            };
          0 !== qs.width && 0 !== qs.height && (this.size = qs, this.events.onResized(qs))
        })), this.resizeObserver.observe(ss)
      }
    }
    const GM = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      ZM = 12e4;
    class UM extends Error {
      constructor(ss, Ms) {
        super(Ms), this.reason = ss
      }
    }
    class QM {
      constructor(ss, Ms, qs, Ps, as) {
        this.access = ss, this.uploadToken = Ms, this.transport = qs, this.callbacks = Ps, this.options = as, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      open(ss, Ms) {
        this.segments.set(ss, {
          journalId: ss,
          sequence: Ms,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(ss, Ms) {
        const qs = this.segments.get(ss);
        if (void 0 !== qs) {
          qs.parts.push(Ms), qs.bytes += Ms.bytes.byteLength, !qs.cut && null === qs.totalParts && qs.bytes > this.options.maxHeldBytes / 2 && (qs.cut = !0, this.callbacks.cut());
          for (const ss of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(ss, "byteCap"), this.downUntilMs = this.options.nowMs() + ZM
          }
          this.pump()
        }
      }
      close(ss, Ms) {
        const qs = this.segments.get(ss);
        void 0 !== qs && (qs.totalParts = Ms, this.pump())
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
        for (const Ms of this.segments.values()) ss += Ms.bytes;
        return ss
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let Ms = this.nextWork(); null !== Ms; Ms = this.nextWork()) try {
            await this.advance(Ms)
          } catch (ss) {
            const qs = ss instanceof UM ? ss.reason : "unreachable",
              Ps = "unreachable" === qs || "refused" === qs;
            console.warn(`Session replay part joiner failed on video segment ${Ms.sequence}; uploading ${Ps?"every held segment":"it"} straight to storage.`, ss), "unreachable" === qs && (this.downUntilMs = this.options.nowMs() + ZM);
            for (const as of Ps ? [...this.segments.values()] : [Ms]) this.handBack(as, qs)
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
        for (let Ms = 0; this.owns(ss.journalId); Ms++) {
          const qs = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: ss.sequence,
            parts: ss.parts.length
          })));
          if (!this.owns(ss.journalId)) return;
          if ("stored" === qs.outcome && qs.stored.parts === ss.parts.length) return this.segments.delete(ss.journalId), void this.callbacks.stored(ss.journalId, ss.sequence, qs.stored);
          if ("missing" !== qs.outcome || Ms >= 2) throw this.failure(qs);
          for (const Ms of qs.parts) {
            if (!this.owns(ss.journalId)) return;
            const qs = ss.parts[Ms];
            if (void 0 === qs) throw new UM("missing", `the joiner asked for part ${Ms} of ${ss.parts.length}`);
            this.expectHeld(await this.sendPart(ss, qs))
          }
        }
      }
      sendPart(ss, Ms) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: ss.sequence,
          index: Ms.index,
          meta: {
            ...Ms.meta,
            startMs: Math.round(Ms.meta.startMs),
            endMs: Math.round(Ms.meta.endMs)
          },
          completeUntilUs: Ms.completeUntilUs
        }, Ms.bytes)))
      }
      expectHeld(ss) {
        if ("buffered" !== ss.outcome) throw this.failure(ss)
      }
      failure(ss) {
        if ("refused" === ss.outcome) return this.refused = !0, new UM("refused", `refused: ${ss.reason}`);
        const Ms = "stored" === ss.outcome ? "shortStored" : "missing" === ss.outcome ? "missing" : "closed";
        return new UM(Ms, `answered ${ss.outcome}`)
      }
      async request(ss) {
        for (let qs = 1;; qs++) {
          try {
            return await ss()
          } catch (Ms) {
            if (qs >= 3) throw Ms
          }
          await this.options.wait(1e3 * 2 ** (qs - 1))
        }
      }
      handBack(ss, Ms) {
        this.segments.delete(ss.journalId) && (this.stats.handBacks[Ms]++, this.callbacks.handBack(ss.journalId, ss.sequence, ss.parts, ss.totalParts))
      }
    }
    const WM = Is.d;
    class EM {
      constructor(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = ss, this.uploadToken = Ms, this.nextTelemetrySequence = qs, this.queuedDomAfter = Ps, this.nowMs = as, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(ss, Ms, qs, Ps, as) {
        const Ys = this.segment(ss, Ms, qs, Ps);
        if (void 0 === as) return void this.request(Ys, 0);
        const bs = as.then((() => {
          this.stopped || this.segments.get(SM(ss, Ms)) !== Ys || Ys.requested || this.request(Ys, 0), this.videoDue === bs && (this.videoDue = null)
        }));
        this.videoDue = bs
      }
      async takeDom(ss) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, ss);
        const Ms = this.dom;
        if ((null === Ms || void 0 === Ms ? void 0 : Ms.sequence) !== ss) return;
        this.dom = null;
        const qs = await Ms.upload;
        return void 0 !== qs && cM(qs, this.nowMs()) ? qs.upload : void 0
      }
      async get(ss, Ms, qs, Ps, as) {
        const Ys = this.segment(ss, Ms, qs, as),
          bs = Ys.requests.find((ss => Ps >= ss.first && Ps < ss.end));
        if (void 0 === this.valid(Ys, Ps) && void 0 !== bs) {
          const ss = await bs.answer.catch((() => null));
          if (null !== ss && "rejected" in ss) return ss
        }
        let gs = this.valid(Ys, Ps);
        if (void 0 === gs) {
          const ss = await this.request(Ys, Ps).answer;
          if ("rejected" in ss) return ss;
          gs = ss[0]
        }
        return gs
      }
      takeTelemetry(ss) {
        const Ms = this.telemetry;
        if ((null === Ms || void 0 === Ms ? void 0 : Ms.sequence) === ss) return this.telemetry = null, cM(Ms.fb, this.nowMs()) ? Ms.fb.target : void 0
      }
      peek(ss, Ms, qs) {
        const Ps = this.segments.get(SM(ss, Ms));
        return void 0 === Ps ? void 0 : this.valid(Ps, qs)
      }
      expire(ss, Ms, qs) {
        const Ps = this.segments.get(SM(ss, Ms)),
          as = null === Ps || void 0 === Ps ? void 0 : Ps.fb.get(qs);
        if (void 0 !== Ps && void 0 !== as)
          for (const [Ys, bs] of Ps.fb) bs.expiresAtMs <= as.expiresAtMs && Ps.fb.delete(Ys)
      }
      stop() {
        this.stopped = !0
      }
      forget(ss, Ms) {
        this.segments.delete(SM(ss, Ms))
      }
      segment(ss, Ms, qs, Ps) {
        const as = SM(ss, Ms);
        let Ys = this.segments.get(as);
        return void 0 === Ys && (Ys = {
          kind: ss,
          sequence: Ms,
          contentType: qs,
          slots: Ps,
          fb: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(as, Ys)), Ys
      }
      valid(ss, Ms) {
        const qs = ss.fb.get(Ms);
        return void 0 !== qs && cM(qs, this.nowMs()) ? qs.target : void 0
      }
      telemetryToAskFor() {
        const ss = this.nextTelemetrySequence(),
          Ms = this.telemetry;
        return this.telemetryAsked === ss || null !== Ms && Ms.sequence === ss && cM(Ms.fb, this.nowMs()) ? null : ss
      }
      domToAskFor() {
        var ss;
        const Ms = this.queuedDomAfter(this.domTaken);
        return null === Ms || Ms.sequence === (null === (ss = this.dom) || void 0 === ss ? void 0 : ss.sequence) ? null : Ms
      }
      request(ss, Ms) {
        const qs = Ms < ss.slots.count ? ss.slots.count : Ms + 1,
          Ps = this.nowMs();
        ss.requested = !0;
        const as = "video" === ss.kind ? this.telemetryToAskFor() : null;
        null !== as && (this.telemetryAsked = as);
        const Ys = "video" === ss.kind ? this.domToAskFor() : null,
          bs = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: ss.kind,
            sequence: ss.sequence,
            contentType: ss.contentType,
            parts: {
              first: Ms,
              count: qs - Ms,
              maxBytes: ss.slots.maxBytes
            },
            ...null === as ? {} : {
              nextTelemetry: {
                sequence: as,
                maxBytes: WM
              }
            },
            ...null === Ys ? {} : {
              dom: Ys
            }
          });
        if (null !== Ys) {
          const ss = bs.then((ss => {
            if ("rejected" in ss || void 0 === ss.domUpload) return;
            const {
              expiresInSecs: Ms,
              ...qs
            } = ss.domUpload;
            return {
              upload: qs,
              expiresAtMs: Ps + 1e3 * Ms
            }
          }), (() => {
            var ss;
            (null === (ss = this.dom) || void 0 === ss ? void 0 : ss.sequence) === Ys.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: Ys.sequence,
            upload: ss
          }
        }
        const gs = bs.then((qs => {
            var Ys, bs;
            if ("rejected" in qs) return qs;
            const gs = Ps + 1e3 * qs.expiresInSecs;
            qs.targets.forEach(((qs, Ps) => {
              ss.fb.set(Ms + Ps, {
                target: qs,
                expiresAtMs: gs
              })
            }));
            return null !== as && as >= this.nextTelemetrySequence() && (null !== (Ys = null === (bs = this.telemetry) || void 0 === bs ? void 0 : bs.sequence) && void 0 !== Ys ? Ys : -1) <= as && void 0 !== qs.telemetryTarget && (this.telemetry = {
              sequence: as,
              fb: {
                target: qs.telemetryTarget,
                expiresAtMs: gs
              }
            }), qs.targets
          })),
          vs = {
            first: Ms,
            end: qs,
            answer: gs
          };
        ss.requests.push(vs);
        const Fs = () => {
          ss.requests.splice(ss.requests.indexOf(vs), 1), null !== as && this.telemetryAsked === as && (this.telemetryAsked = null)
        };
        return gs.then(Fs, Fs), vs
      }
    }

    function cM(ss, Ms) {
      return ss.expiresAtMs - 6e4 > Ms
    }

    function SM(ss, Ms) {
      return `${ss}:${Ms}`
    }
    const pM = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function HM(ss) {
      return new Promise((Ms => {
        const qs = () => {
            clearTimeout(Ps), window.removeEventListener("online", qs), Ms()
          },
          Ps = setTimeout(qs, ss);
        window.addEventListener("online", qs)
      }))
    }
    const KM = ["video", "dom"],
      nM = "video",
      IM = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      kM = "an earlier part of its segment was dropped",
      xM = new Set([403, 408, 409, 429]),
      LM = new Set(["RequestTimeout", "IncompleteBody"]);
    class TM {
      constructor(ss, Ms, qs, Ps) {
        this.transport = ss, this.uploadToken = Ms, this.options = qs, this.callbacks = Ps, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new EM(ss, Ms, (() => {
          var ss;
          return null !== (ss = this.nextSequence.get("telemetry")) && void 0 !== ss ? ss : 0
        }), (ss => {
          const Ms = this.queue.find((Ms => "dom" === Ms.kind && Ms.sequence > ss));
          return void 0 === Ms ? null : {
            sequence: Ms.sequence,
            byteLength: Ms.bytes.byteLength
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
            kind: Ms,
            sequence: qs,
            meta: Ps
          } = ss;
          return {
            kind: Ms,
            sequence: qs,
            meta: Ps
          }
        }))
      }
      openSegment(ss, Ms, qs, Ps) {
        const as = this.takeSequence(ss);
        return this.prefetchTargets(ss, as, Ms, qs, Ps), as
      }
      prefetchTargets(ss, Ms, qs, Ps, as) {
        this.stopped || this.targets.prefetch(ss, Ms, qs, Ps, as)
      }
      peekTarget(ss, Ms, qs) {
        return this.targets.peek(ss, Ms, qs)
      }
      closeSegment(ss, Ms) {
        this.targets.forget(ss, Ms), ss === nM && this.brokenSegments.delete(Ms)
      }
      enqueue(ss) {
        var Ms, qs, Ps;
        const as = null !== (Ms = null !== (qs = null === (Ps = ss.part) || void 0 === Ps ? void 0 : Ps.sequence) && void 0 !== qs ? qs : ss.sequence) && void 0 !== Ms ? Ms : null;
        if (this.stopped) return this.callbacks.onDropped(ss, "uploader stopped", as), null;
        if (null !== as && ss.kind === nM && this.brokenSegments.has(as)) return this.callbacks.onDropped(ss, kM, as), null;
        "still" === ss.kind && this.removeQueued(ss.kind);
        const Ys = {
            ...ss,
            sequence: null !== as && void 0 !== as ? as : this.takeSequence(ss.kind)
          },
          bs = this.queue.findIndex(((Ms, qs) => (qs > 0 || !this.uploadInFlight) && IM[Ms.kind] > IM[ss.kind]));
        return this.queue.splice(-1 === bs ? this.queue.length : bs, 0, Ys), this.queuedBytes += ss.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(Ys) ? Ys.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const ss of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= ss.bytes.byteLength, this.callbacks.onDropped(ss, "uploader stopped", ss.sequence)
      }
      takeSequence(ss) {
        var Ms;
        const qs = null !== (Ms = this.nextSequence.get(ss)) && void 0 !== Ms ? Ms : 0;
        return this.nextSequence.set(ss, qs + 1), qs
      }
      removeQueued(ss) {
        for (let Ms = this.queue.length - 1; Ms >= (this.uploadInFlight ? 1 : 0); Ms--)
          if (this.queue[Ms].kind === ss) {
            const [ss] = this.queue.splice(Ms, 1);
            this.queuedBytes -= ss.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const ss of KM)
          for (const Ms of [!1, !0])
            for (let qs = this.uploadInFlight ? 1 : 0; qs < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const Ps = this.queue[qs];
              if (Ps.kind !== ss || !0 === Ps.dropLast && !Ms) {
                qs++;
                continue
              }
              const [as] = this.queue.splice(qs, 1);
              this.queuedBytes -= as.bytes.byteLength, this.callbacks.onDropped(as, "backlog over cap", as.sequence), this.segmentBroken(as)
            }
      }
      segmentBroken(ss) {
        if (void 0 !== ss.part && ss.kind === nM) {
          this.brokenSegments.add(ss.sequence);
          for (let Ms = this.queue.length - 1; Ms >= (this.uploadInFlight ? 1 : 0); Ms--) {
            const qs = this.queue[Ms];
            qs.kind === nM && void 0 !== qs.part && qs.sequence === ss.sequence && (this.queue.splice(Ms, 1), this.queuedBytes -= qs.bytes.byteLength, this.callbacks.onDropped(qs, kM, qs.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const ss = this.queue[0];
            this.uploadInFlight = !0;
            const Ms = await this.upload(ss);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= ss.bytes.byteLength, "uploaded" !== Ms.type ? (this.callbacks.onDropped(ss, Ms.reason, ss.sequence), this.segmentBroken(ss), "refused" !== Ms.type || this.stopped || "telemetry" !== ss.kind || (console.warn(`Session replay uploads refused (${Ms.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(Ms.reason))) : this.callbacks.onUploaded(ss, ss.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(ss) {
        let Ms = null,
          qs = 0;
        for (let as = 1;; as++) {
          try {
            if (null === Ms) {
              const qs = await this.requestTarget(ss);
              if ("rejected" in qs) {
                if (!qs.retryable) return {
                  type: "refused",
                  reason: qs.reason
                };
                throw new Error(`rejected for now: ${qs.reason}`)
              }
              Ms = qs
            }
            try {
              "put" === Ms.type ? await this.transport.put(Ms.url, ss.bytes, ss.contentType, Ms.ifNoneMatch) : await this.transport.post(Ms.target, ss.bytes, ss.contentType)
            } catch (Ps) {
              if (Ps instanceof MM.b && null !== Ps.status && Ps.status < 500 && !xM.has(Ps.status) && (null === Ps.storageCode || !LM.has(Ps.storageCode))) return console.warn(`Session replay ${ss.kind} segment ${ss.sequence} refused by storage:`, Ps), {
                type: "dropped",
                reason: Ps.message
              };
              throw Ps
            }
            return {
              type: "uploaded"
            }
          } catch (Ps) {
            const as = Ps instanceof Error ? Ps.message : String(Ps),
              Ys = void 0 === ss.part ? "" : ` part ${ss.part.index}`;
            if (console.warn(`Session replay ${ss.kind} segment ${ss.sequence}${Ys} upload failed:`, Ps), Ps instanceof MM.b && (403 === Ps.status && (Ms = null, void 0 !== ss.part && this.targets.expire(ss.kind, ss.sequence, ss.part.index)), ++qs >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: as
            }
          }
          const Ys = Math.min(3e4, this.options.baseBackoffMs * 2 ** (as - 1));
          if (await this.options.wait(Ys * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(ss) {
        const {
          part: Ms
        } = ss;
        if (void 0 !== Ms) {
          const qs = await this.targets.get(ss.kind, ss.sequence, ss.contentType, Ms.index, Ms.slots);
          return "rejected" in qs ? qs : {
            type: "post",
            target: qs
          }
        }
        const qs = "dom" === ss.kind ? await this.targets.takeDom(ss.sequence) : void 0;
        if (void 0 !== qs) return {
          type: "put",
          url: qs.uploadUrl,
          ifNoneMatch: qs.ifNoneMatch
        };
        const Ps = "telemetry" === ss.kind && ss.bytes.byteLength <= WM ? this.targets.takeTelemetry(ss.sequence) : void 0;
        if (void 0 !== Ps) return {
          type: "post",
          target: Ps
        };
        const as = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: ss.kind,
          sequence: ss.sequence,
          contentType: ss.contentType,
          byteLength: ss.bytes.byteLength
        });
        return "rejected" in as ? as : {
          type: "put",
          url: as.uploadUrl,
          ifNoneMatch: as.ifNoneMatch
        }
      }
    }
    class lM {
      constructor(ss, Ms, qs, Ps, as) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = ss, this.slots = Ms, this.manifest = qs, this.journal = Ps, this.cut = as, this.joiner = Ys, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(ss, Ms) {
        switch (ss.type) {
          case "videoSegmentOpened": {
            var qs, Ps;
            if (null !== (qs = this.joiner) && void 0 !== qs && qs.accepting) {
              var as;
              const Ms = this.uploader.takeSequence("video");
              this.joiner.open(ss.journalId, Ms), this.openJournalId = ss.journalId, null === (as = this.journal) || void 0 === as || as.videoQueued(ss.journalId, Ms);
              break
            }
            const Ys = this.uploader.openSegment("video", "video/mp4", this.slots, Ms);
            this.segments.set(ss.journalId, {
              sequence: Ys,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = ss.journalId, null === (Ps = this.journal) || void 0 === Ps || Ps.videoQueued(ss.journalId, Ys);
            break
          }
          case "videoPart": {
            var Ys;
            if (null !== (Ys = this.joiner) && void 0 !== Ys && Ys.owns(ss.journalId)) {
              const {
                index: Ms,
                bytes: qs,
                meta: Ps,
                completeUntilUs: as,
                completeUntilIndex: Ys
              } = ss;
              this.joiner.addPart(ss.journalId, {
                index: Ms,
                bytes: qs,
                meta: Ps,
                completeUntilUs: as,
                completeUntilIndex: Ys
              });
              break
            }
            const Ms = this.segments.get(ss.journalId);
            void 0 !== Ms && this.enqueuePart(ss.journalId, Ms.sequence, ss);
            break
          }
          case "videoSegmentClosed": {
            var bs;
            if (null !== (bs = this.joiner) && void 0 !== bs && bs.owns(ss.journalId)) {
              var gs;
              if (this.openJournalId === ss.journalId && (this.openJournalId = null), ss.parts > 0) this.joiner.close(ss.journalId, ss.parts);
              else this.joiner.forget(ss.journalId), null === (gs = this.journal) || void 0 === gs || gs.videoSettled(ss.journalId);
              break
            }
            const Ms = this.segments.get(ss.journalId);
            if (void 0 === Ms) break;
            Ms.totalParts = ss.parts, this.openJournalId === ss.journalId && (this.openJournalId = null), this.maybeDone(ss.journalId, Ms);
            break
          }
        }
      }
      joinedStored(ss, Ms, qs) {
        this.manifest.setVideoSegment(Ms, qs.meta, null), this.storedWhole.set(Ms, ss)
      }
      joinedHandedBack(ss, Ms, qs, Ps) {
        const as = {
          sequence: Ms,
          settledParts: 0,
          totalParts: Ps,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(ss, as), this.uploader.prefetchTargets("video", Ms, "video/mp4", this.slots);
        for (const Ys of qs) this.enqueuePart(ss, Ms, Ys)
      }
      enqueuePart(ss, Ms, qs) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: qs.bytes,
          meta: {
            type: "video",
            meta: qs.meta,
            journalId: ss,
            index: qs.index,
            completeUntilUs: qs.completeUntilUs,
            completeUntilIndex: qs.completeUntilIndex
          },
          part: {
            sequence: Ms,
            index: qs.index,
            slots: this.slots
          }
        })
      }
      landed(ss, Ms) {
        if (null !== ss.completeUntilUs && ss.meta.endMs > ss.meta.startMs) {
          var qs, Ps;
          const as = this.segments.get(ss.journalId);
          void 0 !== as && (as.landedParts = ss.index + 1), this.manifest.setVideoSegment(Ms, ss.meta, ss.index + 1), null === (qs = this.journal) || void 0 === qs || qs.videoPartLanded(ss.journalId, {
            partsLanded: ss.index + 1,
            completeUntilUs: ss.completeUntilUs,
            meta: ss.meta
          }, null !== (Ps = ss.completeUntilIndex) && void 0 !== Ps ? Ps : 0)
        }
        this.settled(ss)
      }
      dropped(ss) {
        this.settled(ss), ss.journalId === this.openJournalId && ss.journalId !== this.cutJournalId && (this.cutJournalId = ss.journalId, this.cut())
      }
      listed(ss, Ms) {
        if (null !== Ms)
          for (const [Ps, as] of this.segments) as.sequence === ss && (as.listedParts = Math.max(as.listedParts, Ms), this.maybeDone(Ps, as));
        else {
          const Ms = this.storedWhole.get(ss);
          var qs;
          void 0 !== Ms && (this.storedWhole.delete(ss), null === (qs = this.journal) || void 0 === qs || qs.videoSettled(Ms))
        }
      }
      settled(ss) {
        const Ms = this.segments.get(ss.journalId);
        void 0 !== Ms && (Ms.settledParts++, this.maybeDone(ss.journalId, Ms))
      }
      maybeDone(ss, Ms) {
        if (null === Ms.totalParts || Ms.settledParts < Ms.totalParts) return;
        const qs = Ms.listedParts >= Ms.landedParts;
        var Ps, as;
        Ms.uploaded || (Ms.uploaded = !0, this.uploader.closeSegment("video", Ms.sequence), qs || null === (Ps = this.journal) || void 0 === Ps || Ps.videoUploaded(ss));
        qs && (this.segments.delete(ss), null === (as = this.journal) || void 0 === as || as.videoSettled(ss))
      }
    }
    var AM = qs(4697),
      fM = qs(6056);
    class RM {
      constructor(ss, Ms) {
        this.deps = ss, this.videoStatus = Ms, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new tM({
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
        } catch (Ms) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", Ms), this.videoUnavailable(`video couldn't start: ${Ms instanceof Error?Ms.message:String(Ms)}`)
        }
      }
      startVideo(ss, Ms) {
        var qs, Ps, as;
        const Ys = new XM,
          bs = (0, Ss.i)(Ms),
          gs = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          vs = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => Fs), gs),
          Fs = new lM(this.deps.uploader, bs, this.deps.manifest, this.deps.journal, gs, vs);
        Ys.onmessage = ss => {
          this.onWorkerMessage(ss.data, Fs)
        }, Ys.onerror = ss => {
          console.error("Session replay video worker error.", ss.message), this.worker === Ys && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${ss.message||"it didn't load"}`))
        }, this.worker = Ys, this.uploads = Fs, this.joiner = vs, this.deps.debug.joiner = null !== (qs = null === vs || void 0 === vs ? void 0 : vs.stats) && void 0 !== qs ? qs : null, this.videoStarted = !0, this.deps.stills.start();
        const zs = (0, ys.getOperatingSystem)(),
          Xs = (0, Rs.b)();
        this.postToWorker({
          type: "init",
          videoConfig: Ms,
          partPlan: {
            ...bs,
            partDurationMs: Ms.partDurationMs,
            keyframeIntervalMs: Ms.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: Ms.softwareEncoderPlatforms.includes(zs),
            preferQualityLatency: "ios" === zs
          },
          journalRecordingId: null !== (Ps = null === (as = this.deps.journal) || void 0 === as ? void 0 : as.recordingId) && void 0 !== Ps ? Ps : null
        });
        const ds = function(ss, Ms, qs, Ps) {
          const as = Ps && ss.streamGrabEngines.includes(qs) ? "stream" : ss.videoFrameGrabPlatforms.includes(Ms) ? "videoFrame" : "bitmap";
          return {
            path: as,
            frameCostFloorMs: Math.max(ss.captureFrameCostFloorMs, "stream" === as ? 2.5 : 0, "ios" === Ms ? 3.5 : 0)
          }
        }(Ms, zs, Xs, JM.isSupported() && !ss.renderer.endsWith("webgpu"));
        this.capture = new iM(Ys, Ms.maxFps, {
          msPerSecond: Ms.captureBudgetMsPerSecond,
          frameCostFloorMs: ds.frameCostFloorMs
        }, {
          path: ds.path,
          maxMacroblocks: Ms.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: ss => {
            this.endVideo(), this.videoStopped("stopped_error", ss)
          },
          pausedChanged: fM.i
        }), this.capture.start(ss)
      }
      createJoiner(ss, Ms, qs) {
        return new QM(ss, this.deps.recording.uploadToken, new PM(ss.url), {
          stored: (ss, qs, Ps) => {
            Ms().joinedStored(ss, qs, Ps), this.deps.pageExit.segmentLanded()
          },
          handBack: (ss, qs, Ps, as) => {
            Ms().joinedHandedBack(ss, qs, Ps, as)
          },
          cut: qs
        }, {
          wait: HM,
          nowMs: Date.now,
          maxHeldBytes: GM[this.deps.platformType]
        })
      }
      onWorkerMessage(ss, Ms) {
        var qs, Ps, as, Ys;
        switch (ss.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            Ms.onWorkerMessage(ss, "videoSegmentOpened" === ss.type ? null === (qs = this.deps.dom()) || void 0 === qs ? void 0 : qs.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(ss, document.hidden);
            break;
          case "stats":
            as = this.deps.debug, Ys = ss.stats, as.workerStats.push(Ys), as.workerStats.length > 120 && as.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(ss.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = ss.level, null === (Ps = this.capture) || void 0 === Ps || Ps.setMaxFps(ss.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, Hs.c)(),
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
        var Ms, qs;
        null === (Ms = this.capture) || void 0 === Ms || Ms.stop(), this.capture = null, null === (qs = this.worker) || void 0 === qs || qs.terminate(), this.worker = null, this.videoStopped("stopped_error", ss)
      }
      videoStopped(ss, Ms) {
        "recorded" !== this.videoStatus || this.deps.isStopped() || (this.deps.debug.videoUnavailableReason = Ms, "stopped_error" === ss && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(ss, Ms))
      }
      setVideoStatus(ss, Ms) {
        this.videoStatus = ss, (0, AM.l)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, fM.m)(ss, Ms)
      }
      maybeLogStats(ss) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const Ms = Math.round(1e3 * ss.encodedFrames / ss.windowMs);
        console.warn(`Session replay stats: ${Ms} fps encoded, ${ss.encodeWidth}x${ss.encodeHeight} ${ss.hardwareAcceleration}`)
      }
      onCellular() {
        "recorded" === this.videoStatus && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var ss;
        null === (ss = this.capture) || void 0 === ss || ss.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const Ms = this.worker;
        this.worker = null, setTimeout((() => {
          null === Ms || void 0 === Ms || Ms.terminate()
        }), 15e3)
      }
      postToWorker(ss) {
        var Ms;
        null === (Ms = this.worker) || void 0 === Ms || Ms.postMessage(ss)
      }
    }
    const yM = 3 * Is.d / 4,
      CM = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var eM = qs(43027);
    const hM = {
        count: 1,
        maxBytes: Ss.g
      },
      NM = "image/jpeg";
    class uM {
      constructor(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Is.h;
        this.uploader = ss, this.manifest = Ms, this.relay = qs, this.keepalive = Ps, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(ss, Ms) {
        let {
          bytes: qs,
          small: Ps,
          atMs: as
        } = ss;
        const Ys = qs.byteLength <= hM.maxBytes ? qs : Ps;
        null !== Ys && (this.latest = {
          bytes: Ys,
          small: Ps,
          atMs: as
        }, Ms && this.upload())
      }
      upload() {
        var ss, Ms;
        const qs = this.latest;
        if (this.stopped || null === qs || qs.atMs <= (null !== (ss = null === (Ms = this.queued) || void 0 === Ms ? void 0 : Ms.atMs) && void 0 !== ss ? ss : -1 / 0)) return;
        const Ps = this.takeSequence();
        this.queued = {
          atMs: qs.atMs,
          sequence: Ps
        }, this.uploader.enqueue({
          kind: "still",
          contentType: NM,
          bytes: qs.bytes,
          meta: {
            type: "still",
            atMs: qs.atMs,
            sequence: Ps
          },
          part: {
            sequence: Ps,
            index: 0,
            slots: hM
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
        var ss, Ms, qs, Ps;
        const as = this.latest;
        if (this.stopped || null === as || as.atMs <= (null !== (ss = null === (Ms = this.manifest.contents.still) || void 0 === Ms ? void 0 : Ms.atMs) && void 0 !== ss ? ss : -1 / 0)) return;
        const Ys = (null === (qs = this.queued) || void 0 === qs ? void 0 : qs.atMs) === as.atMs ? this.queued : null;
        if (null !== Ys && this.keepalive.isInFlight(NM)) return void this.manifest.setStill(as.atMs, Ys.sequence);
        const bs = null !== (Ps = null === Ys || void 0 === Ys ? void 0 : Ys.sequence) && void 0 !== Ps ? Ps : this.nextSequence,
          gs = this.uploader.peekTarget("still", bs, 0);
        if (void 0 !== gs)
          for (const vs of [as.bytes, as.small])
            if (null !== vs && this.sendBeacon(gs, vs)) return null === Ys && this.takeSequence(), void this.manifest.setStill(as.atMs, bs)
      }
      sendBeacon(ss, Ms) {
        var qs, Ps;
        const as = null !== (qs = null === (Ps = this.relay) || void 0 === Ps ? void 0 : Ps.beacon({
          method: "POST",
          url: ss.url,
          fields: ss.fields
        }, Ms, NM, this.keepalive)) && void 0 !== qs ? qs : null;
        if (null !== as) return as;
        const {
          form: Ys,
          byteLength: bs
        } = (0, eM.h)(ss, Ms, NM);
        return this.keepalive.sendUploadBeacon(ss.url, Ys, bs)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const ss = this.nextSequence++;
        return this.prefetchNext(), ss
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, NM, hM)
      }
    }
    var VM = qs(6064),
      wM = qs(43034),
      rM = qs(43036),
      jM = qs(43040),
      mM = qs(8223),
      sq = qs(8226);

    function Mq(ss) {
      return 50 * Math.floor(ss / 50)
    }
    class qq {
      constructor() {
        this.writer = new mM.b((0, Hs.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(ss, Ms, qs) {
        null !== ss && (this.setActionBits(ss.getActionBits(), (0, Hs.c)()), this.setPointerLocked(ss.isPointerLocked(), (0, Hs.c)()), this.unsubscribers.push(ss.onKey(((ss, Ms, Ps, as, Ys, bs) => {
          const gs = (0, sq.d)(ss);
          Ys || !qs ? this.writer.writeKey(Mq(bs), gs, Ms, Ps, as) : 0 !== gs && null === (0, sq.g)(ss) && this.writer.writeKey(Mq(bs), 0, Ms, Ps, as)
        })), ss.onActions(((ss, Ms) => {
          this.setActionBits(ss, Ms)
        })), ss.onPointerLock(((ss, Ms) => {
          this.setPointerLocked(ss, Ms)
        })))), this.unsubscribers.push((0, DM.L)((() => {
          const ss = (0, DM.j)();
          this.writer.writeFrame((0, Hs.c)() - ss, ss), this.framesSinceFpsSample++, Ms()
        })))
      }
      writeState(ss, Ms) {
        this.writer.writeState((0, Hs.c)(), {
          backingWidth: ss.canvas.width,
          backingHeight: ss.canvas.height,
          cssWidth: ss.cssWidth,
          cssHeight: ss.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: ss.renderer,
          pingMs: ss.pingMs,
          hidden: Ms,
          qualityLevel: ss.qualityLevel
        })
      }
      writeEvent(ss) {
        this.writer.writeEvent((0, Hs.c)(), ss)
      }
      sampleFps() {
        const ss = performance.now(),
          Ms = ss - this.lastFpsSampleMs,
          qs = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = ss, this.framesSinceFpsSample = 0, 0 === qs || Ms <= 0 ? null : 1e3 * qs / Ms
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const ss = this.writer.chunkStartMs,
          Ms = (0, Hs.c)(),
          qs = this.writer.takeChunk(Ms);
        return 0 !== this.actionBits && this.writer.writeActions(Ms, this.actionBits), this.pointerLocked && this.writer.writeEvent(Ms, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: qs,
          startMs: ss,
          endMs: Ms
        }
      }
      stop() {
        for (const ss of this.unsubscribers) ss();
        this.unsubscribers = []
      }
      setPointerLocked(ss, Ms) {
        ss !== this.pointerLocked && (this.pointerLocked = ss, this.writer.writeEvent(Ms, ss ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(ss, Ms) {
        ss !== this.actionBits && (this.actionBits = ss, this.writer.writeActions(Mq(Ms), ss))
      }
    }
    var Pq = qs(6077),
      aq = qs(43044);
    class Yq {
      constructor(ss, Ms) {
        var qs;
        this.recording = ss, this.telemetry = new qq, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const Ps = Ms.dryRun ? null : null !== (qs = ss.partJoiner) && void 0 !== qs ? qs : null,
          as = null === Ps ? null : (0, sM.g)(aM(Ps)),
          bs = Ms.dryRun ? new eM.d : new eM.g((0, ns.b)().segmentUploadUrl, {
            relay: as
          }),
          gs = Ms.dryRun ? function(ss) {
            var Ms, qs, Ps, as;
            const bs = Ys[ss],
              gs = us("replayLowMemoryFps");
            return {
              ...bs,
              maxFps: null !== (Ms = us("replayMaxFps")) && void 0 !== Ms ? Ms : bs.maxFps,
              maxMacroblocks: null !== (qs = us("replayMaxMacroblocks")) && void 0 !== qs ? qs : bs.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (Ps = us("replayCaptureBudgetMs")) && void 0 !== Ps ? Ps : bs.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (as = us("replayCaptureCostFloorMs")) && void 0 !== as ? as : bs.captureFrameCostFloorMs,
              softwareEncoderPlatforms: Vs("replayEncoder", "software", "hardware", bs.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: Vs("replayGrab", "videoFrame", "bitmap", bs.videoFrameGrabPlatforms),
              streamGrabEngines: ws(bs.streamGrabEngines),
              lowMemoryVideo: null === gs ? bs.lowMemoryVideo : {
                ...bs.lowMemoryVideo,
                maxFps: gs
              }
            }
          }(Ms.platformType) : ss.videoConfig && (Fs = ss.videoConfig, zs = Ms.platformType, {
            ...Ys[zs],
            ...Fs
          });
        var Fs, zs;
        const Xs = (0, Pq.b)(gs);
        this.videoConfig = gs && (0, Pq.d)(gs), (0, AM.l)("recorded" === Xs ? "video" : "dom_only", ss), this.manifest = new ls(ss.recordingId, ss.uploadToken, !Ms.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: ss.expiresAtMs - 6e4,
          onSend: ss => {
            var Ms;
            null === (Ms = this.journal) || void 0 === Ms || Ms.manifestSent(ss)
          },
          onListed: ss => {
            let {
              list: Ms,
              value: qs
            } = ss;
            var Ps, as;
            if ("videoSegments" === Ms) null === (Ps = this.video.uploads) || void 0 === Ps || Ps.listed(qs.sequence, null !== (as = qs.parts) && void 0 !== as ? as : null);
            else if ("telemetrySegments" === Ms) {
              var Ys;
              null === (Ys = this.journal) || void 0 === Ys || Ys.telemetrySettled(qs.sequence)
            } else {
              var bs;
              null === (bs = this.journal) || void 0 === bs || bs.domSettled(qs.sequence)
            }
          }
        }), !Ms.dryRun && jM.e.supported && (this.journal = new gM(new jM.e, ss, this.manifest.contents, (0, ns.b)())), this.debug = function() {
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
        }(), this.uploader = new TM(bs, ss.uploadToken, {
          ...pM,
          maxBacklogBytes: CM[Ms.platformType],
          wait: HM
        }, {
          onUploaded: (ss, Ms) => {
            var qs;
            this.debug.uploadedBytesByKind[ss.kind] = (null !== (qs = this.debug.uploadedBytesByKind[ss.kind]) && void 0 !== qs ? qs : 0) + ss.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ss.meta, Ms, ss.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (ss, Ms, qs) => {
            var Ps;
            if (console.warn(`Session replay dropped a ${ss.kind} segment: ${Ms}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ss.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Ps = this.video.uploads) || void 0 === Ps || Ps.dropped(ss.meta);
            else if ("still" === ss.meta.type) this.stills.dropped(ss.meta);
            else if ("telemetry" === ss.meta.type && null !== qs) {
              var as;
              null === (as = this.journal) || void 0 === as || as.telemetrySettled(qs)
            } else if ("dom" === ss.meta.type && null !== qs) {
              var Ys;
              null === (Ys = this.journal) || void 0 === Ys || Ys.domSettled(qs)
            }
          },
          onStopped: ss => {
            this.stop(`uploads refused: ${ss}`)
          }
        }), this.stills = new uM(this.uploader, this.manifest, as), this.pageExit = new vM({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var ss, Ms;
            null === (ss = this.dom) || void 0 === ss || ss.cut(), null === (Ms = this.dom) || void 0 === Ms || Ms.cutAfterNextBatch()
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
        }), this.video = new RM({
          recording: ss,
          videoConfig: this.videoConfig,
          joinerAccess: Ps,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: Ms.dryRun ? {
            logStats: !0 === es.h.getItem("replayLogStats")
          } : Ns,
          platformType: Ms.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, Xs);
        const ds = Ms.dryRun ? function() {
          var ss;
          const Ms = null !== (ss = (0, hs.c)() ? Cs.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ss ? ss : es.h.getItem("replayPostHogHost");
          return "string" === typeof Ms && Ms.length > 0 ? {
            apiHost: Ms,
            projectApiKey: "dry-run"
          } : null
        }() : ss.posthog;
        if (this.ownFpsMonitor = null === ds ? new aq.d({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, vs.l.subscribe("sessionReplayLowFps", (ss => {
            let {
              low: Ms
            } = ss;
            this.isStopped || this.onLowFps(Ms)
          })), vs.l.subscribe("sessionReplayStayProgress", (ss => {
            !this.isStopped && this.manifest.updateCurrentStay(ss) && this.manifest.sendSoon()
          })), vs.l.subscribe("sessionReplayGameQuit", (ss => {
            let {
              reasons: Ms,
              gameName: qs
            } = ss;
            Ms.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(qs) && this.pageExit.sendManifest()
          })), null !== Ms.currentGame && (this.listStay(Ms.currentGame), vs.l.ez("sessionReplayStayOpened", Ms.currentGame.gameNameWithVariation)), this.start(ss.expiresAtMs), this.dom = null, null !== ds) {
          const qs = new Es(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: ss => this.isStopped || this.pageExit.isHiding || document.hidden && !ss
          }, this.journal, new cs.b, Ms.dryRun ? null : new fs(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = qs, (0, fM.c)({
            recording: ss,
            posthog: ds,
            videoStatus: this.video.videoStatus,
            dryRun: Ms.dryRun,
            onDomBatch: ss => {
              qs.add(ss)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var ss, Ms;
        return null !== (ss = null === (Ms = this.videoConfig) || void 0 === Ms ? void 0 : Ms.manifestIntervalMs) && void 0 !== ss ? ss : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(ss) {
        const {
          lobbyName: Ms,
          ...qs
        } = ss;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Ms ? qs : {
          ...qs,
          lobbyName: Ms
        })
      }
      gameJoined(ss) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(ss), vs.l.ez("sessionReplayStayOpened", ss.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(ss, Ms) {
        this.isStopped || (this.manifest.addCreatorGrant(ss, Ms), this.manifest.send())
      }
      onLowFps(ss) {
        this.lowFpsOpen = ss, ss && this.manifest.flagCurrentGame("lowFps")
      }
      start(ss) {
        const Ms = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var ss;
          this.flushTelemetry(), null === (ss = this.dom) || void 0 === ss || ss.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, ss - Date.now() - 6e4))), this.pageExit.listen(Ms), this.telemetry.attach((0, rM.c)(), (() => {
          var ss;
          null === (ss = this.video.capture) || void 0 === ss || ss.onAfterRender()
        }), (0, bs.t)(this.recording));
        for (const qs of ["error", "unhandledrejection"]) window.addEventListener(qs, (ss => {
          (0, wM.d)(ss) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: Ms
        });
        (0, Pq.c)((() => {
          this.video.onCellular()
        }), Ms), null !== this.journal && (0, VM.b)(Ms)
      }
      stop(ss) {
        var Ms, qs;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${ss}`), this.debug.stoppedReason = ss, this.lifetime.abort();
          for (const ss of this.timers) clearTimeout(ss);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, fM.n)(), this.telemetry.stop(), this.flushTelemetry(), null === (Ms = this.dom) || void 0 === Ms || Ms.cut(), null === (qs = this.dom) || void 0 === qs || qs.close(), this.video.endVideo(), this.manifest.send(), (0, AM.l)("events_only", this.recording)
        }
      }
      onStateTick() {
        var ss, Ms;
        const qs = this.video.canvasWatch.check();
        if (null === qs) return;
        const {
          cssSize: Ps
        } = this.video.canvasWatch, as = gs.d.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (ss = qs.backing) && void 0 !== ss ? ss : qs.canvas,
          cssWidth: Ps.width,
          cssHeight: Ps.height,
          renderer: qs.renderer,
          pingMs: as,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= yM && this.flushTelemetry();
        const Ys = this.telemetry.sampleFps(),
          bs = document.hidden ? null : Ys;
        if (null === (Ms = this.ownFpsMonitor) || void 0 === Ms || Ms.addSample(bs, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: bs,
            pingMs: as
          }), null !== this.video.capture) {
          const {
            averageMs: ss,
            fps: Ms,
            grabPath: qs
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: ss,
            budgetFps: Ms,
            grabPath: qs
          }
        }
      }
      onSegmentUploaded(ss, Ms, qs) {
        var Ps;
        if ("video" === ss.type) null === (Ps = this.video.uploads) || void 0 === Ps || Ps.landed(ss, Ms);
        else if ("still" === ss.type) this.stills.landed(ss);
        else if ("dom" === ss.type) {
          var as;
          null === (as = this.journal) || void 0 === as || as.domLanded(Ms, ss.chunk), this.manifest.addDomSegment({
            sequence: Ms,
            ...ss.chunk
          })
        } else {
          var Ys;
          null === (Ys = this.journal) || void 0 === Ys || Ys.telemetryLanded(Ms, qs, ss.startMs, ss.endMs), this.manifest.addTelemetrySegment(Ms, ss.startMs, ss.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: ss,
          startMs: Ms,
          endMs: qs
        } = this.telemetry.takeChunk(), Ps = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: ss,
          meta: {
            type: "telemetry",
            startMs: Ms,
            endMs: qs
          }
        });
        var as;
        null !== Ps && (null === (as = this.journal) || void 0 === as || as.telemetryQueued(Ps, ss, Ms, qs));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  36415: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps,
      d: () => as,
      e: () => gs,
      i: () => Ys,
      k: () => bs
    });
    const Ps = 4194304,
      as = 16777216,
      Ys = 25,
      bs = 4096,
      gs = 8192
  },
  36409: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys,
      i: () => vs,
      k: () => as,
      n: () => gs,
      r: () => bs,
      s: () => zs,
      t: () => Fs,
      v: () => Xs
    });
    var Ps = qs(36415);
    const as = "/v1/part",
      Ys = "/v1/finish",
      bs = "/v1/release",
      gs = "/v1/relay",
      vs = Ps.c,
      Fs = 6e4,
      zs = 15e3;

    function Xs(ss) {
      return Math.ceil(ss / 16384 * 1e3)
    }
  },
  8223: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ss,
      e: () => ps
    });
    var Ps = qs(8226);
    const as = 827609666,
      Ys = 2,
      bs = 1,
      gs = 13,
      vs = 1,
      Fs = 2,
      zs = 3,
      Xs = 4,
      ds = 5,
      os = 7,
      Bs = 19,
      Os = 6,
      is = 7,
      Ds = 7,
      ts = 1,
      Gs = 2,
      Zs = 4,
      Us = 65535,
      Qs = 10,
      Ws = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      Es = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function cs(ss) {
      return Math.max(0, Math.min(Us, Math.round(ss)))
    }
    class Ss {
      constructor(ss) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(ss)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - gs
      }
      writeFrame(ss, Ms) {
        this.reserve(os);
        const qs = this.view,
          Ps = this.length;
        qs.setUint8(Ps, vs), qs.setUint32(Ps + 1, this.timeUnits(ss), !0), qs.setUint16(Ps + 5, cs(100 * Ms), !0), this.length += os
      }
      writeState(ss, Ms) {
        this.reserve(Bs);
        const qs = this.view,
          Ps = this.length;
        qs.setUint8(Ps, Fs), qs.setUint32(Ps + 1, this.timeUnits(ss), !0), qs.setUint16(Ps + 5, cs(Ms.backingWidth), !0), qs.setUint16(Ps + 7, cs(Ms.backingHeight), !0), qs.setUint16(Ps + 9, cs(Ms.cssWidth), !0), qs.setUint16(Ps + 11, cs(Ms.cssHeight), !0), qs.setUint16(Ps + 13, cs(100 * Ms.devicePixelRatio), !0), qs.setUint8(Ps + 15, Ws.indexOf(Ms.renderer)), qs.setUint16(Ps + 16, null === Ms.pingMs ? Us : cs(Math.min(Ms.pingMs, Us - 1)), !0), qs.setUint8(Ps + 18, (Ms.hidden ? 1 : 0) | (7 & Ms.qualityLevel) << 1), this.length += Bs
      }
      writeEvent(ss, Ms) {
        this.reserve(Os);
        const qs = this.length;
        this.view.setUint8(qs, zs), this.view.setUint32(qs + 1, this.timeUnits(ss), !0), this.view.setUint8(qs + 5, Es.indexOf(Ms)), this.length += Os
      }
      writeActions(ss, Ms) {
        this.reserve(is);
        const qs = this.length;
        this.view.setUint8(qs, Xs), this.view.setUint32(qs + 1, this.timeUnits(ss), !0), this.view.setUint16(qs + 5, Ms, !0), this.length += is
      }
      writeKey(ss, Ms, qs, Ps, as) {
        this.reserve(Ds);
        const Ys = this.length;
        this.view.setUint8(Ys, ds), this.view.setUint32(Ys + 1, this.timeUnits(ss), !0), this.view.setUint8(Ys + 5, Ms), this.view.setUint8(Ys + 6, (qs ? ts : 0) | (Ps ? Gs : 0) | (as ? Zs : 0)), this.length += Ds
      }
      takeChunk(ss) {
        const Ms = this.buffer.slice(0, this.length);
        return this.startChunk(ss), Ms
      }
      startChunk(ss) {
        this.baseEpochMs = ss, this.view.setUint32(0, as, !0), this.view.setUint8(4, Ys), this.view.setFloat64(5, ss, !0), this.length = gs
      }
      timeUnits(ss) {
        return Math.max(0, Math.round((ss - this.baseEpochMs) * Qs))
      }
      reserve(ss) {
        if (this.length + ss <= this.buffer.byteLength) return;
        const Ms = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(Ms).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = Ms, this.view = new DataView(Ms)
      }
    }

    function ps(ss) {
      const Ms = new DataView(ss),
        qs = ss.byteLength < gs ? 0 : Ms.getUint8(4);
      if (qs < bs || qs > Ys || Ms.getUint32(0, !0) !== as) throw new Error(`Not a version ${bs}-${Ys} replay telemetry chunk`);
      const cs = Ms.getFloat64(5, !0),
        Ss = {
          baseEpochMs: cs,
          inputRecorded: qs >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        ps = ss => cs + Ms.getUint32(ss, !0) / Qs;
      let Hs = gs;
      for (; Hs < ss.byteLength;) {
        const ss = Ms.getUint8(Hs);
        if (ss === vs) Ss.frames.push({
          atMs: ps(Hs + 1),
          cpuFrameMs: Ms.getUint16(Hs + 5, !0) / 100
        }), Hs += os;
        else if (ss === Fs) {
          var Ks;
          const ss = Ms.getUint16(Hs + 16, !0),
            qs = Ms.getUint8(Hs + 18);
          Ss.states.push({
            atMs: ps(Hs + 1),
            backingWidth: Ms.getUint16(Hs + 5, !0),
            backingHeight: Ms.getUint16(Hs + 7, !0),
            cssWidth: Ms.getUint16(Hs + 9, !0),
            cssHeight: Ms.getUint16(Hs + 11, !0),
            devicePixelRatio: Ms.getUint16(Hs + 13, !0) / 100,
            renderer: null !== (Ks = Ws[Ms.getUint8(Hs + 15)]) && void 0 !== Ks ? Ks : "unknown",
            pingMs: ss === Us ? null : ss,
            hidden: 1 === (1 & qs),
            qualityLevel: qs >> 1 & 7
          }), Hs += Bs
        } else if (ss === zs) {
          var ns;
          Ss.events.push({
            atMs: ps(Hs + 1),
            event: null !== (ns = Es[Ms.getUint8(Hs + 5)]) && void 0 !== ns ? ns : "none"
          }), Hs += Os
        } else if (ss === Xs && Ss.inputRecorded) Ss.actions.push({
          atMs: ps(Hs + 1),
          bits: Ms.getUint16(Hs + 5, !0)
        }), Hs += is;
        else {
          if (ss !== ds || !Ss.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ss} at byte ${Hs}`);
          {
            var Is;
            const ss = Ms.getUint8(Hs + 6);
            Ss.keys.push({
              atMs: ps(Hs + 1),
              code: null !== (Is = Ps.c[Ms.getUint8(Hs + 5)]) && void 0 !== Is ? Is : Ps.c[0],
              down: 0 !== (ss & ts),
              bound: 0 !== (ss & Gs),
              inPlay: 0 !== (ss & Zs)
            }), Hs += Ds
          }
        }
      }
      return Ss
    }
  },
  38639: ss => {
    ss.exports = function(ss, Ms, qs, Ps) {
      var as = self || window;
      try {
        try {
          var Ys;
          try {
            Ys = new as.Blob([ss])
          } catch (Fs) {
            (Ys = new(as.BlobBuilder || as.WebKitBlobBuilder || as.MozBlobBuilder || as.MSBlobBuilder)).append(ss), Ys = Ys.getBlob()
          }
          var bs = as.URL || as.webkitURL,
            gs = bs.createObjectURL(Ys),
            vs = new as[Ms](gs, qs);
          return bs.revokeObjectURL(gs), vs
        } catch (Fs) {
          return new as[Ms]("data:application/javascript,".concat(encodeURIComponent(ss)), qs)
        }
      } catch (Fs) {
        if (!Ps) throw Error("Inline worker is not supported");
        return new as[Ms](Ps, qs)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);