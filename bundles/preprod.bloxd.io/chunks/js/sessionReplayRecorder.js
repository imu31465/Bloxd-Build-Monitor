export const id = 70;
export const ids = [70];
export const modules = {
  44250: (tt, pt, ht) => {
    function Lt() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Rt(tt) {
      return tt instanceof Uint8Array && (!Lt() || !Buffer.isBuffer(tt))
    }

    function At(tt) {
      return tt instanceof ArrayBuffer
    }

    function bt(tt) {
      return !!Lt() && Buffer.isBuffer(tt)
    }
    var Ut = ht(44253).e,
      Gt = ht(44256).d,
      et = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    pt.d = function(tt) {
      if (!Rt(tt) && !At(tt) && !bt(tt)) throw new TypeError(et);
      var pt = !1,
        ht = !1;
      Rt(tt) ? pt = !0 : At(tt) && (ht = !0, tt = new Uint8Array(tt));
      var Lt, Ut, kt, mt = new Gt(tt),
        Tt = mt.maxCompressedLength();
      if (pt ? (Lt = new Uint8Array(Tt), kt = mt.compressToBuffer(Lt)) : ht ? (Lt = new ArrayBuffer(Tt), Ut = new Uint8Array(Lt), kt = mt.compressToBuffer(Ut)) : (Lt = Buffer.alloc(Tt), kt = mt.compressToBuffer(Lt)), !Lt.slice) {
        var Ot = new Uint8Array(Array.prototype.slice.call(Lt, 0, kt));
        if (pt) return Ot;
        if (ht) return Ot.buffer;
        throw new Error("Not implemented")
      }
      return Lt.slice(0, kt)
    }
  },
  44256: (tt, pt) => {
    var ht = new Array(15);

    function Lt(tt, pt) {
      return 506832829 * tt >>> pt
    }

    function Rt(tt, pt) {
      return tt[pt] + (tt[pt + 1] << 8) + (tt[pt + 2] << 16) + (tt[pt + 3] << 24)
    }

    function At(tt, pt, ht) {
      return tt[pt] === tt[ht] && tt[pt + 1] === tt[ht + 1] && tt[pt + 2] === tt[ht + 2] && tt[pt + 3] === tt[ht + 3]
    }

    function bt(tt, pt, ht, Lt, Rt) {
      return ht <= 60 ? (Lt[Rt] = ht - 1 << 2, Rt += 1) : ht < 256 ? (Lt[Rt] = 240, Lt[Rt + 1] = ht - 1, Rt += 2) : (Lt[Rt] = 244, Lt[Rt + 1] = ht - 1 & 255, Lt[Rt + 2] = ht - 1 >>> 8, Rt += 3),
        function(tt, pt, ht, Lt, Rt) {
          var At;
          for (At = 0; At < Rt; At++) ht[Lt + At] = tt[pt + At]
        }(tt, pt, Lt, Rt, ht), Rt + ht
    }

    function Ut(tt, pt, ht, Lt) {
      return Lt < 12 && ht < 2048 ? (tt[pt] = 1 + (Lt - 4 << 2) + (ht >>> 8 << 5), tt[pt + 1] = 255 & ht, pt + 2) : (tt[pt] = 2 + (Lt - 1 << 2), tt[pt + 1] = 255 & ht, tt[pt + 2] = ht >>> 8, pt + 3)
    }

    function Gt(tt, pt, ht, Lt) {
      for (; Lt >= 68;) pt = Ut(tt, pt, ht, 64), Lt -= 64;
      return Lt > 64 && (pt = Ut(tt, pt, ht, 60), Lt -= 60), Ut(tt, pt, ht, Lt)
    }

    function et(tt, pt, Ut, et, kt) {
      for (var mt = 1; 1 << mt <= Ut && mt <= 14;) mt += 1;
      var Tt = 32 - (mt -= 1);
      "undefined" === typeof ht[mt] && (ht[mt] = new Uint16Array(1 << mt));
      var Ot, rt = ht[mt];
      for (Ot = 0; Ot < rt.length; Ot++) rt[Ot] = 0;
      var ft, Kt, it, qt, ot, It, Qt, Yt, Bt, Dt, Mt = pt + Ut,
        Ct = pt,
        jt = pt,
        lt = !0;
      if (Ut >= 15)
        for (ft = Mt - 15, it = Lt(Rt(tt, pt += 1), Tt); lt;) {
          It = 32, qt = pt;
          do {
            if (Kt = it, Qt = It >>> 5, It += 1, qt = (pt = qt) + Qt, pt > ft) {
              lt = !1;
              break
            }
            it = Lt(Rt(tt, qt), Tt), ot = Ct + rt[Kt], rt[Kt] = pt - Ct
          } while (!At(tt, pt, ot));
          if (!lt) break;
          kt = bt(tt, jt, pt - jt, et, kt);
          do {
            for (Yt = pt, Bt = 4; pt + Bt < Mt && tt[pt + Bt] === tt[ot + Bt];) Bt += 1;
            if (pt += Bt, kt = Gt(et, kt, Yt - ot, Bt), jt = pt, pt >= ft) {
              lt = !1;
              break
            }
            rt[Lt(Rt(tt, pt - 1), Tt)] = pt - 1 - Ct, ot = Ct + rt[Dt = Lt(Rt(tt, pt), Tt)], rt[Dt] = pt - Ct
          } while (At(tt, pt, ot));
          if (!lt) break;
          it = Lt(Rt(tt, pt += 1), Tt)
        }
      return jt < Mt && (kt = bt(tt, jt, Mt - jt, et, kt)), kt
    }

    function kt(tt) {
      this.array = tt
    }
    kt.prototype.maxCompressedLength = function() {
      var tt = this.array.length;
      return 32 + tt + Math.floor(tt / 6)
    }, kt.prototype.compressToBuffer = function(tt) {
      var pt, ht = this.array,
        Lt = ht.length,
        Rt = 0,
        At = 0;
      for (At = function(tt, pt, ht) {
          do {
            pt[ht] = 127 & tt, (tt >>>= 7) > 0 && (pt[ht] += 128), ht += 1
          } while (tt > 0);
          return ht
        }(Lt, tt, At); Rt < Lt;) At = et(ht, Rt, pt = Math.min(Lt - Rt, 65536), tt, At), Rt += pt;
      return At
    }, pt.d = kt
  },
  44253: (tt, pt) => {
    var ht = [0, 255, 65535, 16777215, 4294967295];

    function Lt(tt, pt, ht, Lt, Rt) {
      var At;
      for (At = 0; At < Rt; At++) ht[Lt + At] = tt[pt + At]
    }

    function Rt(tt, pt, ht, Lt) {
      var Rt;
      for (Rt = 0; Rt < Lt; Rt++) tt[pt + Rt] = tt[pt - ht + Rt]
    }

    function At(tt) {
      this.array = tt, this.pos = 0
    }
    At.prototype.readUncompressedLength = function() {
      for (var tt, pt, ht = 0, Lt = 0; Lt < 32 && this.pos < this.array.length;) {
        if (tt = this.array[this.pos], this.pos += 1, (pt = 127 & tt) << Lt >>> Lt !== pt) return -1;
        if (ht |= pt << Lt, tt < 128) return ht;
        Lt += 7
      }
      return -1
    }, At.prototype.uncompressToBuffer = function(tt) {
      for (var pt, At, bt, Ut, Gt = this.array, et = Gt.length, kt = this.pos, mt = 0; kt < Gt.length;)
        if (pt = Gt[kt], kt += 1, 0 === (3 & pt)) {
          if ((At = 1 + (pt >>> 2)) > 60) {
            if (kt + 3 >= et) return !1;
            bt = At - 60, At = 1 + ((At = Gt[kt] + (Gt[kt + 1] << 8) + (Gt[kt + 2] << 16) + (Gt[kt + 3] << 24)) & ht[bt]), kt += bt
          }
          if (kt + At > et) return !1;
          Lt(Gt, kt, tt, mt, At), kt += At, mt += At
        } else {
          switch (3 & pt) {
            case 1:
              At = 4 + (pt >>> 2 & 7), Ut = Gt[kt] + (pt >>> 5 << 8), kt += 1;
              break;
            case 2:
              if (kt + 1 >= et) return !1;
              At = 1 + (pt >>> 2), Ut = Gt[kt] + (Gt[kt + 1] << 8), kt += 2;
              break;
            case 3:
              if (kt + 3 >= et) return !1;
              At = 1 + (pt >>> 2), Ut = Gt[kt] + (Gt[kt + 1] << 8) + (Gt[kt + 2] << 16) + (Gt[kt + 3] << 24), kt += 4
          }
          if (0 === Ut || Ut > mt) return !1;
          Rt(tt, mt, Ut, At), mt += At
        } return !0
    }, pt.e = At
  },
  44240: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      SessionReplayRecorder: () => Ah
    });
    const Lt = {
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
      Rt = {
        ...Lt,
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
      At = {
        desktop: Lt,
        mobile: {
          ...Rt,
          maxFps: 5
        },
        tablet: Rt
      };
    var bt = ht(5120),
      Ut = ht(5164),
      Gt = ht(26),
      et = ht(37423);
    const kt = [2, 4, 9, 3],
      mt = bt.e,
      Tt = [mt.MouseInteraction, mt.MouseMove, mt.TouchMove],
      Ot = [mt.MouseMove, mt.MouseInteraction, mt.Scroll, mt.ViewportResize, mt.Input, mt.TouchMove, mt.MediaInteraction, mt.Drag],
      rt = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function ft(tt) {
      if ("object" !== typeof tt || null === tt || Array.isArray(tt)) return !1;
      const pt = tt.timestamp;
      return "number" === typeof pt && pt > 0 && pt <= 864e13
    }

    function Kt(tt) {
      var pt;
      return tt.type === bt.d.IncrementalSnapshot ? null === (pt = tt.data) || void 0 === pt ? void 0 : pt.source : void 0
    }
    class it {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(tt) {
        this.eventCount++;
        const pt = Kt(tt);
        this.timestamps.push(tt.timestamp), this.active.push(function(tt) {
          var pt;
          return Ot.includes(Kt(tt)) || tt.type === bt.d.Custom && (null === (pt = tt.data) || void 0 === pt ? void 0 : pt.tag) === bt.n.active
        }(tt));
        const ht = function(tt) {
          var pt;
          const ht = tt.data;
          if (tt.type === bt.d.Custom && "$json_ld" === (null === ht || void 0 === ht ? void 0 : ht.tag)) return;
          const Lt = "string" === typeof(null === ht || void 0 === ht ? void 0 : ht.href) ? ht.href.trim() : void 0,
            Rt = "string" === typeof(null === ht || void 0 === ht || null === (pt = ht.payload) || void 0 === pt ? void 0 : pt.href) ? ht.payload.href.trim() : void 0;
          return Lt || Rt || void 0
        }(tt);
        ht && this.addUrl(ht), pt === mt.MouseInteraction && kt.includes(tt.data.type) && this.clickCount++, pt === mt.Input && this.keypressCount++, Tt.includes(pt) && this.mouseActivityCount++;
        const Lt = tt.data;
        if (tt.type === bt.d.Plugin && "rrweb/console@1" === (null === Lt || void 0 === Lt ? void 0 : Lt.plugin)) {
          var Rt;
          const tt = rt.get(null === (Rt = Lt.payload) || void 0 === Rt ? void 0 : Rt.level);
          "warn" === tt ? this.consoleWarnCount++ : "error" === tt ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(tt) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: tt,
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
      addUrl(tt) {
        const pt = tt.slice(0, et.m);
        this.firstUrl ??= pt, this.urls.size < et.l && !this.urls.has(pt) && this.urlsLength + pt.length <= et.j && (this.urls.add(pt), this.urlsLength += pt.length)
      }
      activeMs() {
        var tt;
        const pt = this.timestamps.map(((tt, pt) => pt)).sort(((tt, pt) => this.timestamps[tt] - this.timestamps[pt]));
        let ht = 0,
          Lt = null,
          Rt = 0;
        for (const bt of pt) {
          const tt = this.timestamps[bt],
            pt = this.active[bt],
            Ut = !Lt || pt && !Lt.isActive || Lt.isActive && Rt + 5e3 < tt;
          var At;
          if (Rt = pt ? tt : Rt, Ut) null !== (At = Lt) && void 0 !== At && At.isActive && (ht += Math.max(1, Lt.end - Lt.start)), Lt = {
            start: tt,
            end: tt,
            isActive: pt
          };
          else Lt.end = tt
        }
        return null !== (tt = Lt) && void 0 !== tt && tt.isActive && (ht += Math.max(1, Lt.end - Lt.start)), Math.floor(ht)
      }
    }
    const qt = et.g / 3;
    class ot {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = tt, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new it, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get Cm() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(tt) {
        const pt = tt.events.filter(ft),
          ht = pt.map((pt => JSON.stringify([tt.windowId, pt]) + "\n"));
        if (0 === ht.length) return [];
        const Lt = [],
          Rt = ht.reduce(((tt, pt) => tt + pt.length), 0);
        !this.Cm && this.chars + Rt > this.chunkChars && Lt.push(this.finish());
        let At = !1;
        return pt.forEach(((tt, pt) => {
          const Rt = ht[pt];
          !this.Cm && this.chars + Rt.length > this.chunkChars && (Lt.push(this.finish()), At = !1), At || (this.counter.addMessage(), At = !0), this.counter.addEvent(tt), this.lines.push(Rt), this.chars += Rt.length, this.startMs = Math.min(this.startMs, tt.timestamp), this.endMs = Math.max(this.endMs, tt.timestamp), this.holdsSnapshot ||= tt.type === bt.d.FullSnapshot || tt.type === bt.d.Meta
        })), Lt.filter((tt => null !== tt))
      }
      finish() {
        if (this.Cm) return null;
        const {
          startMs: tt,
          endMs: pt,
          counter: ht,
          holdsSnapshot: Lt,
          chunkIndex: Rt,
          tailedChars: At
        } = this, bt = {
          text: this.lines.join(""),
          startMs: tt,
          endMs: pt,
          counter: ht,
          holdsSnapshot: Lt,
          chunkIndex: Rt,
          tailedChars: At
        };
        return this.reset(), bt
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > qt) return null;
        const tt = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, tt
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new it, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function It(tt) {
      let {
        text: pt
      } = tt;
      return pt.length <= qt
    }

    function Qt(tt) {
      const {
        text: pt,
        startMs: ht,
        endMs: Lt,
        counter: Rt,
        chunkIndex: At,
        tailedChars: bt
      } = tt;
      return bt !== pt.length && It(tt) ? {
        chunkIndex: At,
        fromChar: bt,
        text: pt.slice(bt),
        startMs: ht,
        endMs: Lt,
        summary: Rt.finish(0)
      } : null
    }

    function Yt(tt, pt) {
      let {
        startMs: ht,
        endMs: Lt,
        counter: Rt,
        holdsSnapshot: At
      } = tt, {
        bytes: bt,
        inflatedBytes: Ut
      } = pt;
      return bt.byteLength > et.e || Ut > et.g ? (console.warn(`Session replay: dropped a ${Ut}-byte page recording chunk, over the size limits`), null) : {
        bytes: bt,
        startMs: ht,
        endMs: Lt,
        summary: Rt.finish(Ut),
        holdsSnapshot: At
      }
    }
    var Bt = ht(44247);
    class Dt {
      constructor(tt, pt, ht, Lt, Rt) {
        this.uploader = tt, this.timing = pt, this.journal = ht, this.packer = Lt, this.exit = Rt, this.writer = new ot, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(tt) {
        this.pack(this.writer.add(tt)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const pt = this.journal;
        null === pt || null !== this.tailTimer || this.writer.Cm || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const tt = this.writer.takeTail();
          null !== tt && pt.domTail(tt)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const tt = this.writer.finish();
        this.pack(null === tt ? [] : [tt])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.Cm) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const tt = this.packing[this.packing.length - 1];
        return void 0 !== tt ? new Promise((pt => {
          const ht = tt.onQueued;
          tt.onQueued = () => {
            null === ht || void 0 === ht || ht(), pt()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(tt) {
        const pt = tt.filter((tt => {
            const pt = function(tt) {
              let {
                text: pt
              } = tt;
              return pt.length <= et.g || (console.warn(`Session replay: dropped a page recording chunk of ${pt.length} characters, over the size limits`), !1)
            }(tt);
            var ht;
            pt || (null === (ht = this.journal) || void 0 === ht || ht.domTailDropped(tt.chunkIndex));
            return pt
          })),
          ht = this.journalWorks() && pt.every((tt => It(tt))) && this.packing.every((tt => tt.journalled));
        if (this.timing.packsNow(ht)) {
          for (const tt of pt) this.packing.push({
            text: tt,
            packed: null,
            journalled: this.tailHolds(tt)
          });
          for (const tt of [...this.packing]) this.packHere(tt);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const Lt of pt) {
          const tt = null === this.journal ? null : Qt(Lt);
          null !== tt && this.journal.domTail(tt);
          const pt = {
            text: Lt,
            packed: null,
            journalled: this.tailHolds(Lt)
          };
          this.packing.push(pt), this.packer.pack(Lt.text).then((tt => {
            pt.packed = tt, this.queuePacked()
          }), (() => {
            this.packHere(pt), this.queuePacked()
          }))
        }
      }
      packHere(tt) {
        const pt = this.packing.indexOf(tt);
        if (!(pt < 0)) try {
          tt.packed ??= (0, Bt.b)(tt.text.text)
        } catch (Rt) {
          var ht, Lt;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", Rt), this.packing.splice(pt, 1), null === (ht = this.journal) || void 0 === ht || ht.domTailDropped(tt.text.chunkIndex), null === (Lt = tt.onQueued) || void 0 === Lt || Lt.call(tt)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(tt) {
        return this.journalWorks() && It(tt)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: tt,
            packed: pt,
            onQueued: ht
          } = this.packing.shift();
          this.enqueue(tt.chunkIndex, Yt(tt, pt)), null === ht || void 0 === ht || ht()
        }
      }
      enqueue(tt, pt) {
        var ht, Lt;
        if (null === pt) return void(null === (Lt = this.journal) || void 0 === Lt || Lt.domTailDropped(tt));
        const {
          startMs: Rt,
          endMs: At,
          summary: bt,
          holdsSnapshot: Ut
        } = pt, Gt = pt.bytes.buffer, et = {
          startMs: Rt,
          endMs: At,
          byteLength: Gt.byteLength,
          summary: bt
        }, kt = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: Gt,
          meta: {
            type: "dom",
            chunk: et
          },
          dropLast: Ut
        };
        if (null !== (ht = this.exit) && void 0 !== ht && ht.takes(Gt.byteLength)) return void this.exit.send(kt, tt);
        const mt = this.uploader.enqueue(kt);
        var Tt, Ot;
        null === mt ? null === (Tt = this.journal) || void 0 === Tt || Tt.domTailDropped(tt) : null === (Ot = this.journal) || void 0 === Ot || Ot.domQueued(mt, Gt, et, tt)
      }
    }
    var Mt = ht(44265),
      Ct = ht(44286),
      jt = ht(5600),
      lt = ht(44270),
      Xt = ht(8889),
      st = ht(44279),
      dt = ht(44301),
      Wt = ht(44310),
      ut = ht(44314);

    function Pt() {
      return (0, st.d)().manifestUrl
    }
    const gt = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class Ft {
      constructor(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = pt, this.sendEnabled = ht, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...gt,
          ...Lt
        };
        const Rt = Math.round((0, lt.b)());
        this.manifest = {
          recordingId: tt,
          startedAtMs: Rt,
          endedAtMs: Rt,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(tt, pt, ht) {
        const Lt = {
            sequence: tt,
            ...pt,
            startMs: Math.round(pt.startMs),
            endMs: Math.round(pt.endMs),
            ...null === ht ? {} : {
              parts: ht
            }
          },
          Rt = this.manifest.videoSegments.findIndex((pt => pt.sequence === tt)); - 1 === Rt ? this.manifest.videoSegments.push(Lt) : this.manifest.videoSegments[Rt] = Lt, this.sendSoon()
      }
      setStill(tt, pt) {
        var ht, Lt;
        tt > (null !== (ht = null === (Lt = this.manifest.still) || void 0 === Lt ? void 0 : Lt.atMs) && void 0 !== ht ? ht : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(tt),
          sequence: pt
        }, this.sendSoon())
      }
      addTelemetrySegment(tt, pt, ht) {
        this.manifest.telemetrySegments.push({
          sequence: tt,
          startMs: Math.round(pt),
          endMs: Math.round(ht)
        }), this.sendSoon()
      }
      addDomSegment(tt) {
        this.pendingDom.add(tt), this.sendSoon(2e3)
      }
      addCreatorGrant(tt, pt) {
        this.creatorGrants.set(tt, pt)
      }
      gameJoined(tt) {
        this.gameLeft(), this.manifest.games.push({
          ...tt,
          joinedAtMs: Math.round((0, lt.b)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(tt) {
        const pt = this.manifest.games.at(-1);
        return !(!pt || (null === tt ? null !== pt.leftAtMs : pt.gameNameWithVariation !== tt)) && (pt.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(tt) {
        const pt = this.manifest.games.at(-1);
        pt && null === pt.leftAtMs && (pt[tt] = !0)
      }
      updateCurrentStay(tt) {
        var pt, ht, Lt;
        const Rt = this.manifest.games.at(-1);
        if (!Rt || null !== Rt.leftAtMs) return !1;
        const At = (0, Xt.m)(Rt.furthestStep, tt.furthestStep),
          bt = Math.max(null !== (pt = Rt.unboundKeyPresses) && void 0 !== pt ? pt : 0, null !== (ht = tt.unboundKeyPresses) && void 0 !== ht ? ht : 0);
        return (At !== Rt.furthestStep || bt !== (null !== (Lt = Rt.unboundKeyPresses) && void 0 !== Lt ? Lt : 0)) && (void 0 !== At && (Rt.furthestStep = At), bt > 0 && (Rt.unboundKeyPresses = bt), !0)
      }
      gameLeft() {
        const tt = this.manifest.games.at(-1);
        tt && null === tt.leftAtMs && (tt.leftAtMs = Math.round((0, lt.b)()))
      }
      sendSoon() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(tt, (() => []))
      }
      sendShortly(tt) {
        this.schedule(1e3, tt)
      }
      send() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var pt;
        if (this.sending) return void(this.queuedSend = nt(null !== (pt = this.queuedSend) && void 0 !== pt ? pt : [], tt));
        const ht = this.prepareSend(tt);
        null !== ht && (this.sending = !0, this.postInTurn(ht).then((tt => {
          this.sending = !1, this.retries = "retryLater" === tt ? this.retries + 1 : 0;
          const pt = this.queuedSend;
          null !== pt ? (this.queuedSend = null, this.send(pt)) : "retryLater" === tt && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: ht
          }
          of null !== (pt = this.prepareSend(tt)) && void 0 !== pt ? pt : []) {
          var pt;
          dt.e.sendBeacon(Pt(), JSON.stringify(ht)) || (0, Wt.b)(Pt(), ht)
        }
      }
      async postInTurn(tt) {
        for (const {
            request: pt,
            items: ht
          }
          of tt) {
          const tt = await (0, Wt.b)(Pt(), pt);
          if ("retryLater" === tt) return tt;
          for (const pt of ht) pt.ack("uploaded" === tt);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(tt, pt) {
        const ht = Date.now() + tt;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= ht) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const Lt = setTimeout((() => {
          this.send(pt())
        }), tt);
        this.sendTimer = {
          timer: Lt,
          dueMs: ht
        }
      }
      prepareSend(tt) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, lt.b)());
        const pt = this.pendingItems(tt);
        return this.options.onSend({
          ...this.manifest,
          games: pt.flatMap((tt => "games" === tt.list ? [tt.value] : []))
        }), (0, ut.c)(this.requestBase(this.manifest.endedAtMs), pt)
      }
      requestBase(tt) {
        const {
          recordingId: pt,
          startedAtMs: ht,
          still: Lt
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: pt,
            startedAtMs: ht,
            endedAtMs: tt,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === Lt ? {} : {
              still: Lt
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(tt) {
        const pt = [];
        for (const Lt of this.creatorGrants.values()) this.ackedGrants.has(Lt) || pt.push({
          list: "creatorGrants",
          value: Lt,
          ack: () => {
            this.ackedGrants.add(Lt)
          }
        });
        for (const Lt of this.manifest.games) {
          const tt = JSON.stringify(Lt);
          this.ackedGames.get(Lt) !== tt && pt.push({
            list: "games",
            value: {
              ...Lt
            },
            ack: () => {
              this.ackedGames.set(Lt, tt)
            }
          })
        }
        for (const Lt of this.manifest.videoSegments) this.ackedVideo.get(Lt.sequence) !== Lt && pt.push({
          list: "videoSegments",
          value: Lt,
          ack: tt => {
            this.ackedVideo.set(Lt.sequence, Lt), tt && this.options.onListed({
              list: "videoSegments",
              value: Lt
            })
          }
        });
        const ht = new Set;
        for (const Lt of this.manifest.telemetrySegments) ht.add(Lt.sequence), this.ackedTelemetry.has(Lt) || pt.push({
          list: "telemetrySegments",
          value: Lt,
          ack: tt => {
            this.ackedTelemetry.add(Lt), tt && this.options.onListed({
              list: "telemetrySegments",
              value: Lt
            })
          }
        });
        for (const Lt of this.pendingDom) pt.push({
          list: "domSegments",
          value: Lt,
          ack: tt => {
            this.pendingDom.delete(Lt), tt && this.options.onListed({
              list: "domSegments",
              value: Lt
            })
          }
        });
        for (const Lt of nt([], tt)) ht.has(Lt.sequence) || pt.push({
          list: "telemetrySegments",
          value: Lt,
          ack: () => {}
        });
        return pt
      }
    }

    function nt(tt, pt) {
      const ht = [...tt];
      for (const Lt of pt) ht.some((tt => tt.sequence === Lt.sequence)) || ht.push({
        sequence: Lt.sequence,
        startMs: Math.round(Lt.startMs),
        endMs: Math.round(Lt.endMs)
      });
      return ht
    }
    class vt {
      constructor(tt, pt, ht, Lt) {
        this.manifest = tt, this.uploader = pt, this.journal = ht, this.leaving = Lt
      }
      takes(tt) {
        return this.leaving() && tt <= Ct.d
      }
      send(tt, pt) {
        var ht;
        const Lt = this.uploader.takeSequence("dom"),
          {
            chunk: Rt
          } = tt.meta;
        null === (ht = this.journal) || void 0 === ht || ht.domQueued(Lt, tt.bytes, Rt, pt);
        const At = this.manifest.requestBase(Math.max(Math.round((0, lt.b)()), Rt.endMs)),
          bt = {
            ...At,
            manifest: {
              ...At.manifest,
              domSegments: [{
                sequence: Lt,
                ...Rt
              }]
            },
            domChunks: [(0, jt.k)(new Uint8Array(tt.bytes))]
          };
        (0, Wt.b)(Pt(), bt).then((pt => {
          var ht;
          "uploaded" === pt ? null === (ht = this.journal) || void 0 === ht || ht.domSettled(Lt) : this.uploader.enqueue({
            ...tt,
            sequence: Lt
          })
        }))
      }
    }
    var Zt = ht(5461),
      yt = ht(97),
      Nt = ht(111),
      wt = ht(39),
      xt = ht(6677);
    const Ht = {
      logStats: !1
    };

    function Vt(tt) {
      const pt = wt.g.getItem(tt);
      return "number" === typeof pt && Number.isFinite(pt) ? pt : null
    }

    function ct(tt, pt, ht, Lt) {
      const Rt = wt.g.getItem(tt);
      return Rt === pt ? [(0, yt.getOperatingSystem)()] : Rt === ht ? [] : Lt
    }

    function zt(tt) {
      const pt = wt.g.getItem("replayGrab");
      return "stream" === pt ? [(0, Zt.c)()] : "videoFrame" === pt || "bitmap" === pt ? [] : tt
    }
    var Et = ht(37417),
      St = ht(1434),
      Jt = ht(44321),
      tp = ht(44325);

    function pp(tt) {
      return `replayJoiner/${tt}`
    }
    class hp {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dt.e;
        this.baseUrl = tt, this.keepalive = pt
      }
      postPart(tt, pt) {
        const ht = (0, Jt.c)(tt, pt),
          Lt = Et.q + (0, Et.w)(ht.size);
        return this.post(Et.g, ht, ht.size, Lt, tt.sequence)
      }
      finish(tt) {
        const pt = JSON.stringify(tt);
        return this.post(Et.b, pt, (0, dt.i)(pt), 2 * Et.q, tt.sequence)
      }
      release(tt) {
        return !this.keepalive.isInFlight(pp(tt.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Et.o}`, JSON.stringify(tt))
      }
      async post(tt, pt, ht, Lt, Rt) {
        const At = `${this.baseUrl}${tt}`,
          bt = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: pt,
            signal: (0, St.t)(Lt)
          },
          Ut = ht <= dt.d ? await this.keepalive.fetch(At, bt, ht, pp(Rt)) : await fetch(At, bt);
        if (!Ut.ok) throw new tp.d(`Part joiner ${tt} failed with ${Ut.status}`, Ut.status);
        return await Ut.json()
      }
    }

    function Lp(tt) {
      return {
        releaseUrl: `${tt.url}${Et.o}`,
        token: tt.token,
        relay: {
          url: `${tt.url}${Et.k}`,
          maxBytes: Et.f
        }
      }
    }
    var Rp = ht(6686);

    function Ap(tt) {
      return {
        ...tt,
        videoSegments: [],
        telemetrySegments: [],
        games: tt.games.map((tt => ({
          ...tt
        })))
      }
    }
    class bp {
      constructor(tt, pt, ht, Lt) {
        var Rt;
        this.journal = tt, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: pt.recordingId,
          uploadToken: pt.uploadToken,
          expiresAtMs: pt.expiresAtMs,
          nextVideoSequence: 0,
          manifest: Ap(ht),
          endpoints: Lt,
          lateUploadUntilMs: pt.expiresAtMs + Ct.h,
          ...void 0 === pt.partJoiner ? {} : {
            partJoiner: Lp(pt.partJoiner)
          }
        }, null === (Rt = navigator.locks) || void 0 === Rt || Rt.request((0, Rp.s)(pt.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(tt) {
        this.record.manifest = Ap(tt), this.putRecording()
      }
      videoQueued(tt, pt) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, pt + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), tt, pt)
      }
      videoPartLanded(tt, pt, ht) {
        this.landedVideo.set(tt, {
          segmentId: tt,
          ...pt
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: tt,
          ...pt
        }, ht)
      }
      telemetryQueued(tt, pt, ht, Lt) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: tt,
          startMs: ht,
          endMs: Lt,
          bytes: pt
        })
      }
      videoUploaded(tt) {
        this.journal.removeVideoChunks(this.record.recordingId, tt)
      }
      videoSettled(tt) {
        this.landedVideo.delete(tt), this.journal.removeVideo(this.record.recordingId, tt)
      }
      telemetryLanded(tt, pt, ht, Lt) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: tt,
          startMs: ht,
          endMs: Lt,
          bytes: pt,
          landed: !0
        })
      }
      telemetrySettled(tt) {
        this.journal.removeTelemetry(this.record.recordingId, tt)
      }
      domQueued(tt, pt, ht, Lt) {
        var Rt;
        this.record.nextDomSequence = Math.max(null !== (Rt = this.record.nextDomSequence) && void 0 !== Rt ? Rt : 0, tt + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: tt,
          chunk: ht,
          bytes: pt
        }, Lt)
      }
      domTail(tt) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...tt
        })
      }
      domTailDropped(tt) {
        this.journal.removeDomTail(this.record.recordingId, tt)
      }
      domLanded(tt, pt) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: tt,
          chunk: pt,
          bytes: null
        })
      }
      domSettled(tt) {
        this.journal.removeDom(this.record.recordingId, tt)
      }
      timelineQueued(tt) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: tt.uuid,
          event: tt
        })
      }
      timelineSettled(tt) {
        this.journal.removeTimeline(this.record.recordingId, tt)
      }
      setMarker() {
        wt.g.setItem(Rp.p, !0)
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
    class Up {
      constructor(tt) {
        this.deps = tt, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(tt) {
        document.addEventListener("visibilitychange", (() => {
          const tt = document.hidden;
          this.deps.writeEvent(tt ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: tt
          }), tt ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: tt
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: tt
        }), window.addEventListener("pagehide", (tt => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), tt.persisted || this.deps.releaseJoined()
        }), {
          signal: tt
        })
      }
      flushTelemetryOnExit() {
        const tt = performance.now();
        tt - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = tt)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((tt => {
          let {
            sequence: pt,
            meta: ht
          } = tt;
          return "telemetry" === ht.type ? [{
            sequence: pt,
            startMs: ht.startMs,
            endMs: ht.endMs
          }] : []
        }))
      }
    }
    var Gp = ht(39649),
      ep = ht.n(Gp);

    function kp() {
      return ep()('/*! For license information please see sessionReplayVideo.worker.e11c7246.worker.js.LICENSE.txt */\n(()=>{var tt={9:()=>{}},pt={};function ht(Lt){var Rt=pt[Lt];if(void 0!==Rt)return Rt.exports;var At=pt[Lt]={exports:{}};return tt[Lt](At,At.exports,ht),At.exports}(()=>{var tt,pt=Object.getPrototypeOf?tt=>Object.getPrototypeOf(tt):tt=>tt.__proto__;ht.t=function(Lt,Rt){if(1&Rt&&(Lt=this(Lt)),8&Rt)return Lt;if("object"===typeof Lt&&Lt){if(4&Rt&&Lt.__esModule)return Lt;if(16&Rt&&"function"===typeof Lt.then)return Lt}var At=Object.create(null);ht.r(At);var bt={};tt=tt||[null,pt({}),pt([]),pt(pt)];for(var Ut=2&Rt&&Lt;"object"==typeof Ut&&!~tt.indexOf(Ut);Ut=pt(Ut))Object.getOwnPropertyNames(Ut).forEach((tt=>bt[tt]=()=>Lt[tt]));return bt.default=()=>Lt,ht.d(At,bt),At}})(),ht.d=(tt,pt)=>{for(var Lt in pt)ht.o(pt,Lt)&&!ht.o(tt,Lt)&&Object.defineProperty(tt,Lt,{enumerable:!0,get:pt[Lt]})},ht.o=(tt,pt)=>Object.prototype.hasOwnProperty.call(tt,pt),ht.r=tt=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(tt,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(tt,"__esModule",{value:!0})};const Lt="bloxdSessionReplayTails";const Rt=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function At(tt){return new Promise(((pt,ht)=>{tt.onsuccess=()=>{pt(tt.result)},tt.onerror=()=>{ht(tt.error)}}))}function bt(tt){return new Promise(((pt,ht)=>{tt.oncomplete=()=>{pt()},tt.onerror=()=>{ht(tt.error)},tt.onabort=()=>{var pt;ht(null!==(pt=tt.error)&&void 0!==pt?pt:new Error("IndexedDB transaction aborted"))}}))}function Ut(tt){return IDBKeyRange.bound([tt],[tt,[]])}function Gt(tt,pt){return IDBKeyRange.bound([tt,pt],[tt,pt,[]])}class et{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(tt){this.write(["recordings"],(pt=>{pt.objectStore("recordings").put(tt)}))}putVideoSequence(tt,pt,ht){this.write(["recordings","videoSequences"],(Lt=>{Lt.objectStore("recordings").put(tt),Lt.objectStore("videoSequences").put({recordingId:tt.recordingId,segmentId:pt,sequence:ht})}))}appendVideo(tt,pt){this.write(["videoHeaders","videoChunks"],(ht=>{ht.objectStore("videoHeaders").put(tt);const Lt=ht.objectStore("videoChunks");for(const tt of pt)Lt.put(tt)}))}putVideoProgress(tt,pt){this.write(["videoProgress","videoChunks"],(ht=>{if(ht.objectStore("videoProgress").put(tt),pt>0){const{recordingId:Lt,segmentId:Rt}=tt;ht.objectStore("videoChunks").delete(IDBKeyRange.bound([Lt,Rt,0],[Lt,Rt,pt],!1,!0))}}))}removeVideoChunks(tt,pt){this.write(["videoChunks"],(ht=>{ht.objectStore("videoChunks").delete(Gt(tt,pt))}))}removeVideo(tt,pt){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(ht=>{ht.objectStore("videoHeaders").delete([tt,pt]),ht.objectStore("videoChunks").delete(Gt(tt,pt)),ht.objectStore("videoSequences").delete([tt,pt]),ht.objectStore("videoProgress").delete([tt,pt])}))}putTelemetry(tt){this.write(["telemetry"],(pt=>{pt.objectStore("telemetry").put(tt)}))}removeTelemetry(tt,pt){this.write(["telemetry"],(ht=>{ht.objectStore("telemetry").delete([tt,pt])}))}putDom(tt){this.write(["dom"],(pt=>{pt.objectStore("dom").put(tt)}))}queueDom(tt,pt,ht){this.write(["recordings","dom","domTail"],(Lt=>{Lt.objectStore("recordings").put(tt),Lt.objectStore("dom").put(pt),Lt.objectStore("domTail").delete(Gt(pt.recordingId,ht))}),(Lt=>{console.warn(`Session replay couldn\'t journal page recording chunk ${pt.sequence}; a closing tab may lose it.`,Lt),this.write(["recordings","domTail"],(Lt=>{Lt.objectStore("recordings").put(tt),Lt.objectStore("domTail").delete(Gt(pt.recordingId,ht))}))}))}putDomTail(tt){this.tailRecordings.add(tt.recordingId),this.write(["domTail"],(pt=>{pt.objectStore("domTail").put(tt)}))}removeDomTail(tt,pt){this.write(["domTail"],(ht=>{ht.objectStore("domTail").delete(Gt(tt,pt))}))}removeDom(tt,pt){this.write(["dom"],(ht=>{ht.objectStore("dom").delete([tt,pt])}))}putTimeline(tt){this.write(["timeline"],(pt=>{pt.objectStore("timeline").put(tt)}))}removeTimeline(tt,pt){0!==pt.length&&this.write(["timeline"],(ht=>{const Lt=ht.objectStore("timeline");for(const Rt of pt)Lt.delete([tt,Rt])}))}async listRecordings(){const tt=await this.open();return await At(tt.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(tt){const pt=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),ht=Ut(tt.recordingId),Lt=tt=>At(pt.objectStore(tt).getAll(ht)),[Rt,bt,Gt,et,kt,mt,Tt,Ot]=await Promise.all([Lt("videoHeaders"),Lt("videoChunks"),Lt("videoSequences"),Lt("videoProgress"),Lt("telemetry"),Lt("dom"),Lt("domTail"),Lt("timeline")]);return{recording:tt,telemetry:kt,dom:mt,domTails:Tt,timeline:Ot,video:Rt.map((tt=>{var pt,ht,Lt;return{header:tt,sequence:null!==(pt=null===(ht=Gt.find((pt=>pt.segmentId===tt.segmentId)))||void 0===ht?void 0:ht.sequence)&&void 0!==pt?pt:null,progress:null!==(Lt=et.find((pt=>pt.segmentId===tt.segmentId)))&&void 0!==Lt?Lt:null,chunks:bt.filter((pt=>pt.segmentId===tt.segmentId))}}))}}async deleteRecording(tt){const pt=(await this.open()).transaction([...Rt],"readwrite");pt.objectStore("recordings").delete(tt);for(const ht of Rt.slice(1))pt.objectStore(ht).delete(Ut(tt));await bt(pt)}async forgetSent(tt,pt){const ht=(await this.open()).transaction([...Rt],"readwrite"),{recordingId:Lt}=tt;ht.objectStore("recordings").put(tt);for(const Rt of pt.videoSegmentIds)ht.objectStore("videoHeaders").delete([Lt,Rt]),ht.objectStore("videoChunks").delete(Gt(Lt,Rt)),ht.objectStore("videoSequences").delete([Lt,Rt]),ht.objectStore("videoProgress").delete([Lt,Rt]);for(const Rt of pt.telemetrySequences)ht.objectStore("telemetry").delete([Lt,Rt]);for(const Rt of pt.domSequences)ht.objectStore("dom").delete([Lt,Rt]);for(const Rt of pt.domTailChunks)ht.objectStore("domTail").delete(Gt(Lt,Rt));for(const Rt of pt.timelineUuids)ht.objectStore("timeline").delete([Lt,Rt]);await bt(ht)}write(tt,pt){let ht=arguments.length>2&&void 0!==arguments[2]?arguments[2]:tt=>{this.fail(tt)};if(this.failed)return;const Lt=Lt=>{try{var Rt;const At=Lt.transaction(tt,"readwrite");pt(At),null===(Rt=At.commit)||void 0===Rt||Rt.call(At),bt(At).catch(ht)}catch(At){ht(At)}};null===this.db?this.open().then(Lt,(tt=>{this.fail(tt)})):Lt(this.db)}fail(tt){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",tt),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const tt=tt=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",tt)};try{const pt=this.db.transaction(["domTail"],"readwrite");for(const tt of this.tailRecordings)pt.objectStore("domTail").delete(Ut(tt));bt(pt).catch(tt)}catch(pt){tt(pt)}}open(){return this.opening??=new Promise(((tt,pt)=>{const ht=indexedDB.open(Lt,5);ht.onupgradeneeded=tt=>{const pt=ht.result;tt.oldVersion<1&&(pt.createObjectStore("recordings",{keyPath:"recordingId"}),pt.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),pt.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),pt.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),pt.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),tt.oldVersion<2&&pt.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),tt.oldVersion<3&&pt.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),tt.oldVersion<4&&pt.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),pt.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let Rt=!1;ht.onblocked=()=>{Rt=!0,pt(new Error("An older tab holds the upload journal at an earlier version"))},ht.onsuccess=()=>{Rt?ht.result.close():(this.db=ht.result,this.db.onversionchange=()=>{var tt;this.dropTails(),null===(tt=this.db)||void 0===tt||tt.close(),this.db=null,this.opening=null},tt(ht.result))},ht.onerror=()=>{pt(ht.error)}})),this.opening}}const kt=.56,mt=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:kt},{fpsScale:.5,areaScale:kt},{fpsScale:1/3,areaScale:kt},{fpsScale:1/6,areaScale:kt},{fpsScale:0,areaScale:kt}];function Tt(tt,pt){const{maxFps:ht,maxMacroblocks:Lt}=tt;return{maxFps:Math.max(Math.min(2,ht),Math.round(ht*pt.fpsScale)),maxMacroblocks:Math.max(Math.min(510,Lt),Math.floor(Lt*pt.areaScale))}}class Ot{constructor(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:mt.length-1;this.lowestLevel=tt,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return mt[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(tt){this.firstSampleMs??=tt.nowMs;const pt=null!==tt.pingMs&&tt.pingMs>300,ht=tt.nowMs-this.firstSampleMs>=3e4;ht&&(null!==tt.gameFps&&tt.gameFps<24||pt)?this.gameStrugglingSinceMs??=tt.nowMs:this.gameStrugglingSinceMs=null,ht&&tt.encoderBackpressureDrops>0?this.backpressureSinceMs??=tt.nowMs:this.backpressureSinceMs=null;const Lt=null!==this.backpressureSinceMs&&tt.nowMs-this.backpressureSinceMs>=3e3,Rt=Lt||null!==this.gameStrugglingSinceMs&&tt.nowMs-this.gameStrugglingSinceMs>=1e4,At=this.steppedDownForGameFps?45:24,bt=0===tt.encoderBackpressureDrops&&!pt&&(null===tt.gameFps||tt.gameFps>=At);return Rt?(this.healthySinceMs=null,this.level<this.lowestLevel&&tt.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=tt.nowMs,this.lastChangeReason=Lt?"encoderBackpressure":pt?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):bt&&0!==this.level?(this.healthySinceMs??=tt.nowMs,tt.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=tt.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function rt(tt,pt){return tt.width===pt.width&&tt.height===pt.height}function ft(tt){return Math.max(2,2*Math.floor(tt/2))}function Kt(tt){return Math.ceil(tt.width/16)*Math.ceil(tt.height/16)}function it(tt,pt,ht){const Lt=tt.bitrate*Kt(pt)/tt.maxMacroblocks;return ht*Math.min(tt.bitrate,Math.max(tt.minBitrate,Lt/ht))}class qt{constructor(tt){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/tt}setMaxFps(tt){const pt=1e3/tt;this.nextDueMs+=pt-this.intervalMs,this.intervalMs=pt}shouldKeep(tt){return!(tt<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=tt-this.nextDueMs>this.intervalMs?tt+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const ot=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],It=["variable","constant"],Qt=["realtime","quality"],Yt=["quality","realtime"];class Bt{constructor(){this.canvas=null,this.context=null}scale(tt,pt){if(tt.displayWidth===pt.width&&tt.displayHeight===pt.height)return tt;return this.contextFor(pt).drawImage(tt,0,0,pt.width,pt.height),new VideoFrame(this.canvas,{timestamp:tt.timestamp,alpha:"discard"})}contextFor(tt){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(tt.width,tt.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===tt.width&&this.canvas.height===tt.height||(this.canvas.width=tt.width,this.canvas.height=tt.height),this.context}}const Dt=[...[.7,.6,.5,.42,.35].map((tt=>({width:640,quality:tt}))),{width:480,quality:.35},{width:360,quality:.35}],Mt=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class Ct{constructor(tt,pt){this.steps=tt,this.targetBytes=pt,this.index=0}get step(){return this.steps[this.index]}record(tt){tt>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):tt<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class jt{constructor(tt){this.post=tt,this.full=new Ct(Dt,28e3),this.small=new Ct(Mt,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(tt,pt){if(!(this.failed||this.encoding||tt.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=tt.timestamp;try{const ht=lt(tt,tt.displayWidth,tt.displayHeight,this.full.step.width),Lt=lt(ht,ht.width,ht.height,this.small.step.width);this.encoding=!0,this.encode(ht,Lt,pt).finally((()=>{this.encoding=!1}))}catch(ht){this.fail(ht)}}}async encode(tt,pt,ht){try{const[Lt,Rt]=await Promise.all([tt.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),pt.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(Lt.size),this.small.record(Rt.size);const At=await Lt.arrayBuffer(),bt=Rt.size<=8192?await Rt.arrayBuffer():null;this.post({type:"still",bytes:At,small:bt,atMs:ht},null===bt?[At]:[At,bt])}catch(Lt){this.fail(Lt)}}fail(tt){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",tt)}}function lt(tt,pt,ht,Lt){const Rt=Math.min(Lt,pt),At=Math.max(1,Math.round(ht*Rt/pt)),bt=new OffscreenCanvas(Rt,At),Ut=bt.getContext("2d");if(null===Ut)throw new Error("no 2D context");return Ut.drawImage(tt,0,0,Rt,At),bt}let Xt=Date.now()-performance.now();function st(){const tt=performance.now(),pt=Date.now();return Math.abs(pt-(tt+Xt))>20&&(Xt=pt-tt),tt+Xt}function dt(tt){if(!tt)throw new Error("Assertion failed.")}const Wt=Math.PI/180,ut=(Math.PI,[1,0,0,0,1,0,0,0,1]),Pt=tt=>{const pt=tt*Wt,ht=Math.round(Math.cos(pt)),Lt=Math.round(Math.sin(pt));return[ht,Lt,0,-Lt,ht,0,0,0,1]},gt=(tt,pt)=>[1,0,0,0,1,0,tt,pt,1],Ft=(tt,pt)=>{const ht=new Array(9);for(let Lt=0;Lt<3;Lt++)for(let Rt=0;Rt<3;Rt++)ht[3*Lt+Rt]=tt[3*Lt]*pt[Rt]+tt[3*Lt+1]*pt[3+Rt]+tt[3*Lt+2]*pt[6+Rt];return ht},nt=tt=>tt&&tt[tt.length-1],vt=tt=>tt>=0&&tt<2**32,Zt=tt=>{let pt=0;for(;0===tt.readBits(1)&&pt<32;)pt++;if(pt>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<pt)-1+tt.readBits(pt)},yt=tt=>{const pt=Zt(tt);return 0===(1&pt)?-(pt>>1):pt+1>>1},Nt=tt=>tt.constructor===Uint8Array?tt:ArrayBuffer.isView(tt)?new Uint8Array(tt.buffer,tt.byteOffset,tt.byteLength):new Uint8Array(tt),wt=tt=>tt.constructor===DataView?tt:ArrayBuffer.isView(tt)?new DataView(tt.buffer,tt.byteOffset,tt.byteLength):new DataView(tt),xt="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const pt=new Uint8Array(3*tt.length);let ht=0;for(let Lt=0;Lt<tt.length;Lt++){let Rt=tt.charCodeAt(Lt);if(Rt<128)pt[ht++]=Rt;else if(Rt<2048)pt[ht++]=192|Rt>>6,pt[ht++]=128|63&Rt;else if(Rt<55296||Rt>57343)pt[ht++]=224|Rt>>12,pt[ht++]=128|Rt>>6&63,pt[ht++]=128|63&Rt;else{const At=Lt+1<tt.length?tt.charCodeAt(Lt+1):0;Rt<56320&&At>=56320&&At<=57343?(Rt=65536+(Rt-55296<<10)+(At-56320),Lt++,pt[ht++]=240|Rt>>18,pt[ht++]=128|Rt>>12&63,pt[ht++]=128|Rt>>6&63,pt[ht++]=128|63&Rt):(pt[ht++]=239,pt[ht++]=191,pt[ht++]=189)}}return pt.slice(0,ht)}},Ht=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new xt),Vt={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},ct={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},zt={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Et=tt=>!tt||null==tt.primaries&&null==tt.transfer&&null==tt.matrix&&null==tt.fullRange,St=tt=>tt instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&tt instanceof SharedArrayBuffer||ArrayBuffer.isView(tt);class Jt{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let tt;const pt=new Promise((pt=>{let ht=!1;tt=()=>{ht||(pt(),this.pending--,ht=!0)}})),ht=this.currentPromise;return this.currentPromise=pt,this.pending++,await ht,tt}}const tp=()=>{let tt,pt;return{promise:new Promise(((ht,Lt)=>{tt=ht,pt=Lt})),resolve:tt,reject:pt}},pp=tt=>{throw new Error(`Unexpected value: ${tt}`)},hp=(tt,pt,ht,Lt)=>{ht>>>=0,ht&=16777215,Lt?(tt.setUint8(pt,255&ht),tt.setUint8(pt+1,ht>>>8&255),tt.setUint8(pt+2,ht>>>16&255)):(tt.setUint8(pt,ht>>>16&255),tt.setUint8(pt+1,ht>>>8&255),tt.setUint8(pt+2,255&ht))},Lp="und",Rp=tt=>{let pt=0;for(;0!==tt;)tt&=tt-1,pt++;return pt},Ap=/^[a-z]{3}$/,bp=1e6*(1+Number.EPSILON);const Up=(async()=>{})().constructor,Gp=tt=>tt instanceof Up||tt instanceof Promise||"function"===typeof tt?.then,ep=function*(tt){for(const pt in tt){const ht=tt[pt];void 0!==ht&&(yield{key:pt,value:ht})}},kp=tt=>"number"===typeof tt&&!Number.isNaN(tt),mp=tt=>{dt(Number.isInteger(tt.num)),dt(Number.isInteger(tt.den)),dt(0!==tt.den);let pt=Math.abs(tt.num),ht=Math.abs(tt.den);for(;0!==ht;){const tt=pt%ht;pt=ht,ht=tt}const Lt=pt||1;return{num:tt.num/Lt,den:tt.den/Lt}};new Map,new Map;const Tp=tt=>Array.isArray(tt)?tt:[tt];class Op{constructor(){this._listeners=new Map}on(tt,pt,ht){this._listeners.has(tt)||this._listeners.set(tt,new Set);const Lt={fm:pt,once:ht?.once??!1};return this._listeners.get(tt).add(Lt),()=>{this._listeners.get(tt)?.delete(Lt)}}_emit(){for(var tt=arguments.length,pt=new Array(tt),ht=0;ht<tt;ht++)pt[ht]=arguments[ht];const[Lt,Rt]=pt,At=this._listeners.get(Lt);if(At)for(const Ut of At){try{Ut.fm(Rt)}catch(bt){console.error(bt)}Ut.once&&At.delete(Ut)}}}const rp=tt=>null!==tt&&"object"===typeof tt&&Object.getPrototypeOf(tt)===Object.prototype&&Object.values(tt).every((tt=>"string"===typeof tt));class fp{constructor(tt,pt){if(this.data=tt,this.mimeType=pt,!(tt instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof pt)throw new TypeError("mimeType must be a string.")}}class Kp{constructor(tt,pt,ht,Lt){if(this.data=tt,this.mimeType=pt,this.name=ht,this.description=Lt,!(tt instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==pt&&"string"!==typeof pt)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==ht&&"string"!==typeof ht)throw new TypeError("name, when provided, must be a string.");if(void 0!==Lt&&"string"!==typeof Lt)throw new TypeError("description, when provided, must be a string.")}}class ip{constructor(tt){this.bytes=tt,this.pos=0}seekToByte(tt){this.pos=8*tt}readBit(){const tt=Math.floor(this.pos/8),pt=this.bytes[tt]??0,ht=7-(7&this.pos),Lt=(pt&1<<ht)>>ht;return this.pos++,Lt}readBits(tt){if(1===tt)return this.readBit();let pt=0;for(let ht=0;ht<tt;ht++)pt<<=1,pt|=this.readBit();return pt}writeBits(tt,pt){const ht=this.pos+tt;for(let Lt=this.pos;Lt<ht;Lt++){const tt=Math.floor(Lt/8);let Rt=this.bytes[tt];const At=7-(7&Lt);Rt&=~(1<<At),Rt|=(pt&1<<ht-Lt-1)>>ht-Lt-1<<At,this.bytes[tt]=Rt}this.pos=ht}copyBits(tt,pt){let ht=0;for(;ht<tt-7;ht+=8)this.writeBits(8,pt.readBits(8));const Lt=tt-ht;Lt>0&&this.writeBits(Lt,pt.readBits(Lt))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const tt=this.pos/8,pt=this.bytes[tt]??0;return this.pos+=8,pt}skipBits(tt){this.pos+=tt}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const tt=new ip(this.bytes);return tt.pos=this.pos,tt}}const qp=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],op=[-1,1,2,3,4,5,6,8],Ip=tt=>{const pt=5===tt.objectType||29===tt.objectType,ht=29===tt.objectType,Lt=pt?tt.outputSampleRate/2:tt.outputSampleRate,Rt=ht?1:tt.outputNumberOfChannels,At=op.indexOf(Rt);if(-1===At)throw new TypeError(`Unsupported number of channels: ${tt.outputNumberOfChannels}`);let bt=16;tt.objectType>=32&&(bt+=6),15===Bp(Lt)&&(bt+=24),pt&&(bt+=9,15===Bp(tt.outputSampleRate)&&(bt+=24));const Ut=Math.ceil(bt/8),Gt=new Uint8Array(Ut),et=new ip(Gt);return Qp(et,tt.objectType),Yp(et,Lt),et.writeBits(4,At),pt&&(Yp(et,tt.outputSampleRate),Qp(et,2)),et.writeBits(3,0),Gt},Qp=(tt,pt)=>{pt<32?tt.writeBits(5,pt):(tt.writeBits(5,31),tt.writeBits(6,pt-32))},Yp=(tt,pt)=>{const ht=Bp(pt);tt.writeBits(4,ht),15===ht&&tt.writeBits(24,pt)},Bp=tt=>{const pt=qp.indexOf(tt);return-1===pt?15:pt};var Dp;!function(tt){tt[tt.Silent=0]="Silent",tt[tt.Errors=1]="Errors",tt[tt.Warnings=2]="Warnings",tt[tt.Info=3]="Info"}(Dp||(Dp={}));class Mp{constructor(){}static get level(){return Mp._level}static set level(tt){if(tt!==Dp.Silent&&tt!==Dp.Errors&&tt!==Dp.Warnings&&tt!==Dp.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");Mp._level=tt}static get _emitter(){return Mp._emitterInstance??=new Op}static on(tt,pt,ht){return Mp._emitter.on(tt,pt,ht)}static _error(){for(var tt=arguments.length,pt=new Array(tt),ht=0;ht<tt;ht++)pt[ht]=arguments[ht];Mp._emitter._emit("error",pt),Mp._level>=Dp.Errors&&console.error(...pt)}static _warn(){for(var tt=arguments.length,pt=new Array(tt),ht=0;ht<tt;ht++)pt[ht]=arguments[ht];Mp._emitter._emit("warn",pt),Mp._level>=Dp.Warnings&&console.warn(...pt)}static _info(){for(var tt=arguments.length,pt=new Array(tt),ht=0;ht<tt;ht++)pt[ht]=arguments[ht];Mp._emitter._emit("info",pt),Mp._level>=Dp.Info&&console.info(...pt)}}Mp._level=Dp.Info,Mp._emitterInstance=null;const Cp=[48e3,44100,32e3],jp=[24e3,22050,16e3],lp="Mediabunny v1.61.3";var Xp,sp;!function(tt){tt[tt.NON_IDR_SLICE=1]="NON_IDR_SLICE",tt[tt.SLICE_DPA=2]="SLICE_DPA",tt[tt.SLICE_DPB=3]="SLICE_DPB",tt[tt.SLICE_DPC=4]="SLICE_DPC",tt[tt.IDR=5]="IDR",tt[tt.SEI=6]="SEI",tt[tt.SPS=7]="SPS",tt[tt.PPS=8]="PPS",tt[tt.AUD=9]="AUD",tt[tt.SPS_EXT=13]="SPS_EXT"}(Xp||(Xp={})),function(tt){tt[tt.RASL_N=8]="RASL_N",tt[tt.RASL_R=9]="RASL_R",tt[tt.BLA_W_LP=16]="BLA_W_LP",tt[tt.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",tt[tt.VPS_NUT=32]="VPS_NUT",tt[tt.SPS_NUT=33]="SPS_NUT",tt[tt.PPS_NUT=34]="PPS_NUT",tt[tt.AUD_NUT=35]="AUD_NUT",tt[tt.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",tt[tt.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(sp||(sp={}));const dp=function*(tt){let pt=0,ht=-1;for(;pt<tt.length-2;){const Lt=tt.indexOf(0,pt);if(-1===Lt||Lt>=tt.length-2)break;pt=Lt;let Rt=0;pt+3<tt.length&&0===tt[pt+1]&&0===tt[pt+2]&&1===tt[pt+3]?Rt=4:0===tt[pt+1]&&1===tt[pt+2]&&(Rt=3),0!==Rt?(-1!==ht&&pt>ht&&(yield{offset:ht,length:pt-ht}),ht=pt+Rt,pt=ht):pt++}-1!==ht&&ht<tt.length&&(yield{offset:ht,length:tt.length-ht})},Wp=tt=>31&tt,Pp=tt=>{const pt=[],ht=tt.length;for(let Lt=0;Lt<ht;Lt++)Lt+2<ht&&0===tt[Lt]&&0===tt[Lt+1]&&3===tt[Lt+2]?(pt.push(0,0),Lt+=2):pt.push(tt[Lt]);return new Uint8Array(pt)},gp=(new Uint8Array([0,0,0,1]),(tt,pt)=>{const ht=tt.reduce(((tt,ht)=>tt+pt+ht.byteLength),0),Lt=new Uint8Array(ht);let Rt=0;for(const At of tt){const tt=new DataView(Lt.buffer,Lt.byteOffset,Lt.byteLength);switch(pt){case 1:tt.setUint8(Rt,At.byteLength);break;case 2:tt.setUint16(Rt,At.byteLength,!1);break;case 3:hp(tt,Rt,At.byteLength,!1);break;case 4:tt.setUint32(Rt,At.byteLength,!1)}Rt+=pt,Lt.set(At,Rt),Rt+=At.byteLength}return Lt}),Fp=tt=>{try{const pt=[],ht=[],Lt=[];for(const Ut of dp(tt)){const Rt=tt.subarray(Ut.offset,Ut.offset+Ut.length),At=Wp(Rt[0]);At===Xp.SPS?pt.push(Rt):At===Xp.PPS?ht.push(Rt):At===Xp.SPS_EXT&&Lt.push(Rt)}if(0===pt.length)return null;if(0===ht.length)return null;const Rt=pt[0],At=vp(Rt);dt(null!==At);const bt=100===At.profileIdc||110===At.profileIdc||122===At.profileIdc||144===At.profileIdc;return{configurationVersion:1,avcProfileIndication:At.profileIdc,profileCompatibility:At.constraintFlags,avcLevelIndication:At.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:pt,pictureParameterSets:ht,chromaFormat:bt?At.chromaFormatIdc:null,bitDepthLumaMinus8:bt?At.bitDepthLumaMinus8:null,bitDepthChromaMinus8:bt?At.bitDepthChromaMinus8:null,sequenceParameterSetExt:bt?Lt:null}}catch(pt){return Mp._error("Error building AVC Decoder Configuration Record:",pt),null}},np={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},vp=tt=>{try{const pt=Pp(tt),ht=new ip(pt);ht.skipBits(1),ht.skipBits(2);if(7!==ht.readBits(5))return null;const Lt=ht.readAlignedByte(),Rt=ht.readAlignedByte(),At=ht.readAlignedByte();Zt(ht);let bt=1,Ut=0,Gt=0,et=0;if(100===Lt||110===Lt||122===Lt||244===Lt||44===Lt||83===Lt||86===Lt||118===Lt||128===Lt){bt=Zt(ht),3===bt&&(et=ht.readBits(1)),Ut=Zt(ht),Gt=Zt(ht),ht.skipBits(1);if(ht.readBits(1))for(let tt=0;tt<(3!==bt?8:12);tt++){if(ht.readBits(1)){const pt=tt<6?16:64;let Lt=8,Rt=8;for(let tt=0;tt<pt;tt++){if(0!==Rt){Rt=(Lt+yt(ht)+256)%256}Lt=0===Rt?Lt:Rt}}}}Zt(ht);const kt=Zt(ht);if(0===kt)Zt(ht);else if(1===kt){ht.skipBits(1),yt(ht),yt(ht);const tt=Zt(ht);for(let pt=0;pt<tt;pt++)yt(ht)}Zt(ht),ht.skipBits(1);const mt=Zt(ht),Tt=Zt(ht),Ot=16*(mt+1),rt=16*(Tt+1);let ft=Ot,Kt=rt;const it=ht.readBits(1);it||ht.skipBits(1),ht.skipBits(1);if(ht.readBits(1)){const tt=Zt(ht),pt=Zt(ht),Lt=Zt(ht),Rt=Zt(ht);let At,Ut;if(0===(0===et?bt:0))At=1,Ut=2-it;else{At=3===bt?1:2,Ut=(1===bt?2:1)*(2-it)}ft-=At*(tt+pt),Kt-=Ut*(Lt+Rt)}let qt=2,ot=2,It=2,Qt=0,Yt={num:1,den:1},Bt=null,Dt=null,Mt=null,Ct=null;const jt=ht.pos;if(ht.readBits(1)){if(ht.readBits(1)){const tt=ht.readBits(8);if(255===tt)Yt={num:ht.readBits(16),den:ht.readBits(16)};else{const pt=np[tt];pt&&(Yt=pt)}}ht.readBits(1)&&ht.skipBits(1);if(ht.readBits(1)){ht.skipBits(3),Qt=ht.readBits(1);ht.readBits(1)&&(qt=ht.readBits(8),ot=ht.readBits(8),It=ht.readBits(8))}ht.readBits(1)&&(Zt(ht),Zt(ht));ht.readBits(1)&&(ht.skipBits(32),ht.skipBits(32),ht.skipBits(1));const tt=ht.readBits(1);tt&&Zp(ht);const pt=ht.readBits(1);pt&&Zp(ht),(tt||pt)&&ht.skipBits(1),ht.skipBits(1),Mt=ht.pos,Ct=ht.readBits(1),Ct&&(ht.skipBits(1),Zt(ht),Zt(ht),Zt(ht),Zt(ht),Bt=Zt(ht),Dt=Zt(ht))}if(null===Bt){dt(null===Dt);if(44!==Lt&&86!==Lt&&100!==Lt&&110!==Lt&&122!==Lt&&244!==Lt||!(16&Rt)){const tt=mt+1,pt=(2-it)*(Tt+1),ht=qh.find((tt=>tt.level>=At))??nt(qh),Lt=Math.min(Math.floor(ht.maxDpbMbs/(tt*pt)),16);Bt=Lt,Dt=Lt}else Bt=0,Dt=0}return dt(null!==Dt),{emulationUnpreventedBytes:pt,profileIdc:Lt,constraintFlags:Rt,levelIdc:At,frameMbsOnlyFlag:it,chromaFormatIdc:bt,bitDepthLumaMinus8:Ut,bitDepthChromaMinus8:Gt,codedWidth:Ot,codedHeight:rt,displayWidth:ft,displayHeight:Kt,pixelAspectRatio:Yt,colourPrimaries:qt,matrixCoefficients:It,transferCharacteristics:ot,fullRangeFlag:Qt,numReorderFrames:Bt,maxDecFrameBuffering:Dt,vuiParametersFlagBitOffset:jt,bitstreamRestrictionFlagBitOffset:Mt,bitstreamRestrictionFlag:Ct}}catch(pt){return Mp._error("Error parsing AVC SPS:",pt),null}},Zp=tt=>{const pt=Zt(tt);tt.skipBits(4),tt.skipBits(4);for(let ht=0;ht<=pt;ht++)Zt(tt),Zt(tt),tt.skipBits(1);tt.skipBits(5),tt.skipBits(5),tt.skipBits(5),tt.skipBits(5)},yp=tt=>tt>>1&63,Np=tt=>{try{const pt=[],ht=[],Lt=[],Rt=[];for(const Gt of dp(tt)){const At=tt.subarray(Gt.offset,Gt.offset+Gt.length),bt=yp(At[0]);bt===sp.VPS_NUT?pt.push(At):bt===sp.SPS_NUT?ht.push(At):bt===sp.PPS_NUT?Lt.push(At):bt!==sp.PREFIX_SEI_NUT&&bt!==sp.SUFFIX_SEI_NUT||Rt.push(At)}if(0===ht.length||0===Lt.length)return null;const At=(tt=>{try{const pt=new ip(Pp(tt));pt.skipBits(16),pt.readBits(4);const ht=pt.readBits(3),Lt=pt.readBits(1),{general_profile_space:Rt,general_tier_flag:At,general_profile_idc:bt,general_profile_compatibility_flags:Ut,general_constraint_indicator_flags:Gt,general_level_idc:et}=wp(pt,ht);Zt(pt);const kt=Zt(pt);let mt=0;3===kt&&(mt=pt.readBits(1));const Tt=Zt(pt),Ot=Zt(pt);let rt=Tt,ft=Ot;if(pt.readBits(1)){const tt=Zt(pt),ht=Zt(pt),Lt=Zt(pt),Rt=Zt(pt);let At=1,bt=1;const Ut=0===mt?kt:0;1===Ut?(At=2,bt=2):2===Ut&&(At=2,bt=1),rt-=(tt+ht)*At,ft-=(Lt+Rt)*bt}const Kt=Zt(pt),it=Zt(pt);Zt(pt);const qt=pt.readBits(1);let ot=0;for(let tt=qt?0:ht;tt<=ht;tt++)Zt(pt),ot=Zt(pt),Zt(pt);Zt(pt),Zt(pt),Zt(pt),Zt(pt),Zt(pt),Zt(pt),pt.readBits(1)&&pt.readBits(1)&&xp(pt),pt.skipBits(1),pt.skipBits(1),pt.readBits(1)&&(pt.skipBits(4),pt.skipBits(4),Zt(pt),Zt(pt),pt.skipBits(1));const It=Zt(pt);if(Hp(pt,It),pt.readBits(1)){const tt=Zt(pt);for(let ht=0;ht<tt;ht++)Zt(pt),pt.skipBits(1)}pt.skipBits(1),pt.skipBits(1);let Qt=2,Yt=2,Bt=2,Dt=0,Mt=0,Ct={num:1,den:1};if(pt.readBits(1)){const tt=cp(pt,ht);Ct=tt.pixelAspectRatio,Qt=tt.colourPrimaries,Yt=tt.transferCharacteristics,Bt=tt.matrixCoefficients,Dt=tt.fullRangeFlag,Mt=tt.minSpatialSegmentationIdc}return{displayWidth:rt,displayHeight:ft,pixelAspectRatio:Ct,colourPrimaries:Qt,transferCharacteristics:Yt,matrixCoefficients:Bt,fullRangeFlag:Dt,maxDecFrameBuffering:ot+1,spsMaxSubLayersMinus1:ht,spsTemporalIdNestingFlag:Lt,generalProfileSpace:Rt,generalTierFlag:At,generalProfileIdc:bt,generalProfileCompatibilityFlags:Ut,generalConstraintIndicatorFlags:Gt,generalLevelIdc:et,chromaFormatIdc:kt,bitDepthLumaMinus8:Kt,bitDepthChromaMinus8:it,minSpatialSegmentationIdc:Mt}}catch(pt){return Mp._error("Error parsing HEVC SPS:",pt),null}})(ht[0]);if(!At)return null;let bt=0;if(Lt.length>0){const tt=Lt[0],pt=new ip(Pp(tt));pt.skipBits(16),Zt(pt),Zt(pt),pt.skipBits(1),pt.skipBits(1),pt.skipBits(3),pt.skipBits(1),pt.skipBits(1),Zt(pt),Zt(pt),yt(pt),pt.skipBits(1),pt.skipBits(1),pt.readBits(1)&&Zt(pt),yt(pt),yt(pt),pt.skipBits(1),pt.skipBits(1),pt.skipBits(1),pt.skipBits(1);const ht=pt.readBits(1),Rt=pt.readBits(1);bt=ht||Rt?ht&&!Rt?2:!ht&&Rt?3:0:0}const Ut=[...pt.length?[{arrayCompleteness:1,nalUnitType:sp.VPS_NUT,nalUnits:pt}]:[],...ht.length?[{arrayCompleteness:1,nalUnitType:sp.SPS_NUT,nalUnits:ht}]:[],...Lt.length?[{arrayCompleteness:1,nalUnitType:sp.PPS_NUT,nalUnits:Lt}]:[],...Rt.length?[{arrayCompleteness:1,nalUnitType:yp(Rt[0][0]),nalUnits:Rt}]:[]];return{configurationVersion:1,generalProfileSpace:At.generalProfileSpace,generalTierFlag:At.generalTierFlag,generalProfileIdc:At.generalProfileIdc,generalProfileCompatibilityFlags:At.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:At.generalConstraintIndicatorFlags,generalLevelIdc:At.generalLevelIdc,minSpatialSegmentationIdc:At.minSpatialSegmentationIdc,parallelismType:bt,chromaFormatIdc:At.chromaFormatIdc,bitDepthLumaMinus8:At.bitDepthLumaMinus8,bitDepthChromaMinus8:At.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:At.spsMaxSubLayersMinus1+1,temporalIdNested:At.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:Ut}}catch(pt){return Mp._error("Error building HEVC Decoder Configuration Record:",pt),null}},wp=(tt,pt)=>{const ht=tt.readBits(2),Lt=tt.readBits(1),Rt=tt.readBits(5);let At=0;for(let kt=0;kt<32;kt++)At=At<<1|tt.readBits(1);const bt=new Uint8Array(6);for(let kt=0;kt<6;kt++)bt[kt]=tt.readBits(8);const Ut=tt.readBits(8),Gt=[],et=[];for(let kt=0;kt<pt;kt++)Gt.push(tt.readBits(1)),et.push(tt.readBits(1));if(pt>0)for(let kt=pt;kt<8;kt++)tt.skipBits(2);for(let kt=0;kt<pt;kt++)Gt[kt]&&tt.skipBits(88),et[kt]&&tt.skipBits(8);return{general_profile_space:ht,general_tier_flag:Lt,general_profile_idc:Rt,general_profile_compatibility_flags:At,general_constraint_indicator_flags:bt,general_level_idc:Ut}},xp=tt=>{for(let pt=0;pt<4;pt++)for(let ht=0;ht<(3===pt?2:6);ht++){if(tt.readBits(1)){const ht=Math.min(64,1<<4+(pt<<1));pt>1&&yt(tt);for(let pt=0;pt<ht;pt++)yt(tt)}else Zt(tt)}},Hp=(tt,pt)=>{const ht=[];for(let Lt=0;Lt<pt;Lt++)ht[Lt]=Vp(tt,Lt,pt,ht)},Vp=(tt,pt,ht,Lt)=>{let Rt=0,At=0,bt=0;if(0!==pt&&(At=tt.readBits(1)),At){if(pt===ht){bt=pt-(Zt(tt)+1)}else bt=pt-1;tt.readBits(1),Zt(tt);const At=Lt[bt]??0;for(let pt=0;pt<=At;pt++){tt.readBits(1)||tt.readBits(1)}Rt=Lt[bt]}else{const pt=Zt(tt),ht=Zt(tt);for(let Lt=0;Lt<pt;Lt++)Zt(tt),tt.readBits(1);for(let Lt=0;Lt<ht;Lt++)Zt(tt),tt.readBits(1);Rt=pt+ht}return Rt},cp=(tt,pt)=>{let ht=2,Lt=2,Rt=2,At=0,bt=0,Ut={num:1,den:1};if(tt.readBits(1)){const pt=tt.readBits(8);if(255===pt)Ut={num:tt.readBits(16),den:tt.readBits(16)};else{const tt=np[pt];tt&&(Ut=tt)}}return tt.readBits(1)&&tt.readBits(1),tt.readBits(1)&&(tt.readBits(3),At=tt.readBits(1),tt.readBits(1)&&(ht=tt.readBits(8),Lt=tt.readBits(8),Rt=tt.readBits(8))),tt.readBits(1)&&(Zt(tt),Zt(tt)),tt.readBits(1),tt.readBits(1),tt.readBits(1),tt.readBits(1)&&(Zt(tt),Zt(tt),Zt(tt),Zt(tt)),tt.readBits(1)&&(tt.readBits(32),tt.readBits(32),tt.readBits(1)&&Zt(tt),tt.readBits(1)&&zp(tt,!0,pt)),tt.readBits(1)&&(tt.readBits(1),tt.readBits(1),tt.readBits(1),bt=Zt(tt),Zt(tt),Zt(tt),Zt(tt),Zt(tt)),{pixelAspectRatio:Ut,colourPrimaries:ht,transferCharacteristics:Lt,matrixCoefficients:Rt,fullRangeFlag:At,minSpatialSegmentationIdc:bt}},zp=(tt,pt,ht)=>{let Lt=!1,Rt=!1,At=!1;pt&&(Lt=1===tt.readBits(1),Rt=1===tt.readBits(1),(Lt||Rt)&&(At=1===tt.readBits(1),At&&(tt.readBits(8),tt.readBits(5),tt.readBits(1),tt.readBits(5)),tt.readBits(4),tt.readBits(4),At&&tt.readBits(4),tt.readBits(5),tt.readBits(5),tt.readBits(5)));for(let bt=0;bt<=ht;bt++){let pt=!0;1===tt.readBits(1)||(pt=1===tt.readBits(1));let ht=!1;pt?Zt(tt):ht=1===tt.readBits(1);let bt=1;if(!ht){bt=Zt(tt)+1}Lt&&ap(tt,bt,At),Rt&&ap(tt,bt,At)}},ap=(tt,pt,ht)=>{for(let Lt=0;Lt<pt;Lt++)Zt(tt),Zt(tt),ht&&(Zt(tt),Zt(tt)),tt.readBits(1)};var Ep;!function(tt){tt[tt.audAllowed=0]="audAllowed",tt[tt.beforeFirstVcl=1]="beforeFirstVcl",tt[tt.afterFirstVcl=2]="afterFirstVcl",tt[tt.eoBitstreamAllowed=3]="eoBitstreamAllowed",tt[tt.noMoreDataAllowed=4]="noMoreDataAllowed"}(Ep||(Ep={}));const Sp=tt=>{const pt=wt(tt),ht=pt.getUint8(9),Lt=pt.getUint16(10,!0),Rt=pt.getUint32(12,!0),At=pt.getInt16(16,!0),bt=pt.getUint8(18);let Ut=null;return bt&&(Ut=tt.subarray(19,21+ht)),{outputChannelCount:ht,preSkip:Lt,inputSampleRate:Rt,outputGain:At,channelMappingFamily:bt,channelMappingTable:Ut}};var Jp;!function(tt){tt[tt.STREAMINFO=0]="STREAMINFO",tt[tt.VORBIS_COMMENT=4]="VORBIS_COMMENT",tt[tt.PICTURE=6]="PICTURE"}(Jp||(Jp={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const th=[1,2,3,6],ph=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],hh=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],Lh=[16,16,20,20,0,24,24,0],Rh=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Ah=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],bh=[32e3,44100,48e3,0],Uh=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Gh=[512,1024,2048,4096],eh=tt=>{const pt=kh(tt),ht=wt(tt);let Lt=pt?4*Math.ceil(pt.frameSize/4):0,Rt=null;for(;Lt+4<=tt.length&&1683496997===ht.getUint32(Lt);){const pt=mh(tt.subarray(Lt));if(!pt)break;Rt??=pt,Lt+=pt.frameSize}if(pt)return{frameSize:Rt?Lt:pt.frameSize,sampleRate:pt.sampleRate,numberOfChannels:pt.numberOfChannels,sampleCount:pt.sampleCount,channelLayout:pt.channelLayout,pcmResolution:pt.pcmResolution,bitRate:pt.bitRate,core:pt,hasExtensions:null!==Rt};if(!Rt?.asset)return null;const{asset:At}=Rt;return{frameSize:Lt,sampleRate:At.sampleRate,numberOfChannels:At.numberOfChannels,sampleCount:At.sampleCount,channelLayout:At.channelLayout,pcmResolution:At.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},kh=tt=>{if(tt.length<18)return null;if(127!==tt[0]||254!==tt[1]||128!==tt[2]||1!==tt[3])return null;const pt=new ip(tt);if(pt.skipBits(32),pt.skipBits(1),31!==pt.readBits(5))return null;const ht=pt.readBits(1),Lt=pt.readBits(7)+1;if(Lt%8!==0)return null;const Rt=pt.readBits(14)+1;if(Rt<96)return null;const At=pt.readBits(6);if(At>=Rh.length)return null;const bt=ph[pt.readBits(4)];if(0===bt)return null;const Ut=hh[pt.readBits(5)];if(0!==pt.readBits(1))return null;pt.skipBits(4),pt.skipBits(5);const Gt=pt.readBits(2);if(3===Gt)return null;pt.skipBits(1),ht&&pt.skipBits(16),pt.skipBits(7);const et=Lh[pt.readBits(3)];if(0===et)return null;const kt=0!==Gt;return{frameSize:Rt,sampleRate:bt,numberOfChannels:Rh[At]+(kt?1:0),sampleCount:32*Lt,channelLayout:Ah[At]|(kt?8:0),amode:At,lfePresent:kt,bitRate:Ut,pcmResolution:et}},mh=tt=>{if(tt.length<10)return null;if(100!==tt[0]||88!==tt[1]||32!==tt[2]||37!==tt[3])return null;const pt=new ip(tt);pt.skipBits(32),pt.skipBits(8);const ht=pt.readBits(2),Lt=pt.readBits(1),Rt=8+4*Lt,At=16+4*Lt;pt.skipBits(Rt);const bt=pt.readBits(At)+1,Ut={frameSize:bt,asset:null};if(!pt.readBits(1))return Ut;const Gt=bh[pt.readBits(2)],et=512*(pt.readBits(3)+1);pt.readBits(1)&&pt.skipBits(36);const kt=pt.readBits(3)+1,mt=pt.readBits(3)+1,Tt=[];for(let it=0;it<kt;it++)Tt.push(pt.readBits(ht+1));for(const it of Tt)pt.skipBits(8*Rp(it));if(pt.readBits(1)){pt.skipBits(2);const tt=pt.readBits(2)+1<<2,ht=pt.readBits(2)+1;pt.skipBits(ht*tt)}for(let it=0;it<mt;it++)pt.skipBits(At);pt.skipBits(9),pt.skipBits(3),pt.readBits(1)&&pt.skipBits(4),pt.readBits(1)&&pt.skipBits(24),pt.readBits(1)&&pt.skipBits(8*(pt.readBits(10)+1));const Ot=pt.readBits(5)+1,rt=Uh[pt.readBits(4)],ft=pt.readBits(8)+1;let Kt=0;if(pt.readBits(1)&&(ft>2&&pt.skipBits(1),ft>6&&pt.skipBits(1),pt.readBits(1))){const tt=pt.readBits(2)+1<<2;Kt=pt.readBits(tt)}return 0===Gt||pt.getBitsLeft()<0?Ut:{frameSize:bt,asset:{sampleRate:rt,numberOfChannels:ft,sampleCount:Math.round(et*rt/Gt),channelLayout:Kt,pcmResolution:Ot}}},Th=tt=>{const pt=new Uint8Array(20),ht=wt(pt);ht.setUint32(0,tt.sampleRate),ht.setUint32(4,tt.bitRate),ht.setUint32(8,tt.bitRate),pt[12]=tt.pcmResolution;const Lt=tt.core&&!tt.hasExtensions?1:0,Rt=new ip(pt);return Rt.seekToByte(13),Rt.writeBits(2,Math.max(Gh.indexOf(tt.sampleCount),0)),Rt.writeBits(5,Lt),Rt.writeBits(1,tt.core?.lfePresent?1:0),Rt.writeBits(6,tt.core?.amode??0),Rt.writeBits(14,tt.core?tt.core.frameSize-1:0),Rt.writeBits(1,0),Rt.writeBits(3,0),Rt.writeBits(16,tt.channelLayout),Rt.writeBits(1,0),Rt.writeBits(1,0),Rt.writeBits(1,0),Rt.writeBits(5,0),pt},Oh=["avc","hevc","vp9","av1","vp8","prores"],rh=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],fh=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],Kh=[...fh,...rh],ih=["webvtt"],qh=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],oh=["ap4x","ap4h","apch","apcn","apcs","apco"],Ih=["dtsc","dtsh","dtsl","dtse"],Qh=tt=>{const pt=tt.split("."),ht=Number(pt[1]),Lt=pt[2],Rt=(ht<<5)+Number(Lt.slice(0,-1)),At="H"===Lt.slice(-1)?1:0,bt=Number(pt[3]);return[129,Rt,(At<<7)+((8===bt?0:1)<<6)+((12===bt?1:0)<<5)+((pt[4]?Number(pt[4]):0)<<4)+((pt[5]?Number(pt[5][0]):1)<<3)+((pt[5]?Number(pt[5][1]):1)<<2)+(pt[5]?Number(pt[5][2]):0),0]},Yh=/^pcm-([usf])(\\d+)(be)?$/,Bh=tt=>{if(dt(rh.includes(tt)),"ulaw"===tt)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===tt)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const pt=Yh.exec(tt);let ht;dt(pt),ht="u"===pt[1]?"unsigned":"s"===pt[1]?"signed":"float";return{dataType:ht,sampleSize:Number(pt[2])/8,littleEndian:"be"!==pt[3],silentValue:"pcm-u8"===tt?128:0}},Dh=tt=>tt.startsWith("avc1")||tt.startsWith("avc3")?"avc":tt.startsWith("hev1")||tt.startsWith("hvc1")?"hevc":"vp8"===tt?"vp8":tt.startsWith("vp09")?"vp9":tt.startsWith("av01")?"av1":oh.includes(tt)?"prores":"mp3"===tt||"mp4a.69"===tt||"mp4a.6B"===tt||"mp4a.6b"===tt||"mp4a.40.34"===tt?"mp3":tt.startsWith("mp4a.40.")||"mp4a.67"===tt?"aac":"opus"===tt||"Opus"===tt?"opus":"vorbis"===tt?"vorbis":"flac"===tt?"flac":"ac-3"===tt||"ac3"===tt?"ac3":"ec-3"===tt||"eac3"===tt?"eac3":Ih.includes(tt)?"dts":"ulaw"===tt?"ulaw":"alaw"===tt?"alaw":Yh.test(tt)?tt:"webvtt"===tt?"webvtt":null,Mh=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...oh],Ch=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,jh=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,lh=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,Xh=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,sh=(tt,pt)=>{if(!tt)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof tt)throw new TypeError("Video chunk metadata must be an object.");if(!tt.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof tt.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof tt.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!Mh.some((pt=>tt.decoderConfig.codec.startsWith(pt))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(tt.decoderConfig.codedWidth)||tt.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(tt.decoderConfig.codedHeight)||tt.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==tt.decoderConfig.displayAspectWidth&&(!Number.isInteger(tt.decoderConfig.displayAspectWidth)||tt.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==tt.decoderConfig.displayAspectHeight&&(!Number.isInteger(tt.decoderConfig.displayAspectHeight)||tt.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==tt.decoderConfig.displayAspectWidth!==(void 0!==tt.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==tt.decoderConfig.description&&!St(tt.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==tt.decoderConfig.colorSpace){const{colorSpace:pt}=tt.decoderConfig;if("object"!==typeof pt)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const ht=Object.keys(Vt);if(null!=pt.primaries&&!ht.includes(pt.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${ht.join(", ")}.`);const Lt=Object.keys(ct);if(null!=pt.transfer&&!Lt.includes(pt.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Lt.join(", ")}.`);const Rt=Object.keys(zt);if(null!=pt.matrix&&!Rt.includes(pt.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Rt.join(", ")}.`);if(null!=pt.fullRange&&"boolean"!==typeof pt.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(tt.decoderConfig.codec.startsWith("avc1")||tt.decoderConfig.codec.startsWith("avc3")){if(!Ch.test(tt.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(tt.decoderConfig.codec.startsWith("hev1")||tt.decoderConfig.codec.startsWith("hvc1")){if(!jh.test(tt.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(tt.decoderConfig.codec.startsWith("vp8")){if("vp8"!==tt.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(tt.decoderConfig.codec.startsWith("vp09")){if(!lh.test(tt.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(tt.decoderConfig.codec.startsWith("av01")){if(!Xh.test(tt.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(oh.some((pt=>tt.decoderConfig.codec.startsWith(pt)))&&!oh.some((pt=>tt.decoderConfig.codec===pt)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${oh.join(", ")}.`);if(null!==pt&&Dh(tt.decoderConfig.codec)!==pt)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${tt.decoderConfig.codec}\' does not fit to the track codec \'${pt}\'.`)},dh=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],Wh=(tt,pt)=>{if(!tt)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof tt)throw new TypeError("Audio chunk metadata must be an object.");if(!tt.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof tt.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof tt.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!dh.some((pt=>tt.decoderConfig.codec.startsWith(pt))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(tt.decoderConfig.sampleRate)||tt.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(tt.decoderConfig.numberOfChannels)||tt.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==tt.decoderConfig.description&&!St(tt.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(tt.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==tt.decoderConfig.codec&&"mp4a.6B"!==tt.decoderConfig.codec&&"mp4a.6b"!==tt.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(tt.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(tt.decoderConfig.codec.startsWith("mp3")||tt.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==tt.decoderConfig.codec&&"mp4a.69"!==tt.decoderConfig.codec&&"mp4a.6B"!==tt.decoderConfig.codec&&"mp4a.6b"!==tt.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(tt.decoderConfig.codec.startsWith("opus")){if("opus"!==tt.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(tt.decoderConfig.description&&tt.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(tt.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==tt.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!tt.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(tt.decoderConfig.codec.startsWith("flac")){if("flac"!==tt.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const pt=42;if(!tt.decoderConfig.description||tt.decoderConfig.description.byteLength<pt)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(tt.decoderConfig.codec.startsWith("ac-3")||tt.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==tt.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(tt.decoderConfig.codec.startsWith("ec-3")||tt.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==tt.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(tt.decoderConfig.codec.startsWith("dts")){if(!Ih.includes(tt.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Ih.join(", ")}.`)}else if((tt.decoderConfig.codec.startsWith("pcm")||tt.decoderConfig.codec.startsWith("ulaw")||tt.decoderConfig.codec.startsWith("alaw"))&&!rh.includes(tt.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${rh.join(", ")}).`);if(null!==pt&&Dh(tt.decoderConfig.codec)!==pt)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${tt.decoderConfig.codec}\' does not fit to the track codec \'${pt}\'.`)},uh=tt=>{if(!tt)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof tt)throw new TypeError("Subtitle metadata must be an object.");if(!tt.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof tt.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof tt.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var Ph;!function(tt){tt[tt.FrameCount=1]="FrameCount",tt[tt.FileSize=2]="FileSize",tt[tt.Toc=4]="Toc"}(Ph||(Ph={}));class gh{constructor(tt,pt,ht,Lt,Rt){this.bytes=tt,this.view=pt,this.offset=ht,this.start=Lt,this.end=Rt,this.bufferPos=Lt-ht}static tempFromBytes(tt){return new gh(tt,wt(tt),0,0,tt.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(tt){this.bufferPos=tt-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(tt){this.bufferPos+=tt}slice(tt){let pt=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-tt;if(tt<this.start||tt+pt>this.end)throw new RangeError("Slicing outside of original slice.");return new gh(this.bytes,this.view,this.offset,tt,tt+pt)}}const Fh=(tt,pt)=>{if(tt.filePos<tt.start||tt.filePos+pt>tt.end)throw new RangeError(`Tried reading [${tt.filePos}, ${tt.filePos+pt}), but slice is [${tt.start}, ${tt.end}). This is likely an internal error, please report it alongside the file that caused it.`)},nh=(tt,pt)=>{Fh(tt,pt);const ht=tt.bytes.subarray(tt.bufferPos,tt.bufferPos+pt);return tt.bufferPos+=pt,ht};var vh,Zh;!function(tt){tt[tt.Unsynchronisation=128]="Unsynchronisation",tt[tt.ExtendedHeader=64]="ExtendedHeader",tt[tt.ExperimentalIndicator=32]="ExperimentalIndicator",tt[tt.Footer=16]="Footer"}(vh||(vh={})),function(tt){tt[tt.ISO_8859_1=0]="ISO_8859_1",tt[tt.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",tt[tt.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",tt[tt.UTF_8=3]="UTF_8"}(Zh||(Zh={}));class yh{constructor(tt){this.mutex=new Jt,this.trackTimestampInfo=new WeakMap,this.output=tt}onTrackClose(tt){}validateTimestamp(tt,pt,ht){let Lt=this.trackTimestampInfo.get(tt);if(Lt){if(ht&&(Lt.maxTimestampBeforeLastKeyPacket=Lt.maxTimestamp),null!==Lt.maxTimestampBeforeLastKeyPacket&&pt<Lt.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${pt}s, but largest timestamp is ${Lt.maxTimestampBeforeLastKeyPacket}s.`);Lt.maxTimestamp=Math.max(Lt.maxTimestamp,pt)}else{if(!ht)throw new Error("First packet must be a key packet.");Lt={maxTimestamp:pt,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(tt,Lt)}}}const Nh=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const wh=tt=>{const pt=Math.floor(tt/36e5),ht=Math.floor(tt%36e5/6e4),Lt=Math.floor(tt%6e4/1e3),Rt=tt%1e3;return pt.toString().padStart(2,"0")+":"+ht.toString().padStart(2,"0")+":"+Lt.toString().padStart(2,"0")+"."+Rt.toString().padStart(3,"0")};class xh{constructor(tt){this.writer=tt,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(tt){this.helperView.setUint32(0,tt,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(tt){this.helperView.setUint32(0,Math.floor(tt/2**32),!1),this.helperView.setUint32(4,tt,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(tt){for(let pt=0;pt<tt.length;pt++)this.helperView.setUint8(pt%8,tt.charCodeAt(pt)),pt%8===7&&this.writer.write(this.helper);tt.length%8!==0&&this.writer.write(this.helper.subarray(0,tt.length%8))}writeBox(tt){if(this.offsets.set(tt,this.writer.getPos()),tt.contents&&!tt.children)this.writeBoxHeader(tt,tt.size??tt.contents.byteLength+8),this.writer.write(tt.contents);else{const pt=this.writer.getPos();if(this.writeBoxHeader(tt,0),tt.contents&&this.writer.write(tt.contents),tt.children)for(const Rt of tt.children)Rt&&this.writeBox(Rt);const ht=this.writer.getPos(),Lt=tt.size??ht-pt;this.writer.seek(pt),this.writeBoxHeader(tt,Lt),this.writer.seek(ht)}}writeBoxHeader(tt,pt){this.writeU32(tt.largeSize?1:pt),this.writeAscii(tt.type),tt.largeSize&&this.writeU64(pt)}measureBoxHeader(tt){return 8+(tt.largeSize?8:0)}patchBox(tt){const pt=this.offsets.get(tt);dt(void 0!==pt);const ht=this.writer.getPos();this.writer.seek(pt),this.writeBox(tt),this.writer.seek(ht)}measureBox(tt){if(tt.contents&&!tt.children){return this.measureBoxHeader(tt)+tt.contents.byteLength}{let pt=this.measureBoxHeader(tt);if(tt.contents&&(pt+=tt.contents.byteLength),tt.children)for(const ht of tt.children)ht&&(pt+=this.measureBox(ht));return pt}}}const Hh=new Uint8Array(8),Vh=new DataView(Hh.buffer),ch=tt=>[(tt%256+256)%256],zh=tt=>(Vh.setUint16(0,tt,!1),[Hh[0],Hh[1]]),ah=tt=>(Vh.setInt16(0,tt,!1),[Hh[0],Hh[1]]),Eh=tt=>(Vh.setUint32(0,tt,!1),[Hh[1],Hh[2],Hh[3]]),Sh=tt=>(Vh.setUint32(0,tt,!1),[Hh[0],Hh[1],Hh[2],Hh[3]]),Jh=tt=>(Vh.setInt32(0,tt,!1),[Hh[0],Hh[1],Hh[2],Hh[3]]),tL=tt=>(Vh.setUint32(0,Math.floor(tt/2**32),!1),Vh.setUint32(4,tt,!1),[Hh[0],Hh[1],Hh[2],Hh[3],Hh[4],Hh[5],Hh[6],Hh[7]]),pL=tt=>(Vh.setInt32(0,Math.floor(tt/2**32),!1),Vh.setUint32(4,tt,!1),[Hh[0],Hh[1],Hh[2],Hh[3],Hh[4],Hh[5],Hh[6],Hh[7]]),hL=tt=>(Vh.setInt16(0,256*tt,!1),[Hh[0],Hh[1]]),LL=tt=>(Vh.setInt32(0,65536*tt,!1),[Hh[0],Hh[1],Hh[2],Hh[3]]),RL=tt=>(Vh.setInt32(0,2**30*tt,!1),[Hh[0],Hh[1],Hh[2],Hh[3]]),AL=(tt,pt)=>{const ht=[];let Lt=tt;do{let tt=127&Lt;Lt>>=7,ht.length>0&&(tt|=128),ht.push(tt),void 0!==pt&&pt--}while(Lt>0||pt);return ht.reverse()},bL=function(tt){let pt=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const ht=Array(tt.length).fill(null).map(((pt,ht)=>tt.charCodeAt(ht)));return pt&&ht.push(0),ht},UL=tt=>[LL(tt[0]),LL(tt[1]),RL(tt[2]),LL(tt[3]),LL(tt[4]),RL(tt[5]),LL(tt[6]),LL(tt[7]),RL(tt[8])],GL=(tt,pt,ht)=>({type:tt,contents:pt&&new Uint8Array(pt.flat(10)),children:ht}),eL=(tt,pt,ht,Lt,Rt)=>GL(tt,[ch(pt),Eh(ht),Lt??[]],Rt),kL=()=>GL("styp",[bL("iso5"),Sh(0),bL("iso5"),bL("iso6"),bL("mp41"),bL("cmfc"),bL("dash")]),mL=(tt,pt)=>{const ht=Math.max(0,tt.minWrittenTimestamp);let Lt=Math.max(0,tt.maxWrittenEndTimestamp-ht);return Number.isFinite(Lt)||(Lt=0),eL("sidx",1,0,[Sh(1),Sh(yR),tL(wR(ht,yR)),tL(0),zh(0),zh(1),Sh(2147483647&pt),Sh(wR(Lt,yR)),Sh(0)])},TL=tt=>({type:"mdat",largeSize:tt}),OL=tt=>GL("moov",void 0,[rL(tt.creationTime,tt.trackDatas),...tt.trackDatas.map((pt=>fL(pt,tt.creationTime))),tt.isFragmented?hR(tt.trackDatas):null,KR(tt)]),rL=(tt,pt)=>{const ht=Math.max(0,...pt.map((tt=>Math.max(0,wR(xR(tt),yR)+wR(tt.startTimestampOffset??0,yR))))),Lt=Math.max(0,...pt.map((tt=>tt.track.id)))+1,Rt=!vt(tt)||!vt(ht),At=Rt?tL:Sh;return eL("mvhd",+Rt,0,[At(tt),At(tt),Sh(yR),At(ht),LL(1),hL(1),Array(10).fill(0),UL(ut),Array(24).fill(0),Sh(Lt)])},fL=(tt,pt)=>{const ht=NR(tt),Lt=null!==tt.startTimestampOffset&&0!==tt.startTimestampOffset;return GL("trak",void 0,[KL(tt,pt),Lt?iL(tt):null,qL(tt,pt),void 0!==ht.name?GL("udta",void 0,[GL("name",[...Ht.encode(ht.name)])]):null])},KL=(tt,pt)=>{const ht=Math.max(0,wR(xR(tt),yR)+wR(tt.startTimestampOffset??0,yR)),Lt=!vt(pt)||!vt(ht),Rt=Lt?tL:Sh;let At;if("video"===tt.type&&tt.track.metadata.transformationMatrix)At=tt.track.metadata.transformationMatrix;else if("video"===tt.type){const{rotation:pt,flip:ht}=tt.track.metadata;At=((tt,pt,ht)=>{const[Lt,Rt,,At,bt]=tt,Ut=Math.abs(Lt)*pt+Math.abs(At)*ht,Gt=Math.abs(Rt)*pt+Math.abs(bt)*ht;return Ft(Ft(gt(-pt/2,-ht/2),tt),gt(Ut/2,Gt/2))})(Ft(Pt(pt??0),[ht?-1:1,0,0,0,1,0,0,0,1]),tt.info.width,tt.info.height)}else At=ut;let bt=2;!1!==tt.track.metadata.disposition?.default&&(bt|=1);const Ut="video"===tt.type?0:"audio"===tt.type?1:"subtitle"===tt.type?2:pp(tt);return eL("tkhd",+Lt,bt,[Rt(pt),Rt(pt),Sh(tt.track.id),Sh(0),Rt(ht),Array(8).fill(0),zh(0),zh(Ut),hL("audio"===tt.type?1:0),zh(0),UL(At),LL("video"===tt.type?tt.info.width:0),LL("video"===tt.type?tt.info.height:0)])},iL=tt=>{const pt=tt.startTimestampOffset;if(dt(null!==pt),pt>0){const ht=wR(pt,yR),Lt=wR(xR(tt),yR),Rt=!vt(ht)||!vt(Lt),At=Rt?tL:Sh,bt=Rt?pL:Jh;return GL("edts",void 0,[eL("elst",Rt?1:0,0,[Sh(2),At(ht),bt(-1),LL(1),At(Lt),bt(0),LL(1)])])}{const Lt=wR(-pt,tt.timescale),Rt=Math.max(0,wR(xR(tt),yR)+wR(pt,yR)),At=!((ht=Lt)>=-(2**31)&&ht<2**31)||!vt(Rt),bt=At?tL:Sh,Ut=At?pL:Jh;return GL("edts",void 0,[eL("elst",At?1:0,0,[Sh(1),bt(Rt),Ut(Lt),LL(1)])])}var ht},qL=(tt,pt)=>GL("mdia",void 0,[oL(tt,pt),YL(!0,IL[tt.type],QL[tt.type]),BL(tt)]),oL=(tt,pt)=>{const ht=wR(xR(tt),tt.timescale),Lt=!vt(pt)||!vt(ht),Rt=Lt?tL:Sh;return eL("mdhd",+Lt,0,[Rt(pt),Rt(pt),Sh(tt.timescale),Rt(ht),zh(sR(tt.track.metadata.languageCode??Lp)),zh(0)])},IL={video:"vide",audio:"soun",subtitle:"text"},QL={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},YL=function(tt,pt,ht){let Lt=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return eL("hdlr",0,0,[tt?bL("mhlr"):Sh(0),bL(pt),bL(Lt),Sh(0),Sh(0),bL(ht,!0)])},BL=tt=>GL("minf",void 0,[DL[tt.type](),ML(),lL(tt)]),DL={video:()=>eL("vmhd",0,1,[zh(0),zh(0),zh(0),zh(0)]),audio:()=>eL("smhd",0,0,[zh(0),zh(0)]),subtitle:()=>eL("nmhd",0,0)},ML=()=>GL("dinf",void 0,[CL()]),CL=()=>eL("dref",0,0,[Sh(1)],[jL()]),jL=()=>eL("url ",0,1),lL=tt=>{const pt=tt.compositionTimeOffsetTable.length>1||tt.compositionTimeOffsetTable.some((tt=>0!==tt.sampleCompositionTimeOffset));return GL("stbl",void 0,[XL(tt),zL(tt),pt?tR(tt):null,pt?pR(tt):null,EL(tt),SL(tt),JL(tt),aL(tt)])},XL=tt=>{let pt;if("video"===tt.type)pt=sL(DR(tt.track.source._codec,tt.info.decoderConfig.codec),tt);else if("audio"===tt.type){const ht=CR(tt.track.source._codec,tt.info.decoderConfig.codec,tt.muxer.isQuickTime);dt(ht),pt=gL(ht,tt)}else"subtitle"===tt.type&&(pt=cL(lR[tt.track.source._codec],tt));return dt(pt),eL("stsd",0,0,[Sh(1)],[pt])},sL=(tt,pt)=>GL(tt,[Array(6).fill(0),zh(1),zh(0),zh(0),Array(12).fill(0),zh(pt.info.width),zh(pt.info.height),Sh(4718592),Sh(4718592),Sh(0),zh(1),ch(18),bL(lp),Array(13).fill(0),zh(pt.info.hasAlphaChannel?32:24),ah(65535)],[MR[pt.track.source._codec]?.(pt)??null,WL(pt),Et(pt.info.decoderConfig.colorSpace)?null:uL(pt),dL(pt)]),dL=tt=>0===tt.avgBitrate&&0===tt.maxBitrate?null:GL("btrt",[Sh(0),Sh(tt.maxBitrate),Sh(tt.avgBitrate)]),WL=tt=>tt.info.pixelAspectRatio.num===tt.info.pixelAspectRatio.den?null:GL("pasp",[Sh(tt.info.pixelAspectRatio.num),Sh(tt.info.pixelAspectRatio.den)]),uL=tt=>{const pt=tt.info.decoderConfig.colorSpace;return GL("colr",[bL(tt.muxer.isQuickTime?"nclc":"nclx"),zh(null!=pt?.primaries?Vt[pt.primaries]:2),zh(null!=pt?.transfer?ct[pt.transfer]:2),zh(null!=pt?.matrix?zt[pt.matrix]:2),tt.muxer.isQuickTime?[]:ch((pt?.fullRange?1:0)<<7)])},PL=tt=>{if(!tt.info.decoderConfig)return null;const pt=tt.info.decoderConfig,ht=pt.codec.split("."),Lt=Number(ht[1]),Rt=Number(ht[2]),At=(Number(ht[3])<<4)+((ht[4]?Number(ht[4]):1)<<1)+(ht[8]?Number(ht[8]):Number(pt.colorSpace?.fullRange??0)),bt=ht[5]?Number(ht[5]):pt.colorSpace?.primaries?Vt[pt.colorSpace.primaries]:1,Ut=ht[6]?Number(ht[6]):pt.colorSpace?.transfer?ct[pt.colorSpace.transfer]:1,Gt=ht[7]?Number(ht[7]):pt.colorSpace?.matrix?zt[pt.colorSpace.matrix]:1;return eL("vpcC",1,0,[ch(Lt),ch(Rt),ch(At),ch(bt),ch(Ut),ch(Gt),zh(0)])},gL=(tt,pt)=>{let ht,Lt=0,Rt=16;const At=rh.includes(pt.track.source._codec);if(At){const tt=pt.track.source._codec,{sampleSize:ht}=Bh(tt);Rt=8*ht,Rt>16&&(Lt=1)}if(pt.muxer.isQuickTime&&(Lt=1),0===Lt)ht=[Array(6).fill(0),zh(1),zh(Lt),zh(0),Sh(0),zh(pt.info.numberOfChannels),zh(Rt),zh(0),zh(0),zh(pt.info.sampleRate<65536?pt.info.sampleRate:0),zh(0)];else{const tt=At?0:-2;ht=[Array(6).fill(0),zh(1),zh(Lt),zh(0),Sh(0),zh(pt.info.numberOfChannels),zh(Math.min(Rt,16)),ah(tt),zh(0),zh(pt.info.sampleRate<65536?pt.info.sampleRate:0),zh(0),At?[Sh(1),Sh(Rt/8),Sh(pt.info.numberOfChannels*Rt/8)]:[Sh(0),Sh(0),Sh(0)],Sh(2)]}return GL(tt,ht,[jR(pt.track.source._codec,pt.muxer.isQuickTime)?.(pt)??null,dL(pt)])},FL=tt=>{let pt;switch(tt.track.source._codec){case"aac":pt=64;break;case"mp3":pt=107;break;case"vorbis":pt=221;break;default:throw new Error(`Unhandled audio codec: ${tt.track.source._codec}`)}let ht=[...ch(pt),...ch(21),...Eh(0),...Sh(tt.maxBitrate),...Sh(tt.avgBitrate)];if(tt.info.decoderConfig.description){const pt=Nt(tt.info.decoderConfig.description);ht=[...ht,...ch(5),...AL(pt.byteLength),...pt]}return ht=[...zh(1),...ch(0),...ch(4),...AL(ht.length),...ht,...ch(6),...ch(1),...ch(2)],ht=[...ch(3),...AL(ht.length),...ht],eL("esds",0,0,ht)},nL=tt=>GL("wave",void 0,[vL(tt),ZL(tt),GL("\\0\\0\\0\\0")]),vL=tt=>GL("frma",[bL(CR(tt.track.source._codec,tt.info.decoderConfig.codec,tt.muxer.isQuickTime))]),ZL=tt=>{const{littleEndian:pt}=Bh(tt.track.source._codec);return GL("enda",[zh(+pt)])},yL=tt=>{let pt=tt.info.numberOfChannels,ht=3840,Lt=tt.info.sampleRate,Rt=0,At=0,bt=new Uint8Array(0);const Ut=tt.info.decoderConfig?.description;if(Ut){dt(Ut.byteLength>=18);const tt=Nt(Ut),Gt=Sp(tt);pt=Gt.outputChannelCount,ht=Gt.preSkip,Lt=Gt.inputSampleRate,Rt=Gt.outputGain,At=Gt.channelMappingFamily,Gt.channelMappingTable&&(bt=Gt.channelMappingTable)}return GL("dOps",[ch(0),ch(pt),zh(ht),Sh(Lt),ah(Rt),ch(At),...bt])},NL=tt=>{const pt=tt.info.decoderConfig?.description;dt(pt);const ht=Nt(pt);return eL("dfLa",0,0,[...ht.subarray(4)])},wL=tt=>{const{littleEndian:pt,sampleSize:ht}=Bh(tt.track.source._codec);return eL("pcmC",0,0,[ch(+pt),ch(8*ht)])},xL=tt=>{dt(tt.info.primingPacket);const pt=(tt=>{if(tt.length<7)return null;if(11!==tt[0]||119!==tt[1])return null;const pt=new ip(tt);pt.skipBits(16),pt.skipBits(16);const ht=pt.readBits(2);if(3===ht)return null;const Lt=pt.readBits(6),Rt=pt.readBits(5);if(Rt>8)return null;const At=pt.readBits(3),bt=pt.readBits(3);return 0!==(1&bt)&&1!==bt&&pt.skipBits(2),0!==(4&bt)&&pt.skipBits(2),2===bt&&pt.skipBits(2),{fscod:ht,bsid:Rt,bsmod:At,acmod:bt,lfeon:pt.readBits(1),bitRateCode:Math.floor(Lt/2)}})(tt.info.primingPacket.data);if(!pt)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const ht=new Uint8Array(3),Lt=new ip(ht);return Lt.writeBits(2,pt.fscod),Lt.writeBits(5,pt.bsid),Lt.writeBits(3,pt.bsmod),Lt.writeBits(3,pt.acmod),Lt.writeBits(1,pt.lfeon),Lt.writeBits(5,pt.bitRateCode),Lt.writeBits(5,0),GL("dac3",[...ht])},HL=tt=>{dt(tt.info.primingPacket);const pt=(tt=>{if(tt.length<6)return null;if(11!==tt[0]||119!==tt[1])return null;const pt=new ip(tt);pt.skipBits(16);const ht=pt.readBits(2);if(pt.skipBits(3),0!==ht&&2!==ht)return null;const Lt=pt.readBits(11),Rt=pt.readBits(2);let At,bt=0;3===Rt?(bt=pt.readBits(2),At=3):At=pt.readBits(2);const Ut=pt.readBits(3),Gt=pt.readBits(1),et=pt.readBits(5);if(et<11||et>16)return null;const kt=th[At];let mt;return mt=Rt<3?Cp[Rt]/1e3:jp[bt]/1e3,{dataRate:Math.round((Lt+1)*mt/(16*kt)),substreams:[{fscod:Rt,fscod2:bt,bsid:et,bsmod:0,acmod:Ut,lfeon:Gt,numDepSub:0,chanLoc:0}]}})(tt.info.primingPacket.data);if(!pt)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let ht=16;for(const bt of pt.substreams)ht+=23,bt.numDepSub>0?ht+=9:ht+=1;const Lt=Math.ceil(ht/8),Rt=new Uint8Array(Lt),At=new ip(Rt);At.writeBits(13,pt.dataRate),At.writeBits(3,pt.substreams.length-1);for(const bt of pt.substreams)At.writeBits(2,bt.fscod),At.writeBits(5,bt.bsid),At.writeBits(1,0),At.writeBits(1,0),At.writeBits(3,bt.bsmod),At.writeBits(3,bt.acmod),At.writeBits(1,bt.lfeon),At.writeBits(3,0),At.writeBits(4,bt.numDepSub),bt.numDepSub>0?At.writeBits(9,bt.chanLoc):At.writeBits(1,0);return GL("dec3",[...Rt])},VL=tt=>{dt(tt.info.primingPacket);const pt=eh(tt.info.primingPacket.data);if(!pt)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return GL("ddts",[...Th(pt)])},cL=(tt,pt)=>GL(tt,[Array(6).fill(0),zh(1)],[XR[pt.track.source._codec](pt),dL(pt)]),zL=tt=>eL("stts",0,0,[Sh(tt.timeToSampleTable.length),tt.timeToSampleTable.map((tt=>[Sh(tt.sampleCount),Sh(tt.sampleDelta)]))]),aL=tt=>{if(tt.samples.every((tt=>"key"===tt.type)))return null;const pt=[...tt.samples.entries()].filter((tt=>{let[,pt]=tt;return"key"===pt.type}));return eL("stss",0,0,[Sh(pt.length),pt.map((tt=>{let[pt]=tt;return Sh(pt+1)}))])},EL=tt=>eL("stsc",0,0,[Sh(tt.compactlyCodedChunkTable.length),tt.compactlyCodedChunkTable.map((tt=>[Sh(tt.firstChunk),Sh(tt.samplesPerChunk),Sh(1)]))]),SL=tt=>{if("audio"===tt.type&&tt.info.requiresPcmTransformation){const{sampleSize:pt}=Bh(tt.track.source._codec);return eL("stsz",0,0,[Sh(pt*tt.info.numberOfChannels),Sh(tt.samples.reduce(((pt,ht)=>pt+wR(ht.duration,tt.timescale)),0))])}return eL("stsz",0,0,[Sh(0),Sh(tt.samples.length),tt.samples.map((tt=>Sh(tt.size)))])},JL=tt=>tt.finalizedChunks.length>0&&nt(tt.finalizedChunks).offset>=2**32?eL("co64",0,0,[Sh(tt.finalizedChunks.length),tt.finalizedChunks.map((tt=>tL(tt.offset)))]):eL("stco",0,0,[Sh(tt.finalizedChunks.length),tt.finalizedChunks.map((tt=>Sh(tt.offset)))]),tR=tt=>eL("ctts",1,0,[Sh(tt.compositionTimeOffsetTable.length),tt.compositionTimeOffsetTable.map((tt=>[Sh(tt.sampleCount),Jh(tt.sampleCompositionTimeOffset)]))]),pR=tt=>{let pt=1/0,ht=-1/0,Lt=1/0,Rt=-1/0;dt(tt.compositionTimeOffsetTable.length>0),dt(tt.samples.length>0);for(let bt=0;bt<tt.compositionTimeOffsetTable.length;bt++){const Lt=tt.compositionTimeOffsetTable[bt];pt=Math.min(pt,Lt.sampleCompositionTimeOffset),ht=Math.max(ht,Lt.sampleCompositionTimeOffset)}for(let bt=0;bt<tt.samples.length;bt++){const pt=tt.samples[bt];Lt=Math.min(Lt,wR(pt.timestamp,tt.timescale)),Rt=Math.max(Rt,wR(pt.timestamp+pt.duration,tt.timescale))}const At=Math.max(-pt,0);return Rt>=2**31?null:eL("cslg",0,0,[Jh(At),Jh(pt),Jh(ht),Jh(Lt),Jh(Rt)])},hR=tt=>GL("mvex",void 0,tt.map(LR)),LR=tt=>eL("trex",0,0,[Sh(tt.track.id),Sh(1),Sh(0),Sh(0),Sh(0)]),RR=(tt,pt)=>GL("moof",void 0,[AR(tt),...pt.map(UR)]),AR=tt=>eL("mfhd",0,0,[Sh(tt)]),bR=tt=>{let pt=0,ht=0;const Lt="delta"===tt.type;return ht|=+Lt,pt|=Lt?1:2,pt<<24|ht<<16},UR=tt=>GL("traf",void 0,[GR(tt),eR(tt),kR(tt)]),GR=tt=>{dt(tt.currentChunk);let pt=0;pt|=8,pt|=16,pt|=32,pt|=131072;const ht=tt.currentChunk.samples[1]??tt.currentChunk.samples[0],Lt={duration:ht.timescaleUnitsToNextSample,size:ht.size,flags:bR(ht)};return eL("tfhd",0,131128,[Sh(tt.track.id),Sh(Lt.duration),Sh(Lt.size),Sh(Lt.flags)])},eR=tt=>(dt(tt.currentChunk),eL("tfdt",1,0,[tL(wR(tt.currentChunk.startTimestamp,tt.timescale))])),kR=tt=>{dt(tt.currentChunk);const pt=tt.currentChunk.samples.map((tt=>tt.timescaleUnitsToNextSample)),ht=tt.currentChunk.samples.map((tt=>tt.size)),Lt=tt.currentChunk.samples.map(bR),Rt=tt.currentChunk.samples.map((pt=>wR(pt.timestamp-pt.decodeTimestamp,tt.timescale))),At=new Set(pt),bt=new Set(ht),Ut=new Set(Lt),Gt=new Set(Rt),et=2===Ut.size&&Lt[0]!==Lt[1],kt=At.size>1,mt=bt.size>1,Tt=!et&&Ut.size>1,Ot=Gt.size>1||[...Gt].some((tt=>0!==tt));let rt=0;return rt|=1,rt|=4*+et,rt|=256*+kt,rt|=512*+mt,rt|=1024*+Tt,rt|=2048*+Ot,eL("trun",1,rt,[Sh(tt.currentChunk.samples.length),Sh(tt.currentChunk.offset-tt.currentChunk.moofOffset||0),et?Sh(Lt[0]):[],tt.currentChunk.samples.map(((tt,At)=>[kt?Sh(pt[At]):[],mt?Sh(ht[At]):[],Tt?Sh(Lt[At]):[],Ot?Jh(Rt[At]):[]]))])},mR=tt=>eL("tfra",1,0,[Sh(tt.track.id),Sh(63),Sh(tt.finalizedChunks.length),tt.finalizedChunks.map((pt=>[tL(wR(pt.samples[0].timestamp,tt.timescale)),tL(pt.moofOffset),Sh(pt.trafIndex+1),Sh(1),Sh(1)]))]),TR=()=>eL("mfro",0,0,[Sh(0)]),OR=()=>GL("vtte"),rR=(tt,pt,ht,Lt,Rt)=>GL("vttc",void 0,[null!==Rt?GL("vsid",[Jh(Rt)]):null,null!==ht?GL("iden",[...Ht.encode(ht)]):null,null!==pt?GL("ctim",[...Ht.encode(wh(pt))]):null,null!==Lt?GL("sttg",[...Ht.encode(Lt)]):null,GL("payl",[...Ht.encode(tt)])]),fR=tt=>GL("vtta",[...Ht.encode(tt)]),KR=tt=>{const pt=[],ht=tt.format._options.metadataFormat??"auto",Lt=tt.output._metadataTags;if("mdir"===ht||"auto"===ht&&!tt.isQuickTime){const tt=QR(Lt);tt&&pt.push(tt)}else if("mdta"===ht){const tt=YR(Lt);tt&&pt.push(tt)}else("udta"===ht||"auto"===ht&&tt.isQuickTime)&&iR(pt,tt.output._metadataTags);return 0===pt.length?null:GL("udta",void 0,pt)},iR=(tt,pt)=>{for(const{key:ht,value:Lt}of ep(pt))switch(ht){case"title":tt.push(qR("\\xa9nam",Lt));break;case"description":tt.push(qR("\\xa9des",Lt));break;case"artist":tt.push(qR("\\xa9ART",Lt));break;case"album":tt.push(qR("\\xa9alb",Lt));break;case"albumArtist":tt.push(qR("albr",Lt));break;case"genre":tt.push(qR("\\xa9gen",Lt));break;case"date":tt.push(qR("\\xa9day",Lt.toISOString().slice(0,10)));break;case"comment":tt.push(qR("\\xa9cmt",Lt));break;case"lyrics":tt.push(qR("\\xa9lyr",Lt));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:pp(ht)}if(pt.raw)for(const ht in pt.raw){const Lt=pt.raw[ht];null==Lt||4!==ht.length||tt.some((tt=>tt.type===ht))||("string"===typeof Lt?tt.push(qR(ht,Lt)):Lt instanceof Uint8Array&&tt.push(GL(ht,Array.from(Lt))))}},qR=(tt,pt)=>{const ht=Ht.encode(pt);return GL(tt,[zh(ht.length),zh(sR("und")),Array.from(ht)])},oR={"image/jpeg":13,"image/png":14,"image/bmp":27},IR=(tt,pt)=>{const ht=[];for(const{key:Lt,value:Rt}of ep(tt))switch(Lt){case"title":ht.push({key:pt?"title":"\\xa9nam",value:BR(Rt)});break;case"description":ht.push({key:pt?"description":"\\xa9des",value:BR(Rt)});break;case"artist":ht.push({key:pt?"artist":"\\xa9ART",value:BR(Rt)});break;case"album":ht.push({key:pt?"album":"\\xa9alb",value:BR(Rt)});break;case"albumArtist":ht.push({key:pt?"album_artist":"aART",value:BR(Rt)});break;case"comment":ht.push({key:pt?"comment":"\\xa9cmt",value:BR(Rt)});break;case"genre":ht.push({key:pt?"genre":"\\xa9gen",value:BR(Rt)});break;case"beatsPerMinute":pt||ht.push({key:"tmpo",value:GL("data",[Sh(21),Sh(0),zh(Rt)])});break;case"lyrics":ht.push({key:pt?"lyrics":"\\xa9lyr",value:BR(Rt)});break;case"date":ht.push({key:pt?"date":"\\xa9day",value:BR(Rt.toISOString().slice(0,10))});break;case"images":for(const tt of Rt)"coverFront"===tt.kind&&ht.push({key:"covr",value:GL("data",[Sh(oR[tt.mimeType]??0),Sh(0),Array.from(tt.data)])});break;case"trackNumber":if(pt){const pt=void 0!==tt.tracksTotal?`${Rt}/${tt.tracksTotal}`:Rt.toString();ht.push({key:"track",value:BR(pt)})}else ht.push({key:"trkn",value:GL("data",[Sh(0),Sh(0),zh(0),zh(Rt),zh(tt.tracksTotal??0),zh(0)])});break;case"discNumber":pt||ht.push({key:"disc",value:GL("data",[Sh(0),Sh(0),zh(0),zh(Rt),zh(tt.discsTotal??0),zh(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:pp(Lt)}if(tt.raw)for(const Lt in tt.raw){const Rt=tt.raw[Lt];null==Rt||!pt&&4!==Lt.length||ht.some((tt=>tt.key===Lt))||("string"===typeof Rt?ht.push({key:Lt,value:BR(Rt)}):Rt instanceof Uint8Array?ht.push({key:Lt,value:GL("data",[Sh(0),Sh(0),Array.from(Rt)])}):Rt instanceof fp&&ht.push({key:Lt,value:GL("data",[Sh(oR[Rt.mimeType]??0),Sh(0),Array.from(Rt.data)])}))}return ht},QR=tt=>{const pt=IR(tt,!1);return 0===pt.length?null:eL("meta",0,0,void 0,[YL(!1,"mdir","","appl"),GL("ilst",void 0,pt.map((tt=>GL(tt.key,void 0,[tt.value]))))])},YR=tt=>{const pt=IR(tt,!0);return 0===pt.length?null:GL("meta",void 0,[YL(!1,"mdta",""),eL("keys",0,0,[Sh(pt.length)],pt.map((tt=>GL("mdta",[...Ht.encode(tt.key)])))),GL("ilst",void 0,pt.map(((tt,pt)=>{const ht=String.fromCharCode(...Sh(pt+1));return GL(ht,void 0,[tt.value])})))])},BR=tt=>GL("data",[Sh(1),Sh(0),...Ht.encode(tt)]),DR=(tt,pt)=>{switch(tt){case"avc":return pt.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return pt}},MR={avc:tt=>tt.info.decoderConfig&&GL("avcC",[...Nt(tt.info.decoderConfig.description)]),hevc:tt=>tt.info.decoderConfig&&GL("hvcC",[...Nt(tt.info.decoderConfig.description)]),vp8:PL,vp9:PL,av1:tt=>GL("av1C",Qh(tt.info.decoderConfig.codec)),prores:null},CR=(tt,pt,ht)=>{switch(tt){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return pt}if(ht)switch(tt){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(tt){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},jR=(tt,pt)=>{switch(tt){case"aac":case"mp3":case"vorbis":return FL;case"opus":return yL;case"flac":return NL;case"ac3":return xL;case"eac3":return HL;case"dts":return VL}if(pt)switch(tt){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return nL}else switch(tt){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return wL}return null},lR={webvtt:"wvtt"},XR={webvtt:tt=>GL("vttC",[...Ht.encode(tt.info.config.description)])},sR=tt=>{dt(3===tt.length);let pt=0;for(let ht=0;ht<3;ht++)pt<<=5,pt+=tt.charCodeAt(ht)-96;return pt};class dR{constructor(tt,pt){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,tt._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=tt,tt._setMonotonicity(pt),tt._writerAcquired=!0}start(){dt(!this.started),this.target._start(),this.started=!0}write(tt){dt(this.started&&!this.finalized),this.maybeTrackWrites(tt),this.target._write(tt,this.pos),this.pos+=tt.byteLength}seek(tt){this.pos=tt}getPos(){return this.pos}async flush(){return dt(this.started&&!this.finalized),this.target._flush()}async finalize(){dt(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(tt){if(!this.trackedWrites)return;let pt=this.getPos();if(pt<this.trackedStart){if(pt+tt.byteLength<=this.trackedStart)return;tt=tt.subarray(this.trackedStart-pt),pt=0}const ht=pt+tt.byteLength-this.trackedStart;let Lt=this.trackedWrites.byteLength;for(;Lt<ht;)Lt*=2;if(Lt!==this.trackedWrites.byteLength){const tt=new Uint8Array(Lt);tt.set(this.trackedWrites,0),this.trackedWrites=tt}this.trackedWrites.set(tt,pt-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,pt+tt.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const tt={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,tt}}ht(9);class WR extends Op{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(tt){!1!==this._monotonicity&&(this._monotonicity=tt)}_dispatchWrite(tt,pt){this.onwrite?.(tt,pt),this._emit("write",{start:tt,end:pt})}slice(tt){if(!Number.isInteger(tt)||tt<0)throw new TypeError("offset must be a non-negative integer.");return new nR(this,tt)}}const uR=65536,PR=2**32;class gR extends WR{constructor(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!tt||"object"!==typeof tt)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==tt.onFinalize&&"function"!==typeof tt.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=tt,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(uR,{maxByteLength:PR})}catch{this._buffer=new ArrayBuffer(uR),this._supportsResize=!1}else this._buffer=new ArrayBuffer(uR);this._bytes=new Uint8Array(this._buffer)}_ensureSize(tt){let pt=this._buffer.byteLength;for(;pt<tt;)pt*=2;if(pt!==this._buffer.byteLength){if(pt>PR)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(pt);else{const tt=new ArrayBuffer(pt),ht=new Uint8Array(tt);ht.set(this._bytes,0),this._buffer=tt,this._bytes=ht}}}_start(){}_write(tt,pt){this._ensureSize(pt+tt.byteLength),this._bytes.set(tt,pt),this._maxPos=Math.max(this._maxPos,pt+tt.byteLength),this._dispatchWrite(pt,pt+tt.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(tt,pt){return this._bytes.slice(tt,pt)}}class FR extends WR{_start(){}_write(tt,pt){this._dispatchWrite(pt,pt+tt.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class nR extends WR{constructor(tt,pt){super(),this._baseTarget=tt,this._offset=pt}_start(){}_write(tt,pt){this._baseTarget._write(tt,this._offset+pt),this._dispatchWrite(pt,pt+tt.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(tt){super._setMonotonicity(tt),this._baseTarget._setMonotonicity(tt)}}class vR{constructor(tt,pt){if(this.rootPath=tt,this.getTarget=pt,"string"!==typeof tt)throw new TypeError("rootPath must be a string.");if("function"!==typeof pt)throw new TypeError("getTarget must be a function.")}}const ZR=tt=>{const pt=tt.filePos,ht=nh(tt,9),Lt=new ip(ht);if(4095!==Lt.readBits(12))return null;Lt.skipBits(1);if(0!==Lt.readBits(2))return null;const Rt=Lt.readBits(1),At=Lt.readBits(2)+1,bt=Lt.readBits(4);if(15===bt)return null;Lt.skipBits(1);const Ut=Lt.readBits(3);if(0===Ut)throw new Error("ADTS frames with channel configuration 0 are not supported.");Lt.skipBits(1),Lt.skipBits(1),Lt.skipBits(1),Lt.skipBits(1);const Gt=Lt.readBits(13);Lt.skipBits(11);const et=Lt.readBits(2)+1;if(1!==et)throw new Error("ADTS frames with more than one AAC frame are not supported.");let kt=null;return 1===Rt?tt.filePos-=2:kt=Lt.readBits(16),{objectType:At,samplingFrequencyIndex:bt,channelConfiguration:Ut,frameLength:Gt,numberOfAacFrames:et,crcCheck:kt,startPos:pt}},yR=57600,NR=tt=>{const pt={},ht=tt.track;return void 0!==ht.metadata.name&&(pt.name=ht.metadata.name),pt},wR=function(tt,pt){const ht=tt*pt;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(ht):ht},xR=tt=>{if(0===tt.samples.length)return 0;let pt=1/0,ht=-1/0;for(let Lt=0;Lt<tt.samples.length;Lt++){const Rt=tt.samples[Lt];Rt.timestamp<pt&&(pt=Rt.timestamp),Rt.timestamp+Rt.duration>ht&&(ht=Rt.timestamp+Rt.duration)}return pt===1/0?0:ht-pt};class HR extends yh{constructor(tt,pt){super(tt),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new gR,this.auxWriter=new dR(this.auxTarget,!1),this.auxBoxWriter=new xh(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=tp(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=pt,this.formatOptions={...pt._options},this.isQuickTime=pt instanceof fA,this.isCmaf=pt instanceof rA,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(pt instanceof rA?1/0:1),this.auxWriter.start()}async start(){const tt=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((tt=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:tt instanceof gR)),this.boxWriter=new xh(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof gR&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const tt=await this.output._getInitTarget(),pt=new dR(tt,!0);pt.start(),this.initWriter=pt,this.initBoxWriter=new xh(pt)}const pt=this.output.tracks.some((tt=>tt.isVideoTrack()&&"avc"===tt.source._codec));{const tt=this.initBoxWriter??this.boxWriter;if(dt(tt),this.formatOptions.onFtyp&&tt.writer.startTrackingWrites(),tt.writeBox((tt=>{const pt=512;return tt.isQuickTime?GL("ftyp",[bL("qt  "),Sh(pt),bL("qt  ")]):tt.fragmented?tt.cmaf?GL("ftyp",[bL("iso5"),Sh(pt),bL("iso5"),bL("iso6"),bL("mp41"),bL("cmfc"),bL("dash")]):GL("ftyp",[bL("iso5"),Sh(pt),bL("iso5"),bL("iso6"),bL("mp41")]):GL("ftyp",[bL("isom"),Sh(pt),bL("isom"),tt.holdsAvc?bL("avc1"):[],bL("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:pt,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:pt,start:ht}=tt.writer.stopTrackingWrites();this.formatOptions.onFtyp(pt,ht)}this.ftypSize=tt.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const ht of this.output.tracks)if(void 0===ht.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(dt(this.writer),dt(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=TL(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const ht of this.output.tracks)ht.isVideoTrack()&&ht.metadata.decoderConfig?this.getVideoTrackData(ht,ht.metadata.primingPacket??null,{decoderConfig:ht.metadata.decoderConfig}):ht.isAudioTrack()&&ht.metadata.decoderConfig&&this.getAudioTrackData(ht,ht.metadata.primingPacket??null,{decoderConfig:ht.metadata.decoderConfig});tt()}allTracksAreKnown(){for(const tt of this.output.tracks)if(!tt.source._closed&&!this.trackDatas.some((pt=>pt.track===tt)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const tt=this.trackDatas.map((tt=>{if("video"===tt.type)return tt.info.decoderConfig.codec;if("audio"===tt.type)return tt.info.decoderConfig.codec;return{webvtt:"wvtt"}[tt.track.source._codec]}));return(tt=>{let pt=(tt.hasVideo?"video/":tt.hasAudio?"audio/":"application/")+(tt.isQuickTime?"quicktime":"mp4");tt.codecStrings.length>0&&(pt+=`; codecs="${[...new Set(tt.codecStrings)].join(", ")}"`);return pt})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((tt=>"video"===tt.type)),hasAudio:this.trackDatas.some((tt=>"audio"===tt.type)),codecStrings:tt})}getVideoTrackData(tt,pt,ht){const Lt=this.trackDatas.find((pt=>pt.track===tt));if(Lt)return Lt;sh(ht,tt.source._codec),dt(ht),dt(ht.decoderConfig);const Rt={...ht.decoderConfig};dt(void 0!==Rt.codedWidth),dt(void 0!==Rt.codedHeight);let At=!1;if("avc"!==tt.source._codec||Rt.description){if("hevc"===tt.source._codec&&!Rt.description){if(!pt)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const tt=Np(pt.data);if(!tt)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");Rt.description=(tt=>{const pt=[];pt.push(tt.configurationVersion),pt.push((3&tt.generalProfileSpace)<<6|(1&tt.generalTierFlag)<<5|31&tt.generalProfileIdc),pt.push(tt.generalProfileCompatibilityFlags>>>24&255),pt.push(tt.generalProfileCompatibilityFlags>>>16&255),pt.push(tt.generalProfileCompatibilityFlags>>>8&255),pt.push(255&tt.generalProfileCompatibilityFlags),pt.push(...tt.generalConstraintIndicatorFlags),pt.push(255&tt.generalLevelIdc),pt.push(240|tt.minSpatialSegmentationIdc>>8&15),pt.push(255&tt.minSpatialSegmentationIdc),pt.push(252|3&tt.parallelismType),pt.push(252|3&tt.chromaFormatIdc),pt.push(248|7&tt.bitDepthLumaMinus8),pt.push(248|7&tt.bitDepthChromaMinus8),pt.push(tt.avgFrameRate>>8&255),pt.push(255&tt.avgFrameRate),pt.push((3&tt.constantFrameRate)<<6|(7&tt.numTemporalLayers)<<3|(1&tt.temporalIdNested)<<2|3&tt.lengthSizeMinusOne),pt.push(255&tt.arrays.length);for(const ht of tt.arrays){pt.push((1&ht.arrayCompleteness)<<7|63&ht.nalUnitType),pt.push(ht.nalUnits.length>>8&255),pt.push(255&ht.nalUnits.length);for(const tt of ht.nalUnits){pt.push(tt.length>>8&255),pt.push(255&tt.length);for(let ht=0;ht<tt.length;ht++)pt.push(tt[ht])}}return new Uint8Array(pt)})(tt),At=!0}}else{if(!pt)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const tt=Fp(pt.data);if(!tt)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");Rt.description=(tt=>{const pt=[];pt.push(tt.configurationVersion),pt.push(tt.avcProfileIndication),pt.push(tt.profileCompatibility),pt.push(tt.avcLevelIndication),pt.push(252|3&tt.lengthSizeMinusOne),pt.push(224|31&tt.sequenceParameterSets.length);for(const ht of tt.sequenceParameterSets){const tt=ht.byteLength;pt.push(tt>>8),pt.push(255&tt);for(let Lt=0;Lt<tt;Lt++)pt.push(ht[Lt])}pt.push(tt.pictureParameterSets.length);for(const ht of tt.pictureParameterSets){const tt=ht.byteLength;pt.push(tt>>8),pt.push(255&tt);for(let Lt=0;Lt<tt;Lt++)pt.push(ht[Lt])}if((100===tt.avcProfileIndication||110===tt.avcProfileIndication||122===tt.avcProfileIndication||144===tt.avcProfileIndication)&&null!==tt.chromaFormat){dt(null!==tt.bitDepthLumaMinus8),dt(null!==tt.bitDepthChromaMinus8),dt(null!==tt.sequenceParameterSetExt),pt.push(252|3&tt.chromaFormat),pt.push(248|7&tt.bitDepthLumaMinus8),pt.push(248|7&tt.bitDepthChromaMinus8),pt.push(tt.sequenceParameterSetExt.length);for(const ht of tt.sequenceParameterSetExt){const tt=ht.byteLength;pt.push(tt>>8),pt.push(255&tt);for(let Lt=0;Lt<tt;Lt++)pt.push(ht[Lt])}}return new Uint8Array(pt)})(tt),At=!0}const bt=((tt,pt)=>{const ht=tt<0?-1:1;let Lt=0,Rt=1,At=1,bt=0,Ut=tt=Math.abs(tt);for(;;){const tt=Math.floor(Ut),Gt=tt*At+Lt,et=tt*bt+Rt;if(et>pt)return{num:ht*At,den:bt};if(Lt=At,Rt=bt,At=Gt,bt=et,Ut=1/(Ut-tt),!isFinite(Ut))break}return{num:ht*At,den:bt}})(1/(tt.metadata.frameRate??yR),1e6).den,Ut=Rt.displayAspectWidth,Gt=Rt.displayAspectHeight,et=void 0===Ut||void 0===Gt?{num:1,den:1}:mp({num:Ut*Rt.codedHeight,den:Gt*Rt.codedWidth}),kt="ap4h"===Rt.codec||"ap4x"===Rt.codec,mt={muxer:this,track:tt,type:"video",info:{width:Rt.codedWidth,height:Rt.codedHeight,pixelAspectRatio:et,decoderConfig:Rt,requiresAnnexBTransformation:At,hasAlphaChannel:kt},timescale:bt,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:tt.source._nominalBitrate??tt.metadata.averageBitrate??0,maxBitrate:tt.source._nominalBitrate??tt.metadata.bitrate??0};return this.trackDatas.push(mt),this.trackDatas.sort(((tt,pt)=>tt.track.id-pt.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),mt}getAudioTrackData(tt,pt,ht){const Lt=this.trackDatas.find((pt=>pt.track===tt));if(Lt)return Lt;Wh(ht,tt.source._codec),dt(ht),dt(ht.decoderConfig);const Rt={...ht.decoderConfig};let At=!1;if("aac"===tt.source._codec&&!Rt.description){if(!pt)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const tt=ZR(gh.tempFromBytes(pt.data));if(!tt)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const ht=qp[tt.samplingFrequencyIndex],Lt=op[tt.channelConfiguration];if(void 0===ht||void 0===Lt)throw new Error("Invalid ADTS frame header.");Rt.description=Ip({objectType:tt.objectType,outputSampleRate:ht,outputNumberOfChannels:Lt}),At=!0}if(!pt){if("ac3"===tt.source._codec||"eac3"===tt.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===tt.source._codec)throw new Error("DTS requires a priming packet.")}const bt={muxer:this,track:tt,type:"audio",info:{numberOfChannels:ht.decoderConfig.numberOfChannels,sampleRate:ht.decoderConfig.sampleRate,decoderConfig:Rt,requiresPcmTransformation:!this.isFragmented&&rh.includes(tt.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:At,primingPacket:pt},timescale:Rt.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:tt.source._nominalBitrate??tt.metadata.averageBitrate??0,maxBitrate:tt.source._nominalBitrate??tt.metadata.bitrate??0};return this.trackDatas.push(bt),this.trackDatas.sort(((tt,pt)=>tt.track.id-pt.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),bt}getSubtitleTrackData(tt,pt){const ht=this.trackDatas.find((pt=>pt.track===tt));if(ht)return ht;uh(pt),dt(pt),dt(pt.config);const Lt={muxer:this,track:tt,type:"subtitle",info:{config:pt.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:tt.source._nominalBitrate??tt.metadata.averageBitrate??0,maxBitrate:tt.source._nominalBitrate??tt.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(Lt),this.trackDatas.sort(((tt,pt)=>tt.track.id-pt.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Lt}async addEncodedVideoPacket(tt,pt,ht){const Lt=await this.mutex.acquire();try{const Lt=this.getVideoTrackData(tt,pt,ht);let Rt=pt.data;if(Lt.info.requiresAnnexBTransformation){const tt=[...dp(Rt)].map((tt=>Rt.subarray(tt.offset,tt.offset+tt.length)));if(0===tt.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");Rt=gp(tt,4)}this.validateTimestamp(Lt.track,pt.timestamp,"key"===pt.type);const At=this.createSampleForTrack(Lt,Rt,pt.timestamp,pt.duration,pt.type);await this.registerSample(Lt,At)}finally{Lt()}}async addEncodedAudioPacket(tt,pt,ht){const Lt=await this.mutex.acquire();try{const Lt=this.getAudioTrackData(tt,pt,ht);let Rt=pt.data;if(Lt.info.requiresAdtsStripping){const tt=ZR(gh.tempFromBytes(Rt));if(!tt)throw new Error("Expected ADTS frame, didn\'t get one.");const pt=null===tt.crcCheck?7:9;Rt=Rt.subarray(pt)}this.validateTimestamp(Lt.track,pt.timestamp,"key"===pt.type);let At=pt.timestamp,bt=pt.duration;if(Lt.info.requiresPcmTransformation){const tt=Bh(Lt.info.decoderConfig.codec).sampleSize*Lt.info.numberOfChannels;if(bt=Rt.byteLength/tt/Lt.info.sampleRate,null!==Lt.info.expectedNextPcmPacketTimestamp){const tt=At-Lt.info.expectedNextPcmPacketTimestamp;if(tt<.01)At=Lt.info.expectedNextPcmPacketTimestamp;else{const pt=await this.padWithSilence(Lt,Lt.info.expectedNextPcmPacketTimestamp,tt);At=Lt.info.expectedNextPcmPacketTimestamp+pt}}Lt.info.expectedNextPcmPacketTimestamp=At+bt}const Ut=this.createSampleForTrack(Lt,Rt,At,bt,pt.type);await this.registerSample(Lt,Ut)}finally{Lt()}}async padWithSilence(tt,pt,ht){const Lt=wR(ht,tt.timescale);if(ht=Lt/tt.timescale,Lt>0){const{sampleSize:Rt,silentValue:At}=Bh(tt.info.decoderConfig.codec),bt=Lt*tt.info.numberOfChannels,Ut=new Uint8Array(Rt*bt).fill(At),Gt=this.createSampleForTrack(tt,new Uint8Array(Ut.buffer),pt,ht,"key");await this.registerSample(tt,Gt)}return ht}async addSubtitleCue(tt,pt,ht){const Lt=await this.mutex.acquire();try{const Lt=this.getSubtitleTrackData(tt,ht);this.validateTimestamp(Lt.track,pt.timestamp,!0),"webvtt"===tt.source._codec&&(Lt.cueQueue.push(pt),await this.processWebVTTCues(Lt,pt.timestamp))}finally{Lt()}}async processWebVTTCues(tt,pt){for(;tt.cueQueue.length>0;){tt.lastCueEndTimestamp??=Math.min(0,tt.cueQueue[0].timestamp);const ht=new Set([]);for(const Gt of tt.cueQueue)dt(Gt.timestamp<=pt),dt(tt.lastCueEndTimestamp<=Gt.timestamp+Gt.duration),ht.add(Math.max(Gt.timestamp,tt.lastCueEndTimestamp)),ht.add(Gt.timestamp+Gt.duration);const Lt=[...ht].sort(((tt,pt)=>tt-pt)),Rt=Lt[0],At=Lt[1]??Rt;if(pt<At)break;if(tt.lastCueEndTimestamp<Rt){this.auxWriter.seek(0);const pt=OR();this.auxBoxWriter.writeBox(pt);const ht=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Lt=this.createSampleForTrack(tt,ht,tt.lastCueEndTimestamp,Rt-tt.lastCueEndTimestamp,"key");await this.registerSample(tt,Lt),tt.lastCueEndTimestamp=Rt}this.auxWriter.seek(0);for(let pt=0;pt<tt.cueQueue.length;pt++){const ht=tt.cueQueue[pt];if(ht.timestamp>=At)break;Nh.lastIndex=0;const Lt=Nh.test(ht.text),bt=ht.timestamp+ht.duration;let Ut=tt.cueToSourceId.get(ht);if(void 0===Ut&&At<bt&&(Ut=tt.nextSourceId++,tt.cueToSourceId.set(ht,Ut)),ht.notes){const tt=fR(ht.notes);this.auxBoxWriter.writeBox(tt)}const Gt=rR(ht.text,Lt?Rt:null,ht.identifier??null,ht.settings??null,Ut??null);this.auxBoxWriter.writeBox(Gt),bt===At&&tt.cueQueue.splice(pt--,1)}const bt=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Ut=this.createSampleForTrack(tt,bt,Rt,At-Rt,"key");await this.registerSample(tt,Ut),tt.lastCueEndTimestamp=At}}createSampleForTrack(tt,pt,ht,Lt,Rt){return{timestamp:ht,decodeTimestamp:ht,duration:Lt,data:pt,size:pt.byteLength,type:Rt,timescaleUnitsToNextSample:wR(Lt,tt.timescale)}}processTimestamps(tt,pt){if(0===tt.timestampProcessingQueue.length)return;if("audio"===tt.type&&tt.info.requiresPcmTransformation){dt(!this.isFragmented),tt.startTimestampOffset??=tt.timestampProcessingQueue[0].timestamp;let pt=0;for(let ht=0;ht<tt.timestampProcessingQueue.length;ht++){const Lt=tt.timestampProcessingQueue[ht];pt+=wR(Lt.duration,tt.timescale)}if(0===tt.timeToSampleTable.length)tt.timeToSampleTable.push({sampleCount:pt,sampleDelta:1});else{nt(tt.timeToSampleTable).sampleCount+=pt}return void(tt.timestampProcessingQueue.length=0)}const ht=tt.timestampProcessingQueue.map((tt=>tt.timestamp)).sort(((tt,pt)=>tt-pt));this.isFragmented?tt.startTimestampOffset??=Math.min(ht[0],0):tt.startTimestampOffset??=ht[0];for(let Lt=0;Lt<tt.timestampProcessingQueue.length;Lt++){const pt=tt.timestampProcessingQueue[Lt];pt.decodeTimestamp=ht[Lt];const Rt=wR(pt.timestamp-pt.decodeTimestamp,tt.timescale),At=wR(pt.duration,tt.timescale);if(null!==tt.lastTimescaleUnits){dt(tt.lastSample);const ht=wR(pt.decodeTimestamp,tt.timescale,!1),Lt=Math.round(ht-tt.lastTimescaleUnits);if(dt(Lt>=0),tt.lastTimescaleUnits+=Lt,tt.lastSample.timescaleUnitsToNextSample=Lt,!this.isFragmented){let pt=nt(tt.timeToSampleTable);if(dt(pt),1===pt.sampleCount){pt.sampleDelta=Lt;const ht=tt.timeToSampleTable[tt.timeToSampleTable.length-2];ht&&ht.sampleDelta===Lt&&(ht.sampleCount++,tt.timeToSampleTable.pop(),pt=ht)}else pt.sampleDelta!==Lt&&(pt.sampleCount--,tt.timeToSampleTable.push(pt={sampleCount:1,sampleDelta:Lt}));pt.sampleDelta===At?pt.sampleCount++:tt.timeToSampleTable.push({sampleCount:1,sampleDelta:At});const ht=nt(tt.compositionTimeOffsetTable);dt(ht),ht.sampleCompositionTimeOffset===Rt?ht.sampleCount++:tt.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Rt})}}else tt.lastTimescaleUnits=wR(pt.decodeTimestamp,tt.timescale,!1),this.isFragmented||(tt.timeToSampleTable.push({sampleCount:1,sampleDelta:At}),tt.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Rt}));tt.lastSample=pt}if(tt.timestampProcessingQueue.length=0,dt(tt.lastSample),dt(null!==tt.lastTimescaleUnits),void 0!==pt&&0===tt.lastSample.timescaleUnitsToNextSample){dt("key"===pt.type);const ht=wR(pt.timestamp,tt.timescale,!1),Lt=Math.round(ht-tt.lastTimescaleUnits);tt.lastSample.timescaleUnitsToNextSample=Lt}}async registerSample(tt,pt){"key"===pt.type&&this.processTimestamps(tt,pt),tt.timestampProcessingQueue.push(pt),this.isFragmented?(tt.sampleQueue.push(pt),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(tt,pt):await this.addSampleToTrack(tt,pt)}async addSampleToTrack(tt,pt){if(!this.isFragmented&&(tt.samples.push(pt),"reserve"===this.fastStart)){const pt=tt.track.metadata.maximumPacketCount;if(dt(void 0!==pt),tt.samples.length>pt)throw new Error(`Track #${tt.track.id} has already reached the maximum packet count (${pt}). Either add less packets or increase the maximum packet count.`)}let ht=!1;if(tt.currentChunk){tt.currentChunk.startTimestamp=Math.min(tt.currentChunk.startTimestamp,pt.timestamp);const Lt=pt.timestamp-tt.currentChunk.startTimestamp;if(this.isFragmented){const Rt=this.trackDatas.every((ht=>{if(tt===ht)return"key"===pt.type;const Lt=ht.sampleQueue[0];return Lt?"key"===Lt.type:ht.closed}));Lt>=this.minimumFragmentDuration&&Rt&&pt.timestamp>this.maxWrittenTimestamp&&(ht=!0,await this.finalizeFragment())}else ht=Lt>=.5}else ht=!0;ht&&(tt.currentChunk&&await this.finalizeCurrentChunk(tt),tt.currentChunk={startTimestamp:pt.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),dt(tt.currentChunk),tt.currentChunk.samples.push(pt),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,pt.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,pt.timestamp+pt.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,pt.timestamp))}async finalizeCurrentChunk(tt){if(dt(!this.isFragmented),dt(this.writer),!tt.currentChunk)return;tt.finalizedChunks.push(tt.currentChunk),this.finalizedChunks.push(tt.currentChunk);let pt=tt.currentChunk.samples.length;if("audio"===tt.type&&tt.info.requiresPcmTransformation&&(pt=tt.currentChunk.samples.reduce(((pt,ht)=>pt+wR(ht.duration,tt.timescale)),0)),0!==tt.compactlyCodedChunkTable.length&&nt(tt.compactlyCodedChunkTable).samplesPerChunk===pt||tt.compactlyCodedChunkTable.push({firstChunk:tt.finalizedChunks.length,samplesPerChunk:pt}),"in-memory"!==this.fastStart){tt.currentChunk.offset=this.writer.getPos();for(const pt of tt.currentChunk.samples)dt(pt.data),this.writer.write(pt.data),pt.data=null;await this.writer.flush()}else tt.currentChunk.offset=0}async interleaveSamples(){let tt=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(dt(this.isFragmented),tt||this.allTracksAreKnown())tt:for(;;){let pt=null,ht=1/0;for(const Rt of this.trackDatas){if(!tt&&0===Rt.sampleQueue.length&&!Rt.closed)break tt;Rt.sampleQueue.length>0&&Rt.sampleQueue[0].timestamp<ht&&(pt=Rt,ht=Rt.sampleQueue[0].timestamp)}if(!pt)break;const Lt=pt.sampleQueue.shift();await this.addSampleToTrack(pt,Lt)}}async finalizeFragment(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(dt(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const tt=this.initBoxWriter??this.boxWriter;dt(tt),this.formatOptions.onMoov&&tt.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const pt=OL(this);if(tt.writeBox(pt),this.formatOptions.onMoov){const{data:pt,start:ht}=tt.writer.stopTrackingWrites();this.formatOptions.onMoov(pt,ht)}if(this.isCmaf){dt(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new xh(this.writer);const tt=this.boxWriter.measureBox(kL()),pt=this.boxWriter.measureBox(mL(this,0));this.segmentHeaderSize=tt+pt,this.writer.seek(this.segmentHeaderSize)}}dt(this.writer),dt(this.boxWriter);const pt=this.trackDatas.filter((tt=>tt.currentChunk));if(0===pt.length)return void(tt&&await this.writer.flush());const ht=this.nextFragmentNumber++,Lt=RR(ht,pt),Rt=this.writer.getPos(),At=Rt+this.boxWriter.measureBox(Lt);let bt=At+8,Ut=1/0;for(let Tt=0;Tt<pt.length;Tt++){const tt=pt[Tt];dt(tt.currentChunk),dt(null!==tt.startTimestampOffset),tt.currentChunk.offset=bt,tt.currentChunk.moofOffset=Rt,tt.currentChunk.trafIndex=Tt,tt.currentChunk.startTimestamp-=tt.startTimestampOffset;for(const pt of tt.currentChunk.samples)bt+=pt.size,pt.timestamp-=tt.startTimestampOffset,pt.decodeTimestamp-=tt.startTimestampOffset;Ut=Math.min(Ut,tt.currentChunk.startTimestamp)}const Gt=bt-At,et=Gt>=2**32;if(et)for(const Tt of pt)Tt.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const kt=RR(ht,pt);if(this.boxWriter.writeBox(kt),this.formatOptions.onMoof){const{data:tt,start:pt}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(tt,pt,Ut)}dt(this.writer.getPos()===At),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const mt=TL(et);mt.size=Gt,this.boxWriter.writeBox(mt),this.writer.seek(At+(et?16:8));for(const Tt of pt)for(const tt of Tt.currentChunk.samples)this.writer.write(tt.data),tt.data=null;if(this.formatOptions.onMdat){const{data:tt,start:pt}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(tt,pt)}for(const Tt of pt)Tt.finalizedChunks.push(Tt.currentChunk),this.finalizedChunks.push(Tt.currentChunk),Tt.currentChunk=null;tt&&await this.writer.flush()}async registerSampleFastStartReserve(tt,pt){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(tt,pt)):tt.sampleQueue.push(pt)}async createFastStartReserveMdat(){dt(this.writer),dt(this.boxWriter),this.ensureOneEnabledTrack();const tt=OL(this),pt=this.boxWriter.measureBox(tt)+this.computeSampleTableSizeUpperBound()+4096;dt(null!==this.ftypSize),this.writer.seek(this.ftypSize+pt),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=TL(!0),this.boxWriter.writeBox(this.mdat);for(const ht of this.trackDatas){for(const tt of ht.sampleQueue)await this.addSampleToTrack(ht,tt);ht.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){dt("reserve"===this.fastStart);let tt=0;for(const pt of this.trackDatas){const ht=pt.track.metadata.maximumPacketCount;dt(void 0!==ht),tt+=8*Math.ceil(2/3*ht),tt+=4*ht,tt+=8*Math.ceil(2/3*ht),tt+=12*Math.ceil(2/3*ht),tt+=4*ht,tt+=8*ht}return tt}async onTrackClose(tt){const pt=await this.mutex.acquire(),ht=this.trackDatas.find((pt=>pt.track===tt));ht&&(ht.closed=!0,"subtitle"===ht.type&&"webvtt"===tt.source._codec&&await this.processWebVTTCues(ht,1/0),this.processTimestamps(ht)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),pt()}ensureOneEnabledTrack(){for(const tt of["video","audio","subtitle"]){const pt=this.trackDatas.filter((pt=>pt.type===tt));if(0===pt.length)continue;if(!pt.some((tt=>!1!==tt.track.metadata.disposition?.default))){const tt=pt[0];tt.track.metadata.disposition={...tt.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){dt(this.isFragmented);const tt=await this.mutex.acquire();try{for(const tt of this.trackDatas)"subtitle"===tt.type&&"webvtt"===tt.track.source._codec&&await this.processWebVTTCues(tt,1/0),this.processTimestamps(tt);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{tt()}}async finalize(){const tt=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const ht of this.trackDatas)ht.closed=!0,"subtitle"===ht.type&&"webvtt"===ht.track.source._codec&&await this.processWebVTTCues(ht,1/0),this.processTimestamps(ht);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const ht of this.trackDatas){await this.finalizeCurrentChunk(ht);const tt=xR(ht);if(tt>0){let pt=0;for(const tt of ht.samples)pt+=tt.size;ht.avgBitrate=Math.round(8*pt/tt)}else ht.avgBitrate=0;let pt=0,Lt=0,Rt=0;for(let At=0;At<ht.samples.length;At++){const tt=ht.samples[At];for(Lt+=tt.size;tt.decodeTimestamp-ht.samples[pt].decodeTimestamp>=1;)Lt-=ht.samples[pt].size,pt++;Rt=Math.max(Rt,Lt)}if(ht.maxBitrate=8*Rt,null!==ht.startTimestampOffset)for(let At=0;At<ht.samples.length;At++){const tt=ht.samples[At];tt.timestamp-=ht.startTimestampOffset,tt.decodeTimestamp-=ht.startTimestampOffset}}if(dt(this.writer),dt(this.boxWriter),"in-memory"===this.fastStart){let tt;this.mdat=TL(!1);for(let ht=0;ht<2;ht++){const pt=OL(this),ht=this.boxWriter.measureBox(pt);tt=this.boxWriter.measureBox(this.mdat);let Lt=this.writer.getPos()+ht+tt;for(const Rt of this.finalizedChunks){Rt.offset=Lt;for(const{data:pt}of Rt.samples)dt(pt),Lt+=pt.byteLength,tt+=pt.byteLength}if(Lt<2**32)break;tt>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const pt=OL(this);if(this.boxWriter.writeBox(pt),this.formatOptions.onMoov){const{data:tt,start:pt}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(tt,pt)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=tt,this.boxWriter.writeBox(this.mdat);for(const ht of this.finalizedChunks)for(const tt of ht.samples)dt(tt.data),this.writer.write(tt.data),tt.data=null;if(this.formatOptions.onMdat){const{data:tt,start:pt}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(tt,pt)}}else if(this.isFragmented)if(this.isCmaf){const tt=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(kL()),this.boxWriter.writeBox(mL(this,tt))}else{const tt=this.writer.getPos(),ht=(pt=this.trackDatas,GL("mfra",void 0,[...pt.map(mR),TR()]));this.boxWriter.writeBox(ht);const Lt=this.writer.getPos()-tt;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(Lt)}else{dt(this.mdat);const tt=this.boxWriter.offsets.get(this.mdat);dt(void 0!==tt);const pt=this.writer.getPos()-tt;if(this.mdat.size=pt,this.mdat.largeSize=pt>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:tt,start:pt}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(tt,pt)}const ht=OL(this);if("reserve"===this.fastStart){dt(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(ht);const tt=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:tt})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(ht);if(this.formatOptions.onMoov){const{data:tt,start:pt}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(tt,pt)}}var pt;tt()}}var VR;!function(tt){tt[tt.EBML=440786851]="EBML",tt[tt.EBMLVersion=17030]="EBMLVersion",tt[tt.EBMLReadVersion=17143]="EBMLReadVersion",tt[tt.EBMLMaxIDLength=17138]="EBMLMaxIDLength",tt[tt.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",tt[tt.DocType=17026]="DocType",tt[tt.DocTypeVersion=17031]="DocTypeVersion",tt[tt.DocTypeReadVersion=17029]="DocTypeReadVersion",tt[tt.Void=236]="Void",tt[tt.Segment=408125543]="Segment",tt[tt.SeekHead=290298740]="SeekHead",tt[tt.Seek=19899]="Seek",tt[tt.SeekID=21419]="SeekID",tt[tt.SeekPosition=21420]="SeekPosition",tt[tt.Duration=17545]="Duration",tt[tt.Info=357149030]="Info",tt[tt.TimestampScale=2807729]="TimestampScale",tt[tt.MuxingApp=19840]="MuxingApp",tt[tt.WritingApp=22337]="WritingApp",tt[tt.Tracks=374648427]="Tracks",tt[tt.TrackEntry=174]="TrackEntry",tt[tt.TrackNumber=215]="TrackNumber",tt[tt.TrackUID=29637]="TrackUID",tt[tt.TrackType=131]="TrackType",tt[tt.FlagEnabled=185]="FlagEnabled",tt[tt.FlagDefault=136]="FlagDefault",tt[tt.FlagForced=21930]="FlagForced",tt[tt.FlagOriginal=21934]="FlagOriginal",tt[tt.FlagHearingImpaired=21931]="FlagHearingImpaired",tt[tt.FlagVisualImpaired=21932]="FlagVisualImpaired",tt[tt.FlagCommentary=21935]="FlagCommentary",tt[tt.FlagLacing=156]="FlagLacing",tt[tt.Name=21358]="Name",tt[tt.Language=2274716]="Language",tt[tt.LanguageBCP47=2274717]="LanguageBCP47",tt[tt.CodecID=134]="CodecID",tt[tt.CodecPrivate=25506]="CodecPrivate",tt[tt.CodecDelay=22186]="CodecDelay",tt[tt.SeekPreRoll=22203]="SeekPreRoll",tt[tt.DefaultDuration=2352003]="DefaultDuration",tt[tt.Video=224]="Video",tt[tt.PixelWidth=176]="PixelWidth",tt[tt.PixelHeight=186]="PixelHeight",tt[tt.DisplayWidth=21680]="DisplayWidth",tt[tt.DisplayHeight=21690]="DisplayHeight",tt[tt.DisplayUnit=21682]="DisplayUnit",tt[tt.AlphaMode=21440]="AlphaMode",tt[tt.Audio=225]="Audio",tt[tt.SamplingFrequency=181]="SamplingFrequency",tt[tt.Channels=159]="Channels",tt[tt.BitDepth=25188]="BitDepth",tt[tt.SimpleBlock=163]="SimpleBlock",tt[tt.BlockGroup=160]="BlockGroup",tt[tt.Block=161]="Block",tt[tt.BlockAdditions=30113]="BlockAdditions",tt[tt.BlockMore=166]="BlockMore",tt[tt.BlockAdditional=165]="BlockAdditional",tt[tt.BlockAddID=238]="BlockAddID",tt[tt.BlockDuration=155]="BlockDuration",tt[tt.ReferenceBlock=251]="ReferenceBlock",tt[tt.Cluster=524531317]="Cluster",tt[tt.Timestamp=231]="Timestamp",tt[tt.Cues=475249515]="Cues",tt[tt.CuePoint=187]="CuePoint",tt[tt.CueTime=179]="CueTime",tt[tt.CueTrackPositions=183]="CueTrackPositions",tt[tt.CueTrack=247]="CueTrack",tt[tt.CueClusterPosition=241]="CueClusterPosition",tt[tt.Colour=21936]="Colour",tt[tt.MatrixCoefficients=21937]="MatrixCoefficients",tt[tt.TransferCharacteristics=21946]="TransferCharacteristics",tt[tt.Primaries=21947]="Primaries",tt[tt.Range=21945]="Range",tt[tt.Projection=30320]="Projection",tt[tt.ProjectionType=30321]="ProjectionType",tt[tt.ProjectionPoseYaw=30323]="ProjectionPoseYaw",tt[tt.ProjectionPosePitch=30324]="ProjectionPosePitch",tt[tt.ProjectionPoseRoll=30325]="ProjectionPoseRoll",tt[tt.Attachments=423732329]="Attachments",tt[tt.AttachedFile=24999]="AttachedFile",tt[tt.FileDescription=18046]="FileDescription",tt[tt.FileName=18030]="FileName",tt[tt.FileMediaType=18016]="FileMediaType",tt[tt.FileData=18012]="FileData",tt[tt.FileUID=18094]="FileUID",tt[tt.Chapters=272869232]="Chapters",tt[tt.Tags=307544935]="Tags",tt[tt.Tag=29555]="Tag",tt[tt.Targets=25536]="Targets",tt[tt.TargetTypeValue=26826]="TargetTypeValue",tt[tt.TargetType=25546]="TargetType",tt[tt.TagTrackUID=25541]="TagTrackUID",tt[tt.TagEditionUID=25545]="TagEditionUID",tt[tt.TagChapterUID=25540]="TagChapterUID",tt[tt.TagAttachmentUID=25542]="TagAttachmentUID",tt[tt.SimpleTag=26568]="SimpleTag",tt[tt.TagName=17827]="TagName",tt[tt.TagLanguage=17530]="TagLanguage",tt[tt.TagString=17543]="TagString",tt[tt.TagBinary=17541]="TagBinary",tt[tt.ContentEncodings=28032]="ContentEncodings",tt[tt.ContentEncoding=25152]="ContentEncoding",tt[tt.ContentEncodingOrder=20529]="ContentEncodingOrder",tt[tt.ContentEncodingScope=20530]="ContentEncodingScope",tt[tt.ContentCompression=20532]="ContentCompression",tt[tt.ContentCompAlgo=16980]="ContentCompAlgo",tt[tt.ContentCompSettings=16981]="ContentCompSettings",tt[tt.ContentEncryption=20533]="ContentEncryption"}(VR||(VR={}));VR.EBML,VR.Segment,VR.SeekHead,VR.Info,VR.Cluster,VR.Tracks,VR.Cues,VR.Attachments,VR.Chapters,VR.Tags;const cR=new Uint32Array(256);for(let uA=0;uA<256;uA++){let tt=uA<<24;for(let pt=0;pt<8;pt++)tt=2147483648&tt?tt<<1^79764919:tt<<1;cR[uA]=tt>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const zR=new Uint32Array(256);for(let uA=0;uA<256;uA++){let tt=uA<<24;for(let pt=0;pt<8;pt++)tt=2147483648&tt?tt<<1^79764919:tt<<1;zR[uA]=tt>>>0&4294967295}const aR=tt=>{let pt=4294967295;for(let ht=0;ht<tt.length;ht++){const Lt=tt[ht];pt=(pt<<8^zR[pt>>>24^Lt])>>>0}return pt},ER=new Uint8Array(16);{const tt=wt(ER);ER[0]=0,tt.setUint16(1,45069,!1),tt.setUint16(3,1,!1),ER[5]=193,ER[6]=0,ER[7]=0,tt.setUint16(8,1,!1),tt.setUint16(10,61440,!1),tt.setUint32(12,aR(ER.subarray(0,12)),!1)}const SR=new Uint8Array(0);class JR{constructor(tt,pt,ht,Lt){let Rt=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,At=arguments.length>5?arguments[5]:void 0,bt=arguments.length>6?arguments[6]:void 0;if(this.data=tt,this.type=pt,this.timestamp=ht,this.duration=Lt,this.sequenceNumber=Rt,tt===SR&&void 0===At)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===At&&(At=tt.byteLength),!(tt instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==pt&&"delta"!==pt)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(ht))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(Lt)||Lt<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(Rt))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(At)||At<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==bt&&("object"!==typeof bt||!bt))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==bt?.alpha&&!(bt.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==bt?.alphaByteLength&&(!Number.isInteger(bt.alphaByteLength)||bt.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=At,this.sideData=bt??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===SR}get microsecondTimestamp(){return Math.trunc(bp*this.timestamp)}get microsecondDuration(){return Math.trunc(bp*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:tt,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(tt,pt){if(!(tt instanceof EncodedVideoChunk||tt instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const ht=new Uint8Array(tt.byteLength);return tt.copyTo(ht),new JR(ht,tt.type,tt.timestamp/1e6,(tt.duration??0)/1e6,void 0,void 0,pt)}clone(tt){if(void 0!==tt&&("object"!==typeof tt||null===tt))throw new TypeError("options, when provided, must be an object.");if(void 0!==tt?.data&&!(tt.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==tt?.type&&"key"!==tt.type&&"delta"!==tt.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==tt?.timestamp&&!Number.isFinite(tt.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==tt?.duration&&!Number.isFinite(tt.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==tt?.sequenceNumber&&!Number.isFinite(tt.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==tt?.sideData&&("object"!==typeof tt.sideData||null===tt.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new JR(tt?.data??this.data,tt?.type??this.type,tt?.timestamp??this.timestamp,tt?.duration??this.duration,tt?.sequenceNumber??this.sequenceNumber,this.byteLength,tt?.sideData??this.sideData)}}var tA;!function(tt){tt[tt.PCM=1]="PCM",tt[tt.IEEE_FLOAT=3]="IEEE_FLOAT",tt[tt.ALAW=6]="ALAW",tt[tt.MULAW=7]="MULAW",tt[tt.EXTENSIBLE=65534]="EXTENSIBLE"}(tA||(tA={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let pA=-1/0,hA=-1/0,LA=null;"undefined"!==typeof FinalizationRegistry&&(LA=new FinalizationRegistry((tt=>{const pt=performance.now();"video"===tt.type?(pt-pA>=1e3&&(Mp._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),pA=pt),"undefined"!==typeof VideoFrame&&tt.data instanceof VideoFrame&&tt.data.close()):(pt-hA>=1e3&&(Mp._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),hA=pt),"undefined"!==typeof AudioData&&tt.data instanceof AudioData&&tt.data.close())})));const RA=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(RA);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class AA{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(tt){}close(){if(this._closingPromise)return;const tt=this._connectedTrack;if(!tt)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===tt.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==tt.output.state&&"finalized"!==tt.output.state&&tt.output._muxer.onTrackClose(tt)})()}async _flushOrWaitForOngoingClose(tt){return this._closingPromise??=(async()=>{await this._flushAndClose(tt),this._closed=!0})()}}class bA extends AA{constructor(tt){if(super(),!Oh.includes(tt))throw new TypeError(`Invalid video codec \'${tt}\'. Must be one of: ${Oh.join(", ")}.`);this._codec=tt}}const UA=(tt,pt)=>{if(tt.metadata.hasOnlyKeyPackets&&"key"!==pt.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class GA extends bA{constructor(tt){super(tt)}add(tt,pt){if(!(tt instanceof JR))throw new TypeError("packet must be an EncodedPacket.");if(tt.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==pt&&(!pt||"object"!==typeof pt))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),UA(this._connectedTrack,tt),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,tt,pt)}}class eA extends AA{constructor(tt){if(super(),!Kh.includes(tt))throw new TypeError(`Invalid audio codec \'${tt}\'. Must be one of: ${Kh.join(", ")}.`);this._codec=tt}}class kA extends AA{constructor(tt){if(super(),!ih.includes(tt))throw new TypeError(`Invalid subtitle codec \'${tt}\'. Must be one of: ${ih.join(", ")}.`);this._codec=tt}}class mA{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((tt=>Oh.includes(tt)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((tt=>Kh.includes(tt)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((tt=>ih.includes(tt)))}_codecUnsupportedHint(tt){return""}_isFragmentedIsobmff(){return!1}}class TA extends mA{constructor(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!tt||"object"!==typeof tt)throw new TypeError("options must be an object.");if(void 0!==tt.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(tt.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==tt.minimumFragmentDuration&&(!kp(tt.minimumFragmentDuration)||tt.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==tt.onFtyp&&"function"!==typeof tt.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==tt.onMoov&&"function"!==typeof tt.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==tt.onMdat&&"function"!==typeof tt.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==tt.onMoof&&"function"!==typeof tt.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==tt.metadataFormat&&!["mdir","mdta","udta","auto"].includes(tt.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=tt}getSupportedTrackCounts(){const tt=2**32-1;return{video:{min:0,max:tt},audio:{min:0,max:tt},subtitle:{min:0,max:tt},total:{min:0,max:tt}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(tt){return new HR(tt,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class OA extends TA{constructor(tt){super(tt)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Oh,...fh,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...ih]}_codecUnsupportedHint(tt){return(new fA).getSupportedCodecs().includes(tt)?" Switching to MOV will grant support for this codec.":""}}class rA extends TA{constructor(tt){super(tt)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Oh,...fh,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...ih]}}class fA extends TA{constructor(tt){super(tt)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Oh,...Kh]}_codecUnsupportedHint(tt){return(new OA).getSupportedCodecs().includes(tt)?" Switching to MP4 will grant support for this codec.":""}}const KA=["video","audio","subtitle"];class iA{constructor(tt,pt,ht,Lt,Rt){this.id=tt,this.output=pt,this.type=ht,this.source=Lt,this.metadata=Rt}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(tt){if(!(tt instanceof iA))throw new TypeError("other must be an OutputTrack.");if(this===tt)return!1;const pt=Tp(this.metadata.group),ht=Tp(tt.metadata.group);for(const Lt of pt){if(this.type!==tt.type&&ht.some((tt=>Lt===tt)))return!0;if(ht.some((tt=>Lt._pairedGroups.has(tt))))return!0}return!1}}class qA extends iA{constructor(tt,pt,ht,Lt){super(tt,pt,"video",ht,Lt)}}class oA extends iA{constructor(tt,pt,ht,Lt){super(tt,pt,"audio",ht,Lt)}}class IA extends iA{constructor(tt,pt,ht,Lt){super(tt,pt,"subtitle",ht,Lt)}}class QA{constructor(){this._pairedGroups=new Set}pairWith(tt){if(!(tt instanceof QA))throw new TypeError("other must be an OutputTrackGroup.");if(this===tt)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(tt),tt._pairedGroups.add(this)}}const YA=tt=>{if(!tt||"object"!==typeof tt)throw new TypeError("metadata must be an object.");if(void 0!==tt.languageCode&&(pt=tt.languageCode,!Ap.test(pt)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var pt;if(void 0!==tt.name&&"string"!==typeof tt.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==tt.disposition&&(tt=>{if(!tt||"object"!==typeof tt)throw new TypeError("disposition must be an object.");if(void 0!==tt.default&&"boolean"!==typeof tt.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==tt.primary&&"boolean"!==typeof tt.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==tt.forced&&"boolean"!==typeof tt.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==tt.original&&"boolean"!==typeof tt.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==tt.commentary&&"boolean"!==typeof tt.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==tt.hearingImpaired&&"boolean"!==typeof tt.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==tt.visuallyImpaired&&"boolean"!==typeof tt.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(tt.disposition),void 0!==tt.maximumPacketCount&&(!Number.isInteger(tt.maximumPacketCount)||tt.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==tt.bitrate&&(!Number.isFinite(tt.bitrate)||tt.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==tt.averageBitrate&&(!Number.isFinite(tt.averageBitrate)||tt.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==tt.group&&!(tt.group instanceof QA)&&(!Array.isArray(tt.group)||tt.group.some((tt=>!(tt instanceof QA)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class BA extends Op{get target(){const tt="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(tt);const pt=this._getRootTarget();if(Gp(pt))throw new TypeError(tt);return pt}constructor(tt){if(super(),this.state="pending",this.defaultTrackGroup=new QA,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new Jt,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!tt||"object"!==typeof tt)throw new TypeError("options must be an object.");if(!(tt.format instanceof mA))throw new TypeError("options.format must be an OutputFormat.");if(!(tt.target instanceof WR||tt.target instanceof vR))throw new TypeError("options.target must be a Target or a PathedTarget.");if(tt.target instanceof WR&&this._rememberTarget(tt.target),void 0!==tt.initTarget&&!(tt.initTarget instanceof WR)&&"function"!==typeof tt.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==tt.onFinalize&&"function"!==typeof tt.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=tt.format,this.gm=tt.target,this._onFinalize=tt.onFinalize??null,this._initTarget=tt.initTarget??null,this._initTarget instanceof WR&&this._rememberTarget(this._initTarget),this._muxer=tt.format._createMuxer(this)}_getTargetValidated(tt){dt(this.gm instanceof vR);const pt=this.gm.getTarget(tt),ht=tt=>{if(!(tt instanceof WR))throw new TypeError("getTarget must return a Target.");return tt};return Gp(pt)?pt.then(ht):ht(pt)}async _getTarget(tt){dt(this.gm instanceof vR);const pt=await this._getTargetValidated(tt);return this._emit("target",{target:pt,request:tt,isRoot:tt.isRoot}),"canceled"===this.state?await pt._close():this._rememberTarget(pt),pt}_rememberTarget(tt){this._unfinalizedTargets.add(tt),tt.on("finalized",(()=>this._unfinalizedTargets.delete(tt)),{once:!0})}async _getInitTarget(){if(dt(null!==this._initTarget),this._initTarget instanceof WR)return this._initTarget;const tt=await this._initTarget();return"canceled"===this.state?await tt._close():this._rememberTarget(tt),tt}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.gm instanceof WR)return this._emit("target",{target:this.gm,request:null,isRoot:!0}),this._rootTarget=this.gm,this.gm;const tt={path:this.gm.rootPath,isRoot:!0,mimeType:this.format.mimeType},pt=this._getTargetValidated(tt),ht=pt=>("canceled"===this.state?pt._close():this._rememberTarget(pt),this._emit("target",{target:pt,request:tt,isRoot:!0}),this._rootTarget=pt,pt);return Gp(pt)?this._rootTargetPromise=pt.then(ht):ht(pt)}_getRootWriter(tt){return this._rootWriterPromise??=(async()=>{const pt=await this._getRootTarget(),ht=new dR(pt,"boolean"===typeof tt?tt:tt(pt));return ht.start(),ht})()}addVideoTrack(tt){let pt=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(tt instanceof bA))throw new TypeError("source must be a VideoSource.");if(YA(pt),void 0!==pt.rotation&&![0,90,180,270].includes(pt.rotation))throw new TypeError(`Invalid video rotation: ${pt.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==pt.flip&&"boolean"!==typeof pt.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==pt.transformationMatrix&&(!Array.isArray(pt.transformationMatrix)||9!==pt.transformationMatrix.length||!pt.transformationMatrix.every((tt=>Number.isFinite(tt)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==pt.frameRate&&(!Number.isFinite(pt.frameRate)||pt.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${pt.frameRate}. Must be a positive number.`);if(void 0!==pt.hasOnlyKeyPackets&&"boolean"!==typeof pt.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==pt.canBeTransparent&&"boolean"!==typeof pt.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==pt.decoderConfig&&sh({decoderConfig:pt.decoderConfig},tt._codec),void 0!==pt.primingPacket){if(!(pt.primingPacket instanceof JR))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===pt.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const ht={...pt};return ht.group??=this.defaultTrackGroup,this._addTrack(new qA(this.tracks.length+1,this,tt,ht))}addAudioTrack(tt){let pt=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(tt instanceof eA))throw new TypeError("source must be an AudioSource.");if(YA(pt),void 0!==pt.decoderConfig&&Wh({decoderConfig:pt.decoderConfig},tt._codec),void 0!==pt.primingPacket){if(!(pt.primingPacket instanceof JR))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===pt.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const ht={...pt};return ht.group??=this.defaultTrackGroup,this._addTrack(new oA(this.tracks.length+1,this,tt,ht))}addSubtitleTrack(tt){let pt=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(tt instanceof kA))throw new TypeError("source must be a SubtitleSource.");YA(pt);const ht={...pt};return ht.group??=this.defaultTrackGroup,this._addTrack(new IA(this.tracks.length+1,this,tt,ht))}setMetadataTags(tt){if((tt=>{if(!tt||"object"!==typeof tt)throw new TypeError("tags must be an object.");if(void 0!==tt.title&&"string"!==typeof tt.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==tt.description&&"string"!==typeof tt.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==tt.artist&&"string"!==typeof tt.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==tt.album&&"string"!==typeof tt.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==tt.albumArtist&&"string"!==typeof tt.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==tt.trackNumber&&(!Number.isInteger(tt.trackNumber)||tt.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==tt.tracksTotal&&(!Number.isInteger(tt.tracksTotal)||tt.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==tt.discNumber&&(!Number.isInteger(tt.discNumber)||tt.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==tt.discsTotal&&(!Number.isInteger(tt.discsTotal)||tt.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==tt.genre&&"string"!==typeof tt.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==tt.date&&(!(tt.date instanceof Date)||Number.isNaN(tt.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==tt.beatsPerMinute&&(!Number.isInteger(tt.beatsPerMinute)||tt.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==tt.lyrics&&"string"!==typeof tt.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==tt.images){if(!Array.isArray(tt.images))throw new TypeError("tags.images, when provided, must be an array.");for(const pt of tt.images){if(!pt||"object"!==typeof pt)throw new TypeError("Each image in tags.images must be an object.");if(!(pt.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof pt.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(pt.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==tt.comment&&"string"!==typeof tt.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==tt.raw){if(!tt.raw||"object"!==typeof tt.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const pt of Object.values(tt.raw))if(null!==pt&&"string"!==typeof pt&&(!Array.isArray(pt)||!pt.every((tt=>"string"===typeof tt)))&&!(pt instanceof Uint8Array)&&!(pt instanceof fp)&&!(pt instanceof Kp)&&!rp(pt))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(tt),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=tt}_addTrack(tt){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(tt.source._connectedTrack)throw new Error("Source is already used for a track.");const pt=this.format.getSupportedTrackCounts(),ht=this.tracks.reduce(((pt,ht)=>pt+(ht.type===tt.type?1:0)),0),Lt=pt[tt.type].max;if(ht===Lt)throw new Error(0===Lt?`${this.format._name} does not support ${tt.type} tracks.`:`${this.format._name} does not support more than ${Lt} ${tt.type} track`+(1===Lt?"":"s")+".");const Rt=pt.total.max;if(this.tracks.length===Rt)throw new Error(`${this.format._name} does not support more than ${Rt} tracks`+(1===Rt?"":"s")+" in total.");if(tt.isVideoTrack()){const pt=this.format.getSupportedVideoCodecs();if(0===pt.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(tt.source._codec));if(!pt.includes(tt.source._codec))throw new Error(`Codec \'${tt.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${pt.map((tt=>`\'${tt}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(tt.source._codec))}else if(tt.isAudioTrack()){const pt=this.format.getSupportedAudioCodecs();if(0===pt.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(tt.source._codec));if(!pt.includes(tt.source._codec))throw new Error(`Codec \'${tt.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${pt.map((tt=>`\'${tt}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(tt.source._codec))}else if(tt.isSubtitleTrack()){const pt=this.format.getSupportedSubtitleCodecs();if(0===pt.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(tt.source._codec));if(!pt.includes(tt.source._codec))throw new Error(`Codec \'${tt.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${pt.map((tt=>`\'${tt}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(tt.source._codec))}return this.tracks.push(tt),tt.source._connectedTrack=tt,tt}hasEnoughTracks(){const tt=this.format.getSupportedTrackCounts();for(const ht of KA){if(this.tracks.reduce(((tt,pt)=>tt+(pt.type===ht?1:0)),0)<tt[ht].min)return!1}const pt=tt.total.min;return!(this.tracks.length<pt)}async start(){const tt=this.format.getSupportedTrackCounts();for(const ht of KA){const pt=this.tracks.reduce(((tt,pt)=>tt+(pt.type===ht?1:0)),0),Lt=tt[ht].min;if(pt<Lt)throw new Error(Lt===tt[ht].max?`${this.format._name} requires exactly ${Lt} ${ht} track${1===Lt?"":"s"}.`:`${this.format._name} requires at least ${Lt} ${ht} track${1===Lt?"":"s"}.`)}const pt=tt.total.min;if(this.tracks.length<pt)throw new Error(pt===tt.total.max?`${this.format._name} requires exactly ${pt} track`+(1===pt?"":"s")+".":`${this.format._name} requires at least ${pt} track`+(1===pt?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(Mp._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const tt=this._mutex.acquire();try{await this._muxer.start();const tt=this.tracks.map((tt=>tt.source._start()));await Promise.all(tt)}finally{(await tt)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const tt=await this._mutex.acquire();try{const tt=this.tracks.map((tt=>tt.source._flushOrWaitForOngoingClose(!0)));await Promise.all(tt),await Promise.all([...this._unfinalizedTargets].map((tt=>tt._close()))),this._unfinalizedTargets.clear()}finally{tt()}})():void("finalized"===this.state&&Mp._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Mp._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const tt=await this._mutex.acquire();try{const tt=this.tracks.map((tt=>tt.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(tt),await this._muxer.finalize(),this._rootWriterPromise){const tt=await this._rootWriterPromise;tt.finalized||(await tt.flush(),await tt.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(pt){throw this.state="canceled",pt}finally{await Promise.all([...this._unfinalizedTargets].map((tt=>tt._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),tt()}})()}}class DA{constructor(tt,pt,ht,Lt,Rt){this.frameDurationS=ht,this.onFragment=Rt,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=pt,this.lastTimestampUs=pt;const At=tt=>{this.boxes.push(tt)};this.output=new BA({format:new OA({fastStart:"fragmented",minimumFragmentDuration:Lt,onFtyp:At,onMoov:At,onMoof:At,onMdat:tt=>{At(tt),this.fragmentDone()}}),target:new FR}),this.source=new GA(tt),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(tt,pt){const ht=new Uint8Array(tt.byteLength);tt.copyTo(ht),this.addData(ht,tt.type,tt.timestamp,pt)}addData(tt,pt,ht,Lt){const Rt=new JR(tt,pt,(ht-this.firstTimestampUs)/1e6,this.frameDurationS),At=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,ht),this.pending=this.pending.then((()=>(this.addingTimestampUs=ht,this.source.add(Rt,At?{decoderConfig:Lt}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var tt;const pt=MA(this.boxes);this.boxes=[],this.onFragment({bytes:pt,endUs:null!==(tt=this.addingTimestampUs)&&void 0!==tt?tt:this.lastTimestampUs+1e6*this.frameDurationS})}}function MA(tt){const pt=new Uint8Array(tt.reduce(((tt,pt)=>tt+pt.byteLength),0));let ht=0;for(const Lt of tt)pt.set(Lt,ht),ht+=Lt.byteLength;return pt}class CA{constructor(tt,pt,ht,Lt){this.plan=tt,this.emit=ht,this.onSlotsLow=Lt,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=pt}get partCount(){return this.nextIndex}addFragment(tt){let{bytes:pt,endUs:ht}=tt;this.pendingBytes>0&&this.pendingBytes+pt.byteLength>this.plan.maxBytes&&this.emitPending();let Lt=0;for(;pt.byteLength-Lt>this.plan.maxBytes-this.pendingBytes;){const tt=this.plan.maxBytes-this.pendingBytes;this.hold(pt.subarray(Lt,Lt+tt)),Lt+=tt,this.emitPending()}this.hold(pt.subarray(Lt)),this.completeUntilUs=ht,ht-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(tt){this.pending.push(tt),this.pendingBytes+=tt.byteLength}emitPending(){var tt;const pt=MA(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(tt=this.completeUntilUs)&&void 0!==tt?tt:this.partStartUs,this.emit({index:this.nextIndex++,bytes:pt,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class jA{constructor(tt,pt,ht,Lt){let Rt=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,At=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=tt,this.partPlan=pt,this.post=ht,this.onSegmentEncoded=Lt,this.journal=Rt,this.onMuxFailed=At,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(tt){const pt=st()-tt;(pt<this.epochOffsetMs||pt-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=pt)}recordingMs(tt){return tt/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(tt){const pt=null===this.segment?0:(tt-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||pt>=this.segmentDurationMs))&&(this.pendingCutUs=tt);const ht=this.keyFrameMissed||this.pendingCutUs===tt;return this.cutRequested=!1,this.keyFrameMissed=!1,ht}onChunk(tt,pt,ht){if(null!==pt&&void 0!==pt&&pt.decoderConfig&&(this.decoderConfig=pt.decoderConfig),null!==this.pendingCutUs&&tt.timestamp>=this.pendingCutUs){if("key"!==tt.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(tt.timestamp,ht),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const Lt=this.segment;if(null===Lt.journalHeader)return Lt.mp4.add(tt,this.decoderConfig),tt.byteLength;const Rt=new Uint8Array(tt.byteLength);return tt.copyTo(Rt),Lt.mp4.addData(Rt,tt.type,tt.timestamp,this.decoderConfig),Lt.chunkTimestampsUs.push(tt.timestamp),Lt.unjournaled.push({recordingId:Lt.journalHeader.recordingId,segmentId:Lt.journalId,index:Lt.chunkCount++,timestampUs:tt.timestamp,key:"key"===tt.type,data:Rt}),performance.now()-Lt.lastJournalMs>=250&&this.journalChunks(Lt),tt.byteLength}openSegment(tt,pt){const ht=this.nextJournalId++,Lt=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:ht,containerCodec:pt.containerCodec,codec:pt.codec,width:pt.width,height:pt.height,fps:pt.fps,decoderConfig:this.decoderConfig,firstTimestampUs:tt,epochOffsetMs:this.epochOffsetMs}:null,Rt=[],At=new CA(this.partPlan,tt,(At=>{this.postPart(ht,pt,tt,At,null===Lt?null:Rt)}),(()=>{var tt;(null===(tt=this.segment)||void 0===tt?void 0:tt.journalId)===ht&&this.requestCut()})),bt=this.partPlan.keyframeIntervalMs/1e3*.9,Ut=new DA(pt.containerCodec,tt,1/pt.fps,bt,(tt=>{At.addFragment(tt)}));return this.post({type:"videoSegmentOpened",journalId:ht}),{mp4:Ut,parts:At,format:pt,journalId:ht,journalHeader:Lt,unjournaled:[],chunkTimestampsUs:Rt,chunkCount:0,lastJournalMs:performance.now()}}postPart(tt,pt,ht,Lt,Rt){const{width:At,height:bt,codec:Ut,fps:Gt}=pt,{startMs:et}=function(tt,pt,ht,Lt){const Rt=tt/1e3+ht;return{startMs:Rt,endMs:Rt+pt/1e3+1e3/Lt}}(ht,0,this.epochOffsetMs,Gt),{completeUntilUs:kt}=Lt,mt=null===kt?et:this.recordingMs(kt),Tt=Lt.bytes.buffer,Ot=null===Rt||null===kt?null:function(tt,pt){let ht=0,Lt=tt.length;for(;ht<Lt;){const Rt=ht+Lt>>1;tt[Rt]<pt?ht=Rt+1:Lt=Rt}return ht}(Rt,kt);this.post({type:"videoPart",journalId:tt,index:Lt.index,bytes:Tt,meta:{startMs:et,endMs:mt,width:At,height:bt,codec:Ut},completeUntilUs:kt,completeUntilIndex:Ot},[Tt])}journalChunks(tt){const pt=tt.journalHeader;null!==this.journal&&null!==pt&&0!==tt.unjournaled.length&&(pt.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...pt},tt.unjournaled),tt.unjournaled=[],tt.lastJournalMs=performance.now())}closeSegment(tt){const pt=this.segment;this.segment=null,this.pendingCutUs=null,null!==pt&&(tt&&this.onSegmentEncoded(),this.journalChunks(pt),this.finishing=this.finishing.then((async()=>{let tt=null;try{await pt.mp4.finish()}catch(ht){tt=ht}pt.parts.finish(),this.post({type:"videoSegmentClosed",journalId:pt.journalId,parts:pt.parts.partCount}),null!==tt&&(console.error("Failed to finish a session replay video segment.",tt),this.onMuxFailed(tt instanceof Error?tt.message:String(tt)))})).catch((tt=>{console.error("Failed to close a session replay video segment.",tt)})))}whenFinished(){return this.finishing}}function lA(tt,pt){return null!==tt&&pt>=tt}class XA{constructor(tt,pt,ht,Lt,Rt){let At=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=tt,this.cssSize=ht,this.post=Lt,this.encoderPreference=Rt,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new Bt,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new Ot(function(tt){const pt=mt.map((pt=>Tt(tt,pt)));let ht=pt.length-1;for(;ht>0&&pt[ht].maxFps===pt[ht-1].maxFps&&pt[ht].maxMacroblocks===pt[ht-1].maxMacroblocks;)ht--;return ht}(tt)),this.limiter=new qt(tt.maxFps),this.captureFps=tt.maxFps,this.segmenter=new jA(tt.segmentDurationMs,pt,Lt,(()=>{this.encoderFailures=0}),At,(tt=>{this.stopVideo(`Muxer failed: ${tt}`)})),this.still=new jt(Lt),this.stats=this.emptyStats()}handleFrame(tt,pt,ht){const Lt=performance.now();try{this.stats.deliveredFrames++;const Rt=tt.timestamp/1e3;if(this.segmenter.noteFrameArrival(Rt),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(Rt))return void this.stats.droppedForFpsCap++;if(this.still.offer(tt,this.segmenter.recordingMs(tt.timestamp)),null===ht)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(pt),this.noteCaptureFps(ht,Lt),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(lA(this.rebuildDueMs,Lt)||lA(this.fpsRebuildDueMs,Lt)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=lA(this.rebuildDueMs,Lt)?null:this.rebuildDueMs,this.fpsRebuildDueMs=lA(this.fpsRebuildDueMs,Lt)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,tt)}finally{tt.close();const pt=performance.now()-Lt;this.stats.workerBusyMs+=pt,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,pt),this.maybePostStats(Lt)}}resize(tt){0!==tt.width&&0!==tt.height&&(this.cssSize=tt,this.scheduleRebuildIfSizeChanged())}updateHealth(tt,pt){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const ht=this.quality.getLevelIndex(),Lt=this.levelLimits().maxMacroblocks,Rt=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:tt,pingMs:pt});if(this.backpressureDropsSinceHealth=0,Rt){const{maxFps:tt,maxMacroblocks:pt}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:tt,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(tt),this.quality.getLevelIndex()<ht?this.rebuildDueMs=performance.now()+2e3:(null===this.active||pt!==Lt||tt<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(tt){return this.hidden=tt,tt?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(tt){this.suspended=!0;const pt=this.operations.then(tt).catch((tt=>{console.error("Session replay encoder operation failed.",tt)})).finally((()=>{this.operations===pt&&(this.suspended=!1)}));return this.operations=pt,pt}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var tt;null===(tt=this.active)||void 0===tt||tt.encoder.close(),this.active=null}async drainAndCloseSegment(){const tt=this.active;null===tt||await async function(tt,pt){let ht;const Lt=new Promise((tt=>{ht=setTimeout((()=>{tt(!1)}),pt)}));try{return await Promise.race([tt.then((()=>!0)),Lt])}finally{clearTimeout(ht)}}(tt.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(tt,"flush timed out")}encode(tt,pt){const ht=this.segmenter.needsKeyFrame(pt.timestamp)||pt.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;ht&&(this.lastKeyframeUs=pt.timestamp);const Lt=this.scaleToEncoder(tt,pt);try{tt.encoder.encode(Lt,{keyFrame:ht})}catch(Rt){return void(Rt instanceof DOMException&&("InvalidStateError"===Rt.name||"EncodingError"===Rt.name)?this.failEncoder(tt,Rt.message):++this.refusedFrames>=30?this.failEncoder(tt,`refused 30 frames in a row: ${String(Rt)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",Rt))}finally{Lt!==pt&&Lt.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(tt,pt){let ht=pt;if(!this.scalerFailed)try{ht=this.scaler.scale(pt,tt.size)}catch(Lt){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",Lt)}return ht.displayWidth===tt.size.width&&ht.displayHeight===tt.size.height||(tt.sentMismatchedFrame=!0),ht}onEncoderOutput(tt,pt,ht){const Lt=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(tt,pt,{containerCodec:ht.candidate.containerCodec,codec:ht.candidate.config.codec,width:ht.size.width,height:ht.size.height,fps:ht.fps}),this.stats.workerBusyMs+=performance.now()-Lt}noteBackingSize(tt){null!==this.backingSize&&rt(this.backingSize,tt)||(this.backingSize=tt,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(tt,pt){this.captureFps=tt,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=pt+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(tt){return!rt(tt.size,this.targetSize())||tt.maxMacroblocks!==this.levelLimits().maxMacroblocks||tt.fps!==this.encodeFps()}targetSize(){var tt;return function(tt,pt,ht){const Lt=pt.width*pt.height<tt.width*tt.height?pt:tt;let Rt=ft(Math.max(Lt.width,64)),At=ft(Math.max(Lt.height,64));if(Kt({width:Rt,height:At})>ht){const tt=Rt,pt=At;for(Rt=ft(Rt*Math.sqrt(16*ht*16/(Rt*At))),At=ft(Rt*pt/tt);Kt({width:Rt,height:At})>ht;)Rt-=2,At=ft(Rt*pt/tt)}return{width:Rt,height:At}}(this.cssSize,null!==(tt=this.backingSize)&&void 0!==tt?tt:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||rt(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const tt=performance.now(),pt=this.encodeFps(),ht=this.targetSize(),{maxMacroblocks:Lt}=this.levelLimits(),Rt=Lt/this.config.maxMacroblocks,At=function(tt){const pt={width:tt.width,height:tt.height,bitrate:tt.bitrate,framerate:tt.maxFps},ht=[],Lt=[tt.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],Rt=tt.preferQualityLatency?Yt:Qt;for(const At of Lt)for(const tt of ot)for(const Lt of It)for(const bt of Rt)ht.push({config:{...pt,codec:tt,hardwareAcceleration:At,bitrateMode:Lt,latencyMode:bt,avc:{format:"avc"}},containerCodec:"avc"});return ht.push({config:{...pt,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),ht}({...ht,bitrate:Math.round(it(this.config,ht,Rt)*pt/this.config.maxFps),maxFps:pt,...this.encoderPreference});let bt=null,Ut=0;for(let mt=this.firstViableCandidate;mt<At.length&&null===bt;mt++){const tt=await VideoEncoder.isConfigSupported(At[mt].config).catch((tt=>(console.warn("VideoEncoder.isConfigSupported threw.",At[mt].config,tt),null)));null!==tt&&void 0!==tt&&tt.supported&&(bt=At[mt],Ut=mt,this.firstViableCandidate=mt)}if(null===bt)return void this.markUnavailable(`No supported encoder config at ${ht.width}x${ht.height}`);const Gt=new VideoEncoder({output:(tt,pt)=>{this.onEncoderOutput(tt,pt,et)},error:tt=>{this.failEncoder(et,tt.message)}}),et={encoder:Gt,candidates:At,candidateIndex:Ut,candidate:bt,size:ht,fps:pt,maxMacroblocks:Lt,sentMismatchedFrame:!1};this.active=et,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=lA(this.rebuildDueMs,tt)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{Gt.configure(bt.config)}catch(kt){return void this.failEncoder(et,kt instanceof Error?kt.message:String(kt))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return Tt(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(tt,pt){console.error("Session replay encoder failed.",tt.candidate.config,pt),this.active===tt&&(this.active=null,"closed"!==tt.encoder.state&&tt.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(tt,pt,ht){var Lt;let Rt=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const At=null===(Lt=tt[pt])||void 0===Lt?void 0:Lt.config.hardwareAcceleration;if(!("prefer-hardware"===At&&ht||"no-preference"!==At&&Rt))return pt+1;for(let bt=pt+1;bt<tt.length;bt++)if(tt[bt].config.hardwareAcceleration!==At)return bt;return tt.length}(tt.candidates,tt.candidateIndex,tt.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${pt}`))}stopVideo(tt){if(this.unavailable)return;const pt=this.active;this.active=null,null!==pt&&"closed"!==pt.encoder.state&&pt.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(tt)}markUnavailable(tt){console.warn(`Session replay video stopped: ${tt}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:tt})}))}maybePostStats(tt){var pt,ht,Lt,Rt;const At=tt-this.statsWindowStartMs;if(At<5e3)return;const bt=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:At,qualityLevel:this.quality.getLevelIndex(),codec:null!==(pt=null===bt||void 0===bt?void 0:bt.candidate.config.codec)&&void 0!==pt?pt:null,hardwareAcceleration:null!==(ht=null===bt||void 0===bt?void 0:bt.candidate.config.hardwareAcceleration)&&void 0!==ht?ht:null,encodeWidth:null!==(Lt=null===bt||void 0===bt?void 0:bt.size.width)&&void 0!==Lt?Lt:0,encodeHeight:null!==(Rt=null===bt||void 0===bt?void 0:bt.size.height)&&void 0!==Rt?Rt:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=tt}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let sA=null,dA=0;function WA(tt){let pt=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(tt,{transfer:pt})}self.onmessage=tt=>{const pt=tt.data;switch(pt.type){case"init":sA=new XA(pt.videoConfig,pt.partPlan,pt.cssSize,WA,pt.encoderPreference,pt.journalRecordingId&&et.supported?{recordingId:pt.journalRecordingId,journal:new et}:null);break;case"frame":if(null===sA){console.warn("Session replay video worker got a frame before its pipeline started"),pt.image.close();break}!function(tt,pt,ht,Lt,Rt){if(pt instanceof VideoFrame)return void tt.handleFrame(pt,Lt,Rt);let At;try{At=new VideoFrame(pt,{timestamp:ht})}catch(bt){return 0===dA++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",bt),void(30===dA&&tt.stopVideo(`Bitmap frames keep failing: ${bt instanceof Error?bt.message:String(bt)}`))}finally{pt.close()}dA=0,tt.handleFrame(At,Lt,Rt)}(sA,pt.image,pt.timestampUs,pt.OR,pt.captureFps);break;case"resize":sA.resize(pt.cssSize);break;case"health":sA.updateHealth(pt.gameFps,pt.pingMs);break;case"hidden":sA.setHidden(pt.hidden);break;case"flush":sA.flushSegment();break;case"cut":sA.cutAtNextFrame();break;case"gameJoined":sA.gameJoined()}}})();', "Worker", void 0, ht.p + "sessionReplayVideo.worker.e11c7246.worker.js")
    }

    function mp(tt) {
      return Math.max(2, 2 * Math.floor(tt / 2))
    }

    function Tp(tt) {
      return Math.ceil(tt.width / 16) * Math.ceil(tt.height / 16)
    }
    class Op {
      constructor(tt) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / tt
      }
      setMaxFps(tt) {
        const pt = 1e3 / tt;
        this.nextDueMs += pt - this.intervalMs, this.intervalMs = pt
      }
      shouldKeep(tt) {
        return !(tt < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = tt - this.nextDueMs > this.intervalMs ? tt + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class rp {
      constructor(tt, pt, ht) {
        this.budgetMsPerSecond = tt, this.minFps = pt, this.smoothedCostMs = ht
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(tt) {
        const pt = this.paused ? .5 : .05;
        this.smoothedCostMs += (tt - this.smoothedCostMs) * pt
      }
      maxFps(tt) {
        return this.paused ? .1 : Math.min(tt, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class fp {
      static isSupported() {
        const tt = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== tt && "requestFrame" in tt.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(tt, pt, ht) {
        this.onFrame = pt, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = tt.captureStream(0);
        const Lt = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in Lt ? Lt : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(ht), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const tt of this.stream.getTracks()) tt.stop();
        this.video.srcObject = null
      }
    }
    class Kp {
      constructor(tt, pt, ht, Lt, Rt) {
        this.worker = tt, this.grab = Lt, this.events = Rt, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = ht.msPerSecond, this.frameCostFloorMs = ht.frameCostFloorMs, this.budget = new rp(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = pt, this.captureFps = this.budgetedFps(), this.frameLimiter = new Op(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(tt) {
        if (this.stop(), this.render = tt, "stream" === this.grab.path) {
          const pt = new fp(tt.canvas, (tt => {
            this.onStreamFrame(tt)
          }), (tt => {
            this.stream === pt && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${tt instanceof Error?tt.message:String(tt)}`))
          }));
          this.stream = pt
        }
      }
      stop() {
        var tt;
        this.render = null, this.pendingGrab = null, null === (tt = this.stream) || void 0 === tt || tt.close(), this.stream = null
      }
      setMaxFps(tt) {
        this.wantedFps = tt, this.applyFps()
      }
      onAfterRender() {
        const tt = performance.timeOrigin + performance.now(),
          pt = this.render;
        if (null === pt) return;
        const ht = performance.now();
        if (null !== this.pendingGrab) {
          if (ht - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(tt)) return;
        const Lt = {
          startMs: ht,
          timestampUs: Math.round(1e3 * tt),
          OR: {
            width: pt.canvas.width,
            height: pt.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, Lt) : "bitmap" === this.grab.path ? this.grabBitmap(pt.canvas, Lt) : this.grabVideoFrame(pt.canvas, Lt)
      }
      requestStreamFrame(tt, pt) {
        this.pendingGrab = pt;
        try {
          tt.request()
        } catch (ht) {
          return this.pendingGrab = null, void this.grabFailed(ht)
        }
        pt.syncMs = performance.now() - pt.startMs
      }
      grabVideoFrame(tt, pt) {
        let ht;
        try {
          ht = new VideoFrame(tt, {
            timestamp: pt.timestampUs
          })
        } catch (Lt) {
          return void this.grabFailed(Lt)
        }
        this.deliver(ht, pt), this.recordCost(Math.max(2 * (performance.now() - pt.startMs), this.frameCostFloorMs))
      }
      grabBitmap(tt, pt) {
        const ht = this.grab.cssSize(),
          Lt = function(tt, pt, ht) {
            const Lt = pt.width * pt.height < tt.width * tt.height ? pt : tt;
            let Rt = mp(Math.max(Lt.width, 64)),
              At = mp(Math.max(Lt.height, 64));
            if (Tp({
                width: Rt,
                height: At
              }) > ht) {
              const tt = Rt,
                pt = At;
              for (Rt = mp(Rt * Math.sqrt(16 * ht * 16 / (Rt * At))), At = mp(Rt * pt / tt); Tp({
                  width: Rt,
                  height: At
                }) > ht;) Rt -= 2, At = mp(Rt * pt / tt)
            }
            return {
              width: Rt,
              height: At
            }
          }(0 === ht.width ? pt.OR : ht, pt.OR, this.grab.maxMacroblocks);
        this.pendingGrab = pt, createImageBitmap(tt, {
          resizeWidth: Lt.width,
          resizeHeight: Lt.height,
          resizeQuality: "low"
        }).then((tt => {
          this.pendingGrab === pt ? (this.pendingGrab = null, this.deliverMeasured(tt, pt)) : tt.close()
        }), (tt => {
          this.pendingGrab === pt && (this.pendingGrab = null, this.grabFailed(tt))
        })), pt.syncMs = performance.now() - pt.startMs
      }
      onStreamFrame(tt) {
        const pt = this.pendingGrab;
        if (null === pt) return;
        this.pendingGrab = null;
        const ht = performance.now();
        let Lt;
        try {
          Lt = new VideoFrame(tt, {
            timestamp: pt.timestampUs
          })
        } catch (Rt) {
          return void this.grabFailed(Rt)
        }
        pt.syncMs += performance.now() - ht, this.deliverMeasured(Lt, pt)
      }
      deliverMeasured(tt, pt) {
        const ht = performance.now();
        this.deliver(tt, pt), this.recordCost(Math.max(pt.syncMs + performance.now() - ht, this.frameCostFloorMs))
      }
      deliver(tt, pt) {
        const ht = {
          type: "frame",
          image: tt,
          timestampUs: pt.timestampUs,
          OR: pt.OR,
          captureFps: pt.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(ht, [tt])
        } catch (Lt) {
          return tt.close(), void this.grabFailed(Lt)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(tt) {
        this.budget.record(tt), this.applyFps()
      }
      grabFailed(tt) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", tt);
        !(tt instanceof DOMException && "InvalidStateError" === tt.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${tt instanceof Error?tt.message:String(tt)}`))
      }
      applyFps() {
        const tt = this.budgetedFps();
        if (tt === this.captureFps) return;
        this.captureFps = tt, this.frameLimiter.setMaxFps(tt);
        const pt = this.budgetMsPerSecond > 0 && this.budget.paused;
        pt !== this.paused && (this.paused = pt, this.events.pausedChanged(pt, this.budget.averageCostMs), pt && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var ip = ht(1526);
    class qp {
      constructor(tt) {
        this.events = tt, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var tt;
        const pt = (0, ip.O)().gameRender();
        if (null === pt || pt.canvas === this.canvas) return pt;
        const ht = null !== this.canvas;
        return this.canvas = pt.canvas, this.observe(pt.canvas, null !== (tt = pt.contextEvents) && void 0 !== tt ? tt : pt.canvas), ht ? this.events.onCanvasSwapped(pt) : this.events.onFirstCanvas(pt), pt
      }
      stop() {
        var tt, pt;
        null === (tt = this.resizeObserver) || void 0 === tt || tt.disconnect(), null === (pt = this.listeners) || void 0 === pt || pt.abort()
      }
      observe(tt, pt) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: ht
        } = this.listeners;
        pt.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: ht
        }), pt.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: ht
        });
        const Lt = tt.getBoundingClientRect();
        this.size = {
          width: Math.round(Lt.width),
          height: Math.round(Lt.height)
        }, this.resizeObserver = new ResizeObserver((tt => {
          const pt = tt[tt.length - 1].contentRect,
            ht = {
              width: Math.round(pt.width),
              height: Math.round(pt.height)
            };
          0 !== ht.width && 0 !== ht.height && (this.size = ht, this.events.onResized(ht))
        })), this.resizeObserver.observe(tt)
      }
    }
    const op = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      Ip = 12e4;
    class Qp extends Error {
      constructor(tt, pt) {
        super(pt), this.reason = tt
      }
    }
    class Yp {
      constructor(tt, pt, ht, Lt, Rt) {
        this.access = tt, this.uploadToken = pt, this.transport = ht, this.callbacks = Lt, this.options = Rt, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(tt) {
        return this.segments.has(tt)
      }
      open(tt, pt) {
        this.segments.set(tt, {
          journalId: tt,
          sequence: pt,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(tt, pt) {
        const ht = this.segments.get(tt);
        if (void 0 !== ht) {
          ht.parts.push(pt), ht.bytes += pt.bytes.byteLength, !ht.cut && null === ht.totalParts && ht.bytes > this.options.maxHeldBytes / 2 && (ht.cut = !0, this.callbacks.cut());
          for (const tt of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(tt, "byteCap"), this.downUntilMs = this.options.nowMs() + Ip
          }
          this.pump()
        }
      }
      close(tt, pt) {
        const ht = this.segments.get(tt);
        void 0 !== ht && (ht.totalParts = pt, this.pump())
      }
      forget(tt) {
        this.segments.delete(tt)
      }
      releaseAll() {
        for (const tt of this.segments.values()) tt.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: tt.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let tt = 0;
        for (const pt of this.segments.values()) tt += pt.bytes;
        return tt
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let pt = this.nextWork(); null !== pt; pt = this.nextWork()) try {
            await this.advance(pt)
          } catch (tt) {
            const ht = tt instanceof Qp ? tt.reason : "unreachable",
              Lt = "unreachable" === ht || "refused" === ht;
            console.warn(`Session replay part joiner failed on video segment ${pt.sequence}; uploading ${Lt?"every held segment":"it"} straight to storage.`, tt), "unreachable" === ht && (this.downUntilMs = this.options.nowMs() + Ip);
            for (const Rt of Lt ? [...this.segments.values()] : [pt]) this.handBack(Rt, ht)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const tt of this.segments.values())
          if (tt.sentParts < tt.parts.length || tt.totalParts === tt.parts.length) return tt;
        return null
      }
      async advance(tt) {
        if (tt.sentParts < tt.parts.length) return this.expectHeld(await this.sendPart(tt, tt.parts[tt.sentParts])), void tt.sentParts++;
        for (let pt = 0; this.owns(tt.journalId); pt++) {
          const ht = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: tt.sequence,
            parts: tt.parts.length
          })));
          if (!this.owns(tt.journalId)) return;
          if ("stored" === ht.outcome && ht.stored.parts === tt.parts.length) return this.segments.delete(tt.journalId), void this.callbacks.stored(tt.journalId, tt.sequence, ht.stored);
          if ("missing" !== ht.outcome || pt >= 2) throw this.failure(ht);
          for (const pt of ht.parts) {
            if (!this.owns(tt.journalId)) return;
            const ht = tt.parts[pt];
            if (void 0 === ht) throw new Qp("missing", `the joiner asked for part ${pt} of ${tt.parts.length}`);
            this.expectHeld(await this.sendPart(tt, ht))
          }
        }
      }
      sendPart(tt, pt) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: tt.sequence,
          index: pt.index,
          meta: {
            ...pt.meta,
            startMs: Math.round(pt.meta.startMs),
            endMs: Math.round(pt.meta.endMs)
          },
          completeUntilUs: pt.completeUntilUs
        }, pt.bytes)))
      }
      expectHeld(tt) {
        if ("buffered" !== tt.outcome) throw this.failure(tt)
      }
      failure(tt) {
        if ("refused" === tt.outcome) return this.refused = !0, new Qp("refused", `refused: ${tt.reason}`);
        const pt = "stored" === tt.outcome ? "shortStored" : "missing" === tt.outcome ? "missing" : "closed";
        return new Qp(pt, `answered ${tt.outcome}`)
      }
      async request(tt) {
        for (let ht = 1;; ht++) {
          try {
            return await tt()
          } catch (pt) {
            if (ht >= 3) throw pt
          }
          await this.options.wait(1e3 * 2 ** (ht - 1))
        }
      }
      handBack(tt, pt) {
        this.segments.delete(tt.journalId) && (this.stats.handBacks[pt]++, this.callbacks.handBack(tt.journalId, tt.sequence, tt.parts, tt.totalParts))
      }
    }
    const Bp = dt.d;
    class Dp {
      constructor(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = tt, this.uploadToken = pt, this.nextTelemetrySequence = ht, this.queuedDomAfter = Lt, this.nowMs = Rt, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(tt, pt, ht, Lt, Rt) {
        const At = this.segment(tt, pt, ht, Lt);
        if (void 0 === Rt) return void this.request(At, 0);
        const bt = Rt.then((() => {
          this.stopped || this.segments.get(Cp(tt, pt)) !== At || At.requested || this.request(At, 0), this.videoDue === bt && (this.videoDue = null)
        }));
        this.videoDue = bt
      }
      async takeDom(tt) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, tt);
        const pt = this.dom;
        if ((null === pt || void 0 === pt ? void 0 : pt.sequence) !== tt) return;
        this.dom = null;
        const ht = await pt.upload;
        return void 0 !== ht && Mp(ht, this.nowMs()) ? ht.upload : void 0
      }
      async get(tt, pt, ht, Lt, Rt) {
        const At = this.segment(tt, pt, ht, Rt),
          bt = At.requests.find((tt => Lt >= tt.first && Lt < tt.end));
        if (void 0 === this.valid(At, Lt) && void 0 !== bt) {
          const tt = await bt.answer.catch((() => null));
          if (null !== tt && "rejected" in tt) return tt
        }
        let Ut = this.valid(At, Lt);
        if (void 0 === Ut) {
          const tt = await this.request(At, Lt).answer;
          if ("rejected" in tt) return tt;
          Ut = tt[0]
        }
        return Ut
      }
      takeTelemetry(tt) {
        const pt = this.telemetry;
        if ((null === pt || void 0 === pt ? void 0 : pt.sequence) === tt) return this.telemetry = null, Mp(pt.held, this.nowMs()) ? pt.held.target : void 0
      }
      peek(tt, pt, ht) {
        const Lt = this.segments.get(Cp(tt, pt));
        return void 0 === Lt ? void 0 : this.valid(Lt, ht)
      }
      expire(tt, pt, ht) {
        const Lt = this.segments.get(Cp(tt, pt)),
          Rt = null === Lt || void 0 === Lt ? void 0 : Lt.held.get(ht);
        if (void 0 !== Lt && void 0 !== Rt)
          for (const [At, bt] of Lt.held) bt.expiresAtMs <= Rt.expiresAtMs && Lt.held.delete(At)
      }
      stop() {
        this.stopped = !0
      }
      forget(tt, pt) {
        this.segments.delete(Cp(tt, pt))
      }
      segment(tt, pt, ht, Lt) {
        const Rt = Cp(tt, pt);
        let At = this.segments.get(Rt);
        return void 0 === At && (At = {
          kind: tt,
          sequence: pt,
          contentType: ht,
          slots: Lt,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(Rt, At)), At
      }
      valid(tt, pt) {
        const ht = tt.held.get(pt);
        return void 0 !== ht && Mp(ht, this.nowMs()) ? ht.target : void 0
      }
      telemetryToAskFor() {
        const tt = this.nextTelemetrySequence(),
          pt = this.telemetry;
        return this.telemetryAsked === tt || null !== pt && pt.sequence === tt && Mp(pt.held, this.nowMs()) ? null : tt
      }
      domToAskFor() {
        var tt;
        const pt = this.queuedDomAfter(this.domTaken);
        return null === pt || pt.sequence === (null === (tt = this.dom) || void 0 === tt ? void 0 : tt.sequence) ? null : pt
      }
      request(tt, pt) {
        const ht = pt < tt.slots.count ? tt.slots.count : pt + 1,
          Lt = this.nowMs();
        tt.requested = !0;
        const Rt = "video" === tt.kind ? this.telemetryToAskFor() : null;
        null !== Rt && (this.telemetryAsked = Rt);
        const At = "video" === tt.kind ? this.domToAskFor() : null,
          bt = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: tt.kind,
            sequence: tt.sequence,
            contentType: tt.contentType,
            parts: {
              first: pt,
              count: ht - pt,
              maxBytes: tt.slots.maxBytes
            },
            ...null === Rt ? {} : {
              nextTelemetry: {
                sequence: Rt,
                maxBytes: Bp
              }
            },
            ...null === At ? {} : {
              dom: At
            }
          });
        if (null !== At) {
          const tt = bt.then((tt => {
            if ("rejected" in tt || void 0 === tt.domUpload) return;
            const {
              expiresInSecs: pt,
              ...ht
            } = tt.domUpload;
            return {
              upload: ht,
              expiresAtMs: Lt + 1e3 * pt
            }
          }), (() => {
            var tt;
            (null === (tt = this.dom) || void 0 === tt ? void 0 : tt.sequence) === At.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: At.sequence,
            upload: tt
          }
        }
        const Ut = bt.then((ht => {
            var At, bt;
            if ("rejected" in ht) return ht;
            const Ut = Lt + 1e3 * ht.expiresInSecs;
            ht.targets.forEach(((ht, Lt) => {
              tt.held.set(pt + Lt, {
                target: ht,
                expiresAtMs: Ut
              })
            }));
            return null !== Rt && Rt >= this.nextTelemetrySequence() && (null !== (At = null === (bt = this.telemetry) || void 0 === bt ? void 0 : bt.sequence) && void 0 !== At ? At : -1) <= Rt && void 0 !== ht.telemetryTarget && (this.telemetry = {
              sequence: Rt,
              held: {
                target: ht.telemetryTarget,
                expiresAtMs: Ut
              }
            }), ht.targets
          })),
          Gt = {
            first: pt,
            end: ht,
            answer: Ut
          };
        tt.requests.push(Gt);
        const et = () => {
          tt.requests.splice(tt.requests.indexOf(Gt), 1), null !== Rt && this.telemetryAsked === Rt && (this.telemetryAsked = null)
        };
        return Ut.then(et, et), Gt
      }
    }

    function Mp(tt, pt) {
      return tt.expiresAtMs - 6e4 > pt
    }

    function Cp(tt, pt) {
      return `${tt}:${pt}`
    }
    const jp = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function lp(tt) {
      return new Promise((pt => {
        const ht = () => {
            clearTimeout(Lt), window.removeEventListener("online", ht), pt()
          },
          Lt = setTimeout(ht, tt);
        window.addEventListener("online", ht)
      }))
    }
    const Xp = ["video", "dom"],
      sp = "video",
      dp = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      Wp = "an earlier part of its segment was dropped",
      Pp = new Set([403, 408, 409, 429]),
      gp = new Set(["RequestTimeout", "IncompleteBody"]);
    class Fp {
      constructor(tt, pt, ht, Lt) {
        this.transport = tt, this.uploadToken = pt, this.options = ht, this.callbacks = Lt, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new Dp(tt, pt, (() => {
          var tt;
          return null !== (tt = this.nextSequence.get("telemetry")) && void 0 !== tt ? tt : 0
        }), (tt => {
          const pt = this.queue.find((pt => "dom" === pt.kind && pt.sequence > tt));
          return void 0 === pt ? null : {
            sequence: pt.sequence,
            byteLength: pt.bytes.byteLength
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
        return this.queue.map((tt => {
          let {
            kind: pt,
            sequence: ht,
            meta: Lt
          } = tt;
          return {
            kind: pt,
            sequence: ht,
            meta: Lt
          }
        }))
      }
      openSegment(tt, pt, ht, Lt) {
        const Rt = this.takeSequence(tt);
        return this.prefetchTargets(tt, Rt, pt, ht, Lt), Rt
      }
      prefetchTargets(tt, pt, ht, Lt, Rt) {
        this.stopped || this.targets.prefetch(tt, pt, ht, Lt, Rt)
      }
      peekTarget(tt, pt, ht) {
        return this.targets.peek(tt, pt, ht)
      }
      closeSegment(tt, pt) {
        this.targets.forget(tt, pt), tt === sp && this.brokenSegments.delete(pt)
      }
      enqueue(tt) {
        var pt, ht, Lt;
        const Rt = null !== (pt = null !== (ht = null === (Lt = tt.part) || void 0 === Lt ? void 0 : Lt.sequence) && void 0 !== ht ? ht : tt.sequence) && void 0 !== pt ? pt : null;
        if (this.stopped) return this.callbacks.onDropped(tt, "uploader stopped", Rt), null;
        if (null !== Rt && tt.kind === sp && this.brokenSegments.has(Rt)) return this.callbacks.onDropped(tt, Wp, Rt), null;
        "still" === tt.kind && this.removeQueued(tt.kind);
        const At = {
            ...tt,
            sequence: null !== Rt && void 0 !== Rt ? Rt : this.takeSequence(tt.kind)
          },
          bt = this.queue.findIndex(((pt, ht) => (ht > 0 || !this.uploadInFlight) && dp[pt.kind] > dp[tt.kind]));
        return this.queue.splice(-1 === bt ? this.queue.length : bt, 0, At), this.queuedBytes += tt.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(At) ? At.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const tt of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= tt.bytes.byteLength, this.callbacks.onDropped(tt, "uploader stopped", tt.sequence)
      }
      takeSequence(tt) {
        var pt;
        const ht = null !== (pt = this.nextSequence.get(tt)) && void 0 !== pt ? pt : 0;
        return this.nextSequence.set(tt, ht + 1), ht
      }
      removeQueued(tt) {
        for (let pt = this.queue.length - 1; pt >= (this.uploadInFlight ? 1 : 0); pt--)
          if (this.queue[pt].kind === tt) {
            const [tt] = this.queue.splice(pt, 1);
            this.queuedBytes -= tt.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const tt of Xp)
          for (const pt of [!1, !0])
            for (let ht = this.uploadInFlight ? 1 : 0; ht < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const Lt = this.queue[ht];
              if (Lt.kind !== tt || !0 === Lt.dropLast && !pt) {
                ht++;
                continue
              }
              const [Rt] = this.queue.splice(ht, 1);
              this.queuedBytes -= Rt.bytes.byteLength, this.callbacks.onDropped(Rt, "backlog over cap", Rt.sequence), this.segmentBroken(Rt)
            }
      }
      segmentBroken(tt) {
        if (void 0 !== tt.part && tt.kind === sp) {
          this.brokenSegments.add(tt.sequence);
          for (let pt = this.queue.length - 1; pt >= (this.uploadInFlight ? 1 : 0); pt--) {
            const ht = this.queue[pt];
            ht.kind === sp && void 0 !== ht.part && ht.sequence === tt.sequence && (this.queue.splice(pt, 1), this.queuedBytes -= ht.bytes.byteLength, this.callbacks.onDropped(ht, Wp, ht.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const tt = this.queue[0];
            this.uploadInFlight = !0;
            const pt = await this.upload(tt);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= tt.bytes.byteLength, "uploaded" !== pt.type ? (this.callbacks.onDropped(tt, pt.reason, tt.sequence), this.segmentBroken(tt), "refused" !== pt.type || this.stopped || "telemetry" !== tt.kind || (console.warn(`Session replay uploads refused (${pt.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(pt.reason))) : this.callbacks.onUploaded(tt, tt.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(tt) {
        let pt = null,
          ht = 0;
        for (let Rt = 1;; Rt++) {
          try {
            if (null === pt) {
              const ht = await this.requestTarget(tt);
              if ("rejected" in ht) {
                if (!ht.retryable) return {
                  type: "refused",
                  reason: ht.reason
                };
                throw new Error(`rejected for now: ${ht.reason}`)
              }
              pt = ht
            }
            try {
              "put" === pt.type ? await this.transport.put(pt.url, tt.bytes, tt.contentType, pt.ifNoneMatch) : await this.transport.post(pt.target, tt.bytes, tt.contentType)
            } catch (Lt) {
              if (Lt instanceof tp.d && null !== Lt.status && Lt.status < 500 && !Pp.has(Lt.status) && (null === Lt.storageCode || !gp.has(Lt.storageCode))) return console.warn(`Session replay ${tt.kind} segment ${tt.sequence} refused by storage:`, Lt), {
                type: "dropped",
                reason: Lt.message
              };
              throw Lt
            }
            return {
              type: "uploaded"
            }
          } catch (Lt) {
            const Rt = Lt instanceof Error ? Lt.message : String(Lt),
              At = void 0 === tt.part ? "" : ` part ${tt.part.index}`;
            if (console.warn(`Session replay ${tt.kind} segment ${tt.sequence}${At} upload failed:`, Lt), Lt instanceof tp.d && (403 === Lt.status && (pt = null, void 0 !== tt.part && this.targets.expire(tt.kind, tt.sequence, tt.part.index)), ++ht >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: Rt
            }
          }
          const At = Math.min(3e4, this.options.baseBackoffMs * 2 ** (Rt - 1));
          if (await this.options.wait(At * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(tt) {
        const {
          part: pt
        } = tt;
        if (void 0 !== pt) {
          const ht = await this.targets.get(tt.kind, tt.sequence, tt.contentType, pt.index, pt.slots);
          return "rejected" in ht ? ht : {
            type: "post",
            target: ht
          }
        }
        const ht = "dom" === tt.kind ? await this.targets.takeDom(tt.sequence) : void 0;
        if (void 0 !== ht) return {
          type: "put",
          url: ht.uploadUrl,
          ifNoneMatch: ht.ifNoneMatch
        };
        const Lt = "telemetry" === tt.kind && tt.bytes.byteLength <= Bp ? this.targets.takeTelemetry(tt.sequence) : void 0;
        if (void 0 !== Lt) return {
          type: "post",
          target: Lt
        };
        const Rt = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: tt.kind,
          sequence: tt.sequence,
          contentType: tt.contentType,
          byteLength: tt.bytes.byteLength
        });
        return "rejected" in Rt ? Rt : {
          type: "put",
          url: Rt.uploadUrl,
          ifNoneMatch: Rt.ifNoneMatch
        }
      }
    }
    class np {
      constructor(tt, pt, ht, Lt, Rt) {
        let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = tt, this.slots = pt, this.manifest = ht, this.journal = Lt, this.cut = Rt, this.joiner = At, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(tt, pt) {
        switch (tt.type) {
          case "videoSegmentOpened": {
            var ht, Lt;
            if (null !== (ht = this.joiner) && void 0 !== ht && ht.accepting) {
              var Rt;
              const pt = this.uploader.takeSequence("video");
              this.joiner.open(tt.journalId, pt), this.openJournalId = tt.journalId, null === (Rt = this.journal) || void 0 === Rt || Rt.videoQueued(tt.journalId, pt);
              break
            }
            const At = this.uploader.openSegment("video", "video/mp4", this.slots, pt);
            this.segments.set(tt.journalId, {
              sequence: At,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = tt.journalId, null === (Lt = this.journal) || void 0 === Lt || Lt.videoQueued(tt.journalId, At);
            break
          }
          case "videoPart": {
            var At;
            if (null !== (At = this.joiner) && void 0 !== At && At.owns(tt.journalId)) {
              const {
                index: pt,
                bytes: ht,
                meta: Lt,
                completeUntilUs: Rt,
                completeUntilIndex: At
              } = tt;
              this.joiner.addPart(tt.journalId, {
                index: pt,
                bytes: ht,
                meta: Lt,
                completeUntilUs: Rt,
                completeUntilIndex: At
              });
              break
            }
            const pt = this.segments.get(tt.journalId);
            void 0 !== pt && this.enqueuePart(tt.journalId, pt.sequence, tt);
            break
          }
          case "videoSegmentClosed": {
            var bt;
            if (null !== (bt = this.joiner) && void 0 !== bt && bt.owns(tt.journalId)) {
              var Ut;
              if (this.openJournalId === tt.journalId && (this.openJournalId = null), tt.parts > 0) this.joiner.close(tt.journalId, tt.parts);
              else this.joiner.forget(tt.journalId), null === (Ut = this.journal) || void 0 === Ut || Ut.videoSettled(tt.journalId);
              break
            }
            const pt = this.segments.get(tt.journalId);
            if (void 0 === pt) break;
            pt.totalParts = tt.parts, this.openJournalId === tt.journalId && (this.openJournalId = null), this.maybeDone(tt.journalId, pt);
            break
          }
        }
      }
      joinedStored(tt, pt, ht) {
        this.manifest.setVideoSegment(pt, ht.meta, null), this.storedWhole.set(pt, tt)
      }
      joinedHandedBack(tt, pt, ht, Lt) {
        const Rt = {
          sequence: pt,
          settledParts: 0,
          totalParts: Lt,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(tt, Rt), this.uploader.prefetchTargets("video", pt, "video/mp4", this.slots);
        for (const At of ht) this.enqueuePart(tt, pt, At)
      }
      enqueuePart(tt, pt, ht) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: ht.bytes,
          meta: {
            type: "video",
            meta: ht.meta,
            journalId: tt,
            index: ht.index,
            completeUntilUs: ht.completeUntilUs,
            completeUntilIndex: ht.completeUntilIndex
          },
          part: {
            sequence: pt,
            index: ht.index,
            slots: this.slots
          }
        })
      }
      landed(tt, pt) {
        if (null !== tt.completeUntilUs && tt.meta.endMs > tt.meta.startMs) {
          var ht, Lt;
          const Rt = this.segments.get(tt.journalId);
          void 0 !== Rt && (Rt.landedParts = tt.index + 1), this.manifest.setVideoSegment(pt, tt.meta, tt.index + 1), null === (ht = this.journal) || void 0 === ht || ht.videoPartLanded(tt.journalId, {
            partsLanded: tt.index + 1,
            completeUntilUs: tt.completeUntilUs,
            meta: tt.meta
          }, null !== (Lt = tt.completeUntilIndex) && void 0 !== Lt ? Lt : 0)
        }
        this.settled(tt)
      }
      dropped(tt) {
        this.settled(tt), tt.journalId === this.openJournalId && tt.journalId !== this.cutJournalId && (this.cutJournalId = tt.journalId, this.cut())
      }
      listed(tt, pt) {
        if (null !== pt)
          for (const [Lt, Rt] of this.segments) Rt.sequence === tt && (Rt.listedParts = Math.max(Rt.listedParts, pt), this.maybeDone(Lt, Rt));
        else {
          const pt = this.storedWhole.get(tt);
          var ht;
          void 0 !== pt && (this.storedWhole.delete(tt), null === (ht = this.journal) || void 0 === ht || ht.videoSettled(pt))
        }
      }
      settled(tt) {
        const pt = this.segments.get(tt.journalId);
        void 0 !== pt && (pt.settledParts++, this.maybeDone(tt.journalId, pt))
      }
      maybeDone(tt, pt) {
        if (null === pt.totalParts || pt.settledParts < pt.totalParts) return;
        const ht = pt.listedParts >= pt.landedParts;
        var Lt, Rt;
        pt.uploaded || (pt.uploaded = !0, this.uploader.closeSegment("video", pt.sequence), ht || null === (Lt = this.journal) || void 0 === Lt || Lt.videoUploaded(tt));
        ht && (this.segments.delete(tt), null === (Rt = this.journal) || void 0 === Rt || Rt.videoSettled(tt))
      }
    }
    var vp = ht(5453),
      Zp = ht(6690),
      yp = ht(6675);
    class Np {
      constructor(tt, pt) {
        this.deps = tt, this.videoStatus = pt, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new qp({
          onFirstCanvas: tt => {
            void 0 === tt.noVideo ? this.attachToCanvas(tt) : (0, Zp.t)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = tt.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: tt => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== tt.noVideo ? this.videoUnavailable(tt.noVideo) : null !== this.capture && (this.capture.start(tt), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: tt => {
            this.postToWorker({
              type: "resize",
              cssSize: tt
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
      attachToCanvas(tt) {
        if (null !== this.deps.videoConfig && "no_game" === this.videoStatus) try {
          this.startVideo(tt, this.deps.videoConfig), this.setVideoStatus("not_filmed", null)
        } catch (pt) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", pt), this.videoUnavailable(`video couldn't start: ${pt instanceof Error?pt.message:String(pt)}`)
        }
      }
      startVideo(tt, pt) {
        var ht, Lt, Rt;
        const At = new kp,
          bt = (0, Ct.s)(pt),
          Ut = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          Gt = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => et), Ut),
          et = new np(this.deps.uploader, bt, this.deps.manifest, this.deps.journal, Ut, Gt);
        At.onmessage = tt => {
          this.onWorkerMessage(tt.data, et)
        }, At.onerror = tt => {
          console.error("Session replay video worker error.", tt.message), this.worker === At && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${tt.message||"it didn't load"}`))
        }, this.worker = At, this.uploads = et, this.joiner = Gt, this.deps.debug.joiner = null !== (ht = null === Gt || void 0 === Gt ? void 0 : Gt.stats) && void 0 !== ht ? ht : null, this.videoStarted = !0, this.deps.stills.start();
        const kt = (0, yt.getOperatingSystem)(),
          mt = (0, Zt.c)();
        this.postToWorker({
          type: "init",
          videoConfig: pt,
          partPlan: {
            ...bt,
            partDurationMs: pt.partDurationMs,
            keyframeIntervalMs: pt.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: pt.softwareEncoderPlatforms.includes(kt),
            preferQualityLatency: "ios" === kt
          },
          journalRecordingId: null !== (Lt = null === (Rt = this.deps.journal) || void 0 === Rt ? void 0 : Rt.recordingId) && void 0 !== Lt ? Lt : null
        });
        const Tt = function(tt, pt, ht, Lt) {
          const Rt = Lt && tt.streamGrabEngines.includes(ht) ? "stream" : tt.videoFrameGrabPlatforms.includes(pt) ? "videoFrame" : "bitmap";
          return {
            path: Rt,
            frameCostFloorMs: Math.max(tt.captureFrameCostFloorMs, "stream" === Rt ? 2.5 : 0, "ios" === pt ? 3.5 : 0)
          }
        }(pt, kt, mt, fp.isSupported() && !tt.renderer.endsWith("webgpu"));
        this.capture = new Kp(At, pt.maxFps, {
          msPerSecond: pt.captureBudgetMsPerSecond,
          frameCostFloorMs: Tt.frameCostFloorMs
        }, {
          path: Tt.path,
          maxMacroblocks: pt.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: tt => {
            this.endVideo(), this.videoStopped("stopped_error", tt)
          },
          pausedChanged: yp.j
        }), this.capture.start(tt)
      }
      createJoiner(tt, pt, ht) {
        return new Yp(tt, this.deps.recording.uploadToken, new hp(tt.url), {
          stored: (tt, ht, Lt) => {
            pt().joinedStored(tt, ht, Lt), this.deps.pageExit.segmentLanded()
          },
          handBack: (tt, ht, Lt, Rt) => {
            pt().joinedHandedBack(tt, ht, Lt, Rt)
          },
          cut: ht
        }, {
          wait: lp,
          nowMs: Date.now,
          maxHeldBytes: op[this.deps.platformType]
        })
      }
      onWorkerMessage(tt, pt) {
        var ht, Lt, Rt, At;
        switch (tt.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), pt.onWorkerMessage(tt, "videoSegmentOpened" === tt.type ? null === (ht = this.deps.dom()) || void 0 === ht ? void 0 : ht.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(tt, document.hidden);
            break;
          case "stats":
            Rt = this.deps.debug, At = tt.stats, Rt.workerStats.push(At), Rt.workerStats.length > 120 && Rt.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(tt.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = tt.level, null === (Lt = this.capture) || void 0 === Lt || Lt.setMaxFps(tt.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, lt.b)(),
              level: tt.level,
              maxFps: tt.maxFps,
              reason: tt.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${tt.level} (${tt.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(tt.reason)
        }
      }
      videoUnavailable(tt) {
        var pt, ht;
        null === (pt = this.capture) || void 0 === pt || pt.stop(), this.capture = null, null === (ht = this.worker) || void 0 === ht || ht.terminate(), this.worker = null, this.videoStopped("stopped_error", tt)
      }
      videoStopped(tt, pt) {
        (0, Zp.t)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = pt, "stopped_error" === tt && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(tt, pt))
      }
      setVideoStatus(tt, pt) {
        this.videoStatus = tt, (0, Zp.t)(tt) || (0, vp.f)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, yp.l)(tt, pt)
      }
      maybeLogStats(tt) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const pt = Math.round(1e3 * tt.encodedFrames / tt.windowMs);
        console.warn(`Session replay stats: ${pt} fps encoded, ${tt.encodeWidth}x${tt.encodeHeight} ${tt.hardwareAcceleration}`)
      }
      onCellular() {
        (0, Zp.t)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var tt;
        null === (tt = this.capture) || void 0 === tt || tt.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const pt = this.worker;
        this.worker = null, setTimeout((() => {
          null === pt || void 0 === pt || pt.terminate()
        }), 15e3)
      }
      postToWorker(tt) {
        var pt;
        null === (pt = this.worker) || void 0 === pt || pt.postMessage(tt)
      }
    }
    const wp = 3 * dt.d / 4,
      xp = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var Hp = ht(44328);
    const Vp = {
        count: 1,
        maxBytes: Ct.n
      },
      cp = "image/jpeg";
    class zp {
      constructor(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dt.e;
        this.uploader = tt, this.manifest = pt, this.relay = ht, this.keepalive = Lt, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(tt, pt) {
        let {
          bytes: ht,
          small: Lt,
          atMs: Rt
        } = tt;
        const At = ht.byteLength <= Vp.maxBytes ? ht : Lt;
        null !== At && (this.latest = {
          bytes: At,
          small: Lt,
          atMs: Rt
        }, pt && this.upload())
      }
      upload() {
        var tt, pt;
        const ht = this.latest;
        if (this.stopped || null === ht || ht.atMs <= (null !== (tt = null === (pt = this.queued) || void 0 === pt ? void 0 : pt.atMs) && void 0 !== tt ? tt : -1 / 0)) return;
        const Lt = this.takeSequence();
        this.queued = {
          atMs: ht.atMs,
          sequence: Lt
        }, this.uploader.enqueue({
          kind: "still",
          contentType: cp,
          bytes: ht.bytes,
          meta: {
            type: "still",
            atMs: ht.atMs,
            sequence: Lt
          },
          part: {
            sequence: Lt,
            index: 0,
            slots: Vp
          }
        })
      }
      landed(tt) {
        this.manifest.setStill(tt.atMs, tt.sequence), this.uploader.closeSegment("still", tt.sequence)
      }
      dropped(tt) {
        this.uploader.closeSegment("still", tt.sequence)
      }
      beacon() {
        var tt, pt, ht, Lt;
        const Rt = this.latest;
        if (this.stopped || null === Rt || Rt.atMs <= (null !== (tt = null === (pt = this.manifest.contents.still) || void 0 === pt ? void 0 : pt.atMs) && void 0 !== tt ? tt : -1 / 0)) return;
        const At = (null === (ht = this.queued) || void 0 === ht ? void 0 : ht.atMs) === Rt.atMs ? this.queued : null;
        if (null !== At && this.keepalive.isInFlight(cp)) return void this.manifest.setStill(Rt.atMs, At.sequence);
        const bt = null !== (Lt = null === At || void 0 === At ? void 0 : At.sequence) && void 0 !== Lt ? Lt : this.nextSequence,
          Ut = this.uploader.peekTarget("still", bt, 0);
        if (void 0 !== Ut)
          for (const Gt of [Rt.bytes, Rt.small])
            if (null !== Gt && this.sendBeacon(Ut, Gt)) return null === At && this.takeSequence(), void this.manifest.setStill(Rt.atMs, bt)
      }
      sendBeacon(tt, pt) {
        var ht, Lt;
        const Rt = null !== (ht = null === (Lt = this.relay) || void 0 === Lt ? void 0 : Lt.beacon({
          method: "POST",
          url: tt.url,
          fields: tt.fields
        }, pt, cp, this.keepalive)) && void 0 !== ht ? ht : null;
        if (null !== Rt) return Rt;
        const {
          form: At,
          byteLength: bt
        } = (0, Hp.g)(tt, pt, cp);
        return this.keepalive.sendUploadBeacon(tt.url, At, bt)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const tt = this.nextSequence++;
        return this.prefetchNext(), tt
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, cp, Vp)
      }
    }
    var ap = ht(6682),
      Ep = ht(44333),
      Sp = ht(44336),
      Jp = ht(44351),
      th = ht(8891),
      ph = ht(8896);

    function hh(tt) {
      return 50 * Math.floor(tt / 50)
    }
    class Lh {
      constructor() {
        this.writer = new th.b((0, lt.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(tt, pt, ht) {
        null !== tt && (this.setActionBits(tt.getActionBits(), (0, lt.b)()), this.setPointerLocked(tt.isPointerLocked(), (0, lt.b)()), this.unsubscribers.push(tt.onKey(((tt, pt, Lt, Rt, At, bt) => {
          const Ut = (0, ph.e)(tt);
          At || !ht ? this.writer.writeKey(hh(bt), Ut, pt, Lt, Rt) : 0 !== Ut && null === (0, ph.h)(tt) && this.writer.writeKey(hh(bt), 0, pt, Lt, Rt)
        })), tt.onActions(((tt, pt) => {
          this.setActionBits(tt, pt)
        })), tt.onPointerLock(((tt, pt) => {
          this.setPointerLocked(tt, pt)
        })))), this.unsubscribers.push((0, ip.F)((() => {
          const tt = (0, ip.j)();
          this.writer.writeFrame((0, lt.b)() - tt, tt), this.framesSinceFpsSample++, pt()
        })))
      }
      writeState(tt, pt) {
        this.writer.writeState((0, lt.b)(), {
          backingWidth: tt.canvas.width,
          backingHeight: tt.canvas.height,
          cssWidth: tt.cssWidth,
          cssHeight: tt.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: tt.renderer,
          pingMs: tt.pingMs,
          hidden: pt,
          qualityLevel: tt.qualityLevel
        })
      }
      writeEvent(tt) {
        this.writer.writeEvent((0, lt.b)(), tt)
      }
      sampleFps() {
        const tt = performance.now(),
          pt = tt - this.lastFpsSampleMs,
          ht = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = tt, this.framesSinceFpsSample = 0, 0 === ht || pt <= 0 ? null : 1e3 * ht / pt
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const tt = this.writer.chunkStartMs,
          pt = (0, lt.b)(),
          ht = this.writer.takeChunk(pt);
        return 0 !== this.actionBits && this.writer.writeActions(pt, this.actionBits), this.pointerLocked && this.writer.writeEvent(pt, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: ht,
          startMs: tt,
          endMs: pt
        }
      }
      stop() {
        for (const tt of this.unsubscribers) tt();
        this.unsubscribers = []
      }
      setPointerLocked(tt, pt) {
        tt !== this.pointerLocked && (this.pointerLocked = tt, this.writer.writeEvent(pt, tt ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(tt, pt) {
        tt !== this.actionBits && (this.actionBits = tt, this.writer.writeActions(hh(pt), tt))
      }
    }
    var Rh = ht(44353);
    class Ah {
      constructor(tt, pt) {
        var ht;
        this.recording = tt, this.telemetry = new Lh, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const Lt = pt.dryRun ? null : null !== (ht = tt.partJoiner) && void 0 !== ht ? ht : null,
          Rt = null === Lt ? null : (0, Jt.e)(Lp(Lt)),
          bt = pt.dryRun ? new Hp.b : new Hp.f((0, st.d)().segmentUploadUrl, {
            relay: Rt
          }),
          Ut = pt.dryRun ? function(tt) {
            var pt, ht, Lt, Rt;
            const bt = At[tt],
              Ut = Vt("replayLowMemoryFps");
            return {
              ...bt,
              maxFps: null !== (pt = Vt("replayMaxFps")) && void 0 !== pt ? pt : bt.maxFps,
              maxMacroblocks: null !== (ht = Vt("replayMaxMacroblocks")) && void 0 !== ht ? ht : bt.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (Lt = Vt("replayCaptureBudgetMs")) && void 0 !== Lt ? Lt : bt.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (Rt = Vt("replayCaptureCostFloorMs")) && void 0 !== Rt ? Rt : bt.captureFrameCostFloorMs,
              softwareEncoderPlatforms: ct("replayEncoder", "software", "hardware", bt.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: ct("replayGrab", "videoFrame", "bitmap", bt.videoFrameGrabPlatforms),
              streamGrabEngines: zt(bt.streamGrabEngines),
              lowMemoryVideo: null === Ut ? bt.lowMemoryVideo : {
                ...bt.lowMemoryVideo,
                maxFps: Ut
              }
            }
          }(pt.platformType) : tt.videoConfig && (et = tt.videoConfig, kt = pt.platformType, {
            ...At[kt],
            ...et
          });
        var et, kt;
        const mt = (0, Zp.e)(Ut);
        this.videoConfig = Ut && (0, Zp.l)(Ut), (0, vp.f)((0, Zp.t)(mt) ? "video" : "dom_only", tt), this.manifest = new Ft(tt.recordingId, tt.uploadToken, !pt.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: tt.expiresAtMs - 6e4,
          onSend: tt => {
            var pt;
            null === (pt = this.journal) || void 0 === pt || pt.manifestSent(tt)
          },
          onListed: tt => {
            let {
              list: pt,
              value: ht
            } = tt;
            var Lt, Rt;
            if ("videoSegments" === pt) null === (Lt = this.video.uploads) || void 0 === Lt || Lt.listed(ht.sequence, null !== (Rt = ht.parts) && void 0 !== Rt ? Rt : null);
            else if ("telemetrySegments" === pt) {
              var At;
              null === (At = this.journal) || void 0 === At || At.telemetrySettled(ht.sequence)
            } else {
              var bt;
              null === (bt = this.journal) || void 0 === bt || bt.domSettled(ht.sequence)
            }
          }
        }), !pt.dryRun && Jp.b.supported && (this.journal = new bp(new Jp.b, tt, this.manifest.contents, (0, st.d)())), this.debug = function() {
          const tt = {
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
          return window.sessionReplayDebug = tt, tt
        }(), this.uploader = new Fp(bt, tt.uploadToken, {
          ...jp,
          maxBacklogBytes: xp[pt.platformType],
          wait: lp
        }, {
          onUploaded: (tt, pt) => {
            var ht;
            this.debug.uploadedBytesByKind[tt.kind] = (null !== (ht = this.debug.uploadedBytesByKind[tt.kind]) && void 0 !== ht ? ht : 0) + tt.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(tt.meta, pt, tt.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (tt, pt, ht) => {
            var Lt;
            if (console.warn(`Session replay dropped a ${tt.kind} segment: ${pt}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === tt.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Lt = this.video.uploads) || void 0 === Lt || Lt.dropped(tt.meta);
            else if ("still" === tt.meta.type) this.stills.dropped(tt.meta);
            else if ("telemetry" === tt.meta.type && null !== ht) {
              var Rt;
              null === (Rt = this.journal) || void 0 === Rt || Rt.telemetrySettled(ht)
            } else if ("dom" === tt.meta.type && null !== ht) {
              var At;
              null === (At = this.journal) || void 0 === At || At.domSettled(ht)
            }
          },
          onStopped: tt => {
            this.stop(`uploads refused: ${tt}`)
          }
        }), this.stills = new zp(this.uploader, this.manifest, Rt), this.pageExit = new Up({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var tt, pt;
            null === (tt = this.dom) || void 0 === tt || tt.cut(), null === (pt = this.dom) || void 0 === pt || pt.cutAfterNextBatch()
          },
          postToWorker: tt => {
            this.video.postToWorker(tt)
          },
          writeEvent: tt => {
            this.telemetry.writeEvent(tt)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var tt;
            null === (tt = this.video.joiner) || void 0 === tt || tt.releaseAll()
          }
        }), this.video = new Np({
          recording: tt,
          videoConfig: this.videoConfig,
          joinerAccess: Lt,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: pt.dryRun ? {
            logStats: !0 === wt.g.getItem("replayLogStats")
          } : Ht,
          platformType: pt.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, mt);
        const Tt = pt.dryRun ? function() {
          var tt;
          const pt = null !== (tt = (0, xt.g)() ? Nt.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== tt ? tt : wt.g.getItem("replayPostHogHost");
          return "string" === typeof pt && pt.length > 0 ? {
            apiHost: pt,
            projectApiKey: "dry-run"
          } : null
        }() : tt.posthog;
        if (this.ownFpsMonitor = null === Tt ? new Rh.d({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, Gt.m.subscribe("sessionReplayLowFps", (tt => {
            let {
              low: pt
            } = tt;
            this.isStopped || this.onLowFps(pt)
          })), Gt.m.subscribe("sessionReplayStayProgress", (tt => {
            !this.isStopped && this.manifest.updateCurrentStay(tt) && this.manifest.sendSoon()
          })), Gt.m.subscribe("sessionReplayGameQuit", (tt => {
            let {
              reasons: pt,
              gameName: ht
            } = tt;
            pt.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(ht) && this.pageExit.sendManifest()
          })), null !== pt.currentGame && (this.listStay(pt.currentGame), Gt.m.bm("sessionReplayStayOpened", pt.currentGame.gameNameWithVariation)), this.start(tt.expiresAtMs), this.dom = null, null !== Tt) {
          const ht = new Dt(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: tt => this.isStopped || this.pageExit.isHiding || document.hidden && !tt
          }, this.journal, new Mt.e, pt.dryRun ? null : new vt(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = ht, (0, yp.d)({
            recording: tt,
            posthog: Tt,
            videoStatus: this.video.videoStatus,
            dryRun: pt.dryRun,
            timelineJournal: this.journal,
            onDomBatch: tt => {
              ht.add(tt)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var tt, pt;
        return null !== (tt = null === (pt = this.videoConfig) || void 0 === pt ? void 0 : pt.manifestIntervalMs) && void 0 !== tt ? tt : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(tt) {
        const {
          lobbyName: pt,
          ...ht
        } = tt;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === pt ? ht : {
          ...ht,
          lobbyName: pt
        })
      }
      gameJoined(tt) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(tt), Gt.m.bm("sessionReplayStayOpened", tt.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(tt, pt) {
        this.isStopped || (this.manifest.addCreatorGrant(tt, pt), this.manifest.send())
      }
      onLowFps(tt) {
        this.lowFpsOpen = tt, tt && this.manifest.flagCurrentGame("lowFps")
      }
      start(tt) {
        const pt = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var tt;
          this.flushTelemetry(), null === (tt = this.dom) || void 0 === tt || tt.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, tt - Date.now() - 6e4))), this.pageExit.listen(pt), this.telemetry.attach((0, Sp.b)(), (() => {
          var tt;
          null === (tt = this.video.capture) || void 0 === tt || tt.onAfterRender()
        }), (0, bt.w)(this.recording));
        for (const ht of ["error", "unhandledrejection"]) window.addEventListener(ht, (tt => {
          (0, Ep.e)(tt) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: pt
        });
        (0, Zp.i)((() => {
          this.video.onCellular()
        }), pt), null !== this.journal && (0, ap.d)(pt)
      }
      stop(tt) {
        var pt, ht;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${tt}`), this.debug.stoppedReason = tt, this.lifetime.abort();
          for (const tt of this.timers) clearTimeout(tt);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, yp.o)(), this.telemetry.stop(), this.flushTelemetry(), null === (pt = this.dom) || void 0 === pt || pt.cut(), null === (ht = this.dom) || void 0 === ht || ht.close(), this.video.endVideo(), this.manifest.send(), (0, vp.f)("events_only", this.recording)
        }
      }
      onStateTick() {
        var tt, pt;
        const ht = this.video.canvasWatch.check();
        if (null === ht) return;
        const {
          cssSize: Lt
        } = this.video.canvasWatch, Rt = Ut.e.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (tt = ht.backing) && void 0 !== tt ? tt : ht.canvas,
          cssWidth: Lt.width,
          cssHeight: Lt.height,
          renderer: ht.renderer,
          pingMs: Rt,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= wp && this.flushTelemetry();
        const At = this.telemetry.sampleFps(),
          bt = document.hidden ? null : At;
        if (null === (pt = this.ownFpsMonitor) || void 0 === pt || pt.addSample(bt, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: bt,
            pingMs: Rt
          }), null !== this.video.capture) {
          const {
            averageMs: tt,
            fps: pt,
            grabPath: ht
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: tt,
            budgetFps: pt,
            grabPath: ht
          }
        }
      }
      onSegmentUploaded(tt, pt, ht) {
        var Lt;
        if ("video" === tt.type) null === (Lt = this.video.uploads) || void 0 === Lt || Lt.landed(tt, pt);
        else if ("still" === tt.type) this.stills.landed(tt);
        else if ("dom" === tt.type) {
          var Rt;
          null === (Rt = this.journal) || void 0 === Rt || Rt.domLanded(pt, tt.chunk), this.manifest.addDomSegment({
            sequence: pt,
            ...tt.chunk
          })
        } else {
          var At;
          null === (At = this.journal) || void 0 === At || At.telemetryLanded(pt, ht, tt.startMs, tt.endMs), this.manifest.addTelemetrySegment(pt, tt.startMs, tt.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: tt,
          startMs: pt,
          endMs: ht
        } = this.telemetry.takeChunk(), Lt = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: tt,
          meta: {
            type: "telemetry",
            startMs: pt,
            endMs: ht
          }
        });
        var Rt;
        null !== Lt && (null === (Rt = this.journal) || void 0 === Rt || Rt.telemetryQueued(Lt, tt, pt, ht));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  37423: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt,
      g: () => Rt,
      j: () => Ut,
      l: () => At,
      m: () => bt
    });
    const Lt = 4194304,
      Rt = 16777216,
      At = 25,
      bt = 4096,
      Ut = 8192
  },
  37417: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      f: () => Gt,
      g: () => Rt,
      k: () => Ut,
      o: () => bt,
      q: () => kt,
      s: () => et,
      w: () => mt
    });
    var Lt = ht(37423);
    const Rt = "/v1/part",
      At = "/v1/finish",
      bt = "/v1/release",
      Ut = "/v1/relay",
      Gt = Lt.e,
      et = 6e4,
      kt = 15e3;

    function mt(tt) {
      return Math.ceil(tt / 16384 * 1e3)
    }
  },
  8891: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ct,
      c: () => jt
    });
    var Lt = ht(8896);
    const Rt = 827609666,
      At = 2,
      bt = 1,
      Ut = 13,
      Gt = 1,
      et = 2,
      kt = 3,
      mt = 4,
      Tt = 5,
      Ot = 7,
      rt = 19,
      ft = 6,
      Kt = 7,
      it = 7,
      qt = 1,
      ot = 2,
      It = 4,
      Qt = 65535,
      Yt = 10,
      Bt = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      Dt = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function Mt(tt) {
      return Math.max(0, Math.min(Qt, Math.round(tt)))
    }
    class Ct {
      constructor(tt) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(tt)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - Ut
      }
      writeFrame(tt, pt) {
        this.reserve(Ot);
        const ht = this.view,
          Lt = this.length;
        ht.setUint8(Lt, Gt), ht.setUint32(Lt + 1, this.timeUnits(tt), !0), ht.setUint16(Lt + 5, Mt(100 * pt), !0), this.length += Ot
      }
      writeState(tt, pt) {
        this.reserve(rt);
        const ht = this.view,
          Lt = this.length;
        ht.setUint8(Lt, et), ht.setUint32(Lt + 1, this.timeUnits(tt), !0), ht.setUint16(Lt + 5, Mt(pt.backingWidth), !0), ht.setUint16(Lt + 7, Mt(pt.backingHeight), !0), ht.setUint16(Lt + 9, Mt(pt.cssWidth), !0), ht.setUint16(Lt + 11, Mt(pt.cssHeight), !0), ht.setUint16(Lt + 13, Mt(100 * pt.devicePixelRatio), !0), ht.setUint8(Lt + 15, Bt.indexOf(pt.renderer)), ht.setUint16(Lt + 16, null === pt.pingMs ? Qt : Mt(Math.min(pt.pingMs, Qt - 1)), !0), ht.setUint8(Lt + 18, (pt.hidden ? 1 : 0) | (7 & pt.qualityLevel) << 1), this.length += rt
      }
      writeEvent(tt, pt) {
        this.reserve(ft);
        const ht = this.length;
        this.view.setUint8(ht, kt), this.view.setUint32(ht + 1, this.timeUnits(tt), !0), this.view.setUint8(ht + 5, Dt.indexOf(pt)), this.length += ft
      }
      writeActions(tt, pt) {
        this.reserve(Kt);
        const ht = this.length;
        this.view.setUint8(ht, mt), this.view.setUint32(ht + 1, this.timeUnits(tt), !0), this.view.setUint16(ht + 5, pt, !0), this.length += Kt
      }
      writeKey(tt, pt, ht, Lt, Rt) {
        this.reserve(it);
        const At = this.length;
        this.view.setUint8(At, Tt), this.view.setUint32(At + 1, this.timeUnits(tt), !0), this.view.setUint8(At + 5, pt), this.view.setUint8(At + 6, (ht ? qt : 0) | (Lt ? ot : 0) | (Rt ? It : 0)), this.length += it
      }
      takeChunk(tt) {
        const pt = this.buffer.slice(0, this.length);
        return this.startChunk(tt), pt
      }
      startChunk(tt) {
        this.baseEpochMs = tt, this.view.setUint32(0, Rt, !0), this.view.setUint8(4, At), this.view.setFloat64(5, tt, !0), this.length = Ut
      }
      timeUnits(tt) {
        return Math.max(0, Math.round((tt - this.baseEpochMs) * Yt))
      }
      reserve(tt) {
        if (this.length + tt <= this.buffer.byteLength) return;
        const pt = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(pt).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = pt, this.view = new DataView(pt)
      }
    }

    function jt(tt) {
      const pt = new DataView(tt),
        ht = tt.byteLength < Ut ? 0 : pt.getUint8(4);
      if (ht < bt || ht > At || pt.getUint32(0, !0) !== Rt) throw new Error(`Not a version ${bt}-${At} replay telemetry chunk`);
      const Mt = pt.getFloat64(5, !0),
        Ct = {
          baseEpochMs: Mt,
          inputRecorded: ht >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        jt = tt => Mt + pt.getUint32(tt, !0) / Yt;
      let lt = Ut;
      for (; lt < tt.byteLength;) {
        const tt = pt.getUint8(lt);
        if (tt === Gt) Ct.frames.push({
          atMs: jt(lt + 1),
          cpuFrameMs: pt.getUint16(lt + 5, !0) / 100
        }), lt += Ot;
        else if (tt === et) {
          var Xt;
          const tt = pt.getUint16(lt + 16, !0),
            ht = pt.getUint8(lt + 18);
          Ct.states.push({
            atMs: jt(lt + 1),
            backingWidth: pt.getUint16(lt + 5, !0),
            backingHeight: pt.getUint16(lt + 7, !0),
            cssWidth: pt.getUint16(lt + 9, !0),
            cssHeight: pt.getUint16(lt + 11, !0),
            devicePixelRatio: pt.getUint16(lt + 13, !0) / 100,
            renderer: null !== (Xt = Bt[pt.getUint8(lt + 15)]) && void 0 !== Xt ? Xt : "unknown",
            pingMs: tt === Qt ? null : tt,
            hidden: 1 === (1 & ht),
            qualityLevel: ht >> 1 & 7
          }), lt += rt
        } else if (tt === kt) {
          var st;
          Ct.events.push({
            atMs: jt(lt + 1),
            event: null !== (st = Dt[pt.getUint8(lt + 5)]) && void 0 !== st ? st : "none"
          }), lt += ft
        } else if (tt === mt && Ct.inputRecorded) Ct.actions.push({
          atMs: jt(lt + 1),
          bits: pt.getUint16(lt + 5, !0)
        }), lt += Kt;
        else {
          if (tt !== Tt || !Ct.inputRecorded) throw new Error(`Unknown replay telemetry record type ${tt} at byte ${lt}`);
          {
            var dt;
            const tt = pt.getUint8(lt + 6);
            Ct.keys.push({
              atMs: jt(lt + 1),
              code: null !== (dt = Lt.c[pt.getUint8(lt + 5)]) && void 0 !== dt ? dt : Lt.c[0],
              down: 0 !== (tt & qt),
              bound: 0 !== (tt & ot),
              inPlay: 0 !== (tt & It)
            }), lt += it
          }
        }
      }
      return Ct
    }
  },
  39649: tt => {
    tt.exports = function(tt, pt, ht, Lt) {
      var Rt = self || window;
      try {
        try {
          var At;
          try {
            At = new Rt.Blob([tt])
          } catch (et) {
            (At = new(Rt.BlobBuilder || Rt.WebKitBlobBuilder || Rt.MozBlobBuilder || Rt.MSBlobBuilder)).append(tt), At = At.getBlob()
          }
          var bt = Rt.URL || Rt.webkitURL,
            Ut = bt.createObjectURL(At),
            Gt = new Rt[pt](Ut, ht);
          return bt.revokeObjectURL(Ut), Gt
        } catch (et) {
          return new Rt[pt]("data:application/javascript,".concat(encodeURIComponent(tt)), ht)
        }
      } catch (et) {
        if (!Lt) throw Error("Inline worker is not supported");
        return new Rt[pt](Lt, ht)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);