export const id = 76;
export const ids = [76];
export const modules = {
  42637: (kk, Rk, jk) => {
    function rk() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Yk(kk) {
      return kk instanceof Uint8Array && (!rk() || !Buffer.isBuffer(kk))
    }

    function Qk(kk) {
      return kk instanceof ArrayBuffer
    }

    function wk(kk) {
      return !!rk() && Buffer.isBuffer(kk)
    }
    var Tk = jk(42642).d,
      ck = jk(42649).c,
      yk = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Rk.b = function(kk) {
      if (!Yk(kk) && !Qk(kk) && !wk(kk)) throw new TypeError(yk);
      var Rk = !1,
        jk = !1;
      Yk(kk) ? Rk = !0 : Qk(kk) && (jk = !0, kk = new Uint8Array(kk));
      var rk, Tk, Uk, Ak = new ck(kk),
        Ck = Ak.maxCompressedLength();
      if (Rk ? (rk = new Uint8Array(Ck), Uk = Ak.compressToBuffer(rk)) : jk ? (rk = new ArrayBuffer(Ck), Tk = new Uint8Array(rk), Uk = Ak.compressToBuffer(Tk)) : (rk = Buffer.alloc(Ck), Uk = Ak.compressToBuffer(rk)), !rk.slice) {
        var Ek = new Uint8Array(Array.prototype.slice.call(rk, 0, Uk));
        if (Rk) return Ek;
        if (jk) return Ek.buffer;
        throw new Error("Not implemented")
      }
      return rk.slice(0, Uk)
    }
  },
  42649: (kk, Rk) => {
    var jk = new Array(15);

    function rk(kk, Rk) {
      return 506832829 * kk >>> Rk
    }

    function Yk(kk, Rk) {
      return kk[Rk] + (kk[Rk + 1] << 8) + (kk[Rk + 2] << 16) + (kk[Rk + 3] << 24)
    }

    function Qk(kk, Rk, jk) {
      return kk[Rk] === kk[jk] && kk[Rk + 1] === kk[jk + 1] && kk[Rk + 2] === kk[jk + 2] && kk[Rk + 3] === kk[jk + 3]
    }

    function wk(kk, Rk, jk, rk, Yk) {
      return jk <= 60 ? (rk[Yk] = jk - 1 << 2, Yk += 1) : jk < 256 ? (rk[Yk] = 240, rk[Yk + 1] = jk - 1, Yk += 2) : (rk[Yk] = 244, rk[Yk + 1] = jk - 1 & 255, rk[Yk + 2] = jk - 1 >>> 8, Yk += 3),
        function(kk, Rk, jk, rk, Yk) {
          var Qk;
          for (Qk = 0; Qk < Yk; Qk++) jk[rk + Qk] = kk[Rk + Qk]
        }(kk, Rk, rk, Yk, jk), Yk + jk
    }

    function Tk(kk, Rk, jk, rk) {
      return rk < 12 && jk < 2048 ? (kk[Rk] = 1 + (rk - 4 << 2) + (jk >>> 8 << 5), kk[Rk + 1] = 255 & jk, Rk + 2) : (kk[Rk] = 2 + (rk - 1 << 2), kk[Rk + 1] = 255 & jk, kk[Rk + 2] = jk >>> 8, Rk + 3)
    }

    function ck(kk, Rk, jk, rk) {
      for (; rk >= 68;) Rk = Tk(kk, Rk, jk, 64), rk -= 64;
      return rk > 64 && (Rk = Tk(kk, Rk, jk, 60), rk -= 60), Tk(kk, Rk, jk, rk)
    }

    function yk(kk, Rk, Tk, yk, Uk) {
      for (var Ak = 1; 1 << Ak <= Tk && Ak <= 14;) Ak += 1;
      var Ck = 32 - (Ak -= 1);
      "undefined" === typeof jk[Ak] && (jk[Ak] = new Uint16Array(1 << Ak));
      var Ek, Gk = jk[Ak];
      for (Ek = 0; Ek < Gk.length; Ek++) Gk[Ek] = 0;
      var Lk, Dk, bk, Bk, Ik, dk, lk, Sk, qk, nk, Kk = Rk + Tk,
        ak = Rk,
        pk = Rk,
        zk = !0;
      if (Tk >= 15)
        for (Lk = Kk - 15, bk = rk(Yk(kk, Rk += 1), Ck); zk;) {
          dk = 32, Bk = Rk;
          do {
            if (Dk = bk, lk = dk >>> 5, dk += 1, Bk = (Rk = Bk) + lk, Rk > Lk) {
              zk = !1;
              break
            }
            bk = rk(Yk(kk, Bk), Ck), Ik = ak + Gk[Dk], Gk[Dk] = Rk - ak
          } while (!Qk(kk, Rk, Ik));
          if (!zk) break;
          Uk = wk(kk, pk, Rk - pk, yk, Uk);
          do {
            for (Sk = Rk, qk = 4; Rk + qk < Kk && kk[Rk + qk] === kk[Ik + qk];) qk += 1;
            if (Rk += qk, Uk = ck(yk, Uk, Sk - Ik, qk), pk = Rk, Rk >= Lk) {
              zk = !1;
              break
            }
            Gk[rk(Yk(kk, Rk - 1), Ck)] = Rk - 1 - ak, Ik = ak + Gk[nk = rk(Yk(kk, Rk), Ck)], Gk[nk] = Rk - ak
          } while (Qk(kk, Rk, Ik));
          if (!zk) break;
          bk = rk(Yk(kk, Rk += 1), Ck)
        }
      return pk < Kk && (Uk = wk(kk, pk, Kk - pk, yk, Uk)), Uk
    }

    function Uk(kk) {
      this.array = kk
    }
    Uk.prototype.maxCompressedLength = function() {
      var kk = this.array.length;
      return 32 + kk + Math.floor(kk / 6)
    }, Uk.prototype.compressToBuffer = function(kk) {
      var Rk, jk = this.array,
        rk = jk.length,
        Yk = 0,
        Qk = 0;
      for (Qk = function(kk, Rk, jk) {
          do {
            Rk[jk] = 127 & kk, (kk >>>= 7) > 0 && (Rk[jk] += 128), jk += 1
          } while (kk > 0);
          return jk
        }(rk, kk, Qk); Yk < rk;) Qk = yk(jk, Yk, Rk = Math.min(rk - Yk, 65536), kk, Qk), Yk += Rk;
      return Qk
    }, Rk.c = Uk
  },
  42642: (kk, Rk) => {
    var jk = [0, 255, 65535, 16777215, 4294967295];

    function rk(kk, Rk, jk, rk, Yk) {
      var Qk;
      for (Qk = 0; Qk < Yk; Qk++) jk[rk + Qk] = kk[Rk + Qk]
    }

    function Yk(kk, Rk, jk, rk) {
      var Yk;
      for (Yk = 0; Yk < rk; Yk++) kk[Rk + Yk] = kk[Rk - jk + Yk]
    }

    function Qk(kk) {
      this.array = kk, this.pos = 0
    }
    Qk.prototype.readUncompressedLength = function() {
      for (var kk, Rk, jk = 0, rk = 0; rk < 32 && this.pos < this.array.length;) {
        if (kk = this.array[this.pos], this.pos += 1, (Rk = 127 & kk) << rk >>> rk !== Rk) return -1;
        if (jk |= Rk << rk, kk < 128) return jk;
        rk += 7
      }
      return -1
    }, Qk.prototype.uncompressToBuffer = function(kk) {
      for (var Rk, Qk, wk, Tk, ck = this.array, yk = ck.length, Uk = this.pos, Ak = 0; Uk < ck.length;)
        if (Rk = ck[Uk], Uk += 1, 0 === (3 & Rk)) {
          if ((Qk = 1 + (Rk >>> 2)) > 60) {
            if (Uk + 3 >= yk) return !1;
            wk = Qk - 60, Qk = 1 + ((Qk = ck[Uk] + (ck[Uk + 1] << 8) + (ck[Uk + 2] << 16) + (ck[Uk + 3] << 24)) & jk[wk]), Uk += wk
          }
          if (Uk + Qk > yk) return !1;
          rk(ck, Uk, kk, Ak, Qk), Uk += Qk, Ak += Qk
        } else {
          switch (3 & Rk) {
            case 1:
              Qk = 4 + (Rk >>> 2 & 7), Tk = ck[Uk] + (Rk >>> 5 << 8), Uk += 1;
              break;
            case 2:
              if (Uk + 1 >= yk) return !1;
              Qk = 1 + (Rk >>> 2), Tk = ck[Uk] + (ck[Uk + 1] << 8), Uk += 2;
              break;
            case 3:
              if (Uk + 3 >= yk) return !1;
              Qk = 1 + (Rk >>> 2), Tk = ck[Uk] + (ck[Uk + 1] << 8) + (ck[Uk + 2] << 16) + (ck[Uk + 3] << 24), Uk += 4
          }
          if (0 === Tk || Tk > Ak) return !1;
          Yk(kk, Ak, Tk, Qk), Ak += Qk
        } return !0
    }, Rk.d = Qk
  },
  42626: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      SessionReplayRecorder: () => Uj
    });
    const rk = {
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
      Yk = {
        ...rk,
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
      Qk = {
        desktop: rk,
        mobile: {
          ...Yk,
          maxFps: 5
        },
        tablet: Yk
      };
    var wk = jk(5652),
      Tk = jk(1807),
      ck = jk(29),
      yk = jk(38883);
    const Uk = [2, 4, 9, 3],
      Ak = wk.f,
      Ck = [Ak.MouseInteraction, Ak.MouseMove, Ak.TouchMove],
      Ek = [Ak.MouseMove, Ak.MouseInteraction, Ak.Scroll, Ak.ViewportResize, Ak.Input, Ak.TouchMove, Ak.MediaInteraction, Ak.Drag],
      Gk = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function Lk(kk) {
      if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return !1;
      const Rk = kk.timestamp;
      return "number" === typeof Rk && Rk > 0 && Rk <= 864e13
    }

    function Dk(kk) {
      var Rk;
      return kk.type === wk.e.IncrementalSnapshot ? null === (Rk = kk.data) || void 0 === Rk ? void 0 : Rk.source : void 0
    }
    class bk {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(kk) {
        this.eventCount++;
        const Rk = Dk(kk);
        this.timestamps.push(kk.timestamp), this.active.push(function(kk) {
          var Rk;
          return Ek.includes(Dk(kk)) || kk.type === wk.e.Custom && (null === (Rk = kk.data) || void 0 === Rk ? void 0 : Rk.tag) === wk.s.active
        }(kk));
        const jk = function(kk) {
          var Rk;
          const jk = kk.data;
          if (kk.type === wk.e.Custom && "$json_ld" === (null === jk || void 0 === jk ? void 0 : jk.tag)) return;
          const rk = "string" === typeof(null === jk || void 0 === jk ? void 0 : jk.href) ? jk.href.trim() : void 0,
            Yk = "string" === typeof(null === jk || void 0 === jk || null === (Rk = jk.payload) || void 0 === Rk ? void 0 : Rk.href) ? jk.payload.href.trim() : void 0;
          return rk || Yk || void 0
        }(kk);
        jk && this.addUrl(jk), Rk === Ak.MouseInteraction && Uk.includes(kk.data.type) && this.clickCount++, Rk === Ak.Input && this.keypressCount++, Ck.includes(Rk) && this.mouseActivityCount++;
        const rk = kk.data;
        if (kk.type === wk.e.Plugin && "rrweb/console@1" === (null === rk || void 0 === rk ? void 0 : rk.plugin)) {
          var Yk;
          const kk = Gk.get(null === (Yk = rk.payload) || void 0 === Yk ? void 0 : Yk.level);
          "warn" === kk ? this.consoleWarnCount++ : "error" === kk ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(kk) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: kk,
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
      addUrl(kk) {
        const Rk = kk.slice(0, yk.o);
        this.firstUrl ??= Rk, this.urls.size < yk.n && !this.urls.has(Rk) && this.urlsLength + Rk.length <= yk.j && (this.urls.add(Rk), this.urlsLength += Rk.length)
      }
      activeMs() {
        var kk;
        const Rk = this.timestamps.map(((kk, Rk) => Rk)).sort(((kk, Rk) => this.timestamps[kk] - this.timestamps[Rk]));
        let jk = 0,
          rk = null,
          Yk = 0;
        for (const wk of Rk) {
          const kk = this.timestamps[wk],
            Rk = this.active[wk],
            Tk = !rk || Rk && !rk.isActive || rk.isActive && Yk + 5e3 < kk;
          var Qk;
          if (Yk = Rk ? kk : Yk, Tk) null !== (Qk = rk) && void 0 !== Qk && Qk.isActive && (jk += Math.max(1, rk.end - rk.start)), rk = {
            start: kk,
            end: kk,
            isActive: Rk
          };
          else rk.end = kk
        }
        return null !== (kk = rk) && void 0 !== kk && kk.isActive && (jk += Math.max(1, rk.end - rk.start)), Math.floor(jk)
      }
    }
    const Bk = yk.f / 3;
    class Ik {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = kk, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new bk, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(kk) {
        const Rk = kk.events.filter(Lk),
          jk = Rk.map((Rk => JSON.stringify([kk.windowId, Rk]) + "\n"));
        if (0 === jk.length) return [];
        const rk = [],
          Yk = jk.reduce(((kk, Rk) => kk + Rk.length), 0);
        !this.isEmpty && this.chars + Yk > this.chunkChars && rk.push(this.finish());
        let Qk = !1;
        return Rk.forEach(((kk, Rk) => {
          const Yk = jk[Rk];
          !this.isEmpty && this.chars + Yk.length > this.chunkChars && (rk.push(this.finish()), Qk = !1), Qk || (this.counter.addMessage(), Qk = !0), this.counter.addEvent(kk), this.lines.push(Yk), this.chars += Yk.length, this.startMs = Math.min(this.startMs, kk.timestamp), this.endMs = Math.max(this.endMs, kk.timestamp), this.holdsSnapshot ||= kk.type === wk.e.FullSnapshot || kk.type === wk.e.Meta
        })), rk.filter((kk => null !== kk))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: kk,
          endMs: Rk,
          counter: jk,
          holdsSnapshot: rk,
          chunkIndex: Yk,
          tailedChars: Qk
        } = this, wk = {
          text: this.lines.join(""),
          startMs: kk,
          endMs: Rk,
          counter: jk,
          holdsSnapshot: rk,
          chunkIndex: Yk,
          tailedChars: Qk
        };
        return this.reset(), wk
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > Bk) return null;
        const kk = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, kk
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new bk, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function dk(kk) {
      let {
        text: Rk
      } = kk;
      return Rk.length <= Bk
    }

    function lk(kk) {
      const {
        text: Rk,
        startMs: jk,
        endMs: rk,
        counter: Yk,
        chunkIndex: Qk,
        tailedChars: wk
      } = kk;
      return wk !== Rk.length && dk(kk) ? {
        chunkIndex: Qk,
        fromChar: wk,
        text: Rk.slice(wk),
        startMs: jk,
        endMs: rk,
        summary: Yk.finish(0)
      } : null
    }

    function Sk(kk, Rk) {
      let {
        startMs: jk,
        endMs: rk,
        counter: Yk,
        holdsSnapshot: Qk
      } = kk, {
        bytes: wk,
        inflatedBytes: Tk
      } = Rk;
      return wk.byteLength > yk.d || Tk > yk.f ? (console.warn(`Session replay: dropped a ${Tk}-byte page recording chunk, over the size limits`), null) : {
        bytes: wk,
        startMs: jk,
        endMs: rk,
        summary: Yk.finish(Tk),
        holdsSnapshot: Qk
      }
    }
    var qk = jk(42631);
    class nk {
      constructor(kk, Rk, jk, rk, Yk) {
        this.uploader = kk, this.timing = Rk, this.journal = jk, this.packer = rk, this.exit = Yk, this.writer = new Ik, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(kk) {
        this.pack(this.writer.add(kk)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const Rk = this.journal;
        null === Rk || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const kk = this.writer.takeTail();
          null !== kk && Rk.domTail(kk)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const kk = this.writer.finish();
        this.pack(null === kk ? [] : [kk])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const kk = this.packing[this.packing.length - 1];
        return void 0 !== kk ? new Promise((Rk => {
          const jk = kk.onQueued;
          kk.onQueued = () => {
            null === jk || void 0 === jk || jk(), Rk()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(kk) {
        const Rk = kk.filter((kk => {
            const Rk = function(kk) {
              let {
                text: Rk
              } = kk;
              return Rk.length <= yk.f || (console.warn(`Session replay: dropped a page recording chunk of ${Rk.length} characters, over the size limits`), !1)
            }(kk);
            var jk;
            Rk || (null === (jk = this.journal) || void 0 === jk || jk.domTailDropped(kk.chunkIndex));
            return Rk
          })),
          jk = this.journalWorks() && Rk.every((kk => dk(kk))) && this.packing.every((kk => kk.journalled));
        if (this.timing.packsNow(jk)) {
          for (const kk of Rk) this.packing.push({
            text: kk,
            packed: null,
            journalled: this.tailHolds(kk)
          });
          for (const kk of [...this.packing]) this.packHere(kk);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const rk of Rk) {
          const kk = null === this.journal ? null : lk(rk);
          null !== kk && this.journal.domTail(kk);
          const Rk = {
            text: rk,
            packed: null,
            journalled: this.tailHolds(rk)
          };
          this.packing.push(Rk), this.packer.pack(rk.text).then((kk => {
            Rk.packed = kk, this.queuePacked()
          }), (() => {
            this.packHere(Rk), this.queuePacked()
          }))
        }
      }
      packHere(kk) {
        const Rk = this.packing.indexOf(kk);
        if (!(Rk < 0)) try {
          kk.packed ??= (0, qk.c)(kk.text.text)
        } catch (Yk) {
          var jk, rk;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", Yk), this.packing.splice(Rk, 1), null === (jk = this.journal) || void 0 === jk || jk.domTailDropped(kk.text.chunkIndex), null === (rk = kk.onQueued) || void 0 === rk || rk.call(kk)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(kk) {
        return this.journalWorks() && dk(kk)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: kk,
            packed: Rk,
            onQueued: jk
          } = this.packing.shift();
          this.enqueue(kk.chunkIndex, Sk(kk, Rk)), null === jk || void 0 === jk || jk()
        }
      }
      enqueue(kk, Rk) {
        var jk, rk;
        if (null === Rk) return void(null === (rk = this.journal) || void 0 === rk || rk.domTailDropped(kk));
        const {
          startMs: Yk,
          endMs: Qk,
          summary: wk,
          holdsSnapshot: Tk
        } = Rk, ck = Rk.bytes.buffer, yk = {
          startMs: Yk,
          endMs: Qk,
          byteLength: ck.byteLength,
          summary: wk
        }, Uk = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: ck,
          meta: {
            type: "dom",
            chunk: yk
          },
          dropLast: Tk
        };
        if (null !== (jk = this.exit) && void 0 !== jk && jk.takes(ck.byteLength)) return void this.exit.send(Uk, kk);
        const Ak = this.uploader.enqueue(Uk);
        var Ck, Ek;
        null === Ak ? null === (Ck = this.journal) || void 0 === Ck || Ck.domTailDropped(kk) : null === (Ek = this.journal) || void 0 === Ek || Ek.domQueued(Ak, ck, yk, kk)
      }
    }
    var Kk = jk(42653),
      ak = jk(42673),
      pk = jk(6239),
      zk = jk(42659),
      Fk = jk(9588),
      Hk = jk(42668),
      Zk = jk(42689),
      tk = jk(42696),
      Xk = jk(42699);

    function xk() {
      return (0, Hk.b)().manifestUrl
    }
    const Jk = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class Nk {
      constructor(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = Rk, this.sendEnabled = jk, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...Jk,
          ...rk
        };
        const Yk = Math.round((0, zk.d)());
        this.manifest = {
          recordingId: kk,
          startedAtMs: Yk,
          endedAtMs: Yk,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(kk, Rk, jk) {
        const rk = {
            sequence: kk,
            ...Rk,
            startMs: Math.round(Rk.startMs),
            endMs: Math.round(Rk.endMs),
            ...null === jk ? {} : {
              parts: jk
            }
          },
          Yk = this.manifest.videoSegments.findIndex((Rk => Rk.sequence === kk)); - 1 === Yk ? this.manifest.videoSegments.push(rk) : this.manifest.videoSegments[Yk] = rk, this.sendSoon()
      }
      setStill(kk, Rk) {
        var jk, rk;
        kk > (null !== (jk = null === (rk = this.manifest.still) || void 0 === rk ? void 0 : rk.atMs) && void 0 !== jk ? jk : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(kk),
          sequence: Rk
        }, this.sendSoon())
      }
      addTelemetrySegment(kk, Rk, jk) {
        this.manifest.telemetrySegments.push({
          sequence: kk,
          startMs: Math.round(Rk),
          endMs: Math.round(jk)
        }), this.sendSoon()
      }
      addDomSegment(kk) {
        this.pendingDom.add(kk), this.sendSoon(2e3)
      }
      addCreatorGrant(kk, Rk) {
        this.creatorGrants.set(kk, Rk)
      }
      gameJoined(kk) {
        this.gameLeft(), this.manifest.games.push({
          ...kk,
          joinedAtMs: Math.round((0, zk.d)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(kk) {
        const Rk = this.manifest.games.at(-1);
        return !(!Rk || (null === kk ? null !== Rk.leftAtMs : Rk.gameNameWithVariation !== kk)) && (Rk.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(kk) {
        const Rk = this.manifest.games.at(-1);
        Rk && null === Rk.leftAtMs && (Rk[kk] = !0)
      }
      updateCurrentStay(kk) {
        var Rk, jk, rk;
        const Yk = this.manifest.games.at(-1);
        if (!Yk || null !== Yk.leftAtMs) return !1;
        const Qk = (0, Fk.m)(Yk.furthestStep, kk.furthestStep),
          wk = Math.max(null !== (Rk = Yk.unboundKeyPresses) && void 0 !== Rk ? Rk : 0, null !== (jk = kk.unboundKeyPresses) && void 0 !== jk ? jk : 0);
        return (Qk !== Yk.furthestStep || wk !== (null !== (rk = Yk.unboundKeyPresses) && void 0 !== rk ? rk : 0)) && (void 0 !== Qk && (Yk.furthestStep = Qk), wk > 0 && (Yk.unboundKeyPresses = wk), !0)
      }
      gameLeft() {
        const kk = this.manifest.games.at(-1);
        kk && null === kk.leftAtMs && (kk.leftAtMs = Math.round((0, zk.d)()))
      }
      sendSoon() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(kk, (() => []))
      }
      sendShortly(kk) {
        this.schedule(1e3, kk)
      }
      send() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var Rk;
        if (this.sending) return void(this.queuedSend = vk(null !== (Rk = this.queuedSend) && void 0 !== Rk ? Rk : [], kk));
        const jk = this.prepareSend(kk);
        null !== jk && (this.sending = !0, this.postInTurn(jk).then((kk => {
          this.sending = !1, this.retries = "retryLater" === kk ? this.retries + 1 : 0;
          const Rk = this.queuedSend;
          null !== Rk ? (this.queuedSend = null, this.send(Rk)) : "retryLater" === kk && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: jk
          }
          of null !== (Rk = this.prepareSend(kk)) && void 0 !== Rk ? Rk : []) {
          var Rk;
          Zk.h.sendBeacon(xk(), JSON.stringify(jk)) || (0, tk.d)(xk(), jk)
        }
      }
      async postInTurn(kk) {
        for (const {
            request: Rk,
            items: jk
          }
          of kk) {
          const kk = await (0, tk.d)(xk(), Rk);
          if ("retryLater" === kk) return kk;
          for (const Rk of jk) Rk.ack("uploaded" === kk);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(kk, Rk) {
        const jk = Date.now() + kk;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= jk) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const rk = setTimeout((() => {
          this.send(Rk())
        }), kk);
        this.sendTimer = {
          timer: rk,
          dueMs: jk
        }
      }
      prepareSend(kk) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, zk.d)());
        const Rk = this.pendingItems(kk);
        return this.options.onSend({
          ...this.manifest,
          games: Rk.flatMap((kk => "games" === kk.list ? [kk.value] : []))
        }), (0, Xk.e)(this.requestBase(this.manifest.endedAtMs), Rk)
      }
      requestBase(kk) {
        const {
          recordingId: Rk,
          startedAtMs: jk,
          still: rk
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: Rk,
            startedAtMs: jk,
            endedAtMs: kk,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === rk ? {} : {
              still: rk
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(kk) {
        const Rk = [];
        for (const rk of this.creatorGrants.values()) this.ackedGrants.has(rk) || Rk.push({
          list: "creatorGrants",
          value: rk,
          ack: () => {
            this.ackedGrants.add(rk)
          }
        });
        for (const rk of this.manifest.games) {
          const kk = JSON.stringify(rk);
          this.ackedGames.get(rk) !== kk && Rk.push({
            list: "games",
            value: {
              ...rk
            },
            ack: () => {
              this.ackedGames.set(rk, kk)
            }
          })
        }
        for (const rk of this.manifest.videoSegments) this.ackedVideo.get(rk.sequence) !== rk && Rk.push({
          list: "videoSegments",
          value: rk,
          ack: kk => {
            this.ackedVideo.set(rk.sequence, rk), kk && this.options.onListed({
              list: "videoSegments",
              value: rk
            })
          }
        });
        const jk = new Set;
        for (const rk of this.manifest.telemetrySegments) jk.add(rk.sequence), this.ackedTelemetry.has(rk) || Rk.push({
          list: "telemetrySegments",
          value: rk,
          ack: kk => {
            this.ackedTelemetry.add(rk), kk && this.options.onListed({
              list: "telemetrySegments",
              value: rk
            })
          }
        });
        for (const rk of this.pendingDom) Rk.push({
          list: "domSegments",
          value: rk,
          ack: kk => {
            this.pendingDom.delete(rk), kk && this.options.onListed({
              list: "domSegments",
              value: rk
            })
          }
        });
        for (const rk of vk([], kk)) jk.has(rk.sequence) || Rk.push({
          list: "telemetrySegments",
          value: rk,
          ack: () => {}
        });
        return Rk
      }
    }

    function vk(kk, Rk) {
      const jk = [...kk];
      for (const rk of Rk) jk.some((kk => kk.sequence === rk.sequence)) || jk.push({
        sequence: rk.sequence,
        startMs: Math.round(rk.startMs),
        endMs: Math.round(rk.endMs)
      });
      return jk
    }
    class fk {
      constructor(kk, Rk, jk, rk) {
        this.manifest = kk, this.uploader = Rk, this.journal = jk, this.leaving = rk
      }
      takes(kk) {
        return this.leaving() && kk <= ak.c
      }
      send(kk, Rk) {
        var jk;
        const rk = this.uploader.takeSequence("dom"),
          {
            chunk: Yk
          } = kk.meta;
        null === (jk = this.journal) || void 0 === jk || jk.domQueued(rk, kk.bytes, Yk, Rk);
        const Qk = this.manifest.requestBase(Math.max(Math.round((0, zk.d)()), Yk.endMs)),
          wk = {
            ...Qk,
            manifest: {
              ...Qk.manifest,
              domSegments: [{
                sequence: rk,
                ...Yk
              }]
            },
            domChunks: [(0, pk.k)(new Uint8Array(kk.bytes))]
          };
        (0, tk.d)(xk(), wk).then((Rk => {
          var jk;
          "uploaded" === Rk ? null === (jk = this.journal) || void 0 === jk || jk.domSettled(rk) : this.uploader.enqueue({
            ...kk,
            sequence: rk
          })
        }))
      }
    }
    var ik = jk(5731),
      Vk = jk(117),
      sk = jk(132),
      uk = jk(39),
      Pk = jk(7313);
    const mk = {
      logStats: !1
    };

    function hk(kk) {
      const Rk = uk.k.getItem(kk);
      return "number" === typeof Rk && Number.isFinite(Rk) ? Rk : null
    }

    function gk(kk, Rk, jk, rk) {
      const Yk = uk.k.getItem(kk);
      return Yk === Rk ? [(0, Vk.getOperatingSystem)()] : Yk === jk ? [] : rk
    }

    function ek(kk) {
      const Rk = uk.k.getItem("replayGrab");
      return "stream" === Rk ? [(0, ik.d)()] : "videoFrame" === Rk || "bitmap" === Rk ? [] : kk
    }
    var Wk = jk(38879),
      Ok = jk(1556),
      Mk = jk(42707),
      kR = jk(42714);

    function RR(kk) {
      return `replayJoiner/${kk}`
    }
    class jR {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zk.h;
        this.baseUrl = kk, this.keepalive = Rk
      }
      postPart(kk, Rk) {
        const jk = (0, Mk.f)(kk, Rk),
          rk = Wk.m + (0, Wk.q)(jk.size);
        return this.post(Wk.f, jk, jk.size, rk, kk.sequence)
      }
      finish(kk) {
        const Rk = JSON.stringify(kk);
        return this.post(Wk.b, Rk, (0, Zk.j)(Rk), 2 * Wk.m, kk.sequence)
      }
      release(kk) {
        return !this.keepalive.isInFlight(RR(kk.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Wk.k}`, JSON.stringify(kk))
      }
      async post(kk, Rk, jk, rk, Yk) {
        const Qk = `${this.baseUrl}${kk}`,
          wk = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Rk,
            signal: (0, Ok.v)(rk)
          },
          Tk = jk <= Zk.e ? await this.keepalive.fetch(Qk, wk, jk, RR(Yk)) : await fetch(Qk, wk);
        if (!Tk.ok) throw new kR.b(`Part joiner ${kk} failed with ${Tk.status}`, Tk.status);
        return await Tk.json()
      }
    }

    function rR(kk) {
      return {
        releaseUrl: `${kk.url}${Wk.k}`,
        token: kk.token,
        relay: {
          url: `${kk.url}${Wk.g}`,
          maxBytes: Wk.e
        }
      }
    }
    var YR = jk(7327);

    function QR(kk) {
      return {
        ...kk,
        videoSegments: [],
        telemetrySegments: [],
        games: kk.games.map((kk => ({
          ...kk
        })))
      }
    }
    class wR {
      constructor(kk, Rk, jk, rk) {
        var Yk;
        this.journal = kk, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: Rk.recordingId,
          uploadToken: Rk.uploadToken,
          expiresAtMs: Rk.expiresAtMs,
          nextVideoSequence: 0,
          manifest: QR(jk),
          endpoints: rk,
          lateUploadUntilMs: Rk.expiresAtMs + ak.d,
          ...void 0 === Rk.partJoiner ? {} : {
            partJoiner: rR(Rk.partJoiner)
          }
        }, null === (Yk = navigator.locks) || void 0 === Yk || Yk.request((0, YR.t)(Rk.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(kk) {
        this.record.manifest = QR(kk), this.putRecording()
      }
      videoQueued(kk, Rk) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, Rk + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), kk, Rk)
      }
      videoPartLanded(kk, Rk, jk) {
        this.landedVideo.set(kk, {
          segmentId: kk,
          ...Rk
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: kk,
          ...Rk
        }, jk)
      }
      telemetryQueued(kk, Rk, jk, rk) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: kk,
          startMs: jk,
          endMs: rk,
          bytes: Rk
        })
      }
      videoUploaded(kk) {
        this.journal.removeVideoChunks(this.record.recordingId, kk)
      }
      videoSettled(kk) {
        this.landedVideo.delete(kk), this.journal.removeVideo(this.record.recordingId, kk)
      }
      telemetryLanded(kk, Rk, jk, rk) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: kk,
          startMs: jk,
          endMs: rk,
          bytes: Rk,
          landed: !0
        })
      }
      telemetrySettled(kk) {
        this.journal.removeTelemetry(this.record.recordingId, kk)
      }
      domQueued(kk, Rk, jk, rk) {
        var Yk;
        this.record.nextDomSequence = Math.max(null !== (Yk = this.record.nextDomSequence) && void 0 !== Yk ? Yk : 0, kk + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: kk,
          chunk: jk,
          bytes: Rk
        }, rk)
      }
      domTail(kk) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...kk
        })
      }
      domTailDropped(kk) {
        this.journal.removeDomTail(this.record.recordingId, kk)
      }
      domLanded(kk, Rk) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: kk,
          chunk: Rk,
          bytes: null
        })
      }
      domSettled(kk) {
        this.journal.removeDom(this.record.recordingId, kk)
      }
      timelineQueued(kk) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: kk.uuid,
          event: kk
        })
      }
      timelineSettled(kk) {
        this.journal.removeTimeline(this.record.recordingId, kk)
      }
      setMarker() {
        uk.k.setItem(YR.n, !0)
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
    class TR {
      constructor(kk) {
        this.deps = kk, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(kk) {
        document.addEventListener("visibilitychange", (() => {
          const kk = document.hidden;
          this.deps.writeEvent(kk ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: kk
          }), kk ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: kk
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: kk
        }), window.addEventListener("pagehide", (kk => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), kk.persisted || this.deps.releaseJoined()
        }), {
          signal: kk
        })
      }
      flushTelemetryOnExit() {
        const kk = performance.now();
        kk - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = kk)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((kk => {
          let {
            sequence: Rk,
            meta: jk
          } = kk;
          return "telemetry" === jk.type ? [{
            sequence: Rk,
            startMs: jk.startMs,
            endMs: jk.endMs
          }] : []
        }))
      }
    }
    var cR = jk(41346),
      yR = jk.n(cR);

    function UR() {
      return yR()('/*! For license information please see sessionReplayVideo.worker.27fabe57.worker.js.LICENSE.txt */\n(()=>{var kk={9:()=>{}},Rk={};function jk(rk){var Yk=Rk[rk];if(void 0!==Yk)return Yk.exports;var Qk=Rk[rk]={exports:{}};return kk[rk](Qk,Qk.exports,jk),Qk.exports}(()=>{var kk,Rk=Object.getPrototypeOf?kk=>Object.getPrototypeOf(kk):kk=>kk.__proto__;jk.t=function(rk,Yk){if(1&Yk&&(rk=this(rk)),8&Yk)return rk;if("object"===typeof rk&&rk){if(4&Yk&&rk.__esModule)return rk;if(16&Yk&&"function"===typeof rk.then)return rk}var Qk=Object.create(null);jk.r(Qk);var wk={};kk=kk||[null,Rk({}),Rk([]),Rk(Rk)];for(var Tk=2&Yk&&rk;"object"==typeof Tk&&!~kk.indexOf(Tk);Tk=Rk(Tk))Object.getOwnPropertyNames(Tk).forEach((kk=>wk[kk]=()=>rk[kk]));return wk.default=()=>rk,jk.d(Qk,wk),Qk}})(),jk.d=(kk,Rk)=>{for(var rk in Rk)jk.o(Rk,rk)&&!jk.o(kk,rk)&&Object.defineProperty(kk,rk,{enumerable:!0,get:Rk[rk]})},jk.o=(kk,Rk)=>Object.prototype.hasOwnProperty.call(kk,Rk),jk.r=kk=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(kk,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(kk,"__esModule",{value:!0})};let rk=Date.now()-performance.now();function Yk(){const kk=performance.now(),Rk=Date.now();return Math.abs(Rk-(kk+rk))>20&&(rk=Rk-kk),kk+rk}class Qk{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(kk){const Rk=Yk()-kk;(Rk<this.offsetMs||Rk-this.offsetMs>1e3)&&(this.offsetMs=Rk)}recordingMs(kk){return kk/1e3+this.offsetMs}}const wk=[66,88,70,80];function Tk(kk){return 8+kk}function ck(kk){const Rk=new Uint8Array(function(kk){return kk.reduce(((kk,Rk)=>kk+Tk(Rk.bytes.byteLength)),9)}(kk)),jk=new DataView(Rk.buffer);Rk.set(wk,0),jk.setUint8(4,1),jk.setUint32(5,kk.length,!0);let rk=9,Yk=9+8*kk.length;for(const Qk of kk)jk.setUint32(rk,Math.max(0,Math.round(Qk.offsetMs)),!0),jk.setUint32(rk+4,Qk.bytes.byteLength,!0),Rk.set(new Uint8Array(Qk.bytes),Yk),rk+=8,Yk+=Qk.bytes.byteLength;return Rk.buffer}const yk=[...[.7,.6,.5,.42,.35].map((kk=>({width:640,quality:kk}))),{width:480,quality:.35},{width:360,quality:.35}],Uk=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function Ak(){return new Ck(yk,28e3)}class Ck{constructor(kk,Rk){this.steps=kk,this.targetBytes=Rk,this.index=0}get step(){return this.steps[this.index]}record(kk){kk>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):kk<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class Ek{constructor(kk){this.post=kk,this.full=Ak(),this.small=new Ck(Uk,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(kk,Rk){if(this.due(kk.timestamp))try{this.start(Gk(kk,kk.displayWidth,kk.displayHeight,this.full.step.width),null,Rk)}catch(jk){this.fail(jk)}}offerEncoded(kk,Rk,jk,rk){if(this.due(jk))try{this.start(kk,Rk.slice(0),rk)}catch(Yk){this.fail(Yk)}}due(kk){return!(this.failed||this.encoding||kk-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=kk,!0)}start(kk,Rk,jk){const rk=Gk(kk,kk.width,kk.height,this.small.step.width);this.encoding=!0,this.encode(kk,Rk,rk,jk).finally((()=>{this.encoding=!1}))}async encode(kk,Rk,jk,rk){try{const[Yk,Qk]=await Promise.all([null!==Rk&&void 0!==Rk?Rk:this.encodeFull(kk),jk.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(Qk.size);const wk=Qk.size<=8192?await Qk.arrayBuffer():null;this.post({type:"still",bytes:Yk,small:wk,atMs:rk},null===wk?[Yk]:[Yk,wk])}catch(Yk){this.fail(Yk)}}async encodeFull(kk){const Rk=await kk.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(Rk.size),Rk.arrayBuffer()}fail(kk){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",kk)}}function Gk(kk,Rk,jk,rk){const Yk=Math.min(rk,Rk),Qk=Math.max(1,Math.round(jk*Yk/Rk)),wk=new OffscreenCanvas(Yk,Qk),Tk=wk.getContext("2d");if(null===Tk)throw new Error("no 2D context");return Tk.drawImage(kk,0,0,Yk,Qk),wk}class Lk{constructor(kk,Rk){this.plan=kk,this.post=Rk,this.ladder=Ak(),this.clock=new Qk,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new Ek(Rk)}handleFrame(kk,Rk,jk){if(this.clock.noteArrival(Rk/1e3),this.stopped||this.encoding||this.hidden)return void kk.close();const rk=this.clock.recordingMs(Rk),Yk=this.pack,Qk=null===Yk||this.endsPack(Yk,rk)?this.ladder.step.width:Yk.maxWidth;let wk;try{if(wk=Gk(kk,kk.width,kk.height,Qk),function(kk){const Rk=Gk(kk,kk.width,kk.height,16),jk=Rk.getContext("2d");if(null===jk)return!1;const{data:rk}=jk.getImageData(0,0,Rk.width,Rk.height);for(let Yk=0;Yk<rk.length;Yk+=4)if(0!==rk[Yk]||0!==rk[Yk+1]||0!==rk[Yk+2])return!1;return!0}(wk))return void(null!==Yk&&this.endsPack(Yk,rk)&&this.flush())}catch(Tk){return void this.fail(Tk)}finally{kk.close()}this.encoding=!0,this.encode(wk,{atMs:rk,timestampUs:Rk,maxWidth:Qk,generation:this.generation},jk).finally((()=>{this.encoding=!1}))}setHidden(kk){this.hidden=kk,kk&&this.flush()}flush(){this.generation++;const kk=this.pack;if(this.pack=null,null===kk||0===kk.frames.length)return;const Rk=this.nextJournalId++,jk=ck(kk.frames);this.post({type:"videoSegmentOpened",journalId:Rk}),this.post({type:"videoPart",journalId:Rk,index:0,bytes:jk,meta:{startMs:kk.startMs,endMs:kk.lastMs+kk.frameMs,width:kk.width,height:kk.height,codec:"jpeg"},completeUntilUs:kk.lastUs,completeUntilIndex:null},[jk]),this.post({type:"videoSegmentClosed",journalId:Rk,parts:1})}endsPack(kk,Rk){return Rk-kk.startMs>=this.plan.segmentDurationMs||kk.frames.length>=this.plan.maxFrames}async encode(kk,Rk,jk){try{const rk=await kk.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});Rk.maxWidth===this.ladder.step.width&&this.ladder.record(rk.size);const Yk=await rk.arrayBuffer();if(this.stopped)return;null===jk||this.hidden||Rk.generation!==this.generation?null===jk&&null!==this.pack&&this.endsPack(this.pack,Rk.atMs)&&this.flush():this.add(Yk,Rk,jk,kk),this.still.offerEncoded(kk,Yk,Rk.timestampUs,Rk.atMs)}catch(rk){this.fail(rk)}}add(kk,Rk,jk,rk){var Yk;let{atMs:Qk,timestampUs:wk,maxWidth:ck}=Rk;const yk=Tk(kk.byteLength),Uk=this.pack;if(null!==Uk&&(Uk.width!==rk.width||Uk.height!==rk.height||this.endsPack(Uk,Qk)||Uk.bytes+yk>this.plan.maxBytes)&&this.flush(),9+yk>this.plan.maxBytes)return;const Ak=null!==(Yk=this.pack)&&void 0!==Yk?Yk:{startMs:Qk,lastMs:Qk,lastUs:wk,frameMs:0,maxWidth:ck,width:rk.width,height:rk.height,bytes:9,frames:[]};Ak.frames.push({offsetMs:Qk-Ak.startMs,bytes:kk}),Ak.bytes+=yk,Ak.lastMs=Qk,Ak.lastUs=wk,Ak.frameMs=1e3/jk,this.pack=Ak}fail(kk){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${kk instanceof Error?kk.message:String(kk)}`}))}}const Dk="bloxdSessionReplayTails";const bk=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function Bk(kk){return new Promise(((Rk,jk)=>{kk.onsuccess=()=>{Rk(kk.result)},kk.onerror=()=>{jk(kk.error)}}))}function Ik(kk){return new Promise(((Rk,jk)=>{kk.oncomplete=()=>{Rk()},kk.onerror=()=>{jk(kk.error)},kk.onabort=()=>{var Rk;jk(null!==(Rk=kk.error)&&void 0!==Rk?Rk:new Error("IndexedDB transaction aborted"))}}))}function dk(kk){return IDBKeyRange.bound([kk],[kk,[]])}function lk(kk,Rk){return IDBKeyRange.bound([kk,Rk],[kk,Rk,[]])}class Sk{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(kk){this.write(["recordings"],(Rk=>{Rk.objectStore("recordings").put(kk)}))}putVideoSequence(kk,Rk,jk){this.write(["recordings","videoSequences"],(rk=>{rk.objectStore("recordings").put(kk),rk.objectStore("videoSequences").put({recordingId:kk.recordingId,segmentId:Rk,sequence:jk})}))}appendVideo(kk,Rk){this.write(["videoHeaders","videoChunks"],(jk=>{jk.objectStore("videoHeaders").put(kk);const rk=jk.objectStore("videoChunks");for(const kk of Rk)rk.put(kk)}))}putVideoProgress(kk,Rk){this.write(["videoProgress","videoChunks"],(jk=>{if(jk.objectStore("videoProgress").put(kk),Rk>0){const{recordingId:rk,segmentId:Yk}=kk;jk.objectStore("videoChunks").delete(IDBKeyRange.bound([rk,Yk,0],[rk,Yk,Rk],!1,!0))}}))}removeVideoChunks(kk,Rk){this.write(["videoChunks"],(jk=>{jk.objectStore("videoChunks").delete(lk(kk,Rk))}))}removeVideo(kk,Rk){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(jk=>{jk.objectStore("videoHeaders").delete([kk,Rk]),jk.objectStore("videoChunks").delete(lk(kk,Rk)),jk.objectStore("videoSequences").delete([kk,Rk]),jk.objectStore("videoProgress").delete([kk,Rk])}))}putTelemetry(kk){this.write(["telemetry"],(Rk=>{Rk.objectStore("telemetry").put(kk)}))}removeTelemetry(kk,Rk){this.write(["telemetry"],(jk=>{jk.objectStore("telemetry").delete([kk,Rk])}))}putDom(kk){this.write(["dom"],(Rk=>{Rk.objectStore("dom").put(kk)}))}queueDom(kk,Rk,jk){this.write(["recordings","dom","domTail"],(rk=>{rk.objectStore("recordings").put(kk),rk.objectStore("dom").put(Rk),rk.objectStore("domTail").delete(lk(Rk.recordingId,jk))}),(rk=>{console.warn(`Session replay couldn\'t journal page recording chunk ${Rk.sequence}; a closing tab may lose it.`,rk),this.write(["recordings","domTail"],(rk=>{rk.objectStore("recordings").put(kk),rk.objectStore("domTail").delete(lk(Rk.recordingId,jk))}))}))}putDomTail(kk){this.tailRecordings.add(kk.recordingId),this.write(["domTail"],(Rk=>{Rk.objectStore("domTail").put(kk)}))}removeDomTail(kk,Rk){this.write(["domTail"],(jk=>{jk.objectStore("domTail").delete(lk(kk,Rk))}))}removeDom(kk,Rk){this.write(["dom"],(jk=>{jk.objectStore("dom").delete([kk,Rk])}))}putTimeline(kk){this.write(["timeline"],(Rk=>{Rk.objectStore("timeline").put(kk)}))}removeTimeline(kk,Rk){0!==Rk.length&&this.write(["timeline"],(jk=>{const rk=jk.objectStore("timeline");for(const Yk of Rk)rk.delete([kk,Yk])}))}async listRecordings(){const kk=await this.open();return await Bk(kk.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(kk){const Rk=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),jk=dk(kk.recordingId),rk=kk=>Bk(Rk.objectStore(kk).getAll(jk)),[Yk,Qk,wk,Tk,ck,yk,Uk,Ak]=await Promise.all([rk("videoHeaders"),rk("videoChunks"),rk("videoSequences"),rk("videoProgress"),rk("telemetry"),rk("dom"),rk("domTail"),rk("timeline")]);return{recording:kk,telemetry:ck,dom:yk,domTails:Uk,timeline:Ak,video:Yk.map((kk=>{var Rk,jk,rk;return{header:kk,sequence:null!==(Rk=null===(jk=wk.find((Rk=>Rk.segmentId===kk.segmentId)))||void 0===jk?void 0:jk.sequence)&&void 0!==Rk?Rk:null,progress:null!==(rk=Tk.find((Rk=>Rk.segmentId===kk.segmentId)))&&void 0!==rk?rk:null,chunks:Qk.filter((Rk=>Rk.segmentId===kk.segmentId))}}))}}async deleteRecording(kk){const Rk=(await this.open()).transaction([...bk],"readwrite");Rk.objectStore("recordings").delete(kk);for(const jk of bk.slice(1))Rk.objectStore(jk).delete(dk(kk));await Ik(Rk)}async forgetSent(kk,Rk){const jk=(await this.open()).transaction([...bk],"readwrite"),{recordingId:rk}=kk;jk.objectStore("recordings").put(kk);for(const Yk of Rk.videoSegmentIds)jk.objectStore("videoHeaders").delete([rk,Yk]),jk.objectStore("videoChunks").delete(lk(rk,Yk)),jk.objectStore("videoSequences").delete([rk,Yk]),jk.objectStore("videoProgress").delete([rk,Yk]);for(const Yk of Rk.telemetrySequences)jk.objectStore("telemetry").delete([rk,Yk]);for(const Yk of Rk.domSequences)jk.objectStore("dom").delete([rk,Yk]);for(const Yk of Rk.domTailChunks)jk.objectStore("domTail").delete(lk(rk,Yk));for(const Yk of Rk.timelineUuids)jk.objectStore("timeline").delete([rk,Yk]);await Ik(jk)}write(kk,Rk){let jk=arguments.length>2&&void 0!==arguments[2]?arguments[2]:kk=>{this.fail(kk)};if(this.failed)return;const rk=rk=>{try{var Yk;const Qk=rk.transaction(kk,"readwrite");Rk(Qk),null===(Yk=Qk.commit)||void 0===Yk||Yk.call(Qk),Ik(Qk).catch(jk)}catch(Qk){jk(Qk)}};null===this.db?this.open().then(rk,(kk=>{this.fail(kk)})):rk(this.db)}fail(kk){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",kk),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const kk=kk=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",kk)};try{const Rk=this.db.transaction(["domTail"],"readwrite");for(const kk of this.tailRecordings)Rk.objectStore("domTail").delete(dk(kk));Ik(Rk).catch(kk)}catch(Rk){kk(Rk)}}open(){return this.opening??=new Promise(((kk,Rk)=>{const jk=indexedDB.open(Dk,5);jk.onupgradeneeded=kk=>{const Rk=jk.result;kk.oldVersion<1&&(Rk.createObjectStore("recordings",{keyPath:"recordingId"}),Rk.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),Rk.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),Rk.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),Rk.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),kk.oldVersion<2&&Rk.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),kk.oldVersion<3&&Rk.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),kk.oldVersion<4&&Rk.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),Rk.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let rk=!1;jk.onblocked=()=>{rk=!0,Rk(new Error("An older tab holds the upload journal at an earlier version"))},jk.onsuccess=()=>{rk?jk.result.close():(this.db=jk.result,this.db.onversionchange=()=>{var kk;this.dropTails(),null===(kk=this.db)||void 0===kk||kk.close(),this.db=null,this.opening=null},kk(jk.result))},jk.onerror=()=>{Rk(jk.error)}})),this.opening}}const qk=.56,nk=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:qk},{fpsScale:.5,areaScale:qk},{fpsScale:1/3,areaScale:qk},{fpsScale:1/6,areaScale:qk},{fpsScale:0,areaScale:qk}];function Kk(kk,Rk){const{maxFps:jk,maxMacroblocks:rk}=kk;return{maxFps:Math.max(Math.min(2,jk),Math.round(jk*Rk.fpsScale)),maxMacroblocks:Math.max(Math.min(510,rk),Math.floor(rk*Rk.areaScale))}}class ak{constructor(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:nk.length-1;this.lowestLevel=kk,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return nk[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(kk){this.firstSampleMs??=kk.nowMs;const Rk=null!==kk.pingMs&&kk.pingMs>300,jk=kk.nowMs-this.firstSampleMs>=3e4;jk&&(null!==kk.gameFps&&kk.gameFps<24||Rk)?this.gameStrugglingSinceMs??=kk.nowMs:this.gameStrugglingSinceMs=null,jk&&kk.encoderBackpressureDrops>0?this.backpressureSinceMs??=kk.nowMs:this.backpressureSinceMs=null;const rk=null!==this.backpressureSinceMs&&kk.nowMs-this.backpressureSinceMs>=3e3,Yk=rk||null!==this.gameStrugglingSinceMs&&kk.nowMs-this.gameStrugglingSinceMs>=1e4,Qk=this.steppedDownForGameFps?45:24,wk=0===kk.encoderBackpressureDrops&&!Rk&&(null===kk.gameFps||kk.gameFps>=Qk);return Yk?(this.healthySinceMs=null,this.level<this.lowestLevel&&kk.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=kk.nowMs,this.lastChangeReason=rk?"encoderBackpressure":Rk?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):wk&&0!==this.level?(this.healthySinceMs??=kk.nowMs,kk.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=kk.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function pk(kk,Rk){return kk.width===Rk.width&&kk.height===Rk.height}function zk(kk){return Math.max(2,2*Math.floor(kk/2))}function Fk(kk){return Math.ceil(kk.width/16)*Math.ceil(kk.height/16)}function Hk(kk,Rk,jk){const rk=kk.bitrate*Fk(Rk)/kk.maxMacroblocks;return jk*Math.min(kk.bitrate,Math.max(kk.minBitrate,rk/jk))}class Zk{constructor(kk){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/kk}setMaxFps(kk){const Rk=1e3/kk;this.nextDueMs+=Rk-this.intervalMs,this.intervalMs=Rk}shouldKeep(kk){return!(kk<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=kk-this.nextDueMs>this.intervalMs?kk+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const tk=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],Xk=["variable","constant"],xk=["realtime","quality"],Jk=["quality","realtime"];class Nk{constructor(){this.canvas=null,this.context=null}scale(kk,Rk){if(kk.displayWidth===Rk.width&&kk.displayHeight===Rk.height)return kk;return this.contextFor(Rk).drawImage(kk,0,0,Rk.width,Rk.height),new VideoFrame(this.canvas,{timestamp:kk.timestamp,alpha:"discard"})}contextFor(kk){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(kk.width,kk.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===kk.width&&this.canvas.height===kk.height||(this.canvas.width=kk.width,this.canvas.height=kk.height),this.context}}function vk(kk){if(!kk)throw new Error("Assertion failed.")}const fk=Math.PI/180,ik=(Math.PI,[1,0,0,0,1,0,0,0,1]),Vk=kk=>{const Rk=kk*fk,jk=Math.round(Math.cos(Rk)),rk=Math.round(Math.sin(Rk));return[jk,rk,0,-rk,jk,0,0,0,1]},sk=(kk,Rk)=>[1,0,0,0,1,0,kk,Rk,1],uk=(kk,Rk)=>{const jk=new Array(9);for(let rk=0;rk<3;rk++)for(let Yk=0;Yk<3;Yk++)jk[3*rk+Yk]=kk[3*rk]*Rk[Yk]+kk[3*rk+1]*Rk[3+Yk]+kk[3*rk+2]*Rk[6+Yk];return jk},Pk=kk=>kk&&kk[kk.length-1],mk=kk=>kk>=0&&kk<2**32,hk=kk=>{let Rk=0;for(;0===kk.readBits(1)&&Rk<32;)Rk++;if(Rk>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<Rk)-1+kk.readBits(Rk)},gk=kk=>{const Rk=hk(kk);return 0===(1&Rk)?-(Rk>>1):Rk+1>>1},ek=kk=>kk.constructor===Uint8Array?kk:ArrayBuffer.isView(kk)?new Uint8Array(kk.buffer,kk.byteOffset,kk.byteLength):new Uint8Array(kk),Wk=kk=>kk.constructor===DataView?kk:ArrayBuffer.isView(kk)?new DataView(kk.buffer,kk.byteOffset,kk.byteLength):new DataView(kk),Ok="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const Rk=new Uint8Array(3*kk.length);let jk=0;for(let rk=0;rk<kk.length;rk++){let Yk=kk.charCodeAt(rk);if(Yk<128)Rk[jk++]=Yk;else if(Yk<2048)Rk[jk++]=192|Yk>>6,Rk[jk++]=128|63&Yk;else if(Yk<55296||Yk>57343)Rk[jk++]=224|Yk>>12,Rk[jk++]=128|Yk>>6&63,Rk[jk++]=128|63&Yk;else{const Qk=rk+1<kk.length?kk.charCodeAt(rk+1):0;Yk<56320&&Qk>=56320&&Qk<=57343?(Yk=65536+(Yk-55296<<10)+(Qk-56320),rk++,Rk[jk++]=240|Yk>>18,Rk[jk++]=128|Yk>>12&63,Rk[jk++]=128|Yk>>6&63,Rk[jk++]=128|63&Yk):(Rk[jk++]=239,Rk[jk++]=191,Rk[jk++]=189)}}return Rk.slice(0,jk)}},Mk=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new Ok),kR={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},RR={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},jR={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},rR=kk=>!kk||null==kk.primaries&&null==kk.transfer&&null==kk.matrix&&null==kk.fullRange,YR=kk=>kk instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&kk instanceof SharedArrayBuffer||ArrayBuffer.isView(kk);class QR{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let kk;const Rk=new Promise((Rk=>{let jk=!1;kk=()=>{jk||(Rk(),this.pending--,jk=!0)}})),jk=this.currentPromise;return this.currentPromise=Rk,this.pending++,await jk,kk}}const wR=()=>{let kk,Rk;return{promise:new Promise(((jk,rk)=>{kk=jk,Rk=rk})),resolve:kk,reject:Rk}},TR=kk=>{throw new Error(`Unexpected value: ${kk}`)},cR=(kk,Rk,jk,rk)=>{jk>>>=0,jk&=16777215,rk?(kk.setUint8(Rk,255&jk),kk.setUint8(Rk+1,jk>>>8&255),kk.setUint8(Rk+2,jk>>>16&255)):(kk.setUint8(Rk,jk>>>16&255),kk.setUint8(Rk+1,jk>>>8&255),kk.setUint8(Rk+2,255&jk))},yR="und",UR=kk=>{let Rk=0;for(;0!==kk;)kk&=kk-1,Rk++;return Rk},AR=/^[a-z]{3}$/,CR=1e6*(1+Number.EPSILON);const ER=(async()=>{})().constructor,GR=kk=>kk instanceof ER||kk instanceof Promise||"function"===typeof kk?.then,LR=function*(kk){for(const Rk in kk){const jk=kk[Rk];void 0!==jk&&(yield{key:Rk,value:jk})}},DR=kk=>"number"===typeof kk&&!Number.isNaN(kk),bR=kk=>{vk(Number.isInteger(kk.num)),vk(Number.isInteger(kk.den)),vk(0!==kk.den);let Rk=Math.abs(kk.num),jk=Math.abs(kk.den);for(;0!==jk;){const kk=Rk%jk;Rk=jk,jk=kk}const rk=Rk||1;return{num:kk.num/rk,den:kk.den/rk}};new Map,new Map;const BR=kk=>Array.isArray(kk)?kk:[kk];class IR{constructor(){this._listeners=new Map}on(kk,Rk,jk){this._listeners.has(kk)||this._listeners.set(kk,new Set);const rk={dA:Rk,once:jk?.once??!1};return this._listeners.get(kk).add(rk),()=>{this._listeners.get(kk)?.delete(rk)}}_emit(){for(var kk=arguments.length,Rk=new Array(kk),jk=0;jk<kk;jk++)Rk[jk]=arguments[jk];const[rk,Yk]=Rk,Qk=this._listeners.get(rk);if(Qk)for(const Tk of Qk){try{Tk.dA(Yk)}catch(wk){console.error(wk)}Tk.once&&Qk.delete(Tk)}}}const dR=kk=>null!==kk&&"object"===typeof kk&&Object.getPrototypeOf(kk)===Object.prototype&&Object.values(kk).every((kk=>"string"===typeof kk));class lR{constructor(kk,Rk){if(this.data=kk,this.mimeType=Rk,!(kk instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof Rk)throw new TypeError("mimeType must be a string.")}}class SR{constructor(kk,Rk,jk,rk){if(this.data=kk,this.mimeType=Rk,this.name=jk,this.description=rk,!(kk instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==Rk&&"string"!==typeof Rk)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==jk&&"string"!==typeof jk)throw new TypeError("name, when provided, must be a string.");if(void 0!==rk&&"string"!==typeof rk)throw new TypeError("description, when provided, must be a string.")}}class qR{constructor(kk){this.bytes=kk,this.pos=0}seekToByte(kk){this.pos=8*kk}readBit(){const kk=Math.floor(this.pos/8),Rk=this.bytes[kk]??0,jk=7-(7&this.pos),rk=(Rk&1<<jk)>>jk;return this.pos++,rk}readBits(kk){if(1===kk)return this.readBit();let Rk=0;for(let jk=0;jk<kk;jk++)Rk<<=1,Rk|=this.readBit();return Rk}writeBits(kk,Rk){const jk=this.pos+kk;for(let rk=this.pos;rk<jk;rk++){const kk=Math.floor(rk/8);let Yk=this.bytes[kk];const Qk=7-(7&rk);Yk&=~(1<<Qk),Yk|=(Rk&1<<jk-rk-1)>>jk-rk-1<<Qk,this.bytes[kk]=Yk}this.pos=jk}copyBits(kk,Rk){let jk=0;for(;jk<kk-7;jk+=8)this.writeBits(8,Rk.readBits(8));const rk=kk-jk;rk>0&&this.writeBits(rk,Rk.readBits(rk))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const kk=this.pos/8,Rk=this.bytes[kk]??0;return this.pos+=8,Rk}skipBits(kk){this.pos+=kk}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const kk=new qR(this.bytes);return kk.pos=this.pos,kk}}const nR=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],KR=[-1,1,2,3,4,5,6,8],aR=kk=>{const Rk=5===kk.objectType||29===kk.objectType,jk=29===kk.objectType,rk=Rk?kk.outputSampleRate/2:kk.outputSampleRate,Yk=jk?1:kk.outputNumberOfChannels,Qk=KR.indexOf(Yk);if(-1===Qk)throw new TypeError(`Unsupported number of channels: ${kk.outputNumberOfChannels}`);let wk=16;kk.objectType>=32&&(wk+=6),15===FR(rk)&&(wk+=24),Rk&&(wk+=9,15===FR(kk.outputSampleRate)&&(wk+=24));const Tk=Math.ceil(wk/8),ck=new Uint8Array(Tk),yk=new qR(ck);return pR(yk,kk.objectType),zR(yk,rk),yk.writeBits(4,Qk),Rk&&(zR(yk,kk.outputSampleRate),pR(yk,2)),yk.writeBits(3,0),ck},pR=(kk,Rk)=>{Rk<32?kk.writeBits(5,Rk):(kk.writeBits(5,31),kk.writeBits(6,Rk-32))},zR=(kk,Rk)=>{const jk=FR(Rk);kk.writeBits(4,jk),15===jk&&kk.writeBits(24,Rk)},FR=kk=>{const Rk=nR.indexOf(kk);return-1===Rk?15:Rk};var HR;!function(kk){kk[kk.Silent=0]="Silent",kk[kk.Errors=1]="Errors",kk[kk.Warnings=2]="Warnings",kk[kk.Info=3]="Info"}(HR||(HR={}));class ZR{constructor(){}static get level(){return ZR._level}static set level(kk){if(kk!==HR.Silent&&kk!==HR.Errors&&kk!==HR.Warnings&&kk!==HR.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");ZR._level=kk}static get _emitter(){return ZR._emitterInstance??=new IR}static on(kk,Rk,jk){return ZR._emitter.on(kk,Rk,jk)}static _error(){for(var kk=arguments.length,Rk=new Array(kk),jk=0;jk<kk;jk++)Rk[jk]=arguments[jk];ZR._emitter._emit("error",Rk),ZR._level>=HR.Errors&&console.error(...Rk)}static _warn(){for(var kk=arguments.length,Rk=new Array(kk),jk=0;jk<kk;jk++)Rk[jk]=arguments[jk];ZR._emitter._emit("warn",Rk),ZR._level>=HR.Warnings&&console.warn(...Rk)}static _info(){for(var kk=arguments.length,Rk=new Array(kk),jk=0;jk<kk;jk++)Rk[jk]=arguments[jk];ZR._emitter._emit("info",Rk),ZR._level>=HR.Info&&console.info(...Rk)}}ZR._level=HR.Info,ZR._emitterInstance=null;const oR=[48e3,44100,32e3],tR=[24e3,22050,16e3],XR="Mediabunny v1.61.3";var xR,JR;!function(kk){kk[kk.NON_IDR_SLICE=1]="NON_IDR_SLICE",kk[kk.SLICE_DPA=2]="SLICE_DPA",kk[kk.SLICE_DPB=3]="SLICE_DPB",kk[kk.SLICE_DPC=4]="SLICE_DPC",kk[kk.IDR=5]="IDR",kk[kk.SEI=6]="SEI",kk[kk.SPS=7]="SPS",kk[kk.PPS=8]="PPS",kk[kk.AUD=9]="AUD",kk[kk.SPS_EXT=13]="SPS_EXT"}(xR||(xR={})),function(kk){kk[kk.RASL_N=8]="RASL_N",kk[kk.RASL_R=9]="RASL_R",kk[kk.BLA_W_LP=16]="BLA_W_LP",kk[kk.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",kk[kk.VPS_NUT=32]="VPS_NUT",kk[kk.SPS_NUT=33]="SPS_NUT",kk[kk.PPS_NUT=34]="PPS_NUT",kk[kk.AUD_NUT=35]="AUD_NUT",kk[kk.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",kk[kk.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(JR||(JR={}));const NR=function*(kk){let Rk=0,jk=-1;for(;Rk<kk.length-2;){const rk=kk.indexOf(0,Rk);if(-1===rk||rk>=kk.length-2)break;Rk=rk;let Yk=0;Rk+3<kk.length&&0===kk[Rk+1]&&0===kk[Rk+2]&&1===kk[Rk+3]?Yk=4:0===kk[Rk+1]&&1===kk[Rk+2]&&(Yk=3),0!==Yk?(-1!==jk&&Rk>jk&&(yield{offset:jk,length:Rk-jk}),jk=Rk+Yk,Rk=jk):Rk++}-1!==jk&&jk<kk.length&&(yield{offset:jk,length:kk.length-jk})},vR=kk=>31&kk,fR=kk=>{const Rk=[],jk=kk.length;for(let rk=0;rk<jk;rk++)rk+2<jk&&0===kk[rk]&&0===kk[rk+1]&&3===kk[rk+2]?(Rk.push(0,0),rk+=2):Rk.push(kk[rk]);return new Uint8Array(Rk)},iR=(new Uint8Array([0,0,0,1]),(kk,Rk)=>{const jk=kk.reduce(((kk,jk)=>kk+Rk+jk.byteLength),0),rk=new Uint8Array(jk);let Yk=0;for(const Qk of kk){const kk=new DataView(rk.buffer,rk.byteOffset,rk.byteLength);switch(Rk){case 1:kk.setUint8(Yk,Qk.byteLength);break;case 2:kk.setUint16(Yk,Qk.byteLength,!1);break;case 3:cR(kk,Yk,Qk.byteLength,!1);break;case 4:kk.setUint32(Yk,Qk.byteLength,!1)}Yk+=Rk,rk.set(Qk,Yk),Yk+=Qk.byteLength}return rk}),VR=kk=>{try{const Rk=[],jk=[],rk=[];for(const Tk of NR(kk)){const Yk=kk.subarray(Tk.offset,Tk.offset+Tk.length),Qk=vR(Yk[0]);Qk===xR.SPS?Rk.push(Yk):Qk===xR.PPS?jk.push(Yk):Qk===xR.SPS_EXT&&rk.push(Yk)}if(0===Rk.length)return null;if(0===jk.length)return null;const Yk=Rk[0],Qk=uR(Yk);vk(null!==Qk);const wk=100===Qk.profileIdc||110===Qk.profileIdc||122===Qk.profileIdc||144===Qk.profileIdc;return{configurationVersion:1,avcProfileIndication:Qk.profileIdc,profileCompatibility:Qk.constraintFlags,avcLevelIndication:Qk.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:Rk,pictureParameterSets:jk,chromaFormat:wk?Qk.chromaFormatIdc:null,bitDepthLumaMinus8:wk?Qk.bitDepthLumaMinus8:null,bitDepthChromaMinus8:wk?Qk.bitDepthChromaMinus8:null,sequenceParameterSetExt:wk?rk:null}}catch(Rk){return ZR._error("Error building AVC Decoder Configuration Record:",Rk),null}},sR={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},uR=kk=>{try{const Rk=fR(kk),jk=new qR(Rk);jk.skipBits(1),jk.skipBits(2);if(7!==jk.readBits(5))return null;const rk=jk.readAlignedByte(),Yk=jk.readAlignedByte(),Qk=jk.readAlignedByte();hk(jk);let wk=1,Tk=0,ck=0,yk=0;if(100===rk||110===rk||122===rk||244===rk||44===rk||83===rk||86===rk||118===rk||128===rk){wk=hk(jk),3===wk&&(yk=jk.readBits(1)),Tk=hk(jk),ck=hk(jk),jk.skipBits(1);if(jk.readBits(1))for(let kk=0;kk<(3!==wk?8:12);kk++){if(jk.readBits(1)){const Rk=kk<6?16:64;let rk=8,Yk=8;for(let kk=0;kk<Rk;kk++){if(0!==Yk){Yk=(rk+gk(jk)+256)%256}rk=0===Yk?rk:Yk}}}}hk(jk);const Uk=hk(jk);if(0===Uk)hk(jk);else if(1===Uk){jk.skipBits(1),gk(jk),gk(jk);const kk=hk(jk);for(let Rk=0;Rk<kk;Rk++)gk(jk)}hk(jk),jk.skipBits(1);const Ak=hk(jk),Ck=hk(jk),Ek=16*(Ak+1),Gk=16*(Ck+1);let Lk=Ek,Dk=Gk;const bk=jk.readBits(1);bk||jk.skipBits(1),jk.skipBits(1);if(jk.readBits(1)){const kk=hk(jk),Rk=hk(jk),rk=hk(jk),Yk=hk(jk);let Qk,Tk;if(0===(0===yk?wk:0))Qk=1,Tk=2-bk;else{Qk=3===wk?1:2,Tk=(1===wk?2:1)*(2-bk)}Lk-=Qk*(kk+Rk),Dk-=Tk*(rk+Yk)}let Bk=2,Ik=2,dk=2,lk=0,Sk={num:1,den:1},qk=null,nk=null,Kk=null,ak=null;const pk=jk.pos;if(jk.readBits(1)){if(jk.readBits(1)){const kk=jk.readBits(8);if(255===kk)Sk={num:jk.readBits(16),den:jk.readBits(16)};else{const Rk=sR[kk];Rk&&(Sk=Rk)}}jk.readBits(1)&&jk.skipBits(1);if(jk.readBits(1)){jk.skipBits(3),lk=jk.readBits(1);jk.readBits(1)&&(Bk=jk.readBits(8),Ik=jk.readBits(8),dk=jk.readBits(8))}jk.readBits(1)&&(hk(jk),hk(jk));jk.readBits(1)&&(jk.skipBits(32),jk.skipBits(32),jk.skipBits(1));const kk=jk.readBits(1);kk&&PR(jk);const Rk=jk.readBits(1);Rk&&PR(jk),(kk||Rk)&&jk.skipBits(1),jk.skipBits(1),Kk=jk.pos,ak=jk.readBits(1),ak&&(jk.skipBits(1),hk(jk),hk(jk),hk(jk),hk(jk),qk=hk(jk),nk=hk(jk))}if(null===qk){vk(null===nk);if(44!==rk&&86!==rk&&100!==rk&&110!==rk&&122!==rk&&244!==rk||!(16&Yk)){const kk=Ak+1,Rk=(2-bk)*(Ck+1),jk=qj.find((kk=>kk.level>=Qk))??Pk(qj),rk=Math.min(Math.floor(jk.maxDpbMbs/(kk*Rk)),16);qk=rk,nk=rk}else qk=0,nk=0}return vk(null!==nk),{emulationUnpreventedBytes:Rk,profileIdc:rk,constraintFlags:Yk,levelIdc:Qk,frameMbsOnlyFlag:bk,chromaFormatIdc:wk,bitDepthLumaMinus8:Tk,bitDepthChromaMinus8:ck,codedWidth:Ek,codedHeight:Gk,displayWidth:Lk,displayHeight:Dk,pixelAspectRatio:Sk,colourPrimaries:Bk,matrixCoefficients:dk,transferCharacteristics:Ik,fullRangeFlag:lk,numReorderFrames:qk,maxDecFrameBuffering:nk,vuiParametersFlagBitOffset:pk,bitstreamRestrictionFlagBitOffset:Kk,bitstreamRestrictionFlag:ak}}catch(Rk){return ZR._error("Error parsing AVC SPS:",Rk),null}},PR=kk=>{const Rk=hk(kk);kk.skipBits(4),kk.skipBits(4);for(let jk=0;jk<=Rk;jk++)hk(kk),hk(kk),kk.skipBits(1);kk.skipBits(5),kk.skipBits(5),kk.skipBits(5),kk.skipBits(5)},mR=kk=>kk>>1&63,hR=kk=>{try{const Rk=[],jk=[],rk=[],Yk=[];for(const ck of NR(kk)){const Qk=kk.subarray(ck.offset,ck.offset+ck.length),wk=mR(Qk[0]);wk===JR.VPS_NUT?Rk.push(Qk):wk===JR.SPS_NUT?jk.push(Qk):wk===JR.PPS_NUT?rk.push(Qk):wk!==JR.PREFIX_SEI_NUT&&wk!==JR.SUFFIX_SEI_NUT||Yk.push(Qk)}if(0===jk.length||0===rk.length)return null;const Qk=(kk=>{try{const Rk=new qR(fR(kk));Rk.skipBits(16),Rk.readBits(4);const jk=Rk.readBits(3),rk=Rk.readBits(1),{general_profile_space:Yk,general_tier_flag:Qk,general_profile_idc:wk,general_profile_compatibility_flags:Tk,general_constraint_indicator_flags:ck,general_level_idc:yk}=gR(Rk,jk);hk(Rk);const Uk=hk(Rk);let Ak=0;3===Uk&&(Ak=Rk.readBits(1));const Ck=hk(Rk),Ek=hk(Rk);let Gk=Ck,Lk=Ek;if(Rk.readBits(1)){const kk=hk(Rk),jk=hk(Rk),rk=hk(Rk),Yk=hk(Rk);let Qk=1,wk=1;const Tk=0===Ak?Uk:0;1===Tk?(Qk=2,wk=2):2===Tk&&(Qk=2,wk=1),Gk-=(kk+jk)*Qk,Lk-=(rk+Yk)*wk}const Dk=hk(Rk),bk=hk(Rk);hk(Rk);const Bk=Rk.readBits(1);let Ik=0;for(let kk=Bk?0:jk;kk<=jk;kk++)hk(Rk),Ik=hk(Rk),hk(Rk);hk(Rk),hk(Rk),hk(Rk),hk(Rk),hk(Rk),hk(Rk),Rk.readBits(1)&&Rk.readBits(1)&&eR(Rk),Rk.skipBits(1),Rk.skipBits(1),Rk.readBits(1)&&(Rk.skipBits(4),Rk.skipBits(4),hk(Rk),hk(Rk),Rk.skipBits(1));const dk=hk(Rk);if(WR(Rk,dk),Rk.readBits(1)){const kk=hk(Rk);for(let jk=0;jk<kk;jk++)hk(Rk),Rk.skipBits(1)}Rk.skipBits(1),Rk.skipBits(1);let lk=2,Sk=2,qk=2,nk=0,Kk=0,ak={num:1,den:1};if(Rk.readBits(1)){const kk=MR(Rk,jk);ak=kk.pixelAspectRatio,lk=kk.colourPrimaries,Sk=kk.transferCharacteristics,qk=kk.matrixCoefficients,nk=kk.fullRangeFlag,Kk=kk.minSpatialSegmentationIdc}return{displayWidth:Gk,displayHeight:Lk,pixelAspectRatio:ak,colourPrimaries:lk,transferCharacteristics:Sk,matrixCoefficients:qk,fullRangeFlag:nk,maxDecFrameBuffering:Ik+1,spsMaxSubLayersMinus1:jk,spsTemporalIdNestingFlag:rk,generalProfileSpace:Yk,generalTierFlag:Qk,generalProfileIdc:wk,generalProfileCompatibilityFlags:Tk,generalConstraintIndicatorFlags:ck,generalLevelIdc:yk,chromaFormatIdc:Uk,bitDepthLumaMinus8:Dk,bitDepthChromaMinus8:bk,minSpatialSegmentationIdc:Kk}}catch(Rk){return ZR._error("Error parsing HEVC SPS:",Rk),null}})(jk[0]);if(!Qk)return null;let wk=0;if(rk.length>0){const kk=rk[0],Rk=new qR(fR(kk));Rk.skipBits(16),hk(Rk),hk(Rk),Rk.skipBits(1),Rk.skipBits(1),Rk.skipBits(3),Rk.skipBits(1),Rk.skipBits(1),hk(Rk),hk(Rk),gk(Rk),Rk.skipBits(1),Rk.skipBits(1),Rk.readBits(1)&&hk(Rk),gk(Rk),gk(Rk),Rk.skipBits(1),Rk.skipBits(1),Rk.skipBits(1),Rk.skipBits(1);const jk=Rk.readBits(1),Yk=Rk.readBits(1);wk=jk||Yk?jk&&!Yk?2:!jk&&Yk?3:0:0}const Tk=[...Rk.length?[{arrayCompleteness:1,nalUnitType:JR.VPS_NUT,nalUnits:Rk}]:[],...jk.length?[{arrayCompleteness:1,nalUnitType:JR.SPS_NUT,nalUnits:jk}]:[],...rk.length?[{arrayCompleteness:1,nalUnitType:JR.PPS_NUT,nalUnits:rk}]:[],...Yk.length?[{arrayCompleteness:1,nalUnitType:mR(Yk[0][0]),nalUnits:Yk}]:[]];return{configurationVersion:1,generalProfileSpace:Qk.generalProfileSpace,generalTierFlag:Qk.generalTierFlag,generalProfileIdc:Qk.generalProfileIdc,generalProfileCompatibilityFlags:Qk.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:Qk.generalConstraintIndicatorFlags,generalLevelIdc:Qk.generalLevelIdc,minSpatialSegmentationIdc:Qk.minSpatialSegmentationIdc,parallelismType:wk,chromaFormatIdc:Qk.chromaFormatIdc,bitDepthLumaMinus8:Qk.bitDepthLumaMinus8,bitDepthChromaMinus8:Qk.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:Qk.spsMaxSubLayersMinus1+1,temporalIdNested:Qk.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:Tk}}catch(Rk){return ZR._error("Error building HEVC Decoder Configuration Record:",Rk),null}},gR=(kk,Rk)=>{const jk=kk.readBits(2),rk=kk.readBits(1),Yk=kk.readBits(5);let Qk=0;for(let Uk=0;Uk<32;Uk++)Qk=Qk<<1|kk.readBits(1);const wk=new Uint8Array(6);for(let Uk=0;Uk<6;Uk++)wk[Uk]=kk.readBits(8);const Tk=kk.readBits(8),ck=[],yk=[];for(let Uk=0;Uk<Rk;Uk++)ck.push(kk.readBits(1)),yk.push(kk.readBits(1));if(Rk>0)for(let Uk=Rk;Uk<8;Uk++)kk.skipBits(2);for(let Uk=0;Uk<Rk;Uk++)ck[Uk]&&kk.skipBits(88),yk[Uk]&&kk.skipBits(8);return{general_profile_space:jk,general_tier_flag:rk,general_profile_idc:Yk,general_profile_compatibility_flags:Qk,general_constraint_indicator_flags:wk,general_level_idc:Tk}},eR=kk=>{for(let Rk=0;Rk<4;Rk++)for(let jk=0;jk<(3===Rk?2:6);jk++){if(kk.readBits(1)){const jk=Math.min(64,1<<4+(Rk<<1));Rk>1&&gk(kk);for(let Rk=0;Rk<jk;Rk++)gk(kk)}else hk(kk)}},WR=(kk,Rk)=>{const jk=[];for(let rk=0;rk<Rk;rk++)jk[rk]=OR(kk,rk,Rk,jk)},OR=(kk,Rk,jk,rk)=>{let Yk=0,Qk=0,wk=0;if(0!==Rk&&(Qk=kk.readBits(1)),Qk){if(Rk===jk){wk=Rk-(hk(kk)+1)}else wk=Rk-1;kk.readBits(1),hk(kk);const Qk=rk[wk]??0;for(let Rk=0;Rk<=Qk;Rk++){kk.readBits(1)||kk.readBits(1)}Yk=rk[wk]}else{const Rk=hk(kk),jk=hk(kk);for(let rk=0;rk<Rk;rk++)hk(kk),kk.readBits(1);for(let rk=0;rk<jk;rk++)hk(kk),kk.readBits(1);Yk=Rk+jk}return Yk},MR=(kk,Rk)=>{let jk=2,rk=2,Yk=2,Qk=0,wk=0,Tk={num:1,den:1};if(kk.readBits(1)){const Rk=kk.readBits(8);if(255===Rk)Tk={num:kk.readBits(16),den:kk.readBits(16)};else{const kk=sR[Rk];kk&&(Tk=kk)}}return kk.readBits(1)&&kk.readBits(1),kk.readBits(1)&&(kk.readBits(3),Qk=kk.readBits(1),kk.readBits(1)&&(jk=kk.readBits(8),rk=kk.readBits(8),Yk=kk.readBits(8))),kk.readBits(1)&&(hk(kk),hk(kk)),kk.readBits(1),kk.readBits(1),kk.readBits(1),kk.readBits(1)&&(hk(kk),hk(kk),hk(kk),hk(kk)),kk.readBits(1)&&(kk.readBits(32),kk.readBits(32),kk.readBits(1)&&hk(kk),kk.readBits(1)&&kj(kk,!0,Rk)),kk.readBits(1)&&(kk.readBits(1),kk.readBits(1),kk.readBits(1),wk=hk(kk),hk(kk),hk(kk),hk(kk),hk(kk)),{pixelAspectRatio:Tk,colourPrimaries:jk,transferCharacteristics:rk,matrixCoefficients:Yk,fullRangeFlag:Qk,minSpatialSegmentationIdc:wk}},kj=(kk,Rk,jk)=>{let rk=!1,Yk=!1,Qk=!1;Rk&&(rk=1===kk.readBits(1),Yk=1===kk.readBits(1),(rk||Yk)&&(Qk=1===kk.readBits(1),Qk&&(kk.readBits(8),kk.readBits(5),kk.readBits(1),kk.readBits(5)),kk.readBits(4),kk.readBits(4),Qk&&kk.readBits(4),kk.readBits(5),kk.readBits(5),kk.readBits(5)));for(let wk=0;wk<=jk;wk++){let Rk=!0;1===kk.readBits(1)||(Rk=1===kk.readBits(1));let jk=!1;Rk?hk(kk):jk=1===kk.readBits(1);let wk=1;if(!jk){wk=hk(kk)+1}rk&&Rj(kk,wk,Qk),Yk&&Rj(kk,wk,Qk)}},Rj=(kk,Rk,jk)=>{for(let rk=0;rk<Rk;rk++)hk(kk),hk(kk),jk&&(hk(kk),hk(kk)),kk.readBits(1)};var jj;!function(kk){kk[kk.audAllowed=0]="audAllowed",kk[kk.beforeFirstVcl=1]="beforeFirstVcl",kk[kk.afterFirstVcl=2]="afterFirstVcl",kk[kk.eoBitstreamAllowed=3]="eoBitstreamAllowed",kk[kk.noMoreDataAllowed=4]="noMoreDataAllowed"}(jj||(jj={}));const rj=kk=>{const Rk=Wk(kk),jk=Rk.getUint8(9),rk=Rk.getUint16(10,!0),Yk=Rk.getUint32(12,!0),Qk=Rk.getInt16(16,!0),wk=Rk.getUint8(18);let Tk=null;return wk&&(Tk=kk.subarray(19,21+jk)),{outputChannelCount:jk,preSkip:rk,inputSampleRate:Yk,outputGain:Qk,channelMappingFamily:wk,channelMappingTable:Tk}};var Yj;!function(kk){kk[kk.STREAMINFO=0]="STREAMINFO",kk[kk.VORBIS_COMMENT=4]="VORBIS_COMMENT",kk[kk.PICTURE=6]="PICTURE"}(Yj||(Yj={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const Qj=[1,2,3,6],wj=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],Tj=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],cj=[16,16,20,20,0,24,24,0],yj=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Uj=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],Aj=[32e3,44100,48e3,0],Cj=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Ej=[512,1024,2048,4096],Gj=kk=>{const Rk=Lj(kk),jk=Wk(kk);let rk=Rk?4*Math.ceil(Rk.frameSize/4):0,Yk=null;for(;rk+4<=kk.length&&1683496997===jk.getUint32(rk);){const Rk=Dj(kk.subarray(rk));if(!Rk)break;Yk??=Rk,rk+=Rk.frameSize}if(Rk)return{frameSize:Yk?rk:Rk.frameSize,sampleRate:Rk.sampleRate,numberOfChannels:Rk.numberOfChannels,sampleCount:Rk.sampleCount,channelLayout:Rk.channelLayout,pcmResolution:Rk.pcmResolution,bitRate:Rk.bitRate,core:Rk,hasExtensions:null!==Yk};if(!Yk?.asset)return null;const{asset:Qk}=Yk;return{frameSize:rk,sampleRate:Qk.sampleRate,numberOfChannels:Qk.numberOfChannels,sampleCount:Qk.sampleCount,channelLayout:Qk.channelLayout,pcmResolution:Qk.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},Lj=kk=>{if(kk.length<18)return null;if(127!==kk[0]||254!==kk[1]||128!==kk[2]||1!==kk[3])return null;const Rk=new qR(kk);if(Rk.skipBits(32),Rk.skipBits(1),31!==Rk.readBits(5))return null;const jk=Rk.readBits(1),rk=Rk.readBits(7)+1;if(rk%8!==0)return null;const Yk=Rk.readBits(14)+1;if(Yk<96)return null;const Qk=Rk.readBits(6);if(Qk>=yj.length)return null;const wk=wj[Rk.readBits(4)];if(0===wk)return null;const Tk=Tj[Rk.readBits(5)];if(0!==Rk.readBits(1))return null;Rk.skipBits(4),Rk.skipBits(5);const ck=Rk.readBits(2);if(3===ck)return null;Rk.skipBits(1),jk&&Rk.skipBits(16),Rk.skipBits(7);const yk=cj[Rk.readBits(3)];if(0===yk)return null;const Uk=0!==ck;return{frameSize:Yk,sampleRate:wk,numberOfChannels:yj[Qk]+(Uk?1:0),sampleCount:32*rk,channelLayout:Uj[Qk]|(Uk?8:0),amode:Qk,lfePresent:Uk,bitRate:Tk,pcmResolution:yk}},Dj=kk=>{if(kk.length<10)return null;if(100!==kk[0]||88!==kk[1]||32!==kk[2]||37!==kk[3])return null;const Rk=new qR(kk);Rk.skipBits(32),Rk.skipBits(8);const jk=Rk.readBits(2),rk=Rk.readBits(1),Yk=8+4*rk,Qk=16+4*rk;Rk.skipBits(Yk);const wk=Rk.readBits(Qk)+1,Tk={frameSize:wk,asset:null};if(!Rk.readBits(1))return Tk;const ck=Aj[Rk.readBits(2)],yk=512*(Rk.readBits(3)+1);Rk.readBits(1)&&Rk.skipBits(36);const Uk=Rk.readBits(3)+1,Ak=Rk.readBits(3)+1,Ck=[];for(let bk=0;bk<Uk;bk++)Ck.push(Rk.readBits(jk+1));for(const bk of Ck)Rk.skipBits(8*UR(bk));if(Rk.readBits(1)){Rk.skipBits(2);const kk=Rk.readBits(2)+1<<2,jk=Rk.readBits(2)+1;Rk.skipBits(jk*kk)}for(let bk=0;bk<Ak;bk++)Rk.skipBits(Qk);Rk.skipBits(9),Rk.skipBits(3),Rk.readBits(1)&&Rk.skipBits(4),Rk.readBits(1)&&Rk.skipBits(24),Rk.readBits(1)&&Rk.skipBits(8*(Rk.readBits(10)+1));const Ek=Rk.readBits(5)+1,Gk=Cj[Rk.readBits(4)],Lk=Rk.readBits(8)+1;let Dk=0;if(Rk.readBits(1)&&(Lk>2&&Rk.skipBits(1),Lk>6&&Rk.skipBits(1),Rk.readBits(1))){const kk=Rk.readBits(2)+1<<2;Dk=Rk.readBits(kk)}return 0===ck||Rk.getBitsLeft()<0?Tk:{frameSize:wk,asset:{sampleRate:Gk,numberOfChannels:Lk,sampleCount:Math.round(yk*Gk/ck),channelLayout:Dk,pcmResolution:Ek}}},bj=kk=>{const Rk=new Uint8Array(20),jk=Wk(Rk);jk.setUint32(0,kk.sampleRate),jk.setUint32(4,kk.bitRate),jk.setUint32(8,kk.bitRate),Rk[12]=kk.pcmResolution;const rk=kk.core&&!kk.hasExtensions?1:0,Yk=new qR(Rk);return Yk.seekToByte(13),Yk.writeBits(2,Math.max(Ej.indexOf(kk.sampleCount),0)),Yk.writeBits(5,rk),Yk.writeBits(1,kk.core?.lfePresent?1:0),Yk.writeBits(6,kk.core?.amode??0),Yk.writeBits(14,kk.core?kk.core.frameSize-1:0),Yk.writeBits(1,0),Yk.writeBits(3,0),Yk.writeBits(16,kk.channelLayout),Yk.writeBits(1,0),Yk.writeBits(1,0),Yk.writeBits(1,0),Yk.writeBits(5,0),Rk},Bj=["avc","hevc","vp9","av1","vp8","prores"],Ij=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],dj=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],lj=[...dj,...Ij],Sj=["webvtt"],qj=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],nj=["ap4x","ap4h","apch","apcn","apcs","apco"],Kj=["dtsc","dtsh","dtsl","dtse"],aj=kk=>{const Rk=kk.split("."),jk=Number(Rk[1]),rk=Rk[2],Yk=(jk<<5)+Number(rk.slice(0,-1)),Qk="H"===rk.slice(-1)?1:0,wk=Number(Rk[3]);return[129,Yk,(Qk<<7)+((8===wk?0:1)<<6)+((12===wk?1:0)<<5)+((Rk[4]?Number(Rk[4]):0)<<4)+((Rk[5]?Number(Rk[5][0]):1)<<3)+((Rk[5]?Number(Rk[5][1]):1)<<2)+(Rk[5]?Number(Rk[5][2]):0),0]},pj=/^pcm-([usf])(\\d+)(be)?$/,zj=kk=>{if(vk(Ij.includes(kk)),"ulaw"===kk)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===kk)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const Rk=pj.exec(kk);let jk;vk(Rk),jk="u"===Rk[1]?"unsigned":"s"===Rk[1]?"signed":"float";return{dataType:jk,sampleSize:Number(Rk[2])/8,littleEndian:"be"!==Rk[3],silentValue:"pcm-u8"===kk?128:0}},Fj=kk=>kk.startsWith("avc1")||kk.startsWith("avc3")?"avc":kk.startsWith("hev1")||kk.startsWith("hvc1")?"hevc":"vp8"===kk?"vp8":kk.startsWith("vp09")?"vp9":kk.startsWith("av01")?"av1":nj.includes(kk)?"prores":"mp3"===kk||"mp4a.69"===kk||"mp4a.6B"===kk||"mp4a.6b"===kk||"mp4a.40.34"===kk?"mp3":kk.startsWith("mp4a.40.")||"mp4a.67"===kk?"aac":"opus"===kk||"Opus"===kk?"opus":"vorbis"===kk?"vorbis":"flac"===kk?"flac":"ac-3"===kk||"ac3"===kk?"ac3":"ec-3"===kk||"eac3"===kk?"eac3":Kj.includes(kk)?"dts":"ulaw"===kk?"ulaw":"alaw"===kk?"alaw":pj.test(kk)?kk:"webvtt"===kk?"webvtt":null,Hj=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...nj],Zj=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,oj=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,tj=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,Xj=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,xj=(kk,Rk)=>{if(!kk)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof kk)throw new TypeError("Video chunk metadata must be an object.");if(!kk.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof kk.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof kk.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!Hj.some((Rk=>kk.decoderConfig.codec.startsWith(Rk))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(kk.decoderConfig.codedWidth)||kk.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(kk.decoderConfig.codedHeight)||kk.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==kk.decoderConfig.displayAspectWidth&&(!Number.isInteger(kk.decoderConfig.displayAspectWidth)||kk.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==kk.decoderConfig.displayAspectHeight&&(!Number.isInteger(kk.decoderConfig.displayAspectHeight)||kk.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==kk.decoderConfig.displayAspectWidth!==(void 0!==kk.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==kk.decoderConfig.description&&!YR(kk.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==kk.decoderConfig.colorSpace){const{colorSpace:Rk}=kk.decoderConfig;if("object"!==typeof Rk)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const jk=Object.keys(kR);if(null!=Rk.primaries&&!jk.includes(Rk.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${jk.join(", ")}.`);const rk=Object.keys(RR);if(null!=Rk.transfer&&!rk.includes(Rk.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${rk.join(", ")}.`);const Yk=Object.keys(jR);if(null!=Rk.matrix&&!Yk.includes(Rk.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Yk.join(", ")}.`);if(null!=Rk.fullRange&&"boolean"!==typeof Rk.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(kk.decoderConfig.codec.startsWith("avc1")||kk.decoderConfig.codec.startsWith("avc3")){if(!Zj.test(kk.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(kk.decoderConfig.codec.startsWith("hev1")||kk.decoderConfig.codec.startsWith("hvc1")){if(!oj.test(kk.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(kk.decoderConfig.codec.startsWith("vp8")){if("vp8"!==kk.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(kk.decoderConfig.codec.startsWith("vp09")){if(!tj.test(kk.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(kk.decoderConfig.codec.startsWith("av01")){if(!Xj.test(kk.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(nj.some((Rk=>kk.decoderConfig.codec.startsWith(Rk)))&&!nj.some((Rk=>kk.decoderConfig.codec===Rk)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${nj.join(", ")}.`);if(null!==Rk&&Fj(kk.decoderConfig.codec)!==Rk)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${kk.decoderConfig.codec}\' does not fit to the track codec \'${Rk}\'.`)},Jj=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],Nj=(kk,Rk)=>{if(!kk)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof kk)throw new TypeError("Audio chunk metadata must be an object.");if(!kk.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof kk.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof kk.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!Jj.some((Rk=>kk.decoderConfig.codec.startsWith(Rk))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(kk.decoderConfig.sampleRate)||kk.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(kk.decoderConfig.numberOfChannels)||kk.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==kk.decoderConfig.description&&!YR(kk.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(kk.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==kk.decoderConfig.codec&&"mp4a.6B"!==kk.decoderConfig.codec&&"mp4a.6b"!==kk.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(kk.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(kk.decoderConfig.codec.startsWith("mp3")||kk.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==kk.decoderConfig.codec&&"mp4a.69"!==kk.decoderConfig.codec&&"mp4a.6B"!==kk.decoderConfig.codec&&"mp4a.6b"!==kk.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(kk.decoderConfig.codec.startsWith("opus")){if("opus"!==kk.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(kk.decoderConfig.description&&kk.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(kk.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==kk.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!kk.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(kk.decoderConfig.codec.startsWith("flac")){if("flac"!==kk.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const Rk=42;if(!kk.decoderConfig.description||kk.decoderConfig.description.byteLength<Rk)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(kk.decoderConfig.codec.startsWith("ac-3")||kk.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==kk.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(kk.decoderConfig.codec.startsWith("ec-3")||kk.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==kk.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(kk.decoderConfig.codec.startsWith("dts")){if(!Kj.includes(kk.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Kj.join(", ")}.`)}else if((kk.decoderConfig.codec.startsWith("pcm")||kk.decoderConfig.codec.startsWith("ulaw")||kk.decoderConfig.codec.startsWith("alaw"))&&!Ij.includes(kk.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Ij.join(", ")}).`);if(null!==Rk&&Fj(kk.decoderConfig.codec)!==Rk)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${kk.decoderConfig.codec}\' does not fit to the track codec \'${Rk}\'.`)},vj=kk=>{if(!kk)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof kk)throw new TypeError("Subtitle metadata must be an object.");if(!kk.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof kk.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof kk.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var fj;!function(kk){kk[kk.FrameCount=1]="FrameCount",kk[kk.FileSize=2]="FileSize",kk[kk.Toc=4]="Toc"}(fj||(fj={}));class ij{constructor(kk,Rk,jk,rk,Yk){this.bytes=kk,this.view=Rk,this.offset=jk,this.start=rk,this.end=Yk,this.bufferPos=rk-jk}static tempFromBytes(kk){return new ij(kk,Wk(kk),0,0,kk.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(kk){this.bufferPos=kk-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(kk){this.bufferPos+=kk}slice(kk){let Rk=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-kk;if(kk<this.start||kk+Rk>this.end)throw new RangeError("Slicing outside of original slice.");return new ij(this.bytes,this.view,this.offset,kk,kk+Rk)}}const Vj=(kk,Rk)=>{if(kk.filePos<kk.start||kk.filePos+Rk>kk.end)throw new RangeError(`Tried reading [${kk.filePos}, ${kk.filePos+Rk}), but slice is [${kk.start}, ${kk.end}). This is likely an internal error, please report it alongside the file that caused it.`)},sj=(kk,Rk)=>{Vj(kk,Rk);const jk=kk.bytes.subarray(kk.bufferPos,kk.bufferPos+Rk);return kk.bufferPos+=Rk,jk};var uj,Pj;!function(kk){kk[kk.Unsynchronisation=128]="Unsynchronisation",kk[kk.ExtendedHeader=64]="ExtendedHeader",kk[kk.ExperimentalIndicator=32]="ExperimentalIndicator",kk[kk.Footer=16]="Footer"}(uj||(uj={})),function(kk){kk[kk.ISO_8859_1=0]="ISO_8859_1",kk[kk.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",kk[kk.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",kk[kk.UTF_8=3]="UTF_8"}(Pj||(Pj={}));class mj{constructor(kk){this.mutex=new QR,this.trackTimestampInfo=new WeakMap,this.output=kk}onTrackClose(kk){}validateTimestamp(kk,Rk,jk){let rk=this.trackTimestampInfo.get(kk);if(rk){if(jk&&(rk.maxTimestampBeforeLastKeyPacket=rk.maxTimestamp),null!==rk.maxTimestampBeforeLastKeyPacket&&Rk<rk.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Rk}s, but largest timestamp is ${rk.maxTimestampBeforeLastKeyPacket}s.`);rk.maxTimestamp=Math.max(rk.maxTimestamp,Rk)}else{if(!jk)throw new Error("First packet must be a key packet.");rk={maxTimestamp:Rk,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(kk,rk)}}}const hj=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const gj=kk=>{const Rk=Math.floor(kk/36e5),jk=Math.floor(kk%36e5/6e4),rk=Math.floor(kk%6e4/1e3),Yk=kk%1e3;return Rk.toString().padStart(2,"0")+":"+jk.toString().padStart(2,"0")+":"+rk.toString().padStart(2,"0")+"."+Yk.toString().padStart(3,"0")};class ej{constructor(kk){this.writer=kk,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(kk){this.helperView.setUint32(0,kk,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(kk){this.helperView.setUint32(0,Math.floor(kk/2**32),!1),this.helperView.setUint32(4,kk,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(kk){for(let Rk=0;Rk<kk.length;Rk++)this.helperView.setUint8(Rk%8,kk.charCodeAt(Rk)),Rk%8===7&&this.writer.write(this.helper);kk.length%8!==0&&this.writer.write(this.helper.subarray(0,kk.length%8))}writeBox(kk){if(this.offsets.set(kk,this.writer.getPos()),kk.contents&&!kk.children)this.writeBoxHeader(kk,kk.size??kk.contents.byteLength+8),this.writer.write(kk.contents);else{const Rk=this.writer.getPos();if(this.writeBoxHeader(kk,0),kk.contents&&this.writer.write(kk.contents),kk.children)for(const Yk of kk.children)Yk&&this.writeBox(Yk);const jk=this.writer.getPos(),rk=kk.size??jk-Rk;this.writer.seek(Rk),this.writeBoxHeader(kk,rk),this.writer.seek(jk)}}writeBoxHeader(kk,Rk){this.writeU32(kk.largeSize?1:Rk),this.writeAscii(kk.type),kk.largeSize&&this.writeU64(Rk)}measureBoxHeader(kk){return 8+(kk.largeSize?8:0)}patchBox(kk){const Rk=this.offsets.get(kk);vk(void 0!==Rk);const jk=this.writer.getPos();this.writer.seek(Rk),this.writeBox(kk),this.writer.seek(jk)}measureBox(kk){if(kk.contents&&!kk.children){return this.measureBoxHeader(kk)+kk.contents.byteLength}{let Rk=this.measureBoxHeader(kk);if(kk.contents&&(Rk+=kk.contents.byteLength),kk.children)for(const jk of kk.children)jk&&(Rk+=this.measureBox(jk));return Rk}}}const Wj=new Uint8Array(8),Oj=new DataView(Wj.buffer),Mj=kk=>[(kk%256+256)%256],kr=kk=>(Oj.setUint16(0,kk,!1),[Wj[0],Wj[1]]),Rr=kk=>(Oj.setInt16(0,kk,!1),[Wj[0],Wj[1]]),jr=kk=>(Oj.setUint32(0,kk,!1),[Wj[1],Wj[2],Wj[3]]),rr=kk=>(Oj.setUint32(0,kk,!1),[Wj[0],Wj[1],Wj[2],Wj[3]]),Yr=kk=>(Oj.setInt32(0,kk,!1),[Wj[0],Wj[1],Wj[2],Wj[3]]),Qr=kk=>(Oj.setUint32(0,Math.floor(kk/2**32),!1),Oj.setUint32(4,kk,!1),[Wj[0],Wj[1],Wj[2],Wj[3],Wj[4],Wj[5],Wj[6],Wj[7]]),wr=kk=>(Oj.setInt32(0,Math.floor(kk/2**32),!1),Oj.setUint32(4,kk,!1),[Wj[0],Wj[1],Wj[2],Wj[3],Wj[4],Wj[5],Wj[6],Wj[7]]),Tr=kk=>(Oj.setInt16(0,256*kk,!1),[Wj[0],Wj[1]]),cr=kk=>(Oj.setInt32(0,65536*kk,!1),[Wj[0],Wj[1],Wj[2],Wj[3]]),yr=kk=>(Oj.setInt32(0,2**30*kk,!1),[Wj[0],Wj[1],Wj[2],Wj[3]]),Ur=(kk,Rk)=>{const jk=[];let rk=kk;do{let kk=127&rk;rk>>=7,jk.length>0&&(kk|=128),jk.push(kk),void 0!==Rk&&Rk--}while(rk>0||Rk);return jk.reverse()},Ar=function(kk){let Rk=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const jk=Array(kk.length).fill(null).map(((Rk,jk)=>kk.charCodeAt(jk)));return Rk&&jk.push(0),jk},Cr=kk=>[cr(kk[0]),cr(kk[1]),yr(kk[2]),cr(kk[3]),cr(kk[4]),yr(kk[5]),cr(kk[6]),cr(kk[7]),yr(kk[8])],Er=(kk,Rk,jk)=>({type:kk,contents:Rk&&new Uint8Array(Rk.flat(10)),children:jk}),Gr=(kk,Rk,jk,rk,Yk)=>Er(kk,[Mj(Rk),jr(jk),rk??[]],Yk),Lr=()=>Er("styp",[Ar("iso5"),rr(0),Ar("iso5"),Ar("iso6"),Ar("mp41"),Ar("cmfc"),Ar("dash")]),Dr=(kk,Rk)=>{const jk=Math.max(0,kk.minWrittenTimestamp);let rk=Math.max(0,kk.maxWrittenEndTimestamp-jk);return Number.isFinite(rk)||(rk=0),Gr("sidx",1,0,[rr(1),rr(mY),Qr(gY(jk,mY)),Qr(0),kr(0),kr(1),rr(2147483647&Rk),rr(gY(rk,mY)),rr(0)])},br=kk=>({type:"mdat",largeSize:kk}),Br=kk=>Er("moov",void 0,[Ir(kk.creationTime,kk.trackDatas),...kk.trackDatas.map((Rk=>dr(Rk,kk.creationTime))),kk.isFragmented?TY(kk.trackDatas):null,lY(kk)]),Ir=(kk,Rk)=>{const jk=Math.max(0,...Rk.map((kk=>Math.max(0,gY(eY(kk),mY)+gY(kk.startTimestampOffset??0,mY))))),rk=Math.max(0,...Rk.map((kk=>kk.track.id)))+1,Yk=!mk(kk)||!mk(jk),Qk=Yk?Qr:rr;return Gr("mvhd",+Yk,0,[Qk(kk),Qk(kk),rr(mY),Qk(jk),cr(1),Tr(1),Array(10).fill(0),Cr(ik),Array(24).fill(0),rr(rk)])},dr=(kk,Rk)=>{const jk=hY(kk),rk=null!==kk.startTimestampOffset&&0!==kk.startTimestampOffset;return Er("trak",void 0,[lr(kk,Rk),rk?Sr(kk):null,qr(kk,Rk),void 0!==jk.name?Er("udta",void 0,[Er("name",[...Mk.encode(jk.name)])]):null])},lr=(kk,Rk)=>{const jk=Math.max(0,gY(eY(kk),mY)+gY(kk.startTimestampOffset??0,mY)),rk=!mk(Rk)||!mk(jk),Yk=rk?Qr:rr;let Qk;if("video"===kk.type&&kk.track.metadata.transformationMatrix)Qk=kk.track.metadata.transformationMatrix;else if("video"===kk.type){const{rotation:Rk,flip:jk}=kk.track.metadata;Qk=((kk,Rk,jk)=>{const[rk,Yk,,Qk,wk]=kk,Tk=Math.abs(rk)*Rk+Math.abs(Qk)*jk,ck=Math.abs(Yk)*Rk+Math.abs(wk)*jk;return uk(uk(sk(-Rk/2,-jk/2),kk),sk(Tk/2,ck/2))})(uk(Vk(Rk??0),[jk?-1:1,0,0,0,1,0,0,0,1]),kk.info.width,kk.info.height)}else Qk=ik;let wk=2;!1!==kk.track.metadata.disposition?.default&&(wk|=1);const Tk="video"===kk.type?0:"audio"===kk.type?1:"subtitle"===kk.type?2:TR(kk);return Gr("tkhd",+rk,wk,[Yk(Rk),Yk(Rk),rr(kk.track.id),rr(0),Yk(jk),Array(8).fill(0),kr(0),kr(Tk),Tr("audio"===kk.type?1:0),kr(0),Cr(Qk),cr("video"===kk.type?kk.info.width:0),cr("video"===kk.type?kk.info.height:0)])},Sr=kk=>{const Rk=kk.startTimestampOffset;if(vk(null!==Rk),Rk>0){const jk=gY(Rk,mY),rk=gY(eY(kk),mY),Yk=!mk(jk)||!mk(rk),Qk=Yk?Qr:rr,wk=Yk?wr:Yr;return Er("edts",void 0,[Gr("elst",Yk?1:0,0,[rr(2),Qk(jk),wk(-1),cr(1),Qk(rk),wk(0),cr(1)])])}{const rk=gY(-Rk,kk.timescale),Yk=Math.max(0,gY(eY(kk),mY)+gY(Rk,mY)),Qk=!((jk=rk)>=-(2**31)&&jk<2**31)||!mk(Yk),wk=Qk?Qr:rr,Tk=Qk?wr:Yr;return Er("edts",void 0,[Gr("elst",Qk?1:0,0,[rr(1),wk(Yk),Tk(rk),cr(1)])])}var jk},qr=(kk,Rk)=>Er("mdia",void 0,[nr(kk,Rk),pr(!0,Kr[kk.type],ar[kk.type]),zr(kk)]),nr=(kk,Rk)=>{const jk=gY(eY(kk),kk.timescale),rk=!mk(Rk)||!mk(jk),Yk=rk?Qr:rr;return Gr("mdhd",+rk,0,[Yk(Rk),Yk(Rk),rr(kk.timescale),Yk(jk),kr(xY(kk.track.metadata.languageCode??yR)),kr(0)])},Kr={video:"vide",audio:"soun",subtitle:"text"},ar={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},pr=function(kk,Rk,jk){let rk=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Gr("hdlr",0,0,[kk?Ar("mhlr"):rr(0),Ar(Rk),Ar(rk),rr(0),rr(0),Ar(jk,!0)])},zr=kk=>Er("minf",void 0,[Fr[kk.type](),Hr(),tr(kk)]),Fr={video:()=>Gr("vmhd",0,1,[kr(0),kr(0),kr(0),kr(0)]),audio:()=>Gr("smhd",0,0,[kr(0),kr(0)]),subtitle:()=>Gr("nmhd",0,0)},Hr=()=>Er("dinf",void 0,[Zr()]),Zr=()=>Gr("dref",0,0,[rr(1)],[or()]),or=()=>Gr("url ",0,1),tr=kk=>{const Rk=kk.compositionTimeOffsetTable.length>1||kk.compositionTimeOffsetTable.some((kk=>0!==kk.sampleCompositionTimeOffset));return Er("stbl",void 0,[Xr(kk),kY(kk),Rk?QY(kk):null,Rk?wY(kk):null,jY(kk),rY(kk),YY(kk),RY(kk)])},Xr=kk=>{let Rk;if("video"===kk.type)Rk=xr(FY(kk.track.source._codec,kk.info.decoderConfig.codec),kk);else if("audio"===kk.type){const jk=ZY(kk.track.source._codec,kk.info.decoderConfig.codec,kk.muxer.isQuickTime);vk(jk),Rk=ir(jk,kk)}else"subtitle"===kk.type&&(Rk=Mr(tY[kk.track.source._codec],kk));return vk(Rk),Gr("stsd",0,0,[rr(1)],[Rk])},xr=(kk,Rk)=>Er(kk,[Array(6).fill(0),kr(1),kr(0),kr(0),Array(12).fill(0),kr(Rk.info.width),kr(Rk.info.height),rr(4718592),rr(4718592),rr(0),kr(1),Mj(18),Ar(XR),Array(13).fill(0),kr(Rk.info.hasAlphaChannel?32:24),Rr(65535)],[HY[Rk.track.source._codec]?.(Rk)??null,Nr(Rk),rR(Rk.info.decoderConfig.colorSpace)?null:vr(Rk),Jr(Rk)]),Jr=kk=>0===kk.avgBitrate&&0===kk.maxBitrate?null:Er("btrt",[rr(0),rr(kk.maxBitrate),rr(kk.avgBitrate)]),Nr=kk=>kk.info.pixelAspectRatio.num===kk.info.pixelAspectRatio.den?null:Er("pasp",[rr(kk.info.pixelAspectRatio.num),rr(kk.info.pixelAspectRatio.den)]),vr=kk=>{const Rk=kk.info.decoderConfig.colorSpace;return Er("colr",[Ar(kk.muxer.isQuickTime?"nclc":"nclx"),kr(null!=Rk?.primaries?kR[Rk.primaries]:2),kr(null!=Rk?.transfer?RR[Rk.transfer]:2),kr(null!=Rk?.matrix?jR[Rk.matrix]:2),kk.muxer.isQuickTime?[]:Mj((Rk?.fullRange?1:0)<<7)])},fr=kk=>{if(!kk.info.decoderConfig)return null;const Rk=kk.info.decoderConfig,jk=Rk.codec.split("."),rk=Number(jk[1]),Yk=Number(jk[2]),Qk=(Number(jk[3])<<4)+((jk[4]?Number(jk[4]):1)<<1)+(jk[8]?Number(jk[8]):Number(Rk.colorSpace?.fullRange??0)),wk=jk[5]?Number(jk[5]):Rk.colorSpace?.primaries?kR[Rk.colorSpace.primaries]:1,Tk=jk[6]?Number(jk[6]):Rk.colorSpace?.transfer?RR[Rk.colorSpace.transfer]:1,ck=jk[7]?Number(jk[7]):Rk.colorSpace?.matrix?jR[Rk.colorSpace.matrix]:1;return Gr("vpcC",1,0,[Mj(rk),Mj(Yk),Mj(Qk),Mj(wk),Mj(Tk),Mj(ck),kr(0)])},ir=(kk,Rk)=>{let jk,rk=0,Yk=16;const Qk=Ij.includes(Rk.track.source._codec);if(Qk){const kk=Rk.track.source._codec,{sampleSize:jk}=zj(kk);Yk=8*jk,Yk>16&&(rk=1)}if(Rk.muxer.isQuickTime&&(rk=1),0===rk)jk=[Array(6).fill(0),kr(1),kr(rk),kr(0),rr(0),kr(Rk.info.numberOfChannels),kr(Yk),kr(0),kr(0),kr(Rk.info.sampleRate<65536?Rk.info.sampleRate:0),kr(0)];else{const kk=Qk?0:-2;jk=[Array(6).fill(0),kr(1),kr(rk),kr(0),rr(0),kr(Rk.info.numberOfChannels),kr(Math.min(Yk,16)),Rr(kk),kr(0),kr(Rk.info.sampleRate<65536?Rk.info.sampleRate:0),kr(0),Qk?[rr(1),rr(Yk/8),rr(Rk.info.numberOfChannels*Yk/8)]:[rr(0),rr(0),rr(0)],rr(2)]}return Er(kk,jk,[oY(Rk.track.source._codec,Rk.muxer.isQuickTime)?.(Rk)??null,Jr(Rk)])},Vr=kk=>{let Rk;switch(kk.track.source._codec){case"aac":Rk=64;break;case"mp3":Rk=107;break;case"vorbis":Rk=221;break;default:throw new Error(`Unhandled audio codec: ${kk.track.source._codec}`)}let jk=[...Mj(Rk),...Mj(21),...jr(0),...rr(kk.maxBitrate),...rr(kk.avgBitrate)];if(kk.info.decoderConfig.description){const Rk=ek(kk.info.decoderConfig.description);jk=[...jk,...Mj(5),...Ur(Rk.byteLength),...Rk]}return jk=[...kr(1),...Mj(0),...Mj(4),...Ur(jk.length),...jk,...Mj(6),...Mj(1),...Mj(2)],jk=[...Mj(3),...Ur(jk.length),...jk],Gr("esds",0,0,jk)},sr=kk=>Er("wave",void 0,[ur(kk),Pr(kk),Er("\\0\\0\\0\\0")]),ur=kk=>Er("frma",[Ar(ZY(kk.track.source._codec,kk.info.decoderConfig.codec,kk.muxer.isQuickTime))]),Pr=kk=>{const{littleEndian:Rk}=zj(kk.track.source._codec);return Er("enda",[kr(+Rk)])},mr=kk=>{let Rk=kk.info.numberOfChannels,jk=3840,rk=kk.info.sampleRate,Yk=0,Qk=0,wk=new Uint8Array(0);const Tk=kk.info.decoderConfig?.description;if(Tk){vk(Tk.byteLength>=18);const kk=ek(Tk),ck=rj(kk);Rk=ck.outputChannelCount,jk=ck.preSkip,rk=ck.inputSampleRate,Yk=ck.outputGain,Qk=ck.channelMappingFamily,ck.channelMappingTable&&(wk=ck.channelMappingTable)}return Er("dOps",[Mj(0),Mj(Rk),kr(jk),rr(rk),Rr(Yk),Mj(Qk),...wk])},hr=kk=>{const Rk=kk.info.decoderConfig?.description;vk(Rk);const jk=ek(Rk);return Gr("dfLa",0,0,[...jk.subarray(4)])},gr=kk=>{const{littleEndian:Rk,sampleSize:jk}=zj(kk.track.source._codec);return Gr("pcmC",0,0,[Mj(+Rk),Mj(8*jk)])},er=kk=>{vk(kk.info.primingPacket);const Rk=(kk=>{if(kk.length<7)return null;if(11!==kk[0]||119!==kk[1])return null;const Rk=new qR(kk);Rk.skipBits(16),Rk.skipBits(16);const jk=Rk.readBits(2);if(3===jk)return null;const rk=Rk.readBits(6),Yk=Rk.readBits(5);if(Yk>8)return null;const Qk=Rk.readBits(3),wk=Rk.readBits(3);return 0!==(1&wk)&&1!==wk&&Rk.skipBits(2),0!==(4&wk)&&Rk.skipBits(2),2===wk&&Rk.skipBits(2),{fscod:jk,bsid:Yk,bsmod:Qk,acmod:wk,lfeon:Rk.readBits(1),bitRateCode:Math.floor(rk/2)}})(kk.info.primingPacket.data);if(!Rk)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const jk=new Uint8Array(3),rk=new qR(jk);return rk.writeBits(2,Rk.fscod),rk.writeBits(5,Rk.bsid),rk.writeBits(3,Rk.bsmod),rk.writeBits(3,Rk.acmod),rk.writeBits(1,Rk.lfeon),rk.writeBits(5,Rk.bitRateCode),rk.writeBits(5,0),Er("dac3",[...jk])},Wr=kk=>{vk(kk.info.primingPacket);const Rk=(kk=>{if(kk.length<6)return null;if(11!==kk[0]||119!==kk[1])return null;const Rk=new qR(kk);Rk.skipBits(16);const jk=Rk.readBits(2);if(Rk.skipBits(3),0!==jk&&2!==jk)return null;const rk=Rk.readBits(11),Yk=Rk.readBits(2);let Qk,wk=0;3===Yk?(wk=Rk.readBits(2),Qk=3):Qk=Rk.readBits(2);const Tk=Rk.readBits(3),ck=Rk.readBits(1),yk=Rk.readBits(5);if(yk<11||yk>16)return null;const Uk=Qj[Qk];let Ak;return Ak=Yk<3?oR[Yk]/1e3:tR[wk]/1e3,{dataRate:Math.round((rk+1)*Ak/(16*Uk)),substreams:[{fscod:Yk,fscod2:wk,bsid:yk,bsmod:0,acmod:Tk,lfeon:ck,numDepSub:0,chanLoc:0}]}})(kk.info.primingPacket.data);if(!Rk)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let jk=16;for(const wk of Rk.substreams)jk+=23,wk.numDepSub>0?jk+=9:jk+=1;const rk=Math.ceil(jk/8),Yk=new Uint8Array(rk),Qk=new qR(Yk);Qk.writeBits(13,Rk.dataRate),Qk.writeBits(3,Rk.substreams.length-1);for(const wk of Rk.substreams)Qk.writeBits(2,wk.fscod),Qk.writeBits(5,wk.bsid),Qk.writeBits(1,0),Qk.writeBits(1,0),Qk.writeBits(3,wk.bsmod),Qk.writeBits(3,wk.acmod),Qk.writeBits(1,wk.lfeon),Qk.writeBits(3,0),Qk.writeBits(4,wk.numDepSub),wk.numDepSub>0?Qk.writeBits(9,wk.chanLoc):Qk.writeBits(1,0);return Er("dec3",[...Yk])},Or=kk=>{vk(kk.info.primingPacket);const Rk=Gj(kk.info.primingPacket.data);if(!Rk)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Er("ddts",[...bj(Rk)])},Mr=(kk,Rk)=>Er(kk,[Array(6).fill(0),kr(1)],[XY[Rk.track.source._codec](Rk),Jr(Rk)]),kY=kk=>Gr("stts",0,0,[rr(kk.timeToSampleTable.length),kk.timeToSampleTable.map((kk=>[rr(kk.sampleCount),rr(kk.sampleDelta)]))]),RY=kk=>{if(kk.samples.every((kk=>"key"===kk.type)))return null;const Rk=[...kk.samples.entries()].filter((kk=>{let[,Rk]=kk;return"key"===Rk.type}));return Gr("stss",0,0,[rr(Rk.length),Rk.map((kk=>{let[Rk]=kk;return rr(Rk+1)}))])},jY=kk=>Gr("stsc",0,0,[rr(kk.compactlyCodedChunkTable.length),kk.compactlyCodedChunkTable.map((kk=>[rr(kk.firstChunk),rr(kk.samplesPerChunk),rr(1)]))]),rY=kk=>{if("audio"===kk.type&&kk.info.requiresPcmTransformation){const{sampleSize:Rk}=zj(kk.track.source._codec);return Gr("stsz",0,0,[rr(Rk*kk.info.numberOfChannels),rr(kk.samples.reduce(((Rk,jk)=>Rk+gY(jk.duration,kk.timescale)),0))])}return Gr("stsz",0,0,[rr(0),rr(kk.samples.length),kk.samples.map((kk=>rr(kk.size)))])},YY=kk=>kk.finalizedChunks.length>0&&Pk(kk.finalizedChunks).offset>=2**32?Gr("co64",0,0,[rr(kk.finalizedChunks.length),kk.finalizedChunks.map((kk=>Qr(kk.offset)))]):Gr("stco",0,0,[rr(kk.finalizedChunks.length),kk.finalizedChunks.map((kk=>rr(kk.offset)))]),QY=kk=>Gr("ctts",1,0,[rr(kk.compositionTimeOffsetTable.length),kk.compositionTimeOffsetTable.map((kk=>[rr(kk.sampleCount),Yr(kk.sampleCompositionTimeOffset)]))]),wY=kk=>{let Rk=1/0,jk=-1/0,rk=1/0,Yk=-1/0;vk(kk.compositionTimeOffsetTable.length>0),vk(kk.samples.length>0);for(let wk=0;wk<kk.compositionTimeOffsetTable.length;wk++){const rk=kk.compositionTimeOffsetTable[wk];Rk=Math.min(Rk,rk.sampleCompositionTimeOffset),jk=Math.max(jk,rk.sampleCompositionTimeOffset)}for(let wk=0;wk<kk.samples.length;wk++){const Rk=kk.samples[wk];rk=Math.min(rk,gY(Rk.timestamp,kk.timescale)),Yk=Math.max(Yk,gY(Rk.timestamp+Rk.duration,kk.timescale))}const Qk=Math.max(-Rk,0);return Yk>=2**31?null:Gr("cslg",0,0,[Yr(Qk),Yr(Rk),Yr(jk),Yr(rk),Yr(Yk)])},TY=kk=>Er("mvex",void 0,kk.map(cY)),cY=kk=>Gr("trex",0,0,[rr(kk.track.id),rr(1),rr(0),rr(0),rr(0)]),yY=(kk,Rk)=>Er("moof",void 0,[UY(kk),...Rk.map(CY)]),UY=kk=>Gr("mfhd",0,0,[rr(kk)]),AY=kk=>{let Rk=0,jk=0;const rk="delta"===kk.type;return jk|=+rk,Rk|=rk?1:2,Rk<<24|jk<<16},CY=kk=>Er("traf",void 0,[EY(kk),GY(kk),LY(kk)]),EY=kk=>{vk(kk.currentChunk);let Rk=0;Rk|=8,Rk|=16,Rk|=32,Rk|=131072;const jk=kk.currentChunk.samples[1]??kk.currentChunk.samples[0],rk={duration:jk.timescaleUnitsToNextSample,size:jk.size,flags:AY(jk)};return Gr("tfhd",0,131128,[rr(kk.track.id),rr(rk.duration),rr(rk.size),rr(rk.flags)])},GY=kk=>(vk(kk.currentChunk),Gr("tfdt",1,0,[Qr(gY(kk.currentChunk.startTimestamp,kk.timescale))])),LY=kk=>{vk(kk.currentChunk);const Rk=kk.currentChunk.samples.map((kk=>kk.timescaleUnitsToNextSample)),jk=kk.currentChunk.samples.map((kk=>kk.size)),rk=kk.currentChunk.samples.map(AY),Yk=kk.currentChunk.samples.map((Rk=>gY(Rk.timestamp-Rk.decodeTimestamp,kk.timescale))),Qk=new Set(Rk),wk=new Set(jk),Tk=new Set(rk),ck=new Set(Yk),yk=2===Tk.size&&rk[0]!==rk[1],Uk=Qk.size>1,Ak=wk.size>1,Ck=!yk&&Tk.size>1,Ek=ck.size>1||[...ck].some((kk=>0!==kk));let Gk=0;return Gk|=1,Gk|=4*+yk,Gk|=256*+Uk,Gk|=512*+Ak,Gk|=1024*+Ck,Gk|=2048*+Ek,Gr("trun",1,Gk,[rr(kk.currentChunk.samples.length),rr(kk.currentChunk.offset-kk.currentChunk.moofOffset||0),yk?rr(rk[0]):[],kk.currentChunk.samples.map(((kk,Qk)=>[Uk?rr(Rk[Qk]):[],Ak?rr(jk[Qk]):[],Ck?rr(rk[Qk]):[],Ek?Yr(Yk[Qk]):[]]))])},DY=kk=>Gr("tfra",1,0,[rr(kk.track.id),rr(63),rr(kk.finalizedChunks.length),kk.finalizedChunks.map((Rk=>[Qr(gY(Rk.samples[0].timestamp,kk.timescale)),Qr(Rk.moofOffset),rr(Rk.trafIndex+1),rr(1),rr(1)]))]),bY=()=>Gr("mfro",0,0,[rr(0)]),BY=()=>Er("vtte"),IY=(kk,Rk,jk,rk,Yk)=>Er("vttc",void 0,[null!==Yk?Er("vsid",[Yr(Yk)]):null,null!==jk?Er("iden",[...Mk.encode(jk)]):null,null!==Rk?Er("ctim",[...Mk.encode(gj(Rk))]):null,null!==rk?Er("sttg",[...Mk.encode(rk)]):null,Er("payl",[...Mk.encode(kk)])]),dY=kk=>Er("vtta",[...Mk.encode(kk)]),lY=kk=>{const Rk=[],jk=kk.format._options.metadataFormat??"auto",rk=kk.output._metadataTags;if("mdir"===jk||"auto"===jk&&!kk.isQuickTime){const kk=aY(rk);kk&&Rk.push(kk)}else if("mdta"===jk){const kk=pY(rk);kk&&Rk.push(kk)}else("udta"===jk||"auto"===jk&&kk.isQuickTime)&&SY(Rk,kk.output._metadataTags);return 0===Rk.length?null:Er("udta",void 0,Rk)},SY=(kk,Rk)=>{for(const{key:jk,value:rk}of LR(Rk))switch(jk){case"title":kk.push(qY("\\xa9nam",rk));break;case"description":kk.push(qY("\\xa9des",rk));break;case"artist":kk.push(qY("\\xa9ART",rk));break;case"album":kk.push(qY("\\xa9alb",rk));break;case"albumArtist":kk.push(qY("albr",rk));break;case"genre":kk.push(qY("\\xa9gen",rk));break;case"date":kk.push(qY("\\xa9day",rk.toISOString().slice(0,10)));break;case"comment":kk.push(qY("\\xa9cmt",rk));break;case"lyrics":kk.push(qY("\\xa9lyr",rk));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:TR(jk)}if(Rk.raw)for(const jk in Rk.raw){const rk=Rk.raw[jk];null==rk||4!==jk.length||kk.some((kk=>kk.type===jk))||("string"===typeof rk?kk.push(qY(jk,rk)):rk instanceof Uint8Array&&kk.push(Er(jk,Array.from(rk))))}},qY=(kk,Rk)=>{const jk=Mk.encode(Rk);return Er(kk,[kr(jk.length),kr(xY("und")),Array.from(jk)])},nY={"image/jpeg":13,"image/png":14,"image/bmp":27},KY=(kk,Rk)=>{const jk=[];for(const{key:rk,value:Yk}of LR(kk))switch(rk){case"title":jk.push({key:Rk?"title":"\\xa9nam",value:zY(Yk)});break;case"description":jk.push({key:Rk?"description":"\\xa9des",value:zY(Yk)});break;case"artist":jk.push({key:Rk?"artist":"\\xa9ART",value:zY(Yk)});break;case"album":jk.push({key:Rk?"album":"\\xa9alb",value:zY(Yk)});break;case"albumArtist":jk.push({key:Rk?"album_artist":"aART",value:zY(Yk)});break;case"comment":jk.push({key:Rk?"comment":"\\xa9cmt",value:zY(Yk)});break;case"genre":jk.push({key:Rk?"genre":"\\xa9gen",value:zY(Yk)});break;case"beatsPerMinute":Rk||jk.push({key:"tmpo",value:Er("data",[rr(21),rr(0),kr(Yk)])});break;case"lyrics":jk.push({key:Rk?"lyrics":"\\xa9lyr",value:zY(Yk)});break;case"date":jk.push({key:Rk?"date":"\\xa9day",value:zY(Yk.toISOString().slice(0,10))});break;case"images":for(const kk of Yk)"coverFront"===kk.kind&&jk.push({key:"covr",value:Er("data",[rr(nY[kk.mimeType]??0),rr(0),Array.from(kk.data)])});break;case"trackNumber":if(Rk){const Rk=void 0!==kk.tracksTotal?`${Yk}/${kk.tracksTotal}`:Yk.toString();jk.push({key:"track",value:zY(Rk)})}else jk.push({key:"trkn",value:Er("data",[rr(0),rr(0),kr(0),kr(Yk),kr(kk.tracksTotal??0),kr(0)])});break;case"discNumber":Rk||jk.push({key:"disc",value:Er("data",[rr(0),rr(0),kr(0),kr(Yk),kr(kk.discsTotal??0),kr(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:TR(rk)}if(kk.raw)for(const rk in kk.raw){const Yk=kk.raw[rk];null==Yk||!Rk&&4!==rk.length||jk.some((kk=>kk.key===rk))||("string"===typeof Yk?jk.push({key:rk,value:zY(Yk)}):Yk instanceof Uint8Array?jk.push({key:rk,value:Er("data",[rr(0),rr(0),Array.from(Yk)])}):Yk instanceof lR&&jk.push({key:rk,value:Er("data",[rr(nY[Yk.mimeType]??0),rr(0),Array.from(Yk.data)])}))}return jk},aY=kk=>{const Rk=KY(kk,!1);return 0===Rk.length?null:Gr("meta",0,0,void 0,[pr(!1,"mdir","","appl"),Er("ilst",void 0,Rk.map((kk=>Er(kk.key,void 0,[kk.value]))))])},pY=kk=>{const Rk=KY(kk,!0);return 0===Rk.length?null:Er("meta",void 0,[pr(!1,"mdta",""),Gr("keys",0,0,[rr(Rk.length)],Rk.map((kk=>Er("mdta",[...Mk.encode(kk.key)])))),Er("ilst",void 0,Rk.map(((kk,Rk)=>{const jk=String.fromCharCode(...rr(Rk+1));return Er(jk,void 0,[kk.value])})))])},zY=kk=>Er("data",[rr(1),rr(0),...Mk.encode(kk)]),FY=(kk,Rk)=>{switch(kk){case"avc":return Rk.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return Rk}},HY={avc:kk=>kk.info.decoderConfig&&Er("avcC",[...ek(kk.info.decoderConfig.description)]),hevc:kk=>kk.info.decoderConfig&&Er("hvcC",[...ek(kk.info.decoderConfig.description)]),vp8:fr,vp9:fr,av1:kk=>Er("av1C",aj(kk.info.decoderConfig.codec)),prores:null},ZY=(kk,Rk,jk)=>{switch(kk){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return Rk}if(jk)switch(kk){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(kk){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},oY=(kk,Rk)=>{switch(kk){case"aac":case"mp3":case"vorbis":return Vr;case"opus":return mr;case"flac":return hr;case"ac3":return er;case"eac3":return Wr;case"dts":return Or}if(Rk)switch(kk){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return sr}else switch(kk){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return gr}return null},tY={webvtt:"wvtt"},XY={webvtt:kk=>Er("vttC",[...Mk.encode(kk.info.config.description)])},xY=kk=>{vk(3===kk.length);let Rk=0;for(let jk=0;jk<3;jk++)Rk<<=5,Rk+=kk.charCodeAt(jk)-96;return Rk};class JY{constructor(kk,Rk){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,kk._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=kk,kk._setMonotonicity(Rk),kk._writerAcquired=!0}start(){vk(!this.started),this.target._start(),this.started=!0}write(kk){vk(this.started&&!this.finalized),this.maybeTrackWrites(kk),this.target._write(kk,this.pos),this.pos+=kk.byteLength}seek(kk){this.pos=kk}getPos(){return this.pos}async flush(){return vk(this.started&&!this.finalized),this.target._flush()}async finalize(){vk(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(kk){if(!this.trackedWrites)return;let Rk=this.getPos();if(Rk<this.trackedStart){if(Rk+kk.byteLength<=this.trackedStart)return;kk=kk.subarray(this.trackedStart-Rk),Rk=0}const jk=Rk+kk.byteLength-this.trackedStart;let rk=this.trackedWrites.byteLength;for(;rk<jk;)rk*=2;if(rk!==this.trackedWrites.byteLength){const kk=new Uint8Array(rk);kk.set(this.trackedWrites,0),this.trackedWrites=kk}this.trackedWrites.set(kk,Rk-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,Rk+kk.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const kk={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,kk}}jk(9);class NY extends IR{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(kk){!1!==this._monotonicity&&(this._monotonicity=kk)}_dispatchWrite(kk,Rk){this.onwrite?.(kk,Rk),this._emit("write",{start:kk,end:Rk})}slice(kk){if(!Number.isInteger(kk)||kk<0)throw new TypeError("offset must be a non-negative integer.");return new sY(this,kk)}}const vY=65536,fY=2**32;class iY extends NY{constructor(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!kk||"object"!==typeof kk)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==kk.onFinalize&&"function"!==typeof kk.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=kk,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(vY,{maxByteLength:fY})}catch{this._buffer=new ArrayBuffer(vY),this._supportsResize=!1}else this._buffer=new ArrayBuffer(vY);this._bytes=new Uint8Array(this._buffer)}_ensureSize(kk){let Rk=this._buffer.byteLength;for(;Rk<kk;)Rk*=2;if(Rk!==this._buffer.byteLength){if(Rk>fY)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(Rk);else{const kk=new ArrayBuffer(Rk),jk=new Uint8Array(kk);jk.set(this._bytes,0),this._buffer=kk,this._bytes=jk}}}_start(){}_write(kk,Rk){this._ensureSize(Rk+kk.byteLength),this._bytes.set(kk,Rk),this._maxPos=Math.max(this._maxPos,Rk+kk.byteLength),this._dispatchWrite(Rk,Rk+kk.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(kk,Rk){return this._bytes.slice(kk,Rk)}}class VY extends NY{_start(){}_write(kk,Rk){this._dispatchWrite(Rk,Rk+kk.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class sY extends NY{constructor(kk,Rk){super(),this._baseTarget=kk,this._offset=Rk}_start(){}_write(kk,Rk){this._baseTarget._write(kk,this._offset+Rk),this._dispatchWrite(Rk,Rk+kk.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(kk){super._setMonotonicity(kk),this._baseTarget._setMonotonicity(kk)}}class uY{constructor(kk,Rk){if(this.rootPath=kk,this.getTarget=Rk,"string"!==typeof kk)throw new TypeError("rootPath must be a string.");if("function"!==typeof Rk)throw new TypeError("getTarget must be a function.")}}const PY=kk=>{const Rk=kk.filePos,jk=sj(kk,9),rk=new qR(jk);if(4095!==rk.readBits(12))return null;rk.skipBits(1);if(0!==rk.readBits(2))return null;const Yk=rk.readBits(1),Qk=rk.readBits(2)+1,wk=rk.readBits(4);if(15===wk)return null;rk.skipBits(1);const Tk=rk.readBits(3);if(0===Tk)throw new Error("ADTS frames with channel configuration 0 are not supported.");rk.skipBits(1),rk.skipBits(1),rk.skipBits(1),rk.skipBits(1);const ck=rk.readBits(13);rk.skipBits(11);const yk=rk.readBits(2)+1;if(1!==yk)throw new Error("ADTS frames with more than one AAC frame are not supported.");let Uk=null;return 1===Yk?kk.filePos-=2:Uk=rk.readBits(16),{objectType:Qk,samplingFrequencyIndex:wk,channelConfiguration:Tk,frameLength:ck,numberOfAacFrames:yk,crcCheck:Uk,startPos:Rk}},mY=57600,hY=kk=>{const Rk={},jk=kk.track;return void 0!==jk.metadata.name&&(Rk.name=jk.metadata.name),Rk},gY=function(kk,Rk){const jk=kk*Rk;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(jk):jk},eY=kk=>{if(0===kk.samples.length)return 0;let Rk=1/0,jk=-1/0;for(let rk=0;rk<kk.samples.length;rk++){const Yk=kk.samples[rk];Yk.timestamp<Rk&&(Rk=Yk.timestamp),Yk.timestamp+Yk.duration>jk&&(jk=Yk.timestamp+Yk.duration)}return Rk===1/0?0:jk-Rk};class WY extends mj{constructor(kk,Rk){super(kk),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new iY,this.auxWriter=new JY(this.auxTarget,!1),this.auxBoxWriter=new ej(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=wR(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=Rk,this.formatOptions={...Rk._options},this.isQuickTime=Rk instanceof dQ,this.isCmaf=Rk instanceof IQ,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(Rk instanceof IQ?1/0:1),this.auxWriter.start()}async start(){const kk=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((kk=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:kk instanceof iY)),this.boxWriter=new ej(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof iY&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const kk=await this.output._getInitTarget(),Rk=new JY(kk,!0);Rk.start(),this.initWriter=Rk,this.initBoxWriter=new ej(Rk)}const Rk=this.output.tracks.some((kk=>kk.isVideoTrack()&&"avc"===kk.source._codec));{const kk=this.initBoxWriter??this.boxWriter;if(vk(kk),this.formatOptions.onFtyp&&kk.writer.startTrackingWrites(),kk.writeBox((kk=>{const Rk=512;return kk.isQuickTime?Er("ftyp",[Ar("qt  "),rr(Rk),Ar("qt  ")]):kk.fragmented?kk.cmaf?Er("ftyp",[Ar("iso5"),rr(Rk),Ar("iso5"),Ar("iso6"),Ar("mp41"),Ar("cmfc"),Ar("dash")]):Er("ftyp",[Ar("iso5"),rr(Rk),Ar("iso5"),Ar("iso6"),Ar("mp41")]):Er("ftyp",[Ar("isom"),rr(Rk),Ar("isom"),kk.holdsAvc?Ar("avc1"):[],Ar("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:Rk,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:Rk,start:jk}=kk.writer.stopTrackingWrites();this.formatOptions.onFtyp(Rk,jk)}this.ftypSize=kk.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const jk of this.output.tracks)if(void 0===jk.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(vk(this.writer),vk(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=br(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const jk of this.output.tracks)jk.isVideoTrack()&&jk.metadata.decoderConfig?this.getVideoTrackData(jk,jk.metadata.primingPacket??null,{decoderConfig:jk.metadata.decoderConfig}):jk.isAudioTrack()&&jk.metadata.decoderConfig&&this.getAudioTrackData(jk,jk.metadata.primingPacket??null,{decoderConfig:jk.metadata.decoderConfig});kk()}allTracksAreKnown(){for(const kk of this.output.tracks)if(!kk.source._closed&&!this.trackDatas.some((Rk=>Rk.track===kk)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const kk=this.trackDatas.map((kk=>{if("video"===kk.type)return kk.info.decoderConfig.codec;if("audio"===kk.type)return kk.info.decoderConfig.codec;return{webvtt:"wvtt"}[kk.track.source._codec]}));return(kk=>{let Rk=(kk.hasVideo?"video/":kk.hasAudio?"audio/":"application/")+(kk.isQuickTime?"quicktime":"mp4");kk.codecStrings.length>0&&(Rk+=`; codecs="${[...new Set(kk.codecStrings)].join(", ")}"`);return Rk})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((kk=>"video"===kk.type)),hasAudio:this.trackDatas.some((kk=>"audio"===kk.type)),codecStrings:kk})}getVideoTrackData(kk,Rk,jk){const rk=this.trackDatas.find((Rk=>Rk.track===kk));if(rk)return rk;xj(jk,kk.source._codec),vk(jk),vk(jk.decoderConfig);const Yk={...jk.decoderConfig};vk(void 0!==Yk.codedWidth),vk(void 0!==Yk.codedHeight);let Qk=!1;if("avc"!==kk.source._codec||Yk.description){if("hevc"===kk.source._codec&&!Yk.description){if(!Rk)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const kk=hR(Rk.data);if(!kk)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");Yk.description=(kk=>{const Rk=[];Rk.push(kk.configurationVersion),Rk.push((3&kk.generalProfileSpace)<<6|(1&kk.generalTierFlag)<<5|31&kk.generalProfileIdc),Rk.push(kk.generalProfileCompatibilityFlags>>>24&255),Rk.push(kk.generalProfileCompatibilityFlags>>>16&255),Rk.push(kk.generalProfileCompatibilityFlags>>>8&255),Rk.push(255&kk.generalProfileCompatibilityFlags),Rk.push(...kk.generalConstraintIndicatorFlags),Rk.push(255&kk.generalLevelIdc),Rk.push(240|kk.minSpatialSegmentationIdc>>8&15),Rk.push(255&kk.minSpatialSegmentationIdc),Rk.push(252|3&kk.parallelismType),Rk.push(252|3&kk.chromaFormatIdc),Rk.push(248|7&kk.bitDepthLumaMinus8),Rk.push(248|7&kk.bitDepthChromaMinus8),Rk.push(kk.avgFrameRate>>8&255),Rk.push(255&kk.avgFrameRate),Rk.push((3&kk.constantFrameRate)<<6|(7&kk.numTemporalLayers)<<3|(1&kk.temporalIdNested)<<2|3&kk.lengthSizeMinusOne),Rk.push(255&kk.arrays.length);for(const jk of kk.arrays){Rk.push((1&jk.arrayCompleteness)<<7|63&jk.nalUnitType),Rk.push(jk.nalUnits.length>>8&255),Rk.push(255&jk.nalUnits.length);for(const kk of jk.nalUnits){Rk.push(kk.length>>8&255),Rk.push(255&kk.length);for(let jk=0;jk<kk.length;jk++)Rk.push(kk[jk])}}return new Uint8Array(Rk)})(kk),Qk=!0}}else{if(!Rk)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const kk=VR(Rk.data);if(!kk)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");Yk.description=(kk=>{const Rk=[];Rk.push(kk.configurationVersion),Rk.push(kk.avcProfileIndication),Rk.push(kk.profileCompatibility),Rk.push(kk.avcLevelIndication),Rk.push(252|3&kk.lengthSizeMinusOne),Rk.push(224|31&kk.sequenceParameterSets.length);for(const jk of kk.sequenceParameterSets){const kk=jk.byteLength;Rk.push(kk>>8),Rk.push(255&kk);for(let rk=0;rk<kk;rk++)Rk.push(jk[rk])}Rk.push(kk.pictureParameterSets.length);for(const jk of kk.pictureParameterSets){const kk=jk.byteLength;Rk.push(kk>>8),Rk.push(255&kk);for(let rk=0;rk<kk;rk++)Rk.push(jk[rk])}if((100===kk.avcProfileIndication||110===kk.avcProfileIndication||122===kk.avcProfileIndication||144===kk.avcProfileIndication)&&null!==kk.chromaFormat){vk(null!==kk.bitDepthLumaMinus8),vk(null!==kk.bitDepthChromaMinus8),vk(null!==kk.sequenceParameterSetExt),Rk.push(252|3&kk.chromaFormat),Rk.push(248|7&kk.bitDepthLumaMinus8),Rk.push(248|7&kk.bitDepthChromaMinus8),Rk.push(kk.sequenceParameterSetExt.length);for(const jk of kk.sequenceParameterSetExt){const kk=jk.byteLength;Rk.push(kk>>8),Rk.push(255&kk);for(let rk=0;rk<kk;rk++)Rk.push(jk[rk])}}return new Uint8Array(Rk)})(kk),Qk=!0}const wk=((kk,Rk)=>{const jk=kk<0?-1:1;let rk=0,Yk=1,Qk=1,wk=0,Tk=kk=Math.abs(kk);for(;;){const kk=Math.floor(Tk),ck=kk*Qk+rk,yk=kk*wk+Yk;if(yk>Rk)return{num:jk*Qk,den:wk};if(rk=Qk,Yk=wk,Qk=ck,wk=yk,Tk=1/(Tk-kk),!isFinite(Tk))break}return{num:jk*Qk,den:wk}})(1/(kk.metadata.frameRate??mY),1e6).den,Tk=Yk.displayAspectWidth,ck=Yk.displayAspectHeight,yk=void 0===Tk||void 0===ck?{num:1,den:1}:bR({num:Tk*Yk.codedHeight,den:ck*Yk.codedWidth}),Uk="ap4h"===Yk.codec||"ap4x"===Yk.codec,Ak={muxer:this,track:kk,type:"video",info:{width:Yk.codedWidth,height:Yk.codedHeight,pixelAspectRatio:yk,decoderConfig:Yk,requiresAnnexBTransformation:Qk,hasAlphaChannel:Uk},timescale:wk,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:kk.source._nominalBitrate??kk.metadata.averageBitrate??0,maxBitrate:kk.source._nominalBitrate??kk.metadata.bitrate??0};return this.trackDatas.push(Ak),this.trackDatas.sort(((kk,Rk)=>kk.track.id-Rk.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Ak}getAudioTrackData(kk,Rk,jk){const rk=this.trackDatas.find((Rk=>Rk.track===kk));if(rk)return rk;Nj(jk,kk.source._codec),vk(jk),vk(jk.decoderConfig);const Yk={...jk.decoderConfig};let Qk=!1;if("aac"===kk.source._codec&&!Yk.description){if(!Rk)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const kk=PY(ij.tempFromBytes(Rk.data));if(!kk)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const jk=nR[kk.samplingFrequencyIndex],rk=KR[kk.channelConfiguration];if(void 0===jk||void 0===rk)throw new Error("Invalid ADTS frame header.");Yk.description=aR({objectType:kk.objectType,outputSampleRate:jk,outputNumberOfChannels:rk}),Qk=!0}if(!Rk){if("ac3"===kk.source._codec||"eac3"===kk.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===kk.source._codec)throw new Error("DTS requires a priming packet.")}const wk={muxer:this,track:kk,type:"audio",info:{numberOfChannels:jk.decoderConfig.numberOfChannels,sampleRate:jk.decoderConfig.sampleRate,decoderConfig:Yk,requiresPcmTransformation:!this.isFragmented&&Ij.includes(kk.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:Qk,primingPacket:Rk},timescale:Yk.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:kk.source._nominalBitrate??kk.metadata.averageBitrate??0,maxBitrate:kk.source._nominalBitrate??kk.metadata.bitrate??0};return this.trackDatas.push(wk),this.trackDatas.sort(((kk,Rk)=>kk.track.id-Rk.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),wk}getSubtitleTrackData(kk,Rk){const jk=this.trackDatas.find((Rk=>Rk.track===kk));if(jk)return jk;vj(Rk),vk(Rk),vk(Rk.config);const rk={muxer:this,track:kk,type:"subtitle",info:{config:Rk.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:kk.source._nominalBitrate??kk.metadata.averageBitrate??0,maxBitrate:kk.source._nominalBitrate??kk.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(rk),this.trackDatas.sort(((kk,Rk)=>kk.track.id-Rk.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),rk}async addEncodedVideoPacket(kk,Rk,jk){const rk=await this.mutex.acquire();try{const rk=this.getVideoTrackData(kk,Rk,jk);let Yk=Rk.data;if(rk.info.requiresAnnexBTransformation){const kk=[...NR(Yk)].map((kk=>Yk.subarray(kk.offset,kk.offset+kk.length)));if(0===kk.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");Yk=iR(kk,4)}this.validateTimestamp(rk.track,Rk.timestamp,"key"===Rk.type);const Qk=this.createSampleForTrack(rk,Yk,Rk.timestamp,Rk.duration,Rk.type);await this.registerSample(rk,Qk)}finally{rk()}}async addEncodedAudioPacket(kk,Rk,jk){const rk=await this.mutex.acquire();try{const rk=this.getAudioTrackData(kk,Rk,jk);let Yk=Rk.data;if(rk.info.requiresAdtsStripping){const kk=PY(ij.tempFromBytes(Yk));if(!kk)throw new Error("Expected ADTS frame, didn\'t get one.");const Rk=null===kk.crcCheck?7:9;Yk=Yk.subarray(Rk)}this.validateTimestamp(rk.track,Rk.timestamp,"key"===Rk.type);let Qk=Rk.timestamp,wk=Rk.duration;if(rk.info.requiresPcmTransformation){const kk=zj(rk.info.decoderConfig.codec).sampleSize*rk.info.numberOfChannels;if(wk=Yk.byteLength/kk/rk.info.sampleRate,null!==rk.info.expectedNextPcmPacketTimestamp){const kk=Qk-rk.info.expectedNextPcmPacketTimestamp;if(kk<.01)Qk=rk.info.expectedNextPcmPacketTimestamp;else{const Rk=await this.padWithSilence(rk,rk.info.expectedNextPcmPacketTimestamp,kk);Qk=rk.info.expectedNextPcmPacketTimestamp+Rk}}rk.info.expectedNextPcmPacketTimestamp=Qk+wk}const Tk=this.createSampleForTrack(rk,Yk,Qk,wk,Rk.type);await this.registerSample(rk,Tk)}finally{rk()}}async padWithSilence(kk,Rk,jk){const rk=gY(jk,kk.timescale);if(jk=rk/kk.timescale,rk>0){const{sampleSize:Yk,silentValue:Qk}=zj(kk.info.decoderConfig.codec),wk=rk*kk.info.numberOfChannels,Tk=new Uint8Array(Yk*wk).fill(Qk),ck=this.createSampleForTrack(kk,new Uint8Array(Tk.buffer),Rk,jk,"key");await this.registerSample(kk,ck)}return jk}async addSubtitleCue(kk,Rk,jk){const rk=await this.mutex.acquire();try{const rk=this.getSubtitleTrackData(kk,jk);this.validateTimestamp(rk.track,Rk.timestamp,!0),"webvtt"===kk.source._codec&&(rk.cueQueue.push(Rk),await this.processWebVTTCues(rk,Rk.timestamp))}finally{rk()}}async processWebVTTCues(kk,Rk){for(;kk.cueQueue.length>0;){kk.lastCueEndTimestamp??=Math.min(0,kk.cueQueue[0].timestamp);const jk=new Set([]);for(const ck of kk.cueQueue)vk(ck.timestamp<=Rk),vk(kk.lastCueEndTimestamp<=ck.timestamp+ck.duration),jk.add(Math.max(ck.timestamp,kk.lastCueEndTimestamp)),jk.add(ck.timestamp+ck.duration);const rk=[...jk].sort(((kk,Rk)=>kk-Rk)),Yk=rk[0],Qk=rk[1]??Yk;if(Rk<Qk)break;if(kk.lastCueEndTimestamp<Yk){this.auxWriter.seek(0);const Rk=BY();this.auxBoxWriter.writeBox(Rk);const jk=this.auxTarget._getSlice(0,this.auxWriter.getPos()),rk=this.createSampleForTrack(kk,jk,kk.lastCueEndTimestamp,Yk-kk.lastCueEndTimestamp,"key");await this.registerSample(kk,rk),kk.lastCueEndTimestamp=Yk}this.auxWriter.seek(0);for(let Rk=0;Rk<kk.cueQueue.length;Rk++){const jk=kk.cueQueue[Rk];if(jk.timestamp>=Qk)break;hj.lastIndex=0;const rk=hj.test(jk.text),wk=jk.timestamp+jk.duration;let Tk=kk.cueToSourceId.get(jk);if(void 0===Tk&&Qk<wk&&(Tk=kk.nextSourceId++,kk.cueToSourceId.set(jk,Tk)),jk.notes){const kk=dY(jk.notes);this.auxBoxWriter.writeBox(kk)}const ck=IY(jk.text,rk?Yk:null,jk.identifier??null,jk.settings??null,Tk??null);this.auxBoxWriter.writeBox(ck),wk===Qk&&kk.cueQueue.splice(Rk--,1)}const wk=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Tk=this.createSampleForTrack(kk,wk,Yk,Qk-Yk,"key");await this.registerSample(kk,Tk),kk.lastCueEndTimestamp=Qk}}createSampleForTrack(kk,Rk,jk,rk,Yk){return{timestamp:jk,decodeTimestamp:jk,duration:rk,data:Rk,size:Rk.byteLength,type:Yk,timescaleUnitsToNextSample:gY(rk,kk.timescale)}}processTimestamps(kk,Rk){if(0===kk.timestampProcessingQueue.length)return;if("audio"===kk.type&&kk.info.requiresPcmTransformation){vk(!this.isFragmented),kk.startTimestampOffset??=kk.timestampProcessingQueue[0].timestamp;let Rk=0;for(let jk=0;jk<kk.timestampProcessingQueue.length;jk++){const rk=kk.timestampProcessingQueue[jk];Rk+=gY(rk.duration,kk.timescale)}if(0===kk.timeToSampleTable.length)kk.timeToSampleTable.push({sampleCount:Rk,sampleDelta:1});else{Pk(kk.timeToSampleTable).sampleCount+=Rk}return void(kk.timestampProcessingQueue.length=0)}const jk=kk.timestampProcessingQueue.map((kk=>kk.timestamp)).sort(((kk,Rk)=>kk-Rk));this.isFragmented?kk.startTimestampOffset??=Math.min(jk[0],0):kk.startTimestampOffset??=jk[0];for(let rk=0;rk<kk.timestampProcessingQueue.length;rk++){const Rk=kk.timestampProcessingQueue[rk];Rk.decodeTimestamp=jk[rk];const Yk=gY(Rk.timestamp-Rk.decodeTimestamp,kk.timescale),Qk=gY(Rk.duration,kk.timescale);if(null!==kk.lastTimescaleUnits){vk(kk.lastSample);const jk=gY(Rk.decodeTimestamp,kk.timescale,!1),rk=Math.round(jk-kk.lastTimescaleUnits);if(vk(rk>=0),kk.lastTimescaleUnits+=rk,kk.lastSample.timescaleUnitsToNextSample=rk,!this.isFragmented){let Rk=Pk(kk.timeToSampleTable);if(vk(Rk),1===Rk.sampleCount){Rk.sampleDelta=rk;const jk=kk.timeToSampleTable[kk.timeToSampleTable.length-2];jk&&jk.sampleDelta===rk&&(jk.sampleCount++,kk.timeToSampleTable.pop(),Rk=jk)}else Rk.sampleDelta!==rk&&(Rk.sampleCount--,kk.timeToSampleTable.push(Rk={sampleCount:1,sampleDelta:rk}));Rk.sampleDelta===Qk?Rk.sampleCount++:kk.timeToSampleTable.push({sampleCount:1,sampleDelta:Qk});const jk=Pk(kk.compositionTimeOffsetTable);vk(jk),jk.sampleCompositionTimeOffset===Yk?jk.sampleCount++:kk.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Yk})}}else kk.lastTimescaleUnits=gY(Rk.decodeTimestamp,kk.timescale,!1),this.isFragmented||(kk.timeToSampleTable.push({sampleCount:1,sampleDelta:Qk}),kk.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Yk}));kk.lastSample=Rk}if(kk.timestampProcessingQueue.length=0,vk(kk.lastSample),vk(null!==kk.lastTimescaleUnits),void 0!==Rk&&0===kk.lastSample.timescaleUnitsToNextSample){vk("key"===Rk.type);const jk=gY(Rk.timestamp,kk.timescale,!1),rk=Math.round(jk-kk.lastTimescaleUnits);kk.lastSample.timescaleUnitsToNextSample=rk}}async registerSample(kk,Rk){"key"===Rk.type&&this.processTimestamps(kk,Rk),kk.timestampProcessingQueue.push(Rk),this.isFragmented?(kk.sampleQueue.push(Rk),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(kk,Rk):await this.addSampleToTrack(kk,Rk)}async addSampleToTrack(kk,Rk){if(!this.isFragmented&&(kk.samples.push(Rk),"reserve"===this.fastStart)){const Rk=kk.track.metadata.maximumPacketCount;if(vk(void 0!==Rk),kk.samples.length>Rk)throw new Error(`Track #${kk.track.id} has already reached the maximum packet count (${Rk}). Either add less packets or increase the maximum packet count.`)}let jk=!1;if(kk.currentChunk){kk.currentChunk.startTimestamp=Math.min(kk.currentChunk.startTimestamp,Rk.timestamp);const rk=Rk.timestamp-kk.currentChunk.startTimestamp;if(this.isFragmented){const Yk=this.trackDatas.every((jk=>{if(kk===jk)return"key"===Rk.type;const rk=jk.sampleQueue[0];return rk?"key"===rk.type:jk.closed}));rk>=this.minimumFragmentDuration&&Yk&&Rk.timestamp>this.maxWrittenTimestamp&&(jk=!0,await this.finalizeFragment())}else jk=rk>=.5}else jk=!0;jk&&(kk.currentChunk&&await this.finalizeCurrentChunk(kk),kk.currentChunk={startTimestamp:Rk.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),vk(kk.currentChunk),kk.currentChunk.samples.push(Rk),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,Rk.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,Rk.timestamp+Rk.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,Rk.timestamp))}async finalizeCurrentChunk(kk){if(vk(!this.isFragmented),vk(this.writer),!kk.currentChunk)return;kk.finalizedChunks.push(kk.currentChunk),this.finalizedChunks.push(kk.currentChunk);let Rk=kk.currentChunk.samples.length;if("audio"===kk.type&&kk.info.requiresPcmTransformation&&(Rk=kk.currentChunk.samples.reduce(((Rk,jk)=>Rk+gY(jk.duration,kk.timescale)),0)),0!==kk.compactlyCodedChunkTable.length&&Pk(kk.compactlyCodedChunkTable).samplesPerChunk===Rk||kk.compactlyCodedChunkTable.push({firstChunk:kk.finalizedChunks.length,samplesPerChunk:Rk}),"in-memory"!==this.fastStart){kk.currentChunk.offset=this.writer.getPos();for(const Rk of kk.currentChunk.samples)vk(Rk.data),this.writer.write(Rk.data),Rk.data=null;await this.writer.flush()}else kk.currentChunk.offset=0}async interleaveSamples(){let kk=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(vk(this.isFragmented),kk||this.allTracksAreKnown())kk:for(;;){let Rk=null,jk=1/0;for(const Yk of this.trackDatas){if(!kk&&0===Yk.sampleQueue.length&&!Yk.closed)break kk;Yk.sampleQueue.length>0&&Yk.sampleQueue[0].timestamp<jk&&(Rk=Yk,jk=Yk.sampleQueue[0].timestamp)}if(!Rk)break;const rk=Rk.sampleQueue.shift();await this.addSampleToTrack(Rk,rk)}}async finalizeFragment(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(vk(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const kk=this.initBoxWriter??this.boxWriter;vk(kk),this.formatOptions.onMoov&&kk.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const Rk=Br(this);if(kk.writeBox(Rk),this.formatOptions.onMoov){const{data:Rk,start:jk}=kk.writer.stopTrackingWrites();this.formatOptions.onMoov(Rk,jk)}if(this.isCmaf){vk(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new ej(this.writer);const kk=this.boxWriter.measureBox(Lr()),Rk=this.boxWriter.measureBox(Dr(this,0));this.segmentHeaderSize=kk+Rk,this.writer.seek(this.segmentHeaderSize)}}vk(this.writer),vk(this.boxWriter);const Rk=this.trackDatas.filter((kk=>kk.currentChunk));if(0===Rk.length)return void(kk&&await this.writer.flush());const jk=this.nextFragmentNumber++,rk=yY(jk,Rk),Yk=this.writer.getPos(),Qk=Yk+this.boxWriter.measureBox(rk);let wk=Qk+8,Tk=1/0;for(let Ck=0;Ck<Rk.length;Ck++){const kk=Rk[Ck];vk(kk.currentChunk),vk(null!==kk.startTimestampOffset),kk.currentChunk.offset=wk,kk.currentChunk.moofOffset=Yk,kk.currentChunk.trafIndex=Ck,kk.currentChunk.startTimestamp-=kk.startTimestampOffset;for(const Rk of kk.currentChunk.samples)wk+=Rk.size,Rk.timestamp-=kk.startTimestampOffset,Rk.decodeTimestamp-=kk.startTimestampOffset;Tk=Math.min(Tk,kk.currentChunk.startTimestamp)}const ck=wk-Qk,yk=ck>=2**32;if(yk)for(const Ck of Rk)Ck.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const Uk=yY(jk,Rk);if(this.boxWriter.writeBox(Uk),this.formatOptions.onMoof){const{data:kk,start:Rk}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(kk,Rk,Tk)}vk(this.writer.getPos()===Qk),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const Ak=br(yk);Ak.size=ck,this.boxWriter.writeBox(Ak),this.writer.seek(Qk+(yk?16:8));for(const Ck of Rk)for(const kk of Ck.currentChunk.samples)this.writer.write(kk.data),kk.data=null;if(this.formatOptions.onMdat){const{data:kk,start:Rk}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(kk,Rk)}for(const Ck of Rk)Ck.finalizedChunks.push(Ck.currentChunk),this.finalizedChunks.push(Ck.currentChunk),Ck.currentChunk=null;kk&&await this.writer.flush()}async registerSampleFastStartReserve(kk,Rk){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(kk,Rk)):kk.sampleQueue.push(Rk)}async createFastStartReserveMdat(){vk(this.writer),vk(this.boxWriter),this.ensureOneEnabledTrack();const kk=Br(this),Rk=this.boxWriter.measureBox(kk)+this.computeSampleTableSizeUpperBound()+4096;vk(null!==this.ftypSize),this.writer.seek(this.ftypSize+Rk),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=br(!0),this.boxWriter.writeBox(this.mdat);for(const jk of this.trackDatas){for(const kk of jk.sampleQueue)await this.addSampleToTrack(jk,kk);jk.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){vk("reserve"===this.fastStart);let kk=0;for(const Rk of this.trackDatas){const jk=Rk.track.metadata.maximumPacketCount;vk(void 0!==jk),kk+=8*Math.ceil(2/3*jk),kk+=4*jk,kk+=8*Math.ceil(2/3*jk),kk+=12*Math.ceil(2/3*jk),kk+=4*jk,kk+=8*jk}return kk}async onTrackClose(kk){const Rk=await this.mutex.acquire(),jk=this.trackDatas.find((Rk=>Rk.track===kk));jk&&(jk.closed=!0,"subtitle"===jk.type&&"webvtt"===kk.source._codec&&await this.processWebVTTCues(jk,1/0),this.processTimestamps(jk)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),Rk()}ensureOneEnabledTrack(){for(const kk of["video","audio","subtitle"]){const Rk=this.trackDatas.filter((Rk=>Rk.type===kk));if(0===Rk.length)continue;if(!Rk.some((kk=>!1!==kk.track.metadata.disposition?.default))){const kk=Rk[0];kk.track.metadata.disposition={...kk.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){vk(this.isFragmented);const kk=await this.mutex.acquire();try{for(const kk of this.trackDatas)"subtitle"===kk.type&&"webvtt"===kk.track.source._codec&&await this.processWebVTTCues(kk,1/0),this.processTimestamps(kk);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{kk()}}async finalize(){const kk=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const jk of this.trackDatas)jk.closed=!0,"subtitle"===jk.type&&"webvtt"===jk.track.source._codec&&await this.processWebVTTCues(jk,1/0),this.processTimestamps(jk);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const jk of this.trackDatas){await this.finalizeCurrentChunk(jk);const kk=eY(jk);if(kk>0){let Rk=0;for(const kk of jk.samples)Rk+=kk.size;jk.avgBitrate=Math.round(8*Rk/kk)}else jk.avgBitrate=0;let Rk=0,rk=0,Yk=0;for(let Qk=0;Qk<jk.samples.length;Qk++){const kk=jk.samples[Qk];for(rk+=kk.size;kk.decodeTimestamp-jk.samples[Rk].decodeTimestamp>=1;)rk-=jk.samples[Rk].size,Rk++;Yk=Math.max(Yk,rk)}if(jk.maxBitrate=8*Yk,null!==jk.startTimestampOffset)for(let Qk=0;Qk<jk.samples.length;Qk++){const kk=jk.samples[Qk];kk.timestamp-=jk.startTimestampOffset,kk.decodeTimestamp-=jk.startTimestampOffset}}if(vk(this.writer),vk(this.boxWriter),"in-memory"===this.fastStart){let kk;this.mdat=br(!1);for(let jk=0;jk<2;jk++){const Rk=Br(this),jk=this.boxWriter.measureBox(Rk);kk=this.boxWriter.measureBox(this.mdat);let rk=this.writer.getPos()+jk+kk;for(const Yk of this.finalizedChunks){Yk.offset=rk;for(const{data:Rk}of Yk.samples)vk(Rk),rk+=Rk.byteLength,kk+=Rk.byteLength}if(rk<2**32)break;kk>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const Rk=Br(this);if(this.boxWriter.writeBox(Rk),this.formatOptions.onMoov){const{data:kk,start:Rk}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(kk,Rk)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=kk,this.boxWriter.writeBox(this.mdat);for(const jk of this.finalizedChunks)for(const kk of jk.samples)vk(kk.data),this.writer.write(kk.data),kk.data=null;if(this.formatOptions.onMdat){const{data:kk,start:Rk}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(kk,Rk)}}else if(this.isFragmented)if(this.isCmaf){const kk=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(Lr()),this.boxWriter.writeBox(Dr(this,kk))}else{const kk=this.writer.getPos(),jk=(Rk=this.trackDatas,Er("mfra",void 0,[...Rk.map(DY),bY()]));this.boxWriter.writeBox(jk);const rk=this.writer.getPos()-kk;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(rk)}else{vk(this.mdat);const kk=this.boxWriter.offsets.get(this.mdat);vk(void 0!==kk);const Rk=this.writer.getPos()-kk;if(this.mdat.size=Rk,this.mdat.largeSize=Rk>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:kk,start:Rk}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(kk,Rk)}const jk=Br(this);if("reserve"===this.fastStart){vk(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(jk);const kk=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:kk})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(jk);if(this.formatOptions.onMoov){const{data:kk,start:Rk}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(kk,Rk)}}var Rk;kk()}}var OY;!function(kk){kk[kk.EBML=440786851]="EBML",kk[kk.EBMLVersion=17030]="EBMLVersion",kk[kk.EBMLReadVersion=17143]="EBMLReadVersion",kk[kk.EBMLMaxIDLength=17138]="EBMLMaxIDLength",kk[kk.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",kk[kk.DocType=17026]="DocType",kk[kk.DocTypeVersion=17031]="DocTypeVersion",kk[kk.DocTypeReadVersion=17029]="DocTypeReadVersion",kk[kk.Void=236]="Void",kk[kk.Segment=408125543]="Segment",kk[kk.SeekHead=290298740]="SeekHead",kk[kk.Seek=19899]="Seek",kk[kk.SeekID=21419]="SeekID",kk[kk.SeekPosition=21420]="SeekPosition",kk[kk.Duration=17545]="Duration",kk[kk.Info=357149030]="Info",kk[kk.TimestampScale=2807729]="TimestampScale",kk[kk.MuxingApp=19840]="MuxingApp",kk[kk.WritingApp=22337]="WritingApp",kk[kk.Tracks=374648427]="Tracks",kk[kk.TrackEntry=174]="TrackEntry",kk[kk.TrackNumber=215]="TrackNumber",kk[kk.TrackUID=29637]="TrackUID",kk[kk.TrackType=131]="TrackType",kk[kk.FlagEnabled=185]="FlagEnabled",kk[kk.FlagDefault=136]="FlagDefault",kk[kk.FlagForced=21930]="FlagForced",kk[kk.FlagOriginal=21934]="FlagOriginal",kk[kk.FlagHearingImpaired=21931]="FlagHearingImpaired",kk[kk.FlagVisualImpaired=21932]="FlagVisualImpaired",kk[kk.FlagCommentary=21935]="FlagCommentary",kk[kk.FlagLacing=156]="FlagLacing",kk[kk.Name=21358]="Name",kk[kk.Language=2274716]="Language",kk[kk.LanguageBCP47=2274717]="LanguageBCP47",kk[kk.CodecID=134]="CodecID",kk[kk.CodecPrivate=25506]="CodecPrivate",kk[kk.CodecDelay=22186]="CodecDelay",kk[kk.SeekPreRoll=22203]="SeekPreRoll",kk[kk.DefaultDuration=2352003]="DefaultDuration",kk[kk.Video=224]="Video",kk[kk.PixelWidth=176]="PixelWidth",kk[kk.PixelHeight=186]="PixelHeight",kk[kk.DisplayWidth=21680]="DisplayWidth",kk[kk.DisplayHeight=21690]="DisplayHeight",kk[kk.DisplayUnit=21682]="DisplayUnit",kk[kk.AlphaMode=21440]="AlphaMode",kk[kk.Audio=225]="Audio",kk[kk.SamplingFrequency=181]="SamplingFrequency",kk[kk.Channels=159]="Channels",kk[kk.BitDepth=25188]="BitDepth",kk[kk.SimpleBlock=163]="SimpleBlock",kk[kk.BlockGroup=160]="BlockGroup",kk[kk.Block=161]="Block",kk[kk.BlockAdditions=30113]="BlockAdditions",kk[kk.BlockMore=166]="BlockMore",kk[kk.BlockAdditional=165]="BlockAdditional",kk[kk.BlockAddID=238]="BlockAddID",kk[kk.BlockDuration=155]="BlockDuration",kk[kk.ReferenceBlock=251]="ReferenceBlock",kk[kk.Cluster=524531317]="Cluster",kk[kk.Timestamp=231]="Timestamp",kk[kk.Cues=475249515]="Cues",kk[kk.CuePoint=187]="CuePoint",kk[kk.CueTime=179]="CueTime",kk[kk.CueTrackPositions=183]="CueTrackPositions",kk[kk.CueTrack=247]="CueTrack",kk[kk.CueClusterPosition=241]="CueClusterPosition",kk[kk.Colour=21936]="Colour",kk[kk.MatrixCoefficients=21937]="MatrixCoefficients",kk[kk.TransferCharacteristics=21946]="TransferCharacteristics",kk[kk.Primaries=21947]="Primaries",kk[kk.Range=21945]="Range",kk[kk.Projection=30320]="Projection",kk[kk.ProjectionType=30321]="ProjectionType",kk[kk.ProjectionPoseYaw=30323]="ProjectionPoseYaw",kk[kk.ProjectionPosePitch=30324]="ProjectionPosePitch",kk[kk.ProjectionPoseRoll=30325]="ProjectionPoseRoll",kk[kk.Attachments=423732329]="Attachments",kk[kk.AttachedFile=24999]="AttachedFile",kk[kk.FileDescription=18046]="FileDescription",kk[kk.FileName=18030]="FileName",kk[kk.FileMediaType=18016]="FileMediaType",kk[kk.FileData=18012]="FileData",kk[kk.FileUID=18094]="FileUID",kk[kk.Chapters=272869232]="Chapters",kk[kk.Tags=307544935]="Tags",kk[kk.Tag=29555]="Tag",kk[kk.Targets=25536]="Targets",kk[kk.TargetTypeValue=26826]="TargetTypeValue",kk[kk.TargetType=25546]="TargetType",kk[kk.TagTrackUID=25541]="TagTrackUID",kk[kk.TagEditionUID=25545]="TagEditionUID",kk[kk.TagChapterUID=25540]="TagChapterUID",kk[kk.TagAttachmentUID=25542]="TagAttachmentUID",kk[kk.SimpleTag=26568]="SimpleTag",kk[kk.TagName=17827]="TagName",kk[kk.TagLanguage=17530]="TagLanguage",kk[kk.TagString=17543]="TagString",kk[kk.TagBinary=17541]="TagBinary",kk[kk.ContentEncodings=28032]="ContentEncodings",kk[kk.ContentEncoding=25152]="ContentEncoding",kk[kk.ContentEncodingOrder=20529]="ContentEncodingOrder",kk[kk.ContentEncodingScope=20530]="ContentEncodingScope",kk[kk.ContentCompression=20532]="ContentCompression",kk[kk.ContentCompAlgo=16980]="ContentCompAlgo",kk[kk.ContentCompSettings=16981]="ContentCompSettings",kk[kk.ContentEncryption=20533]="ContentEncryption"}(OY||(OY={}));OY.EBML,OY.Segment,OY.SeekHead,OY.Info,OY.Cluster,OY.Tracks,OY.Cues,OY.Attachments,OY.Chapters,OY.Tags;const MY=new Uint32Array(256);for(let fQ=0;fQ<256;fQ++){let kk=fQ<<24;for(let Rk=0;Rk<8;Rk++)kk=2147483648&kk?kk<<1^79764919:kk<<1;MY[fQ]=kk>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const kQ=new Uint32Array(256);for(let fQ=0;fQ<256;fQ++){let kk=fQ<<24;for(let Rk=0;Rk<8;Rk++)kk=2147483648&kk?kk<<1^79764919:kk<<1;kQ[fQ]=kk>>>0&4294967295}const RQ=kk=>{let Rk=4294967295;for(let jk=0;jk<kk.length;jk++){const rk=kk[jk];Rk=(Rk<<8^kQ[Rk>>>24^rk])>>>0}return Rk},jQ=new Uint8Array(16);{const kk=Wk(jQ);jQ[0]=0,kk.setUint16(1,45069,!1),kk.setUint16(3,1,!1),jQ[5]=193,jQ[6]=0,jQ[7]=0,kk.setUint16(8,1,!1),kk.setUint16(10,61440,!1),kk.setUint32(12,RQ(jQ.subarray(0,12)),!1)}const rQ=new Uint8Array(0);class YQ{constructor(kk,Rk,jk,rk){let Yk=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,Qk=arguments.length>5?arguments[5]:void 0,wk=arguments.length>6?arguments[6]:void 0;if(this.data=kk,this.type=Rk,this.timestamp=jk,this.duration=rk,this.sequenceNumber=Yk,kk===rQ&&void 0===Qk)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===Qk&&(Qk=kk.byteLength),!(kk instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==Rk&&"delta"!==Rk)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(jk))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(rk)||rk<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(Yk))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(Qk)||Qk<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==wk&&("object"!==typeof wk||!wk))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==wk?.alpha&&!(wk.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==wk?.alphaByteLength&&(!Number.isInteger(wk.alphaByteLength)||wk.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=Qk,this.sideData=wk??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===rQ}get microsecondTimestamp(){return Math.trunc(CR*this.timestamp)}get microsecondDuration(){return Math.trunc(CR*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:kk,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(kk,Rk){if(!(kk instanceof EncodedVideoChunk||kk instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const jk=new Uint8Array(kk.byteLength);return kk.copyTo(jk),new YQ(jk,kk.type,kk.timestamp/1e6,(kk.duration??0)/1e6,void 0,void 0,Rk)}clone(kk){if(void 0!==kk&&("object"!==typeof kk||null===kk))throw new TypeError("options, when provided, must be an object.");if(void 0!==kk?.data&&!(kk.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==kk?.type&&"key"!==kk.type&&"delta"!==kk.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==kk?.timestamp&&!Number.isFinite(kk.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==kk?.duration&&!Number.isFinite(kk.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==kk?.sequenceNumber&&!Number.isFinite(kk.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==kk?.sideData&&("object"!==typeof kk.sideData||null===kk.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new YQ(kk?.data??this.data,kk?.type??this.type,kk?.timestamp??this.timestamp,kk?.duration??this.duration,kk?.sequenceNumber??this.sequenceNumber,this.byteLength,kk?.sideData??this.sideData)}}var QQ;!function(kk){kk[kk.PCM=1]="PCM",kk[kk.IEEE_FLOAT=3]="IEEE_FLOAT",kk[kk.ALAW=6]="ALAW",kk[kk.MULAW=7]="MULAW",kk[kk.EXTENSIBLE=65534]="EXTENSIBLE"}(QQ||(QQ={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let wQ=-1/0,TQ=-1/0,cQ=null;"undefined"!==typeof FinalizationRegistry&&(cQ=new FinalizationRegistry((kk=>{const Rk=performance.now();"video"===kk.type?(Rk-wQ>=1e3&&(ZR._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),wQ=Rk),"undefined"!==typeof VideoFrame&&kk.data instanceof VideoFrame&&kk.data.close()):(Rk-TQ>=1e3&&(ZR._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),TQ=Rk),"undefined"!==typeof AudioData&&kk.data instanceof AudioData&&kk.data.close())})));const yQ=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(yQ);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class UQ{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(kk){}close(){if(this._closingPromise)return;const kk=this._connectedTrack;if(!kk)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===kk.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==kk.output.state&&"finalized"!==kk.output.state&&kk.output._muxer.onTrackClose(kk)})()}async _flushOrWaitForOngoingClose(kk){return this._closingPromise??=(async()=>{await this._flushAndClose(kk),this._closed=!0})()}}class AQ extends UQ{constructor(kk){if(super(),!Bj.includes(kk))throw new TypeError(`Invalid video codec \'${kk}\'. Must be one of: ${Bj.join(", ")}.`);this._codec=kk}}const CQ=(kk,Rk)=>{if(kk.metadata.hasOnlyKeyPackets&&"key"!==Rk.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class EQ extends AQ{constructor(kk){super(kk)}add(kk,Rk){if(!(kk instanceof YQ))throw new TypeError("packet must be an EncodedPacket.");if(kk.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==Rk&&(!Rk||"object"!==typeof Rk))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),CQ(this._connectedTrack,kk),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,kk,Rk)}}class GQ extends UQ{constructor(kk){if(super(),!lj.includes(kk))throw new TypeError(`Invalid audio codec \'${kk}\'. Must be one of: ${lj.join(", ")}.`);this._codec=kk}}class LQ extends UQ{constructor(kk){if(super(),!Sj.includes(kk))throw new TypeError(`Invalid subtitle codec \'${kk}\'. Must be one of: ${Sj.join(", ")}.`);this._codec=kk}}class DQ{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((kk=>Bj.includes(kk)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((kk=>lj.includes(kk)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((kk=>Sj.includes(kk)))}_codecUnsupportedHint(kk){return""}_isFragmentedIsobmff(){return!1}}class bQ extends DQ{constructor(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!kk||"object"!==typeof kk)throw new TypeError("options must be an object.");if(void 0!==kk.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(kk.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==kk.minimumFragmentDuration&&(!DR(kk.minimumFragmentDuration)||kk.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==kk.onFtyp&&"function"!==typeof kk.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==kk.onMoov&&"function"!==typeof kk.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==kk.onMdat&&"function"!==typeof kk.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==kk.onMoof&&"function"!==typeof kk.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==kk.metadataFormat&&!["mdir","mdta","udta","auto"].includes(kk.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=kk}getSupportedTrackCounts(){const kk=2**32-1;return{video:{min:0,max:kk},audio:{min:0,max:kk},subtitle:{min:0,max:kk},total:{min:0,max:kk}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(kk){return new WY(kk,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class BQ extends bQ{constructor(kk){super(kk)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Bj,...dj,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Sj]}_codecUnsupportedHint(kk){return(new dQ).getSupportedCodecs().includes(kk)?" Switching to MOV will grant support for this codec.":""}}class IQ extends bQ{constructor(kk){super(kk)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Bj,...dj,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Sj]}}class dQ extends bQ{constructor(kk){super(kk)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Bj,...lj]}_codecUnsupportedHint(kk){return(new BQ).getSupportedCodecs().includes(kk)?" Switching to MP4 will grant support for this codec.":""}}const lQ=["video","audio","subtitle"];class SQ{constructor(kk,Rk,jk,rk,Yk){this.id=kk,this.output=Rk,this.type=jk,this.source=rk,this.metadata=Yk}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(kk){if(!(kk instanceof SQ))throw new TypeError("other must be an OutputTrack.");if(this===kk)return!1;const Rk=BR(this.metadata.group),jk=BR(kk.metadata.group);for(const rk of Rk){if(this.type!==kk.type&&jk.some((kk=>rk===kk)))return!0;if(jk.some((kk=>rk._pairedGroups.has(kk))))return!0}return!1}}class qQ extends SQ{constructor(kk,Rk,jk,rk){super(kk,Rk,"video",jk,rk)}}class nQ extends SQ{constructor(kk,Rk,jk,rk){super(kk,Rk,"audio",jk,rk)}}class KQ extends SQ{constructor(kk,Rk,jk,rk){super(kk,Rk,"subtitle",jk,rk)}}class aQ{constructor(){this._pairedGroups=new Set}pairWith(kk){if(!(kk instanceof aQ))throw new TypeError("other must be an OutputTrackGroup.");if(this===kk)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(kk),kk._pairedGroups.add(this)}}const pQ=kk=>{if(!kk||"object"!==typeof kk)throw new TypeError("metadata must be an object.");if(void 0!==kk.languageCode&&(Rk=kk.languageCode,!AR.test(Rk)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var Rk;if(void 0!==kk.name&&"string"!==typeof kk.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==kk.disposition&&(kk=>{if(!kk||"object"!==typeof kk)throw new TypeError("disposition must be an object.");if(void 0!==kk.default&&"boolean"!==typeof kk.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==kk.primary&&"boolean"!==typeof kk.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==kk.forced&&"boolean"!==typeof kk.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==kk.original&&"boolean"!==typeof kk.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==kk.commentary&&"boolean"!==typeof kk.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==kk.hearingImpaired&&"boolean"!==typeof kk.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==kk.visuallyImpaired&&"boolean"!==typeof kk.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(kk.disposition),void 0!==kk.maximumPacketCount&&(!Number.isInteger(kk.maximumPacketCount)||kk.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==kk.bitrate&&(!Number.isFinite(kk.bitrate)||kk.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==kk.averageBitrate&&(!Number.isFinite(kk.averageBitrate)||kk.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==kk.group&&!(kk.group instanceof aQ)&&(!Array.isArray(kk.group)||kk.group.some((kk=>!(kk instanceof aQ)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class zQ extends IR{get target(){const kk="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(kk);const Rk=this._getRootTarget();if(GR(Rk))throw new TypeError(kk);return Rk}constructor(kk){if(super(),this.state="pending",this.defaultTrackGroup=new aQ,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new QR,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!kk||"object"!==typeof kk)throw new TypeError("options must be an object.");if(!(kk.format instanceof DQ))throw new TypeError("options.format must be an OutputFormat.");if(!(kk.target instanceof NY||kk.target instanceof uY))throw new TypeError("options.target must be a Target or a PathedTarget.");if(kk.target instanceof NY&&this._rememberTarget(kk.target),void 0!==kk.initTarget&&!(kk.initTarget instanceof NY)&&"function"!==typeof kk.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==kk.onFinalize&&"function"!==typeof kk.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=kk.format,this.iA=kk.target,this._onFinalize=kk.onFinalize??null,this._initTarget=kk.initTarget??null,this._initTarget instanceof NY&&this._rememberTarget(this._initTarget),this._muxer=kk.format._createMuxer(this)}_getTargetValidated(kk){vk(this.iA instanceof uY);const Rk=this.iA.getTarget(kk),jk=kk=>{if(!(kk instanceof NY))throw new TypeError("getTarget must return a Target.");return kk};return GR(Rk)?Rk.then(jk):jk(Rk)}async _getTarget(kk){vk(this.iA instanceof uY);const Rk=await this._getTargetValidated(kk);return this._emit("target",{target:Rk,request:kk,isRoot:kk.isRoot}),"canceled"===this.state?await Rk._close():this._rememberTarget(Rk),Rk}_rememberTarget(kk){this._unfinalizedTargets.add(kk),kk.on("finalized",(()=>this._unfinalizedTargets.delete(kk)),{once:!0})}async _getInitTarget(){if(vk(null!==this._initTarget),this._initTarget instanceof NY)return this._initTarget;const kk=await this._initTarget();return"canceled"===this.state?await kk._close():this._rememberTarget(kk),kk}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.iA instanceof NY)return this._emit("target",{target:this.iA,request:null,isRoot:!0}),this._rootTarget=this.iA,this.iA;const kk={path:this.iA.rootPath,isRoot:!0,mimeType:this.format.mimeType},Rk=this._getTargetValidated(kk),jk=Rk=>("canceled"===this.state?Rk._close():this._rememberTarget(Rk),this._emit("target",{target:Rk,request:kk,isRoot:!0}),this._rootTarget=Rk,Rk);return GR(Rk)?this._rootTargetPromise=Rk.then(jk):jk(Rk)}_getRootWriter(kk){return this._rootWriterPromise??=(async()=>{const Rk=await this._getRootTarget(),jk=new JY(Rk,"boolean"===typeof kk?kk:kk(Rk));return jk.start(),jk})()}addVideoTrack(kk){let Rk=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(kk instanceof AQ))throw new TypeError("source must be a VideoSource.");if(pQ(Rk),void 0!==Rk.rotation&&![0,90,180,270].includes(Rk.rotation))throw new TypeError(`Invalid video rotation: ${Rk.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==Rk.flip&&"boolean"!==typeof Rk.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==Rk.transformationMatrix&&(!Array.isArray(Rk.transformationMatrix)||9!==Rk.transformationMatrix.length||!Rk.transformationMatrix.every((kk=>Number.isFinite(kk)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==Rk.frameRate&&(!Number.isFinite(Rk.frameRate)||Rk.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${Rk.frameRate}. Must be a positive number.`);if(void 0!==Rk.hasOnlyKeyPackets&&"boolean"!==typeof Rk.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==Rk.canBeTransparent&&"boolean"!==typeof Rk.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==Rk.decoderConfig&&xj({decoderConfig:Rk.decoderConfig},kk._codec),void 0!==Rk.primingPacket){if(!(Rk.primingPacket instanceof YQ))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Rk.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const jk={...Rk};return jk.group??=this.defaultTrackGroup,this._addTrack(new qQ(this.tracks.length+1,this,kk,jk))}addAudioTrack(kk){let Rk=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(kk instanceof GQ))throw new TypeError("source must be an AudioSource.");if(pQ(Rk),void 0!==Rk.decoderConfig&&Nj({decoderConfig:Rk.decoderConfig},kk._codec),void 0!==Rk.primingPacket){if(!(Rk.primingPacket instanceof YQ))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Rk.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const jk={...Rk};return jk.group??=this.defaultTrackGroup,this._addTrack(new nQ(this.tracks.length+1,this,kk,jk))}addSubtitleTrack(kk){let Rk=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(kk instanceof LQ))throw new TypeError("source must be a SubtitleSource.");pQ(Rk);const jk={...Rk};return jk.group??=this.defaultTrackGroup,this._addTrack(new KQ(this.tracks.length+1,this,kk,jk))}setMetadataTags(kk){if((kk=>{if(!kk||"object"!==typeof kk)throw new TypeError("tags must be an object.");if(void 0!==kk.title&&"string"!==typeof kk.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==kk.description&&"string"!==typeof kk.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==kk.artist&&"string"!==typeof kk.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==kk.album&&"string"!==typeof kk.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==kk.albumArtist&&"string"!==typeof kk.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==kk.trackNumber&&(!Number.isInteger(kk.trackNumber)||kk.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==kk.tracksTotal&&(!Number.isInteger(kk.tracksTotal)||kk.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==kk.discNumber&&(!Number.isInteger(kk.discNumber)||kk.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==kk.discsTotal&&(!Number.isInteger(kk.discsTotal)||kk.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==kk.genre&&"string"!==typeof kk.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==kk.date&&(!(kk.date instanceof Date)||Number.isNaN(kk.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==kk.beatsPerMinute&&(!Number.isInteger(kk.beatsPerMinute)||kk.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==kk.lyrics&&"string"!==typeof kk.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==kk.images){if(!Array.isArray(kk.images))throw new TypeError("tags.images, when provided, must be an array.");for(const Rk of kk.images){if(!Rk||"object"!==typeof Rk)throw new TypeError("Each image in tags.images must be an object.");if(!(Rk.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof Rk.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(Rk.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==kk.comment&&"string"!==typeof kk.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==kk.raw){if(!kk.raw||"object"!==typeof kk.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const Rk of Object.values(kk.raw))if(null!==Rk&&"string"!==typeof Rk&&(!Array.isArray(Rk)||!Rk.every((kk=>"string"===typeof kk)))&&!(Rk instanceof Uint8Array)&&!(Rk instanceof lR)&&!(Rk instanceof SR)&&!dR(Rk))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(kk),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=kk}_addTrack(kk){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(kk.source._connectedTrack)throw new Error("Source is already used for a track.");const Rk=this.format.getSupportedTrackCounts(),jk=this.tracks.reduce(((Rk,jk)=>Rk+(jk.type===kk.type?1:0)),0),rk=Rk[kk.type].max;if(jk===rk)throw new Error(0===rk?`${this.format._name} does not support ${kk.type} tracks.`:`${this.format._name} does not support more than ${rk} ${kk.type} track`+(1===rk?"":"s")+".");const Yk=Rk.total.max;if(this.tracks.length===Yk)throw new Error(`${this.format._name} does not support more than ${Yk} tracks`+(1===Yk?"":"s")+" in total.");if(kk.isVideoTrack()){const Rk=this.format.getSupportedVideoCodecs();if(0===Rk.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(kk.source._codec));if(!Rk.includes(kk.source._codec))throw new Error(`Codec \'${kk.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${Rk.map((kk=>`\'${kk}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(kk.source._codec))}else if(kk.isAudioTrack()){const Rk=this.format.getSupportedAudioCodecs();if(0===Rk.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(kk.source._codec));if(!Rk.includes(kk.source._codec))throw new Error(`Codec \'${kk.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Rk.map((kk=>`\'${kk}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(kk.source._codec))}else if(kk.isSubtitleTrack()){const Rk=this.format.getSupportedSubtitleCodecs();if(0===Rk.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(kk.source._codec));if(!Rk.includes(kk.source._codec))throw new Error(`Codec \'${kk.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Rk.map((kk=>`\'${kk}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(kk.source._codec))}return this.tracks.push(kk),kk.source._connectedTrack=kk,kk}hasEnoughTracks(){const kk=this.format.getSupportedTrackCounts();for(const jk of lQ){if(this.tracks.reduce(((kk,Rk)=>kk+(Rk.type===jk?1:0)),0)<kk[jk].min)return!1}const Rk=kk.total.min;return!(this.tracks.length<Rk)}async start(){const kk=this.format.getSupportedTrackCounts();for(const jk of lQ){const Rk=this.tracks.reduce(((kk,Rk)=>kk+(Rk.type===jk?1:0)),0),rk=kk[jk].min;if(Rk<rk)throw new Error(rk===kk[jk].max?`${this.format._name} requires exactly ${rk} ${jk} track${1===rk?"":"s"}.`:`${this.format._name} requires at least ${rk} ${jk} track${1===rk?"":"s"}.`)}const Rk=kk.total.min;if(this.tracks.length<Rk)throw new Error(Rk===kk.total.max?`${this.format._name} requires exactly ${Rk} track`+(1===Rk?"":"s")+".":`${this.format._name} requires at least ${Rk} track`+(1===Rk?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(ZR._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const kk=this._mutex.acquire();try{await this._muxer.start();const kk=this.tracks.map((kk=>kk.source._start()));await Promise.all(kk)}finally{(await kk)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const kk=await this._mutex.acquire();try{const kk=this.tracks.map((kk=>kk.source._flushOrWaitForOngoingClose(!0)));await Promise.all(kk),await Promise.all([...this._unfinalizedTargets].map((kk=>kk._close()))),this._unfinalizedTargets.clear()}finally{kk()}})():void("finalized"===this.state&&ZR._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(ZR._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const kk=await this._mutex.acquire();try{const kk=this.tracks.map((kk=>kk.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(kk),await this._muxer.finalize(),this._rootWriterPromise){const kk=await this._rootWriterPromise;kk.finalized||(await kk.flush(),await kk.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(Rk){throw this.state="canceled",Rk}finally{await Promise.all([...this._unfinalizedTargets].map((kk=>kk._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),kk()}})()}}class FQ{constructor(kk,Rk,jk,rk,Yk){this.frameDurationS=jk,this.onFragment=Yk,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=Rk,this.lastTimestampUs=Rk;const Qk=kk=>{this.boxes.push(kk)};this.output=new zQ({format:new BQ({fastStart:"fragmented",minimumFragmentDuration:rk,onFtyp:Qk,onMoov:Qk,onMoof:Qk,onMdat:kk=>{Qk(kk),this.fragmentDone()}}),target:new VY}),this.source=new EQ(kk),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(kk,Rk){const jk=new Uint8Array(kk.byteLength);kk.copyTo(jk),this.addData(jk,kk.type,kk.timestamp,Rk)}addData(kk,Rk,jk,rk){const Yk=new YQ(kk,Rk,(jk-this.firstTimestampUs)/1e6,this.frameDurationS),Qk=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,jk),this.pending=this.pending.then((()=>(this.addingTimestampUs=jk,this.source.add(Yk,Qk?{decoderConfig:rk}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var kk;const Rk=HQ(this.boxes);this.boxes=[],this.onFragment({bytes:Rk,endUs:null!==(kk=this.addingTimestampUs)&&void 0!==kk?kk:this.lastTimestampUs+1e6*this.frameDurationS})}}function HQ(kk){const Rk=new Uint8Array(kk.reduce(((kk,Rk)=>kk+Rk.byteLength),0));let jk=0;for(const rk of kk)Rk.set(rk,jk),jk+=rk.byteLength;return Rk}class ZQ{constructor(kk,Rk,jk,rk){this.plan=kk,this.emit=jk,this.onSlotsLow=rk,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=Rk}get partCount(){return this.nextIndex}addFragment(kk){let{bytes:Rk,endUs:jk}=kk;this.pendingBytes>0&&this.pendingBytes+Rk.byteLength>this.plan.maxBytes&&this.emitPending();let rk=0;for(;Rk.byteLength-rk>this.plan.maxBytes-this.pendingBytes;){const kk=this.plan.maxBytes-this.pendingBytes;this.hold(Rk.subarray(rk,rk+kk)),rk+=kk,this.emitPending()}this.hold(Rk.subarray(rk)),this.completeUntilUs=jk,jk-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(kk){this.pending.push(kk),this.pendingBytes+=kk.byteLength}emitPending(){var kk;const Rk=HQ(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(kk=this.completeUntilUs)&&void 0!==kk?kk:this.partStartUs,this.emit({index:this.nextIndex++,bytes:Rk,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class oQ{constructor(kk,Rk,jk,rk){let Yk=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,wk=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=kk,this.partPlan=Rk,this.post=jk,this.onSegmentEncoded=rk,this.journal=Yk,this.onMuxFailed=wk,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new Qk,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(kk){this.clock.noteArrival(kk)}recordingMs(kk){return this.clock.recordingMs(kk)}requestCut(){this.cutRequested=!0}needsKeyFrame(kk){const Rk=null===this.segment?0:(kk-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||Rk>=this.segmentDurationMs))&&(this.pendingCutUs=kk);const jk=this.keyFrameMissed||this.pendingCutUs===kk;return this.cutRequested=!1,this.keyFrameMissed=!1,jk}onChunk(kk,Rk,jk){if(null!==Rk&&void 0!==Rk&&Rk.decoderConfig&&(this.decoderConfig=Rk.decoderConfig),null!==this.pendingCutUs&&kk.timestamp>=this.pendingCutUs){if("key"!==kk.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(kk.timestamp,jk),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const rk=this.segment;if(null===rk.journalHeader)return rk.mp4.add(kk,this.decoderConfig),kk.byteLength;const Yk=new Uint8Array(kk.byteLength);return kk.copyTo(Yk),rk.mp4.addData(Yk,kk.type,kk.timestamp,this.decoderConfig),rk.chunkTimestampsUs.push(kk.timestamp),rk.unjournaled.push({recordingId:rk.journalHeader.recordingId,segmentId:rk.journalId,index:rk.chunkCount++,timestampUs:kk.timestamp,key:"key"===kk.type,data:Yk}),performance.now()-rk.lastJournalMs>=250&&this.journalChunks(rk),kk.byteLength}openSegment(kk,Rk){const jk=this.nextJournalId++,rk=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:jk,containerCodec:Rk.containerCodec,codec:Rk.codec,width:Rk.width,height:Rk.height,fps:Rk.fps,decoderConfig:this.decoderConfig,firstTimestampUs:kk,epochOffsetMs:this.clock.epochOffsetMs}:null,Yk=[],Qk=new ZQ(this.partPlan,kk,(Qk=>{this.postPart(jk,Rk,kk,Qk,null===rk?null:Yk)}),(()=>{var kk;(null===(kk=this.segment)||void 0===kk?void 0:kk.journalId)===jk&&this.requestCut()})),wk=this.partPlan.keyframeIntervalMs/1e3*.9,Tk=new FQ(Rk.containerCodec,kk,1/Rk.fps,wk,(kk=>{Qk.addFragment(kk)}));return this.post({type:"videoSegmentOpened",journalId:jk}),{mp4:Tk,parts:Qk,format:Rk,journalId:jk,journalHeader:rk,unjournaled:[],chunkTimestampsUs:Yk,chunkCount:0,lastJournalMs:performance.now()}}postPart(kk,Rk,jk,rk,Yk){const{width:Qk,height:wk,codec:Tk,fps:ck}=Rk,{startMs:yk}=function(kk,Rk,jk,rk){const Yk=kk/1e3+jk;return{startMs:Yk,endMs:Yk+Rk/1e3+1e3/rk}}(jk,0,this.clock.epochOffsetMs,ck),{completeUntilUs:Uk}=rk,Ak=null===Uk?yk:this.recordingMs(Uk),Ck=rk.bytes.buffer,Ek=null===Yk||null===Uk?null:function(kk,Rk){let jk=0,rk=kk.length;for(;jk<rk;){const Yk=jk+rk>>1;kk[Yk]<Rk?jk=Yk+1:rk=Yk}return jk}(Yk,Uk);this.post({type:"videoPart",journalId:kk,index:rk.index,bytes:Ck,meta:{startMs:yk,endMs:Ak,width:Qk,height:wk,codec:Tk},completeUntilUs:Uk,completeUntilIndex:Ek},[Ck])}journalChunks(kk){const Rk=kk.journalHeader;null!==this.journal&&null!==Rk&&0!==kk.unjournaled.length&&(Rk.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...Rk},kk.unjournaled),kk.unjournaled=[],kk.lastJournalMs=performance.now())}closeSegment(kk){const Rk=this.segment;this.segment=null,this.pendingCutUs=null,null!==Rk&&(kk&&this.onSegmentEncoded(),this.journalChunks(Rk),this.finishing=this.finishing.then((async()=>{let kk=null;try{await Rk.mp4.finish()}catch(jk){kk=jk}Rk.parts.finish(),this.post({type:"videoSegmentClosed",journalId:Rk.journalId,parts:Rk.parts.partCount}),null!==kk&&(console.error("Failed to finish a session replay video segment.",kk),this.onMuxFailed(kk instanceof Error?kk.message:String(kk)))})).catch((kk=>{console.error("Failed to close a session replay video segment.",kk)})))}whenFinished(){return this.finishing}}function tQ(kk,Rk){return null!==kk&&Rk>=kk}class XQ{constructor(kk,Rk,jk,rk,Yk){let Qk=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=kk,this.cssSize=jk,this.post=rk,this.encoderPreference=Yk,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new Nk,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new ak(function(kk){const Rk=nk.map((Rk=>Kk(kk,Rk)));let jk=Rk.length-1;for(;jk>0&&Rk[jk].maxFps===Rk[jk-1].maxFps&&Rk[jk].maxMacroblocks===Rk[jk-1].maxMacroblocks;)jk--;return jk}(kk)),this.limiter=new Zk(kk.maxFps),this.captureFps=kk.maxFps,this.segmenter=new oQ(kk.segmentDurationMs,Rk,rk,(()=>{this.encoderFailures=0}),Qk,(kk=>{this.stopVideo(`Muxer failed: ${kk}`)})),this.still=new Ek(rk),this.stats=this.emptyStats()}handleFrame(kk,Rk,jk){const rk=performance.now();try{this.stats.deliveredFrames++;const Yk=kk.timestamp/1e3;if(this.segmenter.noteFrameArrival(Yk),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(Yk))return void this.stats.droppedForFpsCap++;if(this.still.offer(kk,this.segmenter.recordingMs(kk.timestamp)),null===jk)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(Rk),this.noteCaptureFps(jk,rk),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(tQ(this.rebuildDueMs,rk)||tQ(this.fpsRebuildDueMs,rk)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=tQ(this.rebuildDueMs,rk)?null:this.rebuildDueMs,this.fpsRebuildDueMs=tQ(this.fpsRebuildDueMs,rk)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,kk)}finally{kk.close();const Rk=performance.now()-rk;this.stats.workerBusyMs+=Rk,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,Rk),this.maybePostStats(rk)}}resize(kk){0!==kk.width&&0!==kk.height&&(this.cssSize=kk,this.scheduleRebuildIfSizeChanged())}updateHealth(kk,Rk){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const jk=this.quality.getLevelIndex(),rk=this.levelLimits().maxMacroblocks,Yk=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:kk,pingMs:Rk});if(this.backpressureDropsSinceHealth=0,Yk){const{maxFps:kk,maxMacroblocks:Rk}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:kk,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(kk),this.quality.getLevelIndex()<jk?this.rebuildDueMs=performance.now()+2e3:(null===this.active||Rk!==rk||kk<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(kk){return this.hidden=kk,kk?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(kk){this.suspended=!0;const Rk=this.operations.then(kk).catch((kk=>{console.error("Session replay encoder operation failed.",kk)})).finally((()=>{this.operations===Rk&&(this.suspended=!1)}));return this.operations=Rk,Rk}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var kk;null===(kk=this.active)||void 0===kk||kk.encoder.close(),this.active=null}async drainAndCloseSegment(){const kk=this.active;null===kk||await async function(kk,Rk){let jk;const rk=new Promise((kk=>{jk=setTimeout((()=>{kk(!1)}),Rk)}));try{return await Promise.race([kk.then((()=>!0)),rk])}finally{clearTimeout(jk)}}(kk.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(kk,"flush timed out")}encode(kk,Rk){const jk=this.segmenter.needsKeyFrame(Rk.timestamp)||Rk.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;jk&&(this.lastKeyframeUs=Rk.timestamp);const rk=this.scaleToEncoder(kk,Rk);try{kk.encoder.encode(rk,{keyFrame:jk})}catch(Yk){return void(Yk instanceof DOMException&&("InvalidStateError"===Yk.name||"EncodingError"===Yk.name)?this.failEncoder(kk,Yk.message):++this.refusedFrames>=30?this.failEncoder(kk,`refused 30 frames in a row: ${String(Yk)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",Yk))}finally{rk!==Rk&&rk.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(kk,Rk){let jk=Rk;if(!this.scalerFailed)try{jk=this.scaler.scale(Rk,kk.size)}catch(rk){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",rk)}return jk.displayWidth===kk.size.width&&jk.displayHeight===kk.size.height||(kk.sentMismatchedFrame=!0),jk}onEncoderOutput(kk,Rk,jk){const rk=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(kk,Rk,{containerCodec:jk.candidate.containerCodec,codec:jk.candidate.config.codec,width:jk.size.width,height:jk.size.height,fps:jk.fps}),this.stats.workerBusyMs+=performance.now()-rk}noteBackingSize(kk){null!==this.backingSize&&pk(this.backingSize,kk)||(this.backingSize=kk,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(kk,Rk){this.captureFps=kk,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=Rk+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(kk){return!pk(kk.size,this.targetSize())||kk.maxMacroblocks!==this.levelLimits().maxMacroblocks||kk.fps!==this.encodeFps()}targetSize(){var kk;return function(kk,Rk,jk){const rk=Rk.width*Rk.height<kk.width*kk.height?Rk:kk;let Yk=zk(Math.max(rk.width,64)),Qk=zk(Math.max(rk.height,64));if(Fk({width:Yk,height:Qk})>jk){const kk=Yk,Rk=Qk;for(Yk=zk(Yk*Math.sqrt(16*jk*16/(Yk*Qk))),Qk=zk(Yk*Rk/kk);Fk({width:Yk,height:Qk})>jk;)Yk-=2,Qk=zk(Yk*Rk/kk)}return{width:Yk,height:Qk}}(this.cssSize,null!==(kk=this.backingSize)&&void 0!==kk?kk:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||pk(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const kk=performance.now(),Rk=this.encodeFps(),jk=this.targetSize(),{maxMacroblocks:rk}=this.levelLimits(),Yk=rk/this.config.maxMacroblocks,Qk=function(kk){const Rk={width:kk.width,height:kk.height,bitrate:kk.bitrate,framerate:kk.maxFps},jk=[],rk=[kk.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],Yk=kk.preferQualityLatency?Jk:xk;for(const Qk of rk)for(const kk of tk)for(const rk of Xk)for(const wk of Yk)jk.push({config:{...Rk,codec:kk,hardwareAcceleration:Qk,bitrateMode:rk,latencyMode:wk,avc:{format:"avc"}},containerCodec:"avc"});return jk.push({config:{...Rk,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),jk}({...jk,bitrate:Math.round(Hk(this.config,jk,Yk)*Rk/this.config.maxFps),maxFps:Rk,...this.encoderPreference});let wk=null,Tk=0;for(let Ak=this.firstViableCandidate;Ak<Qk.length&&null===wk;Ak++){const kk=await VideoEncoder.isConfigSupported(Qk[Ak].config).catch((kk=>(console.warn("VideoEncoder.isConfigSupported threw.",Qk[Ak].config,kk),null)));null!==kk&&void 0!==kk&&kk.supported&&(wk=Qk[Ak],Tk=Ak,this.firstViableCandidate=Ak)}if(null===wk)return void this.markUnavailable(`No supported encoder config at ${jk.width}x${jk.height}`);const ck=new VideoEncoder({output:(kk,Rk)=>{this.onEncoderOutput(kk,Rk,yk)},error:kk=>{this.failEncoder(yk,kk.message)}}),yk={encoder:ck,candidates:Qk,candidateIndex:Tk,candidate:wk,size:jk,fps:Rk,maxMacroblocks:rk,sentMismatchedFrame:!1};this.active=yk,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=tQ(this.rebuildDueMs,kk)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{ck.configure(wk.config)}catch(Uk){return void this.failEncoder(yk,Uk instanceof Error?Uk.message:String(Uk))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return Kk(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(kk,Rk){console.error("Session replay encoder failed.",kk.candidate.config,Rk),this.active===kk&&(this.active=null,"closed"!==kk.encoder.state&&kk.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(kk,Rk,jk){var rk;let Yk=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const Qk=null===(rk=kk[Rk])||void 0===rk?void 0:rk.config.hardwareAcceleration;if(!("prefer-hardware"===Qk&&jk||"no-preference"!==Qk&&Yk))return Rk+1;for(let wk=Rk+1;wk<kk.length;wk++)if(kk[wk].config.hardwareAcceleration!==Qk)return wk;return kk.length}(kk.candidates,kk.candidateIndex,kk.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${Rk}`))}stopVideo(kk){if(this.unavailable)return;const Rk=this.active;this.active=null,null!==Rk&&"closed"!==Rk.encoder.state&&Rk.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(kk)}markUnavailable(kk){console.warn(`Session replay video stopped: ${kk}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:kk})}))}maybePostStats(kk){var Rk,jk,rk,Yk;const Qk=kk-this.statsWindowStartMs;if(Qk<5e3)return;const wk=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:Qk,qualityLevel:this.quality.getLevelIndex(),codec:null!==(Rk=null===wk||void 0===wk?void 0:wk.candidate.config.codec)&&void 0!==Rk?Rk:null,hardwareAcceleration:null!==(jk=null===wk||void 0===wk?void 0:wk.candidate.config.hardwareAcceleration)&&void 0!==jk?jk:null,encodeWidth:null!==(rk=null===wk||void 0===wk?void 0:wk.size.width)&&void 0!==rk?rk:0,encodeHeight:null!==(Yk=null===wk||void 0===wk?void 0:wk.size.height)&&void 0!==Yk?Yk:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=kk}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let xQ=null,JQ=null,NQ=0;function vQ(kk){let Rk=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(kk,{transfer:Rk})}self.onmessage=kk=>{const Rk=kk.data;if("stillsInit"!==Rk.type)if(null===JQ)switch(Rk.type){case"init":xQ=new XQ(Rk.videoConfig,Rk.partPlan,Rk.cssSize,vQ,Rk.encoderPreference,Rk.journalRecordingId&&Sk.supported?{recordingId:Rk.journalRecordingId,journal:new Sk}:null);break;case"frame":if(null===xQ){console.warn("Session replay video worker got a frame before its pipeline started"),Rk.image.close();break}!function(kk,Rk,jk,rk,Yk){if(Rk instanceof VideoFrame)return void kk.handleFrame(Rk,rk,Yk);let Qk;try{Qk=new VideoFrame(Rk,{timestamp:jk})}catch(wk){return 0===NQ++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",wk),void(30===NQ&&kk.stopVideo(`Bitmap frames keep failing: ${wk instanceof Error?wk.message:String(wk)}`))}finally{Rk.close()}NQ=0,kk.handleFrame(Qk,rk,Yk)}(xQ,Rk.image,Rk.timestampUs,Rk.PA,Rk.captureFps);break;case"resize":xQ.resize(Rk.cssSize);break;case"health":xQ.updateHealth(Rk.gameFps,Rk.pingMs);break;case"hidden":xQ.setHidden(Rk.hidden);break;case"flush":xQ.flushSegment();break;case"cut":xQ.cutAtNextFrame();break;case"gameJoined":xQ.gameJoined()}else!function(kk,Rk){switch(Rk.type){case"frame":Rk.image instanceof ImageBitmap?kk.handleFrame(Rk.image,Rk.timestampUs,Rk.captureFps):Rk.image.close();break;case"hidden":kk.setHidden(Rk.hidden);break;case"flush":case"cut":case"gameJoined":kk.flush()}}(JQ,Rk);else JQ=new Lk(Rk.plan,vQ)}})();', "Worker", void 0, jk.p + "sessionReplayVideo.worker.27fabe57.worker.js")
    }

    function AR(kk) {
      return Math.max(2, 2 * Math.floor(kk / 2))
    }

    function CR(kk) {
      return Math.ceil(kk.width / 16) * Math.ceil(kk.height / 16)
    }
    class ER {
      constructor(kk) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / kk
      }
      setMaxFps(kk) {
        const Rk = 1e3 / kk;
        this.nextDueMs += Rk - this.intervalMs, this.intervalMs = Rk
      }
      shouldKeep(kk) {
        return !(kk < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = kk - this.nextDueMs > this.intervalMs ? kk + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class GR {
      constructor(kk, Rk, jk) {
        this.budgetMsPerSecond = kk, this.minFps = Rk, this.smoothedCostMs = jk
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(kk) {
        const Rk = this.paused ? .5 : .05;
        this.smoothedCostMs += (kk - this.smoothedCostMs) * Rk
      }
      maxFps(kk) {
        return this.paused ? .1 : Math.min(kk, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class LR {
      static isSupported() {
        const kk = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== kk && "requestFrame" in kk.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(kk, Rk, jk) {
        this.onFrame = Rk, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = kk.captureStream(0);
        const rk = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in rk ? rk : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(jk), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const kk of this.stream.getTracks()) kk.stop();
        this.video.srcObject = null
      }
    }
    class DR {
      constructor(kk, Rk, jk, rk, Yk) {
        this.worker = kk, this.grab = rk, this.events = Yk, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = jk.msPerSecond, this.frameCostFloorMs = jk.frameCostFloorMs, this.budget = new GR(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = Rk, this.captureFps = this.budgetedFps(), this.frameLimiter = new ER(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(kk) {
        if (this.stop(), this.render = kk, "stream" === this.grab.path) {
          const Rk = new LR(kk.canvas, (kk => {
            this.onStreamFrame(kk)
          }), (kk => {
            this.stream === Rk && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${kk instanceof Error?kk.message:String(kk)}`))
          }));
          this.stream = Rk
        }
      }
      stop() {
        var kk;
        this.render = null, this.pendingGrab = null, null === (kk = this.stream) || void 0 === kk || kk.close(), this.stream = null
      }
      setMaxFps(kk) {
        this.wantedFps = kk, this.applyFps()
      }
      onAfterRender() {
        const kk = performance.timeOrigin + performance.now(),
          Rk = this.render;
        if (null === Rk) return;
        const jk = performance.now();
        if (null !== this.pendingGrab) {
          if (jk - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(kk)) return;
        const rk = {
          startMs: jk,
          timestampUs: Math.round(1e3 * kk),
          PA: {
            width: Rk.canvas.width,
            height: Rk.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, rk) : "bitmap" === this.grab.path ? this.grabBitmap(Rk.canvas, rk) : this.grabVideoFrame(Rk.canvas, rk)
      }
      requestStreamFrame(kk, Rk) {
        this.pendingGrab = Rk;
        try {
          kk.request()
        } catch (jk) {
          return this.pendingGrab = null, void this.grabFailed(jk)
        }
        Rk.syncMs = performance.now() - Rk.startMs
      }
      grabVideoFrame(kk, Rk) {
        let jk;
        try {
          jk = new VideoFrame(kk, {
            timestamp: Rk.timestampUs
          })
        } catch (rk) {
          return void this.grabFailed(rk)
        }
        this.deliver(jk, Rk), this.recordCost(Math.max(2 * (performance.now() - Rk.startMs), this.frameCostFloorMs))
      }
      grabBitmap(kk, Rk) {
        const jk = this.grab.cssSize(),
          rk = function(kk, Rk, jk) {
            const rk = Rk.width * Rk.height < kk.width * kk.height ? Rk : kk;
            let Yk = AR(Math.max(rk.width, 64)),
              Qk = AR(Math.max(rk.height, 64));
            if (CR({
                width: Yk,
                height: Qk
              }) > jk) {
              const kk = Yk,
                Rk = Qk;
              for (Yk = AR(Yk * Math.sqrt(16 * jk * 16 / (Yk * Qk))), Qk = AR(Yk * Rk / kk); CR({
                  width: Yk,
                  height: Qk
                }) > jk;) Yk -= 2, Qk = AR(Yk * Rk / kk)
            }
            return {
              width: Yk,
              height: Qk
            }
          }(0 === jk.width ? Rk.PA : jk, Rk.PA, this.grab.maxMacroblocks);
        this.pendingGrab = Rk, createImageBitmap(kk, {
          resizeWidth: rk.width,
          resizeHeight: rk.height,
          resizeQuality: "low"
        }).then((kk => {
          this.pendingGrab === Rk ? (this.pendingGrab = null, this.deliverMeasured(kk, Rk)) : kk.close()
        }), (kk => {
          this.pendingGrab === Rk && (this.pendingGrab = null, this.grabFailed(kk))
        })), Rk.syncMs = performance.now() - Rk.startMs
      }
      onStreamFrame(kk) {
        const Rk = this.pendingGrab;
        if (null === Rk) return;
        this.pendingGrab = null;
        const jk = performance.now();
        let rk;
        try {
          rk = new VideoFrame(kk, {
            timestamp: Rk.timestampUs
          })
        } catch (Yk) {
          return void this.grabFailed(Yk)
        }
        Rk.syncMs += performance.now() - jk, this.deliverMeasured(rk, Rk)
      }
      deliverMeasured(kk, Rk) {
        const jk = performance.now();
        this.deliver(kk, Rk), this.recordCost(Math.max(Rk.syncMs + performance.now() - jk, this.frameCostFloorMs))
      }
      deliver(kk, Rk) {
        const jk = {
          type: "frame",
          image: kk,
          timestampUs: Rk.timestampUs,
          PA: Rk.PA,
          captureFps: Rk.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(jk, [kk])
        } catch (rk) {
          return kk.close(), void this.grabFailed(rk)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(kk) {
        this.budget.record(kk), this.applyFps()
      }
      grabFailed(kk) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", kk);
        !(kk instanceof DOMException && "InvalidStateError" === kk.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${kk instanceof Error?kk.message:String(kk)}`))
      }
      applyFps() {
        const kk = this.budgetedFps();
        if (kk === this.captureFps) return;
        this.captureFps = kk, this.frameLimiter.setMaxFps(kk);
        const Rk = this.budgetMsPerSecond > 0 && this.budget.paused;
        Rk !== this.paused && (this.paused = Rk, this.events.pausedChanged(Rk, this.budget.averageCostMs), Rk && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var bR = jk(1663);
    class BR {
      constructor(kk) {
        this.events = kk, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var kk;
        const Rk = (0, bR.jb)().gameRender();
        if (null === Rk || Rk.canvas === this.canvas) return Rk;
        const jk = null !== this.canvas;
        return this.canvas = Rk.canvas, this.observe(Rk.canvas, null !== (kk = Rk.contextEvents) && void 0 !== kk ? kk : Rk.canvas), jk ? this.events.onCanvasSwapped(Rk) : this.events.onFirstCanvas(Rk), Rk
      }
      stop() {
        var kk, Rk;
        null === (kk = this.resizeObserver) || void 0 === kk || kk.disconnect(), null === (Rk = this.listeners) || void 0 === Rk || Rk.abort()
      }
      observe(kk, Rk) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: jk
        } = this.listeners;
        Rk.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: jk
        }), Rk.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: jk
        });
        const rk = kk.getBoundingClientRect();
        this.size = {
          width: Math.round(rk.width),
          height: Math.round(rk.height)
        }, this.resizeObserver = new ResizeObserver((kk => {
          const Rk = kk[kk.length - 1].contentRect,
            jk = {
              width: Math.round(Rk.width),
              height: Math.round(Rk.height)
            };
          0 !== jk.width && 0 !== jk.height && (this.size = jk, this.events.onResized(jk))
        })), this.resizeObserver.observe(kk)
      }
    }
    const IR = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      dR = 12e4;
    class lR extends Error {
      constructor(kk, Rk) {
        super(Rk), this.reason = kk
      }
    }
    class SR {
      constructor(kk, Rk, jk, rk, Yk) {
        this.access = kk, this.uploadToken = Rk, this.transport = jk, this.callbacks = rk, this.options = Yk, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(kk) {
        return this.segments.has(kk)
      }
      open(kk, Rk) {
        this.segments.set(kk, {
          journalId: kk,
          sequence: Rk,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(kk, Rk) {
        const jk = this.segments.get(kk);
        if (void 0 !== jk) {
          jk.parts.push(Rk), jk.bytes += Rk.bytes.byteLength, !jk.cut && null === jk.totalParts && jk.bytes > this.options.maxHeldBytes / 2 && (jk.cut = !0, this.callbacks.cut());
          for (const kk of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(kk, "byteCap"), this.downUntilMs = this.options.nowMs() + dR
          }
          this.pump()
        }
      }
      close(kk, Rk) {
        const jk = this.segments.get(kk);
        void 0 !== jk && (jk.totalParts = Rk, this.pump())
      }
      forget(kk) {
        this.segments.delete(kk)
      }
      releaseAll() {
        for (const kk of this.segments.values()) kk.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: kk.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let kk = 0;
        for (const Rk of this.segments.values()) kk += Rk.bytes;
        return kk
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let Rk = this.nextWork(); null !== Rk; Rk = this.nextWork()) try {
            await this.advance(Rk)
          } catch (kk) {
            const jk = kk instanceof lR ? kk.reason : "unreachable",
              rk = "unreachable" === jk || "refused" === jk;
            console.warn(`Session replay part joiner failed on video segment ${Rk.sequence}; uploading ${rk?"every held segment":"it"} straight to storage.`, kk), "unreachable" === jk && (this.downUntilMs = this.options.nowMs() + dR);
            for (const Yk of rk ? [...this.segments.values()] : [Rk]) this.handBack(Yk, jk)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const kk of this.segments.values())
          if (kk.sentParts < kk.parts.length || kk.totalParts === kk.parts.length) return kk;
        return null
      }
      async advance(kk) {
        if (kk.sentParts < kk.parts.length) return this.expectHeld(await this.sendPart(kk, kk.parts[kk.sentParts])), void kk.sentParts++;
        for (let Rk = 0; this.owns(kk.journalId); Rk++) {
          const jk = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: kk.sequence,
            parts: kk.parts.length
          })));
          if (!this.owns(kk.journalId)) return;
          if ("stored" === jk.outcome && jk.stored.parts === kk.parts.length) return this.segments.delete(kk.journalId), void this.callbacks.stored(kk.journalId, kk.sequence, jk.stored);
          if ("missing" !== jk.outcome || Rk >= 2) throw this.failure(jk);
          for (const Rk of jk.parts) {
            if (!this.owns(kk.journalId)) return;
            const jk = kk.parts[Rk];
            if (void 0 === jk) throw new lR("missing", `the joiner asked for part ${Rk} of ${kk.parts.length}`);
            this.expectHeld(await this.sendPart(kk, jk))
          }
        }
      }
      sendPart(kk, Rk) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: kk.sequence,
          index: Rk.index,
          meta: {
            ...Rk.meta,
            startMs: Math.round(Rk.meta.startMs),
            endMs: Math.round(Rk.meta.endMs)
          },
          completeUntilUs: Rk.completeUntilUs
        }, Rk.bytes)))
      }
      expectHeld(kk) {
        if ("buffered" !== kk.outcome) throw this.failure(kk)
      }
      failure(kk) {
        if ("refused" === kk.outcome) return this.refused = !0, new lR("refused", `refused: ${kk.reason}`);
        const Rk = "stored" === kk.outcome ? "shortStored" : "missing" === kk.outcome ? "missing" : "closed";
        return new lR(Rk, `answered ${kk.outcome}`)
      }
      async request(kk) {
        for (let jk = 1;; jk++) {
          try {
            return await kk()
          } catch (Rk) {
            if (jk >= 3) throw Rk
          }
          await this.options.wait(1e3 * 2 ** (jk - 1))
        }
      }
      handBack(kk, Rk) {
        this.segments.delete(kk.journalId) && (this.stats.handBacks[Rk]++, this.callbacks.handBack(kk.journalId, kk.sequence, kk.parts, kk.totalParts))
      }
    }
    const qR = Zk.e;
    class nR {
      constructor(kk, Rk, jk, rk) {
        let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = kk, this.uploadToken = Rk, this.nextTelemetrySequence = jk, this.queuedDomAfter = rk, this.nowMs = Yk, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(kk, Rk, jk, rk, Yk) {
        const Qk = this.segment(kk, Rk, jk, rk);
        if (void 0 === Yk) return void this.request(Qk, 0);
        const wk = Yk.then((() => {
          this.stopped || this.segments.get(aR(kk, Rk)) !== Qk || Qk.requested || this.request(Qk, 0), this.videoDue === wk && (this.videoDue = null)
        }));
        this.videoDue = wk
      }
      async takeDom(kk) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, kk);
        const Rk = this.dom;
        if ((null === Rk || void 0 === Rk ? void 0 : Rk.sequence) !== kk) return;
        this.dom = null;
        const jk = await Rk.upload;
        return void 0 !== jk && KR(jk, this.nowMs()) ? jk.upload : void 0
      }
      async get(kk, Rk, jk, rk, Yk) {
        const Qk = this.segment(kk, Rk, jk, Yk),
          wk = Qk.requests.find((kk => rk >= kk.first && rk < kk.end));
        if (void 0 === this.valid(Qk, rk) && void 0 !== wk) {
          const kk = await wk.answer.catch((() => null));
          if (null !== kk && "rejected" in kk) return kk
        }
        let Tk = this.valid(Qk, rk);
        if (void 0 === Tk) {
          const kk = await this.request(Qk, rk).answer;
          if ("rejected" in kk) return kk;
          Tk = kk[0]
        }
        return Tk
      }
      takeTelemetry(kk) {
        const Rk = this.telemetry;
        if ((null === Rk || void 0 === Rk ? void 0 : Rk.sequence) === kk) return this.telemetry = null, KR(Rk.held, this.nowMs()) ? Rk.held.target : void 0
      }
      peek(kk, Rk, jk) {
        const rk = this.segments.get(aR(kk, Rk));
        return void 0 === rk ? void 0 : this.valid(rk, jk)
      }
      expire(kk, Rk, jk) {
        const rk = this.segments.get(aR(kk, Rk)),
          Yk = null === rk || void 0 === rk ? void 0 : rk.held.get(jk);
        if (void 0 !== rk && void 0 !== Yk)
          for (const [Qk, wk] of rk.held) wk.expiresAtMs <= Yk.expiresAtMs && rk.held.delete(Qk)
      }
      stop() {
        this.stopped = !0
      }
      forget(kk, Rk) {
        this.segments.delete(aR(kk, Rk))
      }
      segment(kk, Rk, jk, rk) {
        const Yk = aR(kk, Rk);
        let Qk = this.segments.get(Yk);
        return void 0 === Qk && (Qk = {
          kind: kk,
          sequence: Rk,
          contentType: jk,
          slots: rk,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(Yk, Qk)), Qk
      }
      valid(kk, Rk) {
        const jk = kk.held.get(Rk);
        return void 0 !== jk && KR(jk, this.nowMs()) ? jk.target : void 0
      }
      telemetryToAskFor() {
        const kk = this.nextTelemetrySequence(),
          Rk = this.telemetry;
        return this.telemetryAsked === kk || null !== Rk && Rk.sequence === kk && KR(Rk.held, this.nowMs()) ? null : kk
      }
      domToAskFor() {
        var kk;
        const Rk = this.queuedDomAfter(this.domTaken);
        return null === Rk || Rk.sequence === (null === (kk = this.dom) || void 0 === kk ? void 0 : kk.sequence) ? null : Rk
      }
      request(kk, Rk) {
        const jk = Rk < kk.slots.count ? kk.slots.count : Rk + 1,
          rk = this.nowMs();
        kk.requested = !0;
        const Yk = "video" === kk.kind ? this.telemetryToAskFor() : null;
        null !== Yk && (this.telemetryAsked = Yk);
        const Qk = "video" === kk.kind ? this.domToAskFor() : null,
          wk = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: kk.kind,
            sequence: kk.sequence,
            contentType: kk.contentType,
            parts: {
              first: Rk,
              count: jk - Rk,
              maxBytes: kk.slots.maxBytes
            },
            ...null === Yk ? {} : {
              nextTelemetry: {
                sequence: Yk,
                maxBytes: qR
              }
            },
            ...null === Qk ? {} : {
              dom: Qk
            }
          });
        if (null !== Qk) {
          const kk = wk.then((kk => {
            if ("rejected" in kk || void 0 === kk.domUpload) return;
            const {
              expiresInSecs: Rk,
              ...jk
            } = kk.domUpload;
            return {
              upload: jk,
              expiresAtMs: rk + 1e3 * Rk
            }
          }), (() => {
            var kk;
            (null === (kk = this.dom) || void 0 === kk ? void 0 : kk.sequence) === Qk.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: Qk.sequence,
            upload: kk
          }
        }
        const Tk = wk.then((jk => {
            var Qk, wk;
            if ("rejected" in jk) return jk;
            const Tk = rk + 1e3 * jk.expiresInSecs;
            jk.targets.forEach(((jk, rk) => {
              kk.held.set(Rk + rk, {
                target: jk,
                expiresAtMs: Tk
              })
            }));
            return null !== Yk && Yk >= this.nextTelemetrySequence() && (null !== (Qk = null === (wk = this.telemetry) || void 0 === wk ? void 0 : wk.sequence) && void 0 !== Qk ? Qk : -1) <= Yk && void 0 !== jk.telemetryTarget && (this.telemetry = {
              sequence: Yk,
              held: {
                target: jk.telemetryTarget,
                expiresAtMs: Tk
              }
            }), jk.targets
          })),
          ck = {
            first: Rk,
            end: jk,
            answer: Tk
          };
        kk.requests.push(ck);
        const yk = () => {
          kk.requests.splice(kk.requests.indexOf(ck), 1), null !== Yk && this.telemetryAsked === Yk && (this.telemetryAsked = null)
        };
        return Tk.then(yk, yk), ck
      }
    }

    function KR(kk, Rk) {
      return kk.expiresAtMs - 6e4 > Rk
    }

    function aR(kk, Rk) {
      return `${kk}:${Rk}`
    }
    const pR = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function zR(kk) {
      return new Promise((Rk => {
        const jk = () => {
            clearTimeout(rk), window.removeEventListener("online", jk), Rk()
          },
          rk = setTimeout(jk, kk);
        window.addEventListener("online", jk)
      }))
    }
    const FR = ["video", "dom"],
      HR = "video",
      ZR = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      oR = "an earlier part of its segment was dropped",
      tR = new Set([403, 408, 409, 429]),
      XR = new Set(["RequestTimeout", "IncompleteBody"]);
    class xR {
      constructor(kk, Rk, jk, rk) {
        this.transport = kk, this.uploadToken = Rk, this.options = jk, this.callbacks = rk, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new nR(kk, Rk, (() => {
          var kk;
          return null !== (kk = this.nextSequence.get("telemetry")) && void 0 !== kk ? kk : 0
        }), (kk => {
          const Rk = this.queue.find((Rk => "dom" === Rk.kind && Rk.sequence > kk));
          return void 0 === Rk ? null : {
            sequence: Rk.sequence,
            byteLength: Rk.bytes.byteLength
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
        return this.queue.map((kk => {
          let {
            kind: Rk,
            sequence: jk,
            meta: rk
          } = kk;
          return {
            kind: Rk,
            sequence: jk,
            meta: rk
          }
        }))
      }
      openSegment(kk, Rk, jk, rk) {
        const Yk = this.takeSequence(kk);
        return this.prefetchTargets(kk, Yk, Rk, jk, rk), Yk
      }
      prefetchTargets(kk, Rk, jk, rk, Yk) {
        this.stopped || this.targets.prefetch(kk, Rk, jk, rk, Yk)
      }
      peekTarget(kk, Rk, jk) {
        return this.targets.peek(kk, Rk, jk)
      }
      closeSegment(kk, Rk) {
        this.targets.forget(kk, Rk), kk === HR && this.brokenSegments.delete(Rk)
      }
      enqueue(kk) {
        var Rk, jk, rk;
        const Yk = null !== (Rk = null !== (jk = null === (rk = kk.part) || void 0 === rk ? void 0 : rk.sequence) && void 0 !== jk ? jk : kk.sequence) && void 0 !== Rk ? Rk : null;
        if (this.stopped) return this.callbacks.onDropped(kk, "uploader stopped", Yk), null;
        if (null !== Yk && kk.kind === HR && this.brokenSegments.has(Yk)) return this.callbacks.onDropped(kk, oR, Yk), null;
        "still" === kk.kind && this.removeQueued(kk.kind);
        const Qk = {
            ...kk,
            sequence: null !== Yk && void 0 !== Yk ? Yk : this.takeSequence(kk.kind)
          },
          wk = this.queue.findIndex(((Rk, jk) => (jk > 0 || !this.uploadInFlight) && ZR[Rk.kind] > ZR[kk.kind]));
        return this.queue.splice(-1 === wk ? this.queue.length : wk, 0, Qk), this.queuedBytes += kk.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(Qk) ? Qk.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const kk of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= kk.bytes.byteLength, this.callbacks.onDropped(kk, "uploader stopped", kk.sequence)
      }
      takeSequence(kk) {
        var Rk;
        const jk = null !== (Rk = this.nextSequence.get(kk)) && void 0 !== Rk ? Rk : 0;
        return this.nextSequence.set(kk, jk + 1), jk
      }
      removeQueued(kk) {
        for (let Rk = this.queue.length - 1; Rk >= (this.uploadInFlight ? 1 : 0); Rk--)
          if (this.queue[Rk].kind === kk) {
            const [kk] = this.queue.splice(Rk, 1);
            this.queuedBytes -= kk.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const kk of FR)
          for (const Rk of [!1, !0])
            for (let jk = this.uploadInFlight ? 1 : 0; jk < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const rk = this.queue[jk];
              if (rk.kind !== kk || !0 === rk.dropLast && !Rk) {
                jk++;
                continue
              }
              const [Yk] = this.queue.splice(jk, 1);
              this.queuedBytes -= Yk.bytes.byteLength, this.callbacks.onDropped(Yk, "backlog over cap", Yk.sequence), this.segmentBroken(Yk)
            }
      }
      segmentBroken(kk) {
        if (void 0 !== kk.part && kk.kind === HR) {
          this.brokenSegments.add(kk.sequence);
          for (let Rk = this.queue.length - 1; Rk >= (this.uploadInFlight ? 1 : 0); Rk--) {
            const jk = this.queue[Rk];
            jk.kind === HR && void 0 !== jk.part && jk.sequence === kk.sequence && (this.queue.splice(Rk, 1), this.queuedBytes -= jk.bytes.byteLength, this.callbacks.onDropped(jk, oR, jk.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const kk = this.queue[0];
            this.uploadInFlight = !0;
            const Rk = await this.upload(kk);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= kk.bytes.byteLength, "uploaded" !== Rk.type ? (this.callbacks.onDropped(kk, Rk.reason, kk.sequence), this.segmentBroken(kk), "refused" !== Rk.type || this.stopped || "telemetry" !== kk.kind || (console.warn(`Session replay uploads refused (${Rk.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(Rk.reason))) : this.callbacks.onUploaded(kk, kk.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(kk) {
        let Rk = null,
          jk = 0;
        for (let Yk = 1;; Yk++) {
          try {
            if (null === Rk) {
              const jk = await this.requestTarget(kk);
              if ("rejected" in jk) {
                if (!jk.retryable) return {
                  type: "refused",
                  reason: jk.reason
                };
                throw new Error(`rejected for now: ${jk.reason}`)
              }
              Rk = jk
            }
            try {
              "put" === Rk.type ? await this.transport.put(Rk.url, kk.bytes, kk.contentType, Rk.ifNoneMatch) : await this.transport.post(Rk.target, kk.bytes, kk.contentType)
            } catch (rk) {
              if (rk instanceof kR.b && null !== rk.status && rk.status < 500 && !tR.has(rk.status) && (null === rk.storageCode || !XR.has(rk.storageCode))) return console.warn(`Session replay ${kk.kind} segment ${kk.sequence} refused by storage:`, rk), {
                type: "dropped",
                reason: rk.message
              };
              throw rk
            }
            return {
              type: "uploaded"
            }
          } catch (rk) {
            const Yk = rk instanceof Error ? rk.message : String(rk),
              Qk = void 0 === kk.part ? "" : ` part ${kk.part.index}`;
            if (console.warn(`Session replay ${kk.kind} segment ${kk.sequence}${Qk} upload failed:`, rk), rk instanceof kR.b && (403 === rk.status && (Rk = null, void 0 !== kk.part && this.targets.expire(kk.kind, kk.sequence, kk.part.index)), ++jk >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: Yk
            }
          }
          const Qk = Math.min(3e4, this.options.baseBackoffMs * 2 ** (Yk - 1));
          if (await this.options.wait(Qk * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(kk) {
        const {
          part: Rk
        } = kk;
        if (void 0 !== Rk) {
          const jk = await this.targets.get(kk.kind, kk.sequence, kk.contentType, Rk.index, Rk.slots);
          return "rejected" in jk ? jk : {
            type: "post",
            target: jk
          }
        }
        const jk = "dom" === kk.kind ? await this.targets.takeDom(kk.sequence) : void 0;
        if (void 0 !== jk) return {
          type: "put",
          url: jk.uploadUrl,
          ifNoneMatch: jk.ifNoneMatch
        };
        const rk = "telemetry" === kk.kind && kk.bytes.byteLength <= qR ? this.targets.takeTelemetry(kk.sequence) : void 0;
        if (void 0 !== rk) return {
          type: "post",
          target: rk
        };
        const Yk = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: kk.kind,
          sequence: kk.sequence,
          contentType: kk.contentType,
          byteLength: kk.bytes.byteLength
        });
        return "rejected" in Yk ? Yk : {
          type: "put",
          url: Yk.uploadUrl,
          ifNoneMatch: Yk.ifNoneMatch
        }
      }
    }

    function JR(kk) {
      return 8 + kk
    }
    class NR {
      constructor(kk, Rk, jk, rk, Yk) {
        let Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = kk, this.slots = Rk, this.manifest = jk, this.journal = rk, this.cut = Yk, this.joiner = Qk, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(kk, Rk) {
        switch (kk.type) {
          case "videoSegmentOpened": {
            var jk, rk;
            if (null !== (jk = this.joiner) && void 0 !== jk && jk.accepting) {
              var Yk;
              const Rk = this.uploader.takeSequence("video");
              this.joiner.open(kk.journalId, Rk), this.openJournalId = kk.journalId, null === (Yk = this.journal) || void 0 === Yk || Yk.videoQueued(kk.journalId, Rk);
              break
            }
            const Qk = this.uploader.openSegment("video", "video/mp4", this.slots, Rk);
            this.segments.set(kk.journalId, {
              sequence: Qk,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = kk.journalId, null === (rk = this.journal) || void 0 === rk || rk.videoQueued(kk.journalId, Qk);
            break
          }
          case "videoPart": {
            var Qk;
            if (null !== (Qk = this.joiner) && void 0 !== Qk && Qk.owns(kk.journalId)) {
              const {
                index: Rk,
                bytes: jk,
                meta: rk,
                completeUntilUs: Yk,
                completeUntilIndex: Qk
              } = kk;
              this.joiner.addPart(kk.journalId, {
                index: Rk,
                bytes: jk,
                meta: rk,
                completeUntilUs: Yk,
                completeUntilIndex: Qk
              });
              break
            }
            const Rk = this.segments.get(kk.journalId);
            void 0 !== Rk && this.enqueuePart(kk.journalId, Rk.sequence, kk);
            break
          }
          case "videoSegmentClosed": {
            var wk;
            if (null !== (wk = this.joiner) && void 0 !== wk && wk.owns(kk.journalId)) {
              var Tk;
              if (this.openJournalId === kk.journalId && (this.openJournalId = null), kk.parts > 0) this.joiner.close(kk.journalId, kk.parts);
              else this.joiner.forget(kk.journalId), null === (Tk = this.journal) || void 0 === Tk || Tk.videoSettled(kk.journalId);
              break
            }
            const Rk = this.segments.get(kk.journalId);
            if (void 0 === Rk) break;
            Rk.totalParts = kk.parts, this.openJournalId === kk.journalId && (this.openJournalId = null), this.maybeDone(kk.journalId, Rk);
            break
          }
        }
      }
      joinedStored(kk, Rk, jk) {
        this.manifest.setVideoSegment(Rk, jk.meta, null), this.storedWhole.set(Rk, kk)
      }
      joinedHandedBack(kk, Rk, jk, rk) {
        const Yk = {
          sequence: Rk,
          settledParts: 0,
          totalParts: rk,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(kk, Yk), this.uploader.prefetchTargets("video", Rk, "video/mp4", this.slots);
        for (const Qk of jk) this.enqueuePart(kk, Rk, Qk)
      }
      enqueuePart(kk, Rk, jk) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: jk.bytes,
          meta: {
            type: "video",
            meta: jk.meta,
            journalId: kk,
            index: jk.index,
            completeUntilUs: jk.completeUntilUs,
            completeUntilIndex: jk.completeUntilIndex
          },
          part: {
            sequence: Rk,
            index: jk.index,
            slots: this.slots
          }
        })
      }
      landed(kk, Rk) {
        if (null !== kk.completeUntilUs && kk.meta.endMs > kk.meta.startMs) {
          var jk, rk;
          const Yk = this.segments.get(kk.journalId);
          void 0 !== Yk && (Yk.landedParts = kk.index + 1), this.manifest.setVideoSegment(Rk, kk.meta, kk.index + 1), null === (jk = this.journal) || void 0 === jk || jk.videoPartLanded(kk.journalId, {
            partsLanded: kk.index + 1,
            completeUntilUs: kk.completeUntilUs,
            meta: kk.meta
          }, null !== (rk = kk.completeUntilIndex) && void 0 !== rk ? rk : 0)
        }
        this.settled(kk)
      }
      dropped(kk) {
        this.settled(kk), kk.journalId === this.openJournalId && kk.journalId !== this.cutJournalId && (this.cutJournalId = kk.journalId, this.cut())
      }
      listed(kk, Rk) {
        if (null !== Rk)
          for (const [rk, Yk] of this.segments) Yk.sequence === kk && (Yk.listedParts = Math.max(Yk.listedParts, Rk), this.maybeDone(rk, Yk));
        else {
          const Rk = this.storedWhole.get(kk);
          var jk;
          void 0 !== Rk && (this.storedWhole.delete(kk), null === (jk = this.journal) || void 0 === jk || jk.videoSettled(Rk))
        }
      }
      settled(kk) {
        const Rk = this.segments.get(kk.journalId);
        void 0 !== Rk && (Rk.settledParts++, this.maybeDone(kk.journalId, Rk))
      }
      maybeDone(kk, Rk) {
        if (null === Rk.totalParts || Rk.settledParts < Rk.totalParts) return;
        const jk = Rk.listedParts >= Rk.landedParts;
        var rk, Yk;
        Rk.uploaded || (Rk.uploaded = !0, this.uploader.closeSegment("video", Rk.sequence), jk || null === (rk = this.journal) || void 0 === rk || rk.videoUploaded(kk));
        jk && (this.segments.delete(kk), null === (Yk = this.journal) || void 0 === Yk || Yk.videoSettled(kk))
      }
    }
    var vR = jk(6059),
      fR = jk(7334),
      iR = jk(7309);
    const VR = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (sR = 64, uR = ak.i, 9 + sR * JR(uR))
    };
    var sR, uR;
    const PR = {
        msPerSecond: Qk.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: Qk.desktop.captureFrameCostFloorMs
      },
      mR = {
        count: 1,
        maxBytes: VR.maxBytes
      };
    class hR {
      constructor(kk, Rk) {
        this.deps = kk, this.videoStatus = Rk, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new BR({
          onFirstCanvas: kk => {
            void 0 === kk.noVideo ? this.attachToCanvas(kk) : (0, fR.i)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = kk.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: kk => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== kk.noVideo ? this.videoUnavailable(kk.noVideo) : null !== this.capture && (this.capture.start(kk), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: kk => {
            this.postToWorker({
              type: "resize",
              cssSize: kk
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
      attachToCanvas(kk) {
        const Rk = this.deps.videoConfig;
        let jk = null,
          rk = "video";
        if ("recorded_stills" === this.videoStatus ? (jk = () => {
            this.startStills(kk)
          }, rk = "stills") : "no_game" === this.videoStatus && null !== Rk && (jk = () => {
            this.startVideo(kk, Rk), this.setVideoStatus("not_filmed", null)
          }), null !== jk) try {
          jk()
        } catch (Yk) {
          console.warn(`Session replay couldn't start its ${rk}; recording DOM and events without it.`, Yk), this.videoUnavailable(`${rk} couldn't start: ${Yk instanceof Error?Yk.message:String(Yk)}`)
        }
      }
      startVideo(kk, Rk) {
        var jk, rk, Yk;
        const Qk = new UR,
          wk = (0, ak.m)(Rk),
          Tk = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          ck = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => yk), Tk),
          yk = new NR(this.deps.uploader, wk, this.deps.manifest, this.deps.journal, Tk, ck);
        this.beginCapture(Qk, yk), this.joiner = ck, this.deps.debug.joiner = null !== (jk = null === ck || void 0 === ck ? void 0 : ck.stats) && void 0 !== jk ? jk : null;
        const Uk = (0, Vk.getOperatingSystem)(),
          Ak = (0, ik.d)();
        this.postToWorker({
          type: "init",
          videoConfig: Rk,
          partPlan: {
            ...wk,
            partDurationMs: Rk.partDurationMs,
            keyframeIntervalMs: Rk.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: Rk.softwareEncoderPlatforms.includes(Uk),
            preferQualityLatency: "ios" === Uk
          },
          journalRecordingId: null !== (rk = null === (Yk = this.deps.journal) || void 0 === Yk ? void 0 : Yk.recordingId) && void 0 !== rk ? rk : null
        });
        const Ck = function(kk, Rk, jk, rk) {
          const Yk = rk && kk.streamGrabEngines.includes(jk) ? "stream" : kk.videoFrameGrabPlatforms.includes(Rk) ? "videoFrame" : "bitmap";
          return {
            path: Yk,
            frameCostFloorMs: Math.max(kk.captureFrameCostFloorMs, "stream" === Yk ? 2.5 : 0, "ios" === Rk ? 3.5 : 0)
          }
        }(Rk, Uk, Ak, LR.isSupported() && !kk.renderer.endsWith("webgpu"));
        this.capture = new DR(Qk, Rk.maxFps, {
          msPerSecond: Rk.captureBudgetMsPerSecond,
          frameCostFloorMs: Ck.frameCostFloorMs
        }, {
          path: Ck.path,
          maxMacroblocks: Rk.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: kk => {
            this.endVideo(), this.videoStopped("stopped_error", kk)
          },
          pausedChanged: iR.g
        }), this.capture.start(kk)
      }
      startStills(kk) {
        const Rk = new UR,
          jk = new NR(this.deps.uploader, mR, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(Rk, jk), this.postToWorker({
          type: "stillsInit",
          plan: VR
        }), this.capture = new DR(Rk, 2, PR, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: kk => {
            this.endVideo(), this.videoStopped("stopped_error", kk)
          },
          pausedChanged: iR.g
        }), this.capture.start(kk)
      }
      beginCapture(kk, Rk) {
        kk.onmessage = kk => {
          this.onWorkerMessage(kk.data, Rk)
        }, kk.onerror = Rk => {
          console.error("Session replay video worker error.", Rk.message), this.worker === kk && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${Rk.message||"it didn't load"}`))
        }, this.worker = kk, this.uploads = Rk, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(kk, Rk, jk) {
        return new SR(kk, this.deps.recording.uploadToken, new jR(kk.url), {
          stored: (kk, jk, rk) => {
            Rk().joinedStored(kk, jk, rk), this.deps.pageExit.segmentLanded()
          },
          handBack: (kk, jk, rk, Yk) => {
            Rk().joinedHandedBack(kk, jk, rk, Yk)
          },
          cut: jk
        }, {
          wait: zR,
          nowMs: Date.now,
          maxHeldBytes: IR[this.deps.platformType]
        })
      }
      onWorkerMessage(kk, Rk) {
        var jk, rk, Yk, Qk;
        switch (kk.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), Rk.onWorkerMessage(kk, "videoSegmentOpened" === kk.type ? null === (jk = this.deps.dom()) || void 0 === jk ? void 0 : jk.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(kk, document.hidden);
            break;
          case "stats":
            Yk = this.deps.debug, Qk = kk.stats, Yk.workerStats.push(Qk), Yk.workerStats.length > 120 && Yk.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(kk.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = kk.level, null === (rk = this.capture) || void 0 === rk || rk.setMaxFps(kk.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, zk.d)(),
              level: kk.level,
              maxFps: kk.maxFps,
              reason: kk.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${kk.level} (${kk.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(kk.reason)
        }
      }
      videoUnavailable(kk) {
        var Rk, jk;
        null === (Rk = this.capture) || void 0 === Rk || Rk.stop(), this.capture = null, null === (jk = this.worker) || void 0 === jk || jk.terminate(), this.worker = null, this.videoStopped("stopped_error", kk)
      }
      videoStopped(kk, Rk) {
        (0, fR.i)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = Rk, "stopped_error" === kk && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(kk, Rk))
      }
      setVideoStatus(kk, Rk) {
        this.videoStatus = kk, (0, fR.i)(kk) || (0, vR.l)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, iR.k)(kk, Rk)
      }
      maybeLogStats(kk) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const Rk = Math.round(1e3 * kk.encodedFrames / kk.windowMs);
        console.warn(`Session replay stats: ${Rk} fps encoded, ${kk.encodeWidth}x${kk.encodeHeight} ${kk.hardwareAcceleration}`)
      }
      onCellular() {
        (0, fR.i)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var kk;
        null === (kk = this.capture) || void 0 === kk || kk.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const Rk = this.worker;
        this.worker = null, setTimeout((() => {
          null === Rk || void 0 === Rk || Rk.terminate()
        }), 15e3)
      }
      postToWorker(kk) {
        var Rk;
        null === (Rk = this.worker) || void 0 === Rk || Rk.postMessage(kk)
      }
    }
    const gR = 3 * Zk.e / 4,
      eR = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var WR = jk(42723);
    const OR = {
        count: 1,
        maxBytes: ak.i
      },
      MR = "image/jpeg";
    class kj {
      constructor(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Zk.h;
        this.uploader = kk, this.manifest = Rk, this.relay = jk, this.keepalive = rk, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(kk, Rk) {
        let {
          bytes: jk,
          small: rk,
          atMs: Yk
        } = kk;
        const Qk = jk.byteLength <= OR.maxBytes ? jk : rk;
        null !== Qk && (this.latest = {
          bytes: Qk,
          small: rk,
          atMs: Yk
        }, Rk && this.upload())
      }
      upload() {
        var kk, Rk;
        const jk = this.latest;
        if (this.stopped || null === jk || jk.atMs <= (null !== (kk = null === (Rk = this.queued) || void 0 === Rk ? void 0 : Rk.atMs) && void 0 !== kk ? kk : -1 / 0)) return;
        const rk = this.takeSequence();
        this.queued = {
          atMs: jk.atMs,
          sequence: rk
        }, this.uploader.enqueue({
          kind: "still",
          contentType: MR,
          bytes: jk.bytes,
          meta: {
            type: "still",
            atMs: jk.atMs,
            sequence: rk
          },
          part: {
            sequence: rk,
            index: 0,
            slots: OR
          }
        })
      }
      landed(kk) {
        this.manifest.setStill(kk.atMs, kk.sequence), this.uploader.closeSegment("still", kk.sequence)
      }
      dropped(kk) {
        this.uploader.closeSegment("still", kk.sequence)
      }
      beacon() {
        var kk, Rk, jk, rk;
        const Yk = this.latest;
        if (this.stopped || null === Yk || Yk.atMs <= (null !== (kk = null === (Rk = this.manifest.contents.still) || void 0 === Rk ? void 0 : Rk.atMs) && void 0 !== kk ? kk : -1 / 0)) return;
        const Qk = (null === (jk = this.queued) || void 0 === jk ? void 0 : jk.atMs) === Yk.atMs ? this.queued : null;
        if (null !== Qk && this.keepalive.isInFlight(MR)) return void this.manifest.setStill(Yk.atMs, Qk.sequence);
        const wk = null !== (rk = null === Qk || void 0 === Qk ? void 0 : Qk.sequence) && void 0 !== rk ? rk : this.nextSequence,
          Tk = this.uploader.peekTarget("still", wk, 0);
        if (void 0 !== Tk)
          for (const ck of [Yk.bytes, Yk.small])
            if (null !== ck && this.sendBeacon(Tk, ck)) return null === Qk && this.takeSequence(), void this.manifest.setStill(Yk.atMs, wk)
      }
      sendBeacon(kk, Rk) {
        var jk, rk;
        const Yk = null !== (jk = null === (rk = this.relay) || void 0 === rk ? void 0 : rk.beacon({
          method: "POST",
          url: kk.url,
          fields: kk.fields
        }, Rk, MR, this.keepalive)) && void 0 !== jk ? jk : null;
        if (null !== Yk) return Yk;
        const {
          form: Qk,
          byteLength: wk
        } = (0, WR.g)(kk, Rk, MR);
        return this.keepalive.sendUploadBeacon(kk.url, Qk, wk)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const kk = this.nextSequence++;
        return this.prefetchNext(), kk
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, MR, OR)
      }
    }
    var Rj = jk(7320),
      jj = jk(42727),
      rj = jk(42736),
      Yj = jk(42748),
      Qj = jk(9596),
      wj = jk(9602);

    function Tj(kk) {
      return 50 * Math.floor(kk / 50)
    }
    class cj {
      constructor() {
        this.writer = new Qj.c((0, zk.d)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(kk, Rk, jk) {
        null !== kk && (this.setActionBits(kk.getActionBits(), (0, zk.d)()), this.setPointerLocked(kk.isPointerLocked(), (0, zk.d)()), this.unsubscribers.push(kk.onKey(((kk, Rk, rk, Yk, Qk, wk) => {
          const Tk = (0, wj.f)(kk);
          Qk || !jk ? this.writer.writeKey(Tj(wk), Tk, Rk, rk, Yk) : 0 !== Tk && null === (0, wj.h)(kk) && this.writer.writeKey(Tj(wk), 0, Rk, rk, Yk)
        })), kk.onActions(((kk, Rk) => {
          this.setActionBits(kk, Rk)
        })), kk.onPointerLock(((kk, Rk) => {
          this.setPointerLocked(kk, Rk)
        })))), this.unsubscribers.push((0, bR.$)((() => {
          const kk = (0, bR.g)();
          this.writer.writeFrame((0, zk.d)() - kk, kk), this.framesSinceFpsSample++, Rk()
        })))
      }
      writeState(kk, Rk) {
        this.writer.writeState((0, zk.d)(), {
          backingWidth: kk.canvas.width,
          backingHeight: kk.canvas.height,
          cssWidth: kk.cssWidth,
          cssHeight: kk.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: kk.renderer,
          pingMs: kk.pingMs,
          hidden: Rk,
          qualityLevel: kk.qualityLevel
        })
      }
      writeEvent(kk) {
        this.writer.writeEvent((0, zk.d)(), kk)
      }
      sampleFps() {
        const kk = performance.now(),
          Rk = kk - this.lastFpsSampleMs,
          jk = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = kk, this.framesSinceFpsSample = 0, 0 === jk || Rk <= 0 ? null : 1e3 * jk / Rk
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const kk = this.writer.chunkStartMs,
          Rk = (0, zk.d)(),
          jk = this.writer.takeChunk(Rk);
        return 0 !== this.actionBits && this.writer.writeActions(Rk, this.actionBits), this.pointerLocked && this.writer.writeEvent(Rk, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: jk,
          startMs: kk,
          endMs: Rk
        }
      }
      stop() {
        for (const kk of this.unsubscribers) kk();
        this.unsubscribers = []
      }
      setPointerLocked(kk, Rk) {
        kk !== this.pointerLocked && (this.pointerLocked = kk, this.writer.writeEvent(Rk, kk ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(kk, Rk) {
        kk !== this.actionBits && (this.actionBits = kk, this.writer.writeActions(Tj(Rk), kk))
      }
    }
    var yj = jk(42751);
    class Uj {
      constructor(kk, Rk) {
        var jk;
        this.recording = kk, this.telemetry = new cj, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const rk = Rk.dryRun ? null : null !== (jk = kk.partJoiner) && void 0 !== jk ? jk : null,
          Yk = null === rk ? null : (0, Mk.h)(rR(rk)),
          wk = Rk.dryRun ? new WR.b : new WR.c((0, Hk.b)().segmentUploadUrl, {
            relay: Yk
          }),
          Tk = Rk.dryRun ? function(kk) {
            var Rk, jk, rk, Yk;
            const wk = Qk[kk],
              Tk = hk("replayLowMemoryFps");
            return {
              ...wk,
              maxFps: null !== (Rk = hk("replayMaxFps")) && void 0 !== Rk ? Rk : wk.maxFps,
              maxMacroblocks: null !== (jk = hk("replayMaxMacroblocks")) && void 0 !== jk ? jk : wk.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (rk = hk("replayCaptureBudgetMs")) && void 0 !== rk ? rk : wk.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (Yk = hk("replayCaptureCostFloorMs")) && void 0 !== Yk ? Yk : wk.captureFrameCostFloorMs,
              softwareEncoderPlatforms: gk("replayEncoder", "software", "hardware", wk.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: gk("replayGrab", "videoFrame", "bitmap", wk.videoFrameGrabPlatforms),
              streamGrabEngines: ek(wk.streamGrabEngines),
              lowMemoryVideo: null === Tk ? wk.lowMemoryVideo : {
                ...wk.lowMemoryVideo,
                maxFps: Tk
              }
            }
          }(Rk.platformType) : kk.videoConfig && (yk = kk.videoConfig, Uk = Rk.platformType, {
            ...Qk[Uk],
            ...yk
          });
        var yk, Uk;
        const Ak = (0, fR.c)(Tk);
        this.videoConfig = Tk && (0, fR.e)(Tk), (0, vR.l)((0, fR.i)(Ak) ? "video" : "dom_only", kk), this.manifest = new Nk(kk.recordingId, kk.uploadToken, !Rk.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: kk.expiresAtMs - 6e4,
          onSend: kk => {
            var Rk;
            null === (Rk = this.journal) || void 0 === Rk || Rk.manifestSent(kk)
          },
          onListed: kk => {
            let {
              list: Rk,
              value: jk
            } = kk;
            var rk, Yk;
            if ("videoSegments" === Rk) null === (rk = this.video.uploads) || void 0 === rk || rk.listed(jk.sequence, null !== (Yk = jk.parts) && void 0 !== Yk ? Yk : null);
            else if ("telemetrySegments" === Rk) {
              var Qk;
              null === (Qk = this.journal) || void 0 === Qk || Qk.telemetrySettled(jk.sequence)
            } else {
              var wk;
              null === (wk = this.journal) || void 0 === wk || wk.domSettled(jk.sequence)
            }
          }
        }), !Rk.dryRun && Yj.e.supported && (this.journal = new wR(new Yj.e, kk, this.manifest.contents, (0, Hk.b)())), this.debug = function() {
          const kk = {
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
          return window.sessionReplayDebug = kk, kk
        }(), this.uploader = new xR(wk, kk.uploadToken, {
          ...pR,
          maxBacklogBytes: eR[Rk.platformType],
          wait: zR
        }, {
          onUploaded: (kk, Rk) => {
            var jk;
            this.debug.uploadedBytesByKind[kk.kind] = (null !== (jk = this.debug.uploadedBytesByKind[kk.kind]) && void 0 !== jk ? jk : 0) + kk.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(kk.meta, Rk, kk.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (kk, Rk, jk) => {
            var rk;
            if (console.warn(`Session replay dropped a ${kk.kind} segment: ${Rk}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === kk.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (rk = this.video.uploads) || void 0 === rk || rk.dropped(kk.meta);
            else if ("still" === kk.meta.type) this.stills.dropped(kk.meta);
            else if ("telemetry" === kk.meta.type && null !== jk) {
              var Yk;
              null === (Yk = this.journal) || void 0 === Yk || Yk.telemetrySettled(jk)
            } else if ("dom" === kk.meta.type && null !== jk) {
              var Qk;
              null === (Qk = this.journal) || void 0 === Qk || Qk.domSettled(jk)
            }
          },
          onStopped: kk => {
            this.stop(`uploads refused: ${kk}`)
          }
        }), this.stills = new kj(this.uploader, this.manifest, Yk), this.pageExit = new TR({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var kk, Rk;
            null === (kk = this.dom) || void 0 === kk || kk.cut(), null === (Rk = this.dom) || void 0 === Rk || Rk.cutAfterNextBatch()
          },
          postToWorker: kk => {
            this.video.postToWorker(kk)
          },
          writeEvent: kk => {
            this.telemetry.writeEvent(kk)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var kk;
            null === (kk = this.video.joiner) || void 0 === kk || kk.releaseAll()
          }
        }), this.video = new hR({
          recording: kk,
          videoConfig: this.videoConfig,
          joinerAccess: rk,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: Rk.dryRun ? {
            logStats: !0 === uk.k.getItem("replayLogStats")
          } : mk,
          platformType: Rk.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, Ak);
        const Ck = Rk.dryRun ? function() {
          var kk;
          const Rk = null !== (kk = (0, Pk.d)() ? sk.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== kk ? kk : uk.k.getItem("replayPostHogHost");
          return "string" === typeof Rk && Rk.length > 0 ? {
            apiHost: Rk,
            projectApiKey: "dry-run"
          } : null
        }() : kk.posthog;
        if (this.ownFpsMonitor = null === Ck ? new yj.d({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, ck.l.subscribe("sessionReplayLowFps", (kk => {
            let {
              low: Rk
            } = kk;
            this.isStopped || this.onLowFps(Rk)
          })), ck.l.subscribe("sessionReplayStayProgress", (kk => {
            !this.isStopped && this.manifest.updateCurrentStay(kk) && this.manifest.sendSoon()
          })), ck.l.subscribe("sessionReplayGameQuit", (kk => {
            let {
              reasons: Rk,
              gameName: jk
            } = kk;
            Rk.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(jk) && this.pageExit.sendManifest()
          })), null !== Rk.currentGame && (this.listStay(Rk.currentGame), ck.l.EA("sessionReplayStayOpened", Rk.currentGame.gameNameWithVariation)), this.start(kk.expiresAtMs), this.dom = null, null !== Ck) {
          const jk = new nk(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: kk => this.isStopped || this.pageExit.isHiding || document.hidden && !kk
          }, this.journal, new Kk.e, Rk.dryRun ? null : new fk(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = jk, (0, iR.b)({
            recording: kk,
            posthog: Ck,
            videoStatus: this.video.videoStatus,
            dryRun: Rk.dryRun,
            timelineJournal: this.journal,
            onDomBatch: kk => {
              jk.add(kk)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var kk, Rk;
        return null !== (kk = null === (Rk = this.videoConfig) || void 0 === Rk ? void 0 : Rk.manifestIntervalMs) && void 0 !== kk ? kk : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(kk) {
        const {
          lobbyName: Rk,
          ...jk
        } = kk;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Rk ? jk : {
          ...jk,
          lobbyName: Rk
        })
      }
      gameJoined(kk) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(kk), ck.l.EA("sessionReplayStayOpened", kk.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(kk, Rk) {
        this.isStopped || (this.manifest.addCreatorGrant(kk, Rk), this.manifest.send())
      }
      onLowFps(kk) {
        this.lowFpsOpen = kk, kk && this.manifest.flagCurrentGame("lowFps")
      }
      start(kk) {
        const Rk = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var kk;
          this.flushTelemetry(), null === (kk = this.dom) || void 0 === kk || kk.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, kk - Date.now() - 6e4))), this.pageExit.listen(Rk), this.telemetry.attach((0, rj.d)(), (() => {
          var kk;
          null === (kk = this.video.capture) || void 0 === kk || kk.onAfterRender()
        }), (0, wk.A)(this.recording));
        for (const jk of ["error", "unhandledrejection"]) window.addEventListener(jk, (kk => {
          (0, jj.b)(kk) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: Rk
        });
        (0, fR.d)((() => {
          this.video.onCellular()
        }), Rk), null !== this.journal && (0, Rj.c)(Rk)
      }
      stop(kk) {
        var Rk, jk;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${kk}`), this.debug.stoppedReason = kk, this.lifetime.abort();
          for (const kk of this.timers) clearTimeout(kk);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, iR.n)(), this.telemetry.stop(), this.flushTelemetry(), null === (Rk = this.dom) || void 0 === Rk || Rk.cut(), null === (jk = this.dom) || void 0 === jk || jk.close(), this.video.endVideo(), this.manifest.send(), (0, vR.l)("events_only", this.recording)
        }
      }
      onStateTick() {
        var kk, Rk;
        const jk = this.video.canvasWatch.check();
        if (null === jk) return;
        const {
          cssSize: rk
        } = this.video.canvasWatch, Yk = (0, Tk.e)();
        this.telemetry.writeState({
          canvas: null !== (kk = jk.backing) && void 0 !== kk ? kk : jk.canvas,
          cssWidth: rk.width,
          cssHeight: rk.height,
          renderer: jk.renderer,
          pingMs: Yk,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= gR && this.flushTelemetry();
        const Qk = this.telemetry.sampleFps(),
          wk = document.hidden ? null : Qk;
        if (null === (Rk = this.ownFpsMonitor) || void 0 === Rk || Rk.addSample(wk, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: wk,
            pingMs: Yk
          }), null !== this.video.capture) {
          const {
            averageMs: kk,
            fps: Rk,
            grabPath: jk
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: kk,
            budgetFps: Rk,
            grabPath: jk
          }
        }
      }
      onSegmentUploaded(kk, Rk, jk) {
        var rk;
        if ("video" === kk.type) null === (rk = this.video.uploads) || void 0 === rk || rk.landed(kk, Rk);
        else if ("still" === kk.type) this.stills.landed(kk);
        else if ("dom" === kk.type) {
          var Yk;
          null === (Yk = this.journal) || void 0 === Yk || Yk.domLanded(Rk, kk.chunk), this.manifest.addDomSegment({
            sequence: Rk,
            ...kk.chunk
          })
        } else {
          var Qk;
          null === (Qk = this.journal) || void 0 === Qk || Qk.telemetryLanded(Rk, jk, kk.startMs, kk.endMs), this.manifest.addTelemetrySegment(Rk, kk.startMs, kk.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: kk,
          startMs: Rk,
          endMs: jk
        } = this.telemetry.takeChunk(), rk = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: kk,
          meta: {
            type: "telemetry",
            startMs: Rk,
            endMs: jk
          }
        });
        var Yk;
        null !== rk && (null === (Yk = this.journal) || void 0 === Yk || Yk.telemetryQueued(rk, kk, Rk, jk));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  38883: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk,
      f: () => Yk,
      j: () => Tk,
      n: () => Qk,
      o: () => wk
    });
    const rk = 4194304,
      Yk = 16777216,
      Qk = 25,
      wk = 4096,
      Tk = 8192
  },
  38879: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      e: () => ck,
      f: () => Yk,
      g: () => Tk,
      k: () => wk,
      m: () => Uk,
      p: () => yk,
      q: () => Ak
    });
    var rk = jk(38883);
    const Yk = "/v1/part",
      Qk = "/v1/finish",
      wk = "/v1/release",
      Tk = "/v1/relay",
      ck = rk.d,
      yk = 6e4,
      Uk = 15e3;

    function Ak(kk) {
      return Math.ceil(kk / 16384 * 1e3)
    }
  },
  9596: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ak,
      g: () => pk
    });
    var rk = jk(9602);
    const Yk = 827609666,
      Qk = 2,
      wk = 1,
      Tk = 13,
      ck = 1,
      yk = 2,
      Uk = 3,
      Ak = 4,
      Ck = 5,
      Ek = 7,
      Gk = 19,
      Lk = 6,
      Dk = 7,
      bk = 7,
      Bk = 1,
      Ik = 2,
      dk = 4,
      lk = 65535,
      Sk = 10,
      qk = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      nk = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function Kk(kk) {
      return Math.max(0, Math.min(lk, Math.round(kk)))
    }
    class ak {
      constructor(kk) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(kk)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - Tk
      }
      writeFrame(kk, Rk) {
        this.reserve(Ek);
        const jk = this.view,
          rk = this.length;
        jk.setUint8(rk, ck), jk.setUint32(rk + 1, this.timeUnits(kk), !0), jk.setUint16(rk + 5, Kk(100 * Rk), !0), this.length += Ek
      }
      writeState(kk, Rk) {
        this.reserve(Gk);
        const jk = this.view,
          rk = this.length;
        jk.setUint8(rk, yk), jk.setUint32(rk + 1, this.timeUnits(kk), !0), jk.setUint16(rk + 5, Kk(Rk.backingWidth), !0), jk.setUint16(rk + 7, Kk(Rk.backingHeight), !0), jk.setUint16(rk + 9, Kk(Rk.cssWidth), !0), jk.setUint16(rk + 11, Kk(Rk.cssHeight), !0), jk.setUint16(rk + 13, Kk(100 * Rk.devicePixelRatio), !0), jk.setUint8(rk + 15, qk.indexOf(Rk.renderer)), jk.setUint16(rk + 16, null === Rk.pingMs ? lk : Kk(Math.min(Rk.pingMs, lk - 1)), !0), jk.setUint8(rk + 18, (Rk.hidden ? 1 : 0) | (7 & Rk.qualityLevel) << 1), this.length += Gk
      }
      writeEvent(kk, Rk) {
        this.reserve(Lk);
        const jk = this.length;
        this.view.setUint8(jk, Uk), this.view.setUint32(jk + 1, this.timeUnits(kk), !0), this.view.setUint8(jk + 5, nk.indexOf(Rk)), this.length += Lk
      }
      writeActions(kk, Rk) {
        this.reserve(Dk);
        const jk = this.length;
        this.view.setUint8(jk, Ak), this.view.setUint32(jk + 1, this.timeUnits(kk), !0), this.view.setUint16(jk + 5, Rk, !0), this.length += Dk
      }
      writeKey(kk, Rk, jk, rk, Yk) {
        this.reserve(bk);
        const Qk = this.length;
        this.view.setUint8(Qk, Ck), this.view.setUint32(Qk + 1, this.timeUnits(kk), !0), this.view.setUint8(Qk + 5, Rk), this.view.setUint8(Qk + 6, (jk ? Bk : 0) | (rk ? Ik : 0) | (Yk ? dk : 0)), this.length += bk
      }
      takeChunk(kk) {
        const Rk = this.buffer.slice(0, this.length);
        return this.startChunk(kk), Rk
      }
      startChunk(kk) {
        this.baseEpochMs = kk, this.view.setUint32(0, Yk, !0), this.view.setUint8(4, Qk), this.view.setFloat64(5, kk, !0), this.length = Tk
      }
      timeUnits(kk) {
        return Math.max(0, Math.round((kk - this.baseEpochMs) * Sk))
      }
      reserve(kk) {
        if (this.length + kk <= this.buffer.byteLength) return;
        const Rk = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(Rk).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = Rk, this.view = new DataView(Rk)
      }
    }

    function pk(kk) {
      const Rk = new DataView(kk),
        jk = kk.byteLength < Tk ? 0 : Rk.getUint8(4);
      if (jk < wk || jk > Qk || Rk.getUint32(0, !0) !== Yk) throw new Error(`Not a version ${wk}-${Qk} replay telemetry chunk`);
      const Kk = Rk.getFloat64(5, !0),
        ak = {
          baseEpochMs: Kk,
          inputRecorded: jk >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        pk = kk => Kk + Rk.getUint32(kk, !0) / Sk;
      let zk = Tk;
      for (; zk < kk.byteLength;) {
        const kk = Rk.getUint8(zk);
        if (kk === ck) ak.frames.push({
          atMs: pk(zk + 1),
          cpuFrameMs: Rk.getUint16(zk + 5, !0) / 100
        }), zk += Ek;
        else if (kk === yk) {
          var Fk;
          const kk = Rk.getUint16(zk + 16, !0),
            jk = Rk.getUint8(zk + 18);
          ak.states.push({
            atMs: pk(zk + 1),
            backingWidth: Rk.getUint16(zk + 5, !0),
            backingHeight: Rk.getUint16(zk + 7, !0),
            cssWidth: Rk.getUint16(zk + 9, !0),
            cssHeight: Rk.getUint16(zk + 11, !0),
            devicePixelRatio: Rk.getUint16(zk + 13, !0) / 100,
            renderer: null !== (Fk = qk[Rk.getUint8(zk + 15)]) && void 0 !== Fk ? Fk : "unknown",
            pingMs: kk === lk ? null : kk,
            hidden: 1 === (1 & jk),
            qualityLevel: jk >> 1 & 7
          }), zk += Gk
        } else if (kk === Uk) {
          var Hk;
          ak.events.push({
            atMs: pk(zk + 1),
            event: null !== (Hk = nk[Rk.getUint8(zk + 5)]) && void 0 !== Hk ? Hk : "none"
          }), zk += Lk
        } else if (kk === Ak && ak.inputRecorded) ak.actions.push({
          atMs: pk(zk + 1),
          bits: Rk.getUint16(zk + 5, !0)
        }), zk += Dk;
        else {
          if (kk !== Ck || !ak.inputRecorded) throw new Error(`Unknown replay telemetry record type ${kk} at byte ${zk}`);
          {
            var Zk;
            const kk = Rk.getUint8(zk + 6);
            ak.keys.push({
              atMs: pk(zk + 1),
              code: null !== (Zk = rk.e[Rk.getUint8(zk + 5)]) && void 0 !== Zk ? Zk : rk.e[0],
              down: 0 !== (kk & Bk),
              bound: 0 !== (kk & Ik),
              inPlay: 0 !== (kk & dk)
            }), zk += bk
          }
        }
      }
      return ak
    }
  },
  41346: kk => {
    kk.exports = function(kk, Rk, jk, rk) {
      var Yk = self || window;
      try {
        try {
          var Qk;
          try {
            Qk = new Yk.Blob([kk])
          } catch (yk) {
            (Qk = new(Yk.BlobBuilder || Yk.WebKitBlobBuilder || Yk.MozBlobBuilder || Yk.MSBlobBuilder)).append(kk), Qk = Qk.getBlob()
          }
          var wk = Yk.URL || Yk.webkitURL,
            Tk = wk.createObjectURL(Qk),
            ck = new Yk[Rk](Tk, jk);
          return wk.revokeObjectURL(Tk), ck
        } catch (yk) {
          return new Yk[Rk]("data:application/javascript,".concat(encodeURIComponent(kk)), jk)
        }
      } catch (yk) {
        if (!rk) throw Error("Inline worker is not supported");
        return new Yk[Rk](rk, jk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);