export const id = 71;
export const ids = [71];
export const modules = {
  41808: (pp, op, gp) => {
    function Zp() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Tp(pp) {
      return pp instanceof Uint8Array && (!Zp() || !Buffer.isBuffer(pp))
    }

    function zp(pp) {
      return pp instanceof ArrayBuffer
    }

    function Op(pp) {
      return !!Zp() && Buffer.isBuffer(pp)
    }
    var Dp = gp(41811).d,
      ap = gp(41816).b,
      Bp = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    op.b = function(pp) {
      if (!Tp(pp) && !zp(pp) && !Op(pp)) throw new TypeError(Bp);
      var op = !1,
        gp = !1;
      Tp(pp) ? op = !0 : zp(pp) && (gp = !0, pp = new Uint8Array(pp));
      var Zp, Dp, Ip, lp = new ap(pp),
        bp = lp.maxCompressedLength();
      if (op ? (Zp = new Uint8Array(bp), Ip = lp.compressToBuffer(Zp)) : gp ? (Zp = new ArrayBuffer(bp), Dp = new Uint8Array(Zp), Ip = lp.compressToBuffer(Dp)) : (Zp = Buffer.alloc(bp), Ip = lp.compressToBuffer(Zp)), !Zp.slice) {
        var jp = new Uint8Array(Array.prototype.slice.call(Zp, 0, Ip));
        if (op) return jp;
        if (gp) return jp.buffer;
        throw new Error("Not implemented")
      }
      return Zp.slice(0, Ip)
    }
  },
  41816: (pp, op) => {
    var gp = new Array(15);

    function Zp(pp, op) {
      return 506832829 * pp >>> op
    }

    function Tp(pp, op) {
      return pp[op] + (pp[op + 1] << 8) + (pp[op + 2] << 16) + (pp[op + 3] << 24)
    }

    function zp(pp, op, gp) {
      return pp[op] === pp[gp] && pp[op + 1] === pp[gp + 1] && pp[op + 2] === pp[gp + 2] && pp[op + 3] === pp[gp + 3]
    }

    function Op(pp, op, gp, Zp, Tp) {
      return gp <= 60 ? (Zp[Tp] = gp - 1 << 2, Tp += 1) : gp < 256 ? (Zp[Tp] = 240, Zp[Tp + 1] = gp - 1, Tp += 2) : (Zp[Tp] = 244, Zp[Tp + 1] = gp - 1 & 255, Zp[Tp + 2] = gp - 1 >>> 8, Tp += 3),
        function(pp, op, gp, Zp, Tp) {
          var zp;
          for (zp = 0; zp < Tp; zp++) gp[Zp + zp] = pp[op + zp]
        }(pp, op, Zp, Tp, gp), Tp + gp
    }

    function Dp(pp, op, gp, Zp) {
      return Zp < 12 && gp < 2048 ? (pp[op] = 1 + (Zp - 4 << 2) + (gp >>> 8 << 5), pp[op + 1] = 255 & gp, op + 2) : (pp[op] = 2 + (Zp - 1 << 2), pp[op + 1] = 255 & gp, pp[op + 2] = gp >>> 8, op + 3)
    }

    function ap(pp, op, gp, Zp) {
      for (; Zp >= 68;) op = Dp(pp, op, gp, 64), Zp -= 64;
      return Zp > 64 && (op = Dp(pp, op, gp, 60), Zp -= 60), Dp(pp, op, gp, Zp)
    }

    function Bp(pp, op, Dp, Bp, Ip) {
      for (var lp = 1; 1 << lp <= Dp && lp <= 14;) lp += 1;
      var bp = 32 - (lp -= 1);
      "undefined" === typeof gp[lp] && (gp[lp] = new Uint16Array(1 << lp));
      var jp, qp = gp[lp];
      for (jp = 0; jp < qp.length; jp++) qp[jp] = 0;
      var Cp, ip, Up, rp, dp, Vp, vp, Sp, Rp, Fp, Ap = op + Dp,
        yp = op,
        sp = op,
        Jp = !0;
      if (Dp >= 15)
        for (Cp = Ap - 15, Up = Zp(Tp(pp, op += 1), bp); Jp;) {
          Vp = 32, rp = op;
          do {
            if (ip = Up, vp = Vp >>> 5, Vp += 1, rp = (op = rp) + vp, op > Cp) {
              Jp = !1;
              break
            }
            Up = Zp(Tp(pp, rp), bp), dp = yp + qp[ip], qp[ip] = op - yp
          } while (!zp(pp, op, dp));
          if (!Jp) break;
          Ip = Op(pp, sp, op - sp, Bp, Ip);
          do {
            for (Sp = op, Rp = 4; op + Rp < Ap && pp[op + Rp] === pp[dp + Rp];) Rp += 1;
            if (op += Rp, Ip = ap(Bp, Ip, Sp - dp, Rp), sp = op, op >= Cp) {
              Jp = !1;
              break
            }
            qp[Zp(Tp(pp, op - 1), bp)] = op - 1 - yp, dp = yp + qp[Fp = Zp(Tp(pp, op), bp)], qp[Fp] = op - yp
          } while (zp(pp, op, dp));
          if (!Jp) break;
          Up = Zp(Tp(pp, op += 1), bp)
        }
      return sp < Ap && (Ip = Op(pp, sp, Ap - sp, Bp, Ip)), Ip
    }

    function Ip(pp) {
      this.array = pp
    }
    Ip.prototype.maxCompressedLength = function() {
      var pp = this.array.length;
      return 32 + pp + Math.floor(pp / 6)
    }, Ip.prototype.compressToBuffer = function(pp) {
      var op, gp = this.array,
        Zp = gp.length,
        Tp = 0,
        zp = 0;
      for (zp = function(pp, op, gp) {
          do {
            op[gp] = 127 & pp, (pp >>>= 7) > 0 && (op[gp] += 128), gp += 1
          } while (pp > 0);
          return gp
        }(Zp, pp, zp); Tp < Zp;) zp = Bp(gp, Tp, op = Math.min(Zp - Tp, 65536), pp, zp), Tp += op;
      return zp
    }, op.b = Ip
  },
  41811: (pp, op) => {
    var gp = [0, 255, 65535, 16777215, 4294967295];

    function Zp(pp, op, gp, Zp, Tp) {
      var zp;
      for (zp = 0; zp < Tp; zp++) gp[Zp + zp] = pp[op + zp]
    }

    function Tp(pp, op, gp, Zp) {
      var Tp;
      for (Tp = 0; Tp < Zp; Tp++) pp[op + Tp] = pp[op - gp + Tp]
    }

    function zp(pp) {
      this.array = pp, this.pos = 0
    }
    zp.prototype.readUncompressedLength = function() {
      for (var pp, op, gp = 0, Zp = 0; Zp < 32 && this.pos < this.array.length;) {
        if (pp = this.array[this.pos], this.pos += 1, (op = 127 & pp) << Zp >>> Zp !== op) return -1;
        if (gp |= op << Zp, pp < 128) return gp;
        Zp += 7
      }
      return -1
    }, zp.prototype.uncompressToBuffer = function(pp) {
      for (var op, zp, Op, Dp, ap = this.array, Bp = ap.length, Ip = this.pos, lp = 0; Ip < ap.length;)
        if (op = ap[Ip], Ip += 1, 0 === (3 & op)) {
          if ((zp = 1 + (op >>> 2)) > 60) {
            if (Ip + 3 >= Bp) return !1;
            Op = zp - 60, zp = 1 + ((zp = ap[Ip] + (ap[Ip + 1] << 8) + (ap[Ip + 2] << 16) + (ap[Ip + 3] << 24)) & gp[Op]), Ip += Op
          }
          if (Ip + zp > Bp) return !1;
          Zp(ap, Ip, pp, lp, zp), Ip += zp, lp += zp
        } else {
          switch (3 & op) {
            case 1:
              zp = 4 + (op >>> 2 & 7), Dp = ap[Ip] + (op >>> 5 << 8), Ip += 1;
              break;
            case 2:
              if (Ip + 1 >= Bp) return !1;
              zp = 1 + (op >>> 2), Dp = ap[Ip] + (ap[Ip + 1] << 8), Ip += 2;
              break;
            case 3:
              if (Ip + 3 >= Bp) return !1;
              zp = 1 + (op >>> 2), Dp = ap[Ip] + (ap[Ip + 1] << 8) + (ap[Ip + 2] << 16) + (ap[Ip + 3] << 24), Ip += 4
          }
          if (0 === Dp || Dp > lp) return !1;
          Tp(pp, lp, Dp, zp), lp += zp
        } return !0
    }, op.d = zp
  },
  41795: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      SessionReplayRecorder: () => bg
    });
    const Zp = {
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
      Tp = {
        ...Zp,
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
      zp = {
        desktop: Zp,
        mobile: {
          ...Tp,
          maxFps: 5
        },
        tablet: Tp
      };
    var Op = gp(5524),
      Dp = gp(1826),
      ap = gp(20),
      Bp = gp(37839);
    const Ip = [2, 4, 9, 3],
      lp = Op.e,
      bp = [lp.MouseInteraction, lp.MouseMove, lp.TouchMove],
      jp = [lp.MouseMove, lp.MouseInteraction, lp.Scroll, lp.ViewportResize, lp.Input, lp.TouchMove, lp.MediaInteraction, lp.Drag],
      qp = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function Cp(pp) {
      if ("object" !== typeof pp || null === pp || Array.isArray(pp)) return !1;
      const op = pp.timestamp;
      return "number" === typeof op && op > 0 && op <= 864e13
    }

    function ip(pp) {
      var op;
      return pp.type === Op.b.IncrementalSnapshot ? null === (op = pp.data) || void 0 === op ? void 0 : op.source : void 0
    }
    class Up {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(pp) {
        this.eventCount++;
        const op = ip(pp);
        this.timestamps.push(pp.timestamp), this.active.push(function(pp) {
          var op;
          return jp.includes(ip(pp)) || pp.type === Op.b.Custom && (null === (op = pp.data) || void 0 === op ? void 0 : op.tag) === Op.m.active
        }(pp));
        const gp = function(pp) {
          var op;
          const gp = pp.data;
          if (pp.type === Op.b.Custom && "$json_ld" === (null === gp || void 0 === gp ? void 0 : gp.tag)) return;
          const Zp = "string" === typeof(null === gp || void 0 === gp ? void 0 : gp.href) ? gp.href.trim() : void 0,
            Tp = "string" === typeof(null === gp || void 0 === gp || null === (op = gp.payload) || void 0 === op ? void 0 : op.href) ? gp.payload.href.trim() : void 0;
          return Zp || Tp || void 0
        }(pp);
        gp && this.addUrl(gp), op === lp.MouseInteraction && Ip.includes(pp.data.type) && this.clickCount++, op === lp.Input && this.keypressCount++, bp.includes(op) && this.mouseActivityCount++;
        const Zp = pp.data;
        if (pp.type === Op.b.Plugin && "rrweb/console@1" === (null === Zp || void 0 === Zp ? void 0 : Zp.plugin)) {
          var Tp;
          const pp = qp.get(null === (Tp = Zp.payload) || void 0 === Tp ? void 0 : Tp.level);
          "warn" === pp ? this.consoleWarnCount++ : "error" === pp ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(pp) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: pp,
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
      addUrl(pp) {
        const op = pp.slice(0, Bp.k);
        this.firstUrl ??= op, this.urls.size < Bp.i && !this.urls.has(op) && this.urlsLength + op.length <= Bp.h && (this.urls.add(op), this.urlsLength += op.length)
      }
      activeMs() {
        var pp;
        const op = this.timestamps.map(((pp, op) => op)).sort(((pp, op) => this.timestamps[pp] - this.timestamps[op]));
        let gp = 0,
          Zp = null,
          Tp = 0;
        for (const Op of op) {
          const pp = this.timestamps[Op],
            op = this.active[Op],
            Dp = !Zp || op && !Zp.isActive || Zp.isActive && Tp + 5e3 < pp;
          var zp;
          if (Tp = op ? pp : Tp, Dp) null !== (zp = Zp) && void 0 !== zp && zp.isActive && (gp += Math.max(1, Zp.end - Zp.start)), Zp = {
            start: pp,
            end: pp,
            isActive: op
          };
          else Zp.end = pp
        }
        return null !== (pp = Zp) && void 0 !== pp && pp.isActive && (gp += Math.max(1, Zp.end - Zp.start)), Math.floor(gp)
      }
    }
    const rp = Bp.e / 3;
    class dp {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = pp, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Up, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(pp) {
        const op = pp.events.filter(Cp),
          gp = op.map((op => JSON.stringify([pp.windowId, op]) + "\n"));
        if (0 === gp.length) return [];
        const Zp = [],
          Tp = gp.reduce(((pp, op) => pp + op.length), 0);
        !this.isEmpty && this.chars + Tp > this.chunkChars && Zp.push(this.finish());
        let zp = !1;
        return op.forEach(((pp, op) => {
          const Tp = gp[op];
          !this.isEmpty && this.chars + Tp.length > this.chunkChars && (Zp.push(this.finish()), zp = !1), zp || (this.counter.addMessage(), zp = !0), this.counter.addEvent(pp), this.lines.push(Tp), this.chars += Tp.length, this.startMs = Math.min(this.startMs, pp.timestamp), this.endMs = Math.max(this.endMs, pp.timestamp), this.holdsSnapshot ||= pp.type === Op.b.FullSnapshot || pp.type === Op.b.Meta
        })), Zp.filter((pp => null !== pp))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: pp,
          endMs: op,
          counter: gp,
          holdsSnapshot: Zp,
          chunkIndex: Tp,
          tailedChars: zp
        } = this, Op = {
          text: this.lines.join(""),
          startMs: pp,
          endMs: op,
          counter: gp,
          holdsSnapshot: Zp,
          chunkIndex: Tp,
          tailedChars: zp
        };
        return this.reset(), Op
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > rp) return null;
        const pp = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, pp
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Up, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function Vp(pp) {
      let {
        text: op
      } = pp;
      return op.length <= rp
    }

    function vp(pp) {
      const {
        text: op,
        startMs: gp,
        endMs: Zp,
        counter: Tp,
        chunkIndex: zp,
        tailedChars: Op
      } = pp;
      return Op !== op.length && Vp(pp) ? {
        chunkIndex: zp,
        fromChar: Op,
        text: op.slice(Op),
        startMs: gp,
        endMs: Zp,
        summary: Tp.finish(0)
      } : null
    }

    function Sp(pp, op) {
      let {
        startMs: gp,
        endMs: Zp,
        counter: Tp,
        holdsSnapshot: zp
      } = pp, {
        bytes: Op,
        inflatedBytes: Dp
      } = op;
      return Op.byteLength > Bp.d || Dp > Bp.e ? (console.warn(`Session replay: dropped a ${Dp}-byte page recording chunk, over the size limits`), null) : {
        bytes: Op,
        startMs: gp,
        endMs: Zp,
        summary: Tp.finish(Dp),
        holdsSnapshot: zp
      }
    }
    var Rp = gp(41799);
    class Fp {
      constructor(pp, op, gp, Zp, Tp) {
        this.uploader = pp, this.timing = op, this.journal = gp, this.packer = Zp, this.exit = Tp, this.writer = new dp, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(pp) {
        this.pack(this.writer.add(pp)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const op = this.journal;
        null === op || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const pp = this.writer.takeTail();
          null !== pp && op.domTail(pp)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const pp = this.writer.finish();
        this.pack(null === pp ? [] : [pp])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const pp = this.packing[this.packing.length - 1];
        return void 0 !== pp ? new Promise((op => {
          const gp = pp.onQueued;
          pp.onQueued = () => {
            null === gp || void 0 === gp || gp(), op()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(pp) {
        const op = pp.filter((pp => {
            const op = function(pp) {
              let {
                text: op
              } = pp;
              return op.length <= Bp.e || (console.warn(`Session replay: dropped a page recording chunk of ${op.length} characters, over the size limits`), !1)
            }(pp);
            var gp;
            op || (null === (gp = this.journal) || void 0 === gp || gp.domTailDropped(pp.chunkIndex));
            return op
          })),
          gp = this.journalWorks() && op.every((pp => Vp(pp))) && this.packing.every((pp => pp.journalled));
        if (this.timing.packsNow(gp)) {
          for (const pp of op) this.packing.push({
            text: pp,
            packed: null,
            journalled: this.tailHolds(pp)
          });
          for (const pp of [...this.packing]) this.packHere(pp);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const Zp of op) {
          const pp = null === this.journal ? null : vp(Zp);
          null !== pp && this.journal.domTail(pp);
          const op = {
            text: Zp,
            packed: null,
            journalled: this.tailHolds(Zp)
          };
          this.packing.push(op), this.packer.pack(Zp.text).then((pp => {
            op.packed = pp, this.queuePacked()
          }), (() => {
            this.packHere(op), this.queuePacked()
          }))
        }
      }
      packHere(pp) {
        const op = this.packing.indexOf(pp);
        if (!(op < 0)) try {
          pp.packed ??= (0, Rp.b)(pp.text.text)
        } catch (Tp) {
          var gp, Zp;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", Tp), this.packing.splice(op, 1), null === (gp = this.journal) || void 0 === gp || gp.domTailDropped(pp.text.chunkIndex), null === (Zp = pp.onQueued) || void 0 === Zp || Zp.call(pp)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(pp) {
        return this.journalWorks() && Vp(pp)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: pp,
            packed: op,
            onQueued: gp
          } = this.packing.shift();
          this.enqueue(pp.chunkIndex, Sp(pp, op)), null === gp || void 0 === gp || gp()
        }
      }
      enqueue(pp, op) {
        var gp, Zp;
        if (null === op) return void(null === (Zp = this.journal) || void 0 === Zp || Zp.domTailDropped(pp));
        const {
          startMs: Tp,
          endMs: zp,
          summary: Op,
          holdsSnapshot: Dp
        } = op, ap = op.bytes.buffer, Bp = {
          startMs: Tp,
          endMs: zp,
          byteLength: ap.byteLength,
          summary: Op
        }, Ip = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: ap,
          meta: {
            type: "dom",
            chunk: Bp
          },
          dropLast: Dp
        };
        if (null !== (gp = this.exit) && void 0 !== gp && gp.takes(ap.byteLength)) return void this.exit.send(Ip, pp);
        const lp = this.uploader.enqueue(Ip);
        var bp, jp;
        null === lp ? null === (bp = this.journal) || void 0 === bp || bp.domTailDropped(pp) : null === (jp = this.journal) || void 0 === jp || jp.domQueued(lp, ap, Bp, pp)
      }
    }
    var Ap = gp(41820),
      yp = gp(41837),
      sp = gp(5979),
      Jp = gp(41825),
      Lp = gp(9129),
      kp = gp(41833),
      Mp = gp(41849),
      np = gp(41851),
      Xp = gp(41854);

    function mp() {
      return (0, kp.d)().manifestUrl
    }
    const Wp = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class cp {
      constructor(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = op, this.sendEnabled = gp, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...Wp,
          ...Zp
        };
        const Tp = Math.round((0, Jp.d)());
        this.manifest = {
          recordingId: pp,
          startedAtMs: Tp,
          endedAtMs: Tp,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(pp, op, gp) {
        const Zp = {
            sequence: pp,
            ...op,
            startMs: Math.round(op.startMs),
            endMs: Math.round(op.endMs),
            ...null === gp ? {} : {
              parts: gp
            }
          },
          Tp = this.manifest.videoSegments.findIndex((op => op.sequence === pp)); - 1 === Tp ? this.manifest.videoSegments.push(Zp) : this.manifest.videoSegments[Tp] = Zp, this.sendSoon()
      }
      setStill(pp, op) {
        var gp, Zp;
        pp > (null !== (gp = null === (Zp = this.manifest.still) || void 0 === Zp ? void 0 : Zp.atMs) && void 0 !== gp ? gp : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(pp),
          sequence: op
        }, this.sendSoon())
      }
      addTelemetrySegment(pp, op, gp) {
        this.manifest.telemetrySegments.push({
          sequence: pp,
          startMs: Math.round(op),
          endMs: Math.round(gp)
        }), this.sendSoon()
      }
      addDomSegment(pp) {
        this.pendingDom.add(pp), this.sendSoon(2e3)
      }
      addCreatorGrant(pp, op) {
        this.creatorGrants.set(pp, op)
      }
      gameJoined(pp) {
        this.gameLeft(), this.manifest.games.push({
          ...pp,
          joinedAtMs: Math.round((0, Jp.d)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(pp) {
        const op = this.manifest.games.at(-1);
        return !(!op || (null === pp ? null !== op.leftAtMs : op.gameNameWithVariation !== pp)) && (op.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(pp) {
        const op = this.manifest.games.at(-1);
        op && null === op.leftAtMs && (op[pp] = !0)
      }
      updateCurrentStay(pp) {
        var op, gp, Zp;
        const Tp = this.manifest.games.at(-1);
        if (!Tp || null !== Tp.leftAtMs) return !1;
        const zp = (0, Lp.m)(Tp.furthestStep, pp.furthestStep),
          Op = Math.max(null !== (op = Tp.unboundKeyPresses) && void 0 !== op ? op : 0, null !== (gp = pp.unboundKeyPresses) && void 0 !== gp ? gp : 0);
        return (zp !== Tp.furthestStep || Op !== (null !== (Zp = Tp.unboundKeyPresses) && void 0 !== Zp ? Zp : 0)) && (void 0 !== zp && (Tp.furthestStep = zp), Op > 0 && (Tp.unboundKeyPresses = Op), !0)
      }
      gameLeft() {
        const pp = this.manifest.games.at(-1);
        pp && null === pp.leftAtMs && (pp.leftAtMs = Math.round((0, Jp.d)()))
      }
      sendSoon() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(pp, (() => []))
      }
      sendShortly(pp) {
        this.schedule(1e3, pp)
      }
      send() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var op;
        if (this.sending) return void(this.queuedSend = Gp(null !== (op = this.queuedSend) && void 0 !== op ? op : [], pp));
        const gp = this.prepareSend(pp);
        null !== gp && (this.sending = !0, this.postInTurn(gp).then((pp => {
          this.sending = !1, this.retries = "retryLater" === pp ? this.retries + 1 : 0;
          const op = this.queuedSend;
          null !== op ? (this.queuedSend = null, this.send(op)) : "retryLater" === pp && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: gp
          }
          of null !== (op = this.prepareSend(pp)) && void 0 !== op ? op : []) {
          var op;
          Mp.f.sendBeacon(mp(), JSON.stringify(gp)) || (0, np.e)(mp(), gp)
        }
      }
      async postInTurn(pp) {
        for (const {
            request: op,
            items: gp
          }
          of pp) {
          const pp = await (0, np.e)(mp(), op);
          if ("retryLater" === pp) return pp;
          for (const op of gp) op.ack("uploaded" === pp);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(pp, op) {
        const gp = Date.now() + pp;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= gp) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const Zp = setTimeout((() => {
          this.send(op())
        }), pp);
        this.sendTimer = {
          timer: Zp,
          dueMs: gp
        }
      }
      prepareSend(pp) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, Jp.d)());
        const op = this.pendingItems(pp);
        return this.options.onSend({
          ...this.manifest,
          games: op.flatMap((pp => "games" === pp.list ? [pp.value] : []))
        }), (0, Xp.b)(this.requestBase(this.manifest.endedAtMs), op)
      }
      requestBase(pp) {
        const {
          recordingId: op,
          startedAtMs: gp,
          still: Zp
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: op,
            startedAtMs: gp,
            endedAtMs: pp,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === Zp ? {} : {
              still: Zp
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(pp) {
        const op = [];
        for (const Zp of this.creatorGrants.values()) this.ackedGrants.has(Zp) || op.push({
          list: "creatorGrants",
          value: Zp,
          ack: () => {
            this.ackedGrants.add(Zp)
          }
        });
        for (const Zp of this.manifest.games) {
          const pp = JSON.stringify(Zp);
          this.ackedGames.get(Zp) !== pp && op.push({
            list: "games",
            value: {
              ...Zp
            },
            ack: () => {
              this.ackedGames.set(Zp, pp)
            }
          })
        }
        for (const Zp of this.manifest.videoSegments) this.ackedVideo.get(Zp.sequence) !== Zp && op.push({
          list: "videoSegments",
          value: Zp,
          ack: pp => {
            this.ackedVideo.set(Zp.sequence, Zp), pp && this.options.onListed({
              list: "videoSegments",
              value: Zp
            })
          }
        });
        const gp = new Set;
        for (const Zp of this.manifest.telemetrySegments) gp.add(Zp.sequence), this.ackedTelemetry.has(Zp) || op.push({
          list: "telemetrySegments",
          value: Zp,
          ack: pp => {
            this.ackedTelemetry.add(Zp), pp && this.options.onListed({
              list: "telemetrySegments",
              value: Zp
            })
          }
        });
        for (const Zp of this.pendingDom) op.push({
          list: "domSegments",
          value: Zp,
          ack: pp => {
            this.pendingDom.delete(Zp), pp && this.options.onListed({
              list: "domSegments",
              value: Zp
            })
          }
        });
        for (const Zp of Gp([], pp)) gp.has(Zp.sequence) || op.push({
          list: "telemetrySegments",
          value: Zp,
          ack: () => {}
        });
        return op
      }
    }

    function Gp(pp, op) {
      const gp = [...pp];
      for (const Zp of op) gp.some((pp => pp.sequence === Zp.sequence)) || gp.push({
        sequence: Zp.sequence,
        startMs: Math.round(Zp.startMs),
        endMs: Math.round(Zp.endMs)
      });
      return gp
    }
    class wp {
      constructor(pp, op, gp, Zp) {
        this.manifest = pp, this.uploader = op, this.journal = gp, this.leaving = Zp
      }
      takes(pp) {
        return this.leaving() && pp <= yp.d
      }
      send(pp, op) {
        var gp;
        const Zp = this.uploader.takeSequence("dom"),
          {
            chunk: Tp
          } = pp.meta;
        null === (gp = this.journal) || void 0 === gp || gp.domQueued(Zp, pp.bytes, Tp, op);
        const zp = this.manifest.requestBase(Math.max(Math.round((0, Jp.d)()), Tp.endMs)),
          Op = {
            ...zp,
            manifest: {
              ...zp.manifest,
              domSegments: [{
                sequence: Zp,
                ...Tp
              }]
            },
            domChunks: [(0, sp.d)(new Uint8Array(pp.bytes))]
          };
        (0, np.e)(mp(), Op).then((op => {
          var gp;
          "uploaded" === op ? null === (gp = this.journal) || void 0 === gp || gp.domSettled(Zp) : this.uploader.enqueue({
            ...pp,
            sequence: Zp
          })
        }))
      }
    }
    var Pp = gp(5590),
      Hp = gp(106),
      Yp = gp(120),
      xp = gp(33),
      Qp = gp(6928);
    const Ep = {
      logStats: !1
    };

    function hp(pp) {
      const op = xp.j.getItem(pp);
      return "number" === typeof op && Number.isFinite(op) ? op : null
    }

    function tp(pp, op, gp, Zp) {
      const Tp = xp.j.getItem(pp);
      return Tp === op ? [(0, Hp.getOperatingSystem)()] : Tp === gp ? [] : Zp
    }

    function ep(pp) {
      const op = xp.j.getItem("replayGrab");
      return "stream" === op ? [(0, Pp.e)()] : "videoFrame" === op || "bitmap" === op ? [] : pp
    }
    var fp = gp(37832),
      Kp = gp(1549),
      Np = gp(41859),
      po = gp(41861);

    function oo(pp) {
      return `replayJoiner/${pp}`
    }
    class go {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mp.f;
        this.baseUrl = pp, this.keepalive = op
      }
      postPart(pp, op) {
        const gp = (0, Np.f)(pp, op),
          Zp = fp.p + (0, fp.u)(gp.size);
        return this.post(fp.i, gp, gp.size, Zp, pp.sequence)
      }
      finish(pp) {
        const op = JSON.stringify(pp);
        return this.post(fp.c, op, (0, Mp.g)(op), 2 * fp.p, pp.sequence)
      }
      release(pp) {
        return !this.keepalive.isInFlight(oo(pp.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${fp.o}`, JSON.stringify(pp))
      }
      async post(pp, op, gp, Zp, Tp) {
        const zp = `${this.baseUrl}${pp}`,
          Op = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: op,
            signal: (0, Kp.u)(Zp)
          },
          Dp = gp <= Mp.b ? await this.keepalive.fetch(zp, Op, gp, oo(Tp)) : await fetch(zp, Op);
        if (!Dp.ok) throw new po.d(`Part joiner ${pp} failed with ${Dp.status}`, Dp.status);
        return await Dp.json()
      }
    }

    function Zo(pp) {
      return {
        releaseUrl: `${pp.url}${fp.o}`,
        token: pp.token,
        relay: {
          url: `${pp.url}${fp.k}`,
          maxBytes: fp.g
        }
      }
    }
    var To = gp(6937);

    function zo(pp) {
      return {
        ...pp,
        videoSegments: [],
        telemetrySegments: [],
        games: pp.games.map((pp => ({
          ...pp
        })))
      }
    }
    class Oo {
      constructor(pp, op, gp, Zp) {
        var Tp;
        this.journal = pp, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: op.recordingId,
          uploadToken: op.uploadToken,
          expiresAtMs: op.expiresAtMs,
          nextVideoSequence: 0,
          manifest: zo(gp),
          endpoints: Zp,
          lateUploadUntilMs: op.expiresAtMs + yp.f,
          ...void 0 === op.partJoiner ? {} : {
            partJoiner: Zo(op.partJoiner)
          }
        }, null === (Tp = navigator.locks) || void 0 === Tp || Tp.request((0, To.n)(op.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(pp) {
        this.record.manifest = zo(pp), this.putRecording()
      }
      videoQueued(pp, op) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, op + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), pp, op)
      }
      videoPartLanded(pp, op, gp) {
        this.landedVideo.set(pp, {
          segmentId: pp,
          ...op
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: pp,
          ...op
        }, gp)
      }
      telemetryQueued(pp, op, gp, Zp) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: pp,
          startMs: gp,
          endMs: Zp,
          bytes: op
        })
      }
      videoUploaded(pp) {
        this.journal.removeVideoChunks(this.record.recordingId, pp)
      }
      videoSettled(pp) {
        this.landedVideo.delete(pp), this.journal.removeVideo(this.record.recordingId, pp)
      }
      telemetryLanded(pp, op, gp, Zp) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: pp,
          startMs: gp,
          endMs: Zp,
          bytes: op,
          landed: !0
        })
      }
      telemetrySettled(pp) {
        this.journal.removeTelemetry(this.record.recordingId, pp)
      }
      domQueued(pp, op, gp, Zp) {
        var Tp;
        this.record.nextDomSequence = Math.max(null !== (Tp = this.record.nextDomSequence) && void 0 !== Tp ? Tp : 0, pp + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: pp,
          chunk: gp,
          bytes: op
        }, Zp)
      }
      domTail(pp) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...pp
        })
      }
      domTailDropped(pp) {
        this.journal.removeDomTail(this.record.recordingId, pp)
      }
      domLanded(pp, op) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: pp,
          chunk: op,
          bytes: null
        })
      }
      domSettled(pp) {
        this.journal.removeDom(this.record.recordingId, pp)
      }
      timelineQueued(pp) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: pp.uuid,
          event: pp
        })
      }
      timelineSettled(pp) {
        this.journal.removeTimeline(this.record.recordingId, pp)
      }
      setMarker() {
        xp.j.setItem(To.i, !0)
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
    class Do {
      constructor(pp) {
        this.deps = pp, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(pp) {
        document.addEventListener("visibilitychange", (() => {
          const pp = document.hidden;
          this.deps.writeEvent(pp ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: pp
          }), pp ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: pp
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: pp
        }), window.addEventListener("pagehide", (pp => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), pp.persisted || this.deps.releaseJoined()
        }), {
          signal: pp
        })
      }
      flushTelemetryOnExit() {
        const pp = performance.now();
        pp - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = pp)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((pp => {
          let {
            sequence: op,
            meta: gp
          } = pp;
          return "telemetry" === gp.type ? [{
            sequence: op,
            startMs: gp.startMs,
            endMs: gp.endMs
          }] : []
        }))
      }
    }
    var ao = gp(40553),
      Bo = gp.n(ao);

    function Io() {
      return Bo()('/*! For license information please see sessionReplayVideo.worker.158c2f4c.worker.js.LICENSE.txt */\n(()=>{var pp={15:()=>{}},op={};function gp(Zp){var Tp=op[Zp];if(void 0!==Tp)return Tp.exports;var zp=op[Zp]={exports:{}};return pp[Zp](zp,zp.exports,gp),zp.exports}(()=>{var pp,op=Object.getPrototypeOf?pp=>Object.getPrototypeOf(pp):pp=>pp.__proto__;gp.t=function(Zp,Tp){if(1&Tp&&(Zp=this(Zp)),8&Tp)return Zp;if("object"===typeof Zp&&Zp){if(4&Tp&&Zp.__esModule)return Zp;if(16&Tp&&"function"===typeof Zp.then)return Zp}var zp=Object.create(null);gp.r(zp);var Op={};pp=pp||[null,op({}),op([]),op(op)];for(var Dp=2&Tp&&Zp;"object"==typeof Dp&&!~pp.indexOf(Dp);Dp=op(Dp))Object.getOwnPropertyNames(Dp).forEach((pp=>Op[pp]=()=>Zp[pp]));return Op.default=()=>Zp,gp.d(zp,Op),zp}})(),gp.d=(pp,op)=>{for(var Zp in op)gp.o(op,Zp)&&!gp.o(pp,Zp)&&Object.defineProperty(pp,Zp,{enumerable:!0,get:op[Zp]})},gp.o=(pp,op)=>Object.prototype.hasOwnProperty.call(pp,op),gp.r=pp=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(pp,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(pp,"__esModule",{value:!0})};let Zp=Date.now()-performance.now();function Tp(){const pp=performance.now(),op=Date.now();return Math.abs(op-(pp+Zp))>20&&(Zp=op-pp),pp+Zp}class zp{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(pp){const op=Tp()-pp;(op<this.offsetMs||op-this.offsetMs>1e3)&&(this.offsetMs=op)}recordingMs(pp){return pp/1e3+this.offsetMs}}const Op=[66,88,70,80];function Dp(pp){return 8+pp}function ap(pp){const op=new Uint8Array(function(pp){return pp.reduce(((pp,op)=>pp+Dp(op.bytes.byteLength)),9)}(pp)),gp=new DataView(op.buffer);op.set(Op,0),gp.setUint8(4,1),gp.setUint32(5,pp.length,!0);let Zp=9,Tp=9+8*pp.length;for(const zp of pp)gp.setUint32(Zp,Math.max(0,Math.round(zp.offsetMs)),!0),gp.setUint32(Zp+4,zp.bytes.byteLength,!0),op.set(new Uint8Array(zp.bytes),Tp),Zp+=8,Tp+=zp.bytes.byteLength;return op.buffer}const Bp=[...[.7,.6,.5,.42,.35].map((pp=>({width:640,quality:pp}))),{width:480,quality:.35},{width:360,quality:.35}],Ip=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function lp(){return new bp(Bp,28e3)}class bp{constructor(pp,op){this.steps=pp,this.targetBytes=op,this.index=0}get step(){return this.steps[this.index]}record(pp){pp>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):pp<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class jp{constructor(pp){this.post=pp,this.full=lp(),this.small=new bp(Ip,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(pp,op){if(this.due(pp.timestamp))try{this.start(qp(pp,pp.displayWidth,pp.displayHeight,this.full.step.width),null,op)}catch(gp){this.fail(gp)}}offerEncoded(pp,op,gp,Zp){if(this.due(gp))try{this.start(pp,op.slice(0),Zp)}catch(Tp){this.fail(Tp)}}due(pp){return!(this.failed||this.encoding||pp-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=pp,!0)}start(pp,op,gp){const Zp=qp(pp,pp.width,pp.height,this.small.step.width);this.encoding=!0,this.encode(pp,op,Zp,gp).finally((()=>{this.encoding=!1}))}async encode(pp,op,gp,Zp){try{const[Tp,zp]=await Promise.all([null!==op&&void 0!==op?op:this.encodeFull(pp),gp.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(zp.size);const Op=zp.size<=8192?await zp.arrayBuffer():null;this.post({type:"still",bytes:Tp,small:Op,atMs:Zp},null===Op?[Tp]:[Tp,Op])}catch(Tp){this.fail(Tp)}}async encodeFull(pp){const op=await pp.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(op.size),op.arrayBuffer()}fail(pp){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",pp)}}function qp(pp,op,gp,Zp){const Tp=Math.min(Zp,op),zp=Math.max(1,Math.round(gp*Tp/op)),Op=new OffscreenCanvas(Tp,zp),Dp=Op.getContext("2d");if(null===Dp)throw new Error("no 2D context");return Dp.drawImage(pp,0,0,Tp,zp),Op}class Cp{constructor(pp,op){this.plan=pp,this.post=op,this.ladder=lp(),this.clock=new zp,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new jp(op)}handleFrame(pp,op,gp){if(this.clock.noteArrival(op/1e3),this.stopped||this.encoding||this.hidden)return void pp.close();const Zp=this.clock.recordingMs(op),Tp=this.pack,zp=null===Tp||this.endsPack(Tp,Zp)?this.ladder.step.width:Tp.maxWidth;let Op;try{if(Op=qp(pp,pp.width,pp.height,zp),function(pp){const op=qp(pp,pp.width,pp.height,16),gp=op.getContext("2d");if(null===gp)return!1;const{data:Zp}=gp.getImageData(0,0,op.width,op.height);for(let Tp=0;Tp<Zp.length;Tp+=4)if(0!==Zp[Tp]||0!==Zp[Tp+1]||0!==Zp[Tp+2])return!1;return!0}(Op))return void(null!==Tp&&this.endsPack(Tp,Zp)&&this.flush())}catch(Dp){return void this.fail(Dp)}finally{pp.close()}this.encoding=!0,this.encode(Op,{atMs:Zp,timestampUs:op,maxWidth:zp,generation:this.generation},gp).finally((()=>{this.encoding=!1}))}setHidden(pp){this.hidden=pp,pp&&this.flush()}flush(){this.generation++;const pp=this.pack;if(this.pack=null,null===pp||0===pp.frames.length)return;const op=this.nextJournalId++,gp=ap(pp.frames);this.post({type:"videoSegmentOpened",journalId:op}),this.post({type:"videoPart",journalId:op,index:0,bytes:gp,meta:{startMs:pp.startMs,endMs:pp.lastMs+pp.frameMs,width:pp.width,height:pp.height,codec:"jpeg"},completeUntilUs:pp.lastUs,completeUntilIndex:null},[gp]),this.post({type:"videoSegmentClosed",journalId:op,parts:1})}endsPack(pp,op){return op-pp.startMs>=this.plan.segmentDurationMs||pp.frames.length>=this.plan.maxFrames}async encode(pp,op,gp){try{const Zp=await pp.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});op.maxWidth===this.ladder.step.width&&this.ladder.record(Zp.size);const Tp=await Zp.arrayBuffer();if(this.stopped)return;null===gp||this.hidden||op.generation!==this.generation?null===gp&&null!==this.pack&&this.endsPack(this.pack,op.atMs)&&this.flush():this.add(Tp,op,gp,pp),this.still.offerEncoded(pp,Tp,op.timestampUs,op.atMs)}catch(Zp){this.fail(Zp)}}add(pp,op,gp,Zp){var Tp;let{atMs:zp,timestampUs:Op,maxWidth:ap}=op;const Bp=Dp(pp.byteLength),Ip=this.pack;if(null!==Ip&&(Ip.width!==Zp.width||Ip.height!==Zp.height||this.endsPack(Ip,zp)||Ip.bytes+Bp>this.plan.maxBytes)&&this.flush(),9+Bp>this.plan.maxBytes)return;const lp=null!==(Tp=this.pack)&&void 0!==Tp?Tp:{startMs:zp,lastMs:zp,lastUs:Op,frameMs:0,maxWidth:ap,width:Zp.width,height:Zp.height,bytes:9,frames:[]};lp.frames.push({offsetMs:zp-lp.startMs,bytes:pp}),lp.bytes+=Bp,lp.lastMs=zp,lp.lastUs=Op,lp.frameMs=1e3/gp,this.pack=lp}fail(pp){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${pp instanceof Error?pp.message:String(pp)}`}))}}const ip="bloxdSessionReplayTails";const Up=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function rp(pp){return new Promise(((op,gp)=>{pp.onsuccess=()=>{op(pp.result)},pp.onerror=()=>{gp(pp.error)}}))}function dp(pp){return new Promise(((op,gp)=>{pp.oncomplete=()=>{op()},pp.onerror=()=>{gp(pp.error)},pp.onabort=()=>{var op;gp(null!==(op=pp.error)&&void 0!==op?op:new Error("IndexedDB transaction aborted"))}}))}function Vp(pp){return IDBKeyRange.bound([pp],[pp,[]])}function vp(pp,op){return IDBKeyRange.bound([pp,op],[pp,op,[]])}class Sp{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(pp){this.write(["recordings"],(op=>{op.objectStore("recordings").put(pp)}))}putVideoSequence(pp,op,gp){this.write(["recordings","videoSequences"],(Zp=>{Zp.objectStore("recordings").put(pp),Zp.objectStore("videoSequences").put({recordingId:pp.recordingId,segmentId:op,sequence:gp})}))}appendVideo(pp,op){this.write(["videoHeaders","videoChunks"],(gp=>{gp.objectStore("videoHeaders").put(pp);const Zp=gp.objectStore("videoChunks");for(const pp of op)Zp.put(pp)}))}putVideoProgress(pp,op){this.write(["videoProgress","videoChunks"],(gp=>{if(gp.objectStore("videoProgress").put(pp),op>0){const{recordingId:Zp,segmentId:Tp}=pp;gp.objectStore("videoChunks").delete(IDBKeyRange.bound([Zp,Tp,0],[Zp,Tp,op],!1,!0))}}))}removeVideoChunks(pp,op){this.write(["videoChunks"],(gp=>{gp.objectStore("videoChunks").delete(vp(pp,op))}))}removeVideo(pp,op){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(gp=>{gp.objectStore("videoHeaders").delete([pp,op]),gp.objectStore("videoChunks").delete(vp(pp,op)),gp.objectStore("videoSequences").delete([pp,op]),gp.objectStore("videoProgress").delete([pp,op])}))}putTelemetry(pp){this.write(["telemetry"],(op=>{op.objectStore("telemetry").put(pp)}))}removeTelemetry(pp,op){this.write(["telemetry"],(gp=>{gp.objectStore("telemetry").delete([pp,op])}))}putDom(pp){this.write(["dom"],(op=>{op.objectStore("dom").put(pp)}))}queueDom(pp,op,gp){this.write(["recordings","dom","domTail"],(Zp=>{Zp.objectStore("recordings").put(pp),Zp.objectStore("dom").put(op),Zp.objectStore("domTail").delete(vp(op.recordingId,gp))}),(Zp=>{console.warn(`Session replay couldn\'t journal page recording chunk ${op.sequence}; a closing tab may lose it.`,Zp),this.write(["recordings","domTail"],(Zp=>{Zp.objectStore("recordings").put(pp),Zp.objectStore("domTail").delete(vp(op.recordingId,gp))}))}))}putDomTail(pp){this.tailRecordings.add(pp.recordingId),this.write(["domTail"],(op=>{op.objectStore("domTail").put(pp)}))}removeDomTail(pp,op){this.write(["domTail"],(gp=>{gp.objectStore("domTail").delete(vp(pp,op))}))}removeDom(pp,op){this.write(["dom"],(gp=>{gp.objectStore("dom").delete([pp,op])}))}putTimeline(pp){this.write(["timeline"],(op=>{op.objectStore("timeline").put(pp)}))}removeTimeline(pp,op){0!==op.length&&this.write(["timeline"],(gp=>{const Zp=gp.objectStore("timeline");for(const Tp of op)Zp.delete([pp,Tp])}))}async listRecordings(){const pp=await this.open();return await rp(pp.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(pp){const op=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),gp=Vp(pp.recordingId),Zp=pp=>rp(op.objectStore(pp).getAll(gp)),[Tp,zp,Op,Dp,ap,Bp,Ip,lp]=await Promise.all([Zp("videoHeaders"),Zp("videoChunks"),Zp("videoSequences"),Zp("videoProgress"),Zp("telemetry"),Zp("dom"),Zp("domTail"),Zp("timeline")]);return{recording:pp,telemetry:ap,dom:Bp,domTails:Ip,timeline:lp,video:Tp.map((pp=>{var op,gp,Zp;return{header:pp,sequence:null!==(op=null===(gp=Op.find((op=>op.segmentId===pp.segmentId)))||void 0===gp?void 0:gp.sequence)&&void 0!==op?op:null,progress:null!==(Zp=Dp.find((op=>op.segmentId===pp.segmentId)))&&void 0!==Zp?Zp:null,chunks:zp.filter((op=>op.segmentId===pp.segmentId))}}))}}async deleteRecording(pp){const op=(await this.open()).transaction([...Up],"readwrite");op.objectStore("recordings").delete(pp);for(const gp of Up.slice(1))op.objectStore(gp).delete(Vp(pp));await dp(op)}async forgetSent(pp,op){const gp=(await this.open()).transaction([...Up],"readwrite"),{recordingId:Zp}=pp;gp.objectStore("recordings").put(pp);for(const Tp of op.videoSegmentIds)gp.objectStore("videoHeaders").delete([Zp,Tp]),gp.objectStore("videoChunks").delete(vp(Zp,Tp)),gp.objectStore("videoSequences").delete([Zp,Tp]),gp.objectStore("videoProgress").delete([Zp,Tp]);for(const Tp of op.telemetrySequences)gp.objectStore("telemetry").delete([Zp,Tp]);for(const Tp of op.domSequences)gp.objectStore("dom").delete([Zp,Tp]);for(const Tp of op.domTailChunks)gp.objectStore("domTail").delete(vp(Zp,Tp));for(const Tp of op.timelineUuids)gp.objectStore("timeline").delete([Zp,Tp]);await dp(gp)}write(pp,op){let gp=arguments.length>2&&void 0!==arguments[2]?arguments[2]:pp=>{this.fail(pp)};if(this.failed)return;const Zp=Zp=>{try{var Tp;const zp=Zp.transaction(pp,"readwrite");op(zp),null===(Tp=zp.commit)||void 0===Tp||Tp.call(zp),dp(zp).catch(gp)}catch(zp){gp(zp)}};null===this.db?this.open().then(Zp,(pp=>{this.fail(pp)})):Zp(this.db)}fail(pp){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",pp),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const pp=pp=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",pp)};try{const op=this.db.transaction(["domTail"],"readwrite");for(const pp of this.tailRecordings)op.objectStore("domTail").delete(Vp(pp));dp(op).catch(pp)}catch(op){pp(op)}}open(){return this.opening??=new Promise(((pp,op)=>{const gp=indexedDB.open(ip,5);gp.onupgradeneeded=pp=>{const op=gp.result;pp.oldVersion<1&&(op.createObjectStore("recordings",{keyPath:"recordingId"}),op.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),op.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),op.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),op.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),pp.oldVersion<2&&op.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),pp.oldVersion<3&&op.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),pp.oldVersion<4&&op.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),op.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let Zp=!1;gp.onblocked=()=>{Zp=!0,op(new Error("An older tab holds the upload journal at an earlier version"))},gp.onsuccess=()=>{Zp?gp.result.close():(this.db=gp.result,this.db.onversionchange=()=>{var pp;this.dropTails(),null===(pp=this.db)||void 0===pp||pp.close(),this.db=null,this.opening=null},pp(gp.result))},gp.onerror=()=>{op(gp.error)}})),this.opening}}const Rp=.56,Fp=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:Rp},{fpsScale:.5,areaScale:Rp},{fpsScale:1/3,areaScale:Rp},{fpsScale:1/6,areaScale:Rp},{fpsScale:0,areaScale:Rp}];function Ap(pp,op){const{maxFps:gp,maxMacroblocks:Zp}=pp;return{maxFps:Math.max(Math.min(2,gp),Math.round(gp*op.fpsScale)),maxMacroblocks:Math.max(Math.min(510,Zp),Math.floor(Zp*op.areaScale))}}class yp{constructor(){let pp=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Fp.length-1;this.lowestLevel=pp,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return Fp[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(pp){this.firstSampleMs??=pp.nowMs;const op=null!==pp.pingMs&&pp.pingMs>300,gp=pp.nowMs-this.firstSampleMs>=3e4;gp&&(null!==pp.gameFps&&pp.gameFps<24||op)?this.gameStrugglingSinceMs??=pp.nowMs:this.gameStrugglingSinceMs=null,gp&&pp.encoderBackpressureDrops>0?this.backpressureSinceMs??=pp.nowMs:this.backpressureSinceMs=null;const Zp=null!==this.backpressureSinceMs&&pp.nowMs-this.backpressureSinceMs>=3e3,Tp=Zp||null!==this.gameStrugglingSinceMs&&pp.nowMs-this.gameStrugglingSinceMs>=1e4,zp=this.steppedDownForGameFps?45:24,Op=0===pp.encoderBackpressureDrops&&!op&&(null===pp.gameFps||pp.gameFps>=zp);return Tp?(this.healthySinceMs=null,this.level<this.lowestLevel&&pp.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=pp.nowMs,this.lastChangeReason=Zp?"encoderBackpressure":op?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):Op&&0!==this.level?(this.healthySinceMs??=pp.nowMs,pp.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=pp.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function sp(pp,op){return pp.width===op.width&&pp.height===op.height}function Jp(pp){return Math.max(2,2*Math.floor(pp/2))}function Lp(pp){return Math.ceil(pp.width/16)*Math.ceil(pp.height/16)}function kp(pp,op,gp){const Zp=pp.bitrate*Lp(op)/pp.maxMacroblocks;return gp*Math.min(pp.bitrate,Math.max(pp.minBitrate,Zp/gp))}class Mp{constructor(pp){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/pp}setMaxFps(pp){const op=1e3/pp;this.nextDueMs+=op-this.intervalMs,this.intervalMs=op}shouldKeep(pp){return!(pp<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=pp-this.nextDueMs>this.intervalMs?pp+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const np=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],Xp=["variable","constant"],mp=["realtime","quality"],Wp=["quality","realtime"];class cp{constructor(){this.canvas=null,this.context=null}scale(pp,op){if(pp.displayWidth===op.width&&pp.displayHeight===op.height)return pp;return this.contextFor(op).drawImage(pp,0,0,op.width,op.height),new VideoFrame(this.canvas,{timestamp:pp.timestamp,alpha:"discard"})}contextFor(pp){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(pp.width,pp.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===pp.width&&this.canvas.height===pp.height||(this.canvas.width=pp.width,this.canvas.height=pp.height),this.context}}function Gp(pp){if(!pp)throw new Error("Assertion failed.")}const wp=Math.PI/180,Pp=(Math.PI,[1,0,0,0,1,0,0,0,1]),Hp=pp=>{const op=pp*wp,gp=Math.round(Math.cos(op)),Zp=Math.round(Math.sin(op));return[gp,Zp,0,-Zp,gp,0,0,0,1]},Yp=(pp,op)=>[1,0,0,0,1,0,pp,op,1],xp=(pp,op)=>{const gp=new Array(9);for(let Zp=0;Zp<3;Zp++)for(let Tp=0;Tp<3;Tp++)gp[3*Zp+Tp]=pp[3*Zp]*op[Tp]+pp[3*Zp+1]*op[3+Tp]+pp[3*Zp+2]*op[6+Tp];return gp},Qp=pp=>pp&&pp[pp.length-1],Ep=pp=>pp>=0&&pp<2**32,hp=pp=>{let op=0;for(;0===pp.readBits(1)&&op<32;)op++;if(op>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<op)-1+pp.readBits(op)},tp=pp=>{const op=hp(pp);return 0===(1&op)?-(op>>1):op+1>>1},ep=pp=>pp.constructor===Uint8Array?pp:ArrayBuffer.isView(pp)?new Uint8Array(pp.buffer,pp.byteOffset,pp.byteLength):new Uint8Array(pp),fp=pp=>pp.constructor===DataView?pp:ArrayBuffer.isView(pp)?new DataView(pp.buffer,pp.byteOffset,pp.byteLength):new DataView(pp),Kp="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let pp=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const op=new Uint8Array(3*pp.length);let gp=0;for(let Zp=0;Zp<pp.length;Zp++){let Tp=pp.charCodeAt(Zp);if(Tp<128)op[gp++]=Tp;else if(Tp<2048)op[gp++]=192|Tp>>6,op[gp++]=128|63&Tp;else if(Tp<55296||Tp>57343)op[gp++]=224|Tp>>12,op[gp++]=128|Tp>>6&63,op[gp++]=128|63&Tp;else{const zp=Zp+1<pp.length?pp.charCodeAt(Zp+1):0;Tp<56320&&zp>=56320&&zp<=57343?(Tp=65536+(Tp-55296<<10)+(zp-56320),Zp++,op[gp++]=240|Tp>>18,op[gp++]=128|Tp>>12&63,op[gp++]=128|Tp>>6&63,op[gp++]=128|63&Tp):(op[gp++]=239,op[gp++]=191,op[gp++]=189)}}return op.slice(0,gp)}},Np=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new Kp),po={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},oo={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},go={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Zo=pp=>!pp||null==pp.primaries&&null==pp.transfer&&null==pp.matrix&&null==pp.fullRange,To=pp=>pp instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&pp instanceof SharedArrayBuffer||ArrayBuffer.isView(pp);class zo{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let pp;const op=new Promise((op=>{let gp=!1;pp=()=>{gp||(op(),this.pending--,gp=!0)}})),gp=this.currentPromise;return this.currentPromise=op,this.pending++,await gp,pp}}const Oo=()=>{let pp,op;return{promise:new Promise(((gp,Zp)=>{pp=gp,op=Zp})),resolve:pp,reject:op}},Do=pp=>{throw new Error(`Unexpected value: ${pp}`)},ao=(pp,op,gp,Zp)=>{gp>>>=0,gp&=16777215,Zp?(pp.setUint8(op,255&gp),pp.setUint8(op+1,gp>>>8&255),pp.setUint8(op+2,gp>>>16&255)):(pp.setUint8(op,gp>>>16&255),pp.setUint8(op+1,gp>>>8&255),pp.setUint8(op+2,255&gp))},Bo="und",Io=pp=>{let op=0;for(;0!==pp;)pp&=pp-1,op++;return op},bo=/^[a-z]{3}$/,jo=1e6*(1+Number.EPSILON);const qo=(async()=>{})().constructor,Co=pp=>pp instanceof qo||pp instanceof Promise||"function"===typeof pp?.then,io=function*(pp){for(const op in pp){const gp=pp[op];void 0!==gp&&(yield{key:op,value:gp})}},Uo=pp=>"number"===typeof pp&&!Number.isNaN(pp),ro=pp=>{Gp(Number.isInteger(pp.num)),Gp(Number.isInteger(pp.den)),Gp(0!==pp.den);let op=Math.abs(pp.num),gp=Math.abs(pp.den);for(;0!==gp;){const pp=op%gp;op=gp,gp=pp}const Zp=op||1;return{num:pp.num/Zp,den:pp.den/Zp}};new Map,new Map;const Vo=pp=>Array.isArray(pp)?pp:[pp];class vo{constructor(){this._listeners=new Map}on(pp,op,gp){this._listeners.has(pp)||this._listeners.set(pp,new Set);const Zp={Il:op,once:gp?.once??!1};return this._listeners.get(pp).add(Zp),()=>{this._listeners.get(pp)?.delete(Zp)}}_emit(){for(var pp=arguments.length,op=new Array(pp),gp=0;gp<pp;gp++)op[gp]=arguments[gp];const[Zp,Tp]=op,zp=this._listeners.get(Zp);if(zp)for(const Dp of zp){try{Dp.Il(Tp)}catch(Op){console.error(Op)}Dp.once&&zp.delete(Dp)}}}const So=pp=>null!==pp&&"object"===typeof pp&&Object.getPrototypeOf(pp)===Object.prototype&&Object.values(pp).every((pp=>"string"===typeof pp));class Ro{constructor(pp,op){if(this.data=pp,this.mimeType=op,!(pp instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof op)throw new TypeError("mimeType must be a string.")}}class Fo{constructor(pp,op,gp,Zp){if(this.data=pp,this.mimeType=op,this.name=gp,this.description=Zp,!(pp instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==op&&"string"!==typeof op)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==gp&&"string"!==typeof gp)throw new TypeError("name, when provided, must be a string.");if(void 0!==Zp&&"string"!==typeof Zp)throw new TypeError("description, when provided, must be a string.")}}class Ao{constructor(pp){this.bytes=pp,this.pos=0}seekToByte(pp){this.pos=8*pp}readBit(){const pp=Math.floor(this.pos/8),op=this.bytes[pp]??0,gp=7-(7&this.pos),Zp=(op&1<<gp)>>gp;return this.pos++,Zp}readBits(pp){if(1===pp)return this.readBit();let op=0;for(let gp=0;gp<pp;gp++)op<<=1,op|=this.readBit();return op}writeBits(pp,op){const gp=this.pos+pp;for(let Zp=this.pos;Zp<gp;Zp++){const pp=Math.floor(Zp/8);let Tp=this.bytes[pp];const zp=7-(7&Zp);Tp&=~(1<<zp),Tp|=(op&1<<gp-Zp-1)>>gp-Zp-1<<zp,this.bytes[pp]=Tp}this.pos=gp}copyBits(pp,op){let gp=0;for(;gp<pp-7;gp+=8)this.writeBits(8,op.readBits(8));const Zp=pp-gp;Zp>0&&this.writeBits(Zp,op.readBits(Zp))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const pp=this.pos/8,op=this.bytes[pp]??0;return this.pos+=8,op}skipBits(pp){this.pos+=pp}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const pp=new Ao(this.bytes);return pp.pos=this.pos,pp}}const yo=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],so=[-1,1,2,3,4,5,6,8],Jo=pp=>{const op=5===pp.objectType||29===pp.objectType,gp=29===pp.objectType,Zp=op?pp.outputSampleRate/2:pp.outputSampleRate,Tp=gp?1:pp.outputNumberOfChannels,zp=so.indexOf(Tp);if(-1===zp)throw new TypeError(`Unsupported number of channels: ${pp.outputNumberOfChannels}`);let Op=16;pp.objectType>=32&&(Op+=6),15===Mo(Zp)&&(Op+=24),op&&(Op+=9,15===Mo(pp.outputSampleRate)&&(Op+=24));const Dp=Math.ceil(Op/8),ap=new Uint8Array(Dp),Bp=new Ao(ap);return Lo(Bp,pp.objectType),ko(Bp,Zp),Bp.writeBits(4,zp),op&&(ko(Bp,pp.outputSampleRate),Lo(Bp,2)),Bp.writeBits(3,0),ap},Lo=(pp,op)=>{op<32?pp.writeBits(5,op):(pp.writeBits(5,31),pp.writeBits(6,op-32))},ko=(pp,op)=>{const gp=Mo(op);pp.writeBits(4,gp),15===gp&&pp.writeBits(24,op)},Mo=pp=>{const op=yo.indexOf(pp);return-1===op?15:op};var no;!function(pp){pp[pp.Silent=0]="Silent",pp[pp.Errors=1]="Errors",pp[pp.Warnings=2]="Warnings",pp[pp.Info=3]="Info"}(no||(no={}));class Xo{constructor(){}static get level(){return Xo._level}static set level(pp){if(pp!==no.Silent&&pp!==no.Errors&&pp!==no.Warnings&&pp!==no.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");Xo._level=pp}static get _emitter(){return Xo._emitterInstance??=new vo}static on(pp,op,gp){return Xo._emitter.on(pp,op,gp)}static _error(){for(var pp=arguments.length,op=new Array(pp),gp=0;gp<pp;gp++)op[gp]=arguments[gp];Xo._emitter._emit("error",op),Xo._level>=no.Errors&&console.error(...op)}static _warn(){for(var pp=arguments.length,op=new Array(pp),gp=0;gp<pp;gp++)op[gp]=arguments[gp];Xo._emitter._emit("warn",op),Xo._level>=no.Warnings&&console.warn(...op)}static _info(){for(var pp=arguments.length,op=new Array(pp),gp=0;gp<pp;gp++)op[gp]=arguments[gp];Xo._emitter._emit("info",op),Xo._level>=no.Info&&console.info(...op)}}Xo._level=no.Info,Xo._emitterInstance=null;const mo=[48e3,44100,32e3],Wo=[24e3,22050,16e3],co="Mediabunny v1.61.3";var Go,wo;!function(pp){pp[pp.NON_IDR_SLICE=1]="NON_IDR_SLICE",pp[pp.SLICE_DPA=2]="SLICE_DPA",pp[pp.SLICE_DPB=3]="SLICE_DPB",pp[pp.SLICE_DPC=4]="SLICE_DPC",pp[pp.IDR=5]="IDR",pp[pp.SEI=6]="SEI",pp[pp.SPS=7]="SPS",pp[pp.PPS=8]="PPS",pp[pp.AUD=9]="AUD",pp[pp.SPS_EXT=13]="SPS_EXT"}(Go||(Go={})),function(pp){pp[pp.RASL_N=8]="RASL_N",pp[pp.RASL_R=9]="RASL_R",pp[pp.BLA_W_LP=16]="BLA_W_LP",pp[pp.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",pp[pp.VPS_NUT=32]="VPS_NUT",pp[pp.SPS_NUT=33]="SPS_NUT",pp[pp.PPS_NUT=34]="PPS_NUT",pp[pp.AUD_NUT=35]="AUD_NUT",pp[pp.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",pp[pp.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(wo||(wo={}));const Po=function*(pp){let op=0,gp=-1;for(;op<pp.length-2;){const Zp=pp.indexOf(0,op);if(-1===Zp||Zp>=pp.length-2)break;op=Zp;let Tp=0;op+3<pp.length&&0===pp[op+1]&&0===pp[op+2]&&1===pp[op+3]?Tp=4:0===pp[op+1]&&1===pp[op+2]&&(Tp=3),0!==Tp?(-1!==gp&&op>gp&&(yield{offset:gp,length:op-gp}),gp=op+Tp,op=gp):op++}-1!==gp&&gp<pp.length&&(yield{offset:gp,length:pp.length-gp})},Ho=pp=>31&pp,uo=pp=>{const op=[],gp=pp.length;for(let Zp=0;Zp<gp;Zp++)Zp+2<gp&&0===pp[Zp]&&0===pp[Zp+1]&&3===pp[Zp+2]?(op.push(0,0),Zp+=2):op.push(pp[Zp]);return new Uint8Array(op)},Yo=(new Uint8Array([0,0,0,1]),(pp,op)=>{const gp=pp.reduce(((pp,gp)=>pp+op+gp.byteLength),0),Zp=new Uint8Array(gp);let Tp=0;for(const zp of pp){const pp=new DataView(Zp.buffer,Zp.byteOffset,Zp.byteLength);switch(op){case 1:pp.setUint8(Tp,zp.byteLength);break;case 2:pp.setUint16(Tp,zp.byteLength,!1);break;case 3:ao(pp,Tp,zp.byteLength,!1);break;case 4:pp.setUint32(Tp,zp.byteLength,!1)}Tp+=op,Zp.set(zp,Tp),Tp+=zp.byteLength}return Zp}),xo=pp=>{try{const op=[],gp=[],Zp=[];for(const Dp of Po(pp)){const Tp=pp.subarray(Dp.offset,Dp.offset+Dp.length),zp=Ho(Tp[0]);zp===Go.SPS?op.push(Tp):zp===Go.PPS?gp.push(Tp):zp===Go.SPS_EXT&&Zp.push(Tp)}if(0===op.length)return null;if(0===gp.length)return null;const Tp=op[0],zp=Eo(Tp);Gp(null!==zp);const Op=100===zp.profileIdc||110===zp.profileIdc||122===zp.profileIdc||144===zp.profileIdc;return{configurationVersion:1,avcProfileIndication:zp.profileIdc,profileCompatibility:zp.constraintFlags,avcLevelIndication:zp.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:op,pictureParameterSets:gp,chromaFormat:Op?zp.chromaFormatIdc:null,bitDepthLumaMinus8:Op?zp.bitDepthLumaMinus8:null,bitDepthChromaMinus8:Op?zp.bitDepthChromaMinus8:null,sequenceParameterSetExt:Op?Zp:null}}catch(op){return Xo._error("Error building AVC Decoder Configuration Record:",op),null}},Qo={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},Eo=pp=>{try{const op=uo(pp),gp=new Ao(op);gp.skipBits(1),gp.skipBits(2);if(7!==gp.readBits(5))return null;const Zp=gp.readAlignedByte(),Tp=gp.readAlignedByte(),zp=gp.readAlignedByte();hp(gp);let Op=1,Dp=0,ap=0,Bp=0;if(100===Zp||110===Zp||122===Zp||244===Zp||44===Zp||83===Zp||86===Zp||118===Zp||128===Zp){Op=hp(gp),3===Op&&(Bp=gp.readBits(1)),Dp=hp(gp),ap=hp(gp),gp.skipBits(1);if(gp.readBits(1))for(let pp=0;pp<(3!==Op?8:12);pp++){if(gp.readBits(1)){const op=pp<6?16:64;let Zp=8,Tp=8;for(let pp=0;pp<op;pp++){if(0!==Tp){Tp=(Zp+tp(gp)+256)%256}Zp=0===Tp?Zp:Tp}}}}hp(gp);const Ip=hp(gp);if(0===Ip)hp(gp);else if(1===Ip){gp.skipBits(1),tp(gp),tp(gp);const pp=hp(gp);for(let op=0;op<pp;op++)tp(gp)}hp(gp),gp.skipBits(1);const lp=hp(gp),bp=hp(gp),jp=16*(lp+1),qp=16*(bp+1);let Cp=jp,ip=qp;const Up=gp.readBits(1);Up||gp.skipBits(1),gp.skipBits(1);if(gp.readBits(1)){const pp=hp(gp),op=hp(gp),Zp=hp(gp),Tp=hp(gp);let zp,Dp;if(0===(0===Bp?Op:0))zp=1,Dp=2-Up;else{zp=3===Op?1:2,Dp=(1===Op?2:1)*(2-Up)}Cp-=zp*(pp+op),ip-=Dp*(Zp+Tp)}let rp=2,dp=2,Vp=2,vp=0,Sp={num:1,den:1},Rp=null,Fp=null,Ap=null,yp=null;const sp=gp.pos;if(gp.readBits(1)){if(gp.readBits(1)){const pp=gp.readBits(8);if(255===pp)Sp={num:gp.readBits(16),den:gp.readBits(16)};else{const op=Qo[pp];op&&(Sp=op)}}gp.readBits(1)&&gp.skipBits(1);if(gp.readBits(1)){gp.skipBits(3),vp=gp.readBits(1);gp.readBits(1)&&(rp=gp.readBits(8),dp=gp.readBits(8),Vp=gp.readBits(8))}gp.readBits(1)&&(hp(gp),hp(gp));gp.readBits(1)&&(gp.skipBits(32),gp.skipBits(32),gp.skipBits(1));const pp=gp.readBits(1);pp&&ho(gp);const op=gp.readBits(1);op&&ho(gp),(pp||op)&&gp.skipBits(1),gp.skipBits(1),Ap=gp.pos,yp=gp.readBits(1),yp&&(gp.skipBits(1),hp(gp),hp(gp),hp(gp),hp(gp),Rp=hp(gp),Fp=hp(gp))}if(null===Rp){Gp(null===Fp);if(44!==Zp&&86!==Zp&&100!==Zp&&110!==Zp&&122!==Zp&&244!==Zp||!(16&Tp)){const pp=lp+1,op=(2-Up)*(bp+1),gp=Ag.find((pp=>pp.level>=zp))??Qp(Ag),Zp=Math.min(Math.floor(gp.maxDpbMbs/(pp*op)),16);Rp=Zp,Fp=Zp}else Rp=0,Fp=0}return Gp(null!==Fp),{emulationUnpreventedBytes:op,profileIdc:Zp,constraintFlags:Tp,levelIdc:zp,frameMbsOnlyFlag:Up,chromaFormatIdc:Op,bitDepthLumaMinus8:Dp,bitDepthChromaMinus8:ap,codedWidth:jp,codedHeight:qp,displayWidth:Cp,displayHeight:ip,pixelAspectRatio:Sp,colourPrimaries:rp,matrixCoefficients:Vp,transferCharacteristics:dp,fullRangeFlag:vp,numReorderFrames:Rp,maxDecFrameBuffering:Fp,vuiParametersFlagBitOffset:sp,bitstreamRestrictionFlagBitOffset:Ap,bitstreamRestrictionFlag:yp}}catch(op){return Xo._error("Error parsing AVC SPS:",op),null}},ho=pp=>{const op=hp(pp);pp.skipBits(4),pp.skipBits(4);for(let gp=0;gp<=op;gp++)hp(pp),hp(pp),pp.skipBits(1);pp.skipBits(5),pp.skipBits(5),pp.skipBits(5),pp.skipBits(5)},to=pp=>pp>>1&63,eo=pp=>{try{const op=[],gp=[],Zp=[],Tp=[];for(const ap of Po(pp)){const zp=pp.subarray(ap.offset,ap.offset+ap.length),Op=to(zp[0]);Op===wo.VPS_NUT?op.push(zp):Op===wo.SPS_NUT?gp.push(zp):Op===wo.PPS_NUT?Zp.push(zp):Op!==wo.PREFIX_SEI_NUT&&Op!==wo.SUFFIX_SEI_NUT||Tp.push(zp)}if(0===gp.length||0===Zp.length)return null;const zp=(pp=>{try{const op=new Ao(uo(pp));op.skipBits(16),op.readBits(4);const gp=op.readBits(3),Zp=op.readBits(1),{general_profile_space:Tp,general_tier_flag:zp,general_profile_idc:Op,general_profile_compatibility_flags:Dp,general_constraint_indicator_flags:ap,general_level_idc:Bp}=fo(op,gp);hp(op);const Ip=hp(op);let lp=0;3===Ip&&(lp=op.readBits(1));const bp=hp(op),jp=hp(op);let qp=bp,Cp=jp;if(op.readBits(1)){const pp=hp(op),gp=hp(op),Zp=hp(op),Tp=hp(op);let zp=1,Op=1;const Dp=0===lp?Ip:0;1===Dp?(zp=2,Op=2):2===Dp&&(zp=2,Op=1),qp-=(pp+gp)*zp,Cp-=(Zp+Tp)*Op}const ip=hp(op),Up=hp(op);hp(op);const rp=op.readBits(1);let dp=0;for(let pp=rp?0:gp;pp<=gp;pp++)hp(op),dp=hp(op),hp(op);hp(op),hp(op),hp(op),hp(op),hp(op),hp(op),op.readBits(1)&&op.readBits(1)&&Ko(op),op.skipBits(1),op.skipBits(1),op.readBits(1)&&(op.skipBits(4),op.skipBits(4),hp(op),hp(op),op.skipBits(1));const Vp=hp(op);if(No(op,Vp),op.readBits(1)){const pp=hp(op);for(let gp=0;gp<pp;gp++)hp(op),op.skipBits(1)}op.skipBits(1),op.skipBits(1);let vp=2,Sp=2,Rp=2,Fp=0,Ap=0,yp={num:1,den:1};if(op.readBits(1)){const pp=og(op,gp);yp=pp.pixelAspectRatio,vp=pp.colourPrimaries,Sp=pp.transferCharacteristics,Rp=pp.matrixCoefficients,Fp=pp.fullRangeFlag,Ap=pp.minSpatialSegmentationIdc}return{displayWidth:qp,displayHeight:Cp,pixelAspectRatio:yp,colourPrimaries:vp,transferCharacteristics:Sp,matrixCoefficients:Rp,fullRangeFlag:Fp,maxDecFrameBuffering:dp+1,spsMaxSubLayersMinus1:gp,spsTemporalIdNestingFlag:Zp,generalProfileSpace:Tp,generalTierFlag:zp,generalProfileIdc:Op,generalProfileCompatibilityFlags:Dp,generalConstraintIndicatorFlags:ap,generalLevelIdc:Bp,chromaFormatIdc:Ip,bitDepthLumaMinus8:ip,bitDepthChromaMinus8:Up,minSpatialSegmentationIdc:Ap}}catch(op){return Xo._error("Error parsing HEVC SPS:",op),null}})(gp[0]);if(!zp)return null;let Op=0;if(Zp.length>0){const pp=Zp[0],op=new Ao(uo(pp));op.skipBits(16),hp(op),hp(op),op.skipBits(1),op.skipBits(1),op.skipBits(3),op.skipBits(1),op.skipBits(1),hp(op),hp(op),tp(op),op.skipBits(1),op.skipBits(1),op.readBits(1)&&hp(op),tp(op),tp(op),op.skipBits(1),op.skipBits(1),op.skipBits(1),op.skipBits(1);const gp=op.readBits(1),Tp=op.readBits(1);Op=gp||Tp?gp&&!Tp?2:!gp&&Tp?3:0:0}const Dp=[...op.length?[{arrayCompleteness:1,nalUnitType:wo.VPS_NUT,nalUnits:op}]:[],...gp.length?[{arrayCompleteness:1,nalUnitType:wo.SPS_NUT,nalUnits:gp}]:[],...Zp.length?[{arrayCompleteness:1,nalUnitType:wo.PPS_NUT,nalUnits:Zp}]:[],...Tp.length?[{arrayCompleteness:1,nalUnitType:to(Tp[0][0]),nalUnits:Tp}]:[]];return{configurationVersion:1,generalProfileSpace:zp.generalProfileSpace,generalTierFlag:zp.generalTierFlag,generalProfileIdc:zp.generalProfileIdc,generalProfileCompatibilityFlags:zp.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:zp.generalConstraintIndicatorFlags,generalLevelIdc:zp.generalLevelIdc,minSpatialSegmentationIdc:zp.minSpatialSegmentationIdc,parallelismType:Op,chromaFormatIdc:zp.chromaFormatIdc,bitDepthLumaMinus8:zp.bitDepthLumaMinus8,bitDepthChromaMinus8:zp.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:zp.spsMaxSubLayersMinus1+1,temporalIdNested:zp.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:Dp}}catch(op){return Xo._error("Error building HEVC Decoder Configuration Record:",op),null}},fo=(pp,op)=>{const gp=pp.readBits(2),Zp=pp.readBits(1),Tp=pp.readBits(5);let zp=0;for(let Ip=0;Ip<32;Ip++)zp=zp<<1|pp.readBits(1);const Op=new Uint8Array(6);for(let Ip=0;Ip<6;Ip++)Op[Ip]=pp.readBits(8);const Dp=pp.readBits(8),ap=[],Bp=[];for(let Ip=0;Ip<op;Ip++)ap.push(pp.readBits(1)),Bp.push(pp.readBits(1));if(op>0)for(let Ip=op;Ip<8;Ip++)pp.skipBits(2);for(let Ip=0;Ip<op;Ip++)ap[Ip]&&pp.skipBits(88),Bp[Ip]&&pp.skipBits(8);return{general_profile_space:gp,general_tier_flag:Zp,general_profile_idc:Tp,general_profile_compatibility_flags:zp,general_constraint_indicator_flags:Op,general_level_idc:Dp}},Ko=pp=>{for(let op=0;op<4;op++)for(let gp=0;gp<(3===op?2:6);gp++){if(pp.readBits(1)){const gp=Math.min(64,1<<4+(op<<1));op>1&&tp(pp);for(let op=0;op<gp;op++)tp(pp)}else hp(pp)}},No=(pp,op)=>{const gp=[];for(let Zp=0;Zp<op;Zp++)gp[Zp]=pg(pp,Zp,op,gp)},pg=(pp,op,gp,Zp)=>{let Tp=0,zp=0,Op=0;if(0!==op&&(zp=pp.readBits(1)),zp){if(op===gp){Op=op-(hp(pp)+1)}else Op=op-1;pp.readBits(1),hp(pp);const zp=Zp[Op]??0;for(let op=0;op<=zp;op++){pp.readBits(1)||pp.readBits(1)}Tp=Zp[Op]}else{const op=hp(pp),gp=hp(pp);for(let Zp=0;Zp<op;Zp++)hp(pp),pp.readBits(1);for(let Zp=0;Zp<gp;Zp++)hp(pp),pp.readBits(1);Tp=op+gp}return Tp},og=(pp,op)=>{let gp=2,Zp=2,Tp=2,zp=0,Op=0,Dp={num:1,den:1};if(pp.readBits(1)){const op=pp.readBits(8);if(255===op)Dp={num:pp.readBits(16),den:pp.readBits(16)};else{const pp=Qo[op];pp&&(Dp=pp)}}return pp.readBits(1)&&pp.readBits(1),pp.readBits(1)&&(pp.readBits(3),zp=pp.readBits(1),pp.readBits(1)&&(gp=pp.readBits(8),Zp=pp.readBits(8),Tp=pp.readBits(8))),pp.readBits(1)&&(hp(pp),hp(pp)),pp.readBits(1),pp.readBits(1),pp.readBits(1),pp.readBits(1)&&(hp(pp),hp(pp),hp(pp),hp(pp)),pp.readBits(1)&&(pp.readBits(32),pp.readBits(32),pp.readBits(1)&&hp(pp),pp.readBits(1)&&gg(pp,!0,op)),pp.readBits(1)&&(pp.readBits(1),pp.readBits(1),pp.readBits(1),Op=hp(pp),hp(pp),hp(pp),hp(pp),hp(pp)),{pixelAspectRatio:Dp,colourPrimaries:gp,transferCharacteristics:Zp,matrixCoefficients:Tp,fullRangeFlag:zp,minSpatialSegmentationIdc:Op}},gg=(pp,op,gp)=>{let Zp=!1,Tp=!1,zp=!1;op&&(Zp=1===pp.readBits(1),Tp=1===pp.readBits(1),(Zp||Tp)&&(zp=1===pp.readBits(1),zp&&(pp.readBits(8),pp.readBits(5),pp.readBits(1),pp.readBits(5)),pp.readBits(4),pp.readBits(4),zp&&pp.readBits(4),pp.readBits(5),pp.readBits(5),pp.readBits(5)));for(let Op=0;Op<=gp;Op++){let op=!0;1===pp.readBits(1)||(op=1===pp.readBits(1));let gp=!1;op?hp(pp):gp=1===pp.readBits(1);let Op=1;if(!gp){Op=hp(pp)+1}Zp&&Zg(pp,Op,zp),Tp&&Zg(pp,Op,zp)}},Zg=(pp,op,gp)=>{for(let Zp=0;Zp<op;Zp++)hp(pp),hp(pp),gp&&(hp(pp),hp(pp)),pp.readBits(1)};var Tg;!function(pp){pp[pp.audAllowed=0]="audAllowed",pp[pp.beforeFirstVcl=1]="beforeFirstVcl",pp[pp.afterFirstVcl=2]="afterFirstVcl",pp[pp.eoBitstreamAllowed=3]="eoBitstreamAllowed",pp[pp.noMoreDataAllowed=4]="noMoreDataAllowed"}(Tg||(Tg={}));const zg=pp=>{const op=fp(pp),gp=op.getUint8(9),Zp=op.getUint16(10,!0),Tp=op.getUint32(12,!0),zp=op.getInt16(16,!0),Op=op.getUint8(18);let Dp=null;return Op&&(Dp=pp.subarray(19,21+gp)),{outputChannelCount:gp,preSkip:Zp,inputSampleRate:Tp,outputGain:zp,channelMappingFamily:Op,channelMappingTable:Dp}};var Og;!function(pp){pp[pp.STREAMINFO=0]="STREAMINFO",pp[pp.VORBIS_COMMENT=4]="VORBIS_COMMENT",pp[pp.PICTURE=6]="PICTURE"}(Og||(Og={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const Dg=[1,2,3,6],ag=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],Bg=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],Ig=[16,16,20,20,0,24,24,0],lg=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],bg=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],jg=[32e3,44100,48e3,0],qg=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Cg=[512,1024,2048,4096],ig=pp=>{const op=Ug(pp),gp=fp(pp);let Zp=op?4*Math.ceil(op.frameSize/4):0,Tp=null;for(;Zp+4<=pp.length&&1683496997===gp.getUint32(Zp);){const op=rg(pp.subarray(Zp));if(!op)break;Tp??=op,Zp+=op.frameSize}if(op)return{frameSize:Tp?Zp:op.frameSize,sampleRate:op.sampleRate,numberOfChannels:op.numberOfChannels,sampleCount:op.sampleCount,channelLayout:op.channelLayout,pcmResolution:op.pcmResolution,bitRate:op.bitRate,core:op,hasExtensions:null!==Tp};if(!Tp?.asset)return null;const{asset:zp}=Tp;return{frameSize:Zp,sampleRate:zp.sampleRate,numberOfChannels:zp.numberOfChannels,sampleCount:zp.sampleCount,channelLayout:zp.channelLayout,pcmResolution:zp.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},Ug=pp=>{if(pp.length<18)return null;if(127!==pp[0]||254!==pp[1]||128!==pp[2]||1!==pp[3])return null;const op=new Ao(pp);if(op.skipBits(32),op.skipBits(1),31!==op.readBits(5))return null;const gp=op.readBits(1),Zp=op.readBits(7)+1;if(Zp%8!==0)return null;const Tp=op.readBits(14)+1;if(Tp<96)return null;const zp=op.readBits(6);if(zp>=lg.length)return null;const Op=ag[op.readBits(4)];if(0===Op)return null;const Dp=Bg[op.readBits(5)];if(0!==op.readBits(1))return null;op.skipBits(4),op.skipBits(5);const ap=op.readBits(2);if(3===ap)return null;op.skipBits(1),gp&&op.skipBits(16),op.skipBits(7);const Bp=Ig[op.readBits(3)];if(0===Bp)return null;const Ip=0!==ap;return{frameSize:Tp,sampleRate:Op,numberOfChannels:lg[zp]+(Ip?1:0),sampleCount:32*Zp,channelLayout:bg[zp]|(Ip?8:0),amode:zp,lfePresent:Ip,bitRate:Dp,pcmResolution:Bp}},rg=pp=>{if(pp.length<10)return null;if(100!==pp[0]||88!==pp[1]||32!==pp[2]||37!==pp[3])return null;const op=new Ao(pp);op.skipBits(32),op.skipBits(8);const gp=op.readBits(2),Zp=op.readBits(1),Tp=8+4*Zp,zp=16+4*Zp;op.skipBits(Tp);const Op=op.readBits(zp)+1,Dp={frameSize:Op,asset:null};if(!op.readBits(1))return Dp;const ap=jg[op.readBits(2)],Bp=512*(op.readBits(3)+1);op.readBits(1)&&op.skipBits(36);const Ip=op.readBits(3)+1,lp=op.readBits(3)+1,bp=[];for(let Up=0;Up<Ip;Up++)bp.push(op.readBits(gp+1));for(const Up of bp)op.skipBits(8*Io(Up));if(op.readBits(1)){op.skipBits(2);const pp=op.readBits(2)+1<<2,gp=op.readBits(2)+1;op.skipBits(gp*pp)}for(let Up=0;Up<lp;Up++)op.skipBits(zp);op.skipBits(9),op.skipBits(3),op.readBits(1)&&op.skipBits(4),op.readBits(1)&&op.skipBits(24),op.readBits(1)&&op.skipBits(8*(op.readBits(10)+1));const jp=op.readBits(5)+1,qp=qg[op.readBits(4)],Cp=op.readBits(8)+1;let ip=0;if(op.readBits(1)&&(Cp>2&&op.skipBits(1),Cp>6&&op.skipBits(1),op.readBits(1))){const pp=op.readBits(2)+1<<2;ip=op.readBits(pp)}return 0===ap||op.getBitsLeft()<0?Dp:{frameSize:Op,asset:{sampleRate:qp,numberOfChannels:Cp,sampleCount:Math.round(Bp*qp/ap),channelLayout:ip,pcmResolution:jp}}},dg=pp=>{const op=new Uint8Array(20),gp=fp(op);gp.setUint32(0,pp.sampleRate),gp.setUint32(4,pp.bitRate),gp.setUint32(8,pp.bitRate),op[12]=pp.pcmResolution;const Zp=pp.core&&!pp.hasExtensions?1:0,Tp=new Ao(op);return Tp.seekToByte(13),Tp.writeBits(2,Math.max(Cg.indexOf(pp.sampleCount),0)),Tp.writeBits(5,Zp),Tp.writeBits(1,pp.core?.lfePresent?1:0),Tp.writeBits(6,pp.core?.amode??0),Tp.writeBits(14,pp.core?pp.core.frameSize-1:0),Tp.writeBits(1,0),Tp.writeBits(3,0),Tp.writeBits(16,pp.channelLayout),Tp.writeBits(1,0),Tp.writeBits(1,0),Tp.writeBits(1,0),Tp.writeBits(5,0),op},Vg=["avc","hevc","vp9","av1","vp8","prores"],vg=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],Sg=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],Rg=[...Sg,...vg],Fg=["webvtt"],Ag=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],yg=["ap4x","ap4h","apch","apcn","apcs","apco"],sg=["dtsc","dtsh","dtsl","dtse"],Jg=pp=>{const op=pp.split("."),gp=Number(op[1]),Zp=op[2],Tp=(gp<<5)+Number(Zp.slice(0,-1)),zp="H"===Zp.slice(-1)?1:0,Op=Number(op[3]);return[129,Tp,(zp<<7)+((8===Op?0:1)<<6)+((12===Op?1:0)<<5)+((op[4]?Number(op[4]):0)<<4)+((op[5]?Number(op[5][0]):1)<<3)+((op[5]?Number(op[5][1]):1)<<2)+(op[5]?Number(op[5][2]):0),0]},Lg=/^pcm-([usf])(\\d+)(be)?$/,kg=pp=>{if(Gp(vg.includes(pp)),"ulaw"===pp)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===pp)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const op=Lg.exec(pp);let gp;Gp(op),gp="u"===op[1]?"unsigned":"s"===op[1]?"signed":"float";return{dataType:gp,sampleSize:Number(op[2])/8,littleEndian:"be"!==op[3],silentValue:"pcm-u8"===pp?128:0}},Mg=pp=>pp.startsWith("avc1")||pp.startsWith("avc3")?"avc":pp.startsWith("hev1")||pp.startsWith("hvc1")?"hevc":"vp8"===pp?"vp8":pp.startsWith("vp09")?"vp9":pp.startsWith("av01")?"av1":yg.includes(pp)?"prores":"mp3"===pp||"mp4a.69"===pp||"mp4a.6B"===pp||"mp4a.6b"===pp||"mp4a.40.34"===pp?"mp3":pp.startsWith("mp4a.40.")||"mp4a.67"===pp?"aac":"opus"===pp||"Opus"===pp?"opus":"vorbis"===pp?"vorbis":"flac"===pp?"flac":"ac-3"===pp||"ac3"===pp?"ac3":"ec-3"===pp||"eac3"===pp?"eac3":sg.includes(pp)?"dts":"ulaw"===pp?"ulaw":"alaw"===pp?"alaw":Lg.test(pp)?pp:"webvtt"===pp?"webvtt":null,ng=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...yg],Xg=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,mg=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,Wg=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,cg=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,Gg=(pp,op)=>{if(!pp)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof pp)throw new TypeError("Video chunk metadata must be an object.");if(!pp.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof pp.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof pp.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!ng.some((op=>pp.decoderConfig.codec.startsWith(op))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(pp.decoderConfig.codedWidth)||pp.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(pp.decoderConfig.codedHeight)||pp.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==pp.decoderConfig.displayAspectWidth&&(!Number.isInteger(pp.decoderConfig.displayAspectWidth)||pp.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==pp.decoderConfig.displayAspectHeight&&(!Number.isInteger(pp.decoderConfig.displayAspectHeight)||pp.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==pp.decoderConfig.displayAspectWidth!==(void 0!==pp.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==pp.decoderConfig.description&&!To(pp.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==pp.decoderConfig.colorSpace){const{colorSpace:op}=pp.decoderConfig;if("object"!==typeof op)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const gp=Object.keys(po);if(null!=op.primaries&&!gp.includes(op.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${gp.join(", ")}.`);const Zp=Object.keys(oo);if(null!=op.transfer&&!Zp.includes(op.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Zp.join(", ")}.`);const Tp=Object.keys(go);if(null!=op.matrix&&!Tp.includes(op.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Tp.join(", ")}.`);if(null!=op.fullRange&&"boolean"!==typeof op.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(pp.decoderConfig.codec.startsWith("avc1")||pp.decoderConfig.codec.startsWith("avc3")){if(!Xg.test(pp.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(pp.decoderConfig.codec.startsWith("hev1")||pp.decoderConfig.codec.startsWith("hvc1")){if(!mg.test(pp.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(pp.decoderConfig.codec.startsWith("vp8")){if("vp8"!==pp.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(pp.decoderConfig.codec.startsWith("vp09")){if(!Wg.test(pp.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(pp.decoderConfig.codec.startsWith("av01")){if(!cg.test(pp.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(yg.some((op=>pp.decoderConfig.codec.startsWith(op)))&&!yg.some((op=>pp.decoderConfig.codec===op)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${yg.join(", ")}.`);if(null!==op&&Mg(pp.decoderConfig.codec)!==op)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${pp.decoderConfig.codec}\' does not fit to the track codec \'${op}\'.`)},wg=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],Pg=(pp,op)=>{if(!pp)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof pp)throw new TypeError("Audio chunk metadata must be an object.");if(!pp.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof pp.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof pp.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!wg.some((op=>pp.decoderConfig.codec.startsWith(op))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(pp.decoderConfig.sampleRate)||pp.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(pp.decoderConfig.numberOfChannels)||pp.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==pp.decoderConfig.description&&!To(pp.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(pp.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==pp.decoderConfig.codec&&"mp4a.6B"!==pp.decoderConfig.codec&&"mp4a.6b"!==pp.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(pp.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(pp.decoderConfig.codec.startsWith("mp3")||pp.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==pp.decoderConfig.codec&&"mp4a.69"!==pp.decoderConfig.codec&&"mp4a.6B"!==pp.decoderConfig.codec&&"mp4a.6b"!==pp.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(pp.decoderConfig.codec.startsWith("opus")){if("opus"!==pp.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(pp.decoderConfig.description&&pp.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(pp.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==pp.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!pp.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(pp.decoderConfig.codec.startsWith("flac")){if("flac"!==pp.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const op=42;if(!pp.decoderConfig.description||pp.decoderConfig.description.byteLength<op)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(pp.decoderConfig.codec.startsWith("ac-3")||pp.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==pp.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(pp.decoderConfig.codec.startsWith("ec-3")||pp.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==pp.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(pp.decoderConfig.codec.startsWith("dts")){if(!sg.includes(pp.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${sg.join(", ")}.`)}else if((pp.decoderConfig.codec.startsWith("pcm")||pp.decoderConfig.codec.startsWith("ulaw")||pp.decoderConfig.codec.startsWith("alaw"))&&!vg.includes(pp.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${vg.join(", ")}).`);if(null!==op&&Mg(pp.decoderConfig.codec)!==op)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${pp.decoderConfig.codec}\' does not fit to the track codec \'${op}\'.`)},Hg=pp=>{if(!pp)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof pp)throw new TypeError("Subtitle metadata must be an object.");if(!pp.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof pp.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof pp.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var ug;!function(pp){pp[pp.FrameCount=1]="FrameCount",pp[pp.FileSize=2]="FileSize",pp[pp.Toc=4]="Toc"}(ug||(ug={}));class Yg{constructor(pp,op,gp,Zp,Tp){this.bytes=pp,this.view=op,this.offset=gp,this.start=Zp,this.end=Tp,this.bufferPos=Zp-gp}static tempFromBytes(pp){return new Yg(pp,fp(pp),0,0,pp.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(pp){this.bufferPos=pp-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(pp){this.bufferPos+=pp}slice(pp){let op=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-pp;if(pp<this.start||pp+op>this.end)throw new RangeError("Slicing outside of original slice.");return new Yg(this.bytes,this.view,this.offset,pp,pp+op)}}const xg=(pp,op)=>{if(pp.filePos<pp.start||pp.filePos+op>pp.end)throw new RangeError(`Tried reading [${pp.filePos}, ${pp.filePos+op}), but slice is [${pp.start}, ${pp.end}). This is likely an internal error, please report it alongside the file that caused it.`)},Qg=(pp,op)=>{xg(pp,op);const gp=pp.bytes.subarray(pp.bufferPos,pp.bufferPos+op);return pp.bufferPos+=op,gp};var Eg,hg;!function(pp){pp[pp.Unsynchronisation=128]="Unsynchronisation",pp[pp.ExtendedHeader=64]="ExtendedHeader",pp[pp.ExperimentalIndicator=32]="ExperimentalIndicator",pp[pp.Footer=16]="Footer"}(Eg||(Eg={})),function(pp){pp[pp.ISO_8859_1=0]="ISO_8859_1",pp[pp.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",pp[pp.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",pp[pp.UTF_8=3]="UTF_8"}(hg||(hg={}));class tg{constructor(pp){this.mutex=new zo,this.trackTimestampInfo=new WeakMap,this.output=pp}onTrackClose(pp){}validateTimestamp(pp,op,gp){let Zp=this.trackTimestampInfo.get(pp);if(Zp){if(gp&&(Zp.maxTimestampBeforeLastKeyPacket=Zp.maxTimestamp),null!==Zp.maxTimestampBeforeLastKeyPacket&&op<Zp.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${op}s, but largest timestamp is ${Zp.maxTimestampBeforeLastKeyPacket}s.`);Zp.maxTimestamp=Math.max(Zp.maxTimestamp,op)}else{if(!gp)throw new Error("First packet must be a key packet.");Zp={maxTimestamp:op,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(pp,Zp)}}}const eg=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const fg=pp=>{const op=Math.floor(pp/36e5),gp=Math.floor(pp%36e5/6e4),Zp=Math.floor(pp%6e4/1e3),Tp=pp%1e3;return op.toString().padStart(2,"0")+":"+gp.toString().padStart(2,"0")+":"+Zp.toString().padStart(2,"0")+"."+Tp.toString().padStart(3,"0")};class Kg{constructor(pp){this.writer=pp,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(pp){this.helperView.setUint32(0,pp,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(pp){this.helperView.setUint32(0,Math.floor(pp/2**32),!1),this.helperView.setUint32(4,pp,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(pp){for(let op=0;op<pp.length;op++)this.helperView.setUint8(op%8,pp.charCodeAt(op)),op%8===7&&this.writer.write(this.helper);pp.length%8!==0&&this.writer.write(this.helper.subarray(0,pp.length%8))}writeBox(pp){if(this.offsets.set(pp,this.writer.getPos()),pp.contents&&!pp.children)this.writeBoxHeader(pp,pp.size??pp.contents.byteLength+8),this.writer.write(pp.contents);else{const op=this.writer.getPos();if(this.writeBoxHeader(pp,0),pp.contents&&this.writer.write(pp.contents),pp.children)for(const Tp of pp.children)Tp&&this.writeBox(Tp);const gp=this.writer.getPos(),Zp=pp.size??gp-op;this.writer.seek(op),this.writeBoxHeader(pp,Zp),this.writer.seek(gp)}}writeBoxHeader(pp,op){this.writeU32(pp.largeSize?1:op),this.writeAscii(pp.type),pp.largeSize&&this.writeU64(op)}measureBoxHeader(pp){return 8+(pp.largeSize?8:0)}patchBox(pp){const op=this.offsets.get(pp);Gp(void 0!==op);const gp=this.writer.getPos();this.writer.seek(op),this.writeBox(pp),this.writer.seek(gp)}measureBox(pp){if(pp.contents&&!pp.children){return this.measureBoxHeader(pp)+pp.contents.byteLength}{let op=this.measureBoxHeader(pp);if(pp.contents&&(op+=pp.contents.byteLength),pp.children)for(const gp of pp.children)gp&&(op+=this.measureBox(gp));return op}}}const Ng=new Uint8Array(8),pZ=new DataView(Ng.buffer),oZ=pp=>[(pp%256+256)%256],gZ=pp=>(pZ.setUint16(0,pp,!1),[Ng[0],Ng[1]]),ZZ=pp=>(pZ.setInt16(0,pp,!1),[Ng[0],Ng[1]]),TZ=pp=>(pZ.setUint32(0,pp,!1),[Ng[1],Ng[2],Ng[3]]),zZ=pp=>(pZ.setUint32(0,pp,!1),[Ng[0],Ng[1],Ng[2],Ng[3]]),OZ=pp=>(pZ.setInt32(0,pp,!1),[Ng[0],Ng[1],Ng[2],Ng[3]]),DZ=pp=>(pZ.setUint32(0,Math.floor(pp/2**32),!1),pZ.setUint32(4,pp,!1),[Ng[0],Ng[1],Ng[2],Ng[3],Ng[4],Ng[5],Ng[6],Ng[7]]),aZ=pp=>(pZ.setInt32(0,Math.floor(pp/2**32),!1),pZ.setUint32(4,pp,!1),[Ng[0],Ng[1],Ng[2],Ng[3],Ng[4],Ng[5],Ng[6],Ng[7]]),BZ=pp=>(pZ.setInt16(0,256*pp,!1),[Ng[0],Ng[1]]),IZ=pp=>(pZ.setInt32(0,65536*pp,!1),[Ng[0],Ng[1],Ng[2],Ng[3]]),lZ=pp=>(pZ.setInt32(0,2**30*pp,!1),[Ng[0],Ng[1],Ng[2],Ng[3]]),bZ=(pp,op)=>{const gp=[];let Zp=pp;do{let pp=127&Zp;Zp>>=7,gp.length>0&&(pp|=128),gp.push(pp),void 0!==op&&op--}while(Zp>0||op);return gp.reverse()},jZ=function(pp){let op=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const gp=Array(pp.length).fill(null).map(((op,gp)=>pp.charCodeAt(gp)));return op&&gp.push(0),gp},qZ=pp=>[IZ(pp[0]),IZ(pp[1]),lZ(pp[2]),IZ(pp[3]),IZ(pp[4]),lZ(pp[5]),IZ(pp[6]),IZ(pp[7]),lZ(pp[8])],CZ=(pp,op,gp)=>({type:pp,contents:op&&new Uint8Array(op.flat(10)),children:gp}),iZ=(pp,op,gp,Zp,Tp)=>CZ(pp,[oZ(op),TZ(gp),Zp??[]],Tp),UZ=()=>CZ("styp",[jZ("iso5"),zZ(0),jZ("iso5"),jZ("iso6"),jZ("mp41"),jZ("cmfc"),jZ("dash")]),rZ=(pp,op)=>{const gp=Math.max(0,pp.minWrittenTimestamp);let Zp=Math.max(0,pp.maxWrittenEndTimestamp-gp);return Number.isFinite(Zp)||(Zp=0),iZ("sidx",1,0,[zZ(1),zZ(tT),DZ(fT(gp,tT)),DZ(0),gZ(0),gZ(1),zZ(2147483647&op),zZ(fT(Zp,tT)),zZ(0)])},dZ=pp=>({type:"mdat",largeSize:pp}),VZ=pp=>CZ("moov",void 0,[vZ(pp.creationTime,pp.trackDatas),...pp.trackDatas.map((op=>SZ(op,pp.creationTime))),pp.isFragmented?BT(pp.trackDatas):null,RT(pp)]),vZ=(pp,op)=>{const gp=Math.max(0,...op.map((pp=>Math.max(0,fT(KT(pp),tT)+fT(pp.startTimestampOffset??0,tT))))),Zp=Math.max(0,...op.map((pp=>pp.track.id)))+1,Tp=!Ep(pp)||!Ep(gp),zp=Tp?DZ:zZ;return iZ("mvhd",+Tp,0,[zp(pp),zp(pp),zZ(tT),zp(gp),IZ(1),BZ(1),Array(10).fill(0),qZ(Pp),Array(24).fill(0),zZ(Zp)])},SZ=(pp,op)=>{const gp=eT(pp),Zp=null!==pp.startTimestampOffset&&0!==pp.startTimestampOffset;return CZ("trak",void 0,[RZ(pp,op),Zp?FZ(pp):null,AZ(pp,op),void 0!==gp.name?CZ("udta",void 0,[CZ("name",[...Np.encode(gp.name)])]):null])},RZ=(pp,op)=>{const gp=Math.max(0,fT(KT(pp),tT)+fT(pp.startTimestampOffset??0,tT)),Zp=!Ep(op)||!Ep(gp),Tp=Zp?DZ:zZ;let zp;if("video"===pp.type&&pp.track.metadata.transformationMatrix)zp=pp.track.metadata.transformationMatrix;else if("video"===pp.type){const{rotation:op,flip:gp}=pp.track.metadata;zp=((pp,op,gp)=>{const[Zp,Tp,,zp,Op]=pp,Dp=Math.abs(Zp)*op+Math.abs(zp)*gp,ap=Math.abs(Tp)*op+Math.abs(Op)*gp;return xp(xp(Yp(-op/2,-gp/2),pp),Yp(Dp/2,ap/2))})(xp(Hp(op??0),[gp?-1:1,0,0,0,1,0,0,0,1]),pp.info.width,pp.info.height)}else zp=Pp;let Op=2;!1!==pp.track.metadata.disposition?.default&&(Op|=1);const Dp="video"===pp.type?0:"audio"===pp.type?1:"subtitle"===pp.type?2:Do(pp);return iZ("tkhd",+Zp,Op,[Tp(op),Tp(op),zZ(pp.track.id),zZ(0),Tp(gp),Array(8).fill(0),gZ(0),gZ(Dp),BZ("audio"===pp.type?1:0),gZ(0),qZ(zp),IZ("video"===pp.type?pp.info.width:0),IZ("video"===pp.type?pp.info.height:0)])},FZ=pp=>{const op=pp.startTimestampOffset;if(Gp(null!==op),op>0){const gp=fT(op,tT),Zp=fT(KT(pp),tT),Tp=!Ep(gp)||!Ep(Zp),zp=Tp?DZ:zZ,Op=Tp?aZ:OZ;return CZ("edts",void 0,[iZ("elst",Tp?1:0,0,[zZ(2),zp(gp),Op(-1),IZ(1),zp(Zp),Op(0),IZ(1)])])}{const Zp=fT(-op,pp.timescale),Tp=Math.max(0,fT(KT(pp),tT)+fT(op,tT)),zp=!((gp=Zp)>=-(2**31)&&gp<2**31)||!Ep(Tp),Op=zp?DZ:zZ,Dp=zp?aZ:OZ;return CZ("edts",void 0,[iZ("elst",zp?1:0,0,[zZ(1),Op(Tp),Dp(Zp),IZ(1)])])}var gp},AZ=(pp,op)=>CZ("mdia",void 0,[yZ(pp,op),LZ(!0,sZ[pp.type],JZ[pp.type]),kZ(pp)]),yZ=(pp,op)=>{const gp=fT(KT(pp),pp.timescale),Zp=!Ep(op)||!Ep(gp),Tp=Zp?DZ:zZ;return iZ("mdhd",+Zp,0,[Tp(op),Tp(op),zZ(pp.timescale),Tp(gp),gZ(GT(pp.track.metadata.languageCode??Bo)),gZ(0)])},sZ={video:"vide",audio:"soun",subtitle:"text"},JZ={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},LZ=function(pp,op,gp){let Zp=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return iZ("hdlr",0,0,[pp?jZ("mhlr"):zZ(0),jZ(op),jZ(Zp),zZ(0),zZ(0),jZ(gp,!0)])},kZ=pp=>CZ("minf",void 0,[MZ[pp.type](),nZ(),WZ(pp)]),MZ={video:()=>iZ("vmhd",0,1,[gZ(0),gZ(0),gZ(0),gZ(0)]),audio:()=>iZ("smhd",0,0,[gZ(0),gZ(0)]),subtitle:()=>iZ("nmhd",0,0)},nZ=()=>CZ("dinf",void 0,[XZ()]),XZ=()=>iZ("dref",0,0,[zZ(1)],[mZ()]),mZ=()=>iZ("url ",0,1),WZ=pp=>{const op=pp.compositionTimeOffsetTable.length>1||pp.compositionTimeOffsetTable.some((pp=>0!==pp.sampleCompositionTimeOffset));return CZ("stbl",void 0,[cZ(pp),gT(pp),op?DT(pp):null,op?aT(pp):null,TT(pp),zT(pp),OT(pp),ZT(pp)])},cZ=pp=>{let op;if("video"===pp.type)op=GZ(MT(pp.track.source._codec,pp.info.decoderConfig.codec),pp);else if("audio"===pp.type){const gp=XT(pp.track.source._codec,pp.info.decoderConfig.codec,pp.muxer.isQuickTime);Gp(gp),op=YZ(gp,pp)}else"subtitle"===pp.type&&(op=oT(WT[pp.track.source._codec],pp));return Gp(op),iZ("stsd",0,0,[zZ(1)],[op])},GZ=(pp,op)=>CZ(pp,[Array(6).fill(0),gZ(1),gZ(0),gZ(0),Array(12).fill(0),gZ(op.info.width),gZ(op.info.height),zZ(4718592),zZ(4718592),zZ(0),gZ(1),oZ(18),jZ(co),Array(13).fill(0),gZ(op.info.hasAlphaChannel?32:24),ZZ(65535)],[nT[op.track.source._codec]?.(op)??null,PZ(op),Zo(op.info.decoderConfig.colorSpace)?null:HZ(op),wZ(op)]),wZ=pp=>0===pp.avgBitrate&&0===pp.maxBitrate?null:CZ("btrt",[zZ(0),zZ(pp.maxBitrate),zZ(pp.avgBitrate)]),PZ=pp=>pp.info.pixelAspectRatio.num===pp.info.pixelAspectRatio.den?null:CZ("pasp",[zZ(pp.info.pixelAspectRatio.num),zZ(pp.info.pixelAspectRatio.den)]),HZ=pp=>{const op=pp.info.decoderConfig.colorSpace;return CZ("colr",[jZ(pp.muxer.isQuickTime?"nclc":"nclx"),gZ(null!=op?.primaries?po[op.primaries]:2),gZ(null!=op?.transfer?oo[op.transfer]:2),gZ(null!=op?.matrix?go[op.matrix]:2),pp.muxer.isQuickTime?[]:oZ((op?.fullRange?1:0)<<7)])},uZ=pp=>{if(!pp.info.decoderConfig)return null;const op=pp.info.decoderConfig,gp=op.codec.split("."),Zp=Number(gp[1]),Tp=Number(gp[2]),zp=(Number(gp[3])<<4)+((gp[4]?Number(gp[4]):1)<<1)+(gp[8]?Number(gp[8]):Number(op.colorSpace?.fullRange??0)),Op=gp[5]?Number(gp[5]):op.colorSpace?.primaries?po[op.colorSpace.primaries]:1,Dp=gp[6]?Number(gp[6]):op.colorSpace?.transfer?oo[op.colorSpace.transfer]:1,ap=gp[7]?Number(gp[7]):op.colorSpace?.matrix?go[op.colorSpace.matrix]:1;return iZ("vpcC",1,0,[oZ(Zp),oZ(Tp),oZ(zp),oZ(Op),oZ(Dp),oZ(ap),gZ(0)])},YZ=(pp,op)=>{let gp,Zp=0,Tp=16;const zp=vg.includes(op.track.source._codec);if(zp){const pp=op.track.source._codec,{sampleSize:gp}=kg(pp);Tp=8*gp,Tp>16&&(Zp=1)}if(op.muxer.isQuickTime&&(Zp=1),0===Zp)gp=[Array(6).fill(0),gZ(1),gZ(Zp),gZ(0),zZ(0),gZ(op.info.numberOfChannels),gZ(Tp),gZ(0),gZ(0),gZ(op.info.sampleRate<65536?op.info.sampleRate:0),gZ(0)];else{const pp=zp?0:-2;gp=[Array(6).fill(0),gZ(1),gZ(Zp),gZ(0),zZ(0),gZ(op.info.numberOfChannels),gZ(Math.min(Tp,16)),ZZ(pp),gZ(0),gZ(op.info.sampleRate<65536?op.info.sampleRate:0),gZ(0),zp?[zZ(1),zZ(Tp/8),zZ(op.info.numberOfChannels*Tp/8)]:[zZ(0),zZ(0),zZ(0)],zZ(2)]}return CZ(pp,gp,[mT(op.track.source._codec,op.muxer.isQuickTime)?.(op)??null,wZ(op)])},xZ=pp=>{let op;switch(pp.track.source._codec){case"aac":op=64;break;case"mp3":op=107;break;case"vorbis":op=221;break;default:throw new Error(`Unhandled audio codec: ${pp.track.source._codec}`)}let gp=[...oZ(op),...oZ(21),...TZ(0),...zZ(pp.maxBitrate),...zZ(pp.avgBitrate)];if(pp.info.decoderConfig.description){const op=ep(pp.info.decoderConfig.description);gp=[...gp,...oZ(5),...bZ(op.byteLength),...op]}return gp=[...gZ(1),...oZ(0),...oZ(4),...bZ(gp.length),...gp,...oZ(6),...oZ(1),...oZ(2)],gp=[...oZ(3),...bZ(gp.length),...gp],iZ("esds",0,0,gp)},QZ=pp=>CZ("wave",void 0,[EZ(pp),hZ(pp),CZ("\\0\\0\\0\\0")]),EZ=pp=>CZ("frma",[jZ(XT(pp.track.source._codec,pp.info.decoderConfig.codec,pp.muxer.isQuickTime))]),hZ=pp=>{const{littleEndian:op}=kg(pp.track.source._codec);return CZ("enda",[gZ(+op)])},tZ=pp=>{let op=pp.info.numberOfChannels,gp=3840,Zp=pp.info.sampleRate,Tp=0,zp=0,Op=new Uint8Array(0);const Dp=pp.info.decoderConfig?.description;if(Dp){Gp(Dp.byteLength>=18);const pp=ep(Dp),ap=zg(pp);op=ap.outputChannelCount,gp=ap.preSkip,Zp=ap.inputSampleRate,Tp=ap.outputGain,zp=ap.channelMappingFamily,ap.channelMappingTable&&(Op=ap.channelMappingTable)}return CZ("dOps",[oZ(0),oZ(op),gZ(gp),zZ(Zp),ZZ(Tp),oZ(zp),...Op])},eZ=pp=>{const op=pp.info.decoderConfig?.description;Gp(op);const gp=ep(op);return iZ("dfLa",0,0,[...gp.subarray(4)])},fZ=pp=>{const{littleEndian:op,sampleSize:gp}=kg(pp.track.source._codec);return iZ("pcmC",0,0,[oZ(+op),oZ(8*gp)])},KZ=pp=>{Gp(pp.info.primingPacket);const op=(pp=>{if(pp.length<7)return null;if(11!==pp[0]||119!==pp[1])return null;const op=new Ao(pp);op.skipBits(16),op.skipBits(16);const gp=op.readBits(2);if(3===gp)return null;const Zp=op.readBits(6),Tp=op.readBits(5);if(Tp>8)return null;const zp=op.readBits(3),Op=op.readBits(3);return 0!==(1&Op)&&1!==Op&&op.skipBits(2),0!==(4&Op)&&op.skipBits(2),2===Op&&op.skipBits(2),{fscod:gp,bsid:Tp,bsmod:zp,acmod:Op,lfeon:op.readBits(1),bitRateCode:Math.floor(Zp/2)}})(pp.info.primingPacket.data);if(!op)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const gp=new Uint8Array(3),Zp=new Ao(gp);return Zp.writeBits(2,op.fscod),Zp.writeBits(5,op.bsid),Zp.writeBits(3,op.bsmod),Zp.writeBits(3,op.acmod),Zp.writeBits(1,op.lfeon),Zp.writeBits(5,op.bitRateCode),Zp.writeBits(5,0),CZ("dac3",[...gp])},NZ=pp=>{Gp(pp.info.primingPacket);const op=(pp=>{if(pp.length<6)return null;if(11!==pp[0]||119!==pp[1])return null;const op=new Ao(pp);op.skipBits(16);const gp=op.readBits(2);if(op.skipBits(3),0!==gp&&2!==gp)return null;const Zp=op.readBits(11),Tp=op.readBits(2);let zp,Op=0;3===Tp?(Op=op.readBits(2),zp=3):zp=op.readBits(2);const Dp=op.readBits(3),ap=op.readBits(1),Bp=op.readBits(5);if(Bp<11||Bp>16)return null;const Ip=Dg[zp];let lp;return lp=Tp<3?mo[Tp]/1e3:Wo[Op]/1e3,{dataRate:Math.round((Zp+1)*lp/(16*Ip)),substreams:[{fscod:Tp,fscod2:Op,bsid:Bp,bsmod:0,acmod:Dp,lfeon:ap,numDepSub:0,chanLoc:0}]}})(pp.info.primingPacket.data);if(!op)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let gp=16;for(const Op of op.substreams)gp+=23,Op.numDepSub>0?gp+=9:gp+=1;const Zp=Math.ceil(gp/8),Tp=new Uint8Array(Zp),zp=new Ao(Tp);zp.writeBits(13,op.dataRate),zp.writeBits(3,op.substreams.length-1);for(const Op of op.substreams)zp.writeBits(2,Op.fscod),zp.writeBits(5,Op.bsid),zp.writeBits(1,0),zp.writeBits(1,0),zp.writeBits(3,Op.bsmod),zp.writeBits(3,Op.acmod),zp.writeBits(1,Op.lfeon),zp.writeBits(3,0),zp.writeBits(4,Op.numDepSub),Op.numDepSub>0?zp.writeBits(9,Op.chanLoc):zp.writeBits(1,0);return CZ("dec3",[...Tp])},pT=pp=>{Gp(pp.info.primingPacket);const op=ig(pp.info.primingPacket.data);if(!op)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return CZ("ddts",[...dg(op)])},oT=(pp,op)=>CZ(pp,[Array(6).fill(0),gZ(1)],[cT[op.track.source._codec](op),wZ(op)]),gT=pp=>iZ("stts",0,0,[zZ(pp.timeToSampleTable.length),pp.timeToSampleTable.map((pp=>[zZ(pp.sampleCount),zZ(pp.sampleDelta)]))]),ZT=pp=>{if(pp.samples.every((pp=>"key"===pp.type)))return null;const op=[...pp.samples.entries()].filter((pp=>{let[,op]=pp;return"key"===op.type}));return iZ("stss",0,0,[zZ(op.length),op.map((pp=>{let[op]=pp;return zZ(op+1)}))])},TT=pp=>iZ("stsc",0,0,[zZ(pp.compactlyCodedChunkTable.length),pp.compactlyCodedChunkTable.map((pp=>[zZ(pp.firstChunk),zZ(pp.samplesPerChunk),zZ(1)]))]),zT=pp=>{if("audio"===pp.type&&pp.info.requiresPcmTransformation){const{sampleSize:op}=kg(pp.track.source._codec);return iZ("stsz",0,0,[zZ(op*pp.info.numberOfChannels),zZ(pp.samples.reduce(((op,gp)=>op+fT(gp.duration,pp.timescale)),0))])}return iZ("stsz",0,0,[zZ(0),zZ(pp.samples.length),pp.samples.map((pp=>zZ(pp.size)))])},OT=pp=>pp.finalizedChunks.length>0&&Qp(pp.finalizedChunks).offset>=2**32?iZ("co64",0,0,[zZ(pp.finalizedChunks.length),pp.finalizedChunks.map((pp=>DZ(pp.offset)))]):iZ("stco",0,0,[zZ(pp.finalizedChunks.length),pp.finalizedChunks.map((pp=>zZ(pp.offset)))]),DT=pp=>iZ("ctts",1,0,[zZ(pp.compositionTimeOffsetTable.length),pp.compositionTimeOffsetTable.map((pp=>[zZ(pp.sampleCount),OZ(pp.sampleCompositionTimeOffset)]))]),aT=pp=>{let op=1/0,gp=-1/0,Zp=1/0,Tp=-1/0;Gp(pp.compositionTimeOffsetTable.length>0),Gp(pp.samples.length>0);for(let Op=0;Op<pp.compositionTimeOffsetTable.length;Op++){const Zp=pp.compositionTimeOffsetTable[Op];op=Math.min(op,Zp.sampleCompositionTimeOffset),gp=Math.max(gp,Zp.sampleCompositionTimeOffset)}for(let Op=0;Op<pp.samples.length;Op++){const op=pp.samples[Op];Zp=Math.min(Zp,fT(op.timestamp,pp.timescale)),Tp=Math.max(Tp,fT(op.timestamp+op.duration,pp.timescale))}const zp=Math.max(-op,0);return Tp>=2**31?null:iZ("cslg",0,0,[OZ(zp),OZ(op),OZ(gp),OZ(Zp),OZ(Tp)])},BT=pp=>CZ("mvex",void 0,pp.map(IT)),IT=pp=>iZ("trex",0,0,[zZ(pp.track.id),zZ(1),zZ(0),zZ(0),zZ(0)]),lT=(pp,op)=>CZ("moof",void 0,[bT(pp),...op.map(qT)]),bT=pp=>iZ("mfhd",0,0,[zZ(pp)]),jT=pp=>{let op=0,gp=0;const Zp="delta"===pp.type;return gp|=+Zp,op|=Zp?1:2,op<<24|gp<<16},qT=pp=>CZ("traf",void 0,[CT(pp),iT(pp),UT(pp)]),CT=pp=>{Gp(pp.currentChunk);let op=0;op|=8,op|=16,op|=32,op|=131072;const gp=pp.currentChunk.samples[1]??pp.currentChunk.samples[0],Zp={duration:gp.timescaleUnitsToNextSample,size:gp.size,flags:jT(gp)};return iZ("tfhd",0,131128,[zZ(pp.track.id),zZ(Zp.duration),zZ(Zp.size),zZ(Zp.flags)])},iT=pp=>(Gp(pp.currentChunk),iZ("tfdt",1,0,[DZ(fT(pp.currentChunk.startTimestamp,pp.timescale))])),UT=pp=>{Gp(pp.currentChunk);const op=pp.currentChunk.samples.map((pp=>pp.timescaleUnitsToNextSample)),gp=pp.currentChunk.samples.map((pp=>pp.size)),Zp=pp.currentChunk.samples.map(jT),Tp=pp.currentChunk.samples.map((op=>fT(op.timestamp-op.decodeTimestamp,pp.timescale))),zp=new Set(op),Op=new Set(gp),Dp=new Set(Zp),ap=new Set(Tp),Bp=2===Dp.size&&Zp[0]!==Zp[1],Ip=zp.size>1,lp=Op.size>1,bp=!Bp&&Dp.size>1,jp=ap.size>1||[...ap].some((pp=>0!==pp));let qp=0;return qp|=1,qp|=4*+Bp,qp|=256*+Ip,qp|=512*+lp,qp|=1024*+bp,qp|=2048*+jp,iZ("trun",1,qp,[zZ(pp.currentChunk.samples.length),zZ(pp.currentChunk.offset-pp.currentChunk.moofOffset||0),Bp?zZ(Zp[0]):[],pp.currentChunk.samples.map(((pp,zp)=>[Ip?zZ(op[zp]):[],lp?zZ(gp[zp]):[],bp?zZ(Zp[zp]):[],jp?OZ(Tp[zp]):[]]))])},rT=pp=>iZ("tfra",1,0,[zZ(pp.track.id),zZ(63),zZ(pp.finalizedChunks.length),pp.finalizedChunks.map((op=>[DZ(fT(op.samples[0].timestamp,pp.timescale)),DZ(op.moofOffset),zZ(op.trafIndex+1),zZ(1),zZ(1)]))]),dT=()=>iZ("mfro",0,0,[zZ(0)]),VT=()=>CZ("vtte"),vT=(pp,op,gp,Zp,Tp)=>CZ("vttc",void 0,[null!==Tp?CZ("vsid",[OZ(Tp)]):null,null!==gp?CZ("iden",[...Np.encode(gp)]):null,null!==op?CZ("ctim",[...Np.encode(fg(op))]):null,null!==Zp?CZ("sttg",[...Np.encode(Zp)]):null,CZ("payl",[...Np.encode(pp)])]),ST=pp=>CZ("vtta",[...Np.encode(pp)]),RT=pp=>{const op=[],gp=pp.format._options.metadataFormat??"auto",Zp=pp.output._metadataTags;if("mdir"===gp||"auto"===gp&&!pp.isQuickTime){const pp=JT(Zp);pp&&op.push(pp)}else if("mdta"===gp){const pp=LT(Zp);pp&&op.push(pp)}else("udta"===gp||"auto"===gp&&pp.isQuickTime)&&FT(op,pp.output._metadataTags);return 0===op.length?null:CZ("udta",void 0,op)},FT=(pp,op)=>{for(const{key:gp,value:Zp}of io(op))switch(gp){case"title":pp.push(AT("\\xa9nam",Zp));break;case"description":pp.push(AT("\\xa9des",Zp));break;case"artist":pp.push(AT("\\xa9ART",Zp));break;case"album":pp.push(AT("\\xa9alb",Zp));break;case"albumArtist":pp.push(AT("albr",Zp));break;case"genre":pp.push(AT("\\xa9gen",Zp));break;case"date":pp.push(AT("\\xa9day",Zp.toISOString().slice(0,10)));break;case"comment":pp.push(AT("\\xa9cmt",Zp));break;case"lyrics":pp.push(AT("\\xa9lyr",Zp));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:Do(gp)}if(op.raw)for(const gp in op.raw){const Zp=op.raw[gp];null==Zp||4!==gp.length||pp.some((pp=>pp.type===gp))||("string"===typeof Zp?pp.push(AT(gp,Zp)):Zp instanceof Uint8Array&&pp.push(CZ(gp,Array.from(Zp))))}},AT=(pp,op)=>{const gp=Np.encode(op);return CZ(pp,[gZ(gp.length),gZ(GT("und")),Array.from(gp)])},yT={"image/jpeg":13,"image/png":14,"image/bmp":27},sT=(pp,op)=>{const gp=[];for(const{key:Zp,value:Tp}of io(pp))switch(Zp){case"title":gp.push({key:op?"title":"\\xa9nam",value:kT(Tp)});break;case"description":gp.push({key:op?"description":"\\xa9des",value:kT(Tp)});break;case"artist":gp.push({key:op?"artist":"\\xa9ART",value:kT(Tp)});break;case"album":gp.push({key:op?"album":"\\xa9alb",value:kT(Tp)});break;case"albumArtist":gp.push({key:op?"album_artist":"aART",value:kT(Tp)});break;case"comment":gp.push({key:op?"comment":"\\xa9cmt",value:kT(Tp)});break;case"genre":gp.push({key:op?"genre":"\\xa9gen",value:kT(Tp)});break;case"beatsPerMinute":op||gp.push({key:"tmpo",value:CZ("data",[zZ(21),zZ(0),gZ(Tp)])});break;case"lyrics":gp.push({key:op?"lyrics":"\\xa9lyr",value:kT(Tp)});break;case"date":gp.push({key:op?"date":"\\xa9day",value:kT(Tp.toISOString().slice(0,10))});break;case"images":for(const pp of Tp)"coverFront"===pp.kind&&gp.push({key:"covr",value:CZ("data",[zZ(yT[pp.mimeType]??0),zZ(0),Array.from(pp.data)])});break;case"trackNumber":if(op){const op=void 0!==pp.tracksTotal?`${Tp}/${pp.tracksTotal}`:Tp.toString();gp.push({key:"track",value:kT(op)})}else gp.push({key:"trkn",value:CZ("data",[zZ(0),zZ(0),gZ(0),gZ(Tp),gZ(pp.tracksTotal??0),gZ(0)])});break;case"discNumber":op||gp.push({key:"disc",value:CZ("data",[zZ(0),zZ(0),gZ(0),gZ(Tp),gZ(pp.discsTotal??0),gZ(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:Do(Zp)}if(pp.raw)for(const Zp in pp.raw){const Tp=pp.raw[Zp];null==Tp||!op&&4!==Zp.length||gp.some((pp=>pp.key===Zp))||("string"===typeof Tp?gp.push({key:Zp,value:kT(Tp)}):Tp instanceof Uint8Array?gp.push({key:Zp,value:CZ("data",[zZ(0),zZ(0),Array.from(Tp)])}):Tp instanceof Ro&&gp.push({key:Zp,value:CZ("data",[zZ(yT[Tp.mimeType]??0),zZ(0),Array.from(Tp.data)])}))}return gp},JT=pp=>{const op=sT(pp,!1);return 0===op.length?null:iZ("meta",0,0,void 0,[LZ(!1,"mdir","","appl"),CZ("ilst",void 0,op.map((pp=>CZ(pp.key,void 0,[pp.value]))))])},LT=pp=>{const op=sT(pp,!0);return 0===op.length?null:CZ("meta",void 0,[LZ(!1,"mdta",""),iZ("keys",0,0,[zZ(op.length)],op.map((pp=>CZ("mdta",[...Np.encode(pp.key)])))),CZ("ilst",void 0,op.map(((pp,op)=>{const gp=String.fromCharCode(...zZ(op+1));return CZ(gp,void 0,[pp.value])})))])},kT=pp=>CZ("data",[zZ(1),zZ(0),...Np.encode(pp)]),MT=(pp,op)=>{switch(pp){case"avc":return op.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return op}},nT={avc:pp=>pp.info.decoderConfig&&CZ("avcC",[...ep(pp.info.decoderConfig.description)]),hevc:pp=>pp.info.decoderConfig&&CZ("hvcC",[...ep(pp.info.decoderConfig.description)]),vp8:uZ,vp9:uZ,av1:pp=>CZ("av1C",Jg(pp.info.decoderConfig.codec)),prores:null},XT=(pp,op,gp)=>{switch(pp){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return op}if(gp)switch(pp){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(pp){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},mT=(pp,op)=>{switch(pp){case"aac":case"mp3":case"vorbis":return xZ;case"opus":return tZ;case"flac":return eZ;case"ac3":return KZ;case"eac3":return NZ;case"dts":return pT}if(op)switch(pp){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return QZ}else switch(pp){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return fZ}return null},WT={webvtt:"wvtt"},cT={webvtt:pp=>CZ("vttC",[...Np.encode(pp.info.config.description)])},GT=pp=>{Gp(3===pp.length);let op=0;for(let gp=0;gp<3;gp++)op<<=5,op+=pp.charCodeAt(gp)-96;return op};class wT{constructor(pp,op){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,pp._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=pp,pp._setMonotonicity(op),pp._writerAcquired=!0}start(){Gp(!this.started),this.target._start(),this.started=!0}write(pp){Gp(this.started&&!this.finalized),this.maybeTrackWrites(pp),this.target._write(pp,this.pos),this.pos+=pp.byteLength}seek(pp){this.pos=pp}getPos(){return this.pos}async flush(){return Gp(this.started&&!this.finalized),this.target._flush()}async finalize(){Gp(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(pp){if(!this.trackedWrites)return;let op=this.getPos();if(op<this.trackedStart){if(op+pp.byteLength<=this.trackedStart)return;pp=pp.subarray(this.trackedStart-op),op=0}const gp=op+pp.byteLength-this.trackedStart;let Zp=this.trackedWrites.byteLength;for(;Zp<gp;)Zp*=2;if(Zp!==this.trackedWrites.byteLength){const pp=new Uint8Array(Zp);pp.set(this.trackedWrites,0),this.trackedWrites=pp}this.trackedWrites.set(pp,op-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,op+pp.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const pp={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,pp}}gp(15);class PT extends vo{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(pp){!1!==this._monotonicity&&(this._monotonicity=pp)}_dispatchWrite(pp,op){this.onwrite?.(pp,op),this._emit("write",{start:pp,end:op})}slice(pp){if(!Number.isInteger(pp)||pp<0)throw new TypeError("offset must be a non-negative integer.");return new QT(this,pp)}}const HT=65536,uT=2**32;class YT extends PT{constructor(){let pp=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!pp||"object"!==typeof pp)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==pp.onFinalize&&"function"!==typeof pp.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=pp,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(HT,{maxByteLength:uT})}catch{this._buffer=new ArrayBuffer(HT),this._supportsResize=!1}else this._buffer=new ArrayBuffer(HT);this._bytes=new Uint8Array(this._buffer)}_ensureSize(pp){let op=this._buffer.byteLength;for(;op<pp;)op*=2;if(op!==this._buffer.byteLength){if(op>uT)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(op);else{const pp=new ArrayBuffer(op),gp=new Uint8Array(pp);gp.set(this._bytes,0),this._buffer=pp,this._bytes=gp}}}_start(){}_write(pp,op){this._ensureSize(op+pp.byteLength),this._bytes.set(pp,op),this._maxPos=Math.max(this._maxPos,op+pp.byteLength),this._dispatchWrite(op,op+pp.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(pp,op){return this._bytes.slice(pp,op)}}class xT extends PT{_start(){}_write(pp,op){this._dispatchWrite(op,op+pp.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class QT extends PT{constructor(pp,op){super(),this._baseTarget=pp,this._offset=op}_start(){}_write(pp,op){this._baseTarget._write(pp,this._offset+op),this._dispatchWrite(op,op+pp.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(pp){super._setMonotonicity(pp),this._baseTarget._setMonotonicity(pp)}}class ET{constructor(pp,op){if(this.rootPath=pp,this.getTarget=op,"string"!==typeof pp)throw new TypeError("rootPath must be a string.");if("function"!==typeof op)throw new TypeError("getTarget must be a function.")}}const hT=pp=>{const op=pp.filePos,gp=Qg(pp,9),Zp=new Ao(gp);if(4095!==Zp.readBits(12))return null;Zp.skipBits(1);if(0!==Zp.readBits(2))return null;const Tp=Zp.readBits(1),zp=Zp.readBits(2)+1,Op=Zp.readBits(4);if(15===Op)return null;Zp.skipBits(1);const Dp=Zp.readBits(3);if(0===Dp)throw new Error("ADTS frames with channel configuration 0 are not supported.");Zp.skipBits(1),Zp.skipBits(1),Zp.skipBits(1),Zp.skipBits(1);const ap=Zp.readBits(13);Zp.skipBits(11);const Bp=Zp.readBits(2)+1;if(1!==Bp)throw new Error("ADTS frames with more than one AAC frame are not supported.");let Ip=null;return 1===Tp?pp.filePos-=2:Ip=Zp.readBits(16),{objectType:zp,samplingFrequencyIndex:Op,channelConfiguration:Dp,frameLength:ap,numberOfAacFrames:Bp,crcCheck:Ip,startPos:op}},tT=57600,eT=pp=>{const op={},gp=pp.track;return void 0!==gp.metadata.name&&(op.name=gp.metadata.name),op},fT=function(pp,op){const gp=pp*op;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(gp):gp},KT=pp=>{if(0===pp.samples.length)return 0;let op=1/0,gp=-1/0;for(let Zp=0;Zp<pp.samples.length;Zp++){const Tp=pp.samples[Zp];Tp.timestamp<op&&(op=Tp.timestamp),Tp.timestamp+Tp.duration>gp&&(gp=Tp.timestamp+Tp.duration)}return op===1/0?0:gp-op};class NT extends tg{constructor(pp,op){super(pp),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new YT,this.auxWriter=new wT(this.auxTarget,!1),this.auxBoxWriter=new Kg(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=Oo(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=op,this.formatOptions={...op._options},this.isQuickTime=op instanceof Sz,this.isCmaf=op instanceof vz,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(op instanceof vz?1/0:1),this.auxWriter.start()}async start(){const pp=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((pp=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:pp instanceof YT)),this.boxWriter=new Kg(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof YT&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const pp=await this.output._getInitTarget(),op=new wT(pp,!0);op.start(),this.initWriter=op,this.initBoxWriter=new Kg(op)}const op=this.output.tracks.some((pp=>pp.isVideoTrack()&&"avc"===pp.source._codec));{const pp=this.initBoxWriter??this.boxWriter;if(Gp(pp),this.formatOptions.onFtyp&&pp.writer.startTrackingWrites(),pp.writeBox((pp=>{const op=512;return pp.isQuickTime?CZ("ftyp",[jZ("qt  "),zZ(op),jZ("qt  ")]):pp.fragmented?pp.cmaf?CZ("ftyp",[jZ("iso5"),zZ(op),jZ("iso5"),jZ("iso6"),jZ("mp41"),jZ("cmfc"),jZ("dash")]):CZ("ftyp",[jZ("iso5"),zZ(op),jZ("iso5"),jZ("iso6"),jZ("mp41")]):CZ("ftyp",[jZ("isom"),zZ(op),jZ("isom"),pp.holdsAvc?jZ("avc1"):[],jZ("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:op,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:op,start:gp}=pp.writer.stopTrackingWrites();this.formatOptions.onFtyp(op,gp)}this.ftypSize=pp.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const gp of this.output.tracks)if(void 0===gp.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(Gp(this.writer),Gp(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=dZ(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const gp of this.output.tracks)gp.isVideoTrack()&&gp.metadata.decoderConfig?this.getVideoTrackData(gp,gp.metadata.primingPacket??null,{decoderConfig:gp.metadata.decoderConfig}):gp.isAudioTrack()&&gp.metadata.decoderConfig&&this.getAudioTrackData(gp,gp.metadata.primingPacket??null,{decoderConfig:gp.metadata.decoderConfig});pp()}allTracksAreKnown(){for(const pp of this.output.tracks)if(!pp.source._closed&&!this.trackDatas.some((op=>op.track===pp)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const pp=this.trackDatas.map((pp=>{if("video"===pp.type)return pp.info.decoderConfig.codec;if("audio"===pp.type)return pp.info.decoderConfig.codec;return{webvtt:"wvtt"}[pp.track.source._codec]}));return(pp=>{let op=(pp.hasVideo?"video/":pp.hasAudio?"audio/":"application/")+(pp.isQuickTime?"quicktime":"mp4");pp.codecStrings.length>0&&(op+=`; codecs="${[...new Set(pp.codecStrings)].join(", ")}"`);return op})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((pp=>"video"===pp.type)),hasAudio:this.trackDatas.some((pp=>"audio"===pp.type)),codecStrings:pp})}getVideoTrackData(pp,op,gp){const Zp=this.trackDatas.find((op=>op.track===pp));if(Zp)return Zp;Gg(gp,pp.source._codec),Gp(gp),Gp(gp.decoderConfig);const Tp={...gp.decoderConfig};Gp(void 0!==Tp.codedWidth),Gp(void 0!==Tp.codedHeight);let zp=!1;if("avc"!==pp.source._codec||Tp.description){if("hevc"===pp.source._codec&&!Tp.description){if(!op)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const pp=eo(op.data);if(!pp)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");Tp.description=(pp=>{const op=[];op.push(pp.configurationVersion),op.push((3&pp.generalProfileSpace)<<6|(1&pp.generalTierFlag)<<5|31&pp.generalProfileIdc),op.push(pp.generalProfileCompatibilityFlags>>>24&255),op.push(pp.generalProfileCompatibilityFlags>>>16&255),op.push(pp.generalProfileCompatibilityFlags>>>8&255),op.push(255&pp.generalProfileCompatibilityFlags),op.push(...pp.generalConstraintIndicatorFlags),op.push(255&pp.generalLevelIdc),op.push(240|pp.minSpatialSegmentationIdc>>8&15),op.push(255&pp.minSpatialSegmentationIdc),op.push(252|3&pp.parallelismType),op.push(252|3&pp.chromaFormatIdc),op.push(248|7&pp.bitDepthLumaMinus8),op.push(248|7&pp.bitDepthChromaMinus8),op.push(pp.avgFrameRate>>8&255),op.push(255&pp.avgFrameRate),op.push((3&pp.constantFrameRate)<<6|(7&pp.numTemporalLayers)<<3|(1&pp.temporalIdNested)<<2|3&pp.lengthSizeMinusOne),op.push(255&pp.arrays.length);for(const gp of pp.arrays){op.push((1&gp.arrayCompleteness)<<7|63&gp.nalUnitType),op.push(gp.nalUnits.length>>8&255),op.push(255&gp.nalUnits.length);for(const pp of gp.nalUnits){op.push(pp.length>>8&255),op.push(255&pp.length);for(let gp=0;gp<pp.length;gp++)op.push(pp[gp])}}return new Uint8Array(op)})(pp),zp=!0}}else{if(!op)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const pp=xo(op.data);if(!pp)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");Tp.description=(pp=>{const op=[];op.push(pp.configurationVersion),op.push(pp.avcProfileIndication),op.push(pp.profileCompatibility),op.push(pp.avcLevelIndication),op.push(252|3&pp.lengthSizeMinusOne),op.push(224|31&pp.sequenceParameterSets.length);for(const gp of pp.sequenceParameterSets){const pp=gp.byteLength;op.push(pp>>8),op.push(255&pp);for(let Zp=0;Zp<pp;Zp++)op.push(gp[Zp])}op.push(pp.pictureParameterSets.length);for(const gp of pp.pictureParameterSets){const pp=gp.byteLength;op.push(pp>>8),op.push(255&pp);for(let Zp=0;Zp<pp;Zp++)op.push(gp[Zp])}if((100===pp.avcProfileIndication||110===pp.avcProfileIndication||122===pp.avcProfileIndication||144===pp.avcProfileIndication)&&null!==pp.chromaFormat){Gp(null!==pp.bitDepthLumaMinus8),Gp(null!==pp.bitDepthChromaMinus8),Gp(null!==pp.sequenceParameterSetExt),op.push(252|3&pp.chromaFormat),op.push(248|7&pp.bitDepthLumaMinus8),op.push(248|7&pp.bitDepthChromaMinus8),op.push(pp.sequenceParameterSetExt.length);for(const gp of pp.sequenceParameterSetExt){const pp=gp.byteLength;op.push(pp>>8),op.push(255&pp);for(let Zp=0;Zp<pp;Zp++)op.push(gp[Zp])}}return new Uint8Array(op)})(pp),zp=!0}const Op=((pp,op)=>{const gp=pp<0?-1:1;let Zp=0,Tp=1,zp=1,Op=0,Dp=pp=Math.abs(pp);for(;;){const pp=Math.floor(Dp),ap=pp*zp+Zp,Bp=pp*Op+Tp;if(Bp>op)return{num:gp*zp,den:Op};if(Zp=zp,Tp=Op,zp=ap,Op=Bp,Dp=1/(Dp-pp),!isFinite(Dp))break}return{num:gp*zp,den:Op}})(1/(pp.metadata.frameRate??tT),1e6).den,Dp=Tp.displayAspectWidth,ap=Tp.displayAspectHeight,Bp=void 0===Dp||void 0===ap?{num:1,den:1}:ro({num:Dp*Tp.codedHeight,den:ap*Tp.codedWidth}),Ip="ap4h"===Tp.codec||"ap4x"===Tp.codec,lp={muxer:this,track:pp,type:"video",info:{width:Tp.codedWidth,height:Tp.codedHeight,pixelAspectRatio:Bp,decoderConfig:Tp,requiresAnnexBTransformation:zp,hasAlphaChannel:Ip},timescale:Op,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:pp.source._nominalBitrate??pp.metadata.averageBitrate??0,maxBitrate:pp.source._nominalBitrate??pp.metadata.bitrate??0};return this.trackDatas.push(lp),this.trackDatas.sort(((pp,op)=>pp.track.id-op.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),lp}getAudioTrackData(pp,op,gp){const Zp=this.trackDatas.find((op=>op.track===pp));if(Zp)return Zp;Pg(gp,pp.source._codec),Gp(gp),Gp(gp.decoderConfig);const Tp={...gp.decoderConfig};let zp=!1;if("aac"===pp.source._codec&&!Tp.description){if(!op)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const pp=hT(Yg.tempFromBytes(op.data));if(!pp)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const gp=yo[pp.samplingFrequencyIndex],Zp=so[pp.channelConfiguration];if(void 0===gp||void 0===Zp)throw new Error("Invalid ADTS frame header.");Tp.description=Jo({objectType:pp.objectType,outputSampleRate:gp,outputNumberOfChannels:Zp}),zp=!0}if(!op){if("ac3"===pp.source._codec||"eac3"===pp.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===pp.source._codec)throw new Error("DTS requires a priming packet.")}const Op={muxer:this,track:pp,type:"audio",info:{numberOfChannels:gp.decoderConfig.numberOfChannels,sampleRate:gp.decoderConfig.sampleRate,decoderConfig:Tp,requiresPcmTransformation:!this.isFragmented&&vg.includes(pp.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:zp,primingPacket:op},timescale:Tp.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:pp.source._nominalBitrate??pp.metadata.averageBitrate??0,maxBitrate:pp.source._nominalBitrate??pp.metadata.bitrate??0};return this.trackDatas.push(Op),this.trackDatas.sort(((pp,op)=>pp.track.id-op.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Op}getSubtitleTrackData(pp,op){const gp=this.trackDatas.find((op=>op.track===pp));if(gp)return gp;Hg(op),Gp(op),Gp(op.config);const Zp={muxer:this,track:pp,type:"subtitle",info:{config:op.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:pp.source._nominalBitrate??pp.metadata.averageBitrate??0,maxBitrate:pp.source._nominalBitrate??pp.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(Zp),this.trackDatas.sort(((pp,op)=>pp.track.id-op.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Zp}async addEncodedVideoPacket(pp,op,gp){const Zp=await this.mutex.acquire();try{const Zp=this.getVideoTrackData(pp,op,gp);let Tp=op.data;if(Zp.info.requiresAnnexBTransformation){const pp=[...Po(Tp)].map((pp=>Tp.subarray(pp.offset,pp.offset+pp.length)));if(0===pp.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");Tp=Yo(pp,4)}this.validateTimestamp(Zp.track,op.timestamp,"key"===op.type);const zp=this.createSampleForTrack(Zp,Tp,op.timestamp,op.duration,op.type);await this.registerSample(Zp,zp)}finally{Zp()}}async addEncodedAudioPacket(pp,op,gp){const Zp=await this.mutex.acquire();try{const Zp=this.getAudioTrackData(pp,op,gp);let Tp=op.data;if(Zp.info.requiresAdtsStripping){const pp=hT(Yg.tempFromBytes(Tp));if(!pp)throw new Error("Expected ADTS frame, didn\'t get one.");const op=null===pp.crcCheck?7:9;Tp=Tp.subarray(op)}this.validateTimestamp(Zp.track,op.timestamp,"key"===op.type);let zp=op.timestamp,Op=op.duration;if(Zp.info.requiresPcmTransformation){const pp=kg(Zp.info.decoderConfig.codec).sampleSize*Zp.info.numberOfChannels;if(Op=Tp.byteLength/pp/Zp.info.sampleRate,null!==Zp.info.expectedNextPcmPacketTimestamp){const pp=zp-Zp.info.expectedNextPcmPacketTimestamp;if(pp<.01)zp=Zp.info.expectedNextPcmPacketTimestamp;else{const op=await this.padWithSilence(Zp,Zp.info.expectedNextPcmPacketTimestamp,pp);zp=Zp.info.expectedNextPcmPacketTimestamp+op}}Zp.info.expectedNextPcmPacketTimestamp=zp+Op}const Dp=this.createSampleForTrack(Zp,Tp,zp,Op,op.type);await this.registerSample(Zp,Dp)}finally{Zp()}}async padWithSilence(pp,op,gp){const Zp=fT(gp,pp.timescale);if(gp=Zp/pp.timescale,Zp>0){const{sampleSize:Tp,silentValue:zp}=kg(pp.info.decoderConfig.codec),Op=Zp*pp.info.numberOfChannels,Dp=new Uint8Array(Tp*Op).fill(zp),ap=this.createSampleForTrack(pp,new Uint8Array(Dp.buffer),op,gp,"key");await this.registerSample(pp,ap)}return gp}async addSubtitleCue(pp,op,gp){const Zp=await this.mutex.acquire();try{const Zp=this.getSubtitleTrackData(pp,gp);this.validateTimestamp(Zp.track,op.timestamp,!0),"webvtt"===pp.source._codec&&(Zp.cueQueue.push(op),await this.processWebVTTCues(Zp,op.timestamp))}finally{Zp()}}async processWebVTTCues(pp,op){for(;pp.cueQueue.length>0;){pp.lastCueEndTimestamp??=Math.min(0,pp.cueQueue[0].timestamp);const gp=new Set([]);for(const ap of pp.cueQueue)Gp(ap.timestamp<=op),Gp(pp.lastCueEndTimestamp<=ap.timestamp+ap.duration),gp.add(Math.max(ap.timestamp,pp.lastCueEndTimestamp)),gp.add(ap.timestamp+ap.duration);const Zp=[...gp].sort(((pp,op)=>pp-op)),Tp=Zp[0],zp=Zp[1]??Tp;if(op<zp)break;if(pp.lastCueEndTimestamp<Tp){this.auxWriter.seek(0);const op=VT();this.auxBoxWriter.writeBox(op);const gp=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Zp=this.createSampleForTrack(pp,gp,pp.lastCueEndTimestamp,Tp-pp.lastCueEndTimestamp,"key");await this.registerSample(pp,Zp),pp.lastCueEndTimestamp=Tp}this.auxWriter.seek(0);for(let op=0;op<pp.cueQueue.length;op++){const gp=pp.cueQueue[op];if(gp.timestamp>=zp)break;eg.lastIndex=0;const Zp=eg.test(gp.text),Op=gp.timestamp+gp.duration;let Dp=pp.cueToSourceId.get(gp);if(void 0===Dp&&zp<Op&&(Dp=pp.nextSourceId++,pp.cueToSourceId.set(gp,Dp)),gp.notes){const pp=ST(gp.notes);this.auxBoxWriter.writeBox(pp)}const ap=vT(gp.text,Zp?Tp:null,gp.identifier??null,gp.settings??null,Dp??null);this.auxBoxWriter.writeBox(ap),Op===zp&&pp.cueQueue.splice(op--,1)}const Op=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Dp=this.createSampleForTrack(pp,Op,Tp,zp-Tp,"key");await this.registerSample(pp,Dp),pp.lastCueEndTimestamp=zp}}createSampleForTrack(pp,op,gp,Zp,Tp){return{timestamp:gp,decodeTimestamp:gp,duration:Zp,data:op,size:op.byteLength,type:Tp,timescaleUnitsToNextSample:fT(Zp,pp.timescale)}}processTimestamps(pp,op){if(0===pp.timestampProcessingQueue.length)return;if("audio"===pp.type&&pp.info.requiresPcmTransformation){Gp(!this.isFragmented),pp.startTimestampOffset??=pp.timestampProcessingQueue[0].timestamp;let op=0;for(let gp=0;gp<pp.timestampProcessingQueue.length;gp++){const Zp=pp.timestampProcessingQueue[gp];op+=fT(Zp.duration,pp.timescale)}if(0===pp.timeToSampleTable.length)pp.timeToSampleTable.push({sampleCount:op,sampleDelta:1});else{Qp(pp.timeToSampleTable).sampleCount+=op}return void(pp.timestampProcessingQueue.length=0)}const gp=pp.timestampProcessingQueue.map((pp=>pp.timestamp)).sort(((pp,op)=>pp-op));this.isFragmented?pp.startTimestampOffset??=Math.min(gp[0],0):pp.startTimestampOffset??=gp[0];for(let Zp=0;Zp<pp.timestampProcessingQueue.length;Zp++){const op=pp.timestampProcessingQueue[Zp];op.decodeTimestamp=gp[Zp];const Tp=fT(op.timestamp-op.decodeTimestamp,pp.timescale),zp=fT(op.duration,pp.timescale);if(null!==pp.lastTimescaleUnits){Gp(pp.lastSample);const gp=fT(op.decodeTimestamp,pp.timescale,!1),Zp=Math.round(gp-pp.lastTimescaleUnits);if(Gp(Zp>=0),pp.lastTimescaleUnits+=Zp,pp.lastSample.timescaleUnitsToNextSample=Zp,!this.isFragmented){let op=Qp(pp.timeToSampleTable);if(Gp(op),1===op.sampleCount){op.sampleDelta=Zp;const gp=pp.timeToSampleTable[pp.timeToSampleTable.length-2];gp&&gp.sampleDelta===Zp&&(gp.sampleCount++,pp.timeToSampleTable.pop(),op=gp)}else op.sampleDelta!==Zp&&(op.sampleCount--,pp.timeToSampleTable.push(op={sampleCount:1,sampleDelta:Zp}));op.sampleDelta===zp?op.sampleCount++:pp.timeToSampleTable.push({sampleCount:1,sampleDelta:zp});const gp=Qp(pp.compositionTimeOffsetTable);Gp(gp),gp.sampleCompositionTimeOffset===Tp?gp.sampleCount++:pp.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Tp})}}else pp.lastTimescaleUnits=fT(op.decodeTimestamp,pp.timescale,!1),this.isFragmented||(pp.timeToSampleTable.push({sampleCount:1,sampleDelta:zp}),pp.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Tp}));pp.lastSample=op}if(pp.timestampProcessingQueue.length=0,Gp(pp.lastSample),Gp(null!==pp.lastTimescaleUnits),void 0!==op&&0===pp.lastSample.timescaleUnitsToNextSample){Gp("key"===op.type);const gp=fT(op.timestamp,pp.timescale,!1),Zp=Math.round(gp-pp.lastTimescaleUnits);pp.lastSample.timescaleUnitsToNextSample=Zp}}async registerSample(pp,op){"key"===op.type&&this.processTimestamps(pp,op),pp.timestampProcessingQueue.push(op),this.isFragmented?(pp.sampleQueue.push(op),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(pp,op):await this.addSampleToTrack(pp,op)}async addSampleToTrack(pp,op){if(!this.isFragmented&&(pp.samples.push(op),"reserve"===this.fastStart)){const op=pp.track.metadata.maximumPacketCount;if(Gp(void 0!==op),pp.samples.length>op)throw new Error(`Track #${pp.track.id} has already reached the maximum packet count (${op}). Either add less packets or increase the maximum packet count.`)}let gp=!1;if(pp.currentChunk){pp.currentChunk.startTimestamp=Math.min(pp.currentChunk.startTimestamp,op.timestamp);const Zp=op.timestamp-pp.currentChunk.startTimestamp;if(this.isFragmented){const Tp=this.trackDatas.every((gp=>{if(pp===gp)return"key"===op.type;const Zp=gp.sampleQueue[0];return Zp?"key"===Zp.type:gp.closed}));Zp>=this.minimumFragmentDuration&&Tp&&op.timestamp>this.maxWrittenTimestamp&&(gp=!0,await this.finalizeFragment())}else gp=Zp>=.5}else gp=!0;gp&&(pp.currentChunk&&await this.finalizeCurrentChunk(pp),pp.currentChunk={startTimestamp:op.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),Gp(pp.currentChunk),pp.currentChunk.samples.push(op),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,op.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,op.timestamp+op.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,op.timestamp))}async finalizeCurrentChunk(pp){if(Gp(!this.isFragmented),Gp(this.writer),!pp.currentChunk)return;pp.finalizedChunks.push(pp.currentChunk),this.finalizedChunks.push(pp.currentChunk);let op=pp.currentChunk.samples.length;if("audio"===pp.type&&pp.info.requiresPcmTransformation&&(op=pp.currentChunk.samples.reduce(((op,gp)=>op+fT(gp.duration,pp.timescale)),0)),0!==pp.compactlyCodedChunkTable.length&&Qp(pp.compactlyCodedChunkTable).samplesPerChunk===op||pp.compactlyCodedChunkTable.push({firstChunk:pp.finalizedChunks.length,samplesPerChunk:op}),"in-memory"!==this.fastStart){pp.currentChunk.offset=this.writer.getPos();for(const op of pp.currentChunk.samples)Gp(op.data),this.writer.write(op.data),op.data=null;await this.writer.flush()}else pp.currentChunk.offset=0}async interleaveSamples(){let pp=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(Gp(this.isFragmented),pp||this.allTracksAreKnown())pp:for(;;){let op=null,gp=1/0;for(const Tp of this.trackDatas){if(!pp&&0===Tp.sampleQueue.length&&!Tp.closed)break pp;Tp.sampleQueue.length>0&&Tp.sampleQueue[0].timestamp<gp&&(op=Tp,gp=Tp.sampleQueue[0].timestamp)}if(!op)break;const Zp=op.sampleQueue.shift();await this.addSampleToTrack(op,Zp)}}async finalizeFragment(){let pp=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(Gp(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const pp=this.initBoxWriter??this.boxWriter;Gp(pp),this.formatOptions.onMoov&&pp.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const op=VZ(this);if(pp.writeBox(op),this.formatOptions.onMoov){const{data:op,start:gp}=pp.writer.stopTrackingWrites();this.formatOptions.onMoov(op,gp)}if(this.isCmaf){Gp(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new Kg(this.writer);const pp=this.boxWriter.measureBox(UZ()),op=this.boxWriter.measureBox(rZ(this,0));this.segmentHeaderSize=pp+op,this.writer.seek(this.segmentHeaderSize)}}Gp(this.writer),Gp(this.boxWriter);const op=this.trackDatas.filter((pp=>pp.currentChunk));if(0===op.length)return void(pp&&await this.writer.flush());const gp=this.nextFragmentNumber++,Zp=lT(gp,op),Tp=this.writer.getPos(),zp=Tp+this.boxWriter.measureBox(Zp);let Op=zp+8,Dp=1/0;for(let bp=0;bp<op.length;bp++){const pp=op[bp];Gp(pp.currentChunk),Gp(null!==pp.startTimestampOffset),pp.currentChunk.offset=Op,pp.currentChunk.moofOffset=Tp,pp.currentChunk.trafIndex=bp,pp.currentChunk.startTimestamp-=pp.startTimestampOffset;for(const op of pp.currentChunk.samples)Op+=op.size,op.timestamp-=pp.startTimestampOffset,op.decodeTimestamp-=pp.startTimestampOffset;Dp=Math.min(Dp,pp.currentChunk.startTimestamp)}const ap=Op-zp,Bp=ap>=2**32;if(Bp)for(const bp of op)bp.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const Ip=lT(gp,op);if(this.boxWriter.writeBox(Ip),this.formatOptions.onMoof){const{data:pp,start:op}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(pp,op,Dp)}Gp(this.writer.getPos()===zp),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const lp=dZ(Bp);lp.size=ap,this.boxWriter.writeBox(lp),this.writer.seek(zp+(Bp?16:8));for(const bp of op)for(const pp of bp.currentChunk.samples)this.writer.write(pp.data),pp.data=null;if(this.formatOptions.onMdat){const{data:pp,start:op}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(pp,op)}for(const bp of op)bp.finalizedChunks.push(bp.currentChunk),this.finalizedChunks.push(bp.currentChunk),bp.currentChunk=null;pp&&await this.writer.flush()}async registerSampleFastStartReserve(pp,op){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(pp,op)):pp.sampleQueue.push(op)}async createFastStartReserveMdat(){Gp(this.writer),Gp(this.boxWriter),this.ensureOneEnabledTrack();const pp=VZ(this),op=this.boxWriter.measureBox(pp)+this.computeSampleTableSizeUpperBound()+4096;Gp(null!==this.ftypSize),this.writer.seek(this.ftypSize+op),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=dZ(!0),this.boxWriter.writeBox(this.mdat);for(const gp of this.trackDatas){for(const pp of gp.sampleQueue)await this.addSampleToTrack(gp,pp);gp.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){Gp("reserve"===this.fastStart);let pp=0;for(const op of this.trackDatas){const gp=op.track.metadata.maximumPacketCount;Gp(void 0!==gp),pp+=8*Math.ceil(2/3*gp),pp+=4*gp,pp+=8*Math.ceil(2/3*gp),pp+=12*Math.ceil(2/3*gp),pp+=4*gp,pp+=8*gp}return pp}async onTrackClose(pp){const op=await this.mutex.acquire(),gp=this.trackDatas.find((op=>op.track===pp));gp&&(gp.closed=!0,"subtitle"===gp.type&&"webvtt"===pp.source._codec&&await this.processWebVTTCues(gp,1/0),this.processTimestamps(gp)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),op()}ensureOneEnabledTrack(){for(const pp of["video","audio","subtitle"]){const op=this.trackDatas.filter((op=>op.type===pp));if(0===op.length)continue;if(!op.some((pp=>!1!==pp.track.metadata.disposition?.default))){const pp=op[0];pp.track.metadata.disposition={...pp.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){Gp(this.isFragmented);const pp=await this.mutex.acquire();try{for(const pp of this.trackDatas)"subtitle"===pp.type&&"webvtt"===pp.track.source._codec&&await this.processWebVTTCues(pp,1/0),this.processTimestamps(pp);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{pp()}}async finalize(){const pp=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const gp of this.trackDatas)gp.closed=!0,"subtitle"===gp.type&&"webvtt"===gp.track.source._codec&&await this.processWebVTTCues(gp,1/0),this.processTimestamps(gp);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const gp of this.trackDatas){await this.finalizeCurrentChunk(gp);const pp=KT(gp);if(pp>0){let op=0;for(const pp of gp.samples)op+=pp.size;gp.avgBitrate=Math.round(8*op/pp)}else gp.avgBitrate=0;let op=0,Zp=0,Tp=0;for(let zp=0;zp<gp.samples.length;zp++){const pp=gp.samples[zp];for(Zp+=pp.size;pp.decodeTimestamp-gp.samples[op].decodeTimestamp>=1;)Zp-=gp.samples[op].size,op++;Tp=Math.max(Tp,Zp)}if(gp.maxBitrate=8*Tp,null!==gp.startTimestampOffset)for(let zp=0;zp<gp.samples.length;zp++){const pp=gp.samples[zp];pp.timestamp-=gp.startTimestampOffset,pp.decodeTimestamp-=gp.startTimestampOffset}}if(Gp(this.writer),Gp(this.boxWriter),"in-memory"===this.fastStart){let pp;this.mdat=dZ(!1);for(let gp=0;gp<2;gp++){const op=VZ(this),gp=this.boxWriter.measureBox(op);pp=this.boxWriter.measureBox(this.mdat);let Zp=this.writer.getPos()+gp+pp;for(const Tp of this.finalizedChunks){Tp.offset=Zp;for(const{data:op}of Tp.samples)Gp(op),Zp+=op.byteLength,pp+=op.byteLength}if(Zp<2**32)break;pp>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const op=VZ(this);if(this.boxWriter.writeBox(op),this.formatOptions.onMoov){const{data:pp,start:op}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(pp,op)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=pp,this.boxWriter.writeBox(this.mdat);for(const gp of this.finalizedChunks)for(const pp of gp.samples)Gp(pp.data),this.writer.write(pp.data),pp.data=null;if(this.formatOptions.onMdat){const{data:pp,start:op}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(pp,op)}}else if(this.isFragmented)if(this.isCmaf){const pp=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(UZ()),this.boxWriter.writeBox(rZ(this,pp))}else{const pp=this.writer.getPos(),gp=(op=this.trackDatas,CZ("mfra",void 0,[...op.map(rT),dT()]));this.boxWriter.writeBox(gp);const Zp=this.writer.getPos()-pp;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(Zp)}else{Gp(this.mdat);const pp=this.boxWriter.offsets.get(this.mdat);Gp(void 0!==pp);const op=this.writer.getPos()-pp;if(this.mdat.size=op,this.mdat.largeSize=op>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:pp,start:op}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(pp,op)}const gp=VZ(this);if("reserve"===this.fastStart){Gp(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(gp);const pp=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:pp})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(gp);if(this.formatOptions.onMoov){const{data:pp,start:op}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(pp,op)}}var op;pp()}}var pz;!function(pp){pp[pp.EBML=440786851]="EBML",pp[pp.EBMLVersion=17030]="EBMLVersion",pp[pp.EBMLReadVersion=17143]="EBMLReadVersion",pp[pp.EBMLMaxIDLength=17138]="EBMLMaxIDLength",pp[pp.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",pp[pp.DocType=17026]="DocType",pp[pp.DocTypeVersion=17031]="DocTypeVersion",pp[pp.DocTypeReadVersion=17029]="DocTypeReadVersion",pp[pp.Void=236]="Void",pp[pp.Segment=408125543]="Segment",pp[pp.SeekHead=290298740]="SeekHead",pp[pp.Seek=19899]="Seek",pp[pp.SeekID=21419]="SeekID",pp[pp.SeekPosition=21420]="SeekPosition",pp[pp.Duration=17545]="Duration",pp[pp.Info=357149030]="Info",pp[pp.TimestampScale=2807729]="TimestampScale",pp[pp.MuxingApp=19840]="MuxingApp",pp[pp.WritingApp=22337]="WritingApp",pp[pp.Tracks=374648427]="Tracks",pp[pp.TrackEntry=174]="TrackEntry",pp[pp.TrackNumber=215]="TrackNumber",pp[pp.TrackUID=29637]="TrackUID",pp[pp.TrackType=131]="TrackType",pp[pp.FlagEnabled=185]="FlagEnabled",pp[pp.FlagDefault=136]="FlagDefault",pp[pp.FlagForced=21930]="FlagForced",pp[pp.FlagOriginal=21934]="FlagOriginal",pp[pp.FlagHearingImpaired=21931]="FlagHearingImpaired",pp[pp.FlagVisualImpaired=21932]="FlagVisualImpaired",pp[pp.FlagCommentary=21935]="FlagCommentary",pp[pp.FlagLacing=156]="FlagLacing",pp[pp.Name=21358]="Name",pp[pp.Language=2274716]="Language",pp[pp.LanguageBCP47=2274717]="LanguageBCP47",pp[pp.CodecID=134]="CodecID",pp[pp.CodecPrivate=25506]="CodecPrivate",pp[pp.CodecDelay=22186]="CodecDelay",pp[pp.SeekPreRoll=22203]="SeekPreRoll",pp[pp.DefaultDuration=2352003]="DefaultDuration",pp[pp.Video=224]="Video",pp[pp.PixelWidth=176]="PixelWidth",pp[pp.PixelHeight=186]="PixelHeight",pp[pp.DisplayWidth=21680]="DisplayWidth",pp[pp.DisplayHeight=21690]="DisplayHeight",pp[pp.DisplayUnit=21682]="DisplayUnit",pp[pp.AlphaMode=21440]="AlphaMode",pp[pp.Audio=225]="Audio",pp[pp.SamplingFrequency=181]="SamplingFrequency",pp[pp.Channels=159]="Channels",pp[pp.BitDepth=25188]="BitDepth",pp[pp.SimpleBlock=163]="SimpleBlock",pp[pp.BlockGroup=160]="BlockGroup",pp[pp.Block=161]="Block",pp[pp.BlockAdditions=30113]="BlockAdditions",pp[pp.BlockMore=166]="BlockMore",pp[pp.BlockAdditional=165]="BlockAdditional",pp[pp.BlockAddID=238]="BlockAddID",pp[pp.BlockDuration=155]="BlockDuration",pp[pp.ReferenceBlock=251]="ReferenceBlock",pp[pp.Cluster=524531317]="Cluster",pp[pp.Timestamp=231]="Timestamp",pp[pp.Cues=475249515]="Cues",pp[pp.CuePoint=187]="CuePoint",pp[pp.CueTime=179]="CueTime",pp[pp.CueTrackPositions=183]="CueTrackPositions",pp[pp.CueTrack=247]="CueTrack",pp[pp.CueClusterPosition=241]="CueClusterPosition",pp[pp.Colour=21936]="Colour",pp[pp.MatrixCoefficients=21937]="MatrixCoefficients",pp[pp.TransferCharacteristics=21946]="TransferCharacteristics",pp[pp.Primaries=21947]="Primaries",pp[pp.Range=21945]="Range",pp[pp.Projection=30320]="Projection",pp[pp.ProjectionType=30321]="ProjectionType",pp[pp.ProjectionPoseYaw=30323]="ProjectionPoseYaw",pp[pp.ProjectionPosePitch=30324]="ProjectionPosePitch",pp[pp.ProjectionPoseRoll=30325]="ProjectionPoseRoll",pp[pp.Attachments=423732329]="Attachments",pp[pp.AttachedFile=24999]="AttachedFile",pp[pp.FileDescription=18046]="FileDescription",pp[pp.FileName=18030]="FileName",pp[pp.FileMediaType=18016]="FileMediaType",pp[pp.FileData=18012]="FileData",pp[pp.FileUID=18094]="FileUID",pp[pp.Chapters=272869232]="Chapters",pp[pp.Tags=307544935]="Tags",pp[pp.Tag=29555]="Tag",pp[pp.Targets=25536]="Targets",pp[pp.TargetTypeValue=26826]="TargetTypeValue",pp[pp.TargetType=25546]="TargetType",pp[pp.TagTrackUID=25541]="TagTrackUID",pp[pp.TagEditionUID=25545]="TagEditionUID",pp[pp.TagChapterUID=25540]="TagChapterUID",pp[pp.TagAttachmentUID=25542]="TagAttachmentUID",pp[pp.SimpleTag=26568]="SimpleTag",pp[pp.TagName=17827]="TagName",pp[pp.TagLanguage=17530]="TagLanguage",pp[pp.TagString=17543]="TagString",pp[pp.TagBinary=17541]="TagBinary",pp[pp.ContentEncodings=28032]="ContentEncodings",pp[pp.ContentEncoding=25152]="ContentEncoding",pp[pp.ContentEncodingOrder=20529]="ContentEncodingOrder",pp[pp.ContentEncodingScope=20530]="ContentEncodingScope",pp[pp.ContentCompression=20532]="ContentCompression",pp[pp.ContentCompAlgo=16980]="ContentCompAlgo",pp[pp.ContentCompSettings=16981]="ContentCompSettings",pp[pp.ContentEncryption=20533]="ContentEncryption"}(pz||(pz={}));pz.EBML,pz.Segment,pz.SeekHead,pz.Info,pz.Cluster,pz.Tracks,pz.Cues,pz.Attachments,pz.Chapters,pz.Tags;const oz=new Uint32Array(256);for(let uz=0;uz<256;uz++){let pp=uz<<24;for(let op=0;op<8;op++)pp=2147483648&pp?pp<<1^79764919:pp<<1;oz[uz]=pp>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const gz=new Uint32Array(256);for(let uz=0;uz<256;uz++){let pp=uz<<24;for(let op=0;op<8;op++)pp=2147483648&pp?pp<<1^79764919:pp<<1;gz[uz]=pp>>>0&4294967295}const Zz=pp=>{let op=4294967295;for(let gp=0;gp<pp.length;gp++){const Zp=pp[gp];op=(op<<8^gz[op>>>24^Zp])>>>0}return op},Tz=new Uint8Array(16);{const pp=fp(Tz);Tz[0]=0,pp.setUint16(1,45069,!1),pp.setUint16(3,1,!1),Tz[5]=193,Tz[6]=0,Tz[7]=0,pp.setUint16(8,1,!1),pp.setUint16(10,61440,!1),pp.setUint32(12,Zz(Tz.subarray(0,12)),!1)}const zz=new Uint8Array(0);class Oz{constructor(pp,op,gp,Zp){let Tp=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,zp=arguments.length>5?arguments[5]:void 0,Op=arguments.length>6?arguments[6]:void 0;if(this.data=pp,this.type=op,this.timestamp=gp,this.duration=Zp,this.sequenceNumber=Tp,pp===zz&&void 0===zp)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===zp&&(zp=pp.byteLength),!(pp instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==op&&"delta"!==op)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(gp))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(Zp)||Zp<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(Tp))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(zp)||zp<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==Op&&("object"!==typeof Op||!Op))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==Op?.alpha&&!(Op.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==Op?.alphaByteLength&&(!Number.isInteger(Op.alphaByteLength)||Op.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=zp,this.sideData=Op??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===zz}get microsecondTimestamp(){return Math.trunc(jo*this.timestamp)}get microsecondDuration(){return Math.trunc(jo*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let pp=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:pp,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(pp,op){if(!(pp instanceof EncodedVideoChunk||pp instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const gp=new Uint8Array(pp.byteLength);return pp.copyTo(gp),new Oz(gp,pp.type,pp.timestamp/1e6,(pp.duration??0)/1e6,void 0,void 0,op)}clone(pp){if(void 0!==pp&&("object"!==typeof pp||null===pp))throw new TypeError("options, when provided, must be an object.");if(void 0!==pp?.data&&!(pp.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==pp?.type&&"key"!==pp.type&&"delta"!==pp.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==pp?.timestamp&&!Number.isFinite(pp.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==pp?.duration&&!Number.isFinite(pp.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==pp?.sequenceNumber&&!Number.isFinite(pp.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==pp?.sideData&&("object"!==typeof pp.sideData||null===pp.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new Oz(pp?.data??this.data,pp?.type??this.type,pp?.timestamp??this.timestamp,pp?.duration??this.duration,pp?.sequenceNumber??this.sequenceNumber,this.byteLength,pp?.sideData??this.sideData)}}var Dz;!function(pp){pp[pp.PCM=1]="PCM",pp[pp.IEEE_FLOAT=3]="IEEE_FLOAT",pp[pp.ALAW=6]="ALAW",pp[pp.MULAW=7]="MULAW",pp[pp.EXTENSIBLE=65534]="EXTENSIBLE"}(Dz||(Dz={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let az=-1/0,Bz=-1/0,Iz=null;"undefined"!==typeof FinalizationRegistry&&(Iz=new FinalizationRegistry((pp=>{const op=performance.now();"video"===pp.type?(op-az>=1e3&&(Xo._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),az=op),"undefined"!==typeof VideoFrame&&pp.data instanceof VideoFrame&&pp.data.close()):(op-Bz>=1e3&&(Xo._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),Bz=op),"undefined"!==typeof AudioData&&pp.data instanceof AudioData&&pp.data.close())})));const lz=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(lz);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class bz{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(pp){}close(){if(this._closingPromise)return;const pp=this._connectedTrack;if(!pp)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===pp.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==pp.output.state&&"finalized"!==pp.output.state&&pp.output._muxer.onTrackClose(pp)})()}async _flushOrWaitForOngoingClose(pp){return this._closingPromise??=(async()=>{await this._flushAndClose(pp),this._closed=!0})()}}class jz extends bz{constructor(pp){if(super(),!Vg.includes(pp))throw new TypeError(`Invalid video codec \'${pp}\'. Must be one of: ${Vg.join(", ")}.`);this._codec=pp}}const qz=(pp,op)=>{if(pp.metadata.hasOnlyKeyPackets&&"key"!==op.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class Cz extends jz{constructor(pp){super(pp)}add(pp,op){if(!(pp instanceof Oz))throw new TypeError("packet must be an EncodedPacket.");if(pp.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==op&&(!op||"object"!==typeof op))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),qz(this._connectedTrack,pp),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,pp,op)}}class iz extends bz{constructor(pp){if(super(),!Rg.includes(pp))throw new TypeError(`Invalid audio codec \'${pp}\'. Must be one of: ${Rg.join(", ")}.`);this._codec=pp}}class Uz extends bz{constructor(pp){if(super(),!Fg.includes(pp))throw new TypeError(`Invalid subtitle codec \'${pp}\'. Must be one of: ${Fg.join(", ")}.`);this._codec=pp}}class rz{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((pp=>Vg.includes(pp)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((pp=>Rg.includes(pp)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((pp=>Fg.includes(pp)))}_codecUnsupportedHint(pp){return""}_isFragmentedIsobmff(){return!1}}class dz extends rz{constructor(){let pp=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!pp||"object"!==typeof pp)throw new TypeError("options must be an object.");if(void 0!==pp.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(pp.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==pp.minimumFragmentDuration&&(!Uo(pp.minimumFragmentDuration)||pp.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==pp.onFtyp&&"function"!==typeof pp.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==pp.onMoov&&"function"!==typeof pp.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==pp.onMdat&&"function"!==typeof pp.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==pp.onMoof&&"function"!==typeof pp.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==pp.metadataFormat&&!["mdir","mdta","udta","auto"].includes(pp.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=pp}getSupportedTrackCounts(){const pp=2**32-1;return{video:{min:0,max:pp},audio:{min:0,max:pp},subtitle:{min:0,max:pp},total:{min:0,max:pp}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(pp){return new NT(pp,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class Vz extends dz{constructor(pp){super(pp)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Vg,...Sg,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Fg]}_codecUnsupportedHint(pp){return(new Sz).getSupportedCodecs().includes(pp)?" Switching to MOV will grant support for this codec.":""}}class vz extends dz{constructor(pp){super(pp)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Vg,...Sg,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Fg]}}class Sz extends dz{constructor(pp){super(pp)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Vg,...Rg]}_codecUnsupportedHint(pp){return(new Vz).getSupportedCodecs().includes(pp)?" Switching to MP4 will grant support for this codec.":""}}const Rz=["video","audio","subtitle"];class Fz{constructor(pp,op,gp,Zp,Tp){this.id=pp,this.output=op,this.type=gp,this.source=Zp,this.metadata=Tp}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(pp){if(!(pp instanceof Fz))throw new TypeError("other must be an OutputTrack.");if(this===pp)return!1;const op=Vo(this.metadata.group),gp=Vo(pp.metadata.group);for(const Zp of op){if(this.type!==pp.type&&gp.some((pp=>Zp===pp)))return!0;if(gp.some((pp=>Zp._pairedGroups.has(pp))))return!0}return!1}}class Az extends Fz{constructor(pp,op,gp,Zp){super(pp,op,"video",gp,Zp)}}class yz extends Fz{constructor(pp,op,gp,Zp){super(pp,op,"audio",gp,Zp)}}class sz extends Fz{constructor(pp,op,gp,Zp){super(pp,op,"subtitle",gp,Zp)}}class Jz{constructor(){this._pairedGroups=new Set}pairWith(pp){if(!(pp instanceof Jz))throw new TypeError("other must be an OutputTrackGroup.");if(this===pp)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(pp),pp._pairedGroups.add(this)}}const Lz=pp=>{if(!pp||"object"!==typeof pp)throw new TypeError("metadata must be an object.");if(void 0!==pp.languageCode&&(op=pp.languageCode,!bo.test(op)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var op;if(void 0!==pp.name&&"string"!==typeof pp.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==pp.disposition&&(pp=>{if(!pp||"object"!==typeof pp)throw new TypeError("disposition must be an object.");if(void 0!==pp.default&&"boolean"!==typeof pp.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==pp.primary&&"boolean"!==typeof pp.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==pp.forced&&"boolean"!==typeof pp.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==pp.original&&"boolean"!==typeof pp.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==pp.commentary&&"boolean"!==typeof pp.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==pp.hearingImpaired&&"boolean"!==typeof pp.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==pp.visuallyImpaired&&"boolean"!==typeof pp.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(pp.disposition),void 0!==pp.maximumPacketCount&&(!Number.isInteger(pp.maximumPacketCount)||pp.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==pp.bitrate&&(!Number.isFinite(pp.bitrate)||pp.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==pp.averageBitrate&&(!Number.isFinite(pp.averageBitrate)||pp.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==pp.group&&!(pp.group instanceof Jz)&&(!Array.isArray(pp.group)||pp.group.some((pp=>!(pp instanceof Jz)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class kz extends vo{get target(){const pp="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(pp);const op=this._getRootTarget();if(Co(op))throw new TypeError(pp);return op}constructor(pp){if(super(),this.state="pending",this.defaultTrackGroup=new Jz,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new zo,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!pp||"object"!==typeof pp)throw new TypeError("options must be an object.");if(!(pp.format instanceof rz))throw new TypeError("options.format must be an OutputFormat.");if(!(pp.target instanceof PT||pp.target instanceof ET))throw new TypeError("options.target must be a Target or a PathedTarget.");if(pp.target instanceof PT&&this._rememberTarget(pp.target),void 0!==pp.initTarget&&!(pp.initTarget instanceof PT)&&"function"!==typeof pp.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==pp.onFinalize&&"function"!==typeof pp.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=pp.format,this.kl=pp.target,this._onFinalize=pp.onFinalize??null,this._initTarget=pp.initTarget??null,this._initTarget instanceof PT&&this._rememberTarget(this._initTarget),this._muxer=pp.format._createMuxer(this)}_getTargetValidated(pp){Gp(this.kl instanceof ET);const op=this.kl.getTarget(pp),gp=pp=>{if(!(pp instanceof PT))throw new TypeError("getTarget must return a Target.");return pp};return Co(op)?op.then(gp):gp(op)}async _getTarget(pp){Gp(this.kl instanceof ET);const op=await this._getTargetValidated(pp);return this._emit("target",{target:op,request:pp,isRoot:pp.isRoot}),"canceled"===this.state?await op._close():this._rememberTarget(op),op}_rememberTarget(pp){this._unfinalizedTargets.add(pp),pp.on("finalized",(()=>this._unfinalizedTargets.delete(pp)),{once:!0})}async _getInitTarget(){if(Gp(null!==this._initTarget),this._initTarget instanceof PT)return this._initTarget;const pp=await this._initTarget();return"canceled"===this.state?await pp._close():this._rememberTarget(pp),pp}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.kl instanceof PT)return this._emit("target",{target:this.kl,request:null,isRoot:!0}),this._rootTarget=this.kl,this.kl;const pp={path:this.kl.rootPath,isRoot:!0,mimeType:this.format.mimeType},op=this._getTargetValidated(pp),gp=op=>("canceled"===this.state?op._close():this._rememberTarget(op),this._emit("target",{target:op,request:pp,isRoot:!0}),this._rootTarget=op,op);return Co(op)?this._rootTargetPromise=op.then(gp):gp(op)}_getRootWriter(pp){return this._rootWriterPromise??=(async()=>{const op=await this._getRootTarget(),gp=new wT(op,"boolean"===typeof pp?pp:pp(op));return gp.start(),gp})()}addVideoTrack(pp){let op=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(pp instanceof jz))throw new TypeError("source must be a VideoSource.");if(Lz(op),void 0!==op.rotation&&![0,90,180,270].includes(op.rotation))throw new TypeError(`Invalid video rotation: ${op.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==op.flip&&"boolean"!==typeof op.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==op.transformationMatrix&&(!Array.isArray(op.transformationMatrix)||9!==op.transformationMatrix.length||!op.transformationMatrix.every((pp=>Number.isFinite(pp)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==op.frameRate&&(!Number.isFinite(op.frameRate)||op.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${op.frameRate}. Must be a positive number.`);if(void 0!==op.hasOnlyKeyPackets&&"boolean"!==typeof op.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==op.canBeTransparent&&"boolean"!==typeof op.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==op.decoderConfig&&Gg({decoderConfig:op.decoderConfig},pp._codec),void 0!==op.primingPacket){if(!(op.primingPacket instanceof Oz))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===op.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const gp={...op};return gp.group??=this.defaultTrackGroup,this._addTrack(new Az(this.tracks.length+1,this,pp,gp))}addAudioTrack(pp){let op=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(pp instanceof iz))throw new TypeError("source must be an AudioSource.");if(Lz(op),void 0!==op.decoderConfig&&Pg({decoderConfig:op.decoderConfig},pp._codec),void 0!==op.primingPacket){if(!(op.primingPacket instanceof Oz))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===op.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const gp={...op};return gp.group??=this.defaultTrackGroup,this._addTrack(new yz(this.tracks.length+1,this,pp,gp))}addSubtitleTrack(pp){let op=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(pp instanceof Uz))throw new TypeError("source must be a SubtitleSource.");Lz(op);const gp={...op};return gp.group??=this.defaultTrackGroup,this._addTrack(new sz(this.tracks.length+1,this,pp,gp))}setMetadataTags(pp){if((pp=>{if(!pp||"object"!==typeof pp)throw new TypeError("tags must be an object.");if(void 0!==pp.title&&"string"!==typeof pp.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==pp.description&&"string"!==typeof pp.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==pp.artist&&"string"!==typeof pp.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==pp.album&&"string"!==typeof pp.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==pp.albumArtist&&"string"!==typeof pp.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==pp.trackNumber&&(!Number.isInteger(pp.trackNumber)||pp.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==pp.tracksTotal&&(!Number.isInteger(pp.tracksTotal)||pp.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==pp.discNumber&&(!Number.isInteger(pp.discNumber)||pp.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==pp.discsTotal&&(!Number.isInteger(pp.discsTotal)||pp.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==pp.genre&&"string"!==typeof pp.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==pp.date&&(!(pp.date instanceof Date)||Number.isNaN(pp.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==pp.beatsPerMinute&&(!Number.isInteger(pp.beatsPerMinute)||pp.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==pp.lyrics&&"string"!==typeof pp.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==pp.images){if(!Array.isArray(pp.images))throw new TypeError("tags.images, when provided, must be an array.");for(const op of pp.images){if(!op||"object"!==typeof op)throw new TypeError("Each image in tags.images must be an object.");if(!(op.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof op.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(op.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==pp.comment&&"string"!==typeof pp.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==pp.raw){if(!pp.raw||"object"!==typeof pp.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const op of Object.values(pp.raw))if(null!==op&&"string"!==typeof op&&(!Array.isArray(op)||!op.every((pp=>"string"===typeof pp)))&&!(op instanceof Uint8Array)&&!(op instanceof Ro)&&!(op instanceof Fo)&&!So(op))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(pp),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=pp}_addTrack(pp){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(pp.source._connectedTrack)throw new Error("Source is already used for a track.");const op=this.format.getSupportedTrackCounts(),gp=this.tracks.reduce(((op,gp)=>op+(gp.type===pp.type?1:0)),0),Zp=op[pp.type].max;if(gp===Zp)throw new Error(0===Zp?`${this.format._name} does not support ${pp.type} tracks.`:`${this.format._name} does not support more than ${Zp} ${pp.type} track`+(1===Zp?"":"s")+".");const Tp=op.total.max;if(this.tracks.length===Tp)throw new Error(`${this.format._name} does not support more than ${Tp} tracks`+(1===Tp?"":"s")+" in total.");if(pp.isVideoTrack()){const op=this.format.getSupportedVideoCodecs();if(0===op.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(pp.source._codec));if(!op.includes(pp.source._codec))throw new Error(`Codec \'${pp.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${op.map((pp=>`\'${pp}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(pp.source._codec))}else if(pp.isAudioTrack()){const op=this.format.getSupportedAudioCodecs();if(0===op.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(pp.source._codec));if(!op.includes(pp.source._codec))throw new Error(`Codec \'${pp.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${op.map((pp=>`\'${pp}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(pp.source._codec))}else if(pp.isSubtitleTrack()){const op=this.format.getSupportedSubtitleCodecs();if(0===op.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(pp.source._codec));if(!op.includes(pp.source._codec))throw new Error(`Codec \'${pp.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${op.map((pp=>`\'${pp}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(pp.source._codec))}return this.tracks.push(pp),pp.source._connectedTrack=pp,pp}hasEnoughTracks(){const pp=this.format.getSupportedTrackCounts();for(const gp of Rz){if(this.tracks.reduce(((pp,op)=>pp+(op.type===gp?1:0)),0)<pp[gp].min)return!1}const op=pp.total.min;return!(this.tracks.length<op)}async start(){const pp=this.format.getSupportedTrackCounts();for(const gp of Rz){const op=this.tracks.reduce(((pp,op)=>pp+(op.type===gp?1:0)),0),Zp=pp[gp].min;if(op<Zp)throw new Error(Zp===pp[gp].max?`${this.format._name} requires exactly ${Zp} ${gp} track${1===Zp?"":"s"}.`:`${this.format._name} requires at least ${Zp} ${gp} track${1===Zp?"":"s"}.`)}const op=pp.total.min;if(this.tracks.length<op)throw new Error(op===pp.total.max?`${this.format._name} requires exactly ${op} track`+(1===op?"":"s")+".":`${this.format._name} requires at least ${op} track`+(1===op?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(Xo._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const pp=this._mutex.acquire();try{await this._muxer.start();const pp=this.tracks.map((pp=>pp.source._start()));await Promise.all(pp)}finally{(await pp)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const pp=await this._mutex.acquire();try{const pp=this.tracks.map((pp=>pp.source._flushOrWaitForOngoingClose(!0)));await Promise.all(pp),await Promise.all([...this._unfinalizedTargets].map((pp=>pp._close()))),this._unfinalizedTargets.clear()}finally{pp()}})():void("finalized"===this.state&&Xo._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Xo._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const pp=await this._mutex.acquire();try{const pp=this.tracks.map((pp=>pp.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(pp),await this._muxer.finalize(),this._rootWriterPromise){const pp=await this._rootWriterPromise;pp.finalized||(await pp.flush(),await pp.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(op){throw this.state="canceled",op}finally{await Promise.all([...this._unfinalizedTargets].map((pp=>pp._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),pp()}})()}}class Mz{constructor(pp,op,gp,Zp,Tp){this.frameDurationS=gp,this.onFragment=Tp,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=op,this.lastTimestampUs=op;const zp=pp=>{this.boxes.push(pp)};this.output=new kz({format:new Vz({fastStart:"fragmented",minimumFragmentDuration:Zp,onFtyp:zp,onMoov:zp,onMoof:zp,onMdat:pp=>{zp(pp),this.fragmentDone()}}),target:new xT}),this.source=new Cz(pp),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(pp,op){const gp=new Uint8Array(pp.byteLength);pp.copyTo(gp),this.addData(gp,pp.type,pp.timestamp,op)}addData(pp,op,gp,Zp){const Tp=new Oz(pp,op,(gp-this.firstTimestampUs)/1e6,this.frameDurationS),zp=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,gp),this.pending=this.pending.then((()=>(this.addingTimestampUs=gp,this.source.add(Tp,zp?{decoderConfig:Zp}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var pp;const op=nz(this.boxes);this.boxes=[],this.onFragment({bytes:op,endUs:null!==(pp=this.addingTimestampUs)&&void 0!==pp?pp:this.lastTimestampUs+1e6*this.frameDurationS})}}function nz(pp){const op=new Uint8Array(pp.reduce(((pp,op)=>pp+op.byteLength),0));let gp=0;for(const Zp of pp)op.set(Zp,gp),gp+=Zp.byteLength;return op}class Xz{constructor(pp,op,gp,Zp){this.plan=pp,this.emit=gp,this.onSlotsLow=Zp,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=op}get partCount(){return this.nextIndex}addFragment(pp){let{bytes:op,endUs:gp}=pp;this.pendingBytes>0&&this.pendingBytes+op.byteLength>this.plan.maxBytes&&this.emitPending();let Zp=0;for(;op.byteLength-Zp>this.plan.maxBytes-this.pendingBytes;){const pp=this.plan.maxBytes-this.pendingBytes;this.hold(op.subarray(Zp,Zp+pp)),Zp+=pp,this.emitPending()}this.hold(op.subarray(Zp)),this.completeUntilUs=gp,gp-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(pp){this.pending.push(pp),this.pendingBytes+=pp.byteLength}emitPending(){var pp;const op=nz(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(pp=this.completeUntilUs)&&void 0!==pp?pp:this.partStartUs,this.emit({index:this.nextIndex++,bytes:op,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class mz{constructor(pp,op,gp,Zp){let Tp=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,Op=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=pp,this.partPlan=op,this.post=gp,this.onSegmentEncoded=Zp,this.journal=Tp,this.onMuxFailed=Op,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new zp,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(pp){this.clock.noteArrival(pp)}recordingMs(pp){return this.clock.recordingMs(pp)}requestCut(){this.cutRequested=!0}needsKeyFrame(pp){const op=null===this.segment?0:(pp-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||op>=this.segmentDurationMs))&&(this.pendingCutUs=pp);const gp=this.keyFrameMissed||this.pendingCutUs===pp;return this.cutRequested=!1,this.keyFrameMissed=!1,gp}onChunk(pp,op,gp){if(null!==op&&void 0!==op&&op.decoderConfig&&(this.decoderConfig=op.decoderConfig),null!==this.pendingCutUs&&pp.timestamp>=this.pendingCutUs){if("key"!==pp.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(pp.timestamp,gp),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const Zp=this.segment;if(null===Zp.journalHeader)return Zp.mp4.add(pp,this.decoderConfig),pp.byteLength;const Tp=new Uint8Array(pp.byteLength);return pp.copyTo(Tp),Zp.mp4.addData(Tp,pp.type,pp.timestamp,this.decoderConfig),Zp.chunkTimestampsUs.push(pp.timestamp),Zp.unjournaled.push({recordingId:Zp.journalHeader.recordingId,segmentId:Zp.journalId,index:Zp.chunkCount++,timestampUs:pp.timestamp,key:"key"===pp.type,data:Tp}),performance.now()-Zp.lastJournalMs>=250&&this.journalChunks(Zp),pp.byteLength}openSegment(pp,op){const gp=this.nextJournalId++,Zp=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:gp,containerCodec:op.containerCodec,codec:op.codec,width:op.width,height:op.height,fps:op.fps,decoderConfig:this.decoderConfig,firstTimestampUs:pp,epochOffsetMs:this.clock.epochOffsetMs}:null,Tp=[],zp=new Xz(this.partPlan,pp,(zp=>{this.postPart(gp,op,pp,zp,null===Zp?null:Tp)}),(()=>{var pp;(null===(pp=this.segment)||void 0===pp?void 0:pp.journalId)===gp&&this.requestCut()})),Op=this.partPlan.keyframeIntervalMs/1e3*.9,Dp=new Mz(op.containerCodec,pp,1/op.fps,Op,(pp=>{zp.addFragment(pp)}));return this.post({type:"videoSegmentOpened",journalId:gp}),{mp4:Dp,parts:zp,format:op,journalId:gp,journalHeader:Zp,unjournaled:[],chunkTimestampsUs:Tp,chunkCount:0,lastJournalMs:performance.now()}}postPart(pp,op,gp,Zp,Tp){const{width:zp,height:Op,codec:Dp,fps:ap}=op,{startMs:Bp}=function(pp,op,gp,Zp){const Tp=pp/1e3+gp;return{startMs:Tp,endMs:Tp+op/1e3+1e3/Zp}}(gp,0,this.clock.epochOffsetMs,ap),{completeUntilUs:Ip}=Zp,lp=null===Ip?Bp:this.recordingMs(Ip),bp=Zp.bytes.buffer,jp=null===Tp||null===Ip?null:function(pp,op){let gp=0,Zp=pp.length;for(;gp<Zp;){const Tp=gp+Zp>>1;pp[Tp]<op?gp=Tp+1:Zp=Tp}return gp}(Tp,Ip);this.post({type:"videoPart",journalId:pp,index:Zp.index,bytes:bp,meta:{startMs:Bp,endMs:lp,width:zp,height:Op,codec:Dp},completeUntilUs:Ip,completeUntilIndex:jp},[bp])}journalChunks(pp){const op=pp.journalHeader;null!==this.journal&&null!==op&&0!==pp.unjournaled.length&&(op.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...op},pp.unjournaled),pp.unjournaled=[],pp.lastJournalMs=performance.now())}closeSegment(pp){const op=this.segment;this.segment=null,this.pendingCutUs=null,null!==op&&(pp&&this.onSegmentEncoded(),this.journalChunks(op),this.finishing=this.finishing.then((async()=>{let pp=null;try{await op.mp4.finish()}catch(gp){pp=gp}op.parts.finish(),this.post({type:"videoSegmentClosed",journalId:op.journalId,parts:op.parts.partCount}),null!==pp&&(console.error("Failed to finish a session replay video segment.",pp),this.onMuxFailed(pp instanceof Error?pp.message:String(pp)))})).catch((pp=>{console.error("Failed to close a session replay video segment.",pp)})))}whenFinished(){return this.finishing}}function Wz(pp,op){return null!==pp&&op>=pp}class cz{constructor(pp,op,gp,Zp,Tp){let zp=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=pp,this.cssSize=gp,this.post=Zp,this.encoderPreference=Tp,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new cp,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new yp(function(pp){const op=Fp.map((op=>Ap(pp,op)));let gp=op.length-1;for(;gp>0&&op[gp].maxFps===op[gp-1].maxFps&&op[gp].maxMacroblocks===op[gp-1].maxMacroblocks;)gp--;return gp}(pp)),this.limiter=new Mp(pp.maxFps),this.captureFps=pp.maxFps,this.segmenter=new mz(pp.segmentDurationMs,op,Zp,(()=>{this.encoderFailures=0}),zp,(pp=>{this.stopVideo(`Muxer failed: ${pp}`)})),this.still=new jp(Zp),this.stats=this.emptyStats()}handleFrame(pp,op,gp){const Zp=performance.now();try{this.stats.deliveredFrames++;const Tp=pp.timestamp/1e3;if(this.segmenter.noteFrameArrival(Tp),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(Tp))return void this.stats.droppedForFpsCap++;if(this.still.offer(pp,this.segmenter.recordingMs(pp.timestamp)),null===gp)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(op),this.noteCaptureFps(gp,Zp),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(Wz(this.rebuildDueMs,Zp)||Wz(this.fpsRebuildDueMs,Zp)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=Wz(this.rebuildDueMs,Zp)?null:this.rebuildDueMs,this.fpsRebuildDueMs=Wz(this.fpsRebuildDueMs,Zp)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,pp)}finally{pp.close();const op=performance.now()-Zp;this.stats.workerBusyMs+=op,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,op),this.maybePostStats(Zp)}}resize(pp){0!==pp.width&&0!==pp.height&&(this.cssSize=pp,this.scheduleRebuildIfSizeChanged())}updateHealth(pp,op){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const gp=this.quality.getLevelIndex(),Zp=this.levelLimits().maxMacroblocks,Tp=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:pp,pingMs:op});if(this.backpressureDropsSinceHealth=0,Tp){const{maxFps:pp,maxMacroblocks:op}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:pp,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(pp),this.quality.getLevelIndex()<gp?this.rebuildDueMs=performance.now()+2e3:(null===this.active||op!==Zp||pp<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(pp){return this.hidden=pp,pp?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(pp){this.suspended=!0;const op=this.operations.then(pp).catch((pp=>{console.error("Session replay encoder operation failed.",pp)})).finally((()=>{this.operations===op&&(this.suspended=!1)}));return this.operations=op,op}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var pp;null===(pp=this.active)||void 0===pp||pp.encoder.close(),this.active=null}async drainAndCloseSegment(){const pp=this.active;null===pp||await async function(pp,op){let gp;const Zp=new Promise((pp=>{gp=setTimeout((()=>{pp(!1)}),op)}));try{return await Promise.race([pp.then((()=>!0)),Zp])}finally{clearTimeout(gp)}}(pp.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(pp,"flush timed out")}encode(pp,op){const gp=this.segmenter.needsKeyFrame(op.timestamp)||op.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;gp&&(this.lastKeyframeUs=op.timestamp);const Zp=this.scaleToEncoder(pp,op);try{pp.encoder.encode(Zp,{keyFrame:gp})}catch(Tp){return void(Tp instanceof DOMException&&("InvalidStateError"===Tp.name||"EncodingError"===Tp.name)?this.failEncoder(pp,Tp.message):++this.refusedFrames>=30?this.failEncoder(pp,`refused 30 frames in a row: ${String(Tp)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",Tp))}finally{Zp!==op&&Zp.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(pp,op){let gp=op;if(!this.scalerFailed)try{gp=this.scaler.scale(op,pp.size)}catch(Zp){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",Zp)}return gp.displayWidth===pp.size.width&&gp.displayHeight===pp.size.height||(pp.sentMismatchedFrame=!0),gp}onEncoderOutput(pp,op,gp){const Zp=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(pp,op,{containerCodec:gp.candidate.containerCodec,codec:gp.candidate.config.codec,width:gp.size.width,height:gp.size.height,fps:gp.fps}),this.stats.workerBusyMs+=performance.now()-Zp}noteBackingSize(pp){null!==this.backingSize&&sp(this.backingSize,pp)||(this.backingSize=pp,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(pp,op){this.captureFps=pp,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=op+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(pp){return!sp(pp.size,this.targetSize())||pp.maxMacroblocks!==this.levelLimits().maxMacroblocks||pp.fps!==this.encodeFps()}targetSize(){var pp;return function(pp,op,gp){const Zp=op.width*op.height<pp.width*pp.height?op:pp;let Tp=Jp(Math.max(Zp.width,64)),zp=Jp(Math.max(Zp.height,64));if(Lp({width:Tp,height:zp})>gp){const pp=Tp,op=zp;for(Tp=Jp(Tp*Math.sqrt(16*gp*16/(Tp*zp))),zp=Jp(Tp*op/pp);Lp({width:Tp,height:zp})>gp;)Tp-=2,zp=Jp(Tp*op/pp)}return{width:Tp,height:zp}}(this.cssSize,null!==(pp=this.backingSize)&&void 0!==pp?pp:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||sp(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const pp=performance.now(),op=this.encodeFps(),gp=this.targetSize(),{maxMacroblocks:Zp}=this.levelLimits(),Tp=Zp/this.config.maxMacroblocks,zp=function(pp){const op={width:pp.width,height:pp.height,bitrate:pp.bitrate,framerate:pp.maxFps},gp=[],Zp=[pp.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],Tp=pp.preferQualityLatency?Wp:mp;for(const zp of Zp)for(const pp of np)for(const Zp of Xp)for(const Op of Tp)gp.push({config:{...op,codec:pp,hardwareAcceleration:zp,bitrateMode:Zp,latencyMode:Op,avc:{format:"avc"}},containerCodec:"avc"});return gp.push({config:{...op,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),gp}({...gp,bitrate:Math.round(kp(this.config,gp,Tp)*op/this.config.maxFps),maxFps:op,...this.encoderPreference});let Op=null,Dp=0;for(let lp=this.firstViableCandidate;lp<zp.length&&null===Op;lp++){const pp=await VideoEncoder.isConfigSupported(zp[lp].config).catch((pp=>(console.warn("VideoEncoder.isConfigSupported threw.",zp[lp].config,pp),null)));null!==pp&&void 0!==pp&&pp.supported&&(Op=zp[lp],Dp=lp,this.firstViableCandidate=lp)}if(null===Op)return void this.markUnavailable(`No supported encoder config at ${gp.width}x${gp.height}`);const ap=new VideoEncoder({output:(pp,op)=>{this.onEncoderOutput(pp,op,Bp)},error:pp=>{this.failEncoder(Bp,pp.message)}}),Bp={encoder:ap,candidates:zp,candidateIndex:Dp,candidate:Op,size:gp,fps:op,maxMacroblocks:Zp,sentMismatchedFrame:!1};this.active=Bp,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=Wz(this.rebuildDueMs,pp)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{ap.configure(Op.config)}catch(Ip){return void this.failEncoder(Bp,Ip instanceof Error?Ip.message:String(Ip))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return Ap(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(pp,op){console.error("Session replay encoder failed.",pp.candidate.config,op),this.active===pp&&(this.active=null,"closed"!==pp.encoder.state&&pp.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(pp,op,gp){var Zp;let Tp=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const zp=null===(Zp=pp[op])||void 0===Zp?void 0:Zp.config.hardwareAcceleration;if(!("prefer-hardware"===zp&&gp||"no-preference"!==zp&&Tp))return op+1;for(let Op=op+1;Op<pp.length;Op++)if(pp[Op].config.hardwareAcceleration!==zp)return Op;return pp.length}(pp.candidates,pp.candidateIndex,pp.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${op}`))}stopVideo(pp){if(this.unavailable)return;const op=this.active;this.active=null,null!==op&&"closed"!==op.encoder.state&&op.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(pp)}markUnavailable(pp){console.warn(`Session replay video stopped: ${pp}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:pp})}))}maybePostStats(pp){var op,gp,Zp,Tp;const zp=pp-this.statsWindowStartMs;if(zp<5e3)return;const Op=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:zp,qualityLevel:this.quality.getLevelIndex(),codec:null!==(op=null===Op||void 0===Op?void 0:Op.candidate.config.codec)&&void 0!==op?op:null,hardwareAcceleration:null!==(gp=null===Op||void 0===Op?void 0:Op.candidate.config.hardwareAcceleration)&&void 0!==gp?gp:null,encodeWidth:null!==(Zp=null===Op||void 0===Op?void 0:Op.size.width)&&void 0!==Zp?Zp:0,encodeHeight:null!==(Tp=null===Op||void 0===Op?void 0:Op.size.height)&&void 0!==Tp?Tp:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=pp}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let Gz=null,wz=null,Pz=0;function Hz(pp){let op=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(pp,{transfer:op})}self.onmessage=pp=>{const op=pp.data;if("stillsInit"!==op.type)if(null===wz)switch(op.type){case"init":Gz=new cz(op.videoConfig,op.partPlan,op.cssSize,Hz,op.encoderPreference,op.journalRecordingId&&Sp.supported?{recordingId:op.journalRecordingId,journal:new Sp}:null);break;case"frame":if(null===Gz){console.warn("Session replay video worker got a frame before its pipeline started"),op.image.close();break}!function(pp,op,gp,Zp,Tp){if(op instanceof VideoFrame)return void pp.handleFrame(op,Zp,Tp);let zp;try{zp=new VideoFrame(op,{timestamp:gp})}catch(Op){return 0===Pz++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",Op),void(30===Pz&&pp.stopVideo(`Bitmap frames keep failing: ${Op instanceof Error?Op.message:String(Op)}`))}finally{op.close()}Pz=0,pp.handleFrame(zp,Zp,Tp)}(Gz,op.image,op.timestampUs,op.TO,op.captureFps);break;case"resize":Gz.resize(op.cssSize);break;case"health":Gz.updateHealth(op.gameFps,op.pingMs);break;case"hidden":Gz.setHidden(op.hidden);break;case"flush":Gz.flushSegment();break;case"cut":Gz.cutAtNextFrame();break;case"gameJoined":Gz.gameJoined()}else!function(pp,op){switch(op.type){case"frame":op.image instanceof ImageBitmap?pp.handleFrame(op.image,op.timestampUs,op.captureFps):op.image.close();break;case"hidden":pp.setHidden(op.hidden);break;case"flush":case"cut":case"gameJoined":pp.flush()}}(wz,op);else wz=new Cp(op.plan,Hz)}})();', "Worker", void 0, gp.p + "sessionReplayVideo.worker.158c2f4c.worker.js")
    }

    function bo(pp) {
      return Math.max(2, 2 * Math.floor(pp / 2))
    }

    function jo(pp) {
      return Math.ceil(pp.width / 16) * Math.ceil(pp.height / 16)
    }
    class qo {
      constructor(pp) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / pp
      }
      setMaxFps(pp) {
        const op = 1e3 / pp;
        this.nextDueMs += op - this.intervalMs, this.intervalMs = op
      }
      shouldKeep(pp) {
        return !(pp < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = pp - this.nextDueMs > this.intervalMs ? pp + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class Co {
      constructor(pp, op, gp) {
        this.budgetMsPerSecond = pp, this.minFps = op, this.smoothedCostMs = gp
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(pp) {
        const op = this.paused ? .5 : .05;
        this.smoothedCostMs += (pp - this.smoothedCostMs) * op
      }
      maxFps(pp) {
        return this.paused ? .1 : Math.min(pp, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class io {
      static isSupported() {
        const pp = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== pp && "requestFrame" in pp.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(pp, op, gp) {
        this.onFrame = op, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = pp.captureStream(0);
        const Zp = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in Zp ? Zp : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(gp), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const pp of this.stream.getTracks()) pp.stop();
        this.video.srcObject = null
      }
    }
    class Uo {
      constructor(pp, op, gp, Zp, Tp) {
        this.worker = pp, this.grab = Zp, this.events = Tp, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = gp.msPerSecond, this.frameCostFloorMs = gp.frameCostFloorMs, this.budget = new Co(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = op, this.captureFps = this.budgetedFps(), this.frameLimiter = new qo(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(pp) {
        if (this.stop(), this.render = pp, "stream" === this.grab.path) {
          const op = new io(pp.canvas, (pp => {
            this.onStreamFrame(pp)
          }), (pp => {
            this.stream === op && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${pp instanceof Error?pp.message:String(pp)}`))
          }));
          this.stream = op
        }
      }
      stop() {
        var pp;
        this.render = null, this.pendingGrab = null, null === (pp = this.stream) || void 0 === pp || pp.close(), this.stream = null
      }
      setMaxFps(pp) {
        this.wantedFps = pp, this.applyFps()
      }
      onAfterRender() {
        const pp = performance.timeOrigin + performance.now(),
          op = this.render;
        if (null === op) return;
        const gp = performance.now();
        if (null !== this.pendingGrab) {
          if (gp - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(pp)) return;
        const Zp = {
          startMs: gp,
          timestampUs: Math.round(1e3 * pp),
          TO: {
            width: op.canvas.width,
            height: op.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, Zp) : "bitmap" === this.grab.path ? this.grabBitmap(op.canvas, Zp) : this.grabVideoFrame(op.canvas, Zp)
      }
      requestStreamFrame(pp, op) {
        this.pendingGrab = op;
        try {
          pp.request()
        } catch (gp) {
          return this.pendingGrab = null, void this.grabFailed(gp)
        }
        op.syncMs = performance.now() - op.startMs
      }
      grabVideoFrame(pp, op) {
        let gp;
        try {
          gp = new VideoFrame(pp, {
            timestamp: op.timestampUs
          })
        } catch (Zp) {
          return void this.grabFailed(Zp)
        }
        this.deliver(gp, op), this.recordCost(Math.max(2 * (performance.now() - op.startMs), this.frameCostFloorMs))
      }
      grabBitmap(pp, op) {
        const gp = this.grab.cssSize(),
          Zp = function(pp, op, gp) {
            const Zp = op.width * op.height < pp.width * pp.height ? op : pp;
            let Tp = bo(Math.max(Zp.width, 64)),
              zp = bo(Math.max(Zp.height, 64));
            if (jo({
                width: Tp,
                height: zp
              }) > gp) {
              const pp = Tp,
                op = zp;
              for (Tp = bo(Tp * Math.sqrt(16 * gp * 16 / (Tp * zp))), zp = bo(Tp * op / pp); jo({
                  width: Tp,
                  height: zp
                }) > gp;) Tp -= 2, zp = bo(Tp * op / pp)
            }
            return {
              width: Tp,
              height: zp
            }
          }(0 === gp.width ? op.TO : gp, op.TO, this.grab.maxMacroblocks);
        this.pendingGrab = op, createImageBitmap(pp, {
          resizeWidth: Zp.width,
          resizeHeight: Zp.height,
          resizeQuality: "low"
        }).then((pp => {
          this.pendingGrab === op ? (this.pendingGrab = null, this.deliverMeasured(pp, op)) : pp.close()
        }), (pp => {
          this.pendingGrab === op && (this.pendingGrab = null, this.grabFailed(pp))
        })), op.syncMs = performance.now() - op.startMs
      }
      onStreamFrame(pp) {
        const op = this.pendingGrab;
        if (null === op) return;
        this.pendingGrab = null;
        const gp = performance.now();
        let Zp;
        try {
          Zp = new VideoFrame(pp, {
            timestamp: op.timestampUs
          })
        } catch (Tp) {
          return void this.grabFailed(Tp)
        }
        op.syncMs += performance.now() - gp, this.deliverMeasured(Zp, op)
      }
      deliverMeasured(pp, op) {
        const gp = performance.now();
        this.deliver(pp, op), this.recordCost(Math.max(op.syncMs + performance.now() - gp, this.frameCostFloorMs))
      }
      deliver(pp, op) {
        const gp = {
          type: "frame",
          image: pp,
          timestampUs: op.timestampUs,
          TO: op.TO,
          captureFps: op.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(gp, [pp])
        } catch (Zp) {
          return pp.close(), void this.grabFailed(Zp)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(pp) {
        this.budget.record(pp), this.applyFps()
      }
      grabFailed(pp) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", pp);
        !(pp instanceof DOMException && "InvalidStateError" === pp.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${pp instanceof Error?pp.message:String(pp)}`))
      }
      applyFps() {
        const pp = this.budgetedFps();
        if (pp === this.captureFps) return;
        this.captureFps = pp, this.frameLimiter.setMaxFps(pp);
        const op = this.budgetMsPerSecond > 0 && this.budget.paused;
        op !== this.paused && (this.paused = op, this.events.pausedChanged(op, this.budget.averageCostMs), op && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var ro = gp(1678);
    class Vo {
      constructor(pp) {
        this.events = pp, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var pp;
        const op = (0, ro.N)().gameRender();
        if (null === op || op.canvas === this.canvas) return op;
        const gp = null !== this.canvas;
        return this.canvas = op.canvas, this.observe(op.canvas, null !== (pp = op.contextEvents) && void 0 !== pp ? pp : op.canvas), gp ? this.events.onCanvasSwapped(op) : this.events.onFirstCanvas(op), op
      }
      stop() {
        var pp, op;
        null === (pp = this.resizeObserver) || void 0 === pp || pp.disconnect(), null === (op = this.listeners) || void 0 === op || op.abort()
      }
      observe(pp, op) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: gp
        } = this.listeners;
        op.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: gp
        }), op.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: gp
        });
        const Zp = pp.getBoundingClientRect();
        this.size = {
          width: Math.round(Zp.width),
          height: Math.round(Zp.height)
        }, this.resizeObserver = new ResizeObserver((pp => {
          const op = pp[pp.length - 1].contentRect,
            gp = {
              width: Math.round(op.width),
              height: Math.round(op.height)
            };
          0 !== gp.width && 0 !== gp.height && (this.size = gp, this.events.onResized(gp))
        })), this.resizeObserver.observe(pp)
      }
    }
    const vo = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      So = 12e4;
    class Ro extends Error {
      constructor(pp, op) {
        super(op), this.reason = pp
      }
    }
    class Fo {
      constructor(pp, op, gp, Zp, Tp) {
        this.access = pp, this.uploadToken = op, this.transport = gp, this.callbacks = Zp, this.options = Tp, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(pp) {
        return this.segments.has(pp)
      }
      open(pp, op) {
        this.segments.set(pp, {
          journalId: pp,
          sequence: op,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(pp, op) {
        const gp = this.segments.get(pp);
        if (void 0 !== gp) {
          gp.parts.push(op), gp.bytes += op.bytes.byteLength, !gp.cut && null === gp.totalParts && gp.bytes > this.options.maxHeldBytes / 2 && (gp.cut = !0, this.callbacks.cut());
          for (const pp of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(pp, "byteCap"), this.downUntilMs = this.options.nowMs() + So
          }
          this.pump()
        }
      }
      close(pp, op) {
        const gp = this.segments.get(pp);
        void 0 !== gp && (gp.totalParts = op, this.pump())
      }
      forget(pp) {
        this.segments.delete(pp)
      }
      releaseAll() {
        for (const pp of this.segments.values()) pp.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: pp.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let pp = 0;
        for (const op of this.segments.values()) pp += op.bytes;
        return pp
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let op = this.nextWork(); null !== op; op = this.nextWork()) try {
            await this.advance(op)
          } catch (pp) {
            const gp = pp instanceof Ro ? pp.reason : "unreachable",
              Zp = "unreachable" === gp || "refused" === gp;
            console.warn(`Session replay part joiner failed on video segment ${op.sequence}; uploading ${Zp?"every held segment":"it"} straight to storage.`, pp), "unreachable" === gp && (this.downUntilMs = this.options.nowMs() + So);
            for (const Tp of Zp ? [...this.segments.values()] : [op]) this.handBack(Tp, gp)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const pp of this.segments.values())
          if (pp.sentParts < pp.parts.length || pp.totalParts === pp.parts.length) return pp;
        return null
      }
      async advance(pp) {
        if (pp.sentParts < pp.parts.length) return this.expectHeld(await this.sendPart(pp, pp.parts[pp.sentParts])), void pp.sentParts++;
        for (let op = 0; this.owns(pp.journalId); op++) {
          const gp = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: pp.sequence,
            parts: pp.parts.length
          })));
          if (!this.owns(pp.journalId)) return;
          if ("stored" === gp.outcome && gp.stored.parts === pp.parts.length) return this.segments.delete(pp.journalId), void this.callbacks.stored(pp.journalId, pp.sequence, gp.stored);
          if ("missing" !== gp.outcome || op >= 2) throw this.failure(gp);
          for (const op of gp.parts) {
            if (!this.owns(pp.journalId)) return;
            const gp = pp.parts[op];
            if (void 0 === gp) throw new Ro("missing", `the joiner asked for part ${op} of ${pp.parts.length}`);
            this.expectHeld(await this.sendPart(pp, gp))
          }
        }
      }
      sendPart(pp, op) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: pp.sequence,
          index: op.index,
          meta: {
            ...op.meta,
            startMs: Math.round(op.meta.startMs),
            endMs: Math.round(op.meta.endMs)
          },
          completeUntilUs: op.completeUntilUs
        }, op.bytes)))
      }
      expectHeld(pp) {
        if ("buffered" !== pp.outcome) throw this.failure(pp)
      }
      failure(pp) {
        if ("refused" === pp.outcome) return this.refused = !0, new Ro("refused", `refused: ${pp.reason}`);
        const op = "stored" === pp.outcome ? "shortStored" : "missing" === pp.outcome ? "missing" : "closed";
        return new Ro(op, `answered ${pp.outcome}`)
      }
      async request(pp) {
        for (let gp = 1;; gp++) {
          try {
            return await pp()
          } catch (op) {
            if (gp >= 3) throw op
          }
          await this.options.wait(1e3 * 2 ** (gp - 1))
        }
      }
      handBack(pp, op) {
        this.segments.delete(pp.journalId) && (this.stats.handBacks[op]++, this.callbacks.handBack(pp.journalId, pp.sequence, pp.parts, pp.totalParts))
      }
    }
    const Ao = Mp.b;
    class yo {
      constructor(pp, op, gp, Zp) {
        let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = pp, this.uploadToken = op, this.nextTelemetrySequence = gp, this.queuedDomAfter = Zp, this.nowMs = Tp, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(pp, op, gp, Zp, Tp) {
        const zp = this.segment(pp, op, gp, Zp);
        if (void 0 === Tp) return void this.request(zp, 0);
        const Op = Tp.then((() => {
          this.stopped || this.segments.get(Jo(pp, op)) !== zp || zp.requested || this.request(zp, 0), this.videoDue === Op && (this.videoDue = null)
        }));
        this.videoDue = Op
      }
      async takeDom(pp) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, pp);
        const op = this.dom;
        if ((null === op || void 0 === op ? void 0 : op.sequence) !== pp) return;
        this.dom = null;
        const gp = await op.upload;
        return void 0 !== gp && so(gp, this.nowMs()) ? gp.upload : void 0
      }
      async get(pp, op, gp, Zp, Tp) {
        const zp = this.segment(pp, op, gp, Tp),
          Op = zp.requests.find((pp => Zp >= pp.first && Zp < pp.end));
        if (void 0 === this.valid(zp, Zp) && void 0 !== Op) {
          const pp = await Op.answer.catch((() => null));
          if (null !== pp && "rejected" in pp) return pp
        }
        let Dp = this.valid(zp, Zp);
        if (void 0 === Dp) {
          const pp = await this.request(zp, Zp).answer;
          if ("rejected" in pp) return pp;
          Dp = pp[0]
        }
        return Dp
      }
      takeTelemetry(pp) {
        const op = this.telemetry;
        if ((null === op || void 0 === op ? void 0 : op.sequence) === pp) return this.telemetry = null, so(op.held, this.nowMs()) ? op.held.target : void 0
      }
      peek(pp, op, gp) {
        const Zp = this.segments.get(Jo(pp, op));
        return void 0 === Zp ? void 0 : this.valid(Zp, gp)
      }
      expire(pp, op, gp) {
        const Zp = this.segments.get(Jo(pp, op)),
          Tp = null === Zp || void 0 === Zp ? void 0 : Zp.held.get(gp);
        if (void 0 !== Zp && void 0 !== Tp)
          for (const [zp, Op] of Zp.held) Op.expiresAtMs <= Tp.expiresAtMs && Zp.held.delete(zp)
      }
      stop() {
        this.stopped = !0
      }
      forget(pp, op) {
        this.segments.delete(Jo(pp, op))
      }
      segment(pp, op, gp, Zp) {
        const Tp = Jo(pp, op);
        let zp = this.segments.get(Tp);
        return void 0 === zp && (zp = {
          kind: pp,
          sequence: op,
          contentType: gp,
          slots: Zp,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(Tp, zp)), zp
      }
      valid(pp, op) {
        const gp = pp.held.get(op);
        return void 0 !== gp && so(gp, this.nowMs()) ? gp.target : void 0
      }
      telemetryToAskFor() {
        const pp = this.nextTelemetrySequence(),
          op = this.telemetry;
        return this.telemetryAsked === pp || null !== op && op.sequence === pp && so(op.held, this.nowMs()) ? null : pp
      }
      domToAskFor() {
        var pp;
        const op = this.queuedDomAfter(this.domTaken);
        return null === op || op.sequence === (null === (pp = this.dom) || void 0 === pp ? void 0 : pp.sequence) ? null : op
      }
      request(pp, op) {
        const gp = op < pp.slots.count ? pp.slots.count : op + 1,
          Zp = this.nowMs();
        pp.requested = !0;
        const Tp = "video" === pp.kind ? this.telemetryToAskFor() : null;
        null !== Tp && (this.telemetryAsked = Tp);
        const zp = "video" === pp.kind ? this.domToAskFor() : null,
          Op = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: pp.kind,
            sequence: pp.sequence,
            contentType: pp.contentType,
            parts: {
              first: op,
              count: gp - op,
              maxBytes: pp.slots.maxBytes
            },
            ...null === Tp ? {} : {
              nextTelemetry: {
                sequence: Tp,
                maxBytes: Ao
              }
            },
            ...null === zp ? {} : {
              dom: zp
            }
          });
        if (null !== zp) {
          const pp = Op.then((pp => {
            if ("rejected" in pp || void 0 === pp.domUpload) return;
            const {
              expiresInSecs: op,
              ...gp
            } = pp.domUpload;
            return {
              upload: gp,
              expiresAtMs: Zp + 1e3 * op
            }
          }), (() => {
            var pp;
            (null === (pp = this.dom) || void 0 === pp ? void 0 : pp.sequence) === zp.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: zp.sequence,
            upload: pp
          }
        }
        const Dp = Op.then((gp => {
            var zp, Op;
            if ("rejected" in gp) return gp;
            const Dp = Zp + 1e3 * gp.expiresInSecs;
            gp.targets.forEach(((gp, Zp) => {
              pp.held.set(op + Zp, {
                target: gp,
                expiresAtMs: Dp
              })
            }));
            return null !== Tp && Tp >= this.nextTelemetrySequence() && (null !== (zp = null === (Op = this.telemetry) || void 0 === Op ? void 0 : Op.sequence) && void 0 !== zp ? zp : -1) <= Tp && void 0 !== gp.telemetryTarget && (this.telemetry = {
              sequence: Tp,
              held: {
                target: gp.telemetryTarget,
                expiresAtMs: Dp
              }
            }), gp.targets
          })),
          ap = {
            first: op,
            end: gp,
            answer: Dp
          };
        pp.requests.push(ap);
        const Bp = () => {
          pp.requests.splice(pp.requests.indexOf(ap), 1), null !== Tp && this.telemetryAsked === Tp && (this.telemetryAsked = null)
        };
        return Dp.then(Bp, Bp), ap
      }
    }

    function so(pp, op) {
      return pp.expiresAtMs - 6e4 > op
    }

    function Jo(pp, op) {
      return `${pp}:${op}`
    }
    const Lo = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function ko(pp) {
      return new Promise((op => {
        const gp = () => {
            clearTimeout(Zp), window.removeEventListener("online", gp), op()
          },
          Zp = setTimeout(gp, pp);
        window.addEventListener("online", gp)
      }))
    }
    const Mo = ["video", "dom"],
      no = "video",
      Xo = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      mo = "an earlier part of its segment was dropped",
      Wo = new Set([403, 408, 409, 429]),
      co = new Set(["RequestTimeout", "IncompleteBody"]);
    class Go {
      constructor(pp, op, gp, Zp) {
        this.transport = pp, this.uploadToken = op, this.options = gp, this.callbacks = Zp, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new yo(pp, op, (() => {
          var pp;
          return null !== (pp = this.nextSequence.get("telemetry")) && void 0 !== pp ? pp : 0
        }), (pp => {
          const op = this.queue.find((op => "dom" === op.kind && op.sequence > pp));
          return void 0 === op ? null : {
            sequence: op.sequence,
            byteLength: op.bytes.byteLength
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
        return this.queue.map((pp => {
          let {
            kind: op,
            sequence: gp,
            meta: Zp
          } = pp;
          return {
            kind: op,
            sequence: gp,
            meta: Zp
          }
        }))
      }
      openSegment(pp, op, gp, Zp) {
        const Tp = this.takeSequence(pp);
        return this.prefetchTargets(pp, Tp, op, gp, Zp), Tp
      }
      prefetchTargets(pp, op, gp, Zp, Tp) {
        this.stopped || this.targets.prefetch(pp, op, gp, Zp, Tp)
      }
      peekTarget(pp, op, gp) {
        return this.targets.peek(pp, op, gp)
      }
      closeSegment(pp, op) {
        this.targets.forget(pp, op), pp === no && this.brokenSegments.delete(op)
      }
      enqueue(pp) {
        var op, gp, Zp;
        const Tp = null !== (op = null !== (gp = null === (Zp = pp.part) || void 0 === Zp ? void 0 : Zp.sequence) && void 0 !== gp ? gp : pp.sequence) && void 0 !== op ? op : null;
        if (this.stopped) return this.callbacks.onDropped(pp, "uploader stopped", Tp), null;
        if (null !== Tp && pp.kind === no && this.brokenSegments.has(Tp)) return this.callbacks.onDropped(pp, mo, Tp), null;
        "still" === pp.kind && this.removeQueued(pp.kind);
        const zp = {
            ...pp,
            sequence: null !== Tp && void 0 !== Tp ? Tp : this.takeSequence(pp.kind)
          },
          Op = this.queue.findIndex(((op, gp) => (gp > 0 || !this.uploadInFlight) && Xo[op.kind] > Xo[pp.kind]));
        return this.queue.splice(-1 === Op ? this.queue.length : Op, 0, zp), this.queuedBytes += pp.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(zp) ? zp.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const pp of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= pp.bytes.byteLength, this.callbacks.onDropped(pp, "uploader stopped", pp.sequence)
      }
      takeSequence(pp) {
        var op;
        const gp = null !== (op = this.nextSequence.get(pp)) && void 0 !== op ? op : 0;
        return this.nextSequence.set(pp, gp + 1), gp
      }
      removeQueued(pp) {
        for (let op = this.queue.length - 1; op >= (this.uploadInFlight ? 1 : 0); op--)
          if (this.queue[op].kind === pp) {
            const [pp] = this.queue.splice(op, 1);
            this.queuedBytes -= pp.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const pp of Mo)
          for (const op of [!1, !0])
            for (let gp = this.uploadInFlight ? 1 : 0; gp < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const Zp = this.queue[gp];
              if (Zp.kind !== pp || !0 === Zp.dropLast && !op) {
                gp++;
                continue
              }
              const [Tp] = this.queue.splice(gp, 1);
              this.queuedBytes -= Tp.bytes.byteLength, this.callbacks.onDropped(Tp, "backlog over cap", Tp.sequence), this.segmentBroken(Tp)
            }
      }
      segmentBroken(pp) {
        if (void 0 !== pp.part && pp.kind === no) {
          this.brokenSegments.add(pp.sequence);
          for (let op = this.queue.length - 1; op >= (this.uploadInFlight ? 1 : 0); op--) {
            const gp = this.queue[op];
            gp.kind === no && void 0 !== gp.part && gp.sequence === pp.sequence && (this.queue.splice(op, 1), this.queuedBytes -= gp.bytes.byteLength, this.callbacks.onDropped(gp, mo, gp.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const pp = this.queue[0];
            this.uploadInFlight = !0;
            const op = await this.upload(pp);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= pp.bytes.byteLength, "uploaded" !== op.type ? (this.callbacks.onDropped(pp, op.reason, pp.sequence), this.segmentBroken(pp), "refused" !== op.type || this.stopped || "telemetry" !== pp.kind || (console.warn(`Session replay uploads refused (${op.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(op.reason))) : this.callbacks.onUploaded(pp, pp.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(pp) {
        let op = null,
          gp = 0;
        for (let Tp = 1;; Tp++) {
          try {
            if (null === op) {
              const gp = await this.requestTarget(pp);
              if ("rejected" in gp) {
                if (!gp.retryable) return {
                  type: "refused",
                  reason: gp.reason
                };
                throw new Error(`rejected for now: ${gp.reason}`)
              }
              op = gp
            }
            try {
              "put" === op.type ? await this.transport.put(op.url, pp.bytes, pp.contentType, op.ifNoneMatch) : await this.transport.post(op.target, pp.bytes, pp.contentType)
            } catch (Zp) {
              if (Zp instanceof po.d && null !== Zp.status && Zp.status < 500 && !Wo.has(Zp.status) && (null === Zp.storageCode || !co.has(Zp.storageCode))) return console.warn(`Session replay ${pp.kind} segment ${pp.sequence} refused by storage:`, Zp), {
                type: "dropped",
                reason: Zp.message
              };
              throw Zp
            }
            return {
              type: "uploaded"
            }
          } catch (Zp) {
            const Tp = Zp instanceof Error ? Zp.message : String(Zp),
              zp = void 0 === pp.part ? "" : ` part ${pp.part.index}`;
            if (console.warn(`Session replay ${pp.kind} segment ${pp.sequence}${zp} upload failed:`, Zp), Zp instanceof po.d && (403 === Zp.status && (op = null, void 0 !== pp.part && this.targets.expire(pp.kind, pp.sequence, pp.part.index)), ++gp >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: Tp
            }
          }
          const zp = Math.min(3e4, this.options.baseBackoffMs * 2 ** (Tp - 1));
          if (await this.options.wait(zp * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(pp) {
        const {
          part: op
        } = pp;
        if (void 0 !== op) {
          const gp = await this.targets.get(pp.kind, pp.sequence, pp.contentType, op.index, op.slots);
          return "rejected" in gp ? gp : {
            type: "post",
            target: gp
          }
        }
        const gp = "dom" === pp.kind ? await this.targets.takeDom(pp.sequence) : void 0;
        if (void 0 !== gp) return {
          type: "put",
          url: gp.uploadUrl,
          ifNoneMatch: gp.ifNoneMatch
        };
        const Zp = "telemetry" === pp.kind && pp.bytes.byteLength <= Ao ? this.targets.takeTelemetry(pp.sequence) : void 0;
        if (void 0 !== Zp) return {
          type: "post",
          target: Zp
        };
        const Tp = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: pp.kind,
          sequence: pp.sequence,
          contentType: pp.contentType,
          byteLength: pp.bytes.byteLength
        });
        return "rejected" in Tp ? Tp : {
          type: "put",
          url: Tp.uploadUrl,
          ifNoneMatch: Tp.ifNoneMatch
        }
      }
    }

    function wo(pp) {
      return 8 + pp
    }
    class Po {
      constructor(pp, op, gp, Zp, Tp) {
        let zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = pp, this.slots = op, this.manifest = gp, this.journal = Zp, this.cut = Tp, this.joiner = zp, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(pp, op) {
        switch (pp.type) {
          case "videoSegmentOpened": {
            var gp, Zp;
            if (null !== (gp = this.joiner) && void 0 !== gp && gp.accepting) {
              var Tp;
              const op = this.uploader.takeSequence("video");
              this.joiner.open(pp.journalId, op), this.openJournalId = pp.journalId, null === (Tp = this.journal) || void 0 === Tp || Tp.videoQueued(pp.journalId, op);
              break
            }
            const zp = this.uploader.openSegment("video", "video/mp4", this.slots, op);
            this.segments.set(pp.journalId, {
              sequence: zp,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = pp.journalId, null === (Zp = this.journal) || void 0 === Zp || Zp.videoQueued(pp.journalId, zp);
            break
          }
          case "videoPart": {
            var zp;
            if (null !== (zp = this.joiner) && void 0 !== zp && zp.owns(pp.journalId)) {
              const {
                index: op,
                bytes: gp,
                meta: Zp,
                completeUntilUs: Tp,
                completeUntilIndex: zp
              } = pp;
              this.joiner.addPart(pp.journalId, {
                index: op,
                bytes: gp,
                meta: Zp,
                completeUntilUs: Tp,
                completeUntilIndex: zp
              });
              break
            }
            const op = this.segments.get(pp.journalId);
            void 0 !== op && this.enqueuePart(pp.journalId, op.sequence, pp);
            break
          }
          case "videoSegmentClosed": {
            var Op;
            if (null !== (Op = this.joiner) && void 0 !== Op && Op.owns(pp.journalId)) {
              var Dp;
              if (this.openJournalId === pp.journalId && (this.openJournalId = null), pp.parts > 0) this.joiner.close(pp.journalId, pp.parts);
              else this.joiner.forget(pp.journalId), null === (Dp = this.journal) || void 0 === Dp || Dp.videoSettled(pp.journalId);
              break
            }
            const op = this.segments.get(pp.journalId);
            if (void 0 === op) break;
            op.totalParts = pp.parts, this.openJournalId === pp.journalId && (this.openJournalId = null), this.maybeDone(pp.journalId, op);
            break
          }
        }
      }
      joinedStored(pp, op, gp) {
        this.manifest.setVideoSegment(op, gp.meta, null), this.storedWhole.set(op, pp)
      }
      joinedHandedBack(pp, op, gp, Zp) {
        const Tp = {
          sequence: op,
          settledParts: 0,
          totalParts: Zp,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(pp, Tp), this.uploader.prefetchTargets("video", op, "video/mp4", this.slots);
        for (const zp of gp) this.enqueuePart(pp, op, zp)
      }
      enqueuePart(pp, op, gp) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: gp.bytes,
          meta: {
            type: "video",
            meta: gp.meta,
            journalId: pp,
            index: gp.index,
            completeUntilUs: gp.completeUntilUs,
            completeUntilIndex: gp.completeUntilIndex
          },
          part: {
            sequence: op,
            index: gp.index,
            slots: this.slots
          }
        })
      }
      landed(pp, op) {
        if (null !== pp.completeUntilUs && pp.meta.endMs > pp.meta.startMs) {
          var gp, Zp;
          const Tp = this.segments.get(pp.journalId);
          void 0 !== Tp && (Tp.landedParts = pp.index + 1), this.manifest.setVideoSegment(op, pp.meta, pp.index + 1), null === (gp = this.journal) || void 0 === gp || gp.videoPartLanded(pp.journalId, {
            partsLanded: pp.index + 1,
            completeUntilUs: pp.completeUntilUs,
            meta: pp.meta
          }, null !== (Zp = pp.completeUntilIndex) && void 0 !== Zp ? Zp : 0)
        }
        this.settled(pp)
      }
      dropped(pp) {
        this.settled(pp), pp.journalId === this.openJournalId && pp.journalId !== this.cutJournalId && (this.cutJournalId = pp.journalId, this.cut())
      }
      listed(pp, op) {
        if (null !== op)
          for (const [Zp, Tp] of this.segments) Tp.sequence === pp && (Tp.listedParts = Math.max(Tp.listedParts, op), this.maybeDone(Zp, Tp));
        else {
          const op = this.storedWhole.get(pp);
          var gp;
          void 0 !== op && (this.storedWhole.delete(pp), null === (gp = this.journal) || void 0 === gp || gp.videoSettled(op))
        }
      }
      settled(pp) {
        const op = this.segments.get(pp.journalId);
        void 0 !== op && (op.settledParts++, this.maybeDone(pp.journalId, op))
      }
      maybeDone(pp, op) {
        if (null === op.totalParts || op.settledParts < op.totalParts) return;
        const gp = op.listedParts >= op.landedParts;
        var Zp, Tp;
        op.uploaded || (op.uploaded = !0, this.uploader.closeSegment("video", op.sequence), gp || null === (Zp = this.journal) || void 0 === Zp || Zp.videoUploaded(pp));
        gp && (this.segments.delete(pp), null === (Tp = this.journal) || void 0 === Tp || Tp.videoSettled(pp))
      }
    }
    var Ho = gp(5847),
      uo = gp(6940),
      Yo = gp(6926);
    const xo = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (Qo = 64, Eo = yp.k, 9 + Qo * wo(Eo))
    };
    var Qo, Eo;
    const ho = {
        msPerSecond: zp.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: zp.desktop.captureFrameCostFloorMs
      },
      to = {
        count: 1,
        maxBytes: xo.maxBytes
      };
    class eo {
      constructor(pp, op) {
        this.deps = pp, this.videoStatus = op, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new Vo({
          onFirstCanvas: pp => {
            void 0 === pp.noVideo ? this.attachToCanvas(pp) : (0, uo.p)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = pp.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: pp => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== pp.noVideo ? this.videoUnavailable(pp.noVideo) : null !== this.capture && (this.capture.start(pp), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: pp => {
            this.postToWorker({
              type: "resize",
              cssSize: pp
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
      attachToCanvas(pp) {
        const op = this.deps.videoConfig;
        let gp = null,
          Zp = "video";
        if ("recorded_stills" === this.videoStatus ? (gp = () => {
            this.startStills(pp)
          }, Zp = "stills") : "no_game" === this.videoStatus && null !== op && (gp = () => {
            this.startVideo(pp, op), this.setVideoStatus("not_filmed", null)
          }), null !== gp) try {
          gp()
        } catch (Tp) {
          console.warn(`Session replay couldn't start its ${Zp}; recording DOM and events without it.`, Tp), this.videoUnavailable(`${Zp} couldn't start: ${Tp instanceof Error?Tp.message:String(Tp)}`)
        }
      }
      startVideo(pp, op) {
        var gp, Zp, Tp;
        const zp = new Io,
          Op = (0, yp.p)(op),
          Dp = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          ap = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => Bp), Dp),
          Bp = new Po(this.deps.uploader, Op, this.deps.manifest, this.deps.journal, Dp, ap);
        this.beginCapture(zp, Bp), this.joiner = ap, this.deps.debug.joiner = null !== (gp = null === ap || void 0 === ap ? void 0 : ap.stats) && void 0 !== gp ? gp : null;
        const Ip = (0, Hp.getOperatingSystem)(),
          lp = (0, Pp.e)();
        this.postToWorker({
          type: "init",
          videoConfig: op,
          partPlan: {
            ...Op,
            partDurationMs: op.partDurationMs,
            keyframeIntervalMs: op.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: op.softwareEncoderPlatforms.includes(Ip),
            preferQualityLatency: "ios" === Ip
          },
          journalRecordingId: null !== (Zp = null === (Tp = this.deps.journal) || void 0 === Tp ? void 0 : Tp.recordingId) && void 0 !== Zp ? Zp : null
        });
        const bp = function(pp, op, gp, Zp) {
          const Tp = Zp && pp.streamGrabEngines.includes(gp) ? "stream" : pp.videoFrameGrabPlatforms.includes(op) ? "videoFrame" : "bitmap";
          return {
            path: Tp,
            frameCostFloorMs: Math.max(pp.captureFrameCostFloorMs, "stream" === Tp ? 2.5 : 0, "ios" === op ? 3.5 : 0)
          }
        }(op, Ip, lp, io.isSupported() && !pp.renderer.endsWith("webgpu"));
        this.capture = new Uo(zp, op.maxFps, {
          msPerSecond: op.captureBudgetMsPerSecond,
          frameCostFloorMs: bp.frameCostFloorMs
        }, {
          path: bp.path,
          maxMacroblocks: op.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: pp => {
            this.endVideo(), this.videoStopped("stopped_error", pp)
          },
          pausedChanged: Yo.k
        }), this.capture.start(pp)
      }
      startStills(pp) {
        const op = new Io,
          gp = new Po(this.deps.uploader, to, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(op, gp), this.postToWorker({
          type: "stillsInit",
          plan: xo
        }), this.capture = new Uo(op, 2, ho, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: pp => {
            this.endVideo(), this.videoStopped("stopped_error", pp)
          },
          pausedChanged: Yo.k
        }), this.capture.start(pp)
      }
      beginCapture(pp, op) {
        pp.onmessage = pp => {
          this.onWorkerMessage(pp.data, op)
        }, pp.onerror = op => {
          console.error("Session replay video worker error.", op.message), this.worker === pp && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${op.message||"it didn't load"}`))
        }, this.worker = pp, this.uploads = op, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(pp, op, gp) {
        return new Fo(pp, this.deps.recording.uploadToken, new go(pp.url), {
          stored: (pp, gp, Zp) => {
            op().joinedStored(pp, gp, Zp), this.deps.pageExit.segmentLanded()
          },
          handBack: (pp, gp, Zp, Tp) => {
            op().joinedHandedBack(pp, gp, Zp, Tp)
          },
          cut: gp
        }, {
          wait: ko,
          nowMs: Date.now,
          maxHeldBytes: vo[this.deps.platformType]
        })
      }
      onWorkerMessage(pp, op) {
        var gp, Zp, Tp, zp;
        switch (pp.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), op.onWorkerMessage(pp, "videoSegmentOpened" === pp.type ? null === (gp = this.deps.dom()) || void 0 === gp ? void 0 : gp.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(pp, document.hidden);
            break;
          case "stats":
            Tp = this.deps.debug, zp = pp.stats, Tp.workerStats.push(zp), Tp.workerStats.length > 120 && Tp.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(pp.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = pp.level, null === (Zp = this.capture) || void 0 === Zp || Zp.setMaxFps(pp.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, Jp.d)(),
              level: pp.level,
              maxFps: pp.maxFps,
              reason: pp.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${pp.level} (${pp.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(pp.reason)
        }
      }
      videoUnavailable(pp) {
        var op, gp;
        null === (op = this.capture) || void 0 === op || op.stop(), this.capture = null, null === (gp = this.worker) || void 0 === gp || gp.terminate(), this.worker = null, this.videoStopped("stopped_error", pp)
      }
      videoStopped(pp, op) {
        (0, uo.p)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = op, "stopped_error" === pp && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(pp, op))
      }
      setVideoStatus(pp, op) {
        this.videoStatus = pp, (0, uo.p)(pp) || (0, Ho.n)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, Yo.m)(pp, op)
      }
      maybeLogStats(pp) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const op = Math.round(1e3 * pp.encodedFrames / pp.windowMs);
        console.warn(`Session replay stats: ${op} fps encoded, ${pp.encodeWidth}x${pp.encodeHeight} ${pp.hardwareAcceleration}`)
      }
      onCellular() {
        (0, uo.p)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var pp;
        null === (pp = this.capture) || void 0 === pp || pp.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const op = this.worker;
        this.worker = null, setTimeout((() => {
          null === op || void 0 === op || op.terminate()
        }), 15e3)
      }
      postToWorker(pp) {
        var op;
        null === (op = this.worker) || void 0 === op || op.postMessage(pp)
      }
    }
    const fo = 3 * Mp.b / 4,
      Ko = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var No = gp(41867);
    const pg = {
        count: 1,
        maxBytes: yp.k
      },
      og = "image/jpeg";
    class gg {
      constructor(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Mp.f;
        this.uploader = pp, this.manifest = op, this.relay = gp, this.keepalive = Zp, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(pp, op) {
        let {
          bytes: gp,
          small: Zp,
          atMs: Tp
        } = pp;
        const zp = gp.byteLength <= pg.maxBytes ? gp : Zp;
        null !== zp && (this.latest = {
          bytes: zp,
          small: Zp,
          atMs: Tp
        }, op && this.upload())
      }
      upload() {
        var pp, op;
        const gp = this.latest;
        if (this.stopped || null === gp || gp.atMs <= (null !== (pp = null === (op = this.queued) || void 0 === op ? void 0 : op.atMs) && void 0 !== pp ? pp : -1 / 0)) return;
        const Zp = this.takeSequence();
        this.queued = {
          atMs: gp.atMs,
          sequence: Zp
        }, this.uploader.enqueue({
          kind: "still",
          contentType: og,
          bytes: gp.bytes,
          meta: {
            type: "still",
            atMs: gp.atMs,
            sequence: Zp
          },
          part: {
            sequence: Zp,
            index: 0,
            slots: pg
          }
        })
      }
      landed(pp) {
        this.manifest.setStill(pp.atMs, pp.sequence), this.uploader.closeSegment("still", pp.sequence)
      }
      dropped(pp) {
        this.uploader.closeSegment("still", pp.sequence)
      }
      beacon() {
        var pp, op, gp, Zp;
        const Tp = this.latest;
        if (this.stopped || null === Tp || Tp.atMs <= (null !== (pp = null === (op = this.manifest.contents.still) || void 0 === op ? void 0 : op.atMs) && void 0 !== pp ? pp : -1 / 0)) return;
        const zp = (null === (gp = this.queued) || void 0 === gp ? void 0 : gp.atMs) === Tp.atMs ? this.queued : null;
        if (null !== zp && this.keepalive.isInFlight(og)) return void this.manifest.setStill(Tp.atMs, zp.sequence);
        const Op = null !== (Zp = null === zp || void 0 === zp ? void 0 : zp.sequence) && void 0 !== Zp ? Zp : this.nextSequence,
          Dp = this.uploader.peekTarget("still", Op, 0);
        if (void 0 !== Dp)
          for (const ap of [Tp.bytes, Tp.small])
            if (null !== ap && this.sendBeacon(Dp, ap)) return null === zp && this.takeSequence(), void this.manifest.setStill(Tp.atMs, Op)
      }
      sendBeacon(pp, op) {
        var gp, Zp;
        const Tp = null !== (gp = null === (Zp = this.relay) || void 0 === Zp ? void 0 : Zp.beacon({
          method: "POST",
          url: pp.url,
          fields: pp.fields
        }, op, og, this.keepalive)) && void 0 !== gp ? gp : null;
        if (null !== Tp) return Tp;
        const {
          form: zp,
          byteLength: Op
        } = (0, No.j)(pp, op, og);
        return this.keepalive.sendUploadBeacon(pp.url, zp, Op)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const pp = this.nextSequence++;
        return this.prefetchNext(), pp
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, og, pg)
      }
    }
    var Zg = gp(6930),
      Tg = gp(41869),
      zg = gp(41871),
      Og = gp(41894),
      Dg = gp(9137),
      ag = gp(9145);

    function Bg(pp) {
      return 50 * Math.floor(pp / 50)
    }
    class Ig {
      constructor() {
        this.writer = new Dg.c((0, Jp.d)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(pp, op, gp) {
        null !== pp && (this.setActionBits(pp.getActionBits(), (0, Jp.d)()), this.setPointerLocked(pp.isPointerLocked(), (0, Jp.d)()), this.unsubscribers.push(pp.onKey(((pp, op, Zp, Tp, zp, Op) => {
          const Dp = (0, ag.d)(pp);
          zp || !gp ? this.writer.writeKey(Bg(Op), Dp, op, Zp, Tp) : 0 !== Dp && null === (0, ag.h)(pp) && this.writer.writeKey(Bg(Op), 0, op, Zp, Tp)
        })), pp.onActions(((pp, op) => {
          this.setActionBits(pp, op)
        })), pp.onPointerLock(((pp, op) => {
          this.setPointerLocked(pp, op)
        })))), this.unsubscribers.push((0, ro.E)((() => {
          const pp = (0, ro.g)();
          this.writer.writeFrame((0, Jp.d)() - pp, pp), this.framesSinceFpsSample++, op()
        })))
      }
      writeState(pp, op) {
        this.writer.writeState((0, Jp.d)(), {
          backingWidth: pp.canvas.width,
          backingHeight: pp.canvas.height,
          cssWidth: pp.cssWidth,
          cssHeight: pp.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: pp.renderer,
          pingMs: pp.pingMs,
          hidden: op,
          qualityLevel: pp.qualityLevel
        })
      }
      writeEvent(pp) {
        this.writer.writeEvent((0, Jp.d)(), pp)
      }
      sampleFps() {
        const pp = performance.now(),
          op = pp - this.lastFpsSampleMs,
          gp = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = pp, this.framesSinceFpsSample = 0, 0 === gp || op <= 0 ? null : 1e3 * gp / op
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const pp = this.writer.chunkStartMs,
          op = (0, Jp.d)(),
          gp = this.writer.takeChunk(op);
        return 0 !== this.actionBits && this.writer.writeActions(op, this.actionBits), this.pointerLocked && this.writer.writeEvent(op, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: gp,
          startMs: pp,
          endMs: op
        }
      }
      stop() {
        for (const pp of this.unsubscribers) pp();
        this.unsubscribers = []
      }
      setPointerLocked(pp, op) {
        pp !== this.pointerLocked && (this.pointerLocked = pp, this.writer.writeEvent(op, pp ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(pp, op) {
        pp !== this.actionBits && (this.actionBits = pp, this.writer.writeActions(Bg(op), pp))
      }
    }
    var lg = gp(41898);
    class bg {
      constructor(pp, op) {
        var gp;
        this.recording = pp, this.telemetry = new Ig, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const Zp = op.dryRun ? null : null !== (gp = pp.partJoiner) && void 0 !== gp ? gp : null,
          Tp = null === Zp ? null : (0, Np.i)(Zo(Zp)),
          Op = op.dryRun ? new No.e : new No.i((0, kp.d)().segmentUploadUrl, {
            relay: Tp
          }),
          Dp = op.dryRun ? function(pp) {
            var op, gp, Zp, Tp;
            const Op = zp[pp],
              Dp = hp("replayLowMemoryFps");
            return {
              ...Op,
              maxFps: null !== (op = hp("replayMaxFps")) && void 0 !== op ? op : Op.maxFps,
              maxMacroblocks: null !== (gp = hp("replayMaxMacroblocks")) && void 0 !== gp ? gp : Op.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (Zp = hp("replayCaptureBudgetMs")) && void 0 !== Zp ? Zp : Op.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (Tp = hp("replayCaptureCostFloorMs")) && void 0 !== Tp ? Tp : Op.captureFrameCostFloorMs,
              softwareEncoderPlatforms: tp("replayEncoder", "software", "hardware", Op.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: tp("replayGrab", "videoFrame", "bitmap", Op.videoFrameGrabPlatforms),
              streamGrabEngines: ep(Op.streamGrabEngines),
              lowMemoryVideo: null === Dp ? Op.lowMemoryVideo : {
                ...Op.lowMemoryVideo,
                maxFps: Dp
              }
            }
          }(op.platformType) : pp.videoConfig && (Bp = pp.videoConfig, Ip = op.platformType, {
            ...zp[Ip],
            ...Bp
          });
        var Bp, Ip;
        const lp = (0, uo.d)(Dp);
        this.videoConfig = Dp && (0, uo.i)(Dp), (0, Ho.n)((0, uo.p)(lp) ? "video" : "dom_only", pp), this.manifest = new cp(pp.recordingId, pp.uploadToken, !op.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: pp.expiresAtMs - 6e4,
          onSend: pp => {
            var op;
            null === (op = this.journal) || void 0 === op || op.manifestSent(pp)
          },
          onListed: pp => {
            let {
              list: op,
              value: gp
            } = pp;
            var Zp, Tp;
            if ("videoSegments" === op) null === (Zp = this.video.uploads) || void 0 === Zp || Zp.listed(gp.sequence, null !== (Tp = gp.parts) && void 0 !== Tp ? Tp : null);
            else if ("telemetrySegments" === op) {
              var zp;
              null === (zp = this.journal) || void 0 === zp || zp.telemetrySettled(gp.sequence)
            } else {
              var Op;
              null === (Op = this.journal) || void 0 === Op || Op.domSettled(gp.sequence)
            }
          }
        }), !op.dryRun && Og.d.supported && (this.journal = new Oo(new Og.d, pp, this.manifest.contents, (0, kp.d)())), this.debug = function() {
          const pp = {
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
          return window.sessionReplayDebug = pp, pp
        }(), this.uploader = new Go(Op, pp.uploadToken, {
          ...Lo,
          maxBacklogBytes: Ko[op.platformType],
          wait: ko
        }, {
          onUploaded: (pp, op) => {
            var gp;
            this.debug.uploadedBytesByKind[pp.kind] = (null !== (gp = this.debug.uploadedBytesByKind[pp.kind]) && void 0 !== gp ? gp : 0) + pp.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(pp.meta, op, pp.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (pp, op, gp) => {
            var Zp;
            if (console.warn(`Session replay dropped a ${pp.kind} segment: ${op}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === pp.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Zp = this.video.uploads) || void 0 === Zp || Zp.dropped(pp.meta);
            else if ("still" === pp.meta.type) this.stills.dropped(pp.meta);
            else if ("telemetry" === pp.meta.type && null !== gp) {
              var Tp;
              null === (Tp = this.journal) || void 0 === Tp || Tp.telemetrySettled(gp)
            } else if ("dom" === pp.meta.type && null !== gp) {
              var zp;
              null === (zp = this.journal) || void 0 === zp || zp.domSettled(gp)
            }
          },
          onStopped: pp => {
            this.stop(`uploads refused: ${pp}`)
          }
        }), this.stills = new gg(this.uploader, this.manifest, Tp), this.pageExit = new Do({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var pp, op;
            null === (pp = this.dom) || void 0 === pp || pp.cut(), null === (op = this.dom) || void 0 === op || op.cutAfterNextBatch()
          },
          postToWorker: pp => {
            this.video.postToWorker(pp)
          },
          writeEvent: pp => {
            this.telemetry.writeEvent(pp)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var pp;
            null === (pp = this.video.joiner) || void 0 === pp || pp.releaseAll()
          }
        }), this.video = new eo({
          recording: pp,
          videoConfig: this.videoConfig,
          joinerAccess: Zp,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: op.dryRun ? {
            logStats: !0 === xp.j.getItem("replayLogStats")
          } : Ep,
          platformType: op.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, lp);
        const bp = op.dryRun ? function() {
          var pp;
          const op = null !== (pp = (0, Qp.f)() ? Yp.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== pp ? pp : xp.j.getItem("replayPostHogHost");
          return "string" === typeof op && op.length > 0 ? {
            apiHost: op,
            projectApiKey: "dry-run"
          } : null
        }() : pp.posthog;
        if (this.ownFpsMonitor = null === bp ? new lg.c({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, ap.e.subscribe("sessionReplayLowFps", (pp => {
            let {
              low: op
            } = pp;
            this.isStopped || this.onLowFps(op)
          })), ap.e.subscribe("sessionReplayStayProgress", (pp => {
            !this.isStopped && this.manifest.updateCurrentStay(pp) && this.manifest.sendSoon()
          })), ap.e.subscribe("sessionReplayGameQuit", (pp => {
            let {
              reasons: op,
              gameName: gp
            } = pp;
            op.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(gp) && this.pageExit.sendManifest()
          })), null !== op.currentGame && (this.listStay(op.currentGame), ap.e.Zl("sessionReplayStayOpened", op.currentGame.gameNameWithVariation)), this.start(pp.expiresAtMs), this.dom = null, null !== bp) {
          const gp = new Fp(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: pp => this.isStopped || this.pageExit.isHiding || document.hidden && !pp
          }, this.journal, new Ap.b, op.dryRun ? null : new wp(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = gp, (0, Yo.d)({
            recording: pp,
            posthog: bp,
            videoStatus: this.video.videoStatus,
            dryRun: op.dryRun,
            timelineJournal: this.journal,
            onDomBatch: pp => {
              gp.add(pp)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var pp, op;
        return null !== (pp = null === (op = this.videoConfig) || void 0 === op ? void 0 : op.manifestIntervalMs) && void 0 !== pp ? pp : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(pp) {
        const {
          lobbyName: op,
          ...gp
        } = pp;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === op ? gp : {
          ...gp,
          lobbyName: op
        })
      }
      gameJoined(pp) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(pp), ap.e.Zl("sessionReplayStayOpened", pp.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(pp, op) {
        this.isStopped || (this.manifest.addCreatorGrant(pp, op), this.manifest.send())
      }
      onLowFps(pp) {
        this.lowFpsOpen = pp, pp && this.manifest.flagCurrentGame("lowFps")
      }
      start(pp) {
        const op = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var pp;
          this.flushTelemetry(), null === (pp = this.dom) || void 0 === pp || pp.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, pp - Date.now() - 6e4))), this.pageExit.listen(op), this.telemetry.attach((0, zg.e)(), (() => {
          var pp;
          null === (pp = this.video.capture) || void 0 === pp || pp.onAfterRender()
        }), (0, Op.r)(this.recording));
        for (const gp of ["error", "unhandledrejection"]) window.addEventListener(gp, (pp => {
          (0, Tg.e)(pp) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: op
        });
        (0, uo.g)((() => {
          this.video.onCellular()
        }), op), null !== this.journal && (0, Zg.d)(op)
      }
      stop(pp) {
        var op, gp;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${pp}`), this.debug.stoppedReason = pp, this.lifetime.abort();
          for (const pp of this.timers) clearTimeout(pp);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, Yo.p)(), this.telemetry.stop(), this.flushTelemetry(), null === (op = this.dom) || void 0 === op || op.cut(), null === (gp = this.dom) || void 0 === gp || gp.close(), this.video.endVideo(), this.manifest.send(), (0, Ho.n)("events_only", this.recording)
        }
      }
      onStateTick() {
        var pp, op;
        const gp = this.video.canvasWatch.check();
        if (null === gp) return;
        const {
          cssSize: Zp
        } = this.video.canvasWatch, Tp = (0, Dp.e)();
        this.telemetry.writeState({
          canvas: null !== (pp = gp.backing) && void 0 !== pp ? pp : gp.canvas,
          cssWidth: Zp.width,
          cssHeight: Zp.height,
          renderer: gp.renderer,
          pingMs: Tp,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= fo && this.flushTelemetry();
        const zp = this.telemetry.sampleFps(),
          Op = document.hidden ? null : zp;
        if (null === (op = this.ownFpsMonitor) || void 0 === op || op.addSample(Op, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: Op,
            pingMs: Tp
          }), null !== this.video.capture) {
          const {
            averageMs: pp,
            fps: op,
            grabPath: gp
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: pp,
            budgetFps: op,
            grabPath: gp
          }
        }
      }
      onSegmentUploaded(pp, op, gp) {
        var Zp;
        if ("video" === pp.type) null === (Zp = this.video.uploads) || void 0 === Zp || Zp.landed(pp, op);
        else if ("still" === pp.type) this.stills.landed(pp);
        else if ("dom" === pp.type) {
          var Tp;
          null === (Tp = this.journal) || void 0 === Tp || Tp.domLanded(op, pp.chunk), this.manifest.addDomSegment({
            sequence: op,
            ...pp.chunk
          })
        } else {
          var zp;
          null === (zp = this.journal) || void 0 === zp || zp.telemetryLanded(op, gp, pp.startMs, pp.endMs), this.manifest.addTelemetrySegment(op, pp.startMs, pp.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: pp,
          startMs: op,
          endMs: gp
        } = this.telemetry.takeChunk(), Zp = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: pp,
          meta: {
            type: "telemetry",
            startMs: op,
            endMs: gp
          }
        });
        var Tp;
        null !== Zp && (null === (Tp = this.journal) || void 0 === Tp || Tp.telemetryQueued(Zp, pp, op, gp));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  37839: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp,
      e: () => Tp,
      h: () => Dp,
      i: () => zp,
      k: () => Op
    });
    const Zp = 4194304,
      Tp = 16777216,
      zp = 25,
      Op = 4096,
      Dp = 8192
  },
  37832: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      g: () => ap,
      i: () => Tp,
      k: () => Dp,
      o: () => Op,
      p: () => Ip,
      s: () => Bp,
      u: () => lp
    });
    var Zp = gp(37839);
    const Tp = "/v1/part",
      zp = "/v1/finish",
      Op = "/v1/release",
      Dp = "/v1/relay",
      ap = Zp.d,
      Bp = 6e4,
      Ip = 15e3;

    function lp(pp) {
      return Math.ceil(pp / 16384 * 1e3)
    }
  },
  9137: (pp, op, gp) => {
    gp.d(op, {
      c: () => yp,
      g: () => sp
    });
    var Zp = gp(9145);
    const Tp = 827609666,
      zp = 2,
      Op = 1,
      Dp = 13,
      ap = 1,
      Bp = 2,
      Ip = 3,
      lp = 4,
      bp = 5,
      jp = 7,
      qp = 19,
      Cp = 6,
      ip = 7,
      Up = 7,
      rp = 1,
      dp = 2,
      Vp = 4,
      vp = 65535,
      Sp = 10,
      Rp = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      Fp = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function Ap(pp) {
      return Math.max(0, Math.min(vp, Math.round(pp)))
    }
    class yp {
      constructor(pp) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(pp)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - Dp
      }
      writeFrame(pp, op) {
        this.reserve(jp);
        const gp = this.view,
          Zp = this.length;
        gp.setUint8(Zp, ap), gp.setUint32(Zp + 1, this.timeUnits(pp), !0), gp.setUint16(Zp + 5, Ap(100 * op), !0), this.length += jp
      }
      writeState(pp, op) {
        this.reserve(qp);
        const gp = this.view,
          Zp = this.length;
        gp.setUint8(Zp, Bp), gp.setUint32(Zp + 1, this.timeUnits(pp), !0), gp.setUint16(Zp + 5, Ap(op.backingWidth), !0), gp.setUint16(Zp + 7, Ap(op.backingHeight), !0), gp.setUint16(Zp + 9, Ap(op.cssWidth), !0), gp.setUint16(Zp + 11, Ap(op.cssHeight), !0), gp.setUint16(Zp + 13, Ap(100 * op.devicePixelRatio), !0), gp.setUint8(Zp + 15, Rp.indexOf(op.renderer)), gp.setUint16(Zp + 16, null === op.pingMs ? vp : Ap(Math.min(op.pingMs, vp - 1)), !0), gp.setUint8(Zp + 18, (op.hidden ? 1 : 0) | (7 & op.qualityLevel) << 1), this.length += qp
      }
      writeEvent(pp, op) {
        this.reserve(Cp);
        const gp = this.length;
        this.view.setUint8(gp, Ip), this.view.setUint32(gp + 1, this.timeUnits(pp), !0), this.view.setUint8(gp + 5, Fp.indexOf(op)), this.length += Cp
      }
      writeActions(pp, op) {
        this.reserve(ip);
        const gp = this.length;
        this.view.setUint8(gp, lp), this.view.setUint32(gp + 1, this.timeUnits(pp), !0), this.view.setUint16(gp + 5, op, !0), this.length += ip
      }
      writeKey(pp, op, gp, Zp, Tp) {
        this.reserve(Up);
        const zp = this.length;
        this.view.setUint8(zp, bp), this.view.setUint32(zp + 1, this.timeUnits(pp), !0), this.view.setUint8(zp + 5, op), this.view.setUint8(zp + 6, (gp ? rp : 0) | (Zp ? dp : 0) | (Tp ? Vp : 0)), this.length += Up
      }
      takeChunk(pp) {
        const op = this.buffer.slice(0, this.length);
        return this.startChunk(pp), op
      }
      startChunk(pp) {
        this.baseEpochMs = pp, this.view.setUint32(0, Tp, !0), this.view.setUint8(4, zp), this.view.setFloat64(5, pp, !0), this.length = Dp
      }
      timeUnits(pp) {
        return Math.max(0, Math.round((pp - this.baseEpochMs) * Sp))
      }
      reserve(pp) {
        if (this.length + pp <= this.buffer.byteLength) return;
        const op = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(op).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = op, this.view = new DataView(op)
      }
    }

    function sp(pp) {
      const op = new DataView(pp),
        gp = pp.byteLength < Dp ? 0 : op.getUint8(4);
      if (gp < Op || gp > zp || op.getUint32(0, !0) !== Tp) throw new Error(`Not a version ${Op}-${zp} replay telemetry chunk`);
      const Ap = op.getFloat64(5, !0),
        yp = {
          baseEpochMs: Ap,
          inputRecorded: gp >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        sp = pp => Ap + op.getUint32(pp, !0) / Sp;
      let Jp = Dp;
      for (; Jp < pp.byteLength;) {
        const pp = op.getUint8(Jp);
        if (pp === ap) yp.frames.push({
          atMs: sp(Jp + 1),
          cpuFrameMs: op.getUint16(Jp + 5, !0) / 100
        }), Jp += jp;
        else if (pp === Bp) {
          var Lp;
          const pp = op.getUint16(Jp + 16, !0),
            gp = op.getUint8(Jp + 18);
          yp.states.push({
            atMs: sp(Jp + 1),
            backingWidth: op.getUint16(Jp + 5, !0),
            backingHeight: op.getUint16(Jp + 7, !0),
            cssWidth: op.getUint16(Jp + 9, !0),
            cssHeight: op.getUint16(Jp + 11, !0),
            devicePixelRatio: op.getUint16(Jp + 13, !0) / 100,
            renderer: null !== (Lp = Rp[op.getUint8(Jp + 15)]) && void 0 !== Lp ? Lp : "unknown",
            pingMs: pp === vp ? null : pp,
            hidden: 1 === (1 & gp),
            qualityLevel: gp >> 1 & 7
          }), Jp += qp
        } else if (pp === Ip) {
          var kp;
          yp.events.push({
            atMs: sp(Jp + 1),
            event: null !== (kp = Fp[op.getUint8(Jp + 5)]) && void 0 !== kp ? kp : "none"
          }), Jp += Cp
        } else if (pp === lp && yp.inputRecorded) yp.actions.push({
          atMs: sp(Jp + 1),
          bits: op.getUint16(Jp + 5, !0)
        }), Jp += ip;
        else {
          if (pp !== bp || !yp.inputRecorded) throw new Error(`Unknown replay telemetry record type ${pp} at byte ${Jp}`);
          {
            var Mp;
            const pp = op.getUint8(Jp + 6);
            yp.keys.push({
              atMs: sp(Jp + 1),
              code: null !== (Mp = Zp.c[op.getUint8(Jp + 5)]) && void 0 !== Mp ? Mp : Zp.c[0],
              down: 0 !== (pp & rp),
              bound: 0 !== (pp & dp),
              inPlay: 0 !== (pp & Vp)
            }), Jp += Up
          }
        }
      }
      return yp
    }
  },
  40553: pp => {
    pp.exports = function(pp, op, gp, Zp) {
      var Tp = self || window;
      try {
        try {
          var zp;
          try {
            zp = new Tp.Blob([pp])
          } catch (Bp) {
            (zp = new(Tp.BlobBuilder || Tp.WebKitBlobBuilder || Tp.MozBlobBuilder || Tp.MSBlobBuilder)).append(pp), zp = zp.getBlob()
          }
          var Op = Tp.URL || Tp.webkitURL,
            Dp = Op.createObjectURL(zp),
            ap = new Tp[op](Dp, gp);
          return Op.revokeObjectURL(Dp), ap
        } catch (Bp) {
          return new Tp[op]("data:application/javascript,".concat(encodeURIComponent(pp)), gp)
        }
      } catch (Bp) {
        if (!Zp) throw Error("Inline worker is not supported");
        return new Tp[op](Zp, gp)
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);