export const id = 64;
export const ids = [64];
export const modules = {
  41236: (tt, jt, bt) => {
    function dt() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function qt(tt) {
      return tt instanceof Uint8Array && (!dt() || !Buffer.isBuffer(tt))
    }

    function Kt(tt) {
      return tt instanceof ArrayBuffer
    }

    function Wt(tt) {
      return !!dt() && Buffer.isBuffer(tt)
    }
    var Dt = bt(41244).b,
      Qt = bt(41253).b,
      Ct = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    jt.c = function(tt) {
      if (!qt(tt) && !Kt(tt) && !Wt(tt)) throw new TypeError(Ct);
      var jt = !1,
        bt = !1;
      qt(tt) ? jt = !0 : Kt(tt) && (bt = !0, tt = new Uint8Array(tt));
      var dt, Dt, Jt, Vt = new Qt(tt),
        pt = Vt.maxCompressedLength();
      if (jt ? (dt = new Uint8Array(pt), Jt = Vt.compressToBuffer(dt)) : bt ? (dt = new ArrayBuffer(pt), Dt = new Uint8Array(dt), Jt = Vt.compressToBuffer(Dt)) : (dt = Buffer.alloc(pt), Jt = Vt.compressToBuffer(dt)), !dt.slice) {
        var It = new Uint8Array(Array.prototype.slice.call(dt, 0, Jt));
        if (jt) return It;
        if (bt) return It.buffer;
        throw new Error("Not implemented")
      }
      return dt.slice(0, Jt)
    }
  },
  41253: (tt, jt) => {
    var bt = new Array(15);

    function dt(tt, jt) {
      return 506832829 * tt >>> jt
    }

    function qt(tt, jt) {
      return tt[jt] + (tt[jt + 1] << 8) + (tt[jt + 2] << 16) + (tt[jt + 3] << 24)
    }

    function Kt(tt, jt, bt) {
      return tt[jt] === tt[bt] && tt[jt + 1] === tt[bt + 1] && tt[jt + 2] === tt[bt + 2] && tt[jt + 3] === tt[bt + 3]
    }

    function Wt(tt, jt, bt, dt, qt) {
      return bt <= 60 ? (dt[qt] = bt - 1 << 2, qt += 1) : bt < 256 ? (dt[qt] = 240, dt[qt + 1] = bt - 1, qt += 2) : (dt[qt] = 244, dt[qt + 1] = bt - 1 & 255, dt[qt + 2] = bt - 1 >>> 8, qt += 3),
        function(tt, jt, bt, dt, qt) {
          var Kt;
          for (Kt = 0; Kt < qt; Kt++) bt[dt + Kt] = tt[jt + Kt]
        }(tt, jt, dt, qt, bt), qt + bt
    }

    function Dt(tt, jt, bt, dt) {
      return dt < 12 && bt < 2048 ? (tt[jt] = 1 + (dt - 4 << 2) + (bt >>> 8 << 5), tt[jt + 1] = 255 & bt, jt + 2) : (tt[jt] = 2 + (dt - 1 << 2), tt[jt + 1] = 255 & bt, tt[jt + 2] = bt >>> 8, jt + 3)
    }

    function Qt(tt, jt, bt, dt) {
      for (; dt >= 68;) jt = Dt(tt, jt, bt, 64), dt -= 64;
      return dt > 64 && (jt = Dt(tt, jt, bt, 60), dt -= 60), Dt(tt, jt, bt, dt)
    }

    function Ct(tt, jt, Dt, Ct, Jt) {
      for (var Vt = 1; 1 << Vt <= Dt && Vt <= 14;) Vt += 1;
      var pt = 32 - (Vt -= 1);
      "undefined" === typeof bt[Vt] && (bt[Vt] = new Uint16Array(1 << Vt));
      var It, Tt = bt[Vt];
      for (It = 0; It < Tt.length; It++) Tt[It] = 0;
      var nt, ot, rt, it, Rt, zt, lt, Bt, Yt, Nt, vt = jt + Dt,
        Ot = jt,
        St = jt,
        Mt = !0;
      if (Dt >= 15)
        for (nt = vt - 15, rt = dt(qt(tt, jt += 1), pt); Mt;) {
          zt = 32, it = jt;
          do {
            if (ot = rt, lt = zt >>> 5, zt += 1, it = (jt = it) + lt, jt > nt) {
              Mt = !1;
              break
            }
            rt = dt(qt(tt, it), pt), Rt = Ot + Tt[ot], Tt[ot] = jt - Ot
          } while (!Kt(tt, jt, Rt));
          if (!Mt) break;
          Jt = Wt(tt, St, jt - St, Ct, Jt);
          do {
            for (Bt = jt, Yt = 4; jt + Yt < vt && tt[jt + Yt] === tt[Rt + Yt];) Yt += 1;
            if (jt += Yt, Jt = Qt(Ct, Jt, Bt - Rt, Yt), St = jt, jt >= nt) {
              Mt = !1;
              break
            }
            Tt[dt(qt(tt, jt - 1), pt)] = jt - 1 - Ot, Rt = Ot + Tt[Nt = dt(qt(tt, jt), pt)], Tt[Nt] = jt - Ot
          } while (Kt(tt, jt, Rt));
          if (!Mt) break;
          rt = dt(qt(tt, jt += 1), pt)
        }
      return St < vt && (Jt = Wt(tt, St, vt - St, Ct, Jt)), Jt
    }

    function Jt(tt) {
      this.array = tt
    }
    Jt.prototype.maxCompressedLength = function() {
      var tt = this.array.length;
      return 32 + tt + Math.floor(tt / 6)
    }, Jt.prototype.compressToBuffer = function(tt) {
      var jt, bt = this.array,
        dt = bt.length,
        qt = 0,
        Kt = 0;
      for (Kt = function(tt, jt, bt) {
          do {
            jt[bt] = 127 & tt, (tt >>>= 7) > 0 && (jt[bt] += 128), bt += 1
          } while (tt > 0);
          return bt
        }(dt, tt, Kt); qt < dt;) Kt = Ct(bt, qt, jt = Math.min(dt - qt, 65536), tt, Kt), qt += jt;
      return Kt
    }, jt.b = Jt
  },
  41244: (tt, jt) => {
    var bt = [0, 255, 65535, 16777215, 4294967295];

    function dt(tt, jt, bt, dt, qt) {
      var Kt;
      for (Kt = 0; Kt < qt; Kt++) bt[dt + Kt] = tt[jt + Kt]
    }

    function qt(tt, jt, bt, dt) {
      var qt;
      for (qt = 0; qt < dt; qt++) tt[jt + qt] = tt[jt - bt + qt]
    }

    function Kt(tt) {
      this.array = tt, this.pos = 0
    }
    Kt.prototype.readUncompressedLength = function() {
      for (var tt, jt, bt = 0, dt = 0; dt < 32 && this.pos < this.array.length;) {
        if (tt = this.array[this.pos], this.pos += 1, (jt = 127 & tt) << dt >>> dt !== jt) return -1;
        if (bt |= jt << dt, tt < 128) return bt;
        dt += 7
      }
      return -1
    }, Kt.prototype.uncompressToBuffer = function(tt) {
      for (var jt, Kt, Wt, Dt, Qt = this.array, Ct = Qt.length, Jt = this.pos, Vt = 0; Jt < Qt.length;)
        if (jt = Qt[Jt], Jt += 1, 0 === (3 & jt)) {
          if ((Kt = 1 + (jt >>> 2)) > 60) {
            if (Jt + 3 >= Ct) return !1;
            Wt = Kt - 60, Kt = 1 + ((Kt = Qt[Jt] + (Qt[Jt + 1] << 8) + (Qt[Jt + 2] << 16) + (Qt[Jt + 3] << 24)) & bt[Wt]), Jt += Wt
          }
          if (Jt + Kt > Ct) return !1;
          dt(Qt, Jt, tt, Vt, Kt), Jt += Kt, Vt += Kt
        } else {
          switch (3 & jt) {
            case 1:
              Kt = 4 + (jt >>> 2 & 7), Dt = Qt[Jt] + (jt >>> 5 << 8), Jt += 1;
              break;
            case 2:
              if (Jt + 1 >= Ct) return !1;
              Kt = 1 + (jt >>> 2), Dt = Qt[Jt] + (Qt[Jt + 1] << 8), Jt += 2;
              break;
            case 3:
              if (Jt + 3 >= Ct) return !1;
              Kt = 1 + (jt >>> 2), Dt = Qt[Jt] + (Qt[Jt + 1] << 8) + (Qt[Jt + 2] << 16) + (Qt[Jt + 3] << 24), Jt += 4
          }
          if (0 === Dt || Dt > Vt) return !1;
          qt(tt, Vt, Dt, Kt), Vt += Kt
        } return !0
    }, jt.b = Kt
  },
  41228: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      SessionReplayRecorder: () => qb
    });
    const dt = {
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
      qt = {
        ...dt,
        maxFps: 15,
        bitrate: 5e5,
        maxMacroblocks: 2040,
        captureBudgetMsPerSecond: 60,
        skipLowMemoryDevices: !0
      },
      Kt = {
        desktop: dt,
        mobile: qt,
        tablet: qt
      };
    var Wt = bt(3896),
      Dt = bt(19);
    const Qt = 4194304,
      Ct = 16777216;
    var Jt = bt(4644);
    const Vt = [2, 4, 9, 3],
      pt = Jt.c,
      It = [pt.MouseInteraction, pt.MouseMove, pt.TouchMove],
      Tt = [pt.MouseMove, pt.MouseInteraction, pt.Scroll, pt.ViewportResize, pt.Input, pt.TouchMove, pt.MediaInteraction, pt.Drag],
      nt = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function ot(tt) {
      if ("object" !== typeof tt || null === tt || Array.isArray(tt)) return !1;
      const jt = tt.timestamp;
      return "number" === typeof jt && jt > 0 && jt <= 864e13
    }

    function rt(tt) {
      var jt;
      return tt.type === Jt.b.IncrementalSnapshot ? null === (jt = tt.data) || void 0 === jt ? void 0 : jt.source : void 0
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
        const jt = rt(tt);
        this.timestamps.push(tt.timestamp), this.active.push(function(tt) {
          var jt;
          return Tt.includes(rt(tt)) || tt.type === Jt.b.Custom && (null === (jt = tt.data) || void 0 === jt ? void 0 : jt.tag) === Jt.g.active
        }(tt));
        const bt = function(tt) {
          var jt;
          const bt = tt.data;
          if (tt.type === Jt.b.Custom && "$json_ld" === (null === bt || void 0 === bt ? void 0 : bt.tag)) return;
          const dt = "string" === typeof(null === bt || void 0 === bt ? void 0 : bt.href) ? bt.href.trim() : void 0,
            qt = "string" === typeof(null === bt || void 0 === bt || null === (jt = bt.payload) || void 0 === jt ? void 0 : jt.href) ? bt.payload.href.trim() : void 0;
          return dt || qt || void 0
        }(tt);
        bt && this.addUrl(bt), jt === pt.MouseInteraction && Vt.includes(tt.data.type) && this.clickCount++, jt === pt.Input && this.keypressCount++, It.includes(jt) && this.mouseActivityCount++;
        const dt = tt.data;
        if (tt.type === Jt.b.Plugin && "rrweb/console@1" === (null === dt || void 0 === dt ? void 0 : dt.plugin)) {
          var qt;
          const tt = nt.get(null === (qt = dt.payload) || void 0 === qt ? void 0 : qt.level);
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
        const jt = tt.slice(0, 4096);
        this.firstUrl ??= jt, this.urls.size < 25 && !this.urls.has(jt) && this.urlsLength + jt.length <= 8192 && (this.urls.add(jt), this.urlsLength += jt.length)
      }
      activeMs() {
        var tt;
        const jt = this.timestamps.map(((tt, jt) => jt)).sort(((tt, jt) => this.timestamps[tt] - this.timestamps[jt]));
        let bt = 0,
          dt = null,
          qt = 0;
        for (const Wt of jt) {
          const tt = this.timestamps[Wt],
            jt = this.active[Wt],
            Dt = !dt || jt && !dt.isActive || dt.isActive && qt + 5e3 < tt;
          var Kt;
          if (qt = jt ? tt : qt, Dt) null !== (Kt = dt) && void 0 !== Kt && Kt.isActive && (bt += Math.max(1, dt.end - dt.start)), dt = {
            start: tt,
            end: tt,
            isActive: jt
          };
          else dt.end = tt
        }
        return null !== (tt = dt) && void 0 !== tt && tt.isActive && (bt += Math.max(1, dt.end - dt.start)), Math.floor(bt)
      }
    }
    const Rt = 5592405.333333333;
    class zt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = tt, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new it, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get TJ() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(tt) {
        const jt = tt.events.filter(ot),
          bt = jt.map((jt => JSON.stringify([tt.windowId, jt]) + "\n"));
        if (0 === bt.length) return [];
        const dt = [],
          qt = bt.reduce(((tt, jt) => tt + jt.length), 0);
        !this.TJ && this.chars + qt > this.chunkChars && dt.push(this.finish());
        let Kt = !1;
        return jt.forEach(((tt, jt) => {
          const qt = bt[jt];
          !this.TJ && this.chars + qt.length > this.chunkChars && (dt.push(this.finish()), Kt = !1), Kt || (this.counter.addMessage(), Kt = !0), this.counter.addEvent(tt), this.lines.push(qt), this.chars += qt.length, this.startMs = Math.min(this.startMs, tt.timestamp), this.endMs = Math.max(this.endMs, tt.timestamp), this.holdsSnapshot ||= tt.type === Jt.b.FullSnapshot || tt.type === Jt.b.Meta
        })), dt.filter((tt => null !== tt))
      }
      finish() {
        if (this.TJ) return null;
        const {
          startMs: tt,
          endMs: jt,
          counter: bt,
          holdsSnapshot: dt,
          chunkIndex: qt,
          tailedChars: Kt
        } = this, Wt = {
          text: this.lines.join(""),
          startMs: tt,
          endMs: jt,
          counter: bt,
          holdsSnapshot: dt,
          chunkIndex: qt,
          tailedChars: Kt
        };
        return this.reset(), Wt
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > Rt) return null;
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

    function lt(tt) {
      let {
        text: jt
      } = tt;
      return jt.length <= Rt
    }

    function Bt(tt) {
      const {
        text: jt,
        startMs: bt,
        endMs: dt,
        counter: qt,
        chunkIndex: Kt,
        tailedChars: Wt
      } = tt;
      return Wt !== jt.length && lt(tt) ? {
        chunkIndex: Kt,
        fromChar: Wt,
        text: jt.slice(Wt),
        startMs: bt,
        endMs: dt,
        summary: qt.finish(0)
      } : null
    }

    function Yt(tt, jt) {
      let {
        startMs: bt,
        endMs: dt,
        counter: qt,
        holdsSnapshot: Kt
      } = tt, {
        bytes: Wt,
        inflatedBytes: Dt
      } = jt;
      return Wt.byteLength > Qt || Dt > Ct ? (console.warn(`Session replay: dropped a ${Dt}-byte page recording chunk, over the size limits`), null) : {
        bytes: Wt,
        startMs: bt,
        endMs: dt,
        summary: qt.finish(Dt),
        holdsSnapshot: Kt
      }
    }
    var Nt = bt(41234);
    class vt {
      constructor(tt, jt, bt, dt) {
        this.uploader = tt, this.timing = jt, this.journal = bt, this.packer = dt, this.writer = new zt, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(tt) {
        this.pack(this.writer.add(tt)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const jt = this.journal;
        null === jt || null !== this.tailTimer || this.writer.TJ || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const tt = this.writer.takeTail();
          null !== tt && jt.domTail(tt)
        }), 3e3))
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
        if (!this.tickedSinceVideoCut || this.writer.TJ) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const tt = this.packing[this.packing.length - 1];
        return void 0 !== tt ? new Promise((jt => {
          const bt = tt.onQueued;
          tt.onQueued = () => {
            null === bt || void 0 === bt || bt(), jt()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(tt) {
        const jt = tt.filter((tt => {
            const jt = function(tt) {
              let {
                text: jt
              } = tt;
              return jt.length <= Ct || (console.warn(`Session replay: dropped a page recording chunk of ${jt.length} characters, over the size limits`), !1)
            }(tt);
            var bt;
            jt || (null === (bt = this.journal) || void 0 === bt || bt.domTailDropped(tt.chunkIndex));
            return jt
          })),
          bt = this.journalWorks() && jt.every((tt => lt(tt))) && this.packing.every((tt => tt.journalled));
        if (this.timing.packsNow(bt)) {
          for (const tt of jt) this.packing.push({
            text: tt,
            packed: null,
            journalled: this.tailHolds(tt)
          });
          for (const tt of [...this.packing]) this.packHere(tt);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const dt of jt) {
          const tt = null === this.journal ? null : Bt(dt);
          null !== tt && this.journal.domTail(tt);
          const jt = {
            text: dt,
            packed: null,
            journalled: this.tailHolds(dt)
          };
          this.packing.push(jt), this.packer.pack(dt.text).then((tt => {
            jt.packed = tt, this.queuePacked()
          }), (() => {
            this.packHere(jt), this.queuePacked()
          }))
        }
      }
      packHere(tt) {
        const jt = this.packing.indexOf(tt);
        if (!(jt < 0)) try {
          tt.packed ??= (0, Nt.d)(tt.text.text)
        } catch (qt) {
          var bt, dt;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", qt), this.packing.splice(jt, 1), null === (bt = this.journal) || void 0 === bt || bt.domTailDropped(tt.text.chunkIndex), null === (dt = tt.onQueued) || void 0 === dt || dt.call(tt)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(tt) {
        return this.journalWorks() && lt(tt)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: tt,
            packed: jt,
            onQueued: bt
          } = this.packing.shift();
          this.enqueue(tt.chunkIndex, Yt(tt, jt)), null === bt || void 0 === bt || bt()
        }
      }
      enqueue(tt, jt) {
        var bt;
        if (null === jt) return void(null === (bt = this.journal) || void 0 === bt || bt.domTailDropped(tt));
        const {
          startMs: dt,
          endMs: qt,
          summary: Kt,
          holdsSnapshot: Wt
        } = jt, Dt = jt.bytes.buffer, Qt = {
          startMs: dt,
          endMs: qt,
          byteLength: Dt.byteLength,
          summary: Kt
        }, Ct = this.uploader.enqueue({
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: Dt,
          meta: {
            type: "dom",
            chunk: Qt
          },
          dropLast: Wt
        });
        var Jt, Vt;
        null === Ct ? null === (Jt = this.journal) || void 0 === Jt || Jt.domTailDropped(tt) : null === (Vt = this.journal) || void 0 === Vt || Vt.domQueued(Ct, Dt, Qt, tt)
      }
    }
    var Ot = bt(41261);
    var St = bt(41264),
      Mt = bt(4108),
      Ht = bt(75),
      ct = bt(87),
      st = bt(27),
      mt = bt(5426);
    const et = {
      logStats: !1
    };

    function Ut(tt) {
      const jt = st.f.getItem(tt);
      return "number" === typeof jt && Number.isFinite(jt) ? jt : null
    }

    function Gt(tt, jt, bt, dt) {
      const qt = st.f.getItem(tt);
      return qt === jt ? [(0, Ht.getOperatingSystem)()] : qt === bt ? [] : dt
    }

    function xt(tt) {
      const jt = st.f.getItem("replayGrab");
      return "stream" === jt ? [(0, Mt.d)()] : "videoFrame" === jt || "bitmap" === jt ? [] : tt
    }
    const ht = "/v1/release",
      Zt = Qt;
    var Pt = bt(1226),
      ut = bt(41274),
      gt = bt(41277),
      Xt = bt(41284);

    function Et(tt) {
      return `replayJoiner/${tt}`
    }
    class Ft {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ut.e;
        this.baseUrl = tt, this.keepalive = jt
      }
      postPart(tt, jt) {
        const bt = (0, gt.g)(tt, jt),
          dt = 15e3 + (qt = bt.size, Math.ceil(qt / 16384 * 1e3));
        var qt;
        return this.post("/v1/part", bt, bt.size, dt, tt.sequence)
      }
      finish(tt) {
        const jt = JSON.stringify(tt);
        return this.post("/v1/finish", jt, (0, ut.g)(jt), 3e4, tt.sequence)
      }
      release(tt) {
        return !this.keepalive.isInFlight(Et(tt.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${ht}`, JSON.stringify(tt))
      }
      async post(tt, jt, bt, dt, qt) {
        const Kt = `${this.baseUrl}${tt}`,
          Wt = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: jt,
            signal: (0, Pt.x)(dt)
          },
          Dt = bt <= ut.d ? await this.keepalive.fetch(Kt, Wt, bt, Et(qt)) : await fetch(Kt, Wt);
        if (!Dt.ok) throw new Xt.e(`Part joiner ${tt} failed with ${Dt.status}`, Dt.status);
        return await Dt.json()
      }
    }

    function yt(tt) {
      return {
        releaseUrl: `${tt.url}${ht}`,
        token: tt.token,
        relay: {
          url: `${tt.url}/v1/relay`,
          maxBytes: Zt
        }
      }
    }
    var Lt = bt(7450),
      kt = bt(41291),
      ft = bt(41295),
      wt = bt(41297);

    function At() {
      return (0, St.d)().manifestUrl
    }
    const tj = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class jj {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = jt, this.sendEnabled = bt, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...tj,
          ...dt
        };
        const qt = Math.round((0, kt.d)());
        this.manifest = {
          recordingId: tt,
          startedAtMs: qt,
          endedAtMs: qt,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(tt, jt, bt) {
        const dt = {
            sequence: tt,
            ...jt,
            startMs: Math.round(jt.startMs),
            endMs: Math.round(jt.endMs),
            ...null === bt ? {} : {
              parts: bt
            }
          },
          qt = this.manifest.videoSegments.findIndex((jt => jt.sequence === tt)); - 1 === qt ? this.manifest.videoSegments.push(dt) : this.manifest.videoSegments[qt] = dt, this.sendSoon()
      }
      setStill(tt, jt) {
        var bt, dt;
        tt > (null !== (bt = null === (dt = this.manifest.still) || void 0 === dt ? void 0 : dt.atMs) && void 0 !== bt ? bt : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(tt),
          sequence: jt
        }, this.sendSoon())
      }
      addTelemetrySegment(tt, jt, bt) {
        this.manifest.telemetrySegments.push({
          sequence: tt,
          startMs: Math.round(jt),
          endMs: Math.round(bt)
        }), this.sendSoon()
      }
      addDomSegment(tt) {
        this.pendingDom.add(tt), this.sendSoon()
      }
      addCreatorGrant(tt, jt) {
        this.creatorGrants.set(tt, jt)
      }
      gameJoined(tt) {
        this.gameLeft(), this.manifest.games.push({
          ...tt,
          joinedAtMs: Math.round((0, kt.d)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(tt) {
        const jt = this.manifest.games.at(-1);
        return !(!jt || (null === tt ? null !== jt.leftAtMs : jt.gameNameWithVariation !== tt)) && (jt.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(tt) {
        const jt = this.manifest.games.at(-1);
        jt && null === jt.leftAtMs && (jt[tt] = !0)
      }
      updateCurrentStay(tt) {
        var jt, bt, dt;
        const qt = this.manifest.games.at(-1);
        if (!qt || null !== qt.leftAtMs) return !1;
        const Kt = (0, Lt.s)(qt.furthestStep, tt.furthestStep),
          Wt = Math.max(null !== (jt = qt.unboundKeyPresses) && void 0 !== jt ? jt : 0, null !== (bt = tt.unboundKeyPresses) && void 0 !== bt ? bt : 0);
        return (Kt !== qt.furthestStep || Wt !== (null !== (dt = qt.unboundKeyPresses) && void 0 !== dt ? dt : 0)) && (void 0 !== Kt && (qt.furthestStep = Kt), Wt > 0 && (qt.unboundKeyPresses = Wt), !0)
      }
      gameLeft() {
        const tt = this.manifest.games.at(-1);
        tt && null === tt.leftAtMs && (tt.leftAtMs = Math.round((0, kt.d)()))
      }
      sendSoon() {
        this.schedule(this.options.sendIntervalMs, (() => []))
      }
      sendShortly(tt) {
        this.schedule(1e3, tt)
      }
      send() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var jt;
        if (this.sending) return void(this.queuedSend = bj(null !== (jt = this.queuedSend) && void 0 !== jt ? jt : [], tt));
        const bt = this.prepareSend(tt);
        null !== bt && (this.sending = !0, this.postInTurn(bt).then((tt => {
          this.sending = !1, this.retries = "retryLater" === tt ? this.retries + 1 : 0;
          const jt = this.queuedSend;
          null !== jt ? (this.queuedSend = null, this.send(jt)) : "retryLater" === tt && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: bt
          }
          of null !== (jt = this.prepareSend(tt)) && void 0 !== jt ? jt : []) {
          var jt;
          ut.e.sendBeacon(At(), JSON.stringify(bt)) || (0, ft.c)(At(), bt)
        }
      }
      async postInTurn(tt) {
        for (const {
            request: jt,
            items: bt
          }
          of tt) {
          const tt = await (0, ft.c)(At(), jt);
          if ("retryLater" === tt) return tt;
          for (const jt of bt) jt.ack("uploaded" === tt);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(tt, jt) {
        const bt = Date.now() + tt;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= bt) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const dt = setTimeout((() => {
          this.send(jt())
        }), tt);
        this.sendTimer = {
          timer: dt,
          dueMs: bt
        }
      }
      prepareSend(tt) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, kt.d)());
        const jt = this.pendingItems(tt);
        this.options.onSend({
          ...this.manifest,
          games: jt.flatMap((tt => "games" === tt.list ? [tt.value] : []))
        });
        const {
          recordingId: bt,
          startedAtMs: dt,
          endedAtMs: qt,
          still: Kt
        } = this.manifest, Wt = {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: bt,
            startedAtMs: dt,
            endedAtMs: qt,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === Kt ? {} : {
              still: Kt
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        };
        return (0, wt.d)(Wt, jt)
      }
      pendingItems(tt) {
        const jt = [];
        for (const dt of this.creatorGrants.values()) this.ackedGrants.has(dt) || jt.push({
          list: "creatorGrants",
          value: dt,
          ack: () => {
            this.ackedGrants.add(dt)
          }
        });
        for (const dt of this.manifest.games) {
          const tt = JSON.stringify(dt);
          this.ackedGames.get(dt) !== tt && jt.push({
            list: "games",
            value: {
              ...dt
            },
            ack: () => {
              this.ackedGames.set(dt, tt)
            }
          })
        }
        for (const dt of this.manifest.videoSegments) this.ackedVideo.get(dt.sequence) !== dt && jt.push({
          list: "videoSegments",
          value: dt,
          ack: tt => {
            this.ackedVideo.set(dt.sequence, dt), tt && this.options.onListed({
              list: "videoSegments",
              value: dt
            })
          }
        });
        const bt = new Set;
        for (const dt of this.manifest.telemetrySegments) bt.add(dt.sequence), this.ackedTelemetry.has(dt) || jt.push({
          list: "telemetrySegments",
          value: dt,
          ack: tt => {
            this.ackedTelemetry.add(dt), tt && this.options.onListed({
              list: "telemetrySegments",
              value: dt
            })
          }
        });
        for (const dt of this.pendingDom) jt.push({
          list: "domSegments",
          value: dt,
          ack: tt => {
            this.pendingDom.delete(dt), tt && this.options.onListed({
              list: "domSegments",
              value: dt
            })
          }
        });
        for (const dt of bj([], tt)) bt.has(dt.sequence) || jt.push({
          list: "telemetrySegments",
          value: dt,
          ack: () => {}
        });
        return jt
      }
    }

    function bj(tt, jt) {
      const bt = [...tt];
      for (const dt of jt) bt.some((tt => tt.sequence === dt.sequence)) || bt.push({
        sequence: dt.sequence,
        startMs: Math.round(dt.startMs),
        endMs: Math.round(dt.endMs)
      });
      return bt
    }
    var dj = bt(41270),
      qj = bt(5442);

    function Kj(tt) {
      return {
        ...tt,
        videoSegments: [],
        telemetrySegments: [],
        games: tt.games.map((tt => ({
          ...tt
        })))
      }
    }
    class Wj {
      constructor(tt, jt, bt, dt) {
        var qt;
        this.journal = tt, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: jt.recordingId,
          uploadToken: jt.uploadToken,
          expiresAtMs: jt.expiresAtMs,
          nextVideoSequence: 0,
          manifest: Kj(bt),
          endpoints: dt,
          lateUploadUntilMs: jt.expiresAtMs + dj.d,
          ...void 0 === jt.partJoiner ? {} : {
            partJoiner: yt(jt.partJoiner)
          }
        }, null === (qt = navigator.locks) || void 0 === qt || qt.request((0, qj.v)(jt.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(tt) {
        this.record.manifest = Kj(tt), this.putRecording()
      }
      videoQueued(tt, jt) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, jt + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), tt, jt)
      }
      videoPartLanded(tt, jt, bt) {
        this.landedVideo.set(tt, {
          segmentId: tt,
          ...jt
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: tt,
          ...jt
        }, bt)
      }
      telemetryQueued(tt, jt, bt, dt) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: tt,
          startMs: bt,
          endMs: dt,
          bytes: jt
        })
      }
      videoUploaded(tt) {
        this.journal.removeVideoChunks(this.record.recordingId, tt)
      }
      videoSettled(tt) {
        this.landedVideo.delete(tt), this.journal.removeVideo(this.record.recordingId, tt)
      }
      telemetryLanded(tt, jt, bt, dt) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: tt,
          startMs: bt,
          endMs: dt,
          bytes: jt,
          landed: !0
        })
      }
      telemetrySettled(tt) {
        this.journal.removeTelemetry(this.record.recordingId, tt)
      }
      domQueued(tt, jt, bt, dt) {
        var qt;
        this.record.nextDomSequence = Math.max(null !== (qt = this.record.nextDomSequence) && void 0 !== qt ? qt : 0, tt + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: tt,
          chunk: bt,
          bytes: jt
        }, dt)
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
      domLanded(tt, jt) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: tt,
          chunk: jt,
          bytes: null
        })
      }
      domSettled(tt) {
        this.journal.removeDom(this.record.recordingId, tt)
      }
      setMarker() {
        st.f.setItem(qj.m, !0)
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
    class Dj {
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
          }), this.flushTelemetryOnExit(), this.deps.stills.beacon(), this.sendManifest(), tt.persisted || this.deps.releaseJoined(), this.deps.cutPageRecording()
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
            sequence: jt,
            meta: bt
          } = tt;
          return "telemetry" === bt.type ? [{
            sequence: jt,
            startMs: bt.startMs,
            endMs: bt.endMs
          }] : []
        }))
      }
    }
    var aj = bt(37523),
      Qj = bt.n(aj);

    function Cj() {
      return Qj()('/*! For license information please see sessionReplayVideo.worker.063b311c.worker.js.LICENSE.txt */\n(()=>{var tt={9:()=>{}},jt={};function bt(dt){var qt=jt[dt];if(void 0!==qt)return qt.exports;var Kt=jt[dt]={exports:{}};return tt[dt](Kt,Kt.exports,bt),Kt.exports}(()=>{var tt,jt=Object.getPrototypeOf?tt=>Object.getPrototypeOf(tt):tt=>tt.__proto__;bt.t=function(dt,qt){if(1&qt&&(dt=this(dt)),8&qt)return dt;if("object"===typeof dt&&dt){if(4&qt&&dt.__esModule)return dt;if(16&qt&&"function"===typeof dt.then)return dt}var Kt=Object.create(null);bt.r(Kt);var Wt={};tt=tt||[null,jt({}),jt([]),jt(jt)];for(var Dt=2&qt&&dt;"object"==typeof Dt&&!~tt.indexOf(Dt);Dt=jt(Dt))Object.getOwnPropertyNames(Dt).forEach((tt=>Wt[tt]=()=>dt[tt]));return Wt.default=()=>dt,bt.d(Kt,Wt),Kt}})(),bt.d=(tt,jt)=>{for(var dt in jt)bt.o(jt,dt)&&!bt.o(tt,dt)&&Object.defineProperty(tt,dt,{enumerable:!0,get:jt[dt]})},bt.o=(tt,jt)=>Object.prototype.hasOwnProperty.call(tt,jt),bt.r=tt=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(tt,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(tt,"__esModule",{value:!0})};const dt="bloxdSessionReplayTails";const qt=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"];function Kt(tt){return new Promise(((jt,bt)=>{tt.onsuccess=()=>{jt(tt.result)},tt.onerror=()=>{bt(tt.error)}}))}function Wt(tt){return new Promise(((jt,bt)=>{tt.oncomplete=()=>{jt()},tt.onerror=()=>{bt(tt.error)},tt.onabort=()=>{var jt;bt(null!==(jt=tt.error)&&void 0!==jt?jt:new Error("IndexedDB transaction aborted"))}}))}function Dt(tt){return IDBKeyRange.bound([tt],[tt,[]])}function Qt(tt,jt){return IDBKeyRange.bound([tt,jt],[tt,jt,[]])}class Ct{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(tt){this.write(["recordings"],(jt=>{jt.objectStore("recordings").put(tt)}))}putVideoSequence(tt,jt,bt){this.write(["recordings","videoSequences"],(dt=>{dt.objectStore("recordings").put(tt),dt.objectStore("videoSequences").put({recordingId:tt.recordingId,segmentId:jt,sequence:bt})}))}appendVideo(tt,jt){this.write(["videoHeaders","videoChunks"],(bt=>{bt.objectStore("videoHeaders").put(tt);const dt=bt.objectStore("videoChunks");for(const tt of jt)dt.put(tt)}))}putVideoProgress(tt,jt){this.write(["videoProgress","videoChunks"],(bt=>{if(bt.objectStore("videoProgress").put(tt),jt>0){const{recordingId:dt,segmentId:qt}=tt;bt.objectStore("videoChunks").delete(IDBKeyRange.bound([dt,qt,0],[dt,qt,jt],!1,!0))}}))}removeVideoChunks(tt,jt){this.write(["videoChunks"],(bt=>{bt.objectStore("videoChunks").delete(Qt(tt,jt))}))}removeVideo(tt,jt){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(bt=>{bt.objectStore("videoHeaders").delete([tt,jt]),bt.objectStore("videoChunks").delete(Qt(tt,jt)),bt.objectStore("videoSequences").delete([tt,jt]),bt.objectStore("videoProgress").delete([tt,jt])}))}putTelemetry(tt){this.write(["telemetry"],(jt=>{jt.objectStore("telemetry").put(tt)}))}removeTelemetry(tt,jt){this.write(["telemetry"],(bt=>{bt.objectStore("telemetry").delete([tt,jt])}))}putDom(tt){this.write(["dom"],(jt=>{jt.objectStore("dom").put(tt)}))}queueDom(tt,jt,bt){this.write(["recordings","dom","domTail"],(dt=>{dt.objectStore("recordings").put(tt),dt.objectStore("dom").put(jt),dt.objectStore("domTail").delete(Qt(jt.recordingId,bt))}),(dt=>{console.warn(`Session replay couldn\'t journal page recording chunk ${jt.sequence}; a closing tab may lose it.`,dt),this.write(["recordings","domTail"],(dt=>{dt.objectStore("recordings").put(tt),dt.objectStore("domTail").delete(Qt(jt.recordingId,bt))}))}))}putDomTail(tt){this.tailRecordings.add(tt.recordingId),this.write(["domTail"],(jt=>{jt.objectStore("domTail").put(tt)}))}removeDomTail(tt,jt){this.write(["domTail"],(bt=>{bt.objectStore("domTail").delete(Qt(tt,jt))}))}removeDom(tt,jt){this.write(["dom"],(bt=>{bt.objectStore("dom").delete([tt,jt])}))}async listRecordings(){const tt=await this.open();return await Kt(tt.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(tt){const jt=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"],"readonly"),bt=Dt(tt.recordingId),dt=tt=>Kt(jt.objectStore(tt).getAll(bt)),[qt,Wt,Qt,Ct,Jt,Vt,pt]=await Promise.all([dt("videoHeaders"),dt("videoChunks"),dt("videoSequences"),dt("videoProgress"),dt("telemetry"),dt("dom"),dt("domTail")]);return{recording:tt,telemetry:Jt,dom:Vt,domTails:pt,video:qt.map((tt=>{var jt,bt,dt;return{header:tt,sequence:null!==(jt=null===(bt=Qt.find((jt=>jt.segmentId===tt.segmentId)))||void 0===bt?void 0:bt.sequence)&&void 0!==jt?jt:null,progress:null!==(dt=Ct.find((jt=>jt.segmentId===tt.segmentId)))&&void 0!==dt?dt:null,chunks:Wt.filter((jt=>jt.segmentId===tt.segmentId))}}))}}async deleteRecording(tt){const jt=(await this.open()).transaction([...qt],"readwrite");jt.objectStore("recordings").delete(tt);for(const bt of qt.slice(1))jt.objectStore(bt).delete(Dt(tt));await Wt(jt)}async forgetSent(tt,jt){const bt=(await this.open()).transaction([...qt],"readwrite"),{recordingId:dt}=tt;bt.objectStore("recordings").put(tt);for(const qt of jt.videoSegmentIds)bt.objectStore("videoHeaders").delete([dt,qt]),bt.objectStore("videoChunks").delete(Qt(dt,qt)),bt.objectStore("videoSequences").delete([dt,qt]),bt.objectStore("videoProgress").delete([dt,qt]);for(const qt of jt.telemetrySequences)bt.objectStore("telemetry").delete([dt,qt]);for(const qt of jt.domSequences)bt.objectStore("dom").delete([dt,qt]);for(const qt of jt.domTailChunks)bt.objectStore("domTail").delete(Qt(dt,qt));await Wt(bt)}write(tt,jt){let bt=arguments.length>2&&void 0!==arguments[2]?arguments[2]:tt=>{this.fail(tt)};if(this.failed)return;const dt=dt=>{try{var qt;const Kt=dt.transaction(tt,"readwrite");jt(Kt),null===(qt=Kt.commit)||void 0===qt||qt.call(Kt),Wt(Kt).catch(bt)}catch(Kt){bt(Kt)}};null===this.db?this.open().then(dt,(tt=>{this.fail(tt)})):dt(this.db)}fail(tt){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",tt),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const tt=tt=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",tt)};try{const jt=this.db.transaction(["domTail"],"readwrite");for(const tt of this.tailRecordings)jt.objectStore("domTail").delete(Dt(tt));Wt(jt).catch(tt)}catch(jt){tt(jt)}}open(){return this.opening??=new Promise(((tt,jt)=>{const bt=indexedDB.open(dt,4);bt.onupgradeneeded=tt=>{const jt=bt.result;tt.oldVersion<1&&(jt.createObjectStore("recordings",{keyPath:"recordingId"}),jt.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),jt.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),jt.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),jt.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),tt.oldVersion<2&&jt.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),tt.oldVersion<3&&jt.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),jt.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]})};let qt=!1;bt.onblocked=()=>{qt=!0,jt(new Error("An older tab holds the upload journal at an earlier version"))},bt.onsuccess=()=>{qt?bt.result.close():(this.db=bt.result,this.db.onversionchange=()=>{var tt;this.dropTails(),null===(tt=this.db)||void 0===tt||tt.close(),this.db=null,this.opening=null},tt(bt.result))},bt.onerror=()=>{jt(bt.error)}})),this.opening}}const Jt=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:.56},{fpsScale:.5,areaScale:.36},{fpsScale:1/3,areaScale:.25}];class Vt{constructor(){this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return Jt[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(tt){this.firstSampleMs??=tt.nowMs;const jt=null!==tt.pingMs&&tt.pingMs>300,bt=tt.nowMs-this.firstSampleMs>=3e4;bt&&(null!==tt.gameFps&&tt.gameFps<24||jt)?this.gameStrugglingSinceMs??=tt.nowMs:this.gameStrugglingSinceMs=null,bt&&tt.encoderBackpressureDrops>0?this.backpressureSinceMs??=tt.nowMs:this.backpressureSinceMs=null;const dt=null!==this.backpressureSinceMs&&tt.nowMs-this.backpressureSinceMs>=3e3,qt=dt||null!==this.gameStrugglingSinceMs&&tt.nowMs-this.gameStrugglingSinceMs>=1e4,Kt=this.steppedDownForGameFps?45:24,Wt=0===tt.encoderBackpressureDrops&&!jt&&(null===tt.gameFps||tt.gameFps>=Kt);return qt?(this.healthySinceMs=null,this.level<Jt.length-1&&tt.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=tt.nowMs,this.lastChangeReason=dt?"encoderBackpressure":jt?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):Wt&&0!==this.level?(this.healthySinceMs??=tt.nowMs,tt.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=tt.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function pt(tt,jt){return tt.width===jt.width&&tt.height===jt.height}function It(tt){return Math.max(2,2*Math.floor(tt/2))}function Tt(tt){return Math.ceil(tt.width/16)*Math.ceil(tt.height/16)}function nt(tt,jt,bt){const dt=tt.bitrate*Tt(jt)/tt.maxMacroblocks;return bt*Math.min(tt.bitrate,Math.max(tt.minBitrate,dt/bt))}class ot{constructor(tt){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/tt}setMaxFps(tt){this.intervalMs=1e3/tt}shouldKeep(tt){return!(tt<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=tt-this.nextDueMs>this.intervalMs?tt+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const rt=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],it=["variable","constant"],Rt=["realtime","quality"],zt=["quality","realtime"];class lt{constructor(){this.canvas=null,this.context=null}scale(tt,jt){if(tt.displayWidth===jt.width&&tt.displayHeight===jt.height)return tt;return this.contextFor(jt).drawImage(tt,0,0,jt.width,jt.height),new VideoFrame(this.canvas,{timestamp:tt.timestamp,alpha:"discard"})}contextFor(tt){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(tt.width,tt.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===tt.width&&this.canvas.height===tt.height||(this.canvas.width=tt.width,this.canvas.height=tt.height),this.context}}const Bt=[...[.7,.6,.5,.42,.35].map((tt=>({width:640,quality:tt}))),{width:480,quality:.35},{width:360,quality:.35}],Yt=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class Nt{constructor(tt,jt){this.steps=tt,this.targetBytes=jt,this.index=0}get step(){return this.steps[this.index]}record(tt){tt>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):tt<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class vt{constructor(tt){this.post=tt,this.full=new Nt(Bt,28e3),this.small=new Nt(Yt,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(tt,jt){if(!(this.failed||this.encoding||tt.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=tt.timestamp;try{const bt=Ot(tt,tt.displayWidth,tt.displayHeight,this.full.step.width),dt=Ot(bt,bt.width,bt.height,this.small.step.width);this.encoding=!0,this.encode(bt,dt,jt).finally((()=>{this.encoding=!1}))}catch(bt){this.fail(bt)}}}async encode(tt,jt,bt){try{const[dt,qt]=await Promise.all([tt.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),jt.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(dt.size),this.small.record(qt.size);const Kt=await dt.arrayBuffer(),Wt=qt.size<=8192?await qt.arrayBuffer():null;this.post({type:"still",bytes:Kt,small:Wt,atMs:bt},null===Wt?[Kt]:[Kt,Wt])}catch(dt){this.fail(dt)}}fail(tt){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",tt)}}function Ot(tt,jt,bt,dt){const qt=Math.min(dt,jt),Kt=Math.max(1,Math.round(bt*qt/jt)),Wt=new OffscreenCanvas(qt,Kt),Dt=Wt.getContext("2d");if(null===Dt)throw new Error("no 2D context");return Dt.drawImage(tt,0,0,qt,Kt),Wt}let St=Date.now()-performance.now();function Mt(){const tt=performance.now(),jt=Date.now();return Math.abs(jt-(tt+St))>20&&(St=jt-tt),tt+St}function Ht(tt){if(!tt)throw new Error("Assertion failed.")}const ct=Math.PI/180,st=(Math.PI,[1,0,0,0,1,0,0,0,1]),mt=tt=>{const jt=tt*ct,bt=Math.round(Math.cos(jt)),dt=Math.round(Math.sin(jt));return[bt,dt,0,-dt,bt,0,0,0,1]},et=(tt,jt)=>[1,0,0,0,1,0,tt,jt,1],Ut=(tt,jt)=>{const bt=new Array(9);for(let dt=0;dt<3;dt++)for(let qt=0;qt<3;qt++)bt[3*dt+qt]=tt[3*dt]*jt[qt]+tt[3*dt+1]*jt[3+qt]+tt[3*dt+2]*jt[6+qt];return bt},Gt=tt=>tt&&tt[tt.length-1],xt=tt=>tt>=0&&tt<2**32,ht=tt=>{let jt=0;for(;0===tt.readBits(1)&&jt<32;)jt++;if(jt>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<jt)-1+tt.readBits(jt)},Zt=tt=>{const jt=ht(tt);return 0===(1&jt)?-(jt>>1):jt+1>>1},Pt=tt=>tt.constructor===Uint8Array?tt:ArrayBuffer.isView(tt)?new Uint8Array(tt.buffer,tt.byteOffset,tt.byteLength):new Uint8Array(tt),ut=tt=>tt.constructor===DataView?tt:ArrayBuffer.isView(tt)?new DataView(tt.buffer,tt.byteOffset,tt.byteLength):new DataView(tt),gt="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const jt=new Uint8Array(3*tt.length);let bt=0;for(let dt=0;dt<tt.length;dt++){let qt=tt.charCodeAt(dt);if(qt<128)jt[bt++]=qt;else if(qt<2048)jt[bt++]=192|qt>>6,jt[bt++]=128|63&qt;else if(qt<55296||qt>57343)jt[bt++]=224|qt>>12,jt[bt++]=128|qt>>6&63,jt[bt++]=128|63&qt;else{const Kt=dt+1<tt.length?tt.charCodeAt(dt+1):0;qt<56320&&Kt>=56320&&Kt<=57343?(qt=65536+(qt-55296<<10)+(Kt-56320),dt++,jt[bt++]=240|qt>>18,jt[bt++]=128|qt>>12&63,jt[bt++]=128|qt>>6&63,jt[bt++]=128|63&qt):(jt[bt++]=239,jt[bt++]=191,jt[bt++]=189)}}return jt.slice(0,bt)}},Xt=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new gt),Et={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},Ft={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},yt={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Lt=tt=>!tt||null==tt.primaries&&null==tt.transfer&&null==tt.matrix&&null==tt.fullRange,kt=tt=>tt instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&tt instanceof SharedArrayBuffer||ArrayBuffer.isView(tt);class ft{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let tt;const jt=new Promise((jt=>{let bt=!1;tt=()=>{bt||(jt(),this.pending--,bt=!0)}})),bt=this.currentPromise;return this.currentPromise=jt,this.pending++,await bt,tt}}const wt=()=>{let tt,jt;return{promise:new Promise(((bt,dt)=>{tt=bt,jt=dt})),resolve:tt,reject:jt}},At=tt=>{throw new Error(`Unexpected value: ${tt}`)},tj=(tt,jt,bt,dt)=>{bt>>>=0,bt&=16777215,dt?(tt.setUint8(jt,255&bt),tt.setUint8(jt+1,bt>>>8&255),tt.setUint8(jt+2,bt>>>16&255)):(tt.setUint8(jt,bt>>>16&255),tt.setUint8(jt+1,bt>>>8&255),tt.setUint8(jt+2,255&bt))},jj="und",bj=tt=>{let jt=0;for(;0!==tt;)tt&=tt-1,jt++;return jt},dj=/^[a-z]{3}$/,qj=1e6*(1+Number.EPSILON);const Kj=(async()=>{})().constructor,Wj=tt=>tt instanceof Kj||tt instanceof Promise||"function"===typeof tt?.then,Dj=function*(tt){for(const jt in tt){const bt=tt[jt];void 0!==bt&&(yield{key:jt,value:bt})}},aj=tt=>"number"===typeof tt&&!Number.isNaN(tt),Qj=tt=>{Ht(Number.isInteger(tt.num)),Ht(Number.isInteger(tt.den)),Ht(0!==tt.den);let jt=Math.abs(tt.num),bt=Math.abs(tt.den);for(;0!==bt;){const tt=jt%bt;jt=bt,bt=tt}const dt=jt||1;return{num:tt.num/dt,den:tt.den/dt}};new Map,new Map;const Cj=tt=>Array.isArray(tt)?tt:[tt];class Jj{constructor(){this._listeners=new Map}on(tt,jt,bt){this._listeners.has(tt)||this._listeners.set(tt,new Set);const dt={qJ:jt,once:bt?.once??!1};return this._listeners.get(tt).add(dt),()=>{this._listeners.get(tt)?.delete(dt)}}_emit(){for(var tt=arguments.length,jt=new Array(tt),bt=0;bt<tt;bt++)jt[bt]=arguments[bt];const[dt,qt]=jt,Kt=this._listeners.get(dt);if(Kt)for(const Dt of Kt){try{Dt.qJ(qt)}catch(Wt){console.error(Wt)}Dt.once&&Kt.delete(Dt)}}}const Vj=tt=>null!==tt&&"object"===typeof tt&&Object.getPrototypeOf(tt)===Object.prototype&&Object.values(tt).every((tt=>"string"===typeof tt));class pj{constructor(tt,jt){if(this.data=tt,this.mimeType=jt,!(tt instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof jt)throw new TypeError("mimeType must be a string.")}}class Ij{constructor(tt,jt,bt,dt){if(this.data=tt,this.mimeType=jt,this.name=bt,this.description=dt,!(tt instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==jt&&"string"!==typeof jt)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==bt&&"string"!==typeof bt)throw new TypeError("name, when provided, must be a string.");if(void 0!==dt&&"string"!==typeof dt)throw new TypeError("description, when provided, must be a string.")}}class Tj{constructor(tt){this.bytes=tt,this.pos=0}seekToByte(tt){this.pos=8*tt}readBit(){const tt=Math.floor(this.pos/8),jt=this.bytes[tt]??0,bt=7-(7&this.pos),dt=(jt&1<<bt)>>bt;return this.pos++,dt}readBits(tt){if(1===tt)return this.readBit();let jt=0;for(let bt=0;bt<tt;bt++)jt<<=1,jt|=this.readBit();return jt}writeBits(tt,jt){const bt=this.pos+tt;for(let dt=this.pos;dt<bt;dt++){const tt=Math.floor(dt/8);let qt=this.bytes[tt];const Kt=7-(7&dt);qt&=~(1<<Kt),qt|=(jt&1<<bt-dt-1)>>bt-dt-1<<Kt,this.bytes[tt]=qt}this.pos=bt}copyBits(tt,jt){let bt=0;for(;bt<tt-7;bt+=8)this.writeBits(8,jt.readBits(8));const dt=tt-bt;dt>0&&this.writeBits(dt,jt.readBits(dt))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const tt=this.pos/8,jt=this.bytes[tt]??0;return this.pos+=8,jt}skipBits(tt){this.pos+=tt}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const tt=new Tj(this.bytes);return tt.pos=this.pos,tt}}const nj=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],oj=[-1,1,2,3,4,5,6,8],rj=tt=>{const jt=5===tt.objectType||29===tt.objectType,bt=29===tt.objectType,dt=jt?tt.outputSampleRate/2:tt.outputSampleRate,qt=bt?1:tt.outputNumberOfChannels,Kt=oj.indexOf(qt);if(-1===Kt)throw new TypeError(`Unsupported number of channels: ${tt.outputNumberOfChannels}`);let Wt=16;tt.objectType>=32&&(Wt+=6),15===zj(dt)&&(Wt+=24),jt&&(Wt+=9,15===zj(tt.outputSampleRate)&&(Wt+=24));const Dt=Math.ceil(Wt/8),Qt=new Uint8Array(Dt),Ct=new Tj(Qt);return ij(Ct,tt.objectType),Rj(Ct,dt),Ct.writeBits(4,Kt),jt&&(Rj(Ct,tt.outputSampleRate),ij(Ct,2)),Ct.writeBits(3,0),Qt},ij=(tt,jt)=>{jt<32?tt.writeBits(5,jt):(tt.writeBits(5,31),tt.writeBits(6,jt-32))},Rj=(tt,jt)=>{const bt=zj(jt);tt.writeBits(4,bt),15===bt&&tt.writeBits(24,jt)},zj=tt=>{const jt=nj.indexOf(tt);return-1===jt?15:jt};var lj;!function(tt){tt[tt.Silent=0]="Silent",tt[tt.Errors=1]="Errors",tt[tt.Warnings=2]="Warnings",tt[tt.Info=3]="Info"}(lj||(lj={}));class Bj{constructor(){}static get level(){return Bj._level}static set level(tt){if(tt!==lj.Silent&&tt!==lj.Errors&&tt!==lj.Warnings&&tt!==lj.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");Bj._level=tt}static get _emitter(){return Bj._emitterInstance??=new Jj}static on(tt,jt,bt){return Bj._emitter.on(tt,jt,bt)}static _error(){for(var tt=arguments.length,jt=new Array(tt),bt=0;bt<tt;bt++)jt[bt]=arguments[bt];Bj._emitter._emit("error",jt),Bj._level>=lj.Errors&&console.error(...jt)}static _warn(){for(var tt=arguments.length,jt=new Array(tt),bt=0;bt<tt;bt++)jt[bt]=arguments[bt];Bj._emitter._emit("warn",jt),Bj._level>=lj.Warnings&&console.warn(...jt)}static _info(){for(var tt=arguments.length,jt=new Array(tt),bt=0;bt<tt;bt++)jt[bt]=arguments[bt];Bj._emitter._emit("info",jt),Bj._level>=lj.Info&&console.info(...jt)}}Bj._level=lj.Info,Bj._emitterInstance=null;const Yj=[48e3,44100,32e3],Nj=[24e3,22050,16e3],vj="Mediabunny v1.61.3";var Oj,Sj;!function(tt){tt[tt.NON_IDR_SLICE=1]="NON_IDR_SLICE",tt[tt.SLICE_DPA=2]="SLICE_DPA",tt[tt.SLICE_DPB=3]="SLICE_DPB",tt[tt.SLICE_DPC=4]="SLICE_DPC",tt[tt.IDR=5]="IDR",tt[tt.SEI=6]="SEI",tt[tt.SPS=7]="SPS",tt[tt.PPS=8]="PPS",tt[tt.AUD=9]="AUD",tt[tt.SPS_EXT=13]="SPS_EXT"}(Oj||(Oj={})),function(tt){tt[tt.RASL_N=8]="RASL_N",tt[tt.RASL_R=9]="RASL_R",tt[tt.BLA_W_LP=16]="BLA_W_LP",tt[tt.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",tt[tt.VPS_NUT=32]="VPS_NUT",tt[tt.SPS_NUT=33]="SPS_NUT",tt[tt.PPS_NUT=34]="PPS_NUT",tt[tt.AUD_NUT=35]="AUD_NUT",tt[tt.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",tt[tt.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(Sj||(Sj={}));const Mj=function*(tt){let jt=0,bt=-1;for(;jt<tt.length-2;){const dt=tt.indexOf(0,jt);if(-1===dt||dt>=tt.length-2)break;jt=dt;let qt=0;jt+3<tt.length&&0===tt[jt+1]&&0===tt[jt+2]&&1===tt[jt+3]?qt=4:0===tt[jt+1]&&1===tt[jt+2]&&(qt=3),0!==qt?(-1!==bt&&jt>bt&&(yield{offset:bt,length:jt-bt}),bt=jt+qt,jt=bt):jt++}-1!==bt&&bt<tt.length&&(yield{offset:bt,length:tt.length-bt})},Hj=tt=>31&tt,cj=tt=>{const jt=[],bt=tt.length;for(let dt=0;dt<bt;dt++)dt+2<bt&&0===tt[dt]&&0===tt[dt+1]&&3===tt[dt+2]?(jt.push(0,0),dt+=2):jt.push(tt[dt]);return new Uint8Array(jt)},sj=(new Uint8Array([0,0,0,1]),(tt,jt)=>{const bt=tt.reduce(((tt,bt)=>tt+jt+bt.byteLength),0),dt=new Uint8Array(bt);let qt=0;for(const Kt of tt){const tt=new DataView(dt.buffer,dt.byteOffset,dt.byteLength);switch(jt){case 1:tt.setUint8(qt,Kt.byteLength);break;case 2:tt.setUint16(qt,Kt.byteLength,!1);break;case 3:tj(tt,qt,Kt.byteLength,!1);break;case 4:tt.setUint32(qt,Kt.byteLength,!1)}qt+=jt,dt.set(Kt,qt),qt+=Kt.byteLength}return dt}),mj=tt=>{try{const jt=[],bt=[],dt=[];for(const Dt of Mj(tt)){const qt=tt.subarray(Dt.offset,Dt.offset+Dt.length),Kt=Hj(qt[0]);Kt===Oj.SPS?jt.push(qt):Kt===Oj.PPS?bt.push(qt):Kt===Oj.SPS_EXT&&dt.push(qt)}if(0===jt.length)return null;if(0===bt.length)return null;const qt=jt[0],Kt=Uj(qt);Ht(null!==Kt);const Wt=100===Kt.profileIdc||110===Kt.profileIdc||122===Kt.profileIdc||144===Kt.profileIdc;return{configurationVersion:1,avcProfileIndication:Kt.profileIdc,profileCompatibility:Kt.constraintFlags,avcLevelIndication:Kt.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:jt,pictureParameterSets:bt,chromaFormat:Wt?Kt.chromaFormatIdc:null,bitDepthLumaMinus8:Wt?Kt.bitDepthLumaMinus8:null,bitDepthChromaMinus8:Wt?Kt.bitDepthChromaMinus8:null,sequenceParameterSetExt:Wt?dt:null}}catch(jt){return Bj._error("Error building AVC Decoder Configuration Record:",jt),null}},ej={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},Uj=tt=>{try{const jt=cj(tt),bt=new Tj(jt);bt.skipBits(1),bt.skipBits(2);if(7!==bt.readBits(5))return null;const dt=bt.readAlignedByte(),qt=bt.readAlignedByte(),Kt=bt.readAlignedByte();ht(bt);let Wt=1,Dt=0,Qt=0,Ct=0;if(100===dt||110===dt||122===dt||244===dt||44===dt||83===dt||86===dt||118===dt||128===dt){Wt=ht(bt),3===Wt&&(Ct=bt.readBits(1)),Dt=ht(bt),Qt=ht(bt),bt.skipBits(1);if(bt.readBits(1))for(let tt=0;tt<(3!==Wt?8:12);tt++){if(bt.readBits(1)){const jt=tt<6?16:64;let dt=8,qt=8;for(let tt=0;tt<jt;tt++){if(0!==qt){qt=(dt+Zt(bt)+256)%256}dt=0===qt?dt:qt}}}}ht(bt);const Jt=ht(bt);if(0===Jt)ht(bt);else if(1===Jt){bt.skipBits(1),Zt(bt),Zt(bt);const tt=ht(bt);for(let jt=0;jt<tt;jt++)Zt(bt)}ht(bt),bt.skipBits(1);const Vt=ht(bt),pt=ht(bt),It=16*(Vt+1),Tt=16*(pt+1);let nt=It,ot=Tt;const rt=bt.readBits(1);rt||bt.skipBits(1),bt.skipBits(1);if(bt.readBits(1)){const tt=ht(bt),jt=ht(bt),dt=ht(bt),qt=ht(bt);let Kt,Dt;if(0===(0===Ct?Wt:0))Kt=1,Dt=2-rt;else{Kt=3===Wt?1:2,Dt=(1===Wt?2:1)*(2-rt)}nt-=Kt*(tt+jt),ot-=Dt*(dt+qt)}let it=2,Rt=2,zt=2,lt=0,Bt={num:1,den:1},Yt=null,Nt=null,vt=null,Ot=null;const St=bt.pos;if(bt.readBits(1)){if(bt.readBits(1)){const tt=bt.readBits(8);if(255===tt)Bt={num:bt.readBits(16),den:bt.readBits(16)};else{const jt=ej[tt];jt&&(Bt=jt)}}bt.readBits(1)&&bt.skipBits(1);if(bt.readBits(1)){bt.skipBits(3),lt=bt.readBits(1);bt.readBits(1)&&(it=bt.readBits(8),Rt=bt.readBits(8),zt=bt.readBits(8))}bt.readBits(1)&&(ht(bt),ht(bt));bt.readBits(1)&&(bt.skipBits(32),bt.skipBits(32),bt.skipBits(1));const tt=bt.readBits(1);tt&&Gj(bt);const jt=bt.readBits(1);jt&&Gj(bt),(tt||jt)&&bt.skipBits(1),bt.skipBits(1),vt=bt.pos,Ot=bt.readBits(1),Ot&&(bt.skipBits(1),ht(bt),ht(bt),ht(bt),ht(bt),Yt=ht(bt),Nt=ht(bt))}if(null===Yt){Ht(null===Nt);if(44!==dt&&86!==dt&&100!==dt&&110!==dt&&122!==dt&&244!==dt||!(16&qt)){const tt=Vt+1,jt=(2-rt)*(pt+1),bt=Tb.find((tt=>tt.level>=Kt))??Gt(Tb),dt=Math.min(Math.floor(bt.maxDpbMbs/(tt*jt)),16);Yt=dt,Nt=dt}else Yt=0,Nt=0}return Ht(null!==Nt),{emulationUnpreventedBytes:jt,profileIdc:dt,constraintFlags:qt,levelIdc:Kt,frameMbsOnlyFlag:rt,chromaFormatIdc:Wt,bitDepthLumaMinus8:Dt,bitDepthChromaMinus8:Qt,codedWidth:It,codedHeight:Tt,displayWidth:nt,displayHeight:ot,pixelAspectRatio:Bt,colourPrimaries:it,matrixCoefficients:zt,transferCharacteristics:Rt,fullRangeFlag:lt,numReorderFrames:Yt,maxDecFrameBuffering:Nt,vuiParametersFlagBitOffset:St,bitstreamRestrictionFlagBitOffset:vt,bitstreamRestrictionFlag:Ot}}catch(jt){return Bj._error("Error parsing AVC SPS:",jt),null}},Gj=tt=>{const jt=ht(tt);tt.skipBits(4),tt.skipBits(4);for(let bt=0;bt<=jt;bt++)ht(tt),ht(tt),tt.skipBits(1);tt.skipBits(5),tt.skipBits(5),tt.skipBits(5),tt.skipBits(5)},xj=tt=>tt>>1&63,hj=tt=>{try{const jt=[],bt=[],dt=[],qt=[];for(const Qt of Mj(tt)){const Kt=tt.subarray(Qt.offset,Qt.offset+Qt.length),Wt=xj(Kt[0]);Wt===Sj.VPS_NUT?jt.push(Kt):Wt===Sj.SPS_NUT?bt.push(Kt):Wt===Sj.PPS_NUT?dt.push(Kt):Wt!==Sj.PREFIX_SEI_NUT&&Wt!==Sj.SUFFIX_SEI_NUT||qt.push(Kt)}if(0===bt.length||0===dt.length)return null;const Kt=(tt=>{try{const jt=new Tj(cj(tt));jt.skipBits(16),jt.readBits(4);const bt=jt.readBits(3),dt=jt.readBits(1),{general_profile_space:qt,general_tier_flag:Kt,general_profile_idc:Wt,general_profile_compatibility_flags:Dt,general_constraint_indicator_flags:Qt,general_level_idc:Ct}=Zj(jt,bt);ht(jt);const Jt=ht(jt);let Vt=0;3===Jt&&(Vt=jt.readBits(1));const pt=ht(jt),It=ht(jt);let Tt=pt,nt=It;if(jt.readBits(1)){const tt=ht(jt),bt=ht(jt),dt=ht(jt),qt=ht(jt);let Kt=1,Wt=1;const Dt=0===Vt?Jt:0;1===Dt?(Kt=2,Wt=2):2===Dt&&(Kt=2,Wt=1),Tt-=(tt+bt)*Kt,nt-=(dt+qt)*Wt}const ot=ht(jt),rt=ht(jt);ht(jt);const it=jt.readBits(1);let Rt=0;for(let tt=it?0:bt;tt<=bt;tt++)ht(jt),Rt=ht(jt),ht(jt);ht(jt),ht(jt),ht(jt),ht(jt),ht(jt),ht(jt),jt.readBits(1)&&jt.readBits(1)&&Pj(jt),jt.skipBits(1),jt.skipBits(1),jt.readBits(1)&&(jt.skipBits(4),jt.skipBits(4),ht(jt),ht(jt),jt.skipBits(1));const zt=ht(jt);if(uj(jt,zt),jt.readBits(1)){const tt=ht(jt);for(let bt=0;bt<tt;bt++)ht(jt),jt.skipBits(1)}jt.skipBits(1),jt.skipBits(1);let lt=2,Bt=2,Yt=2,Nt=0,vt=0,Ot={num:1,den:1};if(jt.readBits(1)){const tt=Xj(jt,bt);Ot=tt.pixelAspectRatio,lt=tt.colourPrimaries,Bt=tt.transferCharacteristics,Yt=tt.matrixCoefficients,Nt=tt.fullRangeFlag,vt=tt.minSpatialSegmentationIdc}return{displayWidth:Tt,displayHeight:nt,pixelAspectRatio:Ot,colourPrimaries:lt,transferCharacteristics:Bt,matrixCoefficients:Yt,fullRangeFlag:Nt,maxDecFrameBuffering:Rt+1,spsMaxSubLayersMinus1:bt,spsTemporalIdNestingFlag:dt,generalProfileSpace:qt,generalTierFlag:Kt,generalProfileIdc:Wt,generalProfileCompatibilityFlags:Dt,generalConstraintIndicatorFlags:Qt,generalLevelIdc:Ct,chromaFormatIdc:Jt,bitDepthLumaMinus8:ot,bitDepthChromaMinus8:rt,minSpatialSegmentationIdc:vt}}catch(jt){return Bj._error("Error parsing HEVC SPS:",jt),null}})(bt[0]);if(!Kt)return null;let Wt=0;if(dt.length>0){const tt=dt[0],jt=new Tj(cj(tt));jt.skipBits(16),ht(jt),ht(jt),jt.skipBits(1),jt.skipBits(1),jt.skipBits(3),jt.skipBits(1),jt.skipBits(1),ht(jt),ht(jt),Zt(jt),jt.skipBits(1),jt.skipBits(1),jt.readBits(1)&&ht(jt),Zt(jt),Zt(jt),jt.skipBits(1),jt.skipBits(1),jt.skipBits(1),jt.skipBits(1);const bt=jt.readBits(1),qt=jt.readBits(1);Wt=bt||qt?bt&&!qt?2:!bt&&qt?3:0:0}const Dt=[...jt.length?[{arrayCompleteness:1,nalUnitType:Sj.VPS_NUT,nalUnits:jt}]:[],...bt.length?[{arrayCompleteness:1,nalUnitType:Sj.SPS_NUT,nalUnits:bt}]:[],...dt.length?[{arrayCompleteness:1,nalUnitType:Sj.PPS_NUT,nalUnits:dt}]:[],...qt.length?[{arrayCompleteness:1,nalUnitType:xj(qt[0][0]),nalUnits:qt}]:[]];return{configurationVersion:1,generalProfileSpace:Kt.generalProfileSpace,generalTierFlag:Kt.generalTierFlag,generalProfileIdc:Kt.generalProfileIdc,generalProfileCompatibilityFlags:Kt.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:Kt.generalConstraintIndicatorFlags,generalLevelIdc:Kt.generalLevelIdc,minSpatialSegmentationIdc:Kt.minSpatialSegmentationIdc,parallelismType:Wt,chromaFormatIdc:Kt.chromaFormatIdc,bitDepthLumaMinus8:Kt.bitDepthLumaMinus8,bitDepthChromaMinus8:Kt.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:Kt.spsMaxSubLayersMinus1+1,temporalIdNested:Kt.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:Dt}}catch(jt){return Bj._error("Error building HEVC Decoder Configuration Record:",jt),null}},Zj=(tt,jt)=>{const bt=tt.readBits(2),dt=tt.readBits(1),qt=tt.readBits(5);let Kt=0;for(let Jt=0;Jt<32;Jt++)Kt=Kt<<1|tt.readBits(1);const Wt=new Uint8Array(6);for(let Jt=0;Jt<6;Jt++)Wt[Jt]=tt.readBits(8);const Dt=tt.readBits(8),Qt=[],Ct=[];for(let Jt=0;Jt<jt;Jt++)Qt.push(tt.readBits(1)),Ct.push(tt.readBits(1));if(jt>0)for(let Jt=jt;Jt<8;Jt++)tt.skipBits(2);for(let Jt=0;Jt<jt;Jt++)Qt[Jt]&&tt.skipBits(88),Ct[Jt]&&tt.skipBits(8);return{general_profile_space:bt,general_tier_flag:dt,general_profile_idc:qt,general_profile_compatibility_flags:Kt,general_constraint_indicator_flags:Wt,general_level_idc:Dt}},Pj=tt=>{for(let jt=0;jt<4;jt++)for(let bt=0;bt<(3===jt?2:6);bt++){if(tt.readBits(1)){const bt=Math.min(64,1<<4+(jt<<1));jt>1&&Zt(tt);for(let jt=0;jt<bt;jt++)Zt(tt)}else ht(tt)}},uj=(tt,jt)=>{const bt=[];for(let dt=0;dt<jt;dt++)bt[dt]=gj(tt,dt,jt,bt)},gj=(tt,jt,bt,dt)=>{let qt=0,Kt=0,Wt=0;if(0!==jt&&(Kt=tt.readBits(1)),Kt){if(jt===bt){Wt=jt-(ht(tt)+1)}else Wt=jt-1;tt.readBits(1),ht(tt);const Kt=dt[Wt]??0;for(let jt=0;jt<=Kt;jt++){tt.readBits(1)||tt.readBits(1)}qt=dt[Wt]}else{const jt=ht(tt),bt=ht(tt);for(let dt=0;dt<jt;dt++)ht(tt),tt.readBits(1);for(let dt=0;dt<bt;dt++)ht(tt),tt.readBits(1);qt=jt+bt}return qt},Xj=(tt,jt)=>{let bt=2,dt=2,qt=2,Kt=0,Wt=0,Dt={num:1,den:1};if(tt.readBits(1)){const jt=tt.readBits(8);if(255===jt)Dt={num:tt.readBits(16),den:tt.readBits(16)};else{const tt=ej[jt];tt&&(Dt=tt)}}return tt.readBits(1)&&tt.readBits(1),tt.readBits(1)&&(tt.readBits(3),Kt=tt.readBits(1),tt.readBits(1)&&(bt=tt.readBits(8),dt=tt.readBits(8),qt=tt.readBits(8))),tt.readBits(1)&&(ht(tt),ht(tt)),tt.readBits(1),tt.readBits(1),tt.readBits(1),tt.readBits(1)&&(ht(tt),ht(tt),ht(tt),ht(tt)),tt.readBits(1)&&(tt.readBits(32),tt.readBits(32),tt.readBits(1)&&ht(tt),tt.readBits(1)&&Ej(tt,!0,jt)),tt.readBits(1)&&(tt.readBits(1),tt.readBits(1),tt.readBits(1),Wt=ht(tt),ht(tt),ht(tt),ht(tt),ht(tt)),{pixelAspectRatio:Dt,colourPrimaries:bt,transferCharacteristics:dt,matrixCoefficients:qt,fullRangeFlag:Kt,minSpatialSegmentationIdc:Wt}},Ej=(tt,jt,bt)=>{let dt=!1,qt=!1,Kt=!1;jt&&(dt=1===tt.readBits(1),qt=1===tt.readBits(1),(dt||qt)&&(Kt=1===tt.readBits(1),Kt&&(tt.readBits(8),tt.readBits(5),tt.readBits(1),tt.readBits(5)),tt.readBits(4),tt.readBits(4),Kt&&tt.readBits(4),tt.readBits(5),tt.readBits(5),tt.readBits(5)));for(let Wt=0;Wt<=bt;Wt++){let jt=!0;1===tt.readBits(1)||(jt=1===tt.readBits(1));let bt=!1;jt?ht(tt):bt=1===tt.readBits(1);let Wt=1;if(!bt){Wt=ht(tt)+1}dt&&Fj(tt,Wt,Kt),qt&&Fj(tt,Wt,Kt)}},Fj=(tt,jt,bt)=>{for(let dt=0;dt<jt;dt++)ht(tt),ht(tt),bt&&(ht(tt),ht(tt)),tt.readBits(1)};var yj;!function(tt){tt[tt.audAllowed=0]="audAllowed",tt[tt.beforeFirstVcl=1]="beforeFirstVcl",tt[tt.afterFirstVcl=2]="afterFirstVcl",tt[tt.eoBitstreamAllowed=3]="eoBitstreamAllowed",tt[tt.noMoreDataAllowed=4]="noMoreDataAllowed"}(yj||(yj={}));const Lj=tt=>{const jt=ut(tt),bt=jt.getUint8(9),dt=jt.getUint16(10,!0),qt=jt.getUint32(12,!0),Kt=jt.getInt16(16,!0),Wt=jt.getUint8(18);let Dt=null;return Wt&&(Dt=tt.subarray(19,21+bt)),{outputChannelCount:bt,preSkip:dt,inputSampleRate:qt,outputGain:Kt,channelMappingFamily:Wt,channelMappingTable:Dt}};var kj;!function(tt){tt[tt.STREAMINFO=0]="STREAMINFO",tt[tt.VORBIS_COMMENT=4]="VORBIS_COMMENT",tt[tt.PICTURE=6]="PICTURE"}(kj||(kj={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const fj=[1,2,3,6],wj=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],Aj=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],tb=[16,16,20,20,0,24,24,0],jb=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],bb=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],db=[32e3,44100,48e3,0],qb=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Kb=[512,1024,2048,4096],Wb=tt=>{const jt=Db(tt),bt=ut(tt);let dt=jt?4*Math.ceil(jt.frameSize/4):0,qt=null;for(;dt+4<=tt.length&&1683496997===bt.getUint32(dt);){const jt=ab(tt.subarray(dt));if(!jt)break;qt??=jt,dt+=jt.frameSize}if(jt)return{frameSize:qt?dt:jt.frameSize,sampleRate:jt.sampleRate,numberOfChannels:jt.numberOfChannels,sampleCount:jt.sampleCount,channelLayout:jt.channelLayout,pcmResolution:jt.pcmResolution,bitRate:jt.bitRate,core:jt,hasExtensions:null!==qt};if(!qt?.asset)return null;const{asset:Kt}=qt;return{frameSize:dt,sampleRate:Kt.sampleRate,numberOfChannels:Kt.numberOfChannels,sampleCount:Kt.sampleCount,channelLayout:Kt.channelLayout,pcmResolution:Kt.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},Db=tt=>{if(tt.length<18)return null;if(127!==tt[0]||254!==tt[1]||128!==tt[2]||1!==tt[3])return null;const jt=new Tj(tt);if(jt.skipBits(32),jt.skipBits(1),31!==jt.readBits(5))return null;const bt=jt.readBits(1),dt=jt.readBits(7)+1;if(dt%8!==0)return null;const qt=jt.readBits(14)+1;if(qt<96)return null;const Kt=jt.readBits(6);if(Kt>=jb.length)return null;const Wt=wj[jt.readBits(4)];if(0===Wt)return null;const Dt=Aj[jt.readBits(5)];if(0!==jt.readBits(1))return null;jt.skipBits(4),jt.skipBits(5);const Qt=jt.readBits(2);if(3===Qt)return null;jt.skipBits(1),bt&&jt.skipBits(16),jt.skipBits(7);const Ct=tb[jt.readBits(3)];if(0===Ct)return null;const Jt=0!==Qt;return{frameSize:qt,sampleRate:Wt,numberOfChannels:jb[Kt]+(Jt?1:0),sampleCount:32*dt,channelLayout:bb[Kt]|(Jt?8:0),amode:Kt,lfePresent:Jt,bitRate:Dt,pcmResolution:Ct}},ab=tt=>{if(tt.length<10)return null;if(100!==tt[0]||88!==tt[1]||32!==tt[2]||37!==tt[3])return null;const jt=new Tj(tt);jt.skipBits(32),jt.skipBits(8);const bt=jt.readBits(2),dt=jt.readBits(1),qt=8+4*dt,Kt=16+4*dt;jt.skipBits(qt);const Wt=jt.readBits(Kt)+1,Dt={frameSize:Wt,asset:null};if(!jt.readBits(1))return Dt;const Qt=db[jt.readBits(2)],Ct=512*(jt.readBits(3)+1);jt.readBits(1)&&jt.skipBits(36);const Jt=jt.readBits(3)+1,Vt=jt.readBits(3)+1,pt=[];for(let rt=0;rt<Jt;rt++)pt.push(jt.readBits(bt+1));for(const rt of pt)jt.skipBits(8*bj(rt));if(jt.readBits(1)){jt.skipBits(2);const tt=jt.readBits(2)+1<<2,bt=jt.readBits(2)+1;jt.skipBits(bt*tt)}for(let rt=0;rt<Vt;rt++)jt.skipBits(Kt);jt.skipBits(9),jt.skipBits(3),jt.readBits(1)&&jt.skipBits(4),jt.readBits(1)&&jt.skipBits(24),jt.readBits(1)&&jt.skipBits(8*(jt.readBits(10)+1));const It=jt.readBits(5)+1,Tt=qb[jt.readBits(4)],nt=jt.readBits(8)+1;let ot=0;if(jt.readBits(1)&&(nt>2&&jt.skipBits(1),nt>6&&jt.skipBits(1),jt.readBits(1))){const tt=jt.readBits(2)+1<<2;ot=jt.readBits(tt)}return 0===Qt||jt.getBitsLeft()<0?Dt:{frameSize:Wt,asset:{sampleRate:Tt,numberOfChannels:nt,sampleCount:Math.round(Ct*Tt/Qt),channelLayout:ot,pcmResolution:It}}},Qb=tt=>{const jt=new Uint8Array(20),bt=ut(jt);bt.setUint32(0,tt.sampleRate),bt.setUint32(4,tt.bitRate),bt.setUint32(8,tt.bitRate),jt[12]=tt.pcmResolution;const dt=tt.core&&!tt.hasExtensions?1:0,qt=new Tj(jt);return qt.seekToByte(13),qt.writeBits(2,Math.max(Kb.indexOf(tt.sampleCount),0)),qt.writeBits(5,dt),qt.writeBits(1,tt.core?.lfePresent?1:0),qt.writeBits(6,tt.core?.amode??0),qt.writeBits(14,tt.core?tt.core.frameSize-1:0),qt.writeBits(1,0),qt.writeBits(3,0),qt.writeBits(16,tt.channelLayout),qt.writeBits(1,0),qt.writeBits(1,0),qt.writeBits(1,0),qt.writeBits(5,0),jt},Cb=["avc","hevc","vp9","av1","vp8","prores"],Jb=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],Vb=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],pb=[...Vb,...Jb],Ib=["webvtt"],Tb=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],nb=["ap4x","ap4h","apch","apcn","apcs","apco"],ob=["dtsc","dtsh","dtsl","dtse"],rb=tt=>{const jt=tt.split("."),bt=Number(jt[1]),dt=jt[2],qt=(bt<<5)+Number(dt.slice(0,-1)),Kt="H"===dt.slice(-1)?1:0,Wt=Number(jt[3]);return[129,qt,(Kt<<7)+((8===Wt?0:1)<<6)+((12===Wt?1:0)<<5)+((jt[4]?Number(jt[4]):0)<<4)+((jt[5]?Number(jt[5][0]):1)<<3)+((jt[5]?Number(jt[5][1]):1)<<2)+(jt[5]?Number(jt[5][2]):0),0]},ib=/^pcm-([usf])(\\d+)(be)?$/,Rb=tt=>{if(Ht(Jb.includes(tt)),"ulaw"===tt)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===tt)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const jt=ib.exec(tt);let bt;Ht(jt),bt="u"===jt[1]?"unsigned":"s"===jt[1]?"signed":"float";return{dataType:bt,sampleSize:Number(jt[2])/8,littleEndian:"be"!==jt[3],silentValue:"pcm-u8"===tt?128:0}},zb=tt=>tt.startsWith("avc1")||tt.startsWith("avc3")?"avc":tt.startsWith("hev1")||tt.startsWith("hvc1")?"hevc":"vp8"===tt?"vp8":tt.startsWith("vp09")?"vp9":tt.startsWith("av01")?"av1":nb.includes(tt)?"prores":"mp3"===tt||"mp4a.69"===tt||"mp4a.6B"===tt||"mp4a.6b"===tt||"mp4a.40.34"===tt?"mp3":tt.startsWith("mp4a.40.")||"mp4a.67"===tt?"aac":"opus"===tt||"Opus"===tt?"opus":"vorbis"===tt?"vorbis":"flac"===tt?"flac":"ac-3"===tt||"ac3"===tt?"ac3":"ec-3"===tt||"eac3"===tt?"eac3":ob.includes(tt)?"dts":"ulaw"===tt?"ulaw":"alaw"===tt?"alaw":ib.test(tt)?tt:"webvtt"===tt?"webvtt":null,lb=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...nb],Bb=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,Yb=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,Nb=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,vb=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,Ob=(tt,jt)=>{if(!tt)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof tt)throw new TypeError("Video chunk metadata must be an object.");if(!tt.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof tt.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof tt.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!lb.some((jt=>tt.decoderConfig.codec.startsWith(jt))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(tt.decoderConfig.codedWidth)||tt.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(tt.decoderConfig.codedHeight)||tt.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==tt.decoderConfig.displayAspectWidth&&(!Number.isInteger(tt.decoderConfig.displayAspectWidth)||tt.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==tt.decoderConfig.displayAspectHeight&&(!Number.isInteger(tt.decoderConfig.displayAspectHeight)||tt.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==tt.decoderConfig.displayAspectWidth!==(void 0!==tt.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==tt.decoderConfig.description&&!kt(tt.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==tt.decoderConfig.colorSpace){const{colorSpace:jt}=tt.decoderConfig;if("object"!==typeof jt)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const bt=Object.keys(Et);if(null!=jt.primaries&&!bt.includes(jt.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${bt.join(", ")}.`);const dt=Object.keys(Ft);if(null!=jt.transfer&&!dt.includes(jt.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${dt.join(", ")}.`);const qt=Object.keys(yt);if(null!=jt.matrix&&!qt.includes(jt.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${qt.join(", ")}.`);if(null!=jt.fullRange&&"boolean"!==typeof jt.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(tt.decoderConfig.codec.startsWith("avc1")||tt.decoderConfig.codec.startsWith("avc3")){if(!Bb.test(tt.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(tt.decoderConfig.codec.startsWith("hev1")||tt.decoderConfig.codec.startsWith("hvc1")){if(!Yb.test(tt.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(tt.decoderConfig.codec.startsWith("vp8")){if("vp8"!==tt.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(tt.decoderConfig.codec.startsWith("vp09")){if(!Nb.test(tt.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(tt.decoderConfig.codec.startsWith("av01")){if(!vb.test(tt.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(nb.some((jt=>tt.decoderConfig.codec.startsWith(jt)))&&!nb.some((jt=>tt.decoderConfig.codec===jt)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${nb.join(", ")}.`);if(null!==jt&&zb(tt.decoderConfig.codec)!==jt)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${tt.decoderConfig.codec}\' does not fit to the track codec \'${jt}\'.`)},Sb=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],Mb=(tt,jt)=>{if(!tt)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof tt)throw new TypeError("Audio chunk metadata must be an object.");if(!tt.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof tt.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof tt.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!Sb.some((jt=>tt.decoderConfig.codec.startsWith(jt))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(tt.decoderConfig.sampleRate)||tt.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(tt.decoderConfig.numberOfChannels)||tt.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==tt.decoderConfig.description&&!kt(tt.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(tt.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==tt.decoderConfig.codec&&"mp4a.6B"!==tt.decoderConfig.codec&&"mp4a.6b"!==tt.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(tt.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(tt.decoderConfig.codec.startsWith("mp3")||tt.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==tt.decoderConfig.codec&&"mp4a.69"!==tt.decoderConfig.codec&&"mp4a.6B"!==tt.decoderConfig.codec&&"mp4a.6b"!==tt.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(tt.decoderConfig.codec.startsWith("opus")){if("opus"!==tt.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(tt.decoderConfig.description&&tt.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(tt.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==tt.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!tt.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(tt.decoderConfig.codec.startsWith("flac")){if("flac"!==tt.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const jt=42;if(!tt.decoderConfig.description||tt.decoderConfig.description.byteLength<jt)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(tt.decoderConfig.codec.startsWith("ac-3")||tt.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==tt.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(tt.decoderConfig.codec.startsWith("ec-3")||tt.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==tt.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(tt.decoderConfig.codec.startsWith("dts")){if(!ob.includes(tt.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${ob.join(", ")}.`)}else if((tt.decoderConfig.codec.startsWith("pcm")||tt.decoderConfig.codec.startsWith("ulaw")||tt.decoderConfig.codec.startsWith("alaw"))&&!Jb.includes(tt.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Jb.join(", ")}).`);if(null!==jt&&zb(tt.decoderConfig.codec)!==jt)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${tt.decoderConfig.codec}\' does not fit to the track codec \'${jt}\'.`)},Hb=tt=>{if(!tt)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof tt)throw new TypeError("Subtitle metadata must be an object.");if(!tt.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof tt.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof tt.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var cb;!function(tt){tt[tt.FrameCount=1]="FrameCount",tt[tt.FileSize=2]="FileSize",tt[tt.Toc=4]="Toc"}(cb||(cb={}));class sb{constructor(tt,jt,bt,dt,qt){this.bytes=tt,this.view=jt,this.offset=bt,this.start=dt,this.end=qt,this.bufferPos=dt-bt}static tempFromBytes(tt){return new sb(tt,ut(tt),0,0,tt.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(tt){this.bufferPos=tt-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(tt){this.bufferPos+=tt}slice(tt){let jt=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-tt;if(tt<this.start||tt+jt>this.end)throw new RangeError("Slicing outside of original slice.");return new sb(this.bytes,this.view,this.offset,tt,tt+jt)}}const mb=(tt,jt)=>{if(tt.filePos<tt.start||tt.filePos+jt>tt.end)throw new RangeError(`Tried reading [${tt.filePos}, ${tt.filePos+jt}), but slice is [${tt.start}, ${tt.end}). This is likely an internal error, please report it alongside the file that caused it.`)},eb=(tt,jt)=>{mb(tt,jt);const bt=tt.bytes.subarray(tt.bufferPos,tt.bufferPos+jt);return tt.bufferPos+=jt,bt};var Ub,Gb;!function(tt){tt[tt.Unsynchronisation=128]="Unsynchronisation",tt[tt.ExtendedHeader=64]="ExtendedHeader",tt[tt.ExperimentalIndicator=32]="ExperimentalIndicator",tt[tt.Footer=16]="Footer"}(Ub||(Ub={})),function(tt){tt[tt.ISO_8859_1=0]="ISO_8859_1",tt[tt.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",tt[tt.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",tt[tt.UTF_8=3]="UTF_8"}(Gb||(Gb={}));class xb{constructor(tt){this.mutex=new ft,this.trackTimestampInfo=new WeakMap,this.output=tt}onTrackClose(tt){}validateTimestamp(tt,jt,bt){let dt=this.trackTimestampInfo.get(tt);if(dt){if(bt&&(dt.maxTimestampBeforeLastKeyPacket=dt.maxTimestamp),null!==dt.maxTimestampBeforeLastKeyPacket&&jt<dt.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${jt}s, but largest timestamp is ${dt.maxTimestampBeforeLastKeyPacket}s.`);dt.maxTimestamp=Math.max(dt.maxTimestamp,jt)}else{if(!bt)throw new Error("First packet must be a key packet.");dt={maxTimestamp:jt,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(tt,dt)}}}const hb=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const Zb=tt=>{const jt=Math.floor(tt/36e5),bt=Math.floor(tt%36e5/6e4),dt=Math.floor(tt%6e4/1e3),qt=tt%1e3;return jt.toString().padStart(2,"0")+":"+bt.toString().padStart(2,"0")+":"+dt.toString().padStart(2,"0")+"."+qt.toString().padStart(3,"0")};class Pb{constructor(tt){this.writer=tt,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(tt){this.helperView.setUint32(0,tt,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(tt){this.helperView.setUint32(0,Math.floor(tt/2**32),!1),this.helperView.setUint32(4,tt,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(tt){for(let jt=0;jt<tt.length;jt++)this.helperView.setUint8(jt%8,tt.charCodeAt(jt)),jt%8===7&&this.writer.write(this.helper);tt.length%8!==0&&this.writer.write(this.helper.subarray(0,tt.length%8))}writeBox(tt){if(this.offsets.set(tt,this.writer.getPos()),tt.contents&&!tt.children)this.writeBoxHeader(tt,tt.size??tt.contents.byteLength+8),this.writer.write(tt.contents);else{const jt=this.writer.getPos();if(this.writeBoxHeader(tt,0),tt.contents&&this.writer.write(tt.contents),tt.children)for(const qt of tt.children)qt&&this.writeBox(qt);const bt=this.writer.getPos(),dt=tt.size??bt-jt;this.writer.seek(jt),this.writeBoxHeader(tt,dt),this.writer.seek(bt)}}writeBoxHeader(tt,jt){this.writeU32(tt.largeSize?1:jt),this.writeAscii(tt.type),tt.largeSize&&this.writeU64(jt)}measureBoxHeader(tt){return 8+(tt.largeSize?8:0)}patchBox(tt){const jt=this.offsets.get(tt);Ht(void 0!==jt);const bt=this.writer.getPos();this.writer.seek(jt),this.writeBox(tt),this.writer.seek(bt)}measureBox(tt){if(tt.contents&&!tt.children){return this.measureBoxHeader(tt)+tt.contents.byteLength}{let jt=this.measureBoxHeader(tt);if(tt.contents&&(jt+=tt.contents.byteLength),tt.children)for(const bt of tt.children)bt&&(jt+=this.measureBox(bt));return jt}}}const ub=new Uint8Array(8),gb=new DataView(ub.buffer),Xb=tt=>[(tt%256+256)%256],Eb=tt=>(gb.setUint16(0,tt,!1),[ub[0],ub[1]]),Fb=tt=>(gb.setInt16(0,tt,!1),[ub[0],ub[1]]),yb=tt=>(gb.setUint32(0,tt,!1),[ub[1],ub[2],ub[3]]),Lb=tt=>(gb.setUint32(0,tt,!1),[ub[0],ub[1],ub[2],ub[3]]),kb=tt=>(gb.setInt32(0,tt,!1),[ub[0],ub[1],ub[2],ub[3]]),fb=tt=>(gb.setUint32(0,Math.floor(tt/2**32),!1),gb.setUint32(4,tt,!1),[ub[0],ub[1],ub[2],ub[3],ub[4],ub[5],ub[6],ub[7]]),wb=tt=>(gb.setInt32(0,Math.floor(tt/2**32),!1),gb.setUint32(4,tt,!1),[ub[0],ub[1],ub[2],ub[3],ub[4],ub[5],ub[6],ub[7]]),Ab=tt=>(gb.setInt16(0,256*tt,!1),[ub[0],ub[1]]),td=tt=>(gb.setInt32(0,65536*tt,!1),[ub[0],ub[1],ub[2],ub[3]]),jd=tt=>(gb.setInt32(0,2**30*tt,!1),[ub[0],ub[1],ub[2],ub[3]]),bd=(tt,jt)=>{const bt=[];let dt=tt;do{let tt=127&dt;dt>>=7,bt.length>0&&(tt|=128),bt.push(tt),void 0!==jt&&jt--}while(dt>0||jt);return bt.reverse()},dd=function(tt){let jt=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const bt=Array(tt.length).fill(null).map(((jt,bt)=>tt.charCodeAt(bt)));return jt&&bt.push(0),bt},qd=tt=>[td(tt[0]),td(tt[1]),jd(tt[2]),td(tt[3]),td(tt[4]),jd(tt[5]),td(tt[6]),td(tt[7]),jd(tt[8])],Kd=(tt,jt,bt)=>({type:tt,contents:jt&&new Uint8Array(jt.flat(10)),children:bt}),Wd=(tt,jt,bt,dt,qt)=>Kd(tt,[Xb(jt),yb(bt),dt??[]],qt),Dd=()=>Kd("styp",[dd("iso5"),Lb(0),dd("iso5"),dd("iso6"),dd("mp41"),dd("cmfc"),dd("dash")]),Qd=(tt,jt)=>{const bt=Math.max(0,tt.minWrittenTimestamp);let dt=Math.max(0,tt.maxWrittenEndTimestamp-bt);return Number.isFinite(dt)||(dt=0),Wd("sidx",1,0,[Lb(1),Lb(hq),fb(Pq(bt,hq)),fb(0),Eb(0),Eb(1),Lb(2147483647&jt),Lb(Pq(dt,hq)),Lb(0)])},Cd=tt=>({type:"mdat",largeSize:tt}),Jd=tt=>Kd("moov",void 0,[Vd(tt.creationTime,tt.trackDatas),...tt.trackDatas.map((jt=>pd(jt,tt.creationTime))),tt.isFragmented?tq(tt.trackDatas):null,Iq(tt)]),Vd=(tt,jt)=>{const bt=Math.max(0,...jt.map((tt=>Math.max(0,Pq(uq(tt),hq)+Pq(tt.startTimestampOffset??0,hq))))),dt=Math.max(0,...jt.map((tt=>tt.track.id)))+1,qt=!xt(tt)||!xt(bt),Kt=qt?fb:Lb;return Wd("mvhd",+qt,0,[Kt(tt),Kt(tt),Lb(hq),Kt(bt),td(1),Ab(1),Array(10).fill(0),qd(st),Array(24).fill(0),Lb(dt)])},pd=(tt,jt)=>{const bt=Zq(tt),dt=null!==tt.startTimestampOffset&&0!==tt.startTimestampOffset;return Kd("trak",void 0,[Id(tt,jt),dt?Td(tt):null,nd(tt,jt),void 0!==bt.name?Kd("udta",void 0,[Kd("name",[...Xt.encode(bt.name)])]):null])},Id=(tt,jt)=>{const bt=Math.max(0,Pq(uq(tt),hq)+Pq(tt.startTimestampOffset??0,hq)),dt=!xt(jt)||!xt(bt),qt=dt?fb:Lb;let Kt;if("video"===tt.type&&tt.track.metadata.transformationMatrix)Kt=tt.track.metadata.transformationMatrix;else if("video"===tt.type){const{rotation:jt,flip:bt}=tt.track.metadata;Kt=((tt,jt,bt)=>{const[dt,qt,,Kt,Wt]=tt,Dt=Math.abs(dt)*jt+Math.abs(Kt)*bt,Qt=Math.abs(qt)*jt+Math.abs(Wt)*bt;return Ut(Ut(et(-jt/2,-bt/2),tt),et(Dt/2,Qt/2))})(Ut(mt(jt??0),[bt?-1:1,0,0,0,1,0,0,0,1]),tt.info.width,tt.info.height)}else Kt=st;let Wt=2;!1!==tt.track.metadata.disposition?.default&&(Wt|=1);const Dt="video"===tt.type?0:"audio"===tt.type?1:"subtitle"===tt.type?2:At(tt);return Wd("tkhd",+dt,Wt,[qt(jt),qt(jt),Lb(tt.track.id),Lb(0),qt(bt),Array(8).fill(0),Eb(0),Eb(Dt),Ab("audio"===tt.type?1:0),Eb(0),qd(Kt),td("video"===tt.type?tt.info.width:0),td("video"===tt.type?tt.info.height:0)])},Td=tt=>{const jt=tt.startTimestampOffset;if(Ht(null!==jt),jt>0){const bt=Pq(jt,hq),dt=Pq(uq(tt),hq),qt=!xt(bt)||!xt(dt),Kt=qt?fb:Lb,Wt=qt?wb:kb;return Kd("edts",void 0,[Wd("elst",qt?1:0,0,[Lb(2),Kt(bt),Wt(-1),td(1),Kt(dt),Wt(0),td(1)])])}{const dt=Pq(-jt,tt.timescale),qt=Math.max(0,Pq(uq(tt),hq)+Pq(jt,hq)),Kt=!((bt=dt)>=-(2**31)&&bt<2**31)||!xt(qt),Wt=Kt?fb:Lb,Dt=Kt?wb:kb;return Kd("edts",void 0,[Wd("elst",Kt?1:0,0,[Lb(1),Wt(qt),Dt(dt),td(1)])])}var bt},nd=(tt,jt)=>Kd("mdia",void 0,[od(tt,jt),Rd(!0,rd[tt.type],id[tt.type]),zd(tt)]),od=(tt,jt)=>{const bt=Pq(uq(tt),tt.timescale),dt=!xt(jt)||!xt(bt),qt=dt?fb:Lb;return Wd("mdhd",+dt,0,[qt(jt),qt(jt),Lb(tt.timescale),qt(bt),Eb(Sq(tt.track.metadata.languageCode??jj)),Eb(0)])},rd={video:"vide",audio:"soun",subtitle:"text"},id={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},Rd=function(tt,jt,bt){let dt=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Wd("hdlr",0,0,[tt?dd("mhlr"):Lb(0),dd(jt),dd(dt),Lb(0),Lb(0),dd(bt,!0)])},zd=tt=>Kd("minf",void 0,[ld[tt.type](),Bd(),vd(tt)]),ld={video:()=>Wd("vmhd",0,1,[Eb(0),Eb(0),Eb(0),Eb(0)]),audio:()=>Wd("smhd",0,0,[Eb(0),Eb(0)]),subtitle:()=>Wd("nmhd",0,0)},Bd=()=>Kd("dinf",void 0,[Yd()]),Yd=()=>Wd("dref",0,0,[Lb(1)],[Nd()]),Nd=()=>Wd("url ",0,1),vd=tt=>{const jt=tt.compositionTimeOffsetTable.length>1||tt.compositionTimeOffsetTable.some((tt=>0!==tt.sampleCompositionTimeOffset));return Kd("stbl",void 0,[Od(tt),Fd(tt),jt?wd(tt):null,jt?Ad(tt):null,Ld(tt),kd(tt),fd(tt),yd(tt)])},Od=tt=>{let jt;if("video"===tt.type)jt=Sd(lq(tt.track.source._codec,tt.info.decoderConfig.codec),tt);else if("audio"===tt.type){const bt=Yq(tt.track.source._codec,tt.info.decoderConfig.codec,tt.muxer.isQuickTime);Ht(bt),jt=md(bt,tt)}else"subtitle"===tt.type&&(jt=Ed(vq[tt.track.source._codec],tt));return Ht(jt),Wd("stsd",0,0,[Lb(1)],[jt])},Sd=(tt,jt)=>Kd(tt,[Array(6).fill(0),Eb(1),Eb(0),Eb(0),Array(12).fill(0),Eb(jt.info.width),Eb(jt.info.height),Lb(4718592),Lb(4718592),Lb(0),Eb(1),Xb(18),dd(vj),Array(13).fill(0),Eb(jt.info.hasAlphaChannel?32:24),Fb(65535)],[Bq[jt.track.source._codec]?.(jt)??null,Hd(jt),Lt(jt.info.decoderConfig.colorSpace)?null:cd(jt),Md(jt)]),Md=tt=>0===tt.avgBitrate&&0===tt.maxBitrate?null:Kd("btrt",[Lb(0),Lb(tt.maxBitrate),Lb(tt.avgBitrate)]),Hd=tt=>tt.info.pixelAspectRatio.num===tt.info.pixelAspectRatio.den?null:Kd("pasp",[Lb(tt.info.pixelAspectRatio.num),Lb(tt.info.pixelAspectRatio.den)]),cd=tt=>{const jt=tt.info.decoderConfig.colorSpace;return Kd("colr",[dd(tt.muxer.isQuickTime?"nclc":"nclx"),Eb(null!=jt?.primaries?Et[jt.primaries]:2),Eb(null!=jt?.transfer?Ft[jt.transfer]:2),Eb(null!=jt?.matrix?yt[jt.matrix]:2),tt.muxer.isQuickTime?[]:Xb((jt?.fullRange?1:0)<<7)])},sd=tt=>{if(!tt.info.decoderConfig)return null;const jt=tt.info.decoderConfig,bt=jt.codec.split("."),dt=Number(bt[1]),qt=Number(bt[2]),Kt=(Number(bt[3])<<4)+((bt[4]?Number(bt[4]):1)<<1)+(bt[8]?Number(bt[8]):Number(jt.colorSpace?.fullRange??0)),Wt=bt[5]?Number(bt[5]):jt.colorSpace?.primaries?Et[jt.colorSpace.primaries]:1,Dt=bt[6]?Number(bt[6]):jt.colorSpace?.transfer?Ft[jt.colorSpace.transfer]:1,Qt=bt[7]?Number(bt[7]):jt.colorSpace?.matrix?yt[jt.colorSpace.matrix]:1;return Wd("vpcC",1,0,[Xb(dt),Xb(qt),Xb(Kt),Xb(Wt),Xb(Dt),Xb(Qt),Eb(0)])},md=(tt,jt)=>{let bt,dt=0,qt=16;const Kt=Jb.includes(jt.track.source._codec);if(Kt){const tt=jt.track.source._codec,{sampleSize:bt}=Rb(tt);qt=8*bt,qt>16&&(dt=1)}if(jt.muxer.isQuickTime&&(dt=1),0===dt)bt=[Array(6).fill(0),Eb(1),Eb(dt),Eb(0),Lb(0),Eb(jt.info.numberOfChannels),Eb(qt),Eb(0),Eb(0),Eb(jt.info.sampleRate<65536?jt.info.sampleRate:0),Eb(0)];else{const tt=Kt?0:-2;bt=[Array(6).fill(0),Eb(1),Eb(dt),Eb(0),Lb(0),Eb(jt.info.numberOfChannels),Eb(Math.min(qt,16)),Fb(tt),Eb(0),Eb(jt.info.sampleRate<65536?jt.info.sampleRate:0),Eb(0),Kt?[Lb(1),Lb(qt/8),Lb(jt.info.numberOfChannels*qt/8)]:[Lb(0),Lb(0),Lb(0)],Lb(2)]}return Kd(tt,bt,[Nq(jt.track.source._codec,jt.muxer.isQuickTime)?.(jt)??null,Md(jt)])},ed=tt=>{let jt;switch(tt.track.source._codec){case"aac":jt=64;break;case"mp3":jt=107;break;case"vorbis":jt=221;break;default:throw new Error(`Unhandled audio codec: ${tt.track.source._codec}`)}let bt=[...Xb(jt),...Xb(21),...yb(0),...Lb(tt.maxBitrate),...Lb(tt.avgBitrate)];if(tt.info.decoderConfig.description){const jt=Pt(tt.info.decoderConfig.description);bt=[...bt,...Xb(5),...bd(jt.byteLength),...jt]}return bt=[...Eb(1),...Xb(0),...Xb(4),...bd(bt.length),...bt,...Xb(6),...Xb(1),...Xb(2)],bt=[...Xb(3),...bd(bt.length),...bt],Wd("esds",0,0,bt)},Ud=tt=>Kd("wave",void 0,[Gd(tt),xd(tt),Kd("\\0\\0\\0\\0")]),Gd=tt=>Kd("frma",[dd(Yq(tt.track.source._codec,tt.info.decoderConfig.codec,tt.muxer.isQuickTime))]),xd=tt=>{const{littleEndian:jt}=Rb(tt.track.source._codec);return Kd("enda",[Eb(+jt)])},hd=tt=>{let jt=tt.info.numberOfChannels,bt=3840,dt=tt.info.sampleRate,qt=0,Kt=0,Wt=new Uint8Array(0);const Dt=tt.info.decoderConfig?.description;if(Dt){Ht(Dt.byteLength>=18);const tt=Pt(Dt),Qt=Lj(tt);jt=Qt.outputChannelCount,bt=Qt.preSkip,dt=Qt.inputSampleRate,qt=Qt.outputGain,Kt=Qt.channelMappingFamily,Qt.channelMappingTable&&(Wt=Qt.channelMappingTable)}return Kd("dOps",[Xb(0),Xb(jt),Eb(bt),Lb(dt),Fb(qt),Xb(Kt),...Wt])},Zd=tt=>{const jt=tt.info.decoderConfig?.description;Ht(jt);const bt=Pt(jt);return Wd("dfLa",0,0,[...bt.subarray(4)])},Pd=tt=>{const{littleEndian:jt,sampleSize:bt}=Rb(tt.track.source._codec);return Wd("pcmC",0,0,[Xb(+jt),Xb(8*bt)])},ud=tt=>{Ht(tt.info.primingPacket);const jt=(tt=>{if(tt.length<7)return null;if(11!==tt[0]||119!==tt[1])return null;const jt=new Tj(tt);jt.skipBits(16),jt.skipBits(16);const bt=jt.readBits(2);if(3===bt)return null;const dt=jt.readBits(6),qt=jt.readBits(5);if(qt>8)return null;const Kt=jt.readBits(3),Wt=jt.readBits(3);return 0!==(1&Wt)&&1!==Wt&&jt.skipBits(2),0!==(4&Wt)&&jt.skipBits(2),2===Wt&&jt.skipBits(2),{fscod:bt,bsid:qt,bsmod:Kt,acmod:Wt,lfeon:jt.readBits(1),bitRateCode:Math.floor(dt/2)}})(tt.info.primingPacket.data);if(!jt)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const bt=new Uint8Array(3),dt=new Tj(bt);return dt.writeBits(2,jt.fscod),dt.writeBits(5,jt.bsid),dt.writeBits(3,jt.bsmod),dt.writeBits(3,jt.acmod),dt.writeBits(1,jt.lfeon),dt.writeBits(5,jt.bitRateCode),dt.writeBits(5,0),Kd("dac3",[...bt])},gd=tt=>{Ht(tt.info.primingPacket);const jt=(tt=>{if(tt.length<6)return null;if(11!==tt[0]||119!==tt[1])return null;const jt=new Tj(tt);jt.skipBits(16);const bt=jt.readBits(2);if(jt.skipBits(3),0!==bt&&2!==bt)return null;const dt=jt.readBits(11),qt=jt.readBits(2);let Kt,Wt=0;3===qt?(Wt=jt.readBits(2),Kt=3):Kt=jt.readBits(2);const Dt=jt.readBits(3),Qt=jt.readBits(1),Ct=jt.readBits(5);if(Ct<11||Ct>16)return null;const Jt=fj[Kt];let Vt;return Vt=qt<3?Yj[qt]/1e3:Nj[Wt]/1e3,{dataRate:Math.round((dt+1)*Vt/(16*Jt)),substreams:[{fscod:qt,fscod2:Wt,bsid:Ct,bsmod:0,acmod:Dt,lfeon:Qt,numDepSub:0,chanLoc:0}]}})(tt.info.primingPacket.data);if(!jt)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let bt=16;for(const Wt of jt.substreams)bt+=23,Wt.numDepSub>0?bt+=9:bt+=1;const dt=Math.ceil(bt/8),qt=new Uint8Array(dt),Kt=new Tj(qt);Kt.writeBits(13,jt.dataRate),Kt.writeBits(3,jt.substreams.length-1);for(const Wt of jt.substreams)Kt.writeBits(2,Wt.fscod),Kt.writeBits(5,Wt.bsid),Kt.writeBits(1,0),Kt.writeBits(1,0),Kt.writeBits(3,Wt.bsmod),Kt.writeBits(3,Wt.acmod),Kt.writeBits(1,Wt.lfeon),Kt.writeBits(3,0),Kt.writeBits(4,Wt.numDepSub),Wt.numDepSub>0?Kt.writeBits(9,Wt.chanLoc):Kt.writeBits(1,0);return Kd("dec3",[...qt])},Xd=tt=>{Ht(tt.info.primingPacket);const jt=Wb(tt.info.primingPacket.data);if(!jt)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Kd("ddts",[...Qb(jt)])},Ed=(tt,jt)=>Kd(tt,[Array(6).fill(0),Eb(1)],[Oq[jt.track.source._codec](jt),Md(jt)]),Fd=tt=>Wd("stts",0,0,[Lb(tt.timeToSampleTable.length),tt.timeToSampleTable.map((tt=>[Lb(tt.sampleCount),Lb(tt.sampleDelta)]))]),yd=tt=>{if(tt.samples.every((tt=>"key"===tt.type)))return null;const jt=[...tt.samples.entries()].filter((tt=>{let[,jt]=tt;return"key"===jt.type}));return Wd("stss",0,0,[Lb(jt.length),jt.map((tt=>{let[jt]=tt;return Lb(jt+1)}))])},Ld=tt=>Wd("stsc",0,0,[Lb(tt.compactlyCodedChunkTable.length),tt.compactlyCodedChunkTable.map((tt=>[Lb(tt.firstChunk),Lb(tt.samplesPerChunk),Lb(1)]))]),kd=tt=>{if("audio"===tt.type&&tt.info.requiresPcmTransformation){const{sampleSize:jt}=Rb(tt.track.source._codec);return Wd("stsz",0,0,[Lb(jt*tt.info.numberOfChannels),Lb(tt.samples.reduce(((jt,bt)=>jt+Pq(bt.duration,tt.timescale)),0))])}return Wd("stsz",0,0,[Lb(0),Lb(tt.samples.length),tt.samples.map((tt=>Lb(tt.size)))])},fd=tt=>tt.finalizedChunks.length>0&&Gt(tt.finalizedChunks).offset>=2**32?Wd("co64",0,0,[Lb(tt.finalizedChunks.length),tt.finalizedChunks.map((tt=>fb(tt.offset)))]):Wd("stco",0,0,[Lb(tt.finalizedChunks.length),tt.finalizedChunks.map((tt=>Lb(tt.offset)))]),wd=tt=>Wd("ctts",1,0,[Lb(tt.compositionTimeOffsetTable.length),tt.compositionTimeOffsetTable.map((tt=>[Lb(tt.sampleCount),kb(tt.sampleCompositionTimeOffset)]))]),Ad=tt=>{let jt=1/0,bt=-1/0,dt=1/0,qt=-1/0;Ht(tt.compositionTimeOffsetTable.length>0),Ht(tt.samples.length>0);for(let Wt=0;Wt<tt.compositionTimeOffsetTable.length;Wt++){const dt=tt.compositionTimeOffsetTable[Wt];jt=Math.min(jt,dt.sampleCompositionTimeOffset),bt=Math.max(bt,dt.sampleCompositionTimeOffset)}for(let Wt=0;Wt<tt.samples.length;Wt++){const jt=tt.samples[Wt];dt=Math.min(dt,Pq(jt.timestamp,tt.timescale)),qt=Math.max(qt,Pq(jt.timestamp+jt.duration,tt.timescale))}const Kt=Math.max(-jt,0);return qt>=2**31?null:Wd("cslg",0,0,[kb(Kt),kb(jt),kb(bt),kb(dt),kb(qt)])},tq=tt=>Kd("mvex",void 0,tt.map(jq)),jq=tt=>Wd("trex",0,0,[Lb(tt.track.id),Lb(1),Lb(0),Lb(0),Lb(0)]),bq=(tt,jt)=>Kd("moof",void 0,[dq(tt),...jt.map(Kq)]),dq=tt=>Wd("mfhd",0,0,[Lb(tt)]),qq=tt=>{let jt=0,bt=0;const dt="delta"===tt.type;return bt|=+dt,jt|=dt?1:2,jt<<24|bt<<16},Kq=tt=>Kd("traf",void 0,[Wq(tt),Dq(tt),aq(tt)]),Wq=tt=>{Ht(tt.currentChunk);let jt=0;jt|=8,jt|=16,jt|=32,jt|=131072;const bt=tt.currentChunk.samples[1]??tt.currentChunk.samples[0],dt={duration:bt.timescaleUnitsToNextSample,size:bt.size,flags:qq(bt)};return Wd("tfhd",0,131128,[Lb(tt.track.id),Lb(dt.duration),Lb(dt.size),Lb(dt.flags)])},Dq=tt=>(Ht(tt.currentChunk),Wd("tfdt",1,0,[fb(Pq(tt.currentChunk.startTimestamp,tt.timescale))])),aq=tt=>{Ht(tt.currentChunk);const jt=tt.currentChunk.samples.map((tt=>tt.timescaleUnitsToNextSample)),bt=tt.currentChunk.samples.map((tt=>tt.size)),dt=tt.currentChunk.samples.map(qq),qt=tt.currentChunk.samples.map((jt=>Pq(jt.timestamp-jt.decodeTimestamp,tt.timescale))),Kt=new Set(jt),Wt=new Set(bt),Dt=new Set(dt),Qt=new Set(qt),Ct=2===Dt.size&&dt[0]!==dt[1],Jt=Kt.size>1,Vt=Wt.size>1,pt=!Ct&&Dt.size>1,It=Qt.size>1||[...Qt].some((tt=>0!==tt));let Tt=0;return Tt|=1,Tt|=4*+Ct,Tt|=256*+Jt,Tt|=512*+Vt,Tt|=1024*+pt,Tt|=2048*+It,Wd("trun",1,Tt,[Lb(tt.currentChunk.samples.length),Lb(tt.currentChunk.offset-tt.currentChunk.moofOffset||0),Ct?Lb(dt[0]):[],tt.currentChunk.samples.map(((tt,Kt)=>[Jt?Lb(jt[Kt]):[],Vt?Lb(bt[Kt]):[],pt?Lb(dt[Kt]):[],It?kb(qt[Kt]):[]]))])},Qq=tt=>Wd("tfra",1,0,[Lb(tt.track.id),Lb(63),Lb(tt.finalizedChunks.length),tt.finalizedChunks.map((jt=>[fb(Pq(jt.samples[0].timestamp,tt.timescale)),fb(jt.moofOffset),Lb(jt.trafIndex+1),Lb(1),Lb(1)]))]),Cq=()=>Wd("mfro",0,0,[Lb(0)]),Jq=()=>Kd("vtte"),Vq=(tt,jt,bt,dt,qt)=>Kd("vttc",void 0,[null!==qt?Kd("vsid",[kb(qt)]):null,null!==bt?Kd("iden",[...Xt.encode(bt)]):null,null!==jt?Kd("ctim",[...Xt.encode(Zb(jt))]):null,null!==dt?Kd("sttg",[...Xt.encode(dt)]):null,Kd("payl",[...Xt.encode(tt)])]),pq=tt=>Kd("vtta",[...Xt.encode(tt)]),Iq=tt=>{const jt=[],bt=tt.format._options.metadataFormat??"auto",dt=tt.output._metadataTags;if("mdir"===bt||"auto"===bt&&!tt.isQuickTime){const tt=iq(dt);tt&&jt.push(tt)}else if("mdta"===bt){const tt=Rq(dt);tt&&jt.push(tt)}else("udta"===bt||"auto"===bt&&tt.isQuickTime)&&Tq(jt,tt.output._metadataTags);return 0===jt.length?null:Kd("udta",void 0,jt)},Tq=(tt,jt)=>{for(const{key:bt,value:dt}of Dj(jt))switch(bt){case"title":tt.push(nq("\\xa9nam",dt));break;case"description":tt.push(nq("\\xa9des",dt));break;case"artist":tt.push(nq("\\xa9ART",dt));break;case"album":tt.push(nq("\\xa9alb",dt));break;case"albumArtist":tt.push(nq("albr",dt));break;case"genre":tt.push(nq("\\xa9gen",dt));break;case"date":tt.push(nq("\\xa9day",dt.toISOString().slice(0,10)));break;case"comment":tt.push(nq("\\xa9cmt",dt));break;case"lyrics":tt.push(nq("\\xa9lyr",dt));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:At(bt)}if(jt.raw)for(const bt in jt.raw){const dt=jt.raw[bt];null==dt||4!==bt.length||tt.some((tt=>tt.type===bt))||("string"===typeof dt?tt.push(nq(bt,dt)):dt instanceof Uint8Array&&tt.push(Kd(bt,Array.from(dt))))}},nq=(tt,jt)=>{const bt=Xt.encode(jt);return Kd(tt,[Eb(bt.length),Eb(Sq("und")),Array.from(bt)])},oq={"image/jpeg":13,"image/png":14,"image/bmp":27},rq=(tt,jt)=>{const bt=[];for(const{key:dt,value:qt}of Dj(tt))switch(dt){case"title":bt.push({key:jt?"title":"\\xa9nam",value:zq(qt)});break;case"description":bt.push({key:jt?"description":"\\xa9des",value:zq(qt)});break;case"artist":bt.push({key:jt?"artist":"\\xa9ART",value:zq(qt)});break;case"album":bt.push({key:jt?"album":"\\xa9alb",value:zq(qt)});break;case"albumArtist":bt.push({key:jt?"album_artist":"aART",value:zq(qt)});break;case"comment":bt.push({key:jt?"comment":"\\xa9cmt",value:zq(qt)});break;case"genre":bt.push({key:jt?"genre":"\\xa9gen",value:zq(qt)});break;case"beatsPerMinute":jt||bt.push({key:"tmpo",value:Kd("data",[Lb(21),Lb(0),Eb(qt)])});break;case"lyrics":bt.push({key:jt?"lyrics":"\\xa9lyr",value:zq(qt)});break;case"date":bt.push({key:jt?"date":"\\xa9day",value:zq(qt.toISOString().slice(0,10))});break;case"images":for(const tt of qt)"coverFront"===tt.kind&&bt.push({key:"covr",value:Kd("data",[Lb(oq[tt.mimeType]??0),Lb(0),Array.from(tt.data)])});break;case"trackNumber":if(jt){const jt=void 0!==tt.tracksTotal?`${qt}/${tt.tracksTotal}`:qt.toString();bt.push({key:"track",value:zq(jt)})}else bt.push({key:"trkn",value:Kd("data",[Lb(0),Lb(0),Eb(0),Eb(qt),Eb(tt.tracksTotal??0),Eb(0)])});break;case"discNumber":jt||bt.push({key:"disc",value:Kd("data",[Lb(0),Lb(0),Eb(0),Eb(qt),Eb(tt.discsTotal??0),Eb(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:At(dt)}if(tt.raw)for(const dt in tt.raw){const qt=tt.raw[dt];null==qt||!jt&&4!==dt.length||bt.some((tt=>tt.key===dt))||("string"===typeof qt?bt.push({key:dt,value:zq(qt)}):qt instanceof Uint8Array?bt.push({key:dt,value:Kd("data",[Lb(0),Lb(0),Array.from(qt)])}):qt instanceof pj&&bt.push({key:dt,value:Kd("data",[Lb(oq[qt.mimeType]??0),Lb(0),Array.from(qt.data)])}))}return bt},iq=tt=>{const jt=rq(tt,!1);return 0===jt.length?null:Wd("meta",0,0,void 0,[Rd(!1,"mdir","","appl"),Kd("ilst",void 0,jt.map((tt=>Kd(tt.key,void 0,[tt.value]))))])},Rq=tt=>{const jt=rq(tt,!0);return 0===jt.length?null:Kd("meta",void 0,[Rd(!1,"mdta",""),Wd("keys",0,0,[Lb(jt.length)],jt.map((tt=>Kd("mdta",[...Xt.encode(tt.key)])))),Kd("ilst",void 0,jt.map(((tt,jt)=>{const bt=String.fromCharCode(...Lb(jt+1));return Kd(bt,void 0,[tt.value])})))])},zq=tt=>Kd("data",[Lb(1),Lb(0),...Xt.encode(tt)]),lq=(tt,jt)=>{switch(tt){case"avc":return jt.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return jt}},Bq={avc:tt=>tt.info.decoderConfig&&Kd("avcC",[...Pt(tt.info.decoderConfig.description)]),hevc:tt=>tt.info.decoderConfig&&Kd("hvcC",[...Pt(tt.info.decoderConfig.description)]),vp8:sd,vp9:sd,av1:tt=>Kd("av1C",rb(tt.info.decoderConfig.codec)),prores:null},Yq=(tt,jt,bt)=>{switch(tt){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return jt}if(bt)switch(tt){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(tt){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},Nq=(tt,jt)=>{switch(tt){case"aac":case"mp3":case"vorbis":return ed;case"opus":return hd;case"flac":return Zd;case"ac3":return ud;case"eac3":return gd;case"dts":return Xd}if(jt)switch(tt){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Ud}else switch(tt){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Pd}return null},vq={webvtt:"wvtt"},Oq={webvtt:tt=>Kd("vttC",[...Xt.encode(tt.info.config.description)])},Sq=tt=>{Ht(3===tt.length);let jt=0;for(let bt=0;bt<3;bt++)jt<<=5,jt+=tt.charCodeAt(bt)-96;return jt};class Mq{constructor(tt,jt){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,tt._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=tt,tt._setMonotonicity(jt),tt._writerAcquired=!0}start(){Ht(!this.started),this.target._start(),this.started=!0}write(tt){Ht(this.started&&!this.finalized),this.maybeTrackWrites(tt),this.target._write(tt,this.pos),this.pos+=tt.byteLength}seek(tt){this.pos=tt}getPos(){return this.pos}async flush(){return Ht(this.started&&!this.finalized),this.target._flush()}async finalize(){Ht(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(tt){if(!this.trackedWrites)return;let jt=this.getPos();if(jt<this.trackedStart){if(jt+tt.byteLength<=this.trackedStart)return;tt=tt.subarray(this.trackedStart-jt),jt=0}const bt=jt+tt.byteLength-this.trackedStart;let dt=this.trackedWrites.byteLength;for(;dt<bt;)dt*=2;if(dt!==this.trackedWrites.byteLength){const tt=new Uint8Array(dt);tt.set(this.trackedWrites,0),this.trackedWrites=tt}this.trackedWrites.set(tt,jt-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,jt+tt.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const tt={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,tt}}bt(9);class Hq extends Jj{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(tt){!1!==this._monotonicity&&(this._monotonicity=tt)}_dispatchWrite(tt,jt){this.onwrite?.(tt,jt),this._emit("write",{start:tt,end:jt})}slice(tt){if(!Number.isInteger(tt)||tt<0)throw new TypeError("offset must be a non-negative integer.");return new Uq(this,tt)}}const cq=65536,sq=2**32;class mq extends Hq{constructor(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!tt||"object"!==typeof tt)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==tt.onFinalize&&"function"!==typeof tt.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=tt,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(cq,{maxByteLength:sq})}catch{this._buffer=new ArrayBuffer(cq),this._supportsResize=!1}else this._buffer=new ArrayBuffer(cq);this._bytes=new Uint8Array(this._buffer)}_ensureSize(tt){let jt=this._buffer.byteLength;for(;jt<tt;)jt*=2;if(jt!==this._buffer.byteLength){if(jt>sq)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(jt);else{const tt=new ArrayBuffer(jt),bt=new Uint8Array(tt);bt.set(this._bytes,0),this._buffer=tt,this._bytes=bt}}}_start(){}_write(tt,jt){this._ensureSize(jt+tt.byteLength),this._bytes.set(tt,jt),this._maxPos=Math.max(this._maxPos,jt+tt.byteLength),this._dispatchWrite(jt,jt+tt.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(tt,jt){return this._bytes.slice(tt,jt)}}class eq extends Hq{_start(){}_write(tt,jt){this._dispatchWrite(jt,jt+tt.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class Uq extends Hq{constructor(tt,jt){super(),this._baseTarget=tt,this._offset=jt}_start(){}_write(tt,jt){this._baseTarget._write(tt,this._offset+jt),this._dispatchWrite(jt,jt+tt.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(tt){super._setMonotonicity(tt),this._baseTarget._setMonotonicity(tt)}}class Gq{constructor(tt,jt){if(this.rootPath=tt,this.getTarget=jt,"string"!==typeof tt)throw new TypeError("rootPath must be a string.");if("function"!==typeof jt)throw new TypeError("getTarget must be a function.")}}const xq=tt=>{const jt=tt.filePos,bt=eb(tt,9),dt=new Tj(bt);if(4095!==dt.readBits(12))return null;dt.skipBits(1);if(0!==dt.readBits(2))return null;const qt=dt.readBits(1),Kt=dt.readBits(2)+1,Wt=dt.readBits(4);if(15===Wt)return null;dt.skipBits(1);const Dt=dt.readBits(3);if(0===Dt)throw new Error("ADTS frames with channel configuration 0 are not supported.");dt.skipBits(1),dt.skipBits(1),dt.skipBits(1),dt.skipBits(1);const Qt=dt.readBits(13);dt.skipBits(11);const Ct=dt.readBits(2)+1;if(1!==Ct)throw new Error("ADTS frames with more than one AAC frame are not supported.");let Jt=null;return 1===qt?tt.filePos-=2:Jt=dt.readBits(16),{objectType:Kt,samplingFrequencyIndex:Wt,channelConfiguration:Dt,frameLength:Qt,numberOfAacFrames:Ct,crcCheck:Jt,startPos:jt}},hq=57600,Zq=tt=>{const jt={},bt=tt.track;return void 0!==bt.metadata.name&&(jt.name=bt.metadata.name),jt},Pq=function(tt,jt){const bt=tt*jt;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(bt):bt},uq=tt=>{if(0===tt.samples.length)return 0;let jt=1/0,bt=-1/0;for(let dt=0;dt<tt.samples.length;dt++){const qt=tt.samples[dt];qt.timestamp<jt&&(jt=qt.timestamp),qt.timestamp+qt.duration>bt&&(bt=qt.timestamp+qt.duration)}return jt===1/0?0:bt-jt};class gq extends xb{constructor(tt,jt){super(tt),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new mq,this.auxWriter=new Mq(this.auxTarget,!1),this.auxBoxWriter=new Pb(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=wt(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=jt,this.formatOptions={...jt._options},this.isQuickTime=jt instanceof pK,this.isCmaf=jt instanceof VK,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(jt instanceof VK?1/0:1),this.auxWriter.start()}async start(){const tt=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((tt=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:tt instanceof mq)),this.boxWriter=new Pb(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof mq&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const tt=await this.output._getInitTarget(),jt=new Mq(tt,!0);jt.start(),this.initWriter=jt,this.initBoxWriter=new Pb(jt)}const jt=this.output.tracks.some((tt=>tt.isVideoTrack()&&"avc"===tt.source._codec));{const tt=this.initBoxWriter??this.boxWriter;if(Ht(tt),this.formatOptions.onFtyp&&tt.writer.startTrackingWrites(),tt.writeBox((tt=>{const jt=512;return tt.isQuickTime?Kd("ftyp",[dd("qt  "),Lb(jt),dd("qt  ")]):tt.fragmented?tt.cmaf?Kd("ftyp",[dd("iso5"),Lb(jt),dd("iso5"),dd("iso6"),dd("mp41"),dd("cmfc"),dd("dash")]):Kd("ftyp",[dd("iso5"),Lb(jt),dd("iso5"),dd("iso6"),dd("mp41")]):Kd("ftyp",[dd("isom"),Lb(jt),dd("isom"),tt.holdsAvc?dd("avc1"):[],dd("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:jt,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:jt,start:bt}=tt.writer.stopTrackingWrites();this.formatOptions.onFtyp(jt,bt)}this.ftypSize=tt.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const bt of this.output.tracks)if(void 0===bt.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(Ht(this.writer),Ht(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Cd(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const bt of this.output.tracks)bt.isVideoTrack()&&bt.metadata.decoderConfig?this.getVideoTrackData(bt,bt.metadata.primingPacket??null,{decoderConfig:bt.metadata.decoderConfig}):bt.isAudioTrack()&&bt.metadata.decoderConfig&&this.getAudioTrackData(bt,bt.metadata.primingPacket??null,{decoderConfig:bt.metadata.decoderConfig});tt()}allTracksAreKnown(){for(const tt of this.output.tracks)if(!tt.source._closed&&!this.trackDatas.some((jt=>jt.track===tt)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const tt=this.trackDatas.map((tt=>{if("video"===tt.type)return tt.info.decoderConfig.codec;if("audio"===tt.type)return tt.info.decoderConfig.codec;return{webvtt:"wvtt"}[tt.track.source._codec]}));return(tt=>{let jt=(tt.hasVideo?"video/":tt.hasAudio?"audio/":"application/")+(tt.isQuickTime?"quicktime":"mp4");tt.codecStrings.length>0&&(jt+=`; codecs="${[...new Set(tt.codecStrings)].join(", ")}"`);return jt})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((tt=>"video"===tt.type)),hasAudio:this.trackDatas.some((tt=>"audio"===tt.type)),codecStrings:tt})}getVideoTrackData(tt,jt,bt){const dt=this.trackDatas.find((jt=>jt.track===tt));if(dt)return dt;Ob(bt,tt.source._codec),Ht(bt),Ht(bt.decoderConfig);const qt={...bt.decoderConfig};Ht(void 0!==qt.codedWidth),Ht(void 0!==qt.codedHeight);let Kt=!1;if("avc"!==tt.source._codec||qt.description){if("hevc"===tt.source._codec&&!qt.description){if(!jt)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const tt=hj(jt.data);if(!tt)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");qt.description=(tt=>{const jt=[];jt.push(tt.configurationVersion),jt.push((3&tt.generalProfileSpace)<<6|(1&tt.generalTierFlag)<<5|31&tt.generalProfileIdc),jt.push(tt.generalProfileCompatibilityFlags>>>24&255),jt.push(tt.generalProfileCompatibilityFlags>>>16&255),jt.push(tt.generalProfileCompatibilityFlags>>>8&255),jt.push(255&tt.generalProfileCompatibilityFlags),jt.push(...tt.generalConstraintIndicatorFlags),jt.push(255&tt.generalLevelIdc),jt.push(240|tt.minSpatialSegmentationIdc>>8&15),jt.push(255&tt.minSpatialSegmentationIdc),jt.push(252|3&tt.parallelismType),jt.push(252|3&tt.chromaFormatIdc),jt.push(248|7&tt.bitDepthLumaMinus8),jt.push(248|7&tt.bitDepthChromaMinus8),jt.push(tt.avgFrameRate>>8&255),jt.push(255&tt.avgFrameRate),jt.push((3&tt.constantFrameRate)<<6|(7&tt.numTemporalLayers)<<3|(1&tt.temporalIdNested)<<2|3&tt.lengthSizeMinusOne),jt.push(255&tt.arrays.length);for(const bt of tt.arrays){jt.push((1&bt.arrayCompleteness)<<7|63&bt.nalUnitType),jt.push(bt.nalUnits.length>>8&255),jt.push(255&bt.nalUnits.length);for(const tt of bt.nalUnits){jt.push(tt.length>>8&255),jt.push(255&tt.length);for(let bt=0;bt<tt.length;bt++)jt.push(tt[bt])}}return new Uint8Array(jt)})(tt),Kt=!0}}else{if(!jt)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const tt=mj(jt.data);if(!tt)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");qt.description=(tt=>{const jt=[];jt.push(tt.configurationVersion),jt.push(tt.avcProfileIndication),jt.push(tt.profileCompatibility),jt.push(tt.avcLevelIndication),jt.push(252|3&tt.lengthSizeMinusOne),jt.push(224|31&tt.sequenceParameterSets.length);for(const bt of tt.sequenceParameterSets){const tt=bt.byteLength;jt.push(tt>>8),jt.push(255&tt);for(let dt=0;dt<tt;dt++)jt.push(bt[dt])}jt.push(tt.pictureParameterSets.length);for(const bt of tt.pictureParameterSets){const tt=bt.byteLength;jt.push(tt>>8),jt.push(255&tt);for(let dt=0;dt<tt;dt++)jt.push(bt[dt])}if((100===tt.avcProfileIndication||110===tt.avcProfileIndication||122===tt.avcProfileIndication||144===tt.avcProfileIndication)&&null!==tt.chromaFormat){Ht(null!==tt.bitDepthLumaMinus8),Ht(null!==tt.bitDepthChromaMinus8),Ht(null!==tt.sequenceParameterSetExt),jt.push(252|3&tt.chromaFormat),jt.push(248|7&tt.bitDepthLumaMinus8),jt.push(248|7&tt.bitDepthChromaMinus8),jt.push(tt.sequenceParameterSetExt.length);for(const bt of tt.sequenceParameterSetExt){const tt=bt.byteLength;jt.push(tt>>8),jt.push(255&tt);for(let dt=0;dt<tt;dt++)jt.push(bt[dt])}}return new Uint8Array(jt)})(tt),Kt=!0}const Wt=((tt,jt)=>{const bt=tt<0?-1:1;let dt=0,qt=1,Kt=1,Wt=0,Dt=tt=Math.abs(tt);for(;;){const tt=Math.floor(Dt),Qt=tt*Kt+dt,Ct=tt*Wt+qt;if(Ct>jt)return{num:bt*Kt,den:Wt};if(dt=Kt,qt=Wt,Kt=Qt,Wt=Ct,Dt=1/(Dt-tt),!isFinite(Dt))break}return{num:bt*Kt,den:Wt}})(1/(tt.metadata.frameRate??hq),1e6).den,Dt=qt.displayAspectWidth,Qt=qt.displayAspectHeight,Ct=void 0===Dt||void 0===Qt?{num:1,den:1}:Qj({num:Dt*qt.codedHeight,den:Qt*qt.codedWidth}),Jt="ap4h"===qt.codec||"ap4x"===qt.codec,Vt={muxer:this,track:tt,type:"video",info:{width:qt.codedWidth,height:qt.codedHeight,pixelAspectRatio:Ct,decoderConfig:qt,requiresAnnexBTransformation:Kt,hasAlphaChannel:Jt},timescale:Wt,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:tt.source._nominalBitrate??tt.metadata.averageBitrate??0,maxBitrate:tt.source._nominalBitrate??tt.metadata.bitrate??0};return this.trackDatas.push(Vt),this.trackDatas.sort(((tt,jt)=>tt.track.id-jt.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Vt}getAudioTrackData(tt,jt,bt){const dt=this.trackDatas.find((jt=>jt.track===tt));if(dt)return dt;Mb(bt,tt.source._codec),Ht(bt),Ht(bt.decoderConfig);const qt={...bt.decoderConfig};let Kt=!1;if("aac"===tt.source._codec&&!qt.description){if(!jt)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const tt=xq(sb.tempFromBytes(jt.data));if(!tt)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const bt=nj[tt.samplingFrequencyIndex],dt=oj[tt.channelConfiguration];if(void 0===bt||void 0===dt)throw new Error("Invalid ADTS frame header.");qt.description=rj({objectType:tt.objectType,outputSampleRate:bt,outputNumberOfChannels:dt}),Kt=!0}if(!jt){if("ac3"===tt.source._codec||"eac3"===tt.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===tt.source._codec)throw new Error("DTS requires a priming packet.")}const Wt={muxer:this,track:tt,type:"audio",info:{numberOfChannels:bt.decoderConfig.numberOfChannels,sampleRate:bt.decoderConfig.sampleRate,decoderConfig:qt,requiresPcmTransformation:!this.isFragmented&&Jb.includes(tt.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:Kt,primingPacket:jt},timescale:qt.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:tt.source._nominalBitrate??tt.metadata.averageBitrate??0,maxBitrate:tt.source._nominalBitrate??tt.metadata.bitrate??0};return this.trackDatas.push(Wt),this.trackDatas.sort(((tt,jt)=>tt.track.id-jt.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Wt}getSubtitleTrackData(tt,jt){const bt=this.trackDatas.find((jt=>jt.track===tt));if(bt)return bt;Hb(jt),Ht(jt),Ht(jt.config);const dt={muxer:this,track:tt,type:"subtitle",info:{config:jt.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:tt.source._nominalBitrate??tt.metadata.averageBitrate??0,maxBitrate:tt.source._nominalBitrate??tt.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(dt),this.trackDatas.sort(((tt,jt)=>tt.track.id-jt.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),dt}async addEncodedVideoPacket(tt,jt,bt){const dt=await this.mutex.acquire();try{const dt=this.getVideoTrackData(tt,jt,bt);let qt=jt.data;if(dt.info.requiresAnnexBTransformation){const tt=[...Mj(qt)].map((tt=>qt.subarray(tt.offset,tt.offset+tt.length)));if(0===tt.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");qt=sj(tt,4)}this.validateTimestamp(dt.track,jt.timestamp,"key"===jt.type);const Kt=this.createSampleForTrack(dt,qt,jt.timestamp,jt.duration,jt.type);await this.registerSample(dt,Kt)}finally{dt()}}async addEncodedAudioPacket(tt,jt,bt){const dt=await this.mutex.acquire();try{const dt=this.getAudioTrackData(tt,jt,bt);let qt=jt.data;if(dt.info.requiresAdtsStripping){const tt=xq(sb.tempFromBytes(qt));if(!tt)throw new Error("Expected ADTS frame, didn\'t get one.");const jt=null===tt.crcCheck?7:9;qt=qt.subarray(jt)}this.validateTimestamp(dt.track,jt.timestamp,"key"===jt.type);let Kt=jt.timestamp,Wt=jt.duration;if(dt.info.requiresPcmTransformation){const tt=Rb(dt.info.decoderConfig.codec).sampleSize*dt.info.numberOfChannels;if(Wt=qt.byteLength/tt/dt.info.sampleRate,null!==dt.info.expectedNextPcmPacketTimestamp){const tt=Kt-dt.info.expectedNextPcmPacketTimestamp;if(tt<.01)Kt=dt.info.expectedNextPcmPacketTimestamp;else{const jt=await this.padWithSilence(dt,dt.info.expectedNextPcmPacketTimestamp,tt);Kt=dt.info.expectedNextPcmPacketTimestamp+jt}}dt.info.expectedNextPcmPacketTimestamp=Kt+Wt}const Dt=this.createSampleForTrack(dt,qt,Kt,Wt,jt.type);await this.registerSample(dt,Dt)}finally{dt()}}async padWithSilence(tt,jt,bt){const dt=Pq(bt,tt.timescale);if(bt=dt/tt.timescale,dt>0){const{sampleSize:qt,silentValue:Kt}=Rb(tt.info.decoderConfig.codec),Wt=dt*tt.info.numberOfChannels,Dt=new Uint8Array(qt*Wt).fill(Kt),Qt=this.createSampleForTrack(tt,new Uint8Array(Dt.buffer),jt,bt,"key");await this.registerSample(tt,Qt)}return bt}async addSubtitleCue(tt,jt,bt){const dt=await this.mutex.acquire();try{const dt=this.getSubtitleTrackData(tt,bt);this.validateTimestamp(dt.track,jt.timestamp,!0),"webvtt"===tt.source._codec&&(dt.cueQueue.push(jt),await this.processWebVTTCues(dt,jt.timestamp))}finally{dt()}}async processWebVTTCues(tt,jt){for(;tt.cueQueue.length>0;){tt.lastCueEndTimestamp??=Math.min(0,tt.cueQueue[0].timestamp);const bt=new Set([]);for(const Qt of tt.cueQueue)Ht(Qt.timestamp<=jt),Ht(tt.lastCueEndTimestamp<=Qt.timestamp+Qt.duration),bt.add(Math.max(Qt.timestamp,tt.lastCueEndTimestamp)),bt.add(Qt.timestamp+Qt.duration);const dt=[...bt].sort(((tt,jt)=>tt-jt)),qt=dt[0],Kt=dt[1]??qt;if(jt<Kt)break;if(tt.lastCueEndTimestamp<qt){this.auxWriter.seek(0);const jt=Jq();this.auxBoxWriter.writeBox(jt);const bt=this.auxTarget._getSlice(0,this.auxWriter.getPos()),dt=this.createSampleForTrack(tt,bt,tt.lastCueEndTimestamp,qt-tt.lastCueEndTimestamp,"key");await this.registerSample(tt,dt),tt.lastCueEndTimestamp=qt}this.auxWriter.seek(0);for(let jt=0;jt<tt.cueQueue.length;jt++){const bt=tt.cueQueue[jt];if(bt.timestamp>=Kt)break;hb.lastIndex=0;const dt=hb.test(bt.text),Wt=bt.timestamp+bt.duration;let Dt=tt.cueToSourceId.get(bt);if(void 0===Dt&&Kt<Wt&&(Dt=tt.nextSourceId++,tt.cueToSourceId.set(bt,Dt)),bt.notes){const tt=pq(bt.notes);this.auxBoxWriter.writeBox(tt)}const Qt=Vq(bt.text,dt?qt:null,bt.identifier??null,bt.settings??null,Dt??null);this.auxBoxWriter.writeBox(Qt),Wt===Kt&&tt.cueQueue.splice(jt--,1)}const Wt=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Dt=this.createSampleForTrack(tt,Wt,qt,Kt-qt,"key");await this.registerSample(tt,Dt),tt.lastCueEndTimestamp=Kt}}createSampleForTrack(tt,jt,bt,dt,qt){return{timestamp:bt,decodeTimestamp:bt,duration:dt,data:jt,size:jt.byteLength,type:qt,timescaleUnitsToNextSample:Pq(dt,tt.timescale)}}processTimestamps(tt,jt){if(0===tt.timestampProcessingQueue.length)return;if("audio"===tt.type&&tt.info.requiresPcmTransformation){Ht(!this.isFragmented),tt.startTimestampOffset??=tt.timestampProcessingQueue[0].timestamp;let jt=0;for(let bt=0;bt<tt.timestampProcessingQueue.length;bt++){const dt=tt.timestampProcessingQueue[bt];jt+=Pq(dt.duration,tt.timescale)}if(0===tt.timeToSampleTable.length)tt.timeToSampleTable.push({sampleCount:jt,sampleDelta:1});else{Gt(tt.timeToSampleTable).sampleCount+=jt}return void(tt.timestampProcessingQueue.length=0)}const bt=tt.timestampProcessingQueue.map((tt=>tt.timestamp)).sort(((tt,jt)=>tt-jt));this.isFragmented?tt.startTimestampOffset??=Math.min(bt[0],0):tt.startTimestampOffset??=bt[0];for(let dt=0;dt<tt.timestampProcessingQueue.length;dt++){const jt=tt.timestampProcessingQueue[dt];jt.decodeTimestamp=bt[dt];const qt=Pq(jt.timestamp-jt.decodeTimestamp,tt.timescale),Kt=Pq(jt.duration,tt.timescale);if(null!==tt.lastTimescaleUnits){Ht(tt.lastSample);const bt=Pq(jt.decodeTimestamp,tt.timescale,!1),dt=Math.round(bt-tt.lastTimescaleUnits);if(Ht(dt>=0),tt.lastTimescaleUnits+=dt,tt.lastSample.timescaleUnitsToNextSample=dt,!this.isFragmented){let jt=Gt(tt.timeToSampleTable);if(Ht(jt),1===jt.sampleCount){jt.sampleDelta=dt;const bt=tt.timeToSampleTable[tt.timeToSampleTable.length-2];bt&&bt.sampleDelta===dt&&(bt.sampleCount++,tt.timeToSampleTable.pop(),jt=bt)}else jt.sampleDelta!==dt&&(jt.sampleCount--,tt.timeToSampleTable.push(jt={sampleCount:1,sampleDelta:dt}));jt.sampleDelta===Kt?jt.sampleCount++:tt.timeToSampleTable.push({sampleCount:1,sampleDelta:Kt});const bt=Gt(tt.compositionTimeOffsetTable);Ht(bt),bt.sampleCompositionTimeOffset===qt?bt.sampleCount++:tt.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:qt})}}else tt.lastTimescaleUnits=Pq(jt.decodeTimestamp,tt.timescale,!1),this.isFragmented||(tt.timeToSampleTable.push({sampleCount:1,sampleDelta:Kt}),tt.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:qt}));tt.lastSample=jt}if(tt.timestampProcessingQueue.length=0,Ht(tt.lastSample),Ht(null!==tt.lastTimescaleUnits),void 0!==jt&&0===tt.lastSample.timescaleUnitsToNextSample){Ht("key"===jt.type);const bt=Pq(jt.timestamp,tt.timescale,!1),dt=Math.round(bt-tt.lastTimescaleUnits);tt.lastSample.timescaleUnitsToNextSample=dt}}async registerSample(tt,jt){"key"===jt.type&&this.processTimestamps(tt,jt),tt.timestampProcessingQueue.push(jt),this.isFragmented?(tt.sampleQueue.push(jt),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(tt,jt):await this.addSampleToTrack(tt,jt)}async addSampleToTrack(tt,jt){if(!this.isFragmented&&(tt.samples.push(jt),"reserve"===this.fastStart)){const jt=tt.track.metadata.maximumPacketCount;if(Ht(void 0!==jt),tt.samples.length>jt)throw new Error(`Track #${tt.track.id} has already reached the maximum packet count (${jt}). Either add less packets or increase the maximum packet count.`)}let bt=!1;if(tt.currentChunk){tt.currentChunk.startTimestamp=Math.min(tt.currentChunk.startTimestamp,jt.timestamp);const dt=jt.timestamp-tt.currentChunk.startTimestamp;if(this.isFragmented){const qt=this.trackDatas.every((bt=>{if(tt===bt)return"key"===jt.type;const dt=bt.sampleQueue[0];return dt?"key"===dt.type:bt.closed}));dt>=this.minimumFragmentDuration&&qt&&jt.timestamp>this.maxWrittenTimestamp&&(bt=!0,await this.finalizeFragment())}else bt=dt>=.5}else bt=!0;bt&&(tt.currentChunk&&await this.finalizeCurrentChunk(tt),tt.currentChunk={startTimestamp:jt.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),Ht(tt.currentChunk),tt.currentChunk.samples.push(jt),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,jt.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,jt.timestamp+jt.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,jt.timestamp))}async finalizeCurrentChunk(tt){if(Ht(!this.isFragmented),Ht(this.writer),!tt.currentChunk)return;tt.finalizedChunks.push(tt.currentChunk),this.finalizedChunks.push(tt.currentChunk);let jt=tt.currentChunk.samples.length;if("audio"===tt.type&&tt.info.requiresPcmTransformation&&(jt=tt.currentChunk.samples.reduce(((jt,bt)=>jt+Pq(bt.duration,tt.timescale)),0)),0!==tt.compactlyCodedChunkTable.length&&Gt(tt.compactlyCodedChunkTable).samplesPerChunk===jt||tt.compactlyCodedChunkTable.push({firstChunk:tt.finalizedChunks.length,samplesPerChunk:jt}),"in-memory"!==this.fastStart){tt.currentChunk.offset=this.writer.getPos();for(const jt of tt.currentChunk.samples)Ht(jt.data),this.writer.write(jt.data),jt.data=null;await this.writer.flush()}else tt.currentChunk.offset=0}async interleaveSamples(){let tt=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(Ht(this.isFragmented),tt||this.allTracksAreKnown())tt:for(;;){let jt=null,bt=1/0;for(const qt of this.trackDatas){if(!tt&&0===qt.sampleQueue.length&&!qt.closed)break tt;qt.sampleQueue.length>0&&qt.sampleQueue[0].timestamp<bt&&(jt=qt,bt=qt.sampleQueue[0].timestamp)}if(!jt)break;const dt=jt.sampleQueue.shift();await this.addSampleToTrack(jt,dt)}}async finalizeFragment(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(Ht(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const tt=this.initBoxWriter??this.boxWriter;Ht(tt),this.formatOptions.onMoov&&tt.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const jt=Jd(this);if(tt.writeBox(jt),this.formatOptions.onMoov){const{data:jt,start:bt}=tt.writer.stopTrackingWrites();this.formatOptions.onMoov(jt,bt)}if(this.isCmaf){Ht(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new Pb(this.writer);const tt=this.boxWriter.measureBox(Dd()),jt=this.boxWriter.measureBox(Qd(this,0));this.segmentHeaderSize=tt+jt,this.writer.seek(this.segmentHeaderSize)}}Ht(this.writer),Ht(this.boxWriter);const jt=this.trackDatas.filter((tt=>tt.currentChunk));if(0===jt.length)return void(tt&&await this.writer.flush());const bt=this.nextFragmentNumber++,dt=bq(bt,jt),qt=this.writer.getPos(),Kt=qt+this.boxWriter.measureBox(dt);let Wt=Kt+8,Dt=1/0;for(let pt=0;pt<jt.length;pt++){const tt=jt[pt];Ht(tt.currentChunk),Ht(null!==tt.startTimestampOffset),tt.currentChunk.offset=Wt,tt.currentChunk.moofOffset=qt,tt.currentChunk.trafIndex=pt,tt.currentChunk.startTimestamp-=tt.startTimestampOffset;for(const jt of tt.currentChunk.samples)Wt+=jt.size,jt.timestamp-=tt.startTimestampOffset,jt.decodeTimestamp-=tt.startTimestampOffset;Dt=Math.min(Dt,tt.currentChunk.startTimestamp)}const Qt=Wt-Kt,Ct=Qt>=2**32;if(Ct)for(const pt of jt)pt.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const Jt=bq(bt,jt);if(this.boxWriter.writeBox(Jt),this.formatOptions.onMoof){const{data:tt,start:jt}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(tt,jt,Dt)}Ht(this.writer.getPos()===Kt),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const Vt=Cd(Ct);Vt.size=Qt,this.boxWriter.writeBox(Vt),this.writer.seek(Kt+(Ct?16:8));for(const pt of jt)for(const tt of pt.currentChunk.samples)this.writer.write(tt.data),tt.data=null;if(this.formatOptions.onMdat){const{data:tt,start:jt}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(tt,jt)}for(const pt of jt)pt.finalizedChunks.push(pt.currentChunk),this.finalizedChunks.push(pt.currentChunk),pt.currentChunk=null;tt&&await this.writer.flush()}async registerSampleFastStartReserve(tt,jt){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(tt,jt)):tt.sampleQueue.push(jt)}async createFastStartReserveMdat(){Ht(this.writer),Ht(this.boxWriter),this.ensureOneEnabledTrack();const tt=Jd(this),jt=this.boxWriter.measureBox(tt)+this.computeSampleTableSizeUpperBound()+4096;Ht(null!==this.ftypSize),this.writer.seek(this.ftypSize+jt),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Cd(!0),this.boxWriter.writeBox(this.mdat);for(const bt of this.trackDatas){for(const tt of bt.sampleQueue)await this.addSampleToTrack(bt,tt);bt.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){Ht("reserve"===this.fastStart);let tt=0;for(const jt of this.trackDatas){const bt=jt.track.metadata.maximumPacketCount;Ht(void 0!==bt),tt+=8*Math.ceil(2/3*bt),tt+=4*bt,tt+=8*Math.ceil(2/3*bt),tt+=12*Math.ceil(2/3*bt),tt+=4*bt,tt+=8*bt}return tt}async onTrackClose(tt){const jt=await this.mutex.acquire(),bt=this.trackDatas.find((jt=>jt.track===tt));bt&&(bt.closed=!0,"subtitle"===bt.type&&"webvtt"===tt.source._codec&&await this.processWebVTTCues(bt,1/0),this.processTimestamps(bt)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),jt()}ensureOneEnabledTrack(){for(const tt of["video","audio","subtitle"]){const jt=this.trackDatas.filter((jt=>jt.type===tt));if(0===jt.length)continue;if(!jt.some((tt=>!1!==tt.track.metadata.disposition?.default))){const tt=jt[0];tt.track.metadata.disposition={...tt.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){Ht(this.isFragmented);const tt=await this.mutex.acquire();try{for(const tt of this.trackDatas)"subtitle"===tt.type&&"webvtt"===tt.track.source._codec&&await this.processWebVTTCues(tt,1/0),this.processTimestamps(tt);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{tt()}}async finalize(){const tt=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const bt of this.trackDatas)bt.closed=!0,"subtitle"===bt.type&&"webvtt"===bt.track.source._codec&&await this.processWebVTTCues(bt,1/0),this.processTimestamps(bt);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const bt of this.trackDatas){await this.finalizeCurrentChunk(bt);const tt=uq(bt);if(tt>0){let jt=0;for(const tt of bt.samples)jt+=tt.size;bt.avgBitrate=Math.round(8*jt/tt)}else bt.avgBitrate=0;let jt=0,dt=0,qt=0;for(let Kt=0;Kt<bt.samples.length;Kt++){const tt=bt.samples[Kt];for(dt+=tt.size;tt.decodeTimestamp-bt.samples[jt].decodeTimestamp>=1;)dt-=bt.samples[jt].size,jt++;qt=Math.max(qt,dt)}if(bt.maxBitrate=8*qt,null!==bt.startTimestampOffset)for(let Kt=0;Kt<bt.samples.length;Kt++){const tt=bt.samples[Kt];tt.timestamp-=bt.startTimestampOffset,tt.decodeTimestamp-=bt.startTimestampOffset}}if(Ht(this.writer),Ht(this.boxWriter),"in-memory"===this.fastStart){let tt;this.mdat=Cd(!1);for(let bt=0;bt<2;bt++){const jt=Jd(this),bt=this.boxWriter.measureBox(jt);tt=this.boxWriter.measureBox(this.mdat);let dt=this.writer.getPos()+bt+tt;for(const qt of this.finalizedChunks){qt.offset=dt;for(const{data:jt}of qt.samples)Ht(jt),dt+=jt.byteLength,tt+=jt.byteLength}if(dt<2**32)break;tt>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const jt=Jd(this);if(this.boxWriter.writeBox(jt),this.formatOptions.onMoov){const{data:tt,start:jt}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(tt,jt)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=tt,this.boxWriter.writeBox(this.mdat);for(const bt of this.finalizedChunks)for(const tt of bt.samples)Ht(tt.data),this.writer.write(tt.data),tt.data=null;if(this.formatOptions.onMdat){const{data:tt,start:jt}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(tt,jt)}}else if(this.isFragmented)if(this.isCmaf){const tt=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(Dd()),this.boxWriter.writeBox(Qd(this,tt))}else{const tt=this.writer.getPos(),bt=(jt=this.trackDatas,Kd("mfra",void 0,[...jt.map(Qq),Cq()]));this.boxWriter.writeBox(bt);const dt=this.writer.getPos()-tt;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(dt)}else{Ht(this.mdat);const tt=this.boxWriter.offsets.get(this.mdat);Ht(void 0!==tt);const jt=this.writer.getPos()-tt;if(this.mdat.size=jt,this.mdat.largeSize=jt>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:tt,start:jt}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(tt,jt)}const bt=Jd(this);if("reserve"===this.fastStart){Ht(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(bt);const tt=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:tt})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(bt);if(this.formatOptions.onMoov){const{data:tt,start:jt}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(tt,jt)}}var jt;tt()}}var Xq;!function(tt){tt[tt.EBML=440786851]="EBML",tt[tt.EBMLVersion=17030]="EBMLVersion",tt[tt.EBMLReadVersion=17143]="EBMLReadVersion",tt[tt.EBMLMaxIDLength=17138]="EBMLMaxIDLength",tt[tt.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",tt[tt.DocType=17026]="DocType",tt[tt.DocTypeVersion=17031]="DocTypeVersion",tt[tt.DocTypeReadVersion=17029]="DocTypeReadVersion",tt[tt.Void=236]="Void",tt[tt.Segment=408125543]="Segment",tt[tt.SeekHead=290298740]="SeekHead",tt[tt.Seek=19899]="Seek",tt[tt.SeekID=21419]="SeekID",tt[tt.SeekPosition=21420]="SeekPosition",tt[tt.Duration=17545]="Duration",tt[tt.Info=357149030]="Info",tt[tt.TimestampScale=2807729]="TimestampScale",tt[tt.MuxingApp=19840]="MuxingApp",tt[tt.WritingApp=22337]="WritingApp",tt[tt.Tracks=374648427]="Tracks",tt[tt.TrackEntry=174]="TrackEntry",tt[tt.TrackNumber=215]="TrackNumber",tt[tt.TrackUID=29637]="TrackUID",tt[tt.TrackType=131]="TrackType",tt[tt.FlagEnabled=185]="FlagEnabled",tt[tt.FlagDefault=136]="FlagDefault",tt[tt.FlagForced=21930]="FlagForced",tt[tt.FlagOriginal=21934]="FlagOriginal",tt[tt.FlagHearingImpaired=21931]="FlagHearingImpaired",tt[tt.FlagVisualImpaired=21932]="FlagVisualImpaired",tt[tt.FlagCommentary=21935]="FlagCommentary",tt[tt.FlagLacing=156]="FlagLacing",tt[tt.Name=21358]="Name",tt[tt.Language=2274716]="Language",tt[tt.LanguageBCP47=2274717]="LanguageBCP47",tt[tt.CodecID=134]="CodecID",tt[tt.CodecPrivate=25506]="CodecPrivate",tt[tt.CodecDelay=22186]="CodecDelay",tt[tt.SeekPreRoll=22203]="SeekPreRoll",tt[tt.DefaultDuration=2352003]="DefaultDuration",tt[tt.Video=224]="Video",tt[tt.PixelWidth=176]="PixelWidth",tt[tt.PixelHeight=186]="PixelHeight",tt[tt.DisplayWidth=21680]="DisplayWidth",tt[tt.DisplayHeight=21690]="DisplayHeight",tt[tt.DisplayUnit=21682]="DisplayUnit",tt[tt.AlphaMode=21440]="AlphaMode",tt[tt.Audio=225]="Audio",tt[tt.SamplingFrequency=181]="SamplingFrequency",tt[tt.Channels=159]="Channels",tt[tt.BitDepth=25188]="BitDepth",tt[tt.SimpleBlock=163]="SimpleBlock",tt[tt.BlockGroup=160]="BlockGroup",tt[tt.Block=161]="Block",tt[tt.BlockAdditions=30113]="BlockAdditions",tt[tt.BlockMore=166]="BlockMore",tt[tt.BlockAdditional=165]="BlockAdditional",tt[tt.BlockAddID=238]="BlockAddID",tt[tt.BlockDuration=155]="BlockDuration",tt[tt.ReferenceBlock=251]="ReferenceBlock",tt[tt.Cluster=524531317]="Cluster",tt[tt.Timestamp=231]="Timestamp",tt[tt.Cues=475249515]="Cues",tt[tt.CuePoint=187]="CuePoint",tt[tt.CueTime=179]="CueTime",tt[tt.CueTrackPositions=183]="CueTrackPositions",tt[tt.CueTrack=247]="CueTrack",tt[tt.CueClusterPosition=241]="CueClusterPosition",tt[tt.Colour=21936]="Colour",tt[tt.MatrixCoefficients=21937]="MatrixCoefficients",tt[tt.TransferCharacteristics=21946]="TransferCharacteristics",tt[tt.Primaries=21947]="Primaries",tt[tt.Range=21945]="Range",tt[tt.Projection=30320]="Projection",tt[tt.ProjectionType=30321]="ProjectionType",tt[tt.ProjectionPoseYaw=30323]="ProjectionPoseYaw",tt[tt.ProjectionPosePitch=30324]="ProjectionPosePitch",tt[tt.ProjectionPoseRoll=30325]="ProjectionPoseRoll",tt[tt.Attachments=423732329]="Attachments",tt[tt.AttachedFile=24999]="AttachedFile",tt[tt.FileDescription=18046]="FileDescription",tt[tt.FileName=18030]="FileName",tt[tt.FileMediaType=18016]="FileMediaType",tt[tt.FileData=18012]="FileData",tt[tt.FileUID=18094]="FileUID",tt[tt.Chapters=272869232]="Chapters",tt[tt.Tags=307544935]="Tags",tt[tt.Tag=29555]="Tag",tt[tt.Targets=25536]="Targets",tt[tt.TargetTypeValue=26826]="TargetTypeValue",tt[tt.TargetType=25546]="TargetType",tt[tt.TagTrackUID=25541]="TagTrackUID",tt[tt.TagEditionUID=25545]="TagEditionUID",tt[tt.TagChapterUID=25540]="TagChapterUID",tt[tt.TagAttachmentUID=25542]="TagAttachmentUID",tt[tt.SimpleTag=26568]="SimpleTag",tt[tt.TagName=17827]="TagName",tt[tt.TagLanguage=17530]="TagLanguage",tt[tt.TagString=17543]="TagString",tt[tt.TagBinary=17541]="TagBinary",tt[tt.ContentEncodings=28032]="ContentEncodings",tt[tt.ContentEncoding=25152]="ContentEncoding",tt[tt.ContentEncodingOrder=20529]="ContentEncodingOrder",tt[tt.ContentEncodingScope=20530]="ContentEncodingScope",tt[tt.ContentCompression=20532]="ContentCompression",tt[tt.ContentCompAlgo=16980]="ContentCompAlgo",tt[tt.ContentCompSettings=16981]="ContentCompSettings",tt[tt.ContentEncryption=20533]="ContentEncryption"}(Xq||(Xq={}));Xq.EBML,Xq.Segment,Xq.SeekHead,Xq.Info,Xq.Cluster,Xq.Tracks,Xq.Cues,Xq.Attachments,Xq.Chapters,Xq.Tags;const Eq=new Uint32Array(256);for(let cK=0;cK<256;cK++){let tt=cK<<24;for(let jt=0;jt<8;jt++)tt=2147483648&tt?tt<<1^79764919:tt<<1;Eq[cK]=tt>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const Fq=new Uint32Array(256);for(let cK=0;cK<256;cK++){let tt=cK<<24;for(let jt=0;jt<8;jt++)tt=2147483648&tt?tt<<1^79764919:tt<<1;Fq[cK]=tt>>>0&4294967295}const yq=tt=>{let jt=4294967295;for(let bt=0;bt<tt.length;bt++){const dt=tt[bt];jt=(jt<<8^Fq[jt>>>24^dt])>>>0}return jt},Lq=new Uint8Array(16);{const tt=ut(Lq);Lq[0]=0,tt.setUint16(1,45069,!1),tt.setUint16(3,1,!1),Lq[5]=193,Lq[6]=0,Lq[7]=0,tt.setUint16(8,1,!1),tt.setUint16(10,61440,!1),tt.setUint32(12,yq(Lq.subarray(0,12)),!1)}const kq=new Uint8Array(0);class fq{constructor(tt,jt,bt,dt){let qt=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,Kt=arguments.length>5?arguments[5]:void 0,Wt=arguments.length>6?arguments[6]:void 0;if(this.data=tt,this.type=jt,this.timestamp=bt,this.duration=dt,this.sequenceNumber=qt,tt===kq&&void 0===Kt)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===Kt&&(Kt=tt.byteLength),!(tt instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==jt&&"delta"!==jt)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(bt))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(dt)||dt<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(qt))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(Kt)||Kt<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==Wt&&("object"!==typeof Wt||!Wt))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==Wt?.alpha&&!(Wt.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==Wt?.alphaByteLength&&(!Number.isInteger(Wt.alphaByteLength)||Wt.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=Kt,this.sideData=Wt??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===kq}get microsecondTimestamp(){return Math.trunc(qj*this.timestamp)}get microsecondDuration(){return Math.trunc(qj*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:tt,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(tt,jt){if(!(tt instanceof EncodedVideoChunk||tt instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const bt=new Uint8Array(tt.byteLength);return tt.copyTo(bt),new fq(bt,tt.type,tt.timestamp/1e6,(tt.duration??0)/1e6,void 0,void 0,jt)}clone(tt){if(void 0!==tt&&("object"!==typeof tt||null===tt))throw new TypeError("options, when provided, must be an object.");if(void 0!==tt?.data&&!(tt.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==tt?.type&&"key"!==tt.type&&"delta"!==tt.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==tt?.timestamp&&!Number.isFinite(tt.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==tt?.duration&&!Number.isFinite(tt.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==tt?.sequenceNumber&&!Number.isFinite(tt.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==tt?.sideData&&("object"!==typeof tt.sideData||null===tt.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new fq(tt?.data??this.data,tt?.type??this.type,tt?.timestamp??this.timestamp,tt?.duration??this.duration,tt?.sequenceNumber??this.sequenceNumber,this.byteLength,tt?.sideData??this.sideData)}}var wq;!function(tt){tt[tt.PCM=1]="PCM",tt[tt.IEEE_FLOAT=3]="IEEE_FLOAT",tt[tt.ALAW=6]="ALAW",tt[tt.MULAW=7]="MULAW",tt[tt.EXTENSIBLE=65534]="EXTENSIBLE"}(wq||(wq={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let Aq=-1/0,tK=-1/0,jK=null;"undefined"!==typeof FinalizationRegistry&&(jK=new FinalizationRegistry((tt=>{const jt=performance.now();"video"===tt.type?(jt-Aq>=1e3&&(Bj._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),Aq=jt),"undefined"!==typeof VideoFrame&&tt.data instanceof VideoFrame&&tt.data.close()):(jt-tK>=1e3&&(Bj._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),tK=jt),"undefined"!==typeof AudioData&&tt.data instanceof AudioData&&tt.data.close())})));const bK=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(bK);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class dK{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(tt){}close(){if(this._closingPromise)return;const tt=this._connectedTrack;if(!tt)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===tt.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==tt.output.state&&"finalized"!==tt.output.state&&tt.output._muxer.onTrackClose(tt)})()}async _flushOrWaitForOngoingClose(tt){return this._closingPromise??=(async()=>{await this._flushAndClose(tt),this._closed=!0})()}}class qK extends dK{constructor(tt){if(super(),!Cb.includes(tt))throw new TypeError(`Invalid video codec \'${tt}\'. Must be one of: ${Cb.join(", ")}.`);this._codec=tt}}const KK=(tt,jt)=>{if(tt.metadata.hasOnlyKeyPackets&&"key"!==jt.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class WK extends qK{constructor(tt){super(tt)}add(tt,jt){if(!(tt instanceof fq))throw new TypeError("packet must be an EncodedPacket.");if(tt.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==jt&&(!jt||"object"!==typeof jt))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),KK(this._connectedTrack,tt),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,tt,jt)}}class DK extends dK{constructor(tt){if(super(),!pb.includes(tt))throw new TypeError(`Invalid audio codec \'${tt}\'. Must be one of: ${pb.join(", ")}.`);this._codec=tt}}class aK extends dK{constructor(tt){if(super(),!Ib.includes(tt))throw new TypeError(`Invalid subtitle codec \'${tt}\'. Must be one of: ${Ib.join(", ")}.`);this._codec=tt}}class QK{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((tt=>Cb.includes(tt)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((tt=>pb.includes(tt)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((tt=>Ib.includes(tt)))}_codecUnsupportedHint(tt){return""}_isFragmentedIsobmff(){return!1}}class CK extends QK{constructor(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!tt||"object"!==typeof tt)throw new TypeError("options must be an object.");if(void 0!==tt.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(tt.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==tt.minimumFragmentDuration&&(!aj(tt.minimumFragmentDuration)||tt.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==tt.onFtyp&&"function"!==typeof tt.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==tt.onMoov&&"function"!==typeof tt.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==tt.onMdat&&"function"!==typeof tt.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==tt.onMoof&&"function"!==typeof tt.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==tt.metadataFormat&&!["mdir","mdta","udta","auto"].includes(tt.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=tt}getSupportedTrackCounts(){const tt=2**32-1;return{video:{min:0,max:tt},audio:{min:0,max:tt},subtitle:{min:0,max:tt},total:{min:0,max:tt}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(tt){return new gq(tt,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class JK extends CK{constructor(tt){super(tt)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Cb,...Vb,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Ib]}_codecUnsupportedHint(tt){return(new pK).getSupportedCodecs().includes(tt)?" Switching to MOV will grant support for this codec.":""}}class VK extends CK{constructor(tt){super(tt)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Cb,...Vb,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Ib]}}class pK extends CK{constructor(tt){super(tt)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Cb,...pb]}_codecUnsupportedHint(tt){return(new JK).getSupportedCodecs().includes(tt)?" Switching to MP4 will grant support for this codec.":""}}const IK=["video","audio","subtitle"];class TK{constructor(tt,jt,bt,dt,qt){this.id=tt,this.output=jt,this.type=bt,this.source=dt,this.metadata=qt}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(tt){if(!(tt instanceof TK))throw new TypeError("other must be an OutputTrack.");if(this===tt)return!1;const jt=Cj(this.metadata.group),bt=Cj(tt.metadata.group);for(const dt of jt){if(this.type!==tt.type&&bt.some((tt=>dt===tt)))return!0;if(bt.some((tt=>dt._pairedGroups.has(tt))))return!0}return!1}}class nK extends TK{constructor(tt,jt,bt,dt){super(tt,jt,"video",bt,dt)}}class oK extends TK{constructor(tt,jt,bt,dt){super(tt,jt,"audio",bt,dt)}}class rK extends TK{constructor(tt,jt,bt,dt){super(tt,jt,"subtitle",bt,dt)}}class iK{constructor(){this._pairedGroups=new Set}pairWith(tt){if(!(tt instanceof iK))throw new TypeError("other must be an OutputTrackGroup.");if(this===tt)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(tt),tt._pairedGroups.add(this)}}const RK=tt=>{if(!tt||"object"!==typeof tt)throw new TypeError("metadata must be an object.");if(void 0!==tt.languageCode&&(jt=tt.languageCode,!dj.test(jt)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var jt;if(void 0!==tt.name&&"string"!==typeof tt.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==tt.disposition&&(tt=>{if(!tt||"object"!==typeof tt)throw new TypeError("disposition must be an object.");if(void 0!==tt.default&&"boolean"!==typeof tt.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==tt.primary&&"boolean"!==typeof tt.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==tt.forced&&"boolean"!==typeof tt.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==tt.original&&"boolean"!==typeof tt.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==tt.commentary&&"boolean"!==typeof tt.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==tt.hearingImpaired&&"boolean"!==typeof tt.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==tt.visuallyImpaired&&"boolean"!==typeof tt.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(tt.disposition),void 0!==tt.maximumPacketCount&&(!Number.isInteger(tt.maximumPacketCount)||tt.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==tt.bitrate&&(!Number.isFinite(tt.bitrate)||tt.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==tt.averageBitrate&&(!Number.isFinite(tt.averageBitrate)||tt.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==tt.group&&!(tt.group instanceof iK)&&(!Array.isArray(tt.group)||tt.group.some((tt=>!(tt instanceof iK)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class zK extends Jj{get target(){const tt="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(tt);const jt=this._getRootTarget();if(Wj(jt))throw new TypeError(tt);return jt}constructor(tt){if(super(),this.state="pending",this.defaultTrackGroup=new iK,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new ft,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!tt||"object"!==typeof tt)throw new TypeError("options must be an object.");if(!(tt.format instanceof QK))throw new TypeError("options.format must be an OutputFormat.");if(!(tt.target instanceof Hq||tt.target instanceof Gq))throw new TypeError("options.target must be a Target or a PathedTarget.");if(tt.target instanceof Hq&&this._rememberTarget(tt.target),void 0!==tt.initTarget&&!(tt.initTarget instanceof Hq)&&"function"!==typeof tt.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==tt.onFinalize&&"function"!==typeof tt.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=tt.format,this.YJ=tt.target,this._onFinalize=tt.onFinalize??null,this._initTarget=tt.initTarget??null,this._initTarget instanceof Hq&&this._rememberTarget(this._initTarget),this._muxer=tt.format._createMuxer(this)}_getTargetValidated(tt){Ht(this.YJ instanceof Gq);const jt=this.YJ.getTarget(tt),bt=tt=>{if(!(tt instanceof Hq))throw new TypeError("getTarget must return a Target.");return tt};return Wj(jt)?jt.then(bt):bt(jt)}async _getTarget(tt){Ht(this.YJ instanceof Gq);const jt=await this._getTargetValidated(tt);return this._emit("target",{target:jt,request:tt,isRoot:tt.isRoot}),"canceled"===this.state?await jt._close():this._rememberTarget(jt),jt}_rememberTarget(tt){this._unfinalizedTargets.add(tt),tt.on("finalized",(()=>this._unfinalizedTargets.delete(tt)),{once:!0})}async _getInitTarget(){if(Ht(null!==this._initTarget),this._initTarget instanceof Hq)return this._initTarget;const tt=await this._initTarget();return"canceled"===this.state?await tt._close():this._rememberTarget(tt),tt}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.YJ instanceof Hq)return this._emit("target",{target:this.YJ,request:null,isRoot:!0}),this._rootTarget=this.YJ,this.YJ;const tt={path:this.YJ.rootPath,isRoot:!0,mimeType:this.format.mimeType},jt=this._getTargetValidated(tt),bt=jt=>("canceled"===this.state?jt._close():this._rememberTarget(jt),this._emit("target",{target:jt,request:tt,isRoot:!0}),this._rootTarget=jt,jt);return Wj(jt)?this._rootTargetPromise=jt.then(bt):bt(jt)}_getRootWriter(tt){return this._rootWriterPromise??=(async()=>{const jt=await this._getRootTarget(),bt=new Mq(jt,"boolean"===typeof tt?tt:tt(jt));return bt.start(),bt})()}addVideoTrack(tt){let jt=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(tt instanceof qK))throw new TypeError("source must be a VideoSource.");if(RK(jt),void 0!==jt.rotation&&![0,90,180,270].includes(jt.rotation))throw new TypeError(`Invalid video rotation: ${jt.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==jt.flip&&"boolean"!==typeof jt.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==jt.transformationMatrix&&(!Array.isArray(jt.transformationMatrix)||9!==jt.transformationMatrix.length||!jt.transformationMatrix.every((tt=>Number.isFinite(tt)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==jt.frameRate&&(!Number.isFinite(jt.frameRate)||jt.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${jt.frameRate}. Must be a positive number.`);if(void 0!==jt.hasOnlyKeyPackets&&"boolean"!==typeof jt.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==jt.canBeTransparent&&"boolean"!==typeof jt.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==jt.decoderConfig&&Ob({decoderConfig:jt.decoderConfig},tt._codec),void 0!==jt.primingPacket){if(!(jt.primingPacket instanceof fq))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===jt.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const bt={...jt};return bt.group??=this.defaultTrackGroup,this._addTrack(new nK(this.tracks.length+1,this,tt,bt))}addAudioTrack(tt){let jt=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(tt instanceof DK))throw new TypeError("source must be an AudioSource.");if(RK(jt),void 0!==jt.decoderConfig&&Mb({decoderConfig:jt.decoderConfig},tt._codec),void 0!==jt.primingPacket){if(!(jt.primingPacket instanceof fq))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===jt.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const bt={...jt};return bt.group??=this.defaultTrackGroup,this._addTrack(new oK(this.tracks.length+1,this,tt,bt))}addSubtitleTrack(tt){let jt=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(tt instanceof aK))throw new TypeError("source must be a SubtitleSource.");RK(jt);const bt={...jt};return bt.group??=this.defaultTrackGroup,this._addTrack(new rK(this.tracks.length+1,this,tt,bt))}setMetadataTags(tt){if((tt=>{if(!tt||"object"!==typeof tt)throw new TypeError("tags must be an object.");if(void 0!==tt.title&&"string"!==typeof tt.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==tt.description&&"string"!==typeof tt.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==tt.artist&&"string"!==typeof tt.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==tt.album&&"string"!==typeof tt.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==tt.albumArtist&&"string"!==typeof tt.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==tt.trackNumber&&(!Number.isInteger(tt.trackNumber)||tt.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==tt.tracksTotal&&(!Number.isInteger(tt.tracksTotal)||tt.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==tt.discNumber&&(!Number.isInteger(tt.discNumber)||tt.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==tt.discsTotal&&(!Number.isInteger(tt.discsTotal)||tt.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==tt.genre&&"string"!==typeof tt.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==tt.date&&(!(tt.date instanceof Date)||Number.isNaN(tt.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==tt.beatsPerMinute&&(!Number.isInteger(tt.beatsPerMinute)||tt.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==tt.lyrics&&"string"!==typeof tt.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==tt.images){if(!Array.isArray(tt.images))throw new TypeError("tags.images, when provided, must be an array.");for(const jt of tt.images){if(!jt||"object"!==typeof jt)throw new TypeError("Each image in tags.images must be an object.");if(!(jt.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof jt.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(jt.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==tt.comment&&"string"!==typeof tt.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==tt.raw){if(!tt.raw||"object"!==typeof tt.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const jt of Object.values(tt.raw))if(null!==jt&&"string"!==typeof jt&&(!Array.isArray(jt)||!jt.every((tt=>"string"===typeof tt)))&&!(jt instanceof Uint8Array)&&!(jt instanceof pj)&&!(jt instanceof Ij)&&!Vj(jt))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(tt),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=tt}_addTrack(tt){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(tt.source._connectedTrack)throw new Error("Source is already used for a track.");const jt=this.format.getSupportedTrackCounts(),bt=this.tracks.reduce(((jt,bt)=>jt+(bt.type===tt.type?1:0)),0),dt=jt[tt.type].max;if(bt===dt)throw new Error(0===dt?`${this.format._name} does not support ${tt.type} tracks.`:`${this.format._name} does not support more than ${dt} ${tt.type} track`+(1===dt?"":"s")+".");const qt=jt.total.max;if(this.tracks.length===qt)throw new Error(`${this.format._name} does not support more than ${qt} tracks`+(1===qt?"":"s")+" in total.");if(tt.isVideoTrack()){const jt=this.format.getSupportedVideoCodecs();if(0===jt.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(tt.source._codec));if(!jt.includes(tt.source._codec))throw new Error(`Codec \'${tt.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${jt.map((tt=>`\'${tt}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(tt.source._codec))}else if(tt.isAudioTrack()){const jt=this.format.getSupportedAudioCodecs();if(0===jt.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(tt.source._codec));if(!jt.includes(tt.source._codec))throw new Error(`Codec \'${tt.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${jt.map((tt=>`\'${tt}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(tt.source._codec))}else if(tt.isSubtitleTrack()){const jt=this.format.getSupportedSubtitleCodecs();if(0===jt.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(tt.source._codec));if(!jt.includes(tt.source._codec))throw new Error(`Codec \'${tt.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${jt.map((tt=>`\'${tt}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(tt.source._codec))}return this.tracks.push(tt),tt.source._connectedTrack=tt,tt}hasEnoughTracks(){const tt=this.format.getSupportedTrackCounts();for(const bt of IK){if(this.tracks.reduce(((tt,jt)=>tt+(jt.type===bt?1:0)),0)<tt[bt].min)return!1}const jt=tt.total.min;return!(this.tracks.length<jt)}async start(){const tt=this.format.getSupportedTrackCounts();for(const bt of IK){const jt=this.tracks.reduce(((tt,jt)=>tt+(jt.type===bt?1:0)),0),dt=tt[bt].min;if(jt<dt)throw new Error(dt===tt[bt].max?`${this.format._name} requires exactly ${dt} ${bt} track${1===dt?"":"s"}.`:`${this.format._name} requires at least ${dt} ${bt} track${1===dt?"":"s"}.`)}const jt=tt.total.min;if(this.tracks.length<jt)throw new Error(jt===tt.total.max?`${this.format._name} requires exactly ${jt} track`+(1===jt?"":"s")+".":`${this.format._name} requires at least ${jt} track`+(1===jt?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(Bj._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const tt=this._mutex.acquire();try{await this._muxer.start();const tt=this.tracks.map((tt=>tt.source._start()));await Promise.all(tt)}finally{(await tt)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const tt=await this._mutex.acquire();try{const tt=this.tracks.map((tt=>tt.source._flushOrWaitForOngoingClose(!0)));await Promise.all(tt),await Promise.all([...this._unfinalizedTargets].map((tt=>tt._close()))),this._unfinalizedTargets.clear()}finally{tt()}})():void("finalized"===this.state&&Bj._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Bj._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const tt=await this._mutex.acquire();try{const tt=this.tracks.map((tt=>tt.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(tt),await this._muxer.finalize(),this._rootWriterPromise){const tt=await this._rootWriterPromise;tt.finalized||(await tt.flush(),await tt.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(jt){throw this.state="canceled",jt}finally{await Promise.all([...this._unfinalizedTargets].map((tt=>tt._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),tt()}})()}}class lK{constructor(tt,jt,bt,dt,qt){this.frameDurationS=bt,this.onFragment=qt,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=jt,this.lastTimestampUs=jt;const Kt=tt=>{this.boxes.push(tt)};this.output=new zK({format:new JK({fastStart:"fragmented",minimumFragmentDuration:dt,onFtyp:Kt,onMoov:Kt,onMoof:Kt,onMdat:tt=>{Kt(tt),this.fragmentDone()}}),target:new eq}),this.source=new WK(tt),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(tt,jt){const bt=new Uint8Array(tt.byteLength);tt.copyTo(bt),this.addData(bt,tt.type,tt.timestamp,jt)}addData(tt,jt,bt,dt){const qt=new fq(tt,jt,(bt-this.firstTimestampUs)/1e6,this.frameDurationS),Kt=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,bt),this.pending=this.pending.then((()=>(this.addingTimestampUs=bt,this.source.add(qt,Kt?{decoderConfig:dt}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var tt;const jt=BK(this.boxes);this.boxes=[],this.onFragment({bytes:jt,endUs:null!==(tt=this.addingTimestampUs)&&void 0!==tt?tt:this.lastTimestampUs+1e6*this.frameDurationS})}}function BK(tt){const jt=new Uint8Array(tt.reduce(((tt,jt)=>tt+jt.byteLength),0));let bt=0;for(const dt of tt)jt.set(dt,bt),bt+=dt.byteLength;return jt}class YK{constructor(tt,jt,bt,dt){this.plan=tt,this.emit=bt,this.onSlotsLow=dt,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=jt}get partCount(){return this.nextIndex}addFragment(tt){let{bytes:jt,endUs:bt}=tt;this.pendingBytes>0&&this.pendingBytes+jt.byteLength>this.plan.maxBytes&&this.emitPending();let dt=0;for(;jt.byteLength-dt>this.plan.maxBytes-this.pendingBytes;){const tt=this.plan.maxBytes-this.pendingBytes;this.hold(jt.subarray(dt,dt+tt)),dt+=tt,this.emitPending()}this.hold(jt.subarray(dt)),this.completeUntilUs=bt,bt-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(tt){this.pending.push(tt),this.pendingBytes+=tt.byteLength}emitPending(){var tt;const jt=BK(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(tt=this.completeUntilUs)&&void 0!==tt?tt:this.partStartUs,this.emit({index:this.nextIndex++,bytes:jt,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class NK{constructor(tt,jt,bt,dt){let qt=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,Kt=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=tt,this.partPlan=jt,this.post=bt,this.onSegmentEncoded=dt,this.journal=qt,this.onMuxFailed=Kt,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(tt){const jt=Mt()-tt;(jt<this.epochOffsetMs||jt-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=jt)}recordingMs(tt){return tt/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(tt){const jt=null===this.segment?0:(tt-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||jt>=this.segmentDurationMs))&&(this.pendingCutUs=tt);const bt=this.keyFrameMissed||this.pendingCutUs===tt;return this.cutRequested=!1,this.keyFrameMissed=!1,bt}onChunk(tt,jt,bt){if(null!==jt&&void 0!==jt&&jt.decoderConfig&&(this.decoderConfig=jt.decoderConfig),null!==this.pendingCutUs&&tt.timestamp>=this.pendingCutUs){if("key"!==tt.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(tt.timestamp,bt),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const dt=this.segment;if(null===dt.journalHeader)return dt.mp4.add(tt,this.decoderConfig),tt.byteLength;const qt=new Uint8Array(tt.byteLength);return tt.copyTo(qt),dt.mp4.addData(qt,tt.type,tt.timestamp,this.decoderConfig),dt.chunkTimestampsUs.push(tt.timestamp),dt.unjournaled.push({recordingId:dt.journalHeader.recordingId,segmentId:dt.journalId,index:dt.chunkCount++,timestampUs:tt.timestamp,key:"key"===tt.type,data:qt}),performance.now()-dt.lastJournalMs>=250&&this.journalChunks(dt),tt.byteLength}openSegment(tt,jt){const bt=this.nextJournalId++,dt=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:bt,containerCodec:jt.containerCodec,codec:jt.codec,width:jt.width,height:jt.height,fps:jt.fps,decoderConfig:this.decoderConfig,firstTimestampUs:tt,epochOffsetMs:this.epochOffsetMs}:null,qt=[],Kt=new YK(this.partPlan,tt,(Kt=>{this.postPart(bt,jt,tt,Kt,null===dt?null:qt)}),(()=>{var tt;(null===(tt=this.segment)||void 0===tt?void 0:tt.journalId)===bt&&this.requestCut()})),Wt=this.partPlan.keyframeIntervalMs/1e3*.9,Dt=new lK(jt.containerCodec,tt,1/jt.fps,Wt,(tt=>{Kt.addFragment(tt)}));return this.post({type:"videoSegmentOpened",journalId:bt}),{mp4:Dt,parts:Kt,format:jt,journalId:bt,journalHeader:dt,unjournaled:[],chunkTimestampsUs:qt,chunkCount:0,lastJournalMs:performance.now()}}postPart(tt,jt,bt,dt,qt){const{width:Kt,height:Wt,codec:Dt,fps:Qt}=jt,{startMs:Ct}=function(tt,jt,bt,dt){const qt=tt/1e3+bt;return{startMs:qt,endMs:qt+jt/1e3+1e3/dt}}(bt,0,this.epochOffsetMs,Qt),{completeUntilUs:Jt}=dt,Vt=null===Jt?Ct:this.recordingMs(Jt),pt=dt.bytes.buffer,It=null===qt||null===Jt?null:function(tt,jt){let bt=0,dt=tt.length;for(;bt<dt;){const qt=bt+dt>>1;tt[qt]<jt?bt=qt+1:dt=qt}return bt}(qt,Jt);this.post({type:"videoPart",journalId:tt,index:dt.index,bytes:pt,meta:{startMs:Ct,endMs:Vt,width:Kt,height:Wt,codec:Dt},completeUntilUs:Jt,completeUntilIndex:It},[pt])}journalChunks(tt){const jt=tt.journalHeader;null!==this.journal&&null!==jt&&0!==tt.unjournaled.length&&(jt.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...jt},tt.unjournaled),tt.unjournaled=[],tt.lastJournalMs=performance.now())}closeSegment(tt){const jt=this.segment;this.segment=null,this.pendingCutUs=null,null!==jt&&(tt&&this.onSegmentEncoded(),this.journalChunks(jt),this.finishing=this.finishing.then((async()=>{let tt=null;try{await jt.mp4.finish()}catch(bt){tt=bt}jt.parts.finish(),this.post({type:"videoSegmentClosed",journalId:jt.journalId,parts:jt.parts.partCount}),null!==tt&&(console.error("Failed to finish a session replay video segment.",tt),this.onMuxFailed(tt instanceof Error?tt.message:String(tt)))})).catch((tt=>{console.error("Failed to close a session replay video segment.",tt)})))}whenFinished(){return this.finishing}}function vK(tt,jt){return null!==tt&&jt>=tt}class OK{constructor(tt,jt,bt,dt,qt){let Kt=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=tt,this.cssSize=bt,this.post=dt,this.encoderPreference=qt,this.quality=new Vt,this.limiter=void 0,this.segmenter=void 0,this.scaler=new lt,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.limiter=new ot(tt.maxFps),this.captureFps=tt.maxFps,this.segmenter=new NK(tt.segmentDurationMs,jt,dt,(()=>{this.encoderFailures=0}),Kt,(tt=>{this.stopVideo(`Muxer failed: ${tt}`)})),this.still=new vt(dt),this.stats=this.emptyStats()}handleFrame(tt,jt,bt){const dt=performance.now();try{this.stats.deliveredFrames++;const qt=tt.timestamp/1e3;if(this.segmenter.noteFrameArrival(qt),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(qt))return void this.stats.droppedForFpsCap++;if(this.still.offer(tt,this.segmenter.recordingMs(tt.timestamp)),null===bt)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(jt),this.noteCaptureFps(bt,dt),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(vK(this.rebuildDueMs,dt)||vK(this.fpsRebuildDueMs,dt))return void this.rebuild();if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,tt)}finally{tt.close();const jt=performance.now()-dt;this.stats.workerBusyMs+=jt,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,jt),this.maybePostStats(dt)}}resize(tt){0!==tt.width&&0!==tt.height&&(this.cssSize=tt,this.scheduleRebuildIfSizeChanged())}updateHealth(tt,jt){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const bt=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:tt,pingMs:jt});this.backpressureDropsSinceHealth=0,bt&&(this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:this.levelMaxFps(),reason:this.quality.getLastChangeReason()}),this.rebuildDueMs=performance.now())}setHidden(tt){return this.hidden=tt,tt?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(tt){this.suspended=!0;const jt=this.operations.then(tt).catch((tt=>{console.error("Session replay encoder operation failed.",tt)})).finally((()=>{this.operations===jt&&(this.suspended=!1)}));return this.operations=jt,jt}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var tt;null===(tt=this.active)||void 0===tt||tt.encoder.close(),this.active=null}async drainAndCloseSegment(){const tt=this.active;null===tt||await async function(tt,jt){let bt;const dt=new Promise((tt=>{bt=setTimeout((()=>{tt(!1)}),jt)}));try{return await Promise.race([tt.then((()=>!0)),dt])}finally{clearTimeout(bt)}}(tt.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(tt,"flush timed out")}encode(tt,jt){const bt=this.segmenter.needsKeyFrame(jt.timestamp)||jt.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;bt&&(this.lastKeyframeUs=jt.timestamp);const dt=this.scaleToEncoder(tt,jt);try{tt.encoder.encode(dt,{keyFrame:bt})}catch(qt){return void(qt instanceof DOMException&&("InvalidStateError"===qt.name||"EncodingError"===qt.name)?this.failEncoder(tt,qt.message):++this.refusedFrames>=30?this.failEncoder(tt,`refused 30 frames in a row: ${String(qt)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",qt))}finally{dt!==jt&&dt.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(tt,jt){let bt=jt;if(!this.scalerFailed)try{bt=this.scaler.scale(jt,tt.size)}catch(dt){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",dt)}return bt.displayWidth===tt.size.width&&bt.displayHeight===tt.size.height||(tt.sentMismatchedFrame=!0),bt}onEncoderOutput(tt,jt,bt){const dt=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(tt,jt,{containerCodec:bt.candidate.containerCodec,codec:bt.candidate.config.codec,width:bt.size.width,height:bt.size.height,fps:bt.fps}),this.stats.workerBusyMs+=performance.now()-dt}noteBackingSize(tt){null!==this.backingSize&&pt(this.backingSize,tt)||(this.backingSize=tt,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(tt,jt){this.captureFps=tt,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>.3*this.active.fps?this.fpsRebuildDueMs??=jt+2e3:this.fpsRebuildDueMs=null}targetSize(){var tt;const jt=Math.floor(this.config.maxMacroblocks*this.quality.getLevel().areaScale);return function(tt,jt,bt){const dt=jt.width*jt.height<tt.width*tt.height?jt:tt;let qt=It(Math.max(dt.width,64)),Kt=It(Math.max(dt.height,64));if(Tt({width:qt,height:Kt})>bt){const tt=qt,jt=Kt;for(qt=It(qt*Math.sqrt(16*bt*16/(qt*Kt))),Kt=It(qt*jt/tt);Tt({width:qt,height:Kt})>bt;)qt-=2,Kt=It(qt*jt/tt)}return{width:qt,height:Kt}}(this.cssSize,null!==(tt=this.backingSize)&&void 0!==tt?tt:this.cssSize,jt)}scheduleRebuildIfSizeChanged(){null===this.active||pt(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const tt=this.quality.getLevel(),jt=this.encodeFps(),bt=this.targetSize(),dt=function(tt){const jt={width:tt.width,height:tt.height,bitrate:tt.bitrate,framerate:tt.maxFps},bt=[],dt=[tt.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],qt=tt.preferQualityLatency?zt:Rt;for(const Kt of dt)for(const tt of rt)for(const dt of it)for(const Wt of qt)bt.push({config:{...jt,codec:tt,hardwareAcceleration:Kt,bitrateMode:dt,latencyMode:Wt,avc:{format:"avc"}},containerCodec:"avc"});return bt.push({config:{...jt,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),bt}({...bt,bitrate:Math.round(nt(this.config,bt,tt.areaScale)*jt/this.config.maxFps),maxFps:jt,...this.encoderPreference});let qt=null,Kt=0;for(let Ct=this.firstViableCandidate;Ct<dt.length&&null===qt;Ct++){const tt=await VideoEncoder.isConfigSupported(dt[Ct].config).catch((tt=>(console.warn("VideoEncoder.isConfigSupported threw.",dt[Ct].config,tt),null)));null!==tt&&void 0!==tt&&tt.supported&&(qt=dt[Ct],Kt=Ct,this.firstViableCandidate=Ct)}if(null===qt)return void this.markUnavailable(`No supported encoder config at ${bt.width}x${bt.height}`);const Wt=new VideoEncoder({output:(tt,jt)=>{this.onEncoderOutput(tt,jt,Dt)},error:tt=>{this.failEncoder(Dt,tt.message)}}),Dt={encoder:Wt,candidates:dt,candidateIndex:Kt,candidate:qt,size:bt,fps:jt,sentMismatchedFrame:!1};this.active=Dt,this.refusedFrames=0,this.limiter.setMaxFps(this.levelMaxFps()),this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{Wt.configure(qt.config)}catch(Qt){return void this.failEncoder(Dt,Qt instanceof Error?Qt.message:String(Qt))}this.scheduleRebuildIfSizeChanged()}levelMaxFps(){return Math.max(8,Math.round(this.config.maxFps*this.quality.getLevel().fpsScale))}encodeFps(){return Math.max(1,Math.min(this.levelMaxFps(),Math.round(this.captureFps)))}failEncoder(tt,jt){console.error("Session replay encoder failed.",tt.candidate.config,jt),this.active===tt&&(this.active=null,"closed"!==tt.encoder.state&&tt.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(tt,jt,bt){var dt;let qt=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const Kt=null===(dt=tt[jt])||void 0===dt?void 0:dt.config.hardwareAcceleration;if(!("prefer-hardware"===Kt&&bt||"no-preference"!==Kt&&qt))return jt+1;for(let Wt=jt+1;Wt<tt.length;Wt++)if(tt[Wt].config.hardwareAcceleration!==Kt)return Wt;return tt.length}(tt.candidates,tt.candidateIndex,tt.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${jt}`))}stopVideo(tt){if(this.unavailable)return;const jt=this.active;this.active=null,null!==jt&&"closed"!==jt.encoder.state&&jt.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(tt)}markUnavailable(tt){console.warn(`Session replay video stopped: ${tt}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:tt})}))}maybePostStats(tt){var jt,bt,dt,qt;const Kt=tt-this.statsWindowStartMs;if(Kt<5e3)return;const Wt=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:Kt,qualityLevel:this.quality.getLevelIndex(),codec:null!==(jt=null===Wt||void 0===Wt?void 0:Wt.candidate.config.codec)&&void 0!==jt?jt:null,hardwareAcceleration:null!==(bt=null===Wt||void 0===Wt?void 0:Wt.candidate.config.hardwareAcceleration)&&void 0!==bt?bt:null,encodeWidth:null!==(dt=null===Wt||void 0===Wt?void 0:Wt.size.width)&&void 0!==dt?dt:0,encodeHeight:null!==(qt=null===Wt||void 0===Wt?void 0:Wt.size.height)&&void 0!==qt?qt:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=tt}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let SK=null,MK=0;function HK(tt){let jt=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(tt,{transfer:jt})}self.onmessage=tt=>{const jt=tt.data;switch(jt.type){case"init":SK=new OK(jt.videoConfig,jt.partPlan,jt.cssSize,HK,jt.encoderPreference,jt.journalRecordingId&&Ct.supported?{recordingId:jt.journalRecordingId,journal:new Ct}:null);break;case"frame":if(null===SK){console.warn("Session replay video worker got a frame before its pipeline started"),jt.image.close();break}!function(tt,jt,bt,dt,qt){if(jt instanceof VideoFrame)return void tt.handleFrame(jt,dt,qt);let Kt;try{Kt=new VideoFrame(jt,{timestamp:bt})}catch(Wt){return 0===MK++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",Wt),void(30===MK&&tt.stopVideo(`Bitmap frames keep failing: ${Wt instanceof Error?Wt.message:String(Wt)}`))}finally{jt.close()}MK=0,tt.handleFrame(Kt,dt,qt)}(SK,jt.image,jt.timestampUs,jt.pp,jt.captureFps);break;case"resize":SK.resize(jt.cssSize);break;case"health":SK.updateHealth(jt.gameFps,jt.pingMs);break;case"hidden":SK.setHidden(jt.hidden);break;case"flush":SK.flushSegment();break;case"cut":SK.cutAtNextFrame();break;case"gameJoined":SK.gameJoined()}}})();', "Worker", void 0, bt.p + "sessionReplayVideo.worker.063b311c.worker.js")
    }

    function Jj(tt) {
      return Math.max(2, 2 * Math.floor(tt / 2))
    }

    function Vj(tt) {
      return Math.ceil(tt.width / 16) * Math.ceil(tt.height / 16)
    }
    class pj {
      constructor(tt) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / tt
      }
      setMaxFps(tt) {
        this.intervalMs = 1e3 / tt
      }
      shouldKeep(tt) {
        return !(tt < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = tt - this.nextDueMs > this.intervalMs ? tt + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class Ij {
      constructor(tt, jt, bt) {
        this.budgetMsPerSecond = tt, this.minFps = jt, this.smoothedCostMs = bt
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.affordableFps() < this.minFps
      }
      record(tt) {
        const jt = this.paused ? .5 : .05;
        this.smoothedCostMs += (tt - this.smoothedCostMs) * jt
      }
      maxFps(tt) {
        return this.paused ? .1 : Math.min(tt, this.affordableFps())
      }
      affordableFps() {
        return this.budgetMsPerSecond / this.smoothedCostMs
      }
    }
    class Tj {
      static isSupported() {
        const tt = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== tt && "requestFrame" in tt.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(tt, jt, bt) {
        this.onFrame = jt, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = tt.captureStream(0);
        const dt = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in dt ? dt : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(bt), this.video.requestVideoFrameCallback(this.onVideoFrame)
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
    class nj {
      constructor(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.worker = tt, this.grab = dt, this.onUnavailable = qt, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = bt.msPerSecond, this.frameCostFloorMs = bt.frameCostFloorMs, this.budget = new Ij(this.budgetMsPerSecond, 5, this.frameCostFloorMs), this.wantedFps = jt, this.captureFps = this.budgetedFps(), this.frameLimiter = new pj(this.captureFps)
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
          const jt = new Tj(tt.canvas, (tt => {
            this.onStreamFrame(tt)
          }), (tt => {
            this.stream === jt && (this.stop(), this.onUnavailable(`the canvas capture stream didn't play: ${tt instanceof Error?tt.message:String(tt)}`))
          }));
          this.stream = jt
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
          jt = this.render;
        if (null === jt) return;
        const bt = performance.now();
        if (null !== this.pendingGrab) {
          if (bt - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(tt)) return;
        const dt = {
          startMs: bt,
          timestampUs: Math.round(1e3 * tt),
          pp: {
            width: jt.canvas.width,
            height: jt.canvas.height
          },
          syncMs: 0,
          paused: this.isPaused()
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, dt) : "bitmap" === this.grab.path ? this.grabBitmap(jt.canvas, dt) : this.grabVideoFrame(jt.canvas, dt)
      }
      requestStreamFrame(tt, jt) {
        this.pendingGrab = jt;
        try {
          tt.request()
        } catch (bt) {
          return this.pendingGrab = null, void this.grabFailed(bt)
        }
        jt.syncMs = performance.now() - jt.startMs
      }
      grabVideoFrame(tt, jt) {
        let bt;
        try {
          bt = new VideoFrame(tt, {
            timestamp: jt.timestampUs
          })
        } catch (dt) {
          return void this.grabFailed(dt)
        }
        this.deliver(bt, jt), this.recordCost(Math.max(2 * (performance.now() - jt.startMs), this.frameCostFloorMs))
      }
      grabBitmap(tt, jt) {
        const bt = this.grab.cssSize(),
          dt = function(tt, jt, bt) {
            const dt = jt.width * jt.height < tt.width * tt.height ? jt : tt;
            let qt = Jj(Math.max(dt.width, 64)),
              Kt = Jj(Math.max(dt.height, 64));
            if (Vj({
                width: qt,
                height: Kt
              }) > bt) {
              const tt = qt,
                jt = Kt;
              for (qt = Jj(qt * Math.sqrt(16 * bt * 16 / (qt * Kt))), Kt = Jj(qt * jt / tt); Vj({
                  width: qt,
                  height: Kt
                }) > bt;) qt -= 2, Kt = Jj(qt * jt / tt)
            }
            return {
              width: qt,
              height: Kt
            }
          }(0 === bt.width ? jt.pp : bt, jt.pp, this.grab.maxMacroblocks);
        this.pendingGrab = jt, createImageBitmap(tt, {
          resizeWidth: dt.width,
          resizeHeight: dt.height,
          resizeQuality: "low"
        }).then((tt => {
          this.pendingGrab === jt ? (this.pendingGrab = null, this.deliverMeasured(tt, jt)) : tt.close()
        }), (tt => {
          this.pendingGrab === jt && (this.pendingGrab = null, this.grabFailed(tt))
        })), jt.syncMs = performance.now() - jt.startMs
      }
      onStreamFrame(tt) {
        const jt = this.pendingGrab;
        if (null === jt) return;
        this.pendingGrab = null;
        const bt = performance.now();
        let dt;
        try {
          dt = new VideoFrame(tt, {
            timestamp: jt.timestampUs
          })
        } catch (qt) {
          return void this.grabFailed(qt)
        }
        jt.syncMs += performance.now() - bt, this.deliverMeasured(dt, jt)
      }
      deliverMeasured(tt, jt) {
        const bt = performance.now();
        this.deliver(tt, jt), this.recordCost(Math.max(jt.syncMs + performance.now() - bt, this.frameCostFloorMs))
      }
      deliver(tt, jt) {
        const bt = {
          type: "frame",
          image: tt,
          timestampUs: jt.timestampUs,
          pp: jt.pp,
          captureFps: jt.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(bt, [tt])
        } catch (dt) {
          return tt.close(), void this.grabFailed(dt)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(tt) {
        this.budget.record(tt), this.applyFps()
      }
      grabFailed(tt) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", tt);
        !(tt instanceof DOMException && "InvalidStateError" === tt.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.onUnavailable(`canvas grabs keep failing: ${tt instanceof Error?tt.message:String(tt)}`))
      }
      applyFps() {
        const tt = this.budgetedFps();
        tt !== this.captureFps && (this.captureFps = tt, this.frameLimiter.setMaxFps(tt), this.isPaused() && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over a budget of ${this.budgetMsPerSecond} ms/s at 5 fps.`)))
      }
      isPaused() {
        return this.budgetMsPerSecond > 0 && this.budget.paused
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var oj = bt(1340);
    class rj {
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
        const tt = (0, oj.J)().gameRender();
        if (null === tt || tt.canvas === this.canvas) return tt;
        const jt = null !== this.canvas;
        return this.canvas = tt.canvas, this.observe(tt.canvas), jt ? this.events.onCanvasSwapped(tt) : this.events.onFirstCanvas(tt), tt
      }
      stop() {
        var tt, jt;
        null === (tt = this.resizeObserver) || void 0 === tt || tt.disconnect(), null === (jt = this.listeners) || void 0 === jt || jt.abort()
      }
      observe(tt) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: jt
        } = this.listeners;
        tt.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: jt
        }), tt.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: jt
        });
        const bt = tt.getBoundingClientRect();
        this.size = {
          width: Math.round(bt.width),
          height: Math.round(bt.height)
        }, this.resizeObserver = new ResizeObserver((tt => {
          const jt = tt[tt.length - 1].contentRect,
            bt = {
              width: Math.round(jt.width),
              height: Math.round(jt.height)
            };
          0 !== bt.width && 0 !== bt.height && (this.size = bt, this.events.onResized(bt))
        })), this.resizeObserver.observe(tt)
      }
    }
    const ij = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      Rj = 12e4;
    class zj extends Error {
      constructor(tt, jt) {
        super(jt), this.reason = tt
      }
    }
    class lj {
      constructor(tt, jt, bt, dt, qt) {
        this.access = tt, this.uploadToken = jt, this.transport = bt, this.callbacks = dt, this.options = qt, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      open(tt, jt) {
        this.segments.set(tt, {
          journalId: tt,
          sequence: jt,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(tt, jt) {
        const bt = this.segments.get(tt);
        if (void 0 !== bt) {
          bt.parts.push(jt), bt.bytes += jt.bytes.byteLength, !bt.cut && null === bt.totalParts && bt.bytes > this.options.maxHeldBytes / 2 && (bt.cut = !0, this.callbacks.cut());
          for (const tt of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(tt, "byteCap"), this.downUntilMs = this.options.nowMs() + Rj
          }
          this.pump()
        }
      }
      close(tt, jt) {
        const bt = this.segments.get(tt);
        void 0 !== bt && (bt.totalParts = jt, this.pump())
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
        for (const jt of this.segments.values()) tt += jt.bytes;
        return tt
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let jt = this.nextWork(); null !== jt; jt = this.nextWork()) try {
            await this.advance(jt)
          } catch (tt) {
            console.warn(`Session replay part joiner failed on video segment ${jt.sequence}; uploading it straight to storage.`, tt), tt instanceof zj || (this.downUntilMs = this.options.nowMs() + Rj), this.handBack(jt, tt instanceof zj ? tt.reason : "unreachable")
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
        for (let jt = 0; this.owns(tt.journalId); jt++) {
          const bt = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: tt.sequence,
            parts: tt.parts.length
          })));
          if (!this.owns(tt.journalId)) return;
          if ("stored" === bt.outcome && bt.stored.parts === tt.parts.length) return this.segments.delete(tt.journalId), void this.callbacks.stored(tt.journalId, tt.sequence, bt.stored);
          if ("missing" !== bt.outcome || jt >= 2) throw this.failure(bt);
          for (const jt of bt.parts) {
            if (!this.owns(tt.journalId)) return;
            const bt = tt.parts[jt];
            if (void 0 === bt) throw new zj("missing", `the joiner asked for part ${jt} of ${tt.parts.length}`);
            this.expectHeld(await this.sendPart(tt, bt))
          }
        }
      }
      sendPart(tt, jt) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: tt.sequence,
          index: jt.index,
          meta: {
            ...jt.meta,
            startMs: Math.round(jt.meta.startMs),
            endMs: Math.round(jt.meta.endMs)
          },
          completeUntilUs: jt.completeUntilUs
        }, jt.bytes)))
      }
      expectHeld(tt) {
        if ("buffered" !== tt.outcome) throw this.failure(tt)
      }
      failure(tt) {
        if ("refused" === tt.outcome) {
          this.refused = !0;
          for (const tt of [...this.segments.values()]) this.handBack(tt, "refused");
          return new zj("refused", `refused: ${tt.reason}`)
        }
        const jt = "stored" === tt.outcome ? "shortStored" : "missing" === tt.outcome ? "missing" : "closed";
        return new zj(jt, `answered ${tt.outcome}`)
      }
      async request(tt) {
        for (let bt = 1;; bt++) {
          try {
            return await tt()
          } catch (jt) {
            if (bt >= 3) throw jt
          }
          await this.options.wait(1e3 * 2 ** (bt - 1))
        }
      }
      handBack(tt, jt) {
        this.segments.delete(tt.journalId) && (this.stats.handBacks[jt]++, this.callbacks.handBack(tt.journalId, tt.sequence, tt.parts, tt.totalParts))
      }
    }
    const Bj = ut.d;
    class Yj {
      constructor(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = tt, this.uploadToken = jt, this.nextTelemetrySequence = bt, this.queuedDomAfter = dt, this.nowMs = qt, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(tt, jt, bt, dt, qt) {
        const Kt = this.segment(tt, jt, bt, dt);
        if (void 0 === qt) return void this.request(Kt, 0);
        const Wt = qt.then((() => {
          this.stopped || this.segments.get(vj(tt, jt)) !== Kt || Kt.requested || this.request(Kt, 0), this.videoDue === Wt && (this.videoDue = null)
        }));
        this.videoDue = Wt
      }
      async takeDom(tt) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, tt);
        const jt = this.dom;
        if ((null === jt || void 0 === jt ? void 0 : jt.sequence) !== tt) return;
        this.dom = null;
        const bt = await jt.upload;
        return void 0 !== bt && Nj(bt, this.nowMs()) ? bt.upload : void 0
      }
      async get(tt, jt, bt, dt, qt) {
        const Kt = this.segment(tt, jt, bt, qt),
          Wt = Kt.requests.find((tt => dt >= tt.first && dt < tt.end));
        if (void 0 === this.valid(Kt, dt) && void 0 !== Wt) {
          const tt = await Wt.answer.catch((() => null));
          if (null !== tt && "rejected" in tt) return tt
        }
        let Dt = this.valid(Kt, dt);
        if (void 0 === Dt) {
          const tt = await this.request(Kt, dt).answer;
          if ("rejected" in tt) return tt;
          Dt = tt[0]
        }
        return Dt
      }
      takeTelemetry(tt) {
        const jt = this.telemetry;
        if ((null === jt || void 0 === jt ? void 0 : jt.sequence) === tt) return this.telemetry = null, Nj(jt.ED, this.nowMs()) ? jt.ED.target : void 0
      }
      peek(tt, jt, bt) {
        const dt = this.segments.get(vj(tt, jt));
        return void 0 === dt ? void 0 : this.valid(dt, bt)
      }
      expire(tt, jt, bt) {
        const dt = this.segments.get(vj(tt, jt)),
          qt = null === dt || void 0 === dt ? void 0 : dt.ED.get(bt);
        if (void 0 !== dt && void 0 !== qt)
          for (const [Kt, Wt] of dt.ED) Wt.expiresAtMs <= qt.expiresAtMs && dt.ED.delete(Kt)
      }
      stop() {
        this.stopped = !0
      }
      forget(tt, jt) {
        this.segments.delete(vj(tt, jt))
      }
      segment(tt, jt, bt, dt) {
        const qt = vj(tt, jt);
        let Kt = this.segments.get(qt);
        return void 0 === Kt && (Kt = {
          kind: tt,
          sequence: jt,
          contentType: bt,
          slots: dt,
          ED: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(qt, Kt)), Kt
      }
      valid(tt, jt) {
        const bt = tt.ED.get(jt);
        return void 0 !== bt && Nj(bt, this.nowMs()) ? bt.target : void 0
      }
      telemetryToAskFor() {
        const tt = this.nextTelemetrySequence(),
          jt = this.telemetry;
        return this.telemetryAsked === tt || null !== jt && jt.sequence === tt && Nj(jt.ED, this.nowMs()) ? null : tt
      }
      domToAskFor() {
        var tt;
        const jt = this.queuedDomAfter(this.domTaken);
        return null === jt || jt.sequence === (null === (tt = this.dom) || void 0 === tt ? void 0 : tt.sequence) ? null : jt
      }
      request(tt, jt) {
        const bt = jt < tt.slots.count ? tt.slots.count : jt + 1,
          dt = this.nowMs();
        tt.requested = !0;
        const qt = "video" === tt.kind ? this.telemetryToAskFor() : null;
        null !== qt && (this.telemetryAsked = qt);
        const Kt = "video" === tt.kind ? this.domToAskFor() : null,
          Wt = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: tt.kind,
            sequence: tt.sequence,
            contentType: tt.contentType,
            parts: {
              first: jt,
              count: bt - jt,
              maxBytes: tt.slots.maxBytes
            },
            ...null === qt ? {} : {
              nextTelemetry: {
                sequence: qt,
                maxBytes: Bj
              }
            },
            ...null === Kt ? {} : {
              dom: Kt
            }
          });
        if (null !== Kt) {
          const tt = Wt.then((tt => {
            if ("rejected" in tt || void 0 === tt.domUpload) return;
            const {
              expiresInSecs: jt,
              ...bt
            } = tt.domUpload;
            return {
              upload: bt,
              expiresAtMs: dt + 1e3 * jt
            }
          }), (() => {
            var tt;
            (null === (tt = this.dom) || void 0 === tt ? void 0 : tt.sequence) === Kt.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: Kt.sequence,
            upload: tt
          }
        }
        const Dt = Wt.then((bt => {
            var Kt, Wt;
            if ("rejected" in bt) return bt;
            const Dt = dt + 1e3 * bt.expiresInSecs;
            bt.targets.forEach(((bt, dt) => {
              tt.ED.set(jt + dt, {
                target: bt,
                expiresAtMs: Dt
              })
            }));
            return null !== qt && qt >= this.nextTelemetrySequence() && (null !== (Kt = null === (Wt = this.telemetry) || void 0 === Wt ? void 0 : Wt.sequence) && void 0 !== Kt ? Kt : -1) <= qt && void 0 !== bt.telemetryTarget && (this.telemetry = {
              sequence: qt,
              ED: {
                target: bt.telemetryTarget,
                expiresAtMs: Dt
              }
            }), bt.targets
          })),
          Qt = {
            first: jt,
            end: bt,
            answer: Dt
          };
        tt.requests.push(Qt);
        const Ct = () => {
          tt.requests.splice(tt.requests.indexOf(Qt), 1), null !== qt && this.telemetryAsked === qt && (this.telemetryAsked = null)
        };
        return Dt.then(Ct, Ct), Qt
      }
    }

    function Nj(tt, jt) {
      return tt.expiresAtMs - 6e4 > jt
    }

    function vj(tt, jt) {
      return `${tt}:${jt}`
    }
    const Oj = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function Sj(tt) {
      return new Promise((jt => {
        const bt = () => {
            clearTimeout(dt), window.removeEventListener("online", bt), jt()
          },
          dt = setTimeout(bt, tt);
        window.addEventListener("online", bt)
      }))
    }
    const Mj = ["video", "dom"],
      Hj = "video",
      cj = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      sj = "an earlier part of its segment was dropped",
      mj = new Set([403, 408, 409, 429]),
      ej = new Set(["RequestTimeout", "IncompleteBody"]);
    class Uj {
      constructor(tt, jt, bt, dt) {
        this.transport = tt, this.uploadToken = jt, this.options = bt, this.callbacks = dt, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new Yj(tt, jt, (() => {
          var tt;
          return null !== (tt = this.nextSequence.get("telemetry")) && void 0 !== tt ? tt : 0
        }), (tt => {
          const jt = this.queue.find((jt => "dom" === jt.kind && jt.sequence > tt));
          return void 0 === jt ? null : {
            sequence: jt.sequence,
            byteLength: jt.bytes.byteLength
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
            kind: jt,
            sequence: bt,
            meta: dt
          } = tt;
          return {
            kind: jt,
            sequence: bt,
            meta: dt
          }
        }))
      }
      openSegment(tt, jt, bt, dt) {
        const qt = this.takeSequence(tt);
        return this.prefetchTargets(tt, qt, jt, bt, dt), qt
      }
      prefetchTargets(tt, jt, bt, dt, qt) {
        this.stopped || this.targets.prefetch(tt, jt, bt, dt, qt)
      }
      peekTarget(tt, jt, bt) {
        return this.targets.peek(tt, jt, bt)
      }
      closeSegment(tt, jt) {
        this.targets.forget(tt, jt), tt === Hj && this.brokenSegments.delete(jt)
      }
      enqueue(tt) {
        var jt, bt;
        const dt = null !== (jt = null === (bt = tt.part) || void 0 === bt ? void 0 : bt.sequence) && void 0 !== jt ? jt : null;
        if (this.stopped) return this.callbacks.onDropped(tt, "uploader stopped", dt), null;
        if (null !== dt && tt.kind === Hj && this.brokenSegments.has(dt)) return this.callbacks.onDropped(tt, sj, dt), null;
        "still" === tt.kind && this.removeQueued(tt.kind);
        const qt = {
            ...tt,
            sequence: null !== dt && void 0 !== dt ? dt : this.takeSequence(tt.kind)
          },
          Kt = this.queue.findIndex(((jt, bt) => (bt > 0 || !this.uploadInFlight) && cj[jt.kind] > cj[tt.kind]));
        return this.queue.splice(-1 === Kt ? this.queue.length : Kt, 0, qt), this.queuedBytes += tt.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(qt) ? qt.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const tt of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= tt.bytes.byteLength, this.callbacks.onDropped(tt, "uploader stopped", tt.sequence)
      }
      takeSequence(tt) {
        var jt;
        const bt = null !== (jt = this.nextSequence.get(tt)) && void 0 !== jt ? jt : 0;
        return this.nextSequence.set(tt, bt + 1), bt
      }
      removeQueued(tt) {
        for (let jt = this.queue.length - 1; jt >= (this.uploadInFlight ? 1 : 0); jt--)
          if (this.queue[jt].kind === tt) {
            const [tt] = this.queue.splice(jt, 1);
            this.queuedBytes -= tt.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const tt of Mj)
          for (const jt of [!1, !0])
            for (let bt = this.uploadInFlight ? 1 : 0; bt < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const dt = this.queue[bt];
              if (dt.kind !== tt || !0 === dt.dropLast && !jt) {
                bt++;
                continue
              }
              const [qt] = this.queue.splice(bt, 1);
              this.queuedBytes -= qt.bytes.byteLength, this.callbacks.onDropped(qt, "backlog over cap", qt.sequence), this.segmentBroken(qt)
            }
      }
      segmentBroken(tt) {
        if (void 0 !== tt.part && tt.kind === Hj) {
          this.brokenSegments.add(tt.sequence);
          for (let jt = this.queue.length - 1; jt >= (this.uploadInFlight ? 1 : 0); jt--) {
            const bt = this.queue[jt];
            bt.kind === Hj && void 0 !== bt.part && bt.sequence === tt.sequence && (this.queue.splice(jt, 1), this.queuedBytes -= bt.bytes.byteLength, this.callbacks.onDropped(bt, sj, bt.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const tt = this.queue[0];
            this.uploadInFlight = !0;
            const jt = await this.upload(tt);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= tt.bytes.byteLength, "uploaded" !== jt.type ? (this.callbacks.onDropped(tt, jt.reason, tt.sequence), this.segmentBroken(tt), "refused" !== jt.type || this.stopped || "telemetry" !== tt.kind || (console.warn(`Session replay uploads refused (${jt.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(jt.reason))) : this.callbacks.onUploaded(tt, tt.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(tt) {
        let jt = null,
          bt = 0;
        for (let qt = 1;; qt++) {
          try {
            if (null === jt) {
              const bt = await this.requestTarget(tt);
              if ("rejected" in bt) {
                if (!bt.retryable) return {
                  type: "refused",
                  reason: bt.reason
                };
                throw new Error(`rejected for now: ${bt.reason}`)
              }
              jt = bt
            }
            try {
              "put" === jt.type ? await this.transport.put(jt.url, tt.bytes, tt.contentType, jt.ifNoneMatch) : await this.transport.post(jt.target, tt.bytes, tt.contentType)
            } catch (dt) {
              if (dt instanceof Xt.e && null !== dt.status && dt.status < 500 && !mj.has(dt.status) && (null === dt.storageCode || !ej.has(dt.storageCode))) return console.warn(`Session replay ${tt.kind} segment ${tt.sequence} refused by storage:`, dt), {
                type: "dropped",
                reason: dt.message
              };
              throw dt
            }
            return {
              type: "uploaded"
            }
          } catch (dt) {
            const qt = dt instanceof Error ? dt.message : String(dt),
              Kt = void 0 === tt.part ? "" : ` part ${tt.part.index}`;
            if (console.warn(`Session replay ${tt.kind} segment ${tt.sequence}${Kt} upload failed:`, dt), dt instanceof Xt.e && (403 === dt.status && (jt = null, void 0 !== tt.part && this.targets.expire(tt.kind, tt.sequence, tt.part.index)), ++bt >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: qt
            }
          }
          const Kt = Math.min(3e4, this.options.baseBackoffMs * 2 ** (qt - 1));
          if (await this.options.wait(Kt * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(tt) {
        const {
          part: jt
        } = tt;
        if (void 0 !== jt) {
          const bt = await this.targets.get(tt.kind, tt.sequence, tt.contentType, jt.index, jt.slots);
          return "rejected" in bt ? bt : {
            type: "post",
            target: bt
          }
        }
        const bt = "dom" === tt.kind ? await this.targets.takeDom(tt.sequence) : void 0;
        if (void 0 !== bt) return {
          type: "put",
          url: bt.uploadUrl,
          ifNoneMatch: bt.ifNoneMatch
        };
        const dt = "telemetry" === tt.kind && tt.bytes.byteLength <= Bj ? this.targets.takeTelemetry(tt.sequence) : void 0;
        if (void 0 !== dt) return {
          type: "post",
          target: dt
        };
        const qt = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: tt.kind,
          sequence: tt.sequence,
          contentType: tt.contentType,
          byteLength: tt.bytes.byteLength
        });
        return "rejected" in qt ? qt : {
          type: "put",
          url: qt.uploadUrl,
          ifNoneMatch: qt.ifNoneMatch
        }
      }
    }
    class Gj {
      constructor(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = tt, this.slots = jt, this.manifest = bt, this.journal = dt, this.cut = qt, this.joiner = Kt, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(tt, jt) {
        switch (tt.type) {
          case "videoSegmentOpened": {
            var bt, dt;
            if (null !== (bt = this.joiner) && void 0 !== bt && bt.accepting) {
              var qt;
              const jt = this.uploader.takeSequence("video");
              this.joiner.open(tt.journalId, jt), this.openJournalId = tt.journalId, null === (qt = this.journal) || void 0 === qt || qt.videoQueued(tt.journalId, jt);
              break
            }
            const Kt = this.uploader.openSegment("video", "video/mp4", this.slots, jt);
            this.segments.set(tt.journalId, {
              sequence: Kt,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = tt.journalId, null === (dt = this.journal) || void 0 === dt || dt.videoQueued(tt.journalId, Kt);
            break
          }
          case "videoPart": {
            var Kt;
            if (null !== (Kt = this.joiner) && void 0 !== Kt && Kt.owns(tt.journalId)) {
              const {
                index: jt,
                bytes: bt,
                meta: dt,
                completeUntilUs: qt,
                completeUntilIndex: Kt
              } = tt;
              this.joiner.addPart(tt.journalId, {
                index: jt,
                bytes: bt,
                meta: dt,
                completeUntilUs: qt,
                completeUntilIndex: Kt
              });
              break
            }
            const jt = this.segments.get(tt.journalId);
            void 0 !== jt && this.enqueuePart(tt.journalId, jt.sequence, tt);
            break
          }
          case "videoSegmentClosed": {
            var Wt;
            if (null !== (Wt = this.joiner) && void 0 !== Wt && Wt.owns(tt.journalId)) {
              var Dt;
              if (this.openJournalId === tt.journalId && (this.openJournalId = null), tt.parts > 0) this.joiner.close(tt.journalId, tt.parts);
              else this.joiner.forget(tt.journalId), null === (Dt = this.journal) || void 0 === Dt || Dt.videoSettled(tt.journalId);
              break
            }
            const jt = this.segments.get(tt.journalId);
            if (void 0 === jt) break;
            jt.totalParts = tt.parts, this.openJournalId === tt.journalId && (this.openJournalId = null), this.maybeDone(tt.journalId, jt);
            break
          }
        }
      }
      joinedStored(tt, jt, bt) {
        this.manifest.setVideoSegment(jt, bt.meta, null), this.storedWhole.set(jt, tt)
      }
      joinedHandedBack(tt, jt, bt, dt) {
        const qt = {
          sequence: jt,
          settledParts: 0,
          totalParts: dt,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(tt, qt), this.uploader.prefetchTargets("video", jt, "video/mp4", this.slots);
        for (const Kt of bt) this.enqueuePart(tt, jt, Kt)
      }
      enqueuePart(tt, jt, bt) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: bt.bytes,
          meta: {
            type: "video",
            meta: bt.meta,
            journalId: tt,
            index: bt.index,
            completeUntilUs: bt.completeUntilUs,
            completeUntilIndex: bt.completeUntilIndex
          },
          part: {
            sequence: jt,
            index: bt.index,
            slots: this.slots
          }
        })
      }
      landed(tt, jt) {
        if (null !== tt.completeUntilUs && tt.meta.endMs > tt.meta.startMs) {
          var bt, dt;
          const qt = this.segments.get(tt.journalId);
          void 0 !== qt && (qt.landedParts = tt.index + 1), this.manifest.setVideoSegment(jt, tt.meta, tt.index + 1), null === (bt = this.journal) || void 0 === bt || bt.videoPartLanded(tt.journalId, {
            partsLanded: tt.index + 1,
            completeUntilUs: tt.completeUntilUs,
            meta: tt.meta
          }, null !== (dt = tt.completeUntilIndex) && void 0 !== dt ? dt : 0)
        }
        this.settled(tt)
      }
      dropped(tt) {
        this.settled(tt), tt.journalId === this.openJournalId && tt.journalId !== this.cutJournalId && (this.cutJournalId = tt.journalId, this.cut())
      }
      listed(tt, jt) {
        if (null !== jt)
          for (const [dt, qt] of this.segments) qt.sequence === tt && (qt.listedParts = Math.max(qt.listedParts, jt), this.maybeDone(dt, qt));
        else {
          const jt = this.storedWhole.get(tt);
          var bt;
          void 0 !== jt && (this.storedWhole.delete(tt), null === (bt = this.journal) || void 0 === bt || bt.videoSettled(jt))
        }
      }
      settled(tt) {
        const jt = this.segments.get(tt.journalId);
        void 0 !== jt && (jt.settledParts++, this.maybeDone(tt.journalId, jt))
      }
      maybeDone(tt, jt) {
        if (null === jt.totalParts || jt.settledParts < jt.totalParts) return;
        const bt = jt.listedParts >= jt.landedParts;
        var dt, qt;
        jt.uploaded || (jt.uploaded = !0, this.uploader.closeSegment("video", jt.sequence), bt || null === (dt = this.journal) || void 0 === dt || dt.videoUploaded(tt));
        bt && (this.segments.delete(tt), null === (qt = this.journal) || void 0 === qt || qt.videoSettled(tt))
      }
    }
    var xj = bt(4102),
      hj = bt(5423);
    class Zj {
      constructor(tt, jt) {
        this.deps = tt, this.videoStatus = jt, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new rj({
          onFirstCanvas: tt => {
            this.attachToCanvas(tt)
          },
          onCanvasSwapped: tt => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && (this.capture.start(tt), this.postToWorker({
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
        if (null !== this.deps.videoConfig && "recorded" === this.videoStatus) try {
          this.startVideo(tt, this.deps.videoConfig)
        } catch (jt) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", jt), this.videoUnavailable(`video couldn't start: ${jt instanceof Error?jt.message:String(jt)}`)
        }
      }
      startVideo(tt, jt) {
        var bt, dt, qt;
        const Kt = new Cj,
          Wt = (0, dj.n)(jt),
          Dt = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          Qt = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => Ct), Dt),
          Ct = new Gj(this.deps.uploader, Wt, this.deps.manifest, this.deps.journal, Dt, Qt);
        Kt.onmessage = tt => {
          this.onWorkerMessage(tt.data, Ct)
        }, Kt.onerror = tt => {
          console.error("Session replay video worker error.", tt.message), this.worker === Kt && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${tt.message||"it didn't load"}`))
        }, this.worker = Kt, this.uploads = Ct, this.joiner = Qt, this.deps.debug.joiner = null !== (bt = null === Qt || void 0 === Qt ? void 0 : Qt.stats) && void 0 !== bt ? bt : null, this.videoStarted = !0, this.deps.stills.start();
        const Jt = (0, Ht.getOperatingSystem)(),
          Vt = (0, Mt.d)();
        this.postToWorker({
          type: "init",
          videoConfig: jt,
          partPlan: {
            ...Wt,
            partDurationMs: jt.partDurationMs,
            keyframeIntervalMs: jt.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: jt.softwareEncoderPlatforms.includes(Jt),
            preferQualityLatency: "ios" === Jt
          },
          journalRecordingId: null !== (dt = null === (qt = this.deps.journal) || void 0 === qt ? void 0 : qt.recordingId) && void 0 !== dt ? dt : null
        });
        const pt = function(tt, jt, bt, dt) {
          const qt = dt && tt.streamGrabEngines.includes(bt) ? "stream" : tt.videoFrameGrabPlatforms.includes(jt) ? "videoFrame" : "bitmap";
          return {
            path: qt,
            frameCostFloorMs: Math.max(tt.captureFrameCostFloorMs, "stream" === qt ? 2.5 : 0, "ios" === jt ? 3.5 : 0)
          }
        }(jt, Jt, Vt, Tj.isSupported() && !tt.renderer.endsWith("webgpu"));
        this.capture = new nj(Kt, jt.maxFps, {
          msPerSecond: jt.captureBudgetMsPerSecond,
          frameCostFloorMs: pt.frameCostFloorMs
        }, {
          path: pt.path,
          maxMacroblocks: jt.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, (tt => {
          this.endVideo(), this.videoStopped("stopped_error", tt)
        })), this.capture.start(tt)
      }
      createJoiner(tt, jt, bt) {
        return new lj(tt, this.deps.recording.uploadToken, new Ft(tt.url), {
          stored: (tt, bt, dt) => {
            jt().joinedStored(tt, bt, dt), this.deps.pageExit.segmentLanded()
          },
          handBack: (tt, bt, dt, qt) => {
            jt().joinedHandedBack(tt, bt, dt, qt)
          },
          cut: bt
        }, {
          wait: Sj,
          nowMs: Date.now,
          maxHeldBytes: ij[this.deps.platformType]
        })
      }
      onWorkerMessage(tt, jt) {
        var bt, dt, qt, Kt;
        switch (tt.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            jt.onWorkerMessage(tt, "videoSegmentOpened" === tt.type ? null === (bt = this.deps.dom()) || void 0 === bt ? void 0 : bt.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(tt, document.hidden);
            break;
          case "stats":
            qt = this.deps.debug, Kt = tt.stats, qt.workerStats.push(Kt), qt.workerStats.length > 120 && qt.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(tt.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = tt.level, null === (dt = this.capture) || void 0 === dt || dt.setMaxFps(tt.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, kt.d)(),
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
        var jt, bt;
        null === (jt = this.capture) || void 0 === jt || jt.stop(), this.capture = null, null === (bt = this.worker) || void 0 === bt || bt.terminate(), this.worker = null, this.videoStopped("stopped_error", tt)
      }
      videoStopped(tt, jt) {
        "recorded" !== this.videoStatus || this.deps.isStopped() || (this.deps.debug.videoUnavailableReason = jt, "stopped_error" === tt && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(tt, jt))
      }
      setVideoStatus(tt, jt) {
        this.videoStatus = tt, (0, xj.i)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, hj.h)(tt, jt)
      }
      maybeLogStats(tt) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const jt = Math.round(1e3 * tt.encodedFrames / tt.windowMs);
        console.warn(`Session replay stats: ${jt} fps encoded, ${tt.encodeWidth}x${tt.encodeHeight} ${tt.hardwareAcceleration}`)
      }
      onCellular() {
        "recorded" === this.videoStatus && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var tt;
        null === (tt = this.capture) || void 0 === tt || tt.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const jt = this.worker;
        this.worker = null, setTimeout((() => {
          null === jt || void 0 === jt || jt.terminate()
        }), 15e3)
      }
      postToWorker(tt) {
        var jt;
        null === (jt = this.worker) || void 0 === jt || jt.postMessage(tt)
      }
    }
    const Pj = 3 * ut.d / 4,
      uj = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var gj = bt(41305);
    const Xj = {
        count: 1,
        maxBytes: dj.k
      },
      Ej = "image/jpeg";
    class Fj {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ut.e;
        this.uploader = tt, this.manifest = jt, this.relay = bt, this.keepalive = dt, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(tt, jt) {
        let {
          bytes: bt,
          small: dt,
          atMs: qt
        } = tt;
        const Kt = bt.byteLength <= Xj.maxBytes ? bt : dt;
        null !== Kt && (this.latest = {
          bytes: Kt,
          small: dt,
          atMs: qt
        }, jt && this.upload())
      }
      upload() {
        var tt, jt;
        const bt = this.latest;
        if (this.stopped || null === bt || bt.atMs <= (null !== (tt = null === (jt = this.queued) || void 0 === jt ? void 0 : jt.atMs) && void 0 !== tt ? tt : -1 / 0)) return;
        const dt = this.takeSequence();
        this.queued = {
          atMs: bt.atMs,
          sequence: dt
        }, this.uploader.enqueue({
          kind: "still",
          contentType: Ej,
          bytes: bt.bytes,
          meta: {
            type: "still",
            atMs: bt.atMs,
            sequence: dt
          },
          part: {
            sequence: dt,
            index: 0,
            slots: Xj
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
        var tt, jt, bt, dt;
        const qt = this.latest;
        if (this.stopped || null === qt || qt.atMs <= (null !== (tt = null === (jt = this.manifest.contents.still) || void 0 === jt ? void 0 : jt.atMs) && void 0 !== tt ? tt : -1 / 0)) return;
        const Kt = (null === (bt = this.queued) || void 0 === bt ? void 0 : bt.atMs) === qt.atMs ? this.queued : null;
        if (null !== Kt && this.keepalive.isInFlight(Ej)) return void this.manifest.setStill(qt.atMs, Kt.sequence);
        const Wt = null !== (dt = null === Kt || void 0 === Kt ? void 0 : Kt.sequence) && void 0 !== dt ? dt : this.nextSequence,
          Dt = this.uploader.peekTarget("still", Wt, 0);
        if (void 0 !== Dt)
          for (const Qt of [qt.bytes, qt.small])
            if (null !== Qt && this.sendBeacon(Dt, Qt)) return null === Kt && this.takeSequence(), void this.manifest.setStill(qt.atMs, Wt)
      }
      sendBeacon(tt, jt) {
        var bt, dt;
        const qt = null !== (bt = null === (dt = this.relay) || void 0 === dt ? void 0 : dt.beacon({
          method: "POST",
          url: tt.url,
          fields: tt.fields
        }, jt, Ej, this.keepalive)) && void 0 !== bt ? bt : null;
        if (null !== qt) return qt;
        const {
          form: Kt,
          byteLength: Wt
        } = (0, gj.g)(tt, jt, Ej);
        return this.keepalive.sendUploadBeacon(tt.url, Kt, Wt)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const tt = this.nextSequence++;
        return this.prefetchNext(), tt
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, Ej, Xj)
      }
    }
    var yj = bt(5434),
      Lj = bt(41314),
      kj = bt(41323),
      fj = bt(41327),
      wj = bt(7458),
      Aj = bt(7460);

    function tb(tt) {
      return 50 * Math.floor(tt / 50)
    }
    class jb {
      constructor() {
        this.writer = new wj.c((0, kt.d)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.carriedBytes = 0
      }
      attach(tt, jt) {
        null !== tt && (this.setActionBits(tt.getActionBits(), (0, kt.d)()), this.unsubscribers.push(tt.onKey(((tt, jt, bt, dt, qt, Kt) => {
          const Wt = (0, Aj.h)(tt);
          qt ? this.writer.writeKey(tb(Kt), Wt, jt, bt, dt) : 0 !== Wt && null === (0, Aj.k)(tt) && this.writer.writeKey(tb(Kt), 0, jt, bt, dt)
        })), tt.onActions(((tt, jt) => {
          this.setActionBits(tt, jt)
        })), tt.onPointerLock(((tt, jt) => {
          this.writer.writeEvent(jt, tt ? "pointerLocked" : "pointerUnlocked")
        })))), this.unsubscribers.push((0, oj.C)((() => {
          const tt = (0, oj.k)();
          this.writer.writeFrame((0, kt.d)() - tt, tt), this.framesSinceFpsSample++, jt()
        })))
      }
      writeState(tt, jt) {
        this.writer.writeState((0, kt.d)(), {
          backingWidth: tt.canvas.width,
          backingHeight: tt.canvas.height,
          cssWidth: tt.cssWidth,
          cssHeight: tt.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: tt.renderer,
          pingMs: tt.pingMs,
          hidden: jt,
          qualityLevel: tt.qualityLevel
        })
      }
      writeEvent(tt) {
        this.writer.writeEvent((0, kt.d)(), tt)
      }
      sampleFps() {
        const tt = performance.now(),
          jt = tt - this.lastFpsSampleMs,
          bt = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = tt, this.framesSinceFpsSample = 0, 0 === bt || jt <= 0 ? null : 1e3 * bt / jt
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const tt = this.writer.chunkStartMs,
          jt = (0, kt.d)(),
          bt = this.writer.takeChunk(jt);
        return this.carriedBytes = 0, 0 !== this.actionBits && (this.writer.writeActions(jt, this.actionBits), this.carriedBytes = this.writer.recordBytes), {
          bytes: bt,
          startMs: tt,
          endMs: jt
        }
      }
      stop() {
        for (const tt of this.unsubscribers) tt();
        this.unsubscribers = []
      }
      setActionBits(tt, jt) {
        tt !== this.actionBits && (this.actionBits = tt, this.writer.writeActions(tb(jt), tt))
      }
    }
    var bb = bt(5447),
      db = bt(41335);
    class qb {
      constructor(tt, jt) {
        var bt;
        this.recording = tt, this.telemetry = new jb, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const dt = jt.dryRun ? null : null !== (bt = tt.partJoiner) && void 0 !== bt ? bt : null,
          qt = null === dt ? null : (0, gt.h)(yt(dt)),
          Wt = jt.dryRun ? new gj.b : new gj.e((0, St.d)().segmentUploadUrl, {
            relay: qt
          });
        var Qt, Ct;
        this.videoConfig = jt.dryRun ? function(tt) {
          var jt, bt, dt, qt;
          const Wt = Kt[tt],
            Dt = st.f.getItem("replaySkipLowMemory"),
            Qt = "boolean" === typeof Dt ? Dt : null;
          return {
            ...Wt,
            maxFps: null !== (jt = Ut("replayMaxFps")) && void 0 !== jt ? jt : Wt.maxFps,
            maxMacroblocks: null !== (bt = Ut("replayMaxMacroblocks")) && void 0 !== bt ? bt : Wt.maxMacroblocks,
            captureBudgetMsPerSecond: null !== (dt = Ut("replayCaptureBudgetMs")) && void 0 !== dt ? dt : Wt.captureBudgetMsPerSecond,
            captureFrameCostFloorMs: null !== (qt = Ut("replayCaptureCostFloorMs")) && void 0 !== qt ? qt : Wt.captureFrameCostFloorMs,
            softwareEncoderPlatforms: Gt("replayEncoder", "software", "hardware", Wt.softwareEncoderPlatforms),
            videoFrameGrabPlatforms: Gt("replayGrab", "videoFrame", "bitmap", Wt.videoFrameGrabPlatforms),
            streamGrabEngines: xt(Wt.streamGrabEngines),
            skipLowMemoryDevices: null !== Qt && void 0 !== Qt ? Qt : Wt.skipLowMemoryDevices
          }
        }(jt.platformType) : tt.videoConfig && (Qt = tt.videoConfig, Ct = jt.platformType, {
          ...Kt[Ct],
          ...Qt
        });
        const Jt = (0, bb.b)(this.videoConfig);
        (0, xj.i)("recorded" === Jt ? "video" : "dom_only", tt), this.manifest = new jj(tt.recordingId, tt.uploadToken, !jt.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: tt.expiresAtMs - 6e4,
          onSend: tt => {
            var jt;
            null === (jt = this.journal) || void 0 === jt || jt.manifestSent(tt)
          },
          onListed: tt => {
            let {
              list: jt,
              value: bt
            } = tt;
            var dt, qt;
            if ("videoSegments" === jt) null === (dt = this.video.uploads) || void 0 === dt || dt.listed(bt.sequence, null !== (qt = bt.parts) && void 0 !== qt ? qt : null);
            else if ("telemetrySegments" === jt) {
              var Kt;
              null === (Kt = this.journal) || void 0 === Kt || Kt.telemetrySettled(bt.sequence)
            } else {
              var Wt;
              null === (Wt = this.journal) || void 0 === Wt || Wt.domSettled(bt.sequence)
            }
          }
        }), !jt.dryRun && fj.e.supported && (this.journal = new Wj(new fj.e, tt, this.manifest.contents, (0, St.d)())), this.debug = function() {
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
        }(), this.uploader = new Uj(Wt, tt.uploadToken, {
          ...Oj,
          maxBacklogBytes: uj[jt.platformType],
          wait: Sj
        }, {
          onUploaded: (tt, jt) => {
            var bt;
            this.debug.uploadedBytesByKind[tt.kind] = (null !== (bt = this.debug.uploadedBytesByKind[tt.kind]) && void 0 !== bt ? bt : 0) + tt.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(tt.meta, jt, tt.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (tt, jt, bt) => {
            var dt;
            if (console.warn(`Session replay dropped a ${tt.kind} segment: ${jt}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === tt.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (dt = this.video.uploads) || void 0 === dt || dt.dropped(tt.meta);
            else if ("still" === tt.meta.type) this.stills.dropped(tt.meta);
            else if ("telemetry" === tt.meta.type && null !== bt) {
              var qt;
              null === (qt = this.journal) || void 0 === qt || qt.telemetrySettled(bt)
            } else if ("dom" === tt.meta.type && null !== bt) {
              var Kt;
              null === (Kt = this.journal) || void 0 === Kt || Kt.domSettled(bt)
            }
          },
          onStopped: tt => {
            this.stop(`uploads refused: ${tt}`)
          }
        }), this.stills = new Fj(this.uploader, this.manifest, qt), this.pageExit = new Dj({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var tt, jt;
            null === (tt = this.dom) || void 0 === tt || tt.cut(), null === (jt = this.dom) || void 0 === jt || jt.cutAfterNextBatch()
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
        }), this.video = new Zj({
          recording: tt,
          videoConfig: this.videoConfig,
          joinerAccess: dt,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: jt.dryRun ? {
            logStats: !0 === st.f.getItem("replayLogStats")
          } : et,
          platformType: jt.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, Jt);
        const Vt = jt.dryRun ? function() {
          var tt;
          const jt = null !== (tt = (0, mt.g)() ? ct.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== tt ? tt : st.f.getItem("replayPostHogHost");
          return "string" === typeof jt && jt.length > 0 ? {
            apiHost: jt,
            projectApiKey: "dry-run"
          } : null
        }() : tt.posthog;
        if (this.ownFpsMonitor = null === Vt ? new db.d({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, Dt.k.subscribe("sessionReplayLowFps", (tt => {
            let {
              low: jt
            } = tt;
            this.isStopped || this.onLowFps(jt)
          })), Dt.k.subscribe("sessionReplayStayProgress", (tt => {
            !this.isStopped && this.manifest.updateCurrentStay(tt) && this.manifest.sendSoon()
          })), Dt.k.subscribe("sessionReplayGameQuit", (tt => {
            let {
              reasons: jt,
              gameName: bt
            } = tt;
            jt.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(bt) && this.pageExit.sendManifest()
          })), null !== jt.currentGame && (this.listStay(jt.currentGame), Dt.k.kC("sessionReplayStayOpened", jt.currentGame.gameNameWithVariation)), this.start(tt.expiresAtMs), this.dom = null, null !== Vt) {
          const bt = new vt(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: tt => this.isStopped || this.pageExit.isHiding || document.hidden && !tt
          }, this.journal, new Ot.b);
          this.dom = bt, (0, hj.d)({
            recording: tt,
            posthog: Vt,
            videoStatus: this.video.videoStatus,
            dryRun: jt.dryRun,
            onDomBatch: tt => {
              bt.add(tt)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var tt, jt;
        return null !== (tt = null === (jt = this.videoConfig) || void 0 === jt ? void 0 : jt.manifestIntervalMs) && void 0 !== tt ? tt : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(tt) {
        const {
          lobbyName: jt,
          ...bt
        } = tt;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === jt ? bt : {
          ...bt,
          lobbyName: jt
        })
      }
      gameJoined(tt) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(tt), Dt.k.kC("sessionReplayStayOpened", tt.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(tt, jt) {
        this.isStopped || (this.manifest.addCreatorGrant(tt, jt), this.manifest.send())
      }
      onLowFps(tt) {
        this.lowFpsOpen = tt, tt && this.manifest.flagCurrentGame("lowFps")
      }
      start(tt) {
        const jt = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var tt;
          this.flushTelemetry(), null === (tt = this.dom) || void 0 === tt || tt.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, tt - Date.now() - 6e4))), this.pageExit.listen(jt), this.telemetry.attach((0, kj.c)(), (() => {
          var tt;
          null === (tt = this.video.capture) || void 0 === tt || tt.onAfterRender()
        }));
        for (const bt of ["error", "unhandledrejection"]) window.addEventListener(bt, (tt => {
          (0, Lj.d)(tt) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: jt
        });
        (0, bb.c)((() => {
          this.video.onCellular()
        }), jt), null !== this.journal && (0, yj.b)(jt)
      }
      stop(tt) {
        var jt, bt;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${tt}`), this.debug.stoppedReason = tt, this.lifetime.abort();
          for (const tt of this.timers) clearTimeout(tt);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, hj.l)(), this.telemetry.stop(), this.flushTelemetry(), null === (jt = this.dom) || void 0 === jt || jt.cut(), null === (bt = this.dom) || void 0 === bt || bt.close(), this.video.endVideo(), this.manifest.send(), (0, xj.i)("events_only", this.recording)
        }
      }
      onStateTick() {
        var tt;
        const jt = this.video.canvasWatch.check();
        if (null === jt) return;
        const {
          cssSize: bt
        } = this.video.canvasWatch, dt = Wt.e.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: jt.canvas,
          cssWidth: bt.width,
          cssHeight: bt.height,
          renderer: jt.renderer,
          pingMs: dt,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= Pj && this.flushTelemetry();
        const qt = this.telemetry.sampleFps(),
          Kt = document.hidden ? null : qt;
        if (null === (tt = this.ownFpsMonitor) || void 0 === tt || tt.addSample(Kt, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: Kt,
            pingMs: dt
          }), null !== this.video.capture) {
          const {
            averageMs: tt,
            fps: jt,
            grabPath: bt
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: tt,
            budgetFps: jt,
            grabPath: bt
          }
        }
      }
      onSegmentUploaded(tt, jt, bt) {
        var dt;
        if ("video" === tt.type) null === (dt = this.video.uploads) || void 0 === dt || dt.landed(tt, jt);
        else if ("still" === tt.type) this.stills.landed(tt);
        else if ("dom" === tt.type) {
          var qt;
          null === (qt = this.journal) || void 0 === qt || qt.domLanded(jt, tt.chunk), this.manifest.addDomSegment({
            sequence: jt,
            ...tt.chunk
          })
        } else {
          var Kt;
          null === (Kt = this.journal) || void 0 === Kt || Kt.telemetryLanded(jt, bt, tt.startMs, tt.endMs), this.manifest.addTelemetrySegment(jt, tt.startMs, tt.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: tt,
          startMs: jt,
          endMs: bt
        } = this.telemetry.takeChunk(), dt = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: tt,
          meta: {
            type: "telemetry",
            startMs: jt,
            endMs: bt
          }
        });
        var qt;
        null !== dt && (null === (qt = this.journal) || void 0 === qt || qt.telemetryQueued(dt, tt, jt, bt));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  7458: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Ot,
      d: () => St
    });
    var dt = bt(7460);
    const qt = 827609666,
      Kt = 2,
      Wt = 1,
      Dt = 13,
      Qt = 1,
      Ct = 2,
      Jt = 3,
      Vt = 4,
      pt = 5,
      It = 7,
      Tt = 19,
      nt = 6,
      ot = 7,
      rt = 7,
      it = 1,
      Rt = 2,
      zt = 4,
      lt = 65535,
      Bt = 10,
      Yt = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      Nt = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function vt(tt) {
      return Math.max(0, Math.min(lt, Math.round(tt)))
    }
    class Ot {
      constructor(tt) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(tt)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - Dt
      }
      writeFrame(tt, jt) {
        this.reserve(It);
        const bt = this.view,
          dt = this.length;
        bt.setUint8(dt, Qt), bt.setUint32(dt + 1, this.timeUnits(tt), !0), bt.setUint16(dt + 5, vt(100 * jt), !0), this.length += It
      }
      writeState(tt, jt) {
        this.reserve(Tt);
        const bt = this.view,
          dt = this.length;
        bt.setUint8(dt, Ct), bt.setUint32(dt + 1, this.timeUnits(tt), !0), bt.setUint16(dt + 5, vt(jt.backingWidth), !0), bt.setUint16(dt + 7, vt(jt.backingHeight), !0), bt.setUint16(dt + 9, vt(jt.cssWidth), !0), bt.setUint16(dt + 11, vt(jt.cssHeight), !0), bt.setUint16(dt + 13, vt(100 * jt.devicePixelRatio), !0), bt.setUint8(dt + 15, Yt.indexOf(jt.renderer)), bt.setUint16(dt + 16, null === jt.pingMs ? lt : vt(Math.min(jt.pingMs, lt - 1)), !0), bt.setUint8(dt + 18, (jt.hidden ? 1 : 0) | (7 & jt.qualityLevel) << 1), this.length += Tt
      }
      writeEvent(tt, jt) {
        this.reserve(nt);
        const bt = this.length;
        this.view.setUint8(bt, Jt), this.view.setUint32(bt + 1, this.timeUnits(tt), !0), this.view.setUint8(bt + 5, Nt.indexOf(jt)), this.length += nt
      }
      writeActions(tt, jt) {
        this.reserve(ot);
        const bt = this.length;
        this.view.setUint8(bt, Vt), this.view.setUint32(bt + 1, this.timeUnits(tt), !0), this.view.setUint16(bt + 5, jt, !0), this.length += ot
      }
      writeKey(tt, jt, bt, dt, qt) {
        this.reserve(rt);
        const Kt = this.length;
        this.view.setUint8(Kt, pt), this.view.setUint32(Kt + 1, this.timeUnits(tt), !0), this.view.setUint8(Kt + 5, jt), this.view.setUint8(Kt + 6, (bt ? it : 0) | (dt ? Rt : 0) | (qt ? zt : 0)), this.length += rt
      }
      takeChunk(tt) {
        const jt = this.buffer.slice(0, this.length);
        return this.startChunk(tt), jt
      }
      startChunk(tt) {
        this.baseEpochMs = tt, this.view.setUint32(0, qt, !0), this.view.setUint8(4, Kt), this.view.setFloat64(5, tt, !0), this.length = Dt
      }
      timeUnits(tt) {
        return Math.max(0, Math.round((tt - this.baseEpochMs) * Bt))
      }
      reserve(tt) {
        if (this.length + tt <= this.buffer.byteLength) return;
        const jt = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(jt).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = jt, this.view = new DataView(jt)
      }
    }

    function St(tt) {
      const jt = new DataView(tt),
        bt = tt.byteLength < Dt ? 0 : jt.getUint8(4);
      if (bt < Wt || bt > Kt || jt.getUint32(0, !0) !== qt) throw new Error(`Not a version ${Wt}-${Kt} replay telemetry chunk`);
      const vt = jt.getFloat64(5, !0),
        Ot = {
          baseEpochMs: vt,
          inputRecorded: bt >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        St = tt => vt + jt.getUint32(tt, !0) / Bt;
      let Mt = Dt;
      for (; Mt < tt.byteLength;) {
        const tt = jt.getUint8(Mt);
        if (tt === Qt) Ot.frames.push({
          atMs: St(Mt + 1),
          cpuFrameMs: jt.getUint16(Mt + 5, !0) / 100
        }), Mt += It;
        else if (tt === Ct) {
          var Ht;
          const tt = jt.getUint16(Mt + 16, !0),
            bt = jt.getUint8(Mt + 18);
          Ot.states.push({
            atMs: St(Mt + 1),
            backingWidth: jt.getUint16(Mt + 5, !0),
            backingHeight: jt.getUint16(Mt + 7, !0),
            cssWidth: jt.getUint16(Mt + 9, !0),
            cssHeight: jt.getUint16(Mt + 11, !0),
            devicePixelRatio: jt.getUint16(Mt + 13, !0) / 100,
            renderer: null !== (Ht = Yt[jt.getUint8(Mt + 15)]) && void 0 !== Ht ? Ht : "unknown",
            pingMs: tt === lt ? null : tt,
            hidden: 1 === (1 & bt),
            qualityLevel: bt >> 1 & 7
          }), Mt += Tt
        } else if (tt === Jt) {
          var ct;
          Ot.events.push({
            atMs: St(Mt + 1),
            event: null !== (ct = Nt[jt.getUint8(Mt + 5)]) && void 0 !== ct ? ct : "none"
          }), Mt += nt
        } else if (tt === Vt && Ot.inputRecorded) Ot.actions.push({
          atMs: St(Mt + 1),
          bits: jt.getUint16(Mt + 5, !0)
        }), Mt += ot;
        else {
          if (tt !== pt || !Ot.inputRecorded) throw new Error(`Unknown replay telemetry record type ${tt} at byte ${Mt}`);
          {
            var st;
            const tt = jt.getUint8(Mt + 6);
            Ot.keys.push({
              atMs: St(Mt + 1),
              code: null !== (st = dt.d[jt.getUint8(Mt + 5)]) && void 0 !== st ? st : dt.d[0],
              down: 0 !== (tt & it),
              bound: 0 !== (tt & Rt),
              inPlay: 0 !== (tt & zt)
            }), Mt += rt
          }
        }
      }
      return Ot
    }
  },
  37523: tt => {
    tt.exports = function(tt, jt, bt, dt) {
      var qt = self || window;
      try {
        try {
          var Kt;
          try {
            Kt = new qt.Blob([tt])
          } catch (Ct) {
            (Kt = new(qt.BlobBuilder || qt.WebKitBlobBuilder || qt.MozBlobBuilder || qt.MSBlobBuilder)).append(tt), Kt = Kt.getBlob()
          }
          var Wt = qt.URL || qt.webkitURL,
            Dt = Wt.createObjectURL(Kt),
            Qt = new qt[jt](Dt, bt);
          return Wt.revokeObjectURL(Dt), Qt
        } catch (Ct) {
          return new qt[jt]("data:application/javascript,".concat(encodeURIComponent(tt)), bt)
        }
      } catch (Ct) {
        if (!dt) throw Error("Inline worker is not supported");
        return new qt[jt](dt, bt)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);