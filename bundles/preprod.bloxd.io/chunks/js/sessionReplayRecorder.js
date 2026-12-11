export const id = 71;
export const ids = [71];
export const modules = {
  41010: (xx, Ex, Hx) => {
    function Kx() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function rx(xx) {
      return xx instanceof Uint8Array && (!Kx() || !Buffer.isBuffer(xx))
    }

    function vx(xx) {
      return xx instanceof ArrayBuffer
    }

    function Bx(xx) {
      return !!Kx() && Buffer.isBuffer(xx)
    }
    var ox = Hx(41018).e,
      fx = Hx(41025).d,
      cx = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Ex.c = function(xx) {
      if (!rx(xx) && !vx(xx) && !Bx(xx)) throw new TypeError(cx);
      var Ex = !1,
        Hx = !1;
      rx(xx) ? Ex = !0 : vx(xx) && (Hx = !0, xx = new Uint8Array(xx));
      var Kx, ox, Tx, px = new fx(xx),
        hx = px.maxCompressedLength();
      if (Ex ? (Kx = new Uint8Array(hx), Tx = px.compressToBuffer(Kx)) : Hx ? (Kx = new ArrayBuffer(hx), ox = new Uint8Array(Kx), Tx = px.compressToBuffer(ox)) : (Kx = Buffer.alloc(hx), Tx = px.compressToBuffer(Kx)), !Kx.slice) {
        var Px = new Uint8Array(Array.prototype.slice.call(Kx, 0, Tx));
        if (Ex) return Px;
        if (Hx) return Px.buffer;
        throw new Error("Not implemented")
      }
      return Kx.slice(0, Tx)
    }
  },
  41025: (xx, Ex) => {
    var Hx = new Array(15);

    function Kx(xx, Ex) {
      return 506832829 * xx >>> Ex
    }

    function rx(xx, Ex) {
      return xx[Ex] + (xx[Ex + 1] << 8) + (xx[Ex + 2] << 16) + (xx[Ex + 3] << 24)
    }

    function vx(xx, Ex, Hx) {
      return xx[Ex] === xx[Hx] && xx[Ex + 1] === xx[Hx + 1] && xx[Ex + 2] === xx[Hx + 2] && xx[Ex + 3] === xx[Hx + 3]
    }

    function Bx(xx, Ex, Hx, Kx, rx) {
      return Hx <= 60 ? (Kx[rx] = Hx - 1 << 2, rx += 1) : Hx < 256 ? (Kx[rx] = 240, Kx[rx + 1] = Hx - 1, rx += 2) : (Kx[rx] = 244, Kx[rx + 1] = Hx - 1 & 255, Kx[rx + 2] = Hx - 1 >>> 8, rx += 3),
        function(xx, Ex, Hx, Kx, rx) {
          var vx;
          for (vx = 0; vx < rx; vx++) Hx[Kx + vx] = xx[Ex + vx]
        }(xx, Ex, Kx, rx, Hx), rx + Hx
    }

    function ox(xx, Ex, Hx, Kx) {
      return Kx < 12 && Hx < 2048 ? (xx[Ex] = 1 + (Kx - 4 << 2) + (Hx >>> 8 << 5), xx[Ex + 1] = 255 & Hx, Ex + 2) : (xx[Ex] = 2 + (Kx - 1 << 2), xx[Ex + 1] = 255 & Hx, xx[Ex + 2] = Hx >>> 8, Ex + 3)
    }

    function fx(xx, Ex, Hx, Kx) {
      for (; Kx >= 68;) Ex = ox(xx, Ex, Hx, 64), Kx -= 64;
      return Kx > 64 && (Ex = ox(xx, Ex, Hx, 60), Kx -= 60), ox(xx, Ex, Hx, Kx)
    }

    function cx(xx, Ex, ox, cx, Tx) {
      for (var px = 1; 1 << px <= ox && px <= 14;) px += 1;
      var hx = 32 - (px -= 1);
      "undefined" === typeof Hx[px] && (Hx[px] = new Uint16Array(1 << px));
      var Px, Zx = Hx[px];
      for (Px = 0; Px < Zx.length; Px++) Zx[Px] = 0;
      var jx, Yx, Sx, dx, Gx, ux, ax, Rx, tx, Ax, bx = Ex + ox,
        Qx = Ex,
        nx = Ex,
        wx = !0;
      if (ox >= 15)
        for (jx = bx - 15, Sx = Kx(rx(xx, Ex += 1), hx); wx;) {
          ux = 32, dx = Ex;
          do {
            if (Yx = Sx, ax = ux >>> 5, ux += 1, dx = (Ex = dx) + ax, Ex > jx) {
              wx = !1;
              break
            }
            Sx = Kx(rx(xx, dx), hx), Gx = Qx + Zx[Yx], Zx[Yx] = Ex - Qx
          } while (!vx(xx, Ex, Gx));
          if (!wx) break;
          Tx = Bx(xx, nx, Ex - nx, cx, Tx);
          do {
            for (Rx = Ex, tx = 4; Ex + tx < bx && xx[Ex + tx] === xx[Gx + tx];) tx += 1;
            if (Ex += tx, Tx = fx(cx, Tx, Rx - Gx, tx), nx = Ex, Ex >= jx) {
              wx = !1;
              break
            }
            Zx[Kx(rx(xx, Ex - 1), hx)] = Ex - 1 - Qx, Gx = Qx + Zx[Ax = Kx(rx(xx, Ex), hx)], Zx[Ax] = Ex - Qx
          } while (vx(xx, Ex, Gx));
          if (!wx) break;
          Sx = Kx(rx(xx, Ex += 1), hx)
        }
      return nx < bx && (Tx = Bx(xx, nx, bx - nx, cx, Tx)), Tx
    }

    function Tx(xx) {
      this.array = xx
    }
    Tx.prototype.maxCompressedLength = function() {
      var xx = this.array.length;
      return 32 + xx + Math.floor(xx / 6)
    }, Tx.prototype.compressToBuffer = function(xx) {
      var Ex, Hx = this.array,
        Kx = Hx.length,
        rx = 0,
        vx = 0;
      for (vx = function(xx, Ex, Hx) {
          do {
            Ex[Hx] = 127 & xx, (xx >>>= 7) > 0 && (Ex[Hx] += 128), Hx += 1
          } while (xx > 0);
          return Hx
        }(Kx, xx, vx); rx < Kx;) vx = cx(Hx, rx, Ex = Math.min(Kx - rx, 65536), xx, vx), rx += Ex;
      return vx
    }, Ex.d = Tx
  },
  41018: (xx, Ex) => {
    var Hx = [0, 255, 65535, 16777215, 4294967295];

    function Kx(xx, Ex, Hx, Kx, rx) {
      var vx;
      for (vx = 0; vx < rx; vx++) Hx[Kx + vx] = xx[Ex + vx]
    }

    function rx(xx, Ex, Hx, Kx) {
      var rx;
      for (rx = 0; rx < Kx; rx++) xx[Ex + rx] = xx[Ex - Hx + rx]
    }

    function vx(xx) {
      this.array = xx, this.pos = 0
    }
    vx.prototype.readUncompressedLength = function() {
      for (var xx, Ex, Hx = 0, Kx = 0; Kx < 32 && this.pos < this.array.length;) {
        if (xx = this.array[this.pos], this.pos += 1, (Ex = 127 & xx) << Kx >>> Kx !== Ex) return -1;
        if (Hx |= Ex << Kx, xx < 128) return Hx;
        Kx += 7
      }
      return -1
    }, vx.prototype.uncompressToBuffer = function(xx) {
      for (var Ex, vx, Bx, ox, fx = this.array, cx = fx.length, Tx = this.pos, px = 0; Tx < fx.length;)
        if (Ex = fx[Tx], Tx += 1, 0 === (3 & Ex)) {
          if ((vx = 1 + (Ex >>> 2)) > 60) {
            if (Tx + 3 >= cx) return !1;
            Bx = vx - 60, vx = 1 + ((vx = fx[Tx] + (fx[Tx + 1] << 8) + (fx[Tx + 2] << 16) + (fx[Tx + 3] << 24)) & Hx[Bx]), Tx += Bx
          }
          if (Tx + vx > cx) return !1;
          Kx(fx, Tx, xx, px, vx), Tx += vx, px += vx
        } else {
          switch (3 & Ex) {
            case 1:
              vx = 4 + (Ex >>> 2 & 7), ox = fx[Tx] + (Ex >>> 5 << 8), Tx += 1;
              break;
            case 2:
              if (Tx + 1 >= cx) return !1;
              vx = 1 + (Ex >>> 2), ox = fx[Tx] + (fx[Tx + 1] << 8), Tx += 2;
              break;
            case 3:
              if (Tx + 3 >= cx) return !1;
              vx = 1 + (Ex >>> 2), ox = fx[Tx] + (fx[Tx + 1] << 8) + (fx[Tx + 2] << 16) + (fx[Tx + 3] << 24), Tx += 4
          }
          if (0 === ox || ox > px) return !1;
          rx(xx, px, ox, vx), px += vx
        } return !0
    }, Ex.e = vx
  },
  41006: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      SessionReplayRecorder: () => cH
    });
    const Kx = {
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
      rx = {
        ...Kx,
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
      vx = {
        desktop: Kx,
        mobile: {
          ...rx,
          maxFps: 5
        },
        tablet: rx
      };
    var Bx = Hx(5214),
      ox = Hx(5250),
      fx = Hx(30),
      cx = Hx(37462);
    const Tx = [2, 4, 9, 3],
      px = Bx.f,
      hx = [px.MouseInteraction, px.MouseMove, px.TouchMove],
      Px = [px.MouseMove, px.MouseInteraction, px.Scroll, px.ViewportResize, px.Input, px.TouchMove, px.MediaInteraction, px.Drag],
      Zx = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function jx(xx) {
      if ("object" !== typeof xx || null === xx || Array.isArray(xx)) return !1;
      const Ex = xx.timestamp;
      return "number" === typeof Ex && Ex > 0 && Ex <= 864e13
    }

    function Yx(xx) {
      var Ex;
      return xx.type === Bx.e.IncrementalSnapshot ? null === (Ex = xx.data) || void 0 === Ex ? void 0 : Ex.source : void 0
    }
    class Sx {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(xx) {
        this.eventCount++;
        const Ex = Yx(xx);
        this.timestamps.push(xx.timestamp), this.active.push(function(xx) {
          var Ex;
          return Px.includes(Yx(xx)) || xx.type === Bx.e.Custom && (null === (Ex = xx.data) || void 0 === Ex ? void 0 : Ex.tag) === Bx.p.active
        }(xx));
        const Hx = function(xx) {
          var Ex;
          const Hx = xx.data;
          if (xx.type === Bx.e.Custom && "$json_ld" === (null === Hx || void 0 === Hx ? void 0 : Hx.tag)) return;
          const Kx = "string" === typeof(null === Hx || void 0 === Hx ? void 0 : Hx.href) ? Hx.href.trim() : void 0,
            rx = "string" === typeof(null === Hx || void 0 === Hx || null === (Ex = Hx.payload) || void 0 === Ex ? void 0 : Ex.href) ? Hx.payload.href.trim() : void 0;
          return Kx || rx || void 0
        }(xx);
        Hx && this.addUrl(Hx), Ex === px.MouseInteraction && Tx.includes(xx.data.type) && this.clickCount++, Ex === px.Input && this.keypressCount++, hx.includes(Ex) && this.mouseActivityCount++;
        const Kx = xx.data;
        if (xx.type === Bx.e.Plugin && "rrweb/console@1" === (null === Kx || void 0 === Kx ? void 0 : Kx.plugin)) {
          var rx;
          const xx = Zx.get(null === (rx = Kx.payload) || void 0 === rx ? void 0 : rx.level);
          "warn" === xx ? this.consoleWarnCount++ : "error" === xx ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(xx) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: xx,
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
      addUrl(xx) {
        const Ex = xx.slice(0, cx.m);
        this.firstUrl ??= Ex, this.urls.size < cx.l && !this.urls.has(Ex) && this.urlsLength + Ex.length <= cx.i && (this.urls.add(Ex), this.urlsLength += Ex.length)
      }
      activeMs() {
        var xx;
        const Ex = this.timestamps.map(((xx, Ex) => Ex)).sort(((xx, Ex) => this.timestamps[xx] - this.timestamps[Ex]));
        let Hx = 0,
          Kx = null,
          rx = 0;
        for (const Bx of Ex) {
          const xx = this.timestamps[Bx],
            Ex = this.active[Bx],
            ox = !Kx || Ex && !Kx.isActive || Kx.isActive && rx + 5e3 < xx;
          var vx;
          if (rx = Ex ? xx : rx, ox) null !== (vx = Kx) && void 0 !== vx && vx.isActive && (Hx += Math.max(1, Kx.end - Kx.start)), Kx = {
            start: xx,
            end: xx,
            isActive: Ex
          };
          else Kx.end = xx
        }
        return null !== (xx = Kx) && void 0 !== xx && xx.isActive && (Hx += Math.max(1, Kx.end - Kx.start)), Math.floor(Hx)
      }
    }
    const dx = cx.f / 3;
    class Gx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = xx, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Sx, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get kp() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(xx) {
        const Ex = xx.events.filter(jx),
          Hx = Ex.map((Ex => JSON.stringify([xx.windowId, Ex]) + "\n"));
        if (0 === Hx.length) return [];
        const Kx = [],
          rx = Hx.reduce(((xx, Ex) => xx + Ex.length), 0);
        !this.kp && this.chars + rx > this.chunkChars && Kx.push(this.finish());
        let vx = !1;
        return Ex.forEach(((xx, Ex) => {
          const rx = Hx[Ex];
          !this.kp && this.chars + rx.length > this.chunkChars && (Kx.push(this.finish()), vx = !1), vx || (this.counter.addMessage(), vx = !0), this.counter.addEvent(xx), this.lines.push(rx), this.chars += rx.length, this.startMs = Math.min(this.startMs, xx.timestamp), this.endMs = Math.max(this.endMs, xx.timestamp), this.holdsSnapshot ||= xx.type === Bx.e.FullSnapshot || xx.type === Bx.e.Meta
        })), Kx.filter((xx => null !== xx))
      }
      finish() {
        if (this.kp) return null;
        const {
          startMs: xx,
          endMs: Ex,
          counter: Hx,
          holdsSnapshot: Kx,
          chunkIndex: rx,
          tailedChars: vx
        } = this, Bx = {
          text: this.lines.join(""),
          startMs: xx,
          endMs: Ex,
          counter: Hx,
          holdsSnapshot: Kx,
          chunkIndex: rx,
          tailedChars: vx
        };
        return this.reset(), Bx
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > dx) return null;
        const xx = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, xx
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Sx, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function ux(xx) {
      let {
        text: Ex
      } = xx;
      return Ex.length <= dx
    }

    function ax(xx) {
      const {
        text: Ex,
        startMs: Hx,
        endMs: Kx,
        counter: rx,
        chunkIndex: vx,
        tailedChars: Bx
      } = xx;
      return Bx !== Ex.length && ux(xx) ? {
        chunkIndex: vx,
        fromChar: Bx,
        text: Ex.slice(Bx),
        startMs: Hx,
        endMs: Kx,
        summary: rx.finish(0)
      } : null
    }

    function Rx(xx, Ex) {
      let {
        startMs: Hx,
        endMs: Kx,
        counter: rx,
        holdsSnapshot: vx
      } = xx, {
        bytes: Bx,
        inflatedBytes: ox
      } = Ex;
      return Bx.byteLength > cx.e || ox > cx.f ? (console.warn(`Session replay: dropped a ${ox}-byte page recording chunk, over the size limits`), null) : {
        bytes: Bx,
        startMs: Hx,
        endMs: Kx,
        summary: rx.finish(ox),
        holdsSnapshot: vx
      }
    }
    var tx = Hx(41008);
    class Ax {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.uploader = xx, this.timing = Ex, this.journal = Hx, this.packer = Kx, this.exit = rx, this.writer = new Gx, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(xx) {
        this.pack(this.writer.add(xx)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const Ex = this.journal;
        null === Ex || null !== this.tailTimer || this.writer.kp || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const xx = this.writer.takeTail();
          null !== xx && Ex.domTail(xx)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const xx = this.writer.finish();
        this.pack(null === xx ? [] : [xx])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.kp) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const xx = this.packing[this.packing.length - 1];
        return void 0 !== xx ? new Promise((Ex => {
          const Hx = xx.onQueued;
          xx.onQueued = () => {
            null === Hx || void 0 === Hx || Hx(), Ex()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(xx) {
        const Ex = xx.filter((xx => {
            const Ex = function(xx) {
              let {
                text: Ex
              } = xx;
              return Ex.length <= cx.f || (console.warn(`Session replay: dropped a page recording chunk of ${Ex.length} characters, over the size limits`), !1)
            }(xx);
            var Hx;
            Ex || (null === (Hx = this.journal) || void 0 === Hx || Hx.domTailDropped(xx.chunkIndex));
            return Ex
          })),
          Hx = this.journalWorks() && Ex.every((xx => ux(xx))) && this.packing.every((xx => xx.journalled));
        if (this.timing.packsNow(Hx)) {
          for (const xx of Ex) this.packing.push({
            text: xx,
            packed: null,
            journalled: this.tailHolds(xx)
          });
          for (const xx of [...this.packing]) this.packHere(xx);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const Kx of Ex) {
          const xx = null === this.journal ? null : ax(Kx);
          null !== xx && this.journal.domTail(xx);
          const Ex = {
            text: Kx,
            packed: null,
            journalled: this.tailHolds(Kx)
          };
          this.packing.push(Ex), this.packer.pack(Kx.text).then((xx => {
            Ex.packed = xx, this.queuePacked()
          }), (() => {
            this.packHere(Ex), this.queuePacked()
          }))
        }
      }
      packHere(xx) {
        const Ex = this.packing.indexOf(xx);
        if (!(Ex < 0)) try {
          xx.packed ??= (0, tx.c)(xx.text.text)
        } catch (rx) {
          var Hx, Kx;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", rx), this.packing.splice(Ex, 1), null === (Hx = this.journal) || void 0 === Hx || Hx.domTailDropped(xx.text.chunkIndex), null === (Kx = xx.onQueued) || void 0 === Kx || Kx.call(xx)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(xx) {
        return this.journalWorks() && ux(xx)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: xx,
            packed: Ex,
            onQueued: Hx
          } = this.packing.shift();
          this.enqueue(xx.chunkIndex, Rx(xx, Ex)), null === Hx || void 0 === Hx || Hx()
        }
      }
      enqueue(xx, Ex) {
        var Hx, Kx;
        if (null === Ex) return void(null === (Kx = this.journal) || void 0 === Kx || Kx.domTailDropped(xx));
        const {
          startMs: rx,
          endMs: vx,
          summary: Bx,
          holdsSnapshot: ox
        } = Ex, fx = Ex.bytes.buffer, cx = {
          startMs: rx,
          endMs: vx,
          byteLength: fx.byteLength,
          summary: Bx
        }, Tx = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: fx,
          meta: {
            type: "dom",
            chunk: cx
          },
          dropLast: ox
        };
        if (null !== (Hx = this.exit) && void 0 !== Hx && Hx.takes(fx.byteLength)) return void this.exit.send(Tx, xx);
        const px = this.uploader.enqueue(Tx);
        var hx, Px;
        null === px ? null === (hx = this.journal) || void 0 === hx || hx.domTailDropped(xx) : null === (Px = this.journal) || void 0 === Px || Px.domQueued(px, fx, cx, xx)
      }
    }
    var bx = Hx(41028),
      Qx = Hx(41040),
      nx = Hx(5664),
      wx = Hx(41036),
      Dx = Hx(8889),
      Fx = Hx(41038),
      Xx = Hx(41054),
      qx = Hx(41061),
      gx = Hx(41067);

    function Vx() {
      return (0, Fx.b)().manifestUrl
    }
    const Ix = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class lx {
      constructor(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = Ex, this.sendEnabled = Hx, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...Ix,
          ...Kx
        };
        const rx = Math.round((0, wx.d)());
        this.manifest = {
          recordingId: xx,
          startedAtMs: rx,
          endedAtMs: rx,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(xx, Ex, Hx) {
        const Kx = {
            sequence: xx,
            ...Ex,
            startMs: Math.round(Ex.startMs),
            endMs: Math.round(Ex.endMs),
            ...null === Hx ? {} : {
              parts: Hx
            }
          },
          rx = this.manifest.videoSegments.findIndex((Ex => Ex.sequence === xx)); - 1 === rx ? this.manifest.videoSegments.push(Kx) : this.manifest.videoSegments[rx] = Kx, this.sendSoon()
      }
      setStill(xx, Ex) {
        var Hx, Kx;
        xx > (null !== (Hx = null === (Kx = this.manifest.still) || void 0 === Kx ? void 0 : Kx.atMs) && void 0 !== Hx ? Hx : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(xx),
          sequence: Ex
        }, this.sendSoon())
      }
      addTelemetrySegment(xx, Ex, Hx) {
        this.manifest.telemetrySegments.push({
          sequence: xx,
          startMs: Math.round(Ex),
          endMs: Math.round(Hx)
        }), this.sendSoon()
      }
      addDomSegment(xx) {
        this.pendingDom.add(xx), this.sendSoon(2e3)
      }
      addCreatorGrant(xx, Ex) {
        this.creatorGrants.set(xx, Ex)
      }
      gameJoined(xx) {
        this.gameLeft(), this.manifest.games.push({
          ...xx,
          joinedAtMs: Math.round((0, wx.d)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(xx) {
        const Ex = this.manifest.games.at(-1);
        return !(!Ex || (null === xx ? null !== Ex.leftAtMs : Ex.gameNameWithVariation !== xx)) && (Ex.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(xx) {
        const Ex = this.manifest.games.at(-1);
        Ex && null === Ex.leftAtMs && (Ex[xx] = !0)
      }
      updateCurrentStay(xx) {
        var Ex, Hx, Kx;
        const rx = this.manifest.games.at(-1);
        if (!rx || null !== rx.leftAtMs) return !1;
        const vx = (0, Dx.o)(rx.furthestStep, xx.furthestStep),
          Bx = Math.max(null !== (Ex = rx.unboundKeyPresses) && void 0 !== Ex ? Ex : 0, null !== (Hx = xx.unboundKeyPresses) && void 0 !== Hx ? Hx : 0);
        return (vx !== rx.furthestStep || Bx !== (null !== (Kx = rx.unboundKeyPresses) && void 0 !== Kx ? Kx : 0)) && (void 0 !== vx && (rx.furthestStep = vx), Bx > 0 && (rx.unboundKeyPresses = Bx), !0)
      }
      gameLeft() {
        const xx = this.manifest.games.at(-1);
        xx && null === xx.leftAtMs && (xx.leftAtMs = Math.round((0, wx.d)()))
      }
      sendSoon() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(xx, (() => []))
      }
      sendShortly(xx) {
        this.schedule(1e3, xx)
      }
      send() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var Ex;
        if (this.sending) return void(this.queuedSend = yx(null !== (Ex = this.queuedSend) && void 0 !== Ex ? Ex : [], xx));
        const Hx = this.prepareSend(xx);
        null !== Hx && (this.sending = !0, this.postInTurn(Hx).then((xx => {
          this.sending = !1, this.retries = "retryLater" === xx ? this.retries + 1 : 0;
          const Ex = this.queuedSend;
          null !== Ex ? (this.queuedSend = null, this.send(Ex)) : "retryLater" === xx && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: Hx
          }
          of null !== (Ex = this.prepareSend(xx)) && void 0 !== Ex ? Ex : []) {
          var Ex;
          Xx.i.sendBeacon(Vx(), JSON.stringify(Hx)) || (0, qx.b)(Vx(), Hx)
        }
      }
      async postInTurn(xx) {
        for (const {
            request: Ex,
            items: Hx
          }
          of xx) {
          const xx = await (0, qx.b)(Vx(), Ex);
          if ("retryLater" === xx) return xx;
          for (const Ex of Hx) Ex.ack("uploaded" === xx);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(xx, Ex) {
        const Hx = Date.now() + xx;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= Hx) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const Kx = setTimeout((() => {
          this.send(Ex())
        }), xx);
        this.sendTimer = {
          timer: Kx,
          dueMs: Hx
        }
      }
      prepareSend(xx) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, wx.d)());
        const Ex = this.pendingItems(xx);
        return this.options.onSend({
          ...this.manifest,
          games: Ex.flatMap((xx => "games" === xx.list ? [xx.value] : []))
        }), (0, gx.e)(this.requestBase(this.manifest.endedAtMs), Ex)
      }
      requestBase(xx) {
        const {
          recordingId: Ex,
          startedAtMs: Hx,
          still: Kx
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: Ex,
            startedAtMs: Hx,
            endedAtMs: xx,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === Kx ? {} : {
              still: Kx
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(xx) {
        const Ex = [];
        for (const Kx of this.creatorGrants.values()) this.ackedGrants.has(Kx) || Ex.push({
          list: "creatorGrants",
          value: Kx,
          ack: () => {
            this.ackedGrants.add(Kx)
          }
        });
        for (const Kx of this.manifest.games) {
          const xx = JSON.stringify(Kx);
          this.ackedGames.get(Kx) !== xx && Ex.push({
            list: "games",
            value: {
              ...Kx
            },
            ack: () => {
              this.ackedGames.set(Kx, xx)
            }
          })
        }
        for (const Kx of this.manifest.videoSegments) this.ackedVideo.get(Kx.sequence) !== Kx && Ex.push({
          list: "videoSegments",
          value: Kx,
          ack: xx => {
            this.ackedVideo.set(Kx.sequence, Kx), xx && this.options.onListed({
              list: "videoSegments",
              value: Kx
            })
          }
        });
        const Hx = new Set;
        for (const Kx of this.manifest.telemetrySegments) Hx.add(Kx.sequence), this.ackedTelemetry.has(Kx) || Ex.push({
          list: "telemetrySegments",
          value: Kx,
          ack: xx => {
            this.ackedTelemetry.add(Kx), xx && this.options.onListed({
              list: "telemetrySegments",
              value: Kx
            })
          }
        });
        for (const Kx of this.pendingDom) Ex.push({
          list: "domSegments",
          value: Kx,
          ack: xx => {
            this.pendingDom.delete(Kx), xx && this.options.onListed({
              list: "domSegments",
              value: Kx
            })
          }
        });
        for (const Kx of yx([], xx)) Hx.has(Kx.sequence) || Ex.push({
          list: "telemetrySegments",
          value: Kx,
          ack: () => {}
        });
        return Ex
      }
    }

    function yx(xx, Ex) {
      const Hx = [...xx];
      for (const Kx of Ex) Hx.some((xx => xx.sequence === Kx.sequence)) || Hx.push({
        sequence: Kx.sequence,
        startMs: Math.round(Kx.startMs),
        endMs: Math.round(Kx.endMs)
      });
      return Hx
    }
    class Ux {
      constructor(xx, Ex, Hx, Kx) {
        this.manifest = xx, this.uploader = Ex, this.journal = Hx, this.leaving = Kx
      }
      takes(xx) {
        return this.leaving() && xx <= Qx.c
      }
      send(xx, Ex) {
        var Hx;
        const Kx = this.uploader.takeSequence("dom"),
          {
            chunk: rx
          } = xx.meta;
        null === (Hx = this.journal) || void 0 === Hx || Hx.domQueued(Kx, xx.bytes, rx, Ex);
        const vx = this.manifest.requestBase(Math.max(Math.round((0, wx.d)()), rx.endMs)),
          Bx = {
            ...vx,
            manifest: {
              ...vx.manifest,
              domSegments: [{
                sequence: Kx,
                ...rx
              }]
            },
            domChunks: [(0, nx.i)(new Uint8Array(xx.bytes))]
          };
        (0, qx.b)(Vx(), Bx).then((Ex => {
          var Hx;
          "uploaded" === Ex ? null === (Hx = this.journal) || void 0 === Hx || Hx.domSettled(Kx) : this.uploader.enqueue({
            ...xx,
            sequence: Kx
          })
        }))
      }
    }
    var kx = Hx(5292),
      Mx = Hx(113),
      Jx = Hx(127),
      ex = Hx(42),
      mx = Hx(6669);
    const Lx = {
      logStats: !1
    };

    function Ox(xx) {
      const Ex = ex.j.getItem(xx);
      return "number" === typeof Ex && Number.isFinite(Ex) ? Ex : null
    }

    function Wx(xx, Ex, Hx, Kx) {
      const rx = ex.j.getItem(xx);
      return rx === Ex ? [(0, Mx.getOperatingSystem)()] : rx === Hx ? [] : Kx
    }

    function ix(xx) {
      const Ex = ex.j.getItem("replayGrab");
      return "stream" === Ex ? [(0, kx.e)()] : "videoFrame" === Ex || "bitmap" === Ex ? [] : xx
    }
    var zx = Hx(37458),
      Nx = Hx(1415),
      Cx = Hx(41075),
      sx = Hx(41082);

    function xE(xx) {
      return `replayJoiner/${xx}`
    }
    class EE {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xx.i;
        this.baseUrl = xx, this.keepalive = Ex
      }
      postPart(xx, Ex) {
        const Hx = (0, Cx.g)(xx, Ex),
          Kx = zx.q + (0, zx.y)(Hx.size);
        return this.post(zx.i, Hx, Hx.size, Kx, xx.sequence)
      }
      finish(xx) {
        const Ex = JSON.stringify(xx);
        return this.post(zx.e, Ex, (0, Xx.l)(Ex), 2 * zx.q, xx.sequence)
      }
      release(xx) {
        return !this.keepalive.isInFlight(xE(xx.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${zx.p}`, JSON.stringify(xx))
      }
      async post(xx, Ex, Hx, Kx, rx) {
        const vx = `${this.baseUrl}${xx}`,
          Bx = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Ex,
            signal: (0, Nx.z)(Kx)
          },
          ox = Hx <= Xx.e ? await this.keepalive.fetch(vx, Bx, Hx, xE(rx)) : await fetch(vx, Bx);
        if (!ox.ok) throw new sx.b(`Part joiner ${xx} failed with ${ox.status}`, ox.status);
        return await ox.json()
      }
    }

    function HE(xx) {
      return {
        releaseUrl: `${xx.url}${zx.p}`,
        token: xx.token,
        relay: {
          url: `${xx.url}${zx.l}`,
          maxBytes: zx.h
        }
      }
    }
    var KE = Hx(6683);

    function rE(xx) {
      return {
        ...xx,
        videoSegments: [],
        telemetrySegments: [],
        games: xx.games.map((xx => ({
          ...xx
        })))
      }
    }
    class vE {
      constructor(xx, Ex, Hx, Kx) {
        var rx;
        this.journal = xx, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: Ex.recordingId,
          uploadToken: Ex.uploadToken,
          expiresAtMs: Ex.expiresAtMs,
          nextVideoSequence: 0,
          manifest: rE(Hx),
          endpoints: Kx,
          lateUploadUntilMs: Ex.expiresAtMs + Qx.d,
          ...void 0 === Ex.partJoiner ? {} : {
            partJoiner: HE(Ex.partJoiner)
          }
        }, null === (rx = navigator.locks) || void 0 === rx || rx.request((0, KE.w)(Ex.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(xx) {
        this.record.manifest = rE(xx), this.putRecording()
      }
      videoQueued(xx, Ex) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, Ex + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), xx, Ex)
      }
      videoPartLanded(xx, Ex, Hx) {
        this.landedVideo.set(xx, {
          segmentId: xx,
          ...Ex
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: xx,
          ...Ex
        }, Hx)
      }
      telemetryQueued(xx, Ex, Hx, Kx) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: xx,
          startMs: Hx,
          endMs: Kx,
          bytes: Ex
        })
      }
      videoUploaded(xx) {
        this.journal.removeVideoChunks(this.record.recordingId, xx)
      }
      videoSettled(xx) {
        this.landedVideo.delete(xx), this.journal.removeVideo(this.record.recordingId, xx)
      }
      telemetryLanded(xx, Ex, Hx, Kx) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: xx,
          startMs: Hx,
          endMs: Kx,
          bytes: Ex,
          landed: !0
        })
      }
      telemetrySettled(xx) {
        this.journal.removeTelemetry(this.record.recordingId, xx)
      }
      domQueued(xx, Ex, Hx, Kx) {
        var rx;
        this.record.nextDomSequence = Math.max(null !== (rx = this.record.nextDomSequence) && void 0 !== rx ? rx : 0, xx + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: xx,
          chunk: Hx,
          bytes: Ex
        }, Kx)
      }
      domTail(xx) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...xx
        })
      }
      domTailDropped(xx) {
        this.journal.removeDomTail(this.record.recordingId, xx)
      }
      domLanded(xx, Ex) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: xx,
          chunk: Ex,
          bytes: null
        })
      }
      domSettled(xx) {
        this.journal.removeDom(this.record.recordingId, xx)
      }
      timelineQueued(xx) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: xx.uuid,
          event: xx
        })
      }
      timelineSettled(xx) {
        this.journal.removeTimeline(this.record.recordingId, xx)
      }
      setMarker() {
        ex.j.setItem(KE.o, !0)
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
    class BE {
      constructor(xx) {
        this.deps = xx, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(xx) {
        document.addEventListener("visibilitychange", (() => {
          const xx = document.hidden;
          this.deps.writeEvent(xx ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: xx
          }), xx ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: xx
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: xx
        }), window.addEventListener("pagehide", (xx => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), xx.persisted || this.deps.releaseJoined()
        }), {
          signal: xx
        })
      }
      flushTelemetryOnExit() {
        const xx = performance.now();
        xx - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = xx)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((xx => {
          let {
            sequence: Ex,
            meta: Hx
          } = xx;
          return "telemetry" === Hx.type ? [{
            sequence: Ex,
            startMs: Hx.startMs,
            endMs: Hx.endMs
          }] : []
        }))
      }
    }
    var oE = Hx(39733),
      fE = Hx.n(oE);

    function cE() {
      return fE()('/*! For license information please see sessionReplayVideo.worker.2cf436f3.worker.js.LICENSE.txt */\n(()=>{var xx={11:()=>{}},Ex={};function Hx(Kx){var rx=Ex[Kx];if(void 0!==rx)return rx.exports;var vx=Ex[Kx]={exports:{}};return xx[Kx](vx,vx.exports,Hx),vx.exports}(()=>{var xx,Ex=Object.getPrototypeOf?xx=>Object.getPrototypeOf(xx):xx=>xx.__proto__;Hx.t=function(Kx,rx){if(1&rx&&(Kx=this(Kx)),8&rx)return Kx;if("object"===typeof Kx&&Kx){if(4&rx&&Kx.__esModule)return Kx;if(16&rx&&"function"===typeof Kx.then)return Kx}var vx=Object.create(null);Hx.r(vx);var Bx={};xx=xx||[null,Ex({}),Ex([]),Ex(Ex)];for(var ox=2&rx&&Kx;"object"==typeof ox&&!~xx.indexOf(ox);ox=Ex(ox))Object.getOwnPropertyNames(ox).forEach((xx=>Bx[xx]=()=>Kx[xx]));return Bx.default=()=>Kx,Hx.d(vx,Bx),vx}})(),Hx.d=(xx,Ex)=>{for(var Kx in Ex)Hx.o(Ex,Kx)&&!Hx.o(xx,Kx)&&Object.defineProperty(xx,Kx,{enumerable:!0,get:Ex[Kx]})},Hx.o=(xx,Ex)=>Object.prototype.hasOwnProperty.call(xx,Ex),Hx.r=xx=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(xx,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(xx,"__esModule",{value:!0})};let Kx=Date.now()-performance.now();function rx(){const xx=performance.now(),Ex=Date.now();return Math.abs(Ex-(xx+Kx))>20&&(Kx=Ex-xx),xx+Kx}class vx{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(xx){const Ex=rx()-xx;(Ex<this.offsetMs||Ex-this.offsetMs>1e3)&&(this.offsetMs=Ex)}recordingMs(xx){return xx/1e3+this.offsetMs}}const Bx=[66,88,70,80];function ox(xx){return 8+xx}function fx(xx){const Ex=new Uint8Array(function(xx){return xx.reduce(((xx,Ex)=>xx+ox(Ex.bytes.byteLength)),9)}(xx)),Hx=new DataView(Ex.buffer);Ex.set(Bx,0),Hx.setUint8(4,1),Hx.setUint32(5,xx.length,!0);let Kx=9,rx=9+8*xx.length;for(const vx of xx)Hx.setUint32(Kx,Math.max(0,Math.round(vx.offsetMs)),!0),Hx.setUint32(Kx+4,vx.bytes.byteLength,!0),Ex.set(new Uint8Array(vx.bytes),rx),Kx+=8,rx+=vx.bytes.byteLength;return Ex.buffer}const cx=[...[.7,.6,.5,.42,.35].map((xx=>({width:640,quality:xx}))),{width:480,quality:.35},{width:360,quality:.35}],Tx=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function px(){return new hx(cx,28e3)}class hx{constructor(xx,Ex){this.steps=xx,this.targetBytes=Ex,this.index=0}get step(){return this.steps[this.index]}record(xx){xx>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):xx<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class Px{constructor(xx){this.post=xx,this.full=px(),this.small=new hx(Tx,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(xx,Ex){if(this.due(xx.timestamp))try{this.start(Zx(xx,xx.displayWidth,xx.displayHeight,this.full.step.width),null,Ex)}catch(Hx){this.fail(Hx)}}offerEncoded(xx,Ex,Hx,Kx){if(this.due(Hx))try{this.start(xx,Ex.slice(0),Kx)}catch(rx){this.fail(rx)}}due(xx){return!(this.failed||this.encoding||xx-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=xx,!0)}start(xx,Ex,Hx){const Kx=Zx(xx,xx.width,xx.height,this.small.step.width);this.encoding=!0,this.encode(xx,Ex,Kx,Hx).finally((()=>{this.encoding=!1}))}async encode(xx,Ex,Hx,Kx){try{const[rx,vx]=await Promise.all([null!==Ex&&void 0!==Ex?Ex:this.encodeFull(xx),Hx.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(vx.size);const Bx=vx.size<=8192?await vx.arrayBuffer():null;this.post({type:"still",bytes:rx,small:Bx,atMs:Kx},null===Bx?[rx]:[rx,Bx])}catch(rx){this.fail(rx)}}async encodeFull(xx){const Ex=await xx.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(Ex.size),Ex.arrayBuffer()}fail(xx){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",xx)}}function Zx(xx,Ex,Hx,Kx){const rx=Math.min(Kx,Ex),vx=Math.max(1,Math.round(Hx*rx/Ex)),Bx=new OffscreenCanvas(rx,vx),ox=Bx.getContext("2d");if(null===ox)throw new Error("no 2D context");return ox.drawImage(xx,0,0,rx,vx),Bx}class jx{constructor(xx,Ex){this.plan=xx,this.post=Ex,this.ladder=px(),this.clock=new vx,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new Px(Ex)}handleFrame(xx,Ex,Hx){if(this.clock.noteArrival(Ex/1e3),this.stopped||this.encoding||this.hidden)return void xx.close();const Kx=this.clock.recordingMs(Ex),rx=this.pack,vx=null===rx||this.endsPack(rx,Kx)?this.ladder.step.width:rx.maxWidth;let Bx;try{if(Bx=Zx(xx,xx.width,xx.height,vx),function(xx){const Ex=Zx(xx,xx.width,xx.height,16),Hx=Ex.getContext("2d");if(null===Hx)return!1;const{data:Kx}=Hx.getImageData(0,0,Ex.width,Ex.height);for(let rx=0;rx<Kx.length;rx+=4)if(0!==Kx[rx]||0!==Kx[rx+1]||0!==Kx[rx+2])return!1;return!0}(Bx))return void(null!==rx&&this.endsPack(rx,Kx)&&this.flush())}catch(ox){return void this.fail(ox)}finally{xx.close()}this.encoding=!0,this.encode(Bx,{atMs:Kx,timestampUs:Ex,maxWidth:vx,generation:this.generation},Hx).finally((()=>{this.encoding=!1}))}setHidden(xx){this.hidden=xx,xx&&this.flush()}flush(){this.generation++;const xx=this.pack;if(this.pack=null,null===xx||0===xx.frames.length)return;const Ex=this.nextJournalId++,Hx=fx(xx.frames);this.post({type:"videoSegmentOpened",journalId:Ex}),this.post({type:"videoPart",journalId:Ex,index:0,bytes:Hx,meta:{startMs:xx.startMs,endMs:xx.lastMs+xx.frameMs,width:xx.width,height:xx.height,codec:"jpeg"},completeUntilUs:xx.lastUs,completeUntilIndex:null},[Hx]),this.post({type:"videoSegmentClosed",journalId:Ex,parts:1})}endsPack(xx,Ex){return Ex-xx.startMs>=this.plan.segmentDurationMs||xx.frames.length>=this.plan.maxFrames}async encode(xx,Ex,Hx){try{const Kx=await xx.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});Ex.maxWidth===this.ladder.step.width&&this.ladder.record(Kx.size);const rx=await Kx.arrayBuffer();if(this.stopped)return;null===Hx||this.hidden||Ex.generation!==this.generation?null===Hx&&null!==this.pack&&this.endsPack(this.pack,Ex.atMs)&&this.flush():this.add(rx,Ex,Hx,xx),this.still.offerEncoded(xx,rx,Ex.timestampUs,Ex.atMs)}catch(Kx){this.fail(Kx)}}add(xx,Ex,Hx,Kx){var rx;let{atMs:vx,timestampUs:Bx,maxWidth:fx}=Ex;const cx=ox(xx.byteLength),Tx=this.pack;if(null!==Tx&&(Tx.width!==Kx.width||Tx.height!==Kx.height||this.endsPack(Tx,vx)||Tx.bytes+cx>this.plan.maxBytes)&&this.flush(),9+cx>this.plan.maxBytes)return;const px=null!==(rx=this.pack)&&void 0!==rx?rx:{startMs:vx,lastMs:vx,lastUs:Bx,frameMs:0,maxWidth:fx,width:Kx.width,height:Kx.height,bytes:9,frames:[]};px.frames.push({offsetMs:vx-px.startMs,bytes:xx}),px.bytes+=cx,px.lastMs=vx,px.lastUs=Bx,px.frameMs=1e3/Hx,this.pack=px}fail(xx){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${xx instanceof Error?xx.message:String(xx)}`}))}}const Yx="bloxdSessionReplayTails";const Sx=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function dx(xx){return new Promise(((Ex,Hx)=>{xx.onsuccess=()=>{Ex(xx.result)},xx.onerror=()=>{Hx(xx.error)}}))}function Gx(xx){return new Promise(((Ex,Hx)=>{xx.oncomplete=()=>{Ex()},xx.onerror=()=>{Hx(xx.error)},xx.onabort=()=>{var Ex;Hx(null!==(Ex=xx.error)&&void 0!==Ex?Ex:new Error("IndexedDB transaction aborted"))}}))}function ux(xx){return IDBKeyRange.bound([xx],[xx,[]])}function ax(xx,Ex){return IDBKeyRange.bound([xx,Ex],[xx,Ex,[]])}class Rx{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(xx){this.write(["recordings"],(Ex=>{Ex.objectStore("recordings").put(xx)}))}putVideoSequence(xx,Ex,Hx){this.write(["recordings","videoSequences"],(Kx=>{Kx.objectStore("recordings").put(xx),Kx.objectStore("videoSequences").put({recordingId:xx.recordingId,segmentId:Ex,sequence:Hx})}))}appendVideo(xx,Ex){this.write(["videoHeaders","videoChunks"],(Hx=>{Hx.objectStore("videoHeaders").put(xx);const Kx=Hx.objectStore("videoChunks");for(const xx of Ex)Kx.put(xx)}))}putVideoProgress(xx,Ex){this.write(["videoProgress","videoChunks"],(Hx=>{if(Hx.objectStore("videoProgress").put(xx),Ex>0){const{recordingId:Kx,segmentId:rx}=xx;Hx.objectStore("videoChunks").delete(IDBKeyRange.bound([Kx,rx,0],[Kx,rx,Ex],!1,!0))}}))}removeVideoChunks(xx,Ex){this.write(["videoChunks"],(Hx=>{Hx.objectStore("videoChunks").delete(ax(xx,Ex))}))}removeVideo(xx,Ex){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(Hx=>{Hx.objectStore("videoHeaders").delete([xx,Ex]),Hx.objectStore("videoChunks").delete(ax(xx,Ex)),Hx.objectStore("videoSequences").delete([xx,Ex]),Hx.objectStore("videoProgress").delete([xx,Ex])}))}putTelemetry(xx){this.write(["telemetry"],(Ex=>{Ex.objectStore("telemetry").put(xx)}))}removeTelemetry(xx,Ex){this.write(["telemetry"],(Hx=>{Hx.objectStore("telemetry").delete([xx,Ex])}))}putDom(xx){this.write(["dom"],(Ex=>{Ex.objectStore("dom").put(xx)}))}queueDom(xx,Ex,Hx){this.write(["recordings","dom","domTail"],(Kx=>{Kx.objectStore("recordings").put(xx),Kx.objectStore("dom").put(Ex),Kx.objectStore("domTail").delete(ax(Ex.recordingId,Hx))}),(Kx=>{console.warn(`Session replay couldn\'t journal page recording chunk ${Ex.sequence}; a closing tab may lose it.`,Kx),this.write(["recordings","domTail"],(Kx=>{Kx.objectStore("recordings").put(xx),Kx.objectStore("domTail").delete(ax(Ex.recordingId,Hx))}))}))}putDomTail(xx){this.tailRecordings.add(xx.recordingId),this.write(["domTail"],(Ex=>{Ex.objectStore("domTail").put(xx)}))}removeDomTail(xx,Ex){this.write(["domTail"],(Hx=>{Hx.objectStore("domTail").delete(ax(xx,Ex))}))}removeDom(xx,Ex){this.write(["dom"],(Hx=>{Hx.objectStore("dom").delete([xx,Ex])}))}putTimeline(xx){this.write(["timeline"],(Ex=>{Ex.objectStore("timeline").put(xx)}))}removeTimeline(xx,Ex){0!==Ex.length&&this.write(["timeline"],(Hx=>{const Kx=Hx.objectStore("timeline");for(const rx of Ex)Kx.delete([xx,rx])}))}async listRecordings(){const xx=await this.open();return await dx(xx.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(xx){const Ex=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),Hx=ux(xx.recordingId),Kx=xx=>dx(Ex.objectStore(xx).getAll(Hx)),[rx,vx,Bx,ox,fx,cx,Tx,px]=await Promise.all([Kx("videoHeaders"),Kx("videoChunks"),Kx("videoSequences"),Kx("videoProgress"),Kx("telemetry"),Kx("dom"),Kx("domTail"),Kx("timeline")]);return{recording:xx,telemetry:fx,dom:cx,domTails:Tx,timeline:px,video:rx.map((xx=>{var Ex,Hx,Kx;return{header:xx,sequence:null!==(Ex=null===(Hx=Bx.find((Ex=>Ex.segmentId===xx.segmentId)))||void 0===Hx?void 0:Hx.sequence)&&void 0!==Ex?Ex:null,progress:null!==(Kx=ox.find((Ex=>Ex.segmentId===xx.segmentId)))&&void 0!==Kx?Kx:null,chunks:vx.filter((Ex=>Ex.segmentId===xx.segmentId))}}))}}async deleteRecording(xx){const Ex=(await this.open()).transaction([...Sx],"readwrite");Ex.objectStore("recordings").delete(xx);for(const Hx of Sx.slice(1))Ex.objectStore(Hx).delete(ux(xx));await Gx(Ex)}async forgetSent(xx,Ex){const Hx=(await this.open()).transaction([...Sx],"readwrite"),{recordingId:Kx}=xx;Hx.objectStore("recordings").put(xx);for(const rx of Ex.videoSegmentIds)Hx.objectStore("videoHeaders").delete([Kx,rx]),Hx.objectStore("videoChunks").delete(ax(Kx,rx)),Hx.objectStore("videoSequences").delete([Kx,rx]),Hx.objectStore("videoProgress").delete([Kx,rx]);for(const rx of Ex.telemetrySequences)Hx.objectStore("telemetry").delete([Kx,rx]);for(const rx of Ex.domSequences)Hx.objectStore("dom").delete([Kx,rx]);for(const rx of Ex.domTailChunks)Hx.objectStore("domTail").delete(ax(Kx,rx));for(const rx of Ex.timelineUuids)Hx.objectStore("timeline").delete([Kx,rx]);await Gx(Hx)}write(xx,Ex){let Hx=arguments.length>2&&void 0!==arguments[2]?arguments[2]:xx=>{this.fail(xx)};if(this.failed)return;const Kx=Kx=>{try{var rx;const vx=Kx.transaction(xx,"readwrite");Ex(vx),null===(rx=vx.commit)||void 0===rx||rx.call(vx),Gx(vx).catch(Hx)}catch(vx){Hx(vx)}};null===this.db?this.open().then(Kx,(xx=>{this.fail(xx)})):Kx(this.db)}fail(xx){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",xx),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const xx=xx=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",xx)};try{const Ex=this.db.transaction(["domTail"],"readwrite");for(const xx of this.tailRecordings)Ex.objectStore("domTail").delete(ux(xx));Gx(Ex).catch(xx)}catch(Ex){xx(Ex)}}open(){return this.opening??=new Promise(((xx,Ex)=>{const Hx=indexedDB.open(Yx,5);Hx.onupgradeneeded=xx=>{const Ex=Hx.result;xx.oldVersion<1&&(Ex.createObjectStore("recordings",{keyPath:"recordingId"}),Ex.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),Ex.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),Ex.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),Ex.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),xx.oldVersion<2&&Ex.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),xx.oldVersion<3&&Ex.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),xx.oldVersion<4&&Ex.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),Ex.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let Kx=!1;Hx.onblocked=()=>{Kx=!0,Ex(new Error("An older tab holds the upload journal at an earlier version"))},Hx.onsuccess=()=>{Kx?Hx.result.close():(this.db=Hx.result,this.db.onversionchange=()=>{var xx;this.dropTails(),null===(xx=this.db)||void 0===xx||xx.close(),this.db=null,this.opening=null},xx(Hx.result))},Hx.onerror=()=>{Ex(Hx.error)}})),this.opening}}const tx=.56,Ax=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:tx},{fpsScale:.5,areaScale:tx},{fpsScale:1/3,areaScale:tx},{fpsScale:1/6,areaScale:tx},{fpsScale:0,areaScale:tx}];function bx(xx,Ex){const{maxFps:Hx,maxMacroblocks:Kx}=xx;return{maxFps:Math.max(Math.min(2,Hx),Math.round(Hx*Ex.fpsScale)),maxMacroblocks:Math.max(Math.min(510,Kx),Math.floor(Kx*Ex.areaScale))}}class Qx{constructor(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Ax.length-1;this.lowestLevel=xx,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return Ax[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(xx){this.firstSampleMs??=xx.nowMs;const Ex=null!==xx.pingMs&&xx.pingMs>300,Hx=xx.nowMs-this.firstSampleMs>=3e4;Hx&&(null!==xx.gameFps&&xx.gameFps<24||Ex)?this.gameStrugglingSinceMs??=xx.nowMs:this.gameStrugglingSinceMs=null,Hx&&xx.encoderBackpressureDrops>0?this.backpressureSinceMs??=xx.nowMs:this.backpressureSinceMs=null;const Kx=null!==this.backpressureSinceMs&&xx.nowMs-this.backpressureSinceMs>=3e3,rx=Kx||null!==this.gameStrugglingSinceMs&&xx.nowMs-this.gameStrugglingSinceMs>=1e4,vx=this.steppedDownForGameFps?45:24,Bx=0===xx.encoderBackpressureDrops&&!Ex&&(null===xx.gameFps||xx.gameFps>=vx);return rx?(this.healthySinceMs=null,this.level<this.lowestLevel&&xx.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=xx.nowMs,this.lastChangeReason=Kx?"encoderBackpressure":Ex?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):Bx&&0!==this.level?(this.healthySinceMs??=xx.nowMs,xx.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=xx.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function nx(xx,Ex){return xx.width===Ex.width&&xx.height===Ex.height}function wx(xx){return Math.max(2,2*Math.floor(xx/2))}function Dx(xx){return Math.ceil(xx.width/16)*Math.ceil(xx.height/16)}function Fx(xx,Ex,Hx){const Kx=xx.bitrate*Dx(Ex)/xx.maxMacroblocks;return Hx*Math.min(xx.bitrate,Math.max(xx.minBitrate,Kx/Hx))}class Xx{constructor(xx){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/xx}setMaxFps(xx){const Ex=1e3/xx;this.nextDueMs+=Ex-this.intervalMs,this.intervalMs=Ex}shouldKeep(xx){return!(xx<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=xx-this.nextDueMs>this.intervalMs?xx+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const qx=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],gx=["variable","constant"],Vx=["realtime","quality"],Ix=["quality","realtime"];class lx{constructor(){this.canvas=null,this.context=null}scale(xx,Ex){if(xx.displayWidth===Ex.width&&xx.displayHeight===Ex.height)return xx;return this.contextFor(Ex).drawImage(xx,0,0,Ex.width,Ex.height),new VideoFrame(this.canvas,{timestamp:xx.timestamp,alpha:"discard"})}contextFor(xx){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(xx.width,xx.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===xx.width&&this.canvas.height===xx.height||(this.canvas.width=xx.width,this.canvas.height=xx.height),this.context}}function yx(xx){if(!xx)throw new Error("Assertion failed.")}const Ux=Math.PI/180,kx=(Math.PI,[1,0,0,0,1,0,0,0,1]),Mx=xx=>{const Ex=xx*Ux,Hx=Math.round(Math.cos(Ex)),Kx=Math.round(Math.sin(Ex));return[Hx,Kx,0,-Kx,Hx,0,0,0,1]},Jx=(xx,Ex)=>[1,0,0,0,1,0,xx,Ex,1],ex=(xx,Ex)=>{const Hx=new Array(9);for(let Kx=0;Kx<3;Kx++)for(let rx=0;rx<3;rx++)Hx[3*Kx+rx]=xx[3*Kx]*Ex[rx]+xx[3*Kx+1]*Ex[3+rx]+xx[3*Kx+2]*Ex[6+rx];return Hx},mx=xx=>xx&&xx[xx.length-1],Lx=xx=>xx>=0&&xx<2**32,Ox=xx=>{let Ex=0;for(;0===xx.readBits(1)&&Ex<32;)Ex++;if(Ex>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<Ex)-1+xx.readBits(Ex)},Wx=xx=>{const Ex=Ox(xx);return 0===(1&Ex)?-(Ex>>1):Ex+1>>1},ix=xx=>xx.constructor===Uint8Array?xx:ArrayBuffer.isView(xx)?new Uint8Array(xx.buffer,xx.byteOffset,xx.byteLength):new Uint8Array(xx),zx=xx=>xx.constructor===DataView?xx:ArrayBuffer.isView(xx)?new DataView(xx.buffer,xx.byteOffset,xx.byteLength):new DataView(xx),Nx="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const Ex=new Uint8Array(3*xx.length);let Hx=0;for(let Kx=0;Kx<xx.length;Kx++){let rx=xx.charCodeAt(Kx);if(rx<128)Ex[Hx++]=rx;else if(rx<2048)Ex[Hx++]=192|rx>>6,Ex[Hx++]=128|63&rx;else if(rx<55296||rx>57343)Ex[Hx++]=224|rx>>12,Ex[Hx++]=128|rx>>6&63,Ex[Hx++]=128|63&rx;else{const vx=Kx+1<xx.length?xx.charCodeAt(Kx+1):0;rx<56320&&vx>=56320&&vx<=57343?(rx=65536+(rx-55296<<10)+(vx-56320),Kx++,Ex[Hx++]=240|rx>>18,Ex[Hx++]=128|rx>>12&63,Ex[Hx++]=128|rx>>6&63,Ex[Hx++]=128|63&rx):(Ex[Hx++]=239,Ex[Hx++]=191,Ex[Hx++]=189)}}return Ex.slice(0,Hx)}},Cx=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new Nx),sx={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},xE={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},EE={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},HE=xx=>!xx||null==xx.primaries&&null==xx.transfer&&null==xx.matrix&&null==xx.fullRange,KE=xx=>xx instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&xx instanceof SharedArrayBuffer||ArrayBuffer.isView(xx);class rE{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let xx;const Ex=new Promise((Ex=>{let Hx=!1;xx=()=>{Hx||(Ex(),this.pending--,Hx=!0)}})),Hx=this.currentPromise;return this.currentPromise=Ex,this.pending++,await Hx,xx}}const vE=()=>{let xx,Ex;return{promise:new Promise(((Hx,Kx)=>{xx=Hx,Ex=Kx})),resolve:xx,reject:Ex}},BE=xx=>{throw new Error(`Unexpected value: ${xx}`)},oE=(xx,Ex,Hx,Kx)=>{Hx>>>=0,Hx&=16777215,Kx?(xx.setUint8(Ex,255&Hx),xx.setUint8(Ex+1,Hx>>>8&255),xx.setUint8(Ex+2,Hx>>>16&255)):(xx.setUint8(Ex,Hx>>>16&255),xx.setUint8(Ex+1,Hx>>>8&255),xx.setUint8(Ex+2,255&Hx))},fE="und",cE=xx=>{let Ex=0;for(;0!==xx;)xx&=xx-1,Ex++;return Ex},TE=/^[a-z]{3}$/,pE=1e6*(1+Number.EPSILON);const hE=(async()=>{})().constructor,PE=xx=>xx instanceof hE||xx instanceof Promise||"function"===typeof xx?.then,ZE=function*(xx){for(const Ex in xx){const Hx=xx[Ex];void 0!==Hx&&(yield{key:Ex,value:Hx})}},jE=xx=>"number"===typeof xx&&!Number.isNaN(xx),YE=xx=>{yx(Number.isInteger(xx.num)),yx(Number.isInteger(xx.den)),yx(0!==xx.den);let Ex=Math.abs(xx.num),Hx=Math.abs(xx.den);for(;0!==Hx;){const xx=Ex%Hx;Ex=Hx,Hx=xx}const Kx=Ex||1;return{num:xx.num/Kx,den:xx.den/Kx}};new Map,new Map;const SE=xx=>Array.isArray(xx)?xx:[xx];class dE{constructor(){this._listeners=new Map}on(xx,Ex,Hx){this._listeners.has(xx)||this._listeners.set(xx,new Set);const Kx={wp:Ex,once:Hx?.once??!1};return this._listeners.get(xx).add(Kx),()=>{this._listeners.get(xx)?.delete(Kx)}}_emit(){for(var xx=arguments.length,Ex=new Array(xx),Hx=0;Hx<xx;Hx++)Ex[Hx]=arguments[Hx];const[Kx,rx]=Ex,vx=this._listeners.get(Kx);if(vx)for(const ox of vx){try{ox.wp(rx)}catch(Bx){console.error(Bx)}ox.once&&vx.delete(ox)}}}const GE=xx=>null!==xx&&"object"===typeof xx&&Object.getPrototypeOf(xx)===Object.prototype&&Object.values(xx).every((xx=>"string"===typeof xx));class uE{constructor(xx,Ex){if(this.data=xx,this.mimeType=Ex,!(xx instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof Ex)throw new TypeError("mimeType must be a string.")}}class aE{constructor(xx,Ex,Hx,Kx){if(this.data=xx,this.mimeType=Ex,this.name=Hx,this.description=Kx,!(xx instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==Ex&&"string"!==typeof Ex)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==Hx&&"string"!==typeof Hx)throw new TypeError("name, when provided, must be a string.");if(void 0!==Kx&&"string"!==typeof Kx)throw new TypeError("description, when provided, must be a string.")}}class RE{constructor(xx){this.bytes=xx,this.pos=0}seekToByte(xx){this.pos=8*xx}readBit(){const xx=Math.floor(this.pos/8),Ex=this.bytes[xx]??0,Hx=7-(7&this.pos),Kx=(Ex&1<<Hx)>>Hx;return this.pos++,Kx}readBits(xx){if(1===xx)return this.readBit();let Ex=0;for(let Hx=0;Hx<xx;Hx++)Ex<<=1,Ex|=this.readBit();return Ex}writeBits(xx,Ex){const Hx=this.pos+xx;for(let Kx=this.pos;Kx<Hx;Kx++){const xx=Math.floor(Kx/8);let rx=this.bytes[xx];const vx=7-(7&Kx);rx&=~(1<<vx),rx|=(Ex&1<<Hx-Kx-1)>>Hx-Kx-1<<vx,this.bytes[xx]=rx}this.pos=Hx}copyBits(xx,Ex){let Hx=0;for(;Hx<xx-7;Hx+=8)this.writeBits(8,Ex.readBits(8));const Kx=xx-Hx;Kx>0&&this.writeBits(Kx,Ex.readBits(Kx))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const xx=this.pos/8,Ex=this.bytes[xx]??0;return this.pos+=8,Ex}skipBits(xx){this.pos+=xx}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const xx=new RE(this.bytes);return xx.pos=this.pos,xx}}const tE=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],AE=[-1,1,2,3,4,5,6,8],bE=xx=>{const Ex=5===xx.objectType||29===xx.objectType,Hx=29===xx.objectType,Kx=Ex?xx.outputSampleRate/2:xx.outputSampleRate,rx=Hx?1:xx.outputNumberOfChannels,vx=AE.indexOf(rx);if(-1===vx)throw new TypeError(`Unsupported number of channels: ${xx.outputNumberOfChannels}`);let Bx=16;xx.objectType>=32&&(Bx+=6),15===wE(Kx)&&(Bx+=24),Ex&&(Bx+=9,15===wE(xx.outputSampleRate)&&(Bx+=24));const ox=Math.ceil(Bx/8),fx=new Uint8Array(ox),cx=new RE(fx);return QE(cx,xx.objectType),nE(cx,Kx),cx.writeBits(4,vx),Ex&&(nE(cx,xx.outputSampleRate),QE(cx,2)),cx.writeBits(3,0),fx},QE=(xx,Ex)=>{Ex<32?xx.writeBits(5,Ex):(xx.writeBits(5,31),xx.writeBits(6,Ex-32))},nE=(xx,Ex)=>{const Hx=wE(Ex);xx.writeBits(4,Hx),15===Hx&&xx.writeBits(24,Ex)},wE=xx=>{const Ex=tE.indexOf(xx);return-1===Ex?15:Ex};var DE;!function(xx){xx[xx.Silent=0]="Silent",xx[xx.Errors=1]="Errors",xx[xx.Warnings=2]="Warnings",xx[xx.Info=3]="Info"}(DE||(DE={}));class FE{constructor(){}static get level(){return FE._level}static set level(xx){if(xx!==DE.Silent&&xx!==DE.Errors&&xx!==DE.Warnings&&xx!==DE.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");FE._level=xx}static get _emitter(){return FE._emitterInstance??=new dE}static on(xx,Ex,Hx){return FE._emitter.on(xx,Ex,Hx)}static _error(){for(var xx=arguments.length,Ex=new Array(xx),Hx=0;Hx<xx;Hx++)Ex[Hx]=arguments[Hx];FE._emitter._emit("error",Ex),FE._level>=DE.Errors&&console.error(...Ex)}static _warn(){for(var xx=arguments.length,Ex=new Array(xx),Hx=0;Hx<xx;Hx++)Ex[Hx]=arguments[Hx];FE._emitter._emit("warn",Ex),FE._level>=DE.Warnings&&console.warn(...Ex)}static _info(){for(var xx=arguments.length,Ex=new Array(xx),Hx=0;Hx<xx;Hx++)Ex[Hx]=arguments[Hx];FE._emitter._emit("info",Ex),FE._level>=DE.Info&&console.info(...Ex)}}FE._level=DE.Info,FE._emitterInstance=null;const XE=[48e3,44100,32e3],qE=[24e3,22050,16e3],gE="Mediabunny v1.61.3";var VE,IE;!function(xx){xx[xx.NON_IDR_SLICE=1]="NON_IDR_SLICE",xx[xx.SLICE_DPA=2]="SLICE_DPA",xx[xx.SLICE_DPB=3]="SLICE_DPB",xx[xx.SLICE_DPC=4]="SLICE_DPC",xx[xx.IDR=5]="IDR",xx[xx.SEI=6]="SEI",xx[xx.SPS=7]="SPS",xx[xx.PPS=8]="PPS",xx[xx.AUD=9]="AUD",xx[xx.SPS_EXT=13]="SPS_EXT"}(VE||(VE={})),function(xx){xx[xx.RASL_N=8]="RASL_N",xx[xx.RASL_R=9]="RASL_R",xx[xx.BLA_W_LP=16]="BLA_W_LP",xx[xx.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",xx[xx.VPS_NUT=32]="VPS_NUT",xx[xx.SPS_NUT=33]="SPS_NUT",xx[xx.PPS_NUT=34]="PPS_NUT",xx[xx.AUD_NUT=35]="AUD_NUT",xx[xx.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",xx[xx.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(IE||(IE={}));const lE=function*(xx){let Ex=0,Hx=-1;for(;Ex<xx.length-2;){const Kx=xx.indexOf(0,Ex);if(-1===Kx||Kx>=xx.length-2)break;Ex=Kx;let rx=0;Ex+3<xx.length&&0===xx[Ex+1]&&0===xx[Ex+2]&&1===xx[Ex+3]?rx=4:0===xx[Ex+1]&&1===xx[Ex+2]&&(rx=3),0!==rx?(-1!==Hx&&Ex>Hx&&(yield{offset:Hx,length:Ex-Hx}),Hx=Ex+rx,Ex=Hx):Ex++}-1!==Hx&&Hx<xx.length&&(yield{offset:Hx,length:xx.length-Hx})},yE=xx=>31&xx,UE=xx=>{const Ex=[],Hx=xx.length;for(let Kx=0;Kx<Hx;Kx++)Kx+2<Hx&&0===xx[Kx]&&0===xx[Kx+1]&&3===xx[Kx+2]?(Ex.push(0,0),Kx+=2):Ex.push(xx[Kx]);return new Uint8Array(Ex)},kE=(new Uint8Array([0,0,0,1]),(xx,Ex)=>{const Hx=xx.reduce(((xx,Hx)=>xx+Ex+Hx.byteLength),0),Kx=new Uint8Array(Hx);let rx=0;for(const vx of xx){const xx=new DataView(Kx.buffer,Kx.byteOffset,Kx.byteLength);switch(Ex){case 1:xx.setUint8(rx,vx.byteLength);break;case 2:xx.setUint16(rx,vx.byteLength,!1);break;case 3:oE(xx,rx,vx.byteLength,!1);break;case 4:xx.setUint32(rx,vx.byteLength,!1)}rx+=Ex,Kx.set(vx,rx),rx+=vx.byteLength}return Kx}),ME=xx=>{try{const Ex=[],Hx=[],Kx=[];for(const ox of lE(xx)){const rx=xx.subarray(ox.offset,ox.offset+ox.length),vx=yE(rx[0]);vx===VE.SPS?Ex.push(rx):vx===VE.PPS?Hx.push(rx):vx===VE.SPS_EXT&&Kx.push(rx)}if(0===Ex.length)return null;if(0===Hx.length)return null;const rx=Ex[0],vx=eE(rx);yx(null!==vx);const Bx=100===vx.profileIdc||110===vx.profileIdc||122===vx.profileIdc||144===vx.profileIdc;return{configurationVersion:1,avcProfileIndication:vx.profileIdc,profileCompatibility:vx.constraintFlags,avcLevelIndication:vx.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:Ex,pictureParameterSets:Hx,chromaFormat:Bx?vx.chromaFormatIdc:null,bitDepthLumaMinus8:Bx?vx.bitDepthLumaMinus8:null,bitDepthChromaMinus8:Bx?vx.bitDepthChromaMinus8:null,sequenceParameterSetExt:Bx?Kx:null}}catch(Ex){return FE._error("Error building AVC Decoder Configuration Record:",Ex),null}},JE={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},eE=xx=>{try{const Ex=UE(xx),Hx=new RE(Ex);Hx.skipBits(1),Hx.skipBits(2);if(7!==Hx.readBits(5))return null;const Kx=Hx.readAlignedByte(),rx=Hx.readAlignedByte(),vx=Hx.readAlignedByte();Ox(Hx);let Bx=1,ox=0,fx=0,cx=0;if(100===Kx||110===Kx||122===Kx||244===Kx||44===Kx||83===Kx||86===Kx||118===Kx||128===Kx){Bx=Ox(Hx),3===Bx&&(cx=Hx.readBits(1)),ox=Ox(Hx),fx=Ox(Hx),Hx.skipBits(1);if(Hx.readBits(1))for(let xx=0;xx<(3!==Bx?8:12);xx++){if(Hx.readBits(1)){const Ex=xx<6?16:64;let Kx=8,rx=8;for(let xx=0;xx<Ex;xx++){if(0!==rx){rx=(Kx+Wx(Hx)+256)%256}Kx=0===rx?Kx:rx}}}}Ox(Hx);const Tx=Ox(Hx);if(0===Tx)Ox(Hx);else if(1===Tx){Hx.skipBits(1),Wx(Hx),Wx(Hx);const xx=Ox(Hx);for(let Ex=0;Ex<xx;Ex++)Wx(Hx)}Ox(Hx),Hx.skipBits(1);const px=Ox(Hx),hx=Ox(Hx),Px=16*(px+1),Zx=16*(hx+1);let jx=Px,Yx=Zx;const Sx=Hx.readBits(1);Sx||Hx.skipBits(1),Hx.skipBits(1);if(Hx.readBits(1)){const xx=Ox(Hx),Ex=Ox(Hx),Kx=Ox(Hx),rx=Ox(Hx);let vx,ox;if(0===(0===cx?Bx:0))vx=1,ox=2-Sx;else{vx=3===Bx?1:2,ox=(1===Bx?2:1)*(2-Sx)}jx-=vx*(xx+Ex),Yx-=ox*(Kx+rx)}let dx=2,Gx=2,ux=2,ax=0,Rx={num:1,den:1},tx=null,Ax=null,bx=null,Qx=null;const nx=Hx.pos;if(Hx.readBits(1)){if(Hx.readBits(1)){const xx=Hx.readBits(8);if(255===xx)Rx={num:Hx.readBits(16),den:Hx.readBits(16)};else{const Ex=JE[xx];Ex&&(Rx=Ex)}}Hx.readBits(1)&&Hx.skipBits(1);if(Hx.readBits(1)){Hx.skipBits(3),ax=Hx.readBits(1);Hx.readBits(1)&&(dx=Hx.readBits(8),Gx=Hx.readBits(8),ux=Hx.readBits(8))}Hx.readBits(1)&&(Ox(Hx),Ox(Hx));Hx.readBits(1)&&(Hx.skipBits(32),Hx.skipBits(32),Hx.skipBits(1));const xx=Hx.readBits(1);xx&&mE(Hx);const Ex=Hx.readBits(1);Ex&&mE(Hx),(xx||Ex)&&Hx.skipBits(1),Hx.skipBits(1),bx=Hx.pos,Qx=Hx.readBits(1),Qx&&(Hx.skipBits(1),Ox(Hx),Ox(Hx),Ox(Hx),Ox(Hx),tx=Ox(Hx),Ax=Ox(Hx))}if(null===tx){yx(null===Ax);if(44!==Kx&&86!==Kx&&100!==Kx&&110!==Kx&&122!==Kx&&244!==Kx||!(16&rx)){const xx=px+1,Ex=(2-Sx)*(hx+1),Hx=RH.find((xx=>xx.level>=vx))??mx(RH),Kx=Math.min(Math.floor(Hx.maxDpbMbs/(xx*Ex)),16);tx=Kx,Ax=Kx}else tx=0,Ax=0}return yx(null!==Ax),{emulationUnpreventedBytes:Ex,profileIdc:Kx,constraintFlags:rx,levelIdc:vx,frameMbsOnlyFlag:Sx,chromaFormatIdc:Bx,bitDepthLumaMinus8:ox,bitDepthChromaMinus8:fx,codedWidth:Px,codedHeight:Zx,displayWidth:jx,displayHeight:Yx,pixelAspectRatio:Rx,colourPrimaries:dx,matrixCoefficients:ux,transferCharacteristics:Gx,fullRangeFlag:ax,numReorderFrames:tx,maxDecFrameBuffering:Ax,vuiParametersFlagBitOffset:nx,bitstreamRestrictionFlagBitOffset:bx,bitstreamRestrictionFlag:Qx}}catch(Ex){return FE._error("Error parsing AVC SPS:",Ex),null}},mE=xx=>{const Ex=Ox(xx);xx.skipBits(4),xx.skipBits(4);for(let Hx=0;Hx<=Ex;Hx++)Ox(xx),Ox(xx),xx.skipBits(1);xx.skipBits(5),xx.skipBits(5),xx.skipBits(5),xx.skipBits(5)},LE=xx=>xx>>1&63,OE=xx=>{try{const Ex=[],Hx=[],Kx=[],rx=[];for(const fx of lE(xx)){const vx=xx.subarray(fx.offset,fx.offset+fx.length),Bx=LE(vx[0]);Bx===IE.VPS_NUT?Ex.push(vx):Bx===IE.SPS_NUT?Hx.push(vx):Bx===IE.PPS_NUT?Kx.push(vx):Bx!==IE.PREFIX_SEI_NUT&&Bx!==IE.SUFFIX_SEI_NUT||rx.push(vx)}if(0===Hx.length||0===Kx.length)return null;const vx=(xx=>{try{const Ex=new RE(UE(xx));Ex.skipBits(16),Ex.readBits(4);const Hx=Ex.readBits(3),Kx=Ex.readBits(1),{general_profile_space:rx,general_tier_flag:vx,general_profile_idc:Bx,general_profile_compatibility_flags:ox,general_constraint_indicator_flags:fx,general_level_idc:cx}=WE(Ex,Hx);Ox(Ex);const Tx=Ox(Ex);let px=0;3===Tx&&(px=Ex.readBits(1));const hx=Ox(Ex),Px=Ox(Ex);let Zx=hx,jx=Px;if(Ex.readBits(1)){const xx=Ox(Ex),Hx=Ox(Ex),Kx=Ox(Ex),rx=Ox(Ex);let vx=1,Bx=1;const ox=0===px?Tx:0;1===ox?(vx=2,Bx=2):2===ox&&(vx=2,Bx=1),Zx-=(xx+Hx)*vx,jx-=(Kx+rx)*Bx}const Yx=Ox(Ex),Sx=Ox(Ex);Ox(Ex);const dx=Ex.readBits(1);let Gx=0;for(let xx=dx?0:Hx;xx<=Hx;xx++)Ox(Ex),Gx=Ox(Ex),Ox(Ex);Ox(Ex),Ox(Ex),Ox(Ex),Ox(Ex),Ox(Ex),Ox(Ex),Ex.readBits(1)&&Ex.readBits(1)&&iE(Ex),Ex.skipBits(1),Ex.skipBits(1),Ex.readBits(1)&&(Ex.skipBits(4),Ex.skipBits(4),Ox(Ex),Ox(Ex),Ex.skipBits(1));const ux=Ox(Ex);if(zE(Ex,ux),Ex.readBits(1)){const xx=Ox(Ex);for(let Hx=0;Hx<xx;Hx++)Ox(Ex),Ex.skipBits(1)}Ex.skipBits(1),Ex.skipBits(1);let ax=2,Rx=2,tx=2,Ax=0,bx=0,Qx={num:1,den:1};if(Ex.readBits(1)){const xx=CE(Ex,Hx);Qx=xx.pixelAspectRatio,ax=xx.colourPrimaries,Rx=xx.transferCharacteristics,tx=xx.matrixCoefficients,Ax=xx.fullRangeFlag,bx=xx.minSpatialSegmentationIdc}return{displayWidth:Zx,displayHeight:jx,pixelAspectRatio:Qx,colourPrimaries:ax,transferCharacteristics:Rx,matrixCoefficients:tx,fullRangeFlag:Ax,maxDecFrameBuffering:Gx+1,spsMaxSubLayersMinus1:Hx,spsTemporalIdNestingFlag:Kx,generalProfileSpace:rx,generalTierFlag:vx,generalProfileIdc:Bx,generalProfileCompatibilityFlags:ox,generalConstraintIndicatorFlags:fx,generalLevelIdc:cx,chromaFormatIdc:Tx,bitDepthLumaMinus8:Yx,bitDepthChromaMinus8:Sx,minSpatialSegmentationIdc:bx}}catch(Ex){return FE._error("Error parsing HEVC SPS:",Ex),null}})(Hx[0]);if(!vx)return null;let Bx=0;if(Kx.length>0){const xx=Kx[0],Ex=new RE(UE(xx));Ex.skipBits(16),Ox(Ex),Ox(Ex),Ex.skipBits(1),Ex.skipBits(1),Ex.skipBits(3),Ex.skipBits(1),Ex.skipBits(1),Ox(Ex),Ox(Ex),Wx(Ex),Ex.skipBits(1),Ex.skipBits(1),Ex.readBits(1)&&Ox(Ex),Wx(Ex),Wx(Ex),Ex.skipBits(1),Ex.skipBits(1),Ex.skipBits(1),Ex.skipBits(1);const Hx=Ex.readBits(1),rx=Ex.readBits(1);Bx=Hx||rx?Hx&&!rx?2:!Hx&&rx?3:0:0}const ox=[...Ex.length?[{arrayCompleteness:1,nalUnitType:IE.VPS_NUT,nalUnits:Ex}]:[],...Hx.length?[{arrayCompleteness:1,nalUnitType:IE.SPS_NUT,nalUnits:Hx}]:[],...Kx.length?[{arrayCompleteness:1,nalUnitType:IE.PPS_NUT,nalUnits:Kx}]:[],...rx.length?[{arrayCompleteness:1,nalUnitType:LE(rx[0][0]),nalUnits:rx}]:[]];return{configurationVersion:1,generalProfileSpace:vx.generalProfileSpace,generalTierFlag:vx.generalTierFlag,generalProfileIdc:vx.generalProfileIdc,generalProfileCompatibilityFlags:vx.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:vx.generalConstraintIndicatorFlags,generalLevelIdc:vx.generalLevelIdc,minSpatialSegmentationIdc:vx.minSpatialSegmentationIdc,parallelismType:Bx,chromaFormatIdc:vx.chromaFormatIdc,bitDepthLumaMinus8:vx.bitDepthLumaMinus8,bitDepthChromaMinus8:vx.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:vx.spsMaxSubLayersMinus1+1,temporalIdNested:vx.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:ox}}catch(Ex){return FE._error("Error building HEVC Decoder Configuration Record:",Ex),null}},WE=(xx,Ex)=>{const Hx=xx.readBits(2),Kx=xx.readBits(1),rx=xx.readBits(5);let vx=0;for(let Tx=0;Tx<32;Tx++)vx=vx<<1|xx.readBits(1);const Bx=new Uint8Array(6);for(let Tx=0;Tx<6;Tx++)Bx[Tx]=xx.readBits(8);const ox=xx.readBits(8),fx=[],cx=[];for(let Tx=0;Tx<Ex;Tx++)fx.push(xx.readBits(1)),cx.push(xx.readBits(1));if(Ex>0)for(let Tx=Ex;Tx<8;Tx++)xx.skipBits(2);for(let Tx=0;Tx<Ex;Tx++)fx[Tx]&&xx.skipBits(88),cx[Tx]&&xx.skipBits(8);return{general_profile_space:Hx,general_tier_flag:Kx,general_profile_idc:rx,general_profile_compatibility_flags:vx,general_constraint_indicator_flags:Bx,general_level_idc:ox}},iE=xx=>{for(let Ex=0;Ex<4;Ex++)for(let Hx=0;Hx<(3===Ex?2:6);Hx++){if(xx.readBits(1)){const Hx=Math.min(64,1<<4+(Ex<<1));Ex>1&&Wx(xx);for(let Ex=0;Ex<Hx;Ex++)Wx(xx)}else Ox(xx)}},zE=(xx,Ex)=>{const Hx=[];for(let Kx=0;Kx<Ex;Kx++)Hx[Kx]=NE(xx,Kx,Ex,Hx)},NE=(xx,Ex,Hx,Kx)=>{let rx=0,vx=0,Bx=0;if(0!==Ex&&(vx=xx.readBits(1)),vx){if(Ex===Hx){Bx=Ex-(Ox(xx)+1)}else Bx=Ex-1;xx.readBits(1),Ox(xx);const vx=Kx[Bx]??0;for(let Ex=0;Ex<=vx;Ex++){xx.readBits(1)||xx.readBits(1)}rx=Kx[Bx]}else{const Ex=Ox(xx),Hx=Ox(xx);for(let Kx=0;Kx<Ex;Kx++)Ox(xx),xx.readBits(1);for(let Kx=0;Kx<Hx;Kx++)Ox(xx),xx.readBits(1);rx=Ex+Hx}return rx},CE=(xx,Ex)=>{let Hx=2,Kx=2,rx=2,vx=0,Bx=0,ox={num:1,den:1};if(xx.readBits(1)){const Ex=xx.readBits(8);if(255===Ex)ox={num:xx.readBits(16),den:xx.readBits(16)};else{const xx=JE[Ex];xx&&(ox=xx)}}return xx.readBits(1)&&xx.readBits(1),xx.readBits(1)&&(xx.readBits(3),vx=xx.readBits(1),xx.readBits(1)&&(Hx=xx.readBits(8),Kx=xx.readBits(8),rx=xx.readBits(8))),xx.readBits(1)&&(Ox(xx),Ox(xx)),xx.readBits(1),xx.readBits(1),xx.readBits(1),xx.readBits(1)&&(Ox(xx),Ox(xx),Ox(xx),Ox(xx)),xx.readBits(1)&&(xx.readBits(32),xx.readBits(32),xx.readBits(1)&&Ox(xx),xx.readBits(1)&&sE(xx,!0,Ex)),xx.readBits(1)&&(xx.readBits(1),xx.readBits(1),xx.readBits(1),Bx=Ox(xx),Ox(xx),Ox(xx),Ox(xx),Ox(xx)),{pixelAspectRatio:ox,colourPrimaries:Hx,transferCharacteristics:Kx,matrixCoefficients:rx,fullRangeFlag:vx,minSpatialSegmentationIdc:Bx}},sE=(xx,Ex,Hx)=>{let Kx=!1,rx=!1,vx=!1;Ex&&(Kx=1===xx.readBits(1),rx=1===xx.readBits(1),(Kx||rx)&&(vx=1===xx.readBits(1),vx&&(xx.readBits(8),xx.readBits(5),xx.readBits(1),xx.readBits(5)),xx.readBits(4),xx.readBits(4),vx&&xx.readBits(4),xx.readBits(5),xx.readBits(5),xx.readBits(5)));for(let Bx=0;Bx<=Hx;Bx++){let Ex=!0;1===xx.readBits(1)||(Ex=1===xx.readBits(1));let Hx=!1;Ex?Ox(xx):Hx=1===xx.readBits(1);let Bx=1;if(!Hx){Bx=Ox(xx)+1}Kx&&xH(xx,Bx,vx),rx&&xH(xx,Bx,vx)}},xH=(xx,Ex,Hx)=>{for(let Kx=0;Kx<Ex;Kx++)Ox(xx),Ox(xx),Hx&&(Ox(xx),Ox(xx)),xx.readBits(1)};var EH;!function(xx){xx[xx.audAllowed=0]="audAllowed",xx[xx.beforeFirstVcl=1]="beforeFirstVcl",xx[xx.afterFirstVcl=2]="afterFirstVcl",xx[xx.eoBitstreamAllowed=3]="eoBitstreamAllowed",xx[xx.noMoreDataAllowed=4]="noMoreDataAllowed"}(EH||(EH={}));const HH=xx=>{const Ex=zx(xx),Hx=Ex.getUint8(9),Kx=Ex.getUint16(10,!0),rx=Ex.getUint32(12,!0),vx=Ex.getInt16(16,!0),Bx=Ex.getUint8(18);let ox=null;return Bx&&(ox=xx.subarray(19,21+Hx)),{outputChannelCount:Hx,preSkip:Kx,inputSampleRate:rx,outputGain:vx,channelMappingFamily:Bx,channelMappingTable:ox}};var KH;!function(xx){xx[xx.STREAMINFO=0]="STREAMINFO",xx[xx.VORBIS_COMMENT=4]="VORBIS_COMMENT",xx[xx.PICTURE=6]="PICTURE"}(KH||(KH={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const rH=[1,2,3,6],vH=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],BH=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],oH=[16,16,20,20,0,24,24,0],fH=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],cH=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],TH=[32e3,44100,48e3,0],pH=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],hH=[512,1024,2048,4096],PH=xx=>{const Ex=ZH(xx),Hx=zx(xx);let Kx=Ex?4*Math.ceil(Ex.frameSize/4):0,rx=null;for(;Kx+4<=xx.length&&1683496997===Hx.getUint32(Kx);){const Ex=jH(xx.subarray(Kx));if(!Ex)break;rx??=Ex,Kx+=Ex.frameSize}if(Ex)return{frameSize:rx?Kx:Ex.frameSize,sampleRate:Ex.sampleRate,numberOfChannels:Ex.numberOfChannels,sampleCount:Ex.sampleCount,channelLayout:Ex.channelLayout,pcmResolution:Ex.pcmResolution,bitRate:Ex.bitRate,core:Ex,hasExtensions:null!==rx};if(!rx?.asset)return null;const{asset:vx}=rx;return{frameSize:Kx,sampleRate:vx.sampleRate,numberOfChannels:vx.numberOfChannels,sampleCount:vx.sampleCount,channelLayout:vx.channelLayout,pcmResolution:vx.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},ZH=xx=>{if(xx.length<18)return null;if(127!==xx[0]||254!==xx[1]||128!==xx[2]||1!==xx[3])return null;const Ex=new RE(xx);if(Ex.skipBits(32),Ex.skipBits(1),31!==Ex.readBits(5))return null;const Hx=Ex.readBits(1),Kx=Ex.readBits(7)+1;if(Kx%8!==0)return null;const rx=Ex.readBits(14)+1;if(rx<96)return null;const vx=Ex.readBits(6);if(vx>=fH.length)return null;const Bx=vH[Ex.readBits(4)];if(0===Bx)return null;const ox=BH[Ex.readBits(5)];if(0!==Ex.readBits(1))return null;Ex.skipBits(4),Ex.skipBits(5);const fx=Ex.readBits(2);if(3===fx)return null;Ex.skipBits(1),Hx&&Ex.skipBits(16),Ex.skipBits(7);const cx=oH[Ex.readBits(3)];if(0===cx)return null;const Tx=0!==fx;return{frameSize:rx,sampleRate:Bx,numberOfChannels:fH[vx]+(Tx?1:0),sampleCount:32*Kx,channelLayout:cH[vx]|(Tx?8:0),amode:vx,lfePresent:Tx,bitRate:ox,pcmResolution:cx}},jH=xx=>{if(xx.length<10)return null;if(100!==xx[0]||88!==xx[1]||32!==xx[2]||37!==xx[3])return null;const Ex=new RE(xx);Ex.skipBits(32),Ex.skipBits(8);const Hx=Ex.readBits(2),Kx=Ex.readBits(1),rx=8+4*Kx,vx=16+4*Kx;Ex.skipBits(rx);const Bx=Ex.readBits(vx)+1,ox={frameSize:Bx,asset:null};if(!Ex.readBits(1))return ox;const fx=TH[Ex.readBits(2)],cx=512*(Ex.readBits(3)+1);Ex.readBits(1)&&Ex.skipBits(36);const Tx=Ex.readBits(3)+1,px=Ex.readBits(3)+1,hx=[];for(let Sx=0;Sx<Tx;Sx++)hx.push(Ex.readBits(Hx+1));for(const Sx of hx)Ex.skipBits(8*cE(Sx));if(Ex.readBits(1)){Ex.skipBits(2);const xx=Ex.readBits(2)+1<<2,Hx=Ex.readBits(2)+1;Ex.skipBits(Hx*xx)}for(let Sx=0;Sx<px;Sx++)Ex.skipBits(vx);Ex.skipBits(9),Ex.skipBits(3),Ex.readBits(1)&&Ex.skipBits(4),Ex.readBits(1)&&Ex.skipBits(24),Ex.readBits(1)&&Ex.skipBits(8*(Ex.readBits(10)+1));const Px=Ex.readBits(5)+1,Zx=pH[Ex.readBits(4)],jx=Ex.readBits(8)+1;let Yx=0;if(Ex.readBits(1)&&(jx>2&&Ex.skipBits(1),jx>6&&Ex.skipBits(1),Ex.readBits(1))){const xx=Ex.readBits(2)+1<<2;Yx=Ex.readBits(xx)}return 0===fx||Ex.getBitsLeft()<0?ox:{frameSize:Bx,asset:{sampleRate:Zx,numberOfChannels:jx,sampleCount:Math.round(cx*Zx/fx),channelLayout:Yx,pcmResolution:Px}}},YH=xx=>{const Ex=new Uint8Array(20),Hx=zx(Ex);Hx.setUint32(0,xx.sampleRate),Hx.setUint32(4,xx.bitRate),Hx.setUint32(8,xx.bitRate),Ex[12]=xx.pcmResolution;const Kx=xx.core&&!xx.hasExtensions?1:0,rx=new RE(Ex);return rx.seekToByte(13),rx.writeBits(2,Math.max(hH.indexOf(xx.sampleCount),0)),rx.writeBits(5,Kx),rx.writeBits(1,xx.core?.lfePresent?1:0),rx.writeBits(6,xx.core?.amode??0),rx.writeBits(14,xx.core?xx.core.frameSize-1:0),rx.writeBits(1,0),rx.writeBits(3,0),rx.writeBits(16,xx.channelLayout),rx.writeBits(1,0),rx.writeBits(1,0),rx.writeBits(1,0),rx.writeBits(5,0),Ex},SH=["avc","hevc","vp9","av1","vp8","prores"],dH=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],GH=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],uH=[...GH,...dH],aH=["webvtt"],RH=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],tH=["ap4x","ap4h","apch","apcn","apcs","apco"],AH=["dtsc","dtsh","dtsl","dtse"],bH=xx=>{const Ex=xx.split("."),Hx=Number(Ex[1]),Kx=Ex[2],rx=(Hx<<5)+Number(Kx.slice(0,-1)),vx="H"===Kx.slice(-1)?1:0,Bx=Number(Ex[3]);return[129,rx,(vx<<7)+((8===Bx?0:1)<<6)+((12===Bx?1:0)<<5)+((Ex[4]?Number(Ex[4]):0)<<4)+((Ex[5]?Number(Ex[5][0]):1)<<3)+((Ex[5]?Number(Ex[5][1]):1)<<2)+(Ex[5]?Number(Ex[5][2]):0),0]},QH=/^pcm-([usf])(\\d+)(be)?$/,nH=xx=>{if(yx(dH.includes(xx)),"ulaw"===xx)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===xx)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const Ex=QH.exec(xx);let Hx;yx(Ex),Hx="u"===Ex[1]?"unsigned":"s"===Ex[1]?"signed":"float";return{dataType:Hx,sampleSize:Number(Ex[2])/8,littleEndian:"be"!==Ex[3],silentValue:"pcm-u8"===xx?128:0}},wH=xx=>xx.startsWith("avc1")||xx.startsWith("avc3")?"avc":xx.startsWith("hev1")||xx.startsWith("hvc1")?"hevc":"vp8"===xx?"vp8":xx.startsWith("vp09")?"vp9":xx.startsWith("av01")?"av1":tH.includes(xx)?"prores":"mp3"===xx||"mp4a.69"===xx||"mp4a.6B"===xx||"mp4a.6b"===xx||"mp4a.40.34"===xx?"mp3":xx.startsWith("mp4a.40.")||"mp4a.67"===xx?"aac":"opus"===xx||"Opus"===xx?"opus":"vorbis"===xx?"vorbis":"flac"===xx?"flac":"ac-3"===xx||"ac3"===xx?"ac3":"ec-3"===xx||"eac3"===xx?"eac3":AH.includes(xx)?"dts":"ulaw"===xx?"ulaw":"alaw"===xx?"alaw":QH.test(xx)?xx:"webvtt"===xx?"webvtt":null,DH=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...tH],FH=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,XH=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,qH=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,gH=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,VH=(xx,Ex)=>{if(!xx)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof xx)throw new TypeError("Video chunk metadata must be an object.");if(!xx.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof xx.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof xx.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!DH.some((Ex=>xx.decoderConfig.codec.startsWith(Ex))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(xx.decoderConfig.codedWidth)||xx.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(xx.decoderConfig.codedHeight)||xx.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==xx.decoderConfig.displayAspectWidth&&(!Number.isInteger(xx.decoderConfig.displayAspectWidth)||xx.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==xx.decoderConfig.displayAspectHeight&&(!Number.isInteger(xx.decoderConfig.displayAspectHeight)||xx.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==xx.decoderConfig.displayAspectWidth!==(void 0!==xx.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==xx.decoderConfig.description&&!KE(xx.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==xx.decoderConfig.colorSpace){const{colorSpace:Ex}=xx.decoderConfig;if("object"!==typeof Ex)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const Hx=Object.keys(sx);if(null!=Ex.primaries&&!Hx.includes(Ex.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Hx.join(", ")}.`);const Kx=Object.keys(xE);if(null!=Ex.transfer&&!Kx.includes(Ex.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Kx.join(", ")}.`);const rx=Object.keys(EE);if(null!=Ex.matrix&&!rx.includes(Ex.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${rx.join(", ")}.`);if(null!=Ex.fullRange&&"boolean"!==typeof Ex.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(xx.decoderConfig.codec.startsWith("avc1")||xx.decoderConfig.codec.startsWith("avc3")){if(!FH.test(xx.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(xx.decoderConfig.codec.startsWith("hev1")||xx.decoderConfig.codec.startsWith("hvc1")){if(!XH.test(xx.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(xx.decoderConfig.codec.startsWith("vp8")){if("vp8"!==xx.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(xx.decoderConfig.codec.startsWith("vp09")){if(!qH.test(xx.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(xx.decoderConfig.codec.startsWith("av01")){if(!gH.test(xx.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(tH.some((Ex=>xx.decoderConfig.codec.startsWith(Ex)))&&!tH.some((Ex=>xx.decoderConfig.codec===Ex)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${tH.join(", ")}.`);if(null!==Ex&&wH(xx.decoderConfig.codec)!==Ex)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${xx.decoderConfig.codec}\' does not fit to the track codec \'${Ex}\'.`)},IH=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],lH=(xx,Ex)=>{if(!xx)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof xx)throw new TypeError("Audio chunk metadata must be an object.");if(!xx.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof xx.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof xx.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!IH.some((Ex=>xx.decoderConfig.codec.startsWith(Ex))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(xx.decoderConfig.sampleRate)||xx.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(xx.decoderConfig.numberOfChannels)||xx.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==xx.decoderConfig.description&&!KE(xx.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(xx.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==xx.decoderConfig.codec&&"mp4a.6B"!==xx.decoderConfig.codec&&"mp4a.6b"!==xx.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(xx.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(xx.decoderConfig.codec.startsWith("mp3")||xx.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==xx.decoderConfig.codec&&"mp4a.69"!==xx.decoderConfig.codec&&"mp4a.6B"!==xx.decoderConfig.codec&&"mp4a.6b"!==xx.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(xx.decoderConfig.codec.startsWith("opus")){if("opus"!==xx.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(xx.decoderConfig.description&&xx.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(xx.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==xx.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!xx.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(xx.decoderConfig.codec.startsWith("flac")){if("flac"!==xx.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const Ex=42;if(!xx.decoderConfig.description||xx.decoderConfig.description.byteLength<Ex)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(xx.decoderConfig.codec.startsWith("ac-3")||xx.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==xx.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(xx.decoderConfig.codec.startsWith("ec-3")||xx.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==xx.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(xx.decoderConfig.codec.startsWith("dts")){if(!AH.includes(xx.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${AH.join(", ")}.`)}else if((xx.decoderConfig.codec.startsWith("pcm")||xx.decoderConfig.codec.startsWith("ulaw")||xx.decoderConfig.codec.startsWith("alaw"))&&!dH.includes(xx.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${dH.join(", ")}).`);if(null!==Ex&&wH(xx.decoderConfig.codec)!==Ex)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${xx.decoderConfig.codec}\' does not fit to the track codec \'${Ex}\'.`)},yH=xx=>{if(!xx)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof xx)throw new TypeError("Subtitle metadata must be an object.");if(!xx.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof xx.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof xx.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var UH;!function(xx){xx[xx.FrameCount=1]="FrameCount",xx[xx.FileSize=2]="FileSize",xx[xx.Toc=4]="Toc"}(UH||(UH={}));class kH{constructor(xx,Ex,Hx,Kx,rx){this.bytes=xx,this.view=Ex,this.offset=Hx,this.start=Kx,this.end=rx,this.bufferPos=Kx-Hx}static tempFromBytes(xx){return new kH(xx,zx(xx),0,0,xx.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(xx){this.bufferPos=xx-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(xx){this.bufferPos+=xx}slice(xx){let Ex=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-xx;if(xx<this.start||xx+Ex>this.end)throw new RangeError("Slicing outside of original slice.");return new kH(this.bytes,this.view,this.offset,xx,xx+Ex)}}const MH=(xx,Ex)=>{if(xx.filePos<xx.start||xx.filePos+Ex>xx.end)throw new RangeError(`Tried reading [${xx.filePos}, ${xx.filePos+Ex}), but slice is [${xx.start}, ${xx.end}). This is likely an internal error, please report it alongside the file that caused it.`)},JH=(xx,Ex)=>{MH(xx,Ex);const Hx=xx.bytes.subarray(xx.bufferPos,xx.bufferPos+Ex);return xx.bufferPos+=Ex,Hx};var eH,mH;!function(xx){xx[xx.Unsynchronisation=128]="Unsynchronisation",xx[xx.ExtendedHeader=64]="ExtendedHeader",xx[xx.ExperimentalIndicator=32]="ExperimentalIndicator",xx[xx.Footer=16]="Footer"}(eH||(eH={})),function(xx){xx[xx.ISO_8859_1=0]="ISO_8859_1",xx[xx.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",xx[xx.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",xx[xx.UTF_8=3]="UTF_8"}(mH||(mH={}));class LH{constructor(xx){this.mutex=new rE,this.trackTimestampInfo=new WeakMap,this.output=xx}onTrackClose(xx){}validateTimestamp(xx,Ex,Hx){let Kx=this.trackTimestampInfo.get(xx);if(Kx){if(Hx&&(Kx.maxTimestampBeforeLastKeyPacket=Kx.maxTimestamp),null!==Kx.maxTimestampBeforeLastKeyPacket&&Ex<Kx.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Ex}s, but largest timestamp is ${Kx.maxTimestampBeforeLastKeyPacket}s.`);Kx.maxTimestamp=Math.max(Kx.maxTimestamp,Ex)}else{if(!Hx)throw new Error("First packet must be a key packet.");Kx={maxTimestamp:Ex,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(xx,Kx)}}}const OH=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const WH=xx=>{const Ex=Math.floor(xx/36e5),Hx=Math.floor(xx%36e5/6e4),Kx=Math.floor(xx%6e4/1e3),rx=xx%1e3;return Ex.toString().padStart(2,"0")+":"+Hx.toString().padStart(2,"0")+":"+Kx.toString().padStart(2,"0")+"."+rx.toString().padStart(3,"0")};class iH{constructor(xx){this.writer=xx,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(xx){this.helperView.setUint32(0,xx,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(xx){this.helperView.setUint32(0,Math.floor(xx/2**32),!1),this.helperView.setUint32(4,xx,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(xx){for(let Ex=0;Ex<xx.length;Ex++)this.helperView.setUint8(Ex%8,xx.charCodeAt(Ex)),Ex%8===7&&this.writer.write(this.helper);xx.length%8!==0&&this.writer.write(this.helper.subarray(0,xx.length%8))}writeBox(xx){if(this.offsets.set(xx,this.writer.getPos()),xx.contents&&!xx.children)this.writeBoxHeader(xx,xx.size??xx.contents.byteLength+8),this.writer.write(xx.contents);else{const Ex=this.writer.getPos();if(this.writeBoxHeader(xx,0),xx.contents&&this.writer.write(xx.contents),xx.children)for(const rx of xx.children)rx&&this.writeBox(rx);const Hx=this.writer.getPos(),Kx=xx.size??Hx-Ex;this.writer.seek(Ex),this.writeBoxHeader(xx,Kx),this.writer.seek(Hx)}}writeBoxHeader(xx,Ex){this.writeU32(xx.largeSize?1:Ex),this.writeAscii(xx.type),xx.largeSize&&this.writeU64(Ex)}measureBoxHeader(xx){return 8+(xx.largeSize?8:0)}patchBox(xx){const Ex=this.offsets.get(xx);yx(void 0!==Ex);const Hx=this.writer.getPos();this.writer.seek(Ex),this.writeBox(xx),this.writer.seek(Hx)}measureBox(xx){if(xx.contents&&!xx.children){return this.measureBoxHeader(xx)+xx.contents.byteLength}{let Ex=this.measureBoxHeader(xx);if(xx.contents&&(Ex+=xx.contents.byteLength),xx.children)for(const Hx of xx.children)Hx&&(Ex+=this.measureBox(Hx));return Ex}}}const zH=new Uint8Array(8),NH=new DataView(zH.buffer),CH=xx=>[(xx%256+256)%256],sH=xx=>(NH.setUint16(0,xx,!1),[zH[0],zH[1]]),xK=xx=>(NH.setInt16(0,xx,!1),[zH[0],zH[1]]),EK=xx=>(NH.setUint32(0,xx,!1),[zH[1],zH[2],zH[3]]),HK=xx=>(NH.setUint32(0,xx,!1),[zH[0],zH[1],zH[2],zH[3]]),KK=xx=>(NH.setInt32(0,xx,!1),[zH[0],zH[1],zH[2],zH[3]]),rK=xx=>(NH.setUint32(0,Math.floor(xx/2**32),!1),NH.setUint32(4,xx,!1),[zH[0],zH[1],zH[2],zH[3],zH[4],zH[5],zH[6],zH[7]]),vK=xx=>(NH.setInt32(0,Math.floor(xx/2**32),!1),NH.setUint32(4,xx,!1),[zH[0],zH[1],zH[2],zH[3],zH[4],zH[5],zH[6],zH[7]]),BK=xx=>(NH.setInt16(0,256*xx,!1),[zH[0],zH[1]]),oK=xx=>(NH.setInt32(0,65536*xx,!1),[zH[0],zH[1],zH[2],zH[3]]),fK=xx=>(NH.setInt32(0,2**30*xx,!1),[zH[0],zH[1],zH[2],zH[3]]),cK=(xx,Ex)=>{const Hx=[];let Kx=xx;do{let xx=127&Kx;Kx>>=7,Hx.length>0&&(xx|=128),Hx.push(xx),void 0!==Ex&&Ex--}while(Kx>0||Ex);return Hx.reverse()},TK=function(xx){let Ex=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const Hx=Array(xx.length).fill(null).map(((Ex,Hx)=>xx.charCodeAt(Hx)));return Ex&&Hx.push(0),Hx},pK=xx=>[oK(xx[0]),oK(xx[1]),fK(xx[2]),oK(xx[3]),oK(xx[4]),fK(xx[5]),oK(xx[6]),oK(xx[7]),fK(xx[8])],hK=(xx,Ex,Hx)=>({type:xx,contents:Ex&&new Uint8Array(Ex.flat(10)),children:Hx}),PK=(xx,Ex,Hx,Kx,rx)=>hK(xx,[CH(Ex),EK(Hx),Kx??[]],rx),ZK=()=>hK("styp",[TK("iso5"),HK(0),TK("iso5"),TK("iso6"),TK("mp41"),TK("cmfc"),TK("dash")]),jK=(xx,Ex)=>{const Hx=Math.max(0,xx.minWrittenTimestamp);let Kx=Math.max(0,xx.maxWrittenEndTimestamp-Hx);return Number.isFinite(Kx)||(Kx=0),PK("sidx",1,0,[HK(1),HK(Lr),rK(Wr(Hx,Lr)),rK(0),sH(0),sH(1),HK(2147483647&Ex),HK(Wr(Kx,Lr)),HK(0)])},YK=xx=>({type:"mdat",largeSize:xx}),SK=xx=>hK("moov",void 0,[dK(xx.creationTime,xx.trackDatas),...xx.trackDatas.map((Ex=>GK(Ex,xx.creationTime))),xx.isFragmented?Br(xx.trackDatas):null,ur(xx)]),dK=(xx,Ex)=>{const Hx=Math.max(0,...Ex.map((xx=>Math.max(0,Wr(ir(xx),Lr)+Wr(xx.startTimestampOffset??0,Lr))))),Kx=Math.max(0,...Ex.map((xx=>xx.track.id)))+1,rx=!Lx(xx)||!Lx(Hx),vx=rx?rK:HK;return PK("mvhd",+rx,0,[vx(xx),vx(xx),HK(Lr),vx(Hx),oK(1),BK(1),Array(10).fill(0),pK(kx),Array(24).fill(0),HK(Kx)])},GK=(xx,Ex)=>{const Hx=Or(xx),Kx=null!==xx.startTimestampOffset&&0!==xx.startTimestampOffset;return hK("trak",void 0,[uK(xx,Ex),Kx?aK(xx):null,RK(xx,Ex),void 0!==Hx.name?hK("udta",void 0,[hK("name",[...Cx.encode(Hx.name)])]):null])},uK=(xx,Ex)=>{const Hx=Math.max(0,Wr(ir(xx),Lr)+Wr(xx.startTimestampOffset??0,Lr)),Kx=!Lx(Ex)||!Lx(Hx),rx=Kx?rK:HK;let vx;if("video"===xx.type&&xx.track.metadata.transformationMatrix)vx=xx.track.metadata.transformationMatrix;else if("video"===xx.type){const{rotation:Ex,flip:Hx}=xx.track.metadata;vx=((xx,Ex,Hx)=>{const[Kx,rx,,vx,Bx]=xx,ox=Math.abs(Kx)*Ex+Math.abs(vx)*Hx,fx=Math.abs(rx)*Ex+Math.abs(Bx)*Hx;return ex(ex(Jx(-Ex/2,-Hx/2),xx),Jx(ox/2,fx/2))})(ex(Mx(Ex??0),[Hx?-1:1,0,0,0,1,0,0,0,1]),xx.info.width,xx.info.height)}else vx=kx;let Bx=2;!1!==xx.track.metadata.disposition?.default&&(Bx|=1);const ox="video"===xx.type?0:"audio"===xx.type?1:"subtitle"===xx.type?2:BE(xx);return PK("tkhd",+Kx,Bx,[rx(Ex),rx(Ex),HK(xx.track.id),HK(0),rx(Hx),Array(8).fill(0),sH(0),sH(ox),BK("audio"===xx.type?1:0),sH(0),pK(vx),oK("video"===xx.type?xx.info.width:0),oK("video"===xx.type?xx.info.height:0)])},aK=xx=>{const Ex=xx.startTimestampOffset;if(yx(null!==Ex),Ex>0){const Hx=Wr(Ex,Lr),Kx=Wr(ir(xx),Lr),rx=!Lx(Hx)||!Lx(Kx),vx=rx?rK:HK,Bx=rx?vK:KK;return hK("edts",void 0,[PK("elst",rx?1:0,0,[HK(2),vx(Hx),Bx(-1),oK(1),vx(Kx),Bx(0),oK(1)])])}{const Kx=Wr(-Ex,xx.timescale),rx=Math.max(0,Wr(ir(xx),Lr)+Wr(Ex,Lr)),vx=!((Hx=Kx)>=-(2**31)&&Hx<2**31)||!Lx(rx),Bx=vx?rK:HK,ox=vx?vK:KK;return hK("edts",void 0,[PK("elst",vx?1:0,0,[HK(1),Bx(rx),ox(Kx),oK(1)])])}var Hx},RK=(xx,Ex)=>hK("mdia",void 0,[tK(xx,Ex),QK(!0,AK[xx.type],bK[xx.type]),nK(xx)]),tK=(xx,Ex)=>{const Hx=Wr(ir(xx),xx.timescale),Kx=!Lx(Ex)||!Lx(Hx),rx=Kx?rK:HK;return PK("mdhd",+Kx,0,[rx(Ex),rx(Ex),HK(xx.timescale),rx(Hx),sH(Vr(xx.track.metadata.languageCode??fE)),sH(0)])},AK={video:"vide",audio:"soun",subtitle:"text"},bK={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},QK=function(xx,Ex,Hx){let Kx=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return PK("hdlr",0,0,[xx?TK("mhlr"):HK(0),TK(Ex),TK(Kx),HK(0),HK(0),TK(Hx,!0)])},nK=xx=>hK("minf",void 0,[wK[xx.type](),DK(),qK(xx)]),wK={video:()=>PK("vmhd",0,1,[sH(0),sH(0),sH(0),sH(0)]),audio:()=>PK("smhd",0,0,[sH(0),sH(0)]),subtitle:()=>PK("nmhd",0,0)},DK=()=>hK("dinf",void 0,[FK()]),FK=()=>PK("dref",0,0,[HK(1)],[XK()]),XK=()=>PK("url ",0,1),qK=xx=>{const Ex=xx.compositionTimeOffsetTable.length>1||xx.compositionTimeOffsetTable.some((xx=>0!==xx.sampleCompositionTimeOffset));return hK("stbl",void 0,[gK(xx),sK(xx),Ex?rr(xx):null,Ex?vr(xx):null,Er(xx),Hr(xx),Kr(xx),xr(xx)])},gK=xx=>{let Ex;if("video"===xx.type)Ex=VK(wr(xx.track.source._codec,xx.info.decoderConfig.codec),xx);else if("audio"===xx.type){const Hx=Fr(xx.track.source._codec,xx.info.decoderConfig.codec,xx.muxer.isQuickTime);yx(Hx),Ex=kK(Hx,xx)}else"subtitle"===xx.type&&(Ex=CK(qr[xx.track.source._codec],xx));return yx(Ex),PK("stsd",0,0,[HK(1)],[Ex])},VK=(xx,Ex)=>hK(xx,[Array(6).fill(0),sH(1),sH(0),sH(0),Array(12).fill(0),sH(Ex.info.width),sH(Ex.info.height),HK(4718592),HK(4718592),HK(0),sH(1),CH(18),TK(gE),Array(13).fill(0),sH(Ex.info.hasAlphaChannel?32:24),xK(65535)],[Dr[Ex.track.source._codec]?.(Ex)??null,lK(Ex),HE(Ex.info.decoderConfig.colorSpace)?null:yK(Ex),IK(Ex)]),IK=xx=>0===xx.avgBitrate&&0===xx.maxBitrate?null:hK("btrt",[HK(0),HK(xx.maxBitrate),HK(xx.avgBitrate)]),lK=xx=>xx.info.pixelAspectRatio.num===xx.info.pixelAspectRatio.den?null:hK("pasp",[HK(xx.info.pixelAspectRatio.num),HK(xx.info.pixelAspectRatio.den)]),yK=xx=>{const Ex=xx.info.decoderConfig.colorSpace;return hK("colr",[TK(xx.muxer.isQuickTime?"nclc":"nclx"),sH(null!=Ex?.primaries?sx[Ex.primaries]:2),sH(null!=Ex?.transfer?xE[Ex.transfer]:2),sH(null!=Ex?.matrix?EE[Ex.matrix]:2),xx.muxer.isQuickTime?[]:CH((Ex?.fullRange?1:0)<<7)])},UK=xx=>{if(!xx.info.decoderConfig)return null;const Ex=xx.info.decoderConfig,Hx=Ex.codec.split("."),Kx=Number(Hx[1]),rx=Number(Hx[2]),vx=(Number(Hx[3])<<4)+((Hx[4]?Number(Hx[4]):1)<<1)+(Hx[8]?Number(Hx[8]):Number(Ex.colorSpace?.fullRange??0)),Bx=Hx[5]?Number(Hx[5]):Ex.colorSpace?.primaries?sx[Ex.colorSpace.primaries]:1,ox=Hx[6]?Number(Hx[6]):Ex.colorSpace?.transfer?xE[Ex.colorSpace.transfer]:1,fx=Hx[7]?Number(Hx[7]):Ex.colorSpace?.matrix?EE[Ex.colorSpace.matrix]:1;return PK("vpcC",1,0,[CH(Kx),CH(rx),CH(vx),CH(Bx),CH(ox),CH(fx),sH(0)])},kK=(xx,Ex)=>{let Hx,Kx=0,rx=16;const vx=dH.includes(Ex.track.source._codec);if(vx){const xx=Ex.track.source._codec,{sampleSize:Hx}=nH(xx);rx=8*Hx,rx>16&&(Kx=1)}if(Ex.muxer.isQuickTime&&(Kx=1),0===Kx)Hx=[Array(6).fill(0),sH(1),sH(Kx),sH(0),HK(0),sH(Ex.info.numberOfChannels),sH(rx),sH(0),sH(0),sH(Ex.info.sampleRate<65536?Ex.info.sampleRate:0),sH(0)];else{const xx=vx?0:-2;Hx=[Array(6).fill(0),sH(1),sH(Kx),sH(0),HK(0),sH(Ex.info.numberOfChannels),sH(Math.min(rx,16)),xK(xx),sH(0),sH(Ex.info.sampleRate<65536?Ex.info.sampleRate:0),sH(0),vx?[HK(1),HK(rx/8),HK(Ex.info.numberOfChannels*rx/8)]:[HK(0),HK(0),HK(0)],HK(2)]}return hK(xx,Hx,[Xr(Ex.track.source._codec,Ex.muxer.isQuickTime)?.(Ex)??null,IK(Ex)])},MK=xx=>{let Ex;switch(xx.track.source._codec){case"aac":Ex=64;break;case"mp3":Ex=107;break;case"vorbis":Ex=221;break;default:throw new Error(`Unhandled audio codec: ${xx.track.source._codec}`)}let Hx=[...CH(Ex),...CH(21),...EK(0),...HK(xx.maxBitrate),...HK(xx.avgBitrate)];if(xx.info.decoderConfig.description){const Ex=ix(xx.info.decoderConfig.description);Hx=[...Hx,...CH(5),...cK(Ex.byteLength),...Ex]}return Hx=[...sH(1),...CH(0),...CH(4),...cK(Hx.length),...Hx,...CH(6),...CH(1),...CH(2)],Hx=[...CH(3),...cK(Hx.length),...Hx],PK("esds",0,0,Hx)},JK=xx=>hK("wave",void 0,[eK(xx),mK(xx),hK("\\0\\0\\0\\0")]),eK=xx=>hK("frma",[TK(Fr(xx.track.source._codec,xx.info.decoderConfig.codec,xx.muxer.isQuickTime))]),mK=xx=>{const{littleEndian:Ex}=nH(xx.track.source._codec);return hK("enda",[sH(+Ex)])},LK=xx=>{let Ex=xx.info.numberOfChannels,Hx=3840,Kx=xx.info.sampleRate,rx=0,vx=0,Bx=new Uint8Array(0);const ox=xx.info.decoderConfig?.description;if(ox){yx(ox.byteLength>=18);const xx=ix(ox),fx=HH(xx);Ex=fx.outputChannelCount,Hx=fx.preSkip,Kx=fx.inputSampleRate,rx=fx.outputGain,vx=fx.channelMappingFamily,fx.channelMappingTable&&(Bx=fx.channelMappingTable)}return hK("dOps",[CH(0),CH(Ex),sH(Hx),HK(Kx),xK(rx),CH(vx),...Bx])},OK=xx=>{const Ex=xx.info.decoderConfig?.description;yx(Ex);const Hx=ix(Ex);return PK("dfLa",0,0,[...Hx.subarray(4)])},WK=xx=>{const{littleEndian:Ex,sampleSize:Hx}=nH(xx.track.source._codec);return PK("pcmC",0,0,[CH(+Ex),CH(8*Hx)])},iK=xx=>{yx(xx.info.primingPacket);const Ex=(xx=>{if(xx.length<7)return null;if(11!==xx[0]||119!==xx[1])return null;const Ex=new RE(xx);Ex.skipBits(16),Ex.skipBits(16);const Hx=Ex.readBits(2);if(3===Hx)return null;const Kx=Ex.readBits(6),rx=Ex.readBits(5);if(rx>8)return null;const vx=Ex.readBits(3),Bx=Ex.readBits(3);return 0!==(1&Bx)&&1!==Bx&&Ex.skipBits(2),0!==(4&Bx)&&Ex.skipBits(2),2===Bx&&Ex.skipBits(2),{fscod:Hx,bsid:rx,bsmod:vx,acmod:Bx,lfeon:Ex.readBits(1),bitRateCode:Math.floor(Kx/2)}})(xx.info.primingPacket.data);if(!Ex)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const Hx=new Uint8Array(3),Kx=new RE(Hx);return Kx.writeBits(2,Ex.fscod),Kx.writeBits(5,Ex.bsid),Kx.writeBits(3,Ex.bsmod),Kx.writeBits(3,Ex.acmod),Kx.writeBits(1,Ex.lfeon),Kx.writeBits(5,Ex.bitRateCode),Kx.writeBits(5,0),hK("dac3",[...Hx])},zK=xx=>{yx(xx.info.primingPacket);const Ex=(xx=>{if(xx.length<6)return null;if(11!==xx[0]||119!==xx[1])return null;const Ex=new RE(xx);Ex.skipBits(16);const Hx=Ex.readBits(2);if(Ex.skipBits(3),0!==Hx&&2!==Hx)return null;const Kx=Ex.readBits(11),rx=Ex.readBits(2);let vx,Bx=0;3===rx?(Bx=Ex.readBits(2),vx=3):vx=Ex.readBits(2);const ox=Ex.readBits(3),fx=Ex.readBits(1),cx=Ex.readBits(5);if(cx<11||cx>16)return null;const Tx=rH[vx];let px;return px=rx<3?XE[rx]/1e3:qE[Bx]/1e3,{dataRate:Math.round((Kx+1)*px/(16*Tx)),substreams:[{fscod:rx,fscod2:Bx,bsid:cx,bsmod:0,acmod:ox,lfeon:fx,numDepSub:0,chanLoc:0}]}})(xx.info.primingPacket.data);if(!Ex)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let Hx=16;for(const Bx of Ex.substreams)Hx+=23,Bx.numDepSub>0?Hx+=9:Hx+=1;const Kx=Math.ceil(Hx/8),rx=new Uint8Array(Kx),vx=new RE(rx);vx.writeBits(13,Ex.dataRate),vx.writeBits(3,Ex.substreams.length-1);for(const Bx of Ex.substreams)vx.writeBits(2,Bx.fscod),vx.writeBits(5,Bx.bsid),vx.writeBits(1,0),vx.writeBits(1,0),vx.writeBits(3,Bx.bsmod),vx.writeBits(3,Bx.acmod),vx.writeBits(1,Bx.lfeon),vx.writeBits(3,0),vx.writeBits(4,Bx.numDepSub),Bx.numDepSub>0?vx.writeBits(9,Bx.chanLoc):vx.writeBits(1,0);return hK("dec3",[...rx])},NK=xx=>{yx(xx.info.primingPacket);const Ex=PH(xx.info.primingPacket.data);if(!Ex)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return hK("ddts",[...YH(Ex)])},CK=(xx,Ex)=>hK(xx,[Array(6).fill(0),sH(1)],[gr[Ex.track.source._codec](Ex),IK(Ex)]),sK=xx=>PK("stts",0,0,[HK(xx.timeToSampleTable.length),xx.timeToSampleTable.map((xx=>[HK(xx.sampleCount),HK(xx.sampleDelta)]))]),xr=xx=>{if(xx.samples.every((xx=>"key"===xx.type)))return null;const Ex=[...xx.samples.entries()].filter((xx=>{let[,Ex]=xx;return"key"===Ex.type}));return PK("stss",0,0,[HK(Ex.length),Ex.map((xx=>{let[Ex]=xx;return HK(Ex+1)}))])},Er=xx=>PK("stsc",0,0,[HK(xx.compactlyCodedChunkTable.length),xx.compactlyCodedChunkTable.map((xx=>[HK(xx.firstChunk),HK(xx.samplesPerChunk),HK(1)]))]),Hr=xx=>{if("audio"===xx.type&&xx.info.requiresPcmTransformation){const{sampleSize:Ex}=nH(xx.track.source._codec);return PK("stsz",0,0,[HK(Ex*xx.info.numberOfChannels),HK(xx.samples.reduce(((Ex,Hx)=>Ex+Wr(Hx.duration,xx.timescale)),0))])}return PK("stsz",0,0,[HK(0),HK(xx.samples.length),xx.samples.map((xx=>HK(xx.size)))])},Kr=xx=>xx.finalizedChunks.length>0&&mx(xx.finalizedChunks).offset>=2**32?PK("co64",0,0,[HK(xx.finalizedChunks.length),xx.finalizedChunks.map((xx=>rK(xx.offset)))]):PK("stco",0,0,[HK(xx.finalizedChunks.length),xx.finalizedChunks.map((xx=>HK(xx.offset)))]),rr=xx=>PK("ctts",1,0,[HK(xx.compositionTimeOffsetTable.length),xx.compositionTimeOffsetTable.map((xx=>[HK(xx.sampleCount),KK(xx.sampleCompositionTimeOffset)]))]),vr=xx=>{let Ex=1/0,Hx=-1/0,Kx=1/0,rx=-1/0;yx(xx.compositionTimeOffsetTable.length>0),yx(xx.samples.length>0);for(let Bx=0;Bx<xx.compositionTimeOffsetTable.length;Bx++){const Kx=xx.compositionTimeOffsetTable[Bx];Ex=Math.min(Ex,Kx.sampleCompositionTimeOffset),Hx=Math.max(Hx,Kx.sampleCompositionTimeOffset)}for(let Bx=0;Bx<xx.samples.length;Bx++){const Ex=xx.samples[Bx];Kx=Math.min(Kx,Wr(Ex.timestamp,xx.timescale)),rx=Math.max(rx,Wr(Ex.timestamp+Ex.duration,xx.timescale))}const vx=Math.max(-Ex,0);return rx>=2**31?null:PK("cslg",0,0,[KK(vx),KK(Ex),KK(Hx),KK(Kx),KK(rx)])},Br=xx=>hK("mvex",void 0,xx.map(or)),or=xx=>PK("trex",0,0,[HK(xx.track.id),HK(1),HK(0),HK(0),HK(0)]),fr=(xx,Ex)=>hK("moof",void 0,[cr(xx),...Ex.map(pr)]),cr=xx=>PK("mfhd",0,0,[HK(xx)]),Tr=xx=>{let Ex=0,Hx=0;const Kx="delta"===xx.type;return Hx|=+Kx,Ex|=Kx?1:2,Ex<<24|Hx<<16},pr=xx=>hK("traf",void 0,[hr(xx),Pr(xx),Zr(xx)]),hr=xx=>{yx(xx.currentChunk);let Ex=0;Ex|=8,Ex|=16,Ex|=32,Ex|=131072;const Hx=xx.currentChunk.samples[1]??xx.currentChunk.samples[0],Kx={duration:Hx.timescaleUnitsToNextSample,size:Hx.size,flags:Tr(Hx)};return PK("tfhd",0,131128,[HK(xx.track.id),HK(Kx.duration),HK(Kx.size),HK(Kx.flags)])},Pr=xx=>(yx(xx.currentChunk),PK("tfdt",1,0,[rK(Wr(xx.currentChunk.startTimestamp,xx.timescale))])),Zr=xx=>{yx(xx.currentChunk);const Ex=xx.currentChunk.samples.map((xx=>xx.timescaleUnitsToNextSample)),Hx=xx.currentChunk.samples.map((xx=>xx.size)),Kx=xx.currentChunk.samples.map(Tr),rx=xx.currentChunk.samples.map((Ex=>Wr(Ex.timestamp-Ex.decodeTimestamp,xx.timescale))),vx=new Set(Ex),Bx=new Set(Hx),ox=new Set(Kx),fx=new Set(rx),cx=2===ox.size&&Kx[0]!==Kx[1],Tx=vx.size>1,px=Bx.size>1,hx=!cx&&ox.size>1,Px=fx.size>1||[...fx].some((xx=>0!==xx));let Zx=0;return Zx|=1,Zx|=4*+cx,Zx|=256*+Tx,Zx|=512*+px,Zx|=1024*+hx,Zx|=2048*+Px,PK("trun",1,Zx,[HK(xx.currentChunk.samples.length),HK(xx.currentChunk.offset-xx.currentChunk.moofOffset||0),cx?HK(Kx[0]):[],xx.currentChunk.samples.map(((xx,vx)=>[Tx?HK(Ex[vx]):[],px?HK(Hx[vx]):[],hx?HK(Kx[vx]):[],Px?KK(rx[vx]):[]]))])},jr=xx=>PK("tfra",1,0,[HK(xx.track.id),HK(63),HK(xx.finalizedChunks.length),xx.finalizedChunks.map((Ex=>[rK(Wr(Ex.samples[0].timestamp,xx.timescale)),rK(Ex.moofOffset),HK(Ex.trafIndex+1),HK(1),HK(1)]))]),Yr=()=>PK("mfro",0,0,[HK(0)]),Sr=()=>hK("vtte"),dr=(xx,Ex,Hx,Kx,rx)=>hK("vttc",void 0,[null!==rx?hK("vsid",[KK(rx)]):null,null!==Hx?hK("iden",[...Cx.encode(Hx)]):null,null!==Ex?hK("ctim",[...Cx.encode(WH(Ex))]):null,null!==Kx?hK("sttg",[...Cx.encode(Kx)]):null,hK("payl",[...Cx.encode(xx)])]),Gr=xx=>hK("vtta",[...Cx.encode(xx)]),ur=xx=>{const Ex=[],Hx=xx.format._options.metadataFormat??"auto",Kx=xx.output._metadataTags;if("mdir"===Hx||"auto"===Hx&&!xx.isQuickTime){const xx=br(Kx);xx&&Ex.push(xx)}else if("mdta"===Hx){const xx=Qr(Kx);xx&&Ex.push(xx)}else("udta"===Hx||"auto"===Hx&&xx.isQuickTime)&&ar(Ex,xx.output._metadataTags);return 0===Ex.length?null:hK("udta",void 0,Ex)},ar=(xx,Ex)=>{for(const{key:Hx,value:Kx}of ZE(Ex))switch(Hx){case"title":xx.push(Rr("\\xa9nam",Kx));break;case"description":xx.push(Rr("\\xa9des",Kx));break;case"artist":xx.push(Rr("\\xa9ART",Kx));break;case"album":xx.push(Rr("\\xa9alb",Kx));break;case"albumArtist":xx.push(Rr("albr",Kx));break;case"genre":xx.push(Rr("\\xa9gen",Kx));break;case"date":xx.push(Rr("\\xa9day",Kx.toISOString().slice(0,10)));break;case"comment":xx.push(Rr("\\xa9cmt",Kx));break;case"lyrics":xx.push(Rr("\\xa9lyr",Kx));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:BE(Hx)}if(Ex.raw)for(const Hx in Ex.raw){const Kx=Ex.raw[Hx];null==Kx||4!==Hx.length||xx.some((xx=>xx.type===Hx))||("string"===typeof Kx?xx.push(Rr(Hx,Kx)):Kx instanceof Uint8Array&&xx.push(hK(Hx,Array.from(Kx))))}},Rr=(xx,Ex)=>{const Hx=Cx.encode(Ex);return hK(xx,[sH(Hx.length),sH(Vr("und")),Array.from(Hx)])},tr={"image/jpeg":13,"image/png":14,"image/bmp":27},Ar=(xx,Ex)=>{const Hx=[];for(const{key:Kx,value:rx}of ZE(xx))switch(Kx){case"title":Hx.push({key:Ex?"title":"\\xa9nam",value:nr(rx)});break;case"description":Hx.push({key:Ex?"description":"\\xa9des",value:nr(rx)});break;case"artist":Hx.push({key:Ex?"artist":"\\xa9ART",value:nr(rx)});break;case"album":Hx.push({key:Ex?"album":"\\xa9alb",value:nr(rx)});break;case"albumArtist":Hx.push({key:Ex?"album_artist":"aART",value:nr(rx)});break;case"comment":Hx.push({key:Ex?"comment":"\\xa9cmt",value:nr(rx)});break;case"genre":Hx.push({key:Ex?"genre":"\\xa9gen",value:nr(rx)});break;case"beatsPerMinute":Ex||Hx.push({key:"tmpo",value:hK("data",[HK(21),HK(0),sH(rx)])});break;case"lyrics":Hx.push({key:Ex?"lyrics":"\\xa9lyr",value:nr(rx)});break;case"date":Hx.push({key:Ex?"date":"\\xa9day",value:nr(rx.toISOString().slice(0,10))});break;case"images":for(const xx of rx)"coverFront"===xx.kind&&Hx.push({key:"covr",value:hK("data",[HK(tr[xx.mimeType]??0),HK(0),Array.from(xx.data)])});break;case"trackNumber":if(Ex){const Ex=void 0!==xx.tracksTotal?`${rx}/${xx.tracksTotal}`:rx.toString();Hx.push({key:"track",value:nr(Ex)})}else Hx.push({key:"trkn",value:hK("data",[HK(0),HK(0),sH(0),sH(rx),sH(xx.tracksTotal??0),sH(0)])});break;case"discNumber":Ex||Hx.push({key:"disc",value:hK("data",[HK(0),HK(0),sH(0),sH(rx),sH(xx.discsTotal??0),sH(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:BE(Kx)}if(xx.raw)for(const Kx in xx.raw){const rx=xx.raw[Kx];null==rx||!Ex&&4!==Kx.length||Hx.some((xx=>xx.key===Kx))||("string"===typeof rx?Hx.push({key:Kx,value:nr(rx)}):rx instanceof Uint8Array?Hx.push({key:Kx,value:hK("data",[HK(0),HK(0),Array.from(rx)])}):rx instanceof uE&&Hx.push({key:Kx,value:hK("data",[HK(tr[rx.mimeType]??0),HK(0),Array.from(rx.data)])}))}return Hx},br=xx=>{const Ex=Ar(xx,!1);return 0===Ex.length?null:PK("meta",0,0,void 0,[QK(!1,"mdir","","appl"),hK("ilst",void 0,Ex.map((xx=>hK(xx.key,void 0,[xx.value]))))])},Qr=xx=>{const Ex=Ar(xx,!0);return 0===Ex.length?null:hK("meta",void 0,[QK(!1,"mdta",""),PK("keys",0,0,[HK(Ex.length)],Ex.map((xx=>hK("mdta",[...Cx.encode(xx.key)])))),hK("ilst",void 0,Ex.map(((xx,Ex)=>{const Hx=String.fromCharCode(...HK(Ex+1));return hK(Hx,void 0,[xx.value])})))])},nr=xx=>hK("data",[HK(1),HK(0),...Cx.encode(xx)]),wr=(xx,Ex)=>{switch(xx){case"avc":return Ex.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return Ex}},Dr={avc:xx=>xx.info.decoderConfig&&hK("avcC",[...ix(xx.info.decoderConfig.description)]),hevc:xx=>xx.info.decoderConfig&&hK("hvcC",[...ix(xx.info.decoderConfig.description)]),vp8:UK,vp9:UK,av1:xx=>hK("av1C",bH(xx.info.decoderConfig.codec)),prores:null},Fr=(xx,Ex,Hx)=>{switch(xx){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return Ex}if(Hx)switch(xx){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(xx){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},Xr=(xx,Ex)=>{switch(xx){case"aac":case"mp3":case"vorbis":return MK;case"opus":return LK;case"flac":return OK;case"ac3":return iK;case"eac3":return zK;case"dts":return NK}if(Ex)switch(xx){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return JK}else switch(xx){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return WK}return null},qr={webvtt:"wvtt"},gr={webvtt:xx=>hK("vttC",[...Cx.encode(xx.info.config.description)])},Vr=xx=>{yx(3===xx.length);let Ex=0;for(let Hx=0;Hx<3;Hx++)Ex<<=5,Ex+=xx.charCodeAt(Hx)-96;return Ex};class Ir{constructor(xx,Ex){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,xx._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=xx,xx._setMonotonicity(Ex),xx._writerAcquired=!0}start(){yx(!this.started),this.target._start(),this.started=!0}write(xx){yx(this.started&&!this.finalized),this.maybeTrackWrites(xx),this.target._write(xx,this.pos),this.pos+=xx.byteLength}seek(xx){this.pos=xx}getPos(){return this.pos}async flush(){return yx(this.started&&!this.finalized),this.target._flush()}async finalize(){yx(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(xx){if(!this.trackedWrites)return;let Ex=this.getPos();if(Ex<this.trackedStart){if(Ex+xx.byteLength<=this.trackedStart)return;xx=xx.subarray(this.trackedStart-Ex),Ex=0}const Hx=Ex+xx.byteLength-this.trackedStart;let Kx=this.trackedWrites.byteLength;for(;Kx<Hx;)Kx*=2;if(Kx!==this.trackedWrites.byteLength){const xx=new Uint8Array(Kx);xx.set(this.trackedWrites,0),this.trackedWrites=xx}this.trackedWrites.set(xx,Ex-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,Ex+xx.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const xx={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,xx}}Hx(11);class lr extends dE{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(xx){!1!==this._monotonicity&&(this._monotonicity=xx)}_dispatchWrite(xx,Ex){this.onwrite?.(xx,Ex),this._emit("write",{start:xx,end:Ex})}slice(xx){if(!Number.isInteger(xx)||xx<0)throw new TypeError("offset must be a non-negative integer.");return new Jr(this,xx)}}const yr=65536,Ur=2**32;class kr extends lr{constructor(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!xx||"object"!==typeof xx)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==xx.onFinalize&&"function"!==typeof xx.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=xx,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(yr,{maxByteLength:Ur})}catch{this._buffer=new ArrayBuffer(yr),this._supportsResize=!1}else this._buffer=new ArrayBuffer(yr);this._bytes=new Uint8Array(this._buffer)}_ensureSize(xx){let Ex=this._buffer.byteLength;for(;Ex<xx;)Ex*=2;if(Ex!==this._buffer.byteLength){if(Ex>Ur)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(Ex);else{const xx=new ArrayBuffer(Ex),Hx=new Uint8Array(xx);Hx.set(this._bytes,0),this._buffer=xx,this._bytes=Hx}}}_start(){}_write(xx,Ex){this._ensureSize(Ex+xx.byteLength),this._bytes.set(xx,Ex),this._maxPos=Math.max(this._maxPos,Ex+xx.byteLength),this._dispatchWrite(Ex,Ex+xx.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(xx,Ex){return this._bytes.slice(xx,Ex)}}class Mr extends lr{_start(){}_write(xx,Ex){this._dispatchWrite(Ex,Ex+xx.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class Jr extends lr{constructor(xx,Ex){super(),this._baseTarget=xx,this._offset=Ex}_start(){}_write(xx,Ex){this._baseTarget._write(xx,this._offset+Ex),this._dispatchWrite(Ex,Ex+xx.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(xx){super._setMonotonicity(xx),this._baseTarget._setMonotonicity(xx)}}class er{constructor(xx,Ex){if(this.rootPath=xx,this.getTarget=Ex,"string"!==typeof xx)throw new TypeError("rootPath must be a string.");if("function"!==typeof Ex)throw new TypeError("getTarget must be a function.")}}const mr=xx=>{const Ex=xx.filePos,Hx=JH(xx,9),Kx=new RE(Hx);if(4095!==Kx.readBits(12))return null;Kx.skipBits(1);if(0!==Kx.readBits(2))return null;const rx=Kx.readBits(1),vx=Kx.readBits(2)+1,Bx=Kx.readBits(4);if(15===Bx)return null;Kx.skipBits(1);const ox=Kx.readBits(3);if(0===ox)throw new Error("ADTS frames with channel configuration 0 are not supported.");Kx.skipBits(1),Kx.skipBits(1),Kx.skipBits(1),Kx.skipBits(1);const fx=Kx.readBits(13);Kx.skipBits(11);const cx=Kx.readBits(2)+1;if(1!==cx)throw new Error("ADTS frames with more than one AAC frame are not supported.");let Tx=null;return 1===rx?xx.filePos-=2:Tx=Kx.readBits(16),{objectType:vx,samplingFrequencyIndex:Bx,channelConfiguration:ox,frameLength:fx,numberOfAacFrames:cx,crcCheck:Tx,startPos:Ex}},Lr=57600,Or=xx=>{const Ex={},Hx=xx.track;return void 0!==Hx.metadata.name&&(Ex.name=Hx.metadata.name),Ex},Wr=function(xx,Ex){const Hx=xx*Ex;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(Hx):Hx},ir=xx=>{if(0===xx.samples.length)return 0;let Ex=1/0,Hx=-1/0;for(let Kx=0;Kx<xx.samples.length;Kx++){const rx=xx.samples[Kx];rx.timestamp<Ex&&(Ex=rx.timestamp),rx.timestamp+rx.duration>Hx&&(Hx=rx.timestamp+rx.duration)}return Ex===1/0?0:Hx-Ex};class zr extends LH{constructor(xx,Ex){super(xx),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new kr,this.auxWriter=new Ir(this.auxTarget,!1),this.auxBoxWriter=new iH(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=vE(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=Ex,this.formatOptions={...Ex._options},this.isQuickTime=Ex instanceof Gv,this.isCmaf=Ex instanceof dv,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(Ex instanceof dv?1/0:1),this.auxWriter.start()}async start(){const xx=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((xx=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:xx instanceof kr)),this.boxWriter=new iH(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof kr&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const xx=await this.output._getInitTarget(),Ex=new Ir(xx,!0);Ex.start(),this.initWriter=Ex,this.initBoxWriter=new iH(Ex)}const Ex=this.output.tracks.some((xx=>xx.isVideoTrack()&&"avc"===xx.source._codec));{const xx=this.initBoxWriter??this.boxWriter;if(yx(xx),this.formatOptions.onFtyp&&xx.writer.startTrackingWrites(),xx.writeBox((xx=>{const Ex=512;return xx.isQuickTime?hK("ftyp",[TK("qt  "),HK(Ex),TK("qt  ")]):xx.fragmented?xx.cmaf?hK("ftyp",[TK("iso5"),HK(Ex),TK("iso5"),TK("iso6"),TK("mp41"),TK("cmfc"),TK("dash")]):hK("ftyp",[TK("iso5"),HK(Ex),TK("iso5"),TK("iso6"),TK("mp41")]):hK("ftyp",[TK("isom"),HK(Ex),TK("isom"),xx.holdsAvc?TK("avc1"):[],TK("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:Ex,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:Ex,start:Hx}=xx.writer.stopTrackingWrites();this.formatOptions.onFtyp(Ex,Hx)}this.ftypSize=xx.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const Hx of this.output.tracks)if(void 0===Hx.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(yx(this.writer),yx(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=YK(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const Hx of this.output.tracks)Hx.isVideoTrack()&&Hx.metadata.decoderConfig?this.getVideoTrackData(Hx,Hx.metadata.primingPacket??null,{decoderConfig:Hx.metadata.decoderConfig}):Hx.isAudioTrack()&&Hx.metadata.decoderConfig&&this.getAudioTrackData(Hx,Hx.metadata.primingPacket??null,{decoderConfig:Hx.metadata.decoderConfig});xx()}allTracksAreKnown(){for(const xx of this.output.tracks)if(!xx.source._closed&&!this.trackDatas.some((Ex=>Ex.track===xx)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const xx=this.trackDatas.map((xx=>{if("video"===xx.type)return xx.info.decoderConfig.codec;if("audio"===xx.type)return xx.info.decoderConfig.codec;return{webvtt:"wvtt"}[xx.track.source._codec]}));return(xx=>{let Ex=(xx.hasVideo?"video/":xx.hasAudio?"audio/":"application/")+(xx.isQuickTime?"quicktime":"mp4");xx.codecStrings.length>0&&(Ex+=`; codecs="${[...new Set(xx.codecStrings)].join(", ")}"`);return Ex})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((xx=>"video"===xx.type)),hasAudio:this.trackDatas.some((xx=>"audio"===xx.type)),codecStrings:xx})}getVideoTrackData(xx,Ex,Hx){const Kx=this.trackDatas.find((Ex=>Ex.track===xx));if(Kx)return Kx;VH(Hx,xx.source._codec),yx(Hx),yx(Hx.decoderConfig);const rx={...Hx.decoderConfig};yx(void 0!==rx.codedWidth),yx(void 0!==rx.codedHeight);let vx=!1;if("avc"!==xx.source._codec||rx.description){if("hevc"===xx.source._codec&&!rx.description){if(!Ex)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const xx=OE(Ex.data);if(!xx)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");rx.description=(xx=>{const Ex=[];Ex.push(xx.configurationVersion),Ex.push((3&xx.generalProfileSpace)<<6|(1&xx.generalTierFlag)<<5|31&xx.generalProfileIdc),Ex.push(xx.generalProfileCompatibilityFlags>>>24&255),Ex.push(xx.generalProfileCompatibilityFlags>>>16&255),Ex.push(xx.generalProfileCompatibilityFlags>>>8&255),Ex.push(255&xx.generalProfileCompatibilityFlags),Ex.push(...xx.generalConstraintIndicatorFlags),Ex.push(255&xx.generalLevelIdc),Ex.push(240|xx.minSpatialSegmentationIdc>>8&15),Ex.push(255&xx.minSpatialSegmentationIdc),Ex.push(252|3&xx.parallelismType),Ex.push(252|3&xx.chromaFormatIdc),Ex.push(248|7&xx.bitDepthLumaMinus8),Ex.push(248|7&xx.bitDepthChromaMinus8),Ex.push(xx.avgFrameRate>>8&255),Ex.push(255&xx.avgFrameRate),Ex.push((3&xx.constantFrameRate)<<6|(7&xx.numTemporalLayers)<<3|(1&xx.temporalIdNested)<<2|3&xx.lengthSizeMinusOne),Ex.push(255&xx.arrays.length);for(const Hx of xx.arrays){Ex.push((1&Hx.arrayCompleteness)<<7|63&Hx.nalUnitType),Ex.push(Hx.nalUnits.length>>8&255),Ex.push(255&Hx.nalUnits.length);for(const xx of Hx.nalUnits){Ex.push(xx.length>>8&255),Ex.push(255&xx.length);for(let Hx=0;Hx<xx.length;Hx++)Ex.push(xx[Hx])}}return new Uint8Array(Ex)})(xx),vx=!0}}else{if(!Ex)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const xx=ME(Ex.data);if(!xx)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");rx.description=(xx=>{const Ex=[];Ex.push(xx.configurationVersion),Ex.push(xx.avcProfileIndication),Ex.push(xx.profileCompatibility),Ex.push(xx.avcLevelIndication),Ex.push(252|3&xx.lengthSizeMinusOne),Ex.push(224|31&xx.sequenceParameterSets.length);for(const Hx of xx.sequenceParameterSets){const xx=Hx.byteLength;Ex.push(xx>>8),Ex.push(255&xx);for(let Kx=0;Kx<xx;Kx++)Ex.push(Hx[Kx])}Ex.push(xx.pictureParameterSets.length);for(const Hx of xx.pictureParameterSets){const xx=Hx.byteLength;Ex.push(xx>>8),Ex.push(255&xx);for(let Kx=0;Kx<xx;Kx++)Ex.push(Hx[Kx])}if((100===xx.avcProfileIndication||110===xx.avcProfileIndication||122===xx.avcProfileIndication||144===xx.avcProfileIndication)&&null!==xx.chromaFormat){yx(null!==xx.bitDepthLumaMinus8),yx(null!==xx.bitDepthChromaMinus8),yx(null!==xx.sequenceParameterSetExt),Ex.push(252|3&xx.chromaFormat),Ex.push(248|7&xx.bitDepthLumaMinus8),Ex.push(248|7&xx.bitDepthChromaMinus8),Ex.push(xx.sequenceParameterSetExt.length);for(const Hx of xx.sequenceParameterSetExt){const xx=Hx.byteLength;Ex.push(xx>>8),Ex.push(255&xx);for(let Kx=0;Kx<xx;Kx++)Ex.push(Hx[Kx])}}return new Uint8Array(Ex)})(xx),vx=!0}const Bx=((xx,Ex)=>{const Hx=xx<0?-1:1;let Kx=0,rx=1,vx=1,Bx=0,ox=xx=Math.abs(xx);for(;;){const xx=Math.floor(ox),fx=xx*vx+Kx,cx=xx*Bx+rx;if(cx>Ex)return{num:Hx*vx,den:Bx};if(Kx=vx,rx=Bx,vx=fx,Bx=cx,ox=1/(ox-xx),!isFinite(ox))break}return{num:Hx*vx,den:Bx}})(1/(xx.metadata.frameRate??Lr),1e6).den,ox=rx.displayAspectWidth,fx=rx.displayAspectHeight,cx=void 0===ox||void 0===fx?{num:1,den:1}:YE({num:ox*rx.codedHeight,den:fx*rx.codedWidth}),Tx="ap4h"===rx.codec||"ap4x"===rx.codec,px={muxer:this,track:xx,type:"video",info:{width:rx.codedWidth,height:rx.codedHeight,pixelAspectRatio:cx,decoderConfig:rx,requiresAnnexBTransformation:vx,hasAlphaChannel:Tx},timescale:Bx,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:xx.source._nominalBitrate??xx.metadata.averageBitrate??0,maxBitrate:xx.source._nominalBitrate??xx.metadata.bitrate??0};return this.trackDatas.push(px),this.trackDatas.sort(((xx,Ex)=>xx.track.id-Ex.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),px}getAudioTrackData(xx,Ex,Hx){const Kx=this.trackDatas.find((Ex=>Ex.track===xx));if(Kx)return Kx;lH(Hx,xx.source._codec),yx(Hx),yx(Hx.decoderConfig);const rx={...Hx.decoderConfig};let vx=!1;if("aac"===xx.source._codec&&!rx.description){if(!Ex)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const xx=mr(kH.tempFromBytes(Ex.data));if(!xx)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const Hx=tE[xx.samplingFrequencyIndex],Kx=AE[xx.channelConfiguration];if(void 0===Hx||void 0===Kx)throw new Error("Invalid ADTS frame header.");rx.description=bE({objectType:xx.objectType,outputSampleRate:Hx,outputNumberOfChannels:Kx}),vx=!0}if(!Ex){if("ac3"===xx.source._codec||"eac3"===xx.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===xx.source._codec)throw new Error("DTS requires a priming packet.")}const Bx={muxer:this,track:xx,type:"audio",info:{numberOfChannels:Hx.decoderConfig.numberOfChannels,sampleRate:Hx.decoderConfig.sampleRate,decoderConfig:rx,requiresPcmTransformation:!this.isFragmented&&dH.includes(xx.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:vx,primingPacket:Ex},timescale:rx.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:xx.source._nominalBitrate??xx.metadata.averageBitrate??0,maxBitrate:xx.source._nominalBitrate??xx.metadata.bitrate??0};return this.trackDatas.push(Bx),this.trackDatas.sort(((xx,Ex)=>xx.track.id-Ex.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Bx}getSubtitleTrackData(xx,Ex){const Hx=this.trackDatas.find((Ex=>Ex.track===xx));if(Hx)return Hx;yH(Ex),yx(Ex),yx(Ex.config);const Kx={muxer:this,track:xx,type:"subtitle",info:{config:Ex.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:xx.source._nominalBitrate??xx.metadata.averageBitrate??0,maxBitrate:xx.source._nominalBitrate??xx.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(Kx),this.trackDatas.sort(((xx,Ex)=>xx.track.id-Ex.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Kx}async addEncodedVideoPacket(xx,Ex,Hx){const Kx=await this.mutex.acquire();try{const Kx=this.getVideoTrackData(xx,Ex,Hx);let rx=Ex.data;if(Kx.info.requiresAnnexBTransformation){const xx=[...lE(rx)].map((xx=>rx.subarray(xx.offset,xx.offset+xx.length)));if(0===xx.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");rx=kE(xx,4)}this.validateTimestamp(Kx.track,Ex.timestamp,"key"===Ex.type);const vx=this.createSampleForTrack(Kx,rx,Ex.timestamp,Ex.duration,Ex.type);await this.registerSample(Kx,vx)}finally{Kx()}}async addEncodedAudioPacket(xx,Ex,Hx){const Kx=await this.mutex.acquire();try{const Kx=this.getAudioTrackData(xx,Ex,Hx);let rx=Ex.data;if(Kx.info.requiresAdtsStripping){const xx=mr(kH.tempFromBytes(rx));if(!xx)throw new Error("Expected ADTS frame, didn\'t get one.");const Ex=null===xx.crcCheck?7:9;rx=rx.subarray(Ex)}this.validateTimestamp(Kx.track,Ex.timestamp,"key"===Ex.type);let vx=Ex.timestamp,Bx=Ex.duration;if(Kx.info.requiresPcmTransformation){const xx=nH(Kx.info.decoderConfig.codec).sampleSize*Kx.info.numberOfChannels;if(Bx=rx.byteLength/xx/Kx.info.sampleRate,null!==Kx.info.expectedNextPcmPacketTimestamp){const xx=vx-Kx.info.expectedNextPcmPacketTimestamp;if(xx<.01)vx=Kx.info.expectedNextPcmPacketTimestamp;else{const Ex=await this.padWithSilence(Kx,Kx.info.expectedNextPcmPacketTimestamp,xx);vx=Kx.info.expectedNextPcmPacketTimestamp+Ex}}Kx.info.expectedNextPcmPacketTimestamp=vx+Bx}const ox=this.createSampleForTrack(Kx,rx,vx,Bx,Ex.type);await this.registerSample(Kx,ox)}finally{Kx()}}async padWithSilence(xx,Ex,Hx){const Kx=Wr(Hx,xx.timescale);if(Hx=Kx/xx.timescale,Kx>0){const{sampleSize:rx,silentValue:vx}=nH(xx.info.decoderConfig.codec),Bx=Kx*xx.info.numberOfChannels,ox=new Uint8Array(rx*Bx).fill(vx),fx=this.createSampleForTrack(xx,new Uint8Array(ox.buffer),Ex,Hx,"key");await this.registerSample(xx,fx)}return Hx}async addSubtitleCue(xx,Ex,Hx){const Kx=await this.mutex.acquire();try{const Kx=this.getSubtitleTrackData(xx,Hx);this.validateTimestamp(Kx.track,Ex.timestamp,!0),"webvtt"===xx.source._codec&&(Kx.cueQueue.push(Ex),await this.processWebVTTCues(Kx,Ex.timestamp))}finally{Kx()}}async processWebVTTCues(xx,Ex){for(;xx.cueQueue.length>0;){xx.lastCueEndTimestamp??=Math.min(0,xx.cueQueue[0].timestamp);const Hx=new Set([]);for(const fx of xx.cueQueue)yx(fx.timestamp<=Ex),yx(xx.lastCueEndTimestamp<=fx.timestamp+fx.duration),Hx.add(Math.max(fx.timestamp,xx.lastCueEndTimestamp)),Hx.add(fx.timestamp+fx.duration);const Kx=[...Hx].sort(((xx,Ex)=>xx-Ex)),rx=Kx[0],vx=Kx[1]??rx;if(Ex<vx)break;if(xx.lastCueEndTimestamp<rx){this.auxWriter.seek(0);const Ex=Sr();this.auxBoxWriter.writeBox(Ex);const Hx=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Kx=this.createSampleForTrack(xx,Hx,xx.lastCueEndTimestamp,rx-xx.lastCueEndTimestamp,"key");await this.registerSample(xx,Kx),xx.lastCueEndTimestamp=rx}this.auxWriter.seek(0);for(let Ex=0;Ex<xx.cueQueue.length;Ex++){const Hx=xx.cueQueue[Ex];if(Hx.timestamp>=vx)break;OH.lastIndex=0;const Kx=OH.test(Hx.text),Bx=Hx.timestamp+Hx.duration;let ox=xx.cueToSourceId.get(Hx);if(void 0===ox&&vx<Bx&&(ox=xx.nextSourceId++,xx.cueToSourceId.set(Hx,ox)),Hx.notes){const xx=Gr(Hx.notes);this.auxBoxWriter.writeBox(xx)}const fx=dr(Hx.text,Kx?rx:null,Hx.identifier??null,Hx.settings??null,ox??null);this.auxBoxWriter.writeBox(fx),Bx===vx&&xx.cueQueue.splice(Ex--,1)}const Bx=this.auxTarget._getSlice(0,this.auxWriter.getPos()),ox=this.createSampleForTrack(xx,Bx,rx,vx-rx,"key");await this.registerSample(xx,ox),xx.lastCueEndTimestamp=vx}}createSampleForTrack(xx,Ex,Hx,Kx,rx){return{timestamp:Hx,decodeTimestamp:Hx,duration:Kx,data:Ex,size:Ex.byteLength,type:rx,timescaleUnitsToNextSample:Wr(Kx,xx.timescale)}}processTimestamps(xx,Ex){if(0===xx.timestampProcessingQueue.length)return;if("audio"===xx.type&&xx.info.requiresPcmTransformation){yx(!this.isFragmented),xx.startTimestampOffset??=xx.timestampProcessingQueue[0].timestamp;let Ex=0;for(let Hx=0;Hx<xx.timestampProcessingQueue.length;Hx++){const Kx=xx.timestampProcessingQueue[Hx];Ex+=Wr(Kx.duration,xx.timescale)}if(0===xx.timeToSampleTable.length)xx.timeToSampleTable.push({sampleCount:Ex,sampleDelta:1});else{mx(xx.timeToSampleTable).sampleCount+=Ex}return void(xx.timestampProcessingQueue.length=0)}const Hx=xx.timestampProcessingQueue.map((xx=>xx.timestamp)).sort(((xx,Ex)=>xx-Ex));this.isFragmented?xx.startTimestampOffset??=Math.min(Hx[0],0):xx.startTimestampOffset??=Hx[0];for(let Kx=0;Kx<xx.timestampProcessingQueue.length;Kx++){const Ex=xx.timestampProcessingQueue[Kx];Ex.decodeTimestamp=Hx[Kx];const rx=Wr(Ex.timestamp-Ex.decodeTimestamp,xx.timescale),vx=Wr(Ex.duration,xx.timescale);if(null!==xx.lastTimescaleUnits){yx(xx.lastSample);const Hx=Wr(Ex.decodeTimestamp,xx.timescale,!1),Kx=Math.round(Hx-xx.lastTimescaleUnits);if(yx(Kx>=0),xx.lastTimescaleUnits+=Kx,xx.lastSample.timescaleUnitsToNextSample=Kx,!this.isFragmented){let Ex=mx(xx.timeToSampleTable);if(yx(Ex),1===Ex.sampleCount){Ex.sampleDelta=Kx;const Hx=xx.timeToSampleTable[xx.timeToSampleTable.length-2];Hx&&Hx.sampleDelta===Kx&&(Hx.sampleCount++,xx.timeToSampleTable.pop(),Ex=Hx)}else Ex.sampleDelta!==Kx&&(Ex.sampleCount--,xx.timeToSampleTable.push(Ex={sampleCount:1,sampleDelta:Kx}));Ex.sampleDelta===vx?Ex.sampleCount++:xx.timeToSampleTable.push({sampleCount:1,sampleDelta:vx});const Hx=mx(xx.compositionTimeOffsetTable);yx(Hx),Hx.sampleCompositionTimeOffset===rx?Hx.sampleCount++:xx.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:rx})}}else xx.lastTimescaleUnits=Wr(Ex.decodeTimestamp,xx.timescale,!1),this.isFragmented||(xx.timeToSampleTable.push({sampleCount:1,sampleDelta:vx}),xx.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:rx}));xx.lastSample=Ex}if(xx.timestampProcessingQueue.length=0,yx(xx.lastSample),yx(null!==xx.lastTimescaleUnits),void 0!==Ex&&0===xx.lastSample.timescaleUnitsToNextSample){yx("key"===Ex.type);const Hx=Wr(Ex.timestamp,xx.timescale,!1),Kx=Math.round(Hx-xx.lastTimescaleUnits);xx.lastSample.timescaleUnitsToNextSample=Kx}}async registerSample(xx,Ex){"key"===Ex.type&&this.processTimestamps(xx,Ex),xx.timestampProcessingQueue.push(Ex),this.isFragmented?(xx.sampleQueue.push(Ex),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(xx,Ex):await this.addSampleToTrack(xx,Ex)}async addSampleToTrack(xx,Ex){if(!this.isFragmented&&(xx.samples.push(Ex),"reserve"===this.fastStart)){const Ex=xx.track.metadata.maximumPacketCount;if(yx(void 0!==Ex),xx.samples.length>Ex)throw new Error(`Track #${xx.track.id} has already reached the maximum packet count (${Ex}). Either add less packets or increase the maximum packet count.`)}let Hx=!1;if(xx.currentChunk){xx.currentChunk.startTimestamp=Math.min(xx.currentChunk.startTimestamp,Ex.timestamp);const Kx=Ex.timestamp-xx.currentChunk.startTimestamp;if(this.isFragmented){const rx=this.trackDatas.every((Hx=>{if(xx===Hx)return"key"===Ex.type;const Kx=Hx.sampleQueue[0];return Kx?"key"===Kx.type:Hx.closed}));Kx>=this.minimumFragmentDuration&&rx&&Ex.timestamp>this.maxWrittenTimestamp&&(Hx=!0,await this.finalizeFragment())}else Hx=Kx>=.5}else Hx=!0;Hx&&(xx.currentChunk&&await this.finalizeCurrentChunk(xx),xx.currentChunk={startTimestamp:Ex.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),yx(xx.currentChunk),xx.currentChunk.samples.push(Ex),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,Ex.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,Ex.timestamp+Ex.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,Ex.timestamp))}async finalizeCurrentChunk(xx){if(yx(!this.isFragmented),yx(this.writer),!xx.currentChunk)return;xx.finalizedChunks.push(xx.currentChunk),this.finalizedChunks.push(xx.currentChunk);let Ex=xx.currentChunk.samples.length;if("audio"===xx.type&&xx.info.requiresPcmTransformation&&(Ex=xx.currentChunk.samples.reduce(((Ex,Hx)=>Ex+Wr(Hx.duration,xx.timescale)),0)),0!==xx.compactlyCodedChunkTable.length&&mx(xx.compactlyCodedChunkTable).samplesPerChunk===Ex||xx.compactlyCodedChunkTable.push({firstChunk:xx.finalizedChunks.length,samplesPerChunk:Ex}),"in-memory"!==this.fastStart){xx.currentChunk.offset=this.writer.getPos();for(const Ex of xx.currentChunk.samples)yx(Ex.data),this.writer.write(Ex.data),Ex.data=null;await this.writer.flush()}else xx.currentChunk.offset=0}async interleaveSamples(){let xx=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(yx(this.isFragmented),xx||this.allTracksAreKnown())xx:for(;;){let Ex=null,Hx=1/0;for(const rx of this.trackDatas){if(!xx&&0===rx.sampleQueue.length&&!rx.closed)break xx;rx.sampleQueue.length>0&&rx.sampleQueue[0].timestamp<Hx&&(Ex=rx,Hx=rx.sampleQueue[0].timestamp)}if(!Ex)break;const Kx=Ex.sampleQueue.shift();await this.addSampleToTrack(Ex,Kx)}}async finalizeFragment(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(yx(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const xx=this.initBoxWriter??this.boxWriter;yx(xx),this.formatOptions.onMoov&&xx.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const Ex=SK(this);if(xx.writeBox(Ex),this.formatOptions.onMoov){const{data:Ex,start:Hx}=xx.writer.stopTrackingWrites();this.formatOptions.onMoov(Ex,Hx)}if(this.isCmaf){yx(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new iH(this.writer);const xx=this.boxWriter.measureBox(ZK()),Ex=this.boxWriter.measureBox(jK(this,0));this.segmentHeaderSize=xx+Ex,this.writer.seek(this.segmentHeaderSize)}}yx(this.writer),yx(this.boxWriter);const Ex=this.trackDatas.filter((xx=>xx.currentChunk));if(0===Ex.length)return void(xx&&await this.writer.flush());const Hx=this.nextFragmentNumber++,Kx=fr(Hx,Ex),rx=this.writer.getPos(),vx=rx+this.boxWriter.measureBox(Kx);let Bx=vx+8,ox=1/0;for(let hx=0;hx<Ex.length;hx++){const xx=Ex[hx];yx(xx.currentChunk),yx(null!==xx.startTimestampOffset),xx.currentChunk.offset=Bx,xx.currentChunk.moofOffset=rx,xx.currentChunk.trafIndex=hx,xx.currentChunk.startTimestamp-=xx.startTimestampOffset;for(const Ex of xx.currentChunk.samples)Bx+=Ex.size,Ex.timestamp-=xx.startTimestampOffset,Ex.decodeTimestamp-=xx.startTimestampOffset;ox=Math.min(ox,xx.currentChunk.startTimestamp)}const fx=Bx-vx,cx=fx>=2**32;if(cx)for(const hx of Ex)hx.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const Tx=fr(Hx,Ex);if(this.boxWriter.writeBox(Tx),this.formatOptions.onMoof){const{data:xx,start:Ex}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(xx,Ex,ox)}yx(this.writer.getPos()===vx),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const px=YK(cx);px.size=fx,this.boxWriter.writeBox(px),this.writer.seek(vx+(cx?16:8));for(const hx of Ex)for(const xx of hx.currentChunk.samples)this.writer.write(xx.data),xx.data=null;if(this.formatOptions.onMdat){const{data:xx,start:Ex}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(xx,Ex)}for(const hx of Ex)hx.finalizedChunks.push(hx.currentChunk),this.finalizedChunks.push(hx.currentChunk),hx.currentChunk=null;xx&&await this.writer.flush()}async registerSampleFastStartReserve(xx,Ex){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(xx,Ex)):xx.sampleQueue.push(Ex)}async createFastStartReserveMdat(){yx(this.writer),yx(this.boxWriter),this.ensureOneEnabledTrack();const xx=SK(this),Ex=this.boxWriter.measureBox(xx)+this.computeSampleTableSizeUpperBound()+4096;yx(null!==this.ftypSize),this.writer.seek(this.ftypSize+Ex),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=YK(!0),this.boxWriter.writeBox(this.mdat);for(const Hx of this.trackDatas){for(const xx of Hx.sampleQueue)await this.addSampleToTrack(Hx,xx);Hx.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){yx("reserve"===this.fastStart);let xx=0;for(const Ex of this.trackDatas){const Hx=Ex.track.metadata.maximumPacketCount;yx(void 0!==Hx),xx+=8*Math.ceil(2/3*Hx),xx+=4*Hx,xx+=8*Math.ceil(2/3*Hx),xx+=12*Math.ceil(2/3*Hx),xx+=4*Hx,xx+=8*Hx}return xx}async onTrackClose(xx){const Ex=await this.mutex.acquire(),Hx=this.trackDatas.find((Ex=>Ex.track===xx));Hx&&(Hx.closed=!0,"subtitle"===Hx.type&&"webvtt"===xx.source._codec&&await this.processWebVTTCues(Hx,1/0),this.processTimestamps(Hx)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),Ex()}ensureOneEnabledTrack(){for(const xx of["video","audio","subtitle"]){const Ex=this.trackDatas.filter((Ex=>Ex.type===xx));if(0===Ex.length)continue;if(!Ex.some((xx=>!1!==xx.track.metadata.disposition?.default))){const xx=Ex[0];xx.track.metadata.disposition={...xx.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){yx(this.isFragmented);const xx=await this.mutex.acquire();try{for(const xx of this.trackDatas)"subtitle"===xx.type&&"webvtt"===xx.track.source._codec&&await this.processWebVTTCues(xx,1/0),this.processTimestamps(xx);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{xx()}}async finalize(){const xx=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const Hx of this.trackDatas)Hx.closed=!0,"subtitle"===Hx.type&&"webvtt"===Hx.track.source._codec&&await this.processWebVTTCues(Hx,1/0),this.processTimestamps(Hx);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const Hx of this.trackDatas){await this.finalizeCurrentChunk(Hx);const xx=ir(Hx);if(xx>0){let Ex=0;for(const xx of Hx.samples)Ex+=xx.size;Hx.avgBitrate=Math.round(8*Ex/xx)}else Hx.avgBitrate=0;let Ex=0,Kx=0,rx=0;for(let vx=0;vx<Hx.samples.length;vx++){const xx=Hx.samples[vx];for(Kx+=xx.size;xx.decodeTimestamp-Hx.samples[Ex].decodeTimestamp>=1;)Kx-=Hx.samples[Ex].size,Ex++;rx=Math.max(rx,Kx)}if(Hx.maxBitrate=8*rx,null!==Hx.startTimestampOffset)for(let vx=0;vx<Hx.samples.length;vx++){const xx=Hx.samples[vx];xx.timestamp-=Hx.startTimestampOffset,xx.decodeTimestamp-=Hx.startTimestampOffset}}if(yx(this.writer),yx(this.boxWriter),"in-memory"===this.fastStart){let xx;this.mdat=YK(!1);for(let Hx=0;Hx<2;Hx++){const Ex=SK(this),Hx=this.boxWriter.measureBox(Ex);xx=this.boxWriter.measureBox(this.mdat);let Kx=this.writer.getPos()+Hx+xx;for(const rx of this.finalizedChunks){rx.offset=Kx;for(const{data:Ex}of rx.samples)yx(Ex),Kx+=Ex.byteLength,xx+=Ex.byteLength}if(Kx<2**32)break;xx>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const Ex=SK(this);if(this.boxWriter.writeBox(Ex),this.formatOptions.onMoov){const{data:xx,start:Ex}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(xx,Ex)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=xx,this.boxWriter.writeBox(this.mdat);for(const Hx of this.finalizedChunks)for(const xx of Hx.samples)yx(xx.data),this.writer.write(xx.data),xx.data=null;if(this.formatOptions.onMdat){const{data:xx,start:Ex}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(xx,Ex)}}else if(this.isFragmented)if(this.isCmaf){const xx=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(ZK()),this.boxWriter.writeBox(jK(this,xx))}else{const xx=this.writer.getPos(),Hx=(Ex=this.trackDatas,hK("mfra",void 0,[...Ex.map(jr),Yr()]));this.boxWriter.writeBox(Hx);const Kx=this.writer.getPos()-xx;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(Kx)}else{yx(this.mdat);const xx=this.boxWriter.offsets.get(this.mdat);yx(void 0!==xx);const Ex=this.writer.getPos()-xx;if(this.mdat.size=Ex,this.mdat.largeSize=Ex>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:xx,start:Ex}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(xx,Ex)}const Hx=SK(this);if("reserve"===this.fastStart){yx(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Hx);const xx=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:xx})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Hx);if(this.formatOptions.onMoov){const{data:xx,start:Ex}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(xx,Ex)}}var Ex;xx()}}var Nr;!function(xx){xx[xx.EBML=440786851]="EBML",xx[xx.EBMLVersion=17030]="EBMLVersion",xx[xx.EBMLReadVersion=17143]="EBMLReadVersion",xx[xx.EBMLMaxIDLength=17138]="EBMLMaxIDLength",xx[xx.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",xx[xx.DocType=17026]="DocType",xx[xx.DocTypeVersion=17031]="DocTypeVersion",xx[xx.DocTypeReadVersion=17029]="DocTypeReadVersion",xx[xx.Void=236]="Void",xx[xx.Segment=408125543]="Segment",xx[xx.SeekHead=290298740]="SeekHead",xx[xx.Seek=19899]="Seek",xx[xx.SeekID=21419]="SeekID",xx[xx.SeekPosition=21420]="SeekPosition",xx[xx.Duration=17545]="Duration",xx[xx.Info=357149030]="Info",xx[xx.TimestampScale=2807729]="TimestampScale",xx[xx.MuxingApp=19840]="MuxingApp",xx[xx.WritingApp=22337]="WritingApp",xx[xx.Tracks=374648427]="Tracks",xx[xx.TrackEntry=174]="TrackEntry",xx[xx.TrackNumber=215]="TrackNumber",xx[xx.TrackUID=29637]="TrackUID",xx[xx.TrackType=131]="TrackType",xx[xx.FlagEnabled=185]="FlagEnabled",xx[xx.FlagDefault=136]="FlagDefault",xx[xx.FlagForced=21930]="FlagForced",xx[xx.FlagOriginal=21934]="FlagOriginal",xx[xx.FlagHearingImpaired=21931]="FlagHearingImpaired",xx[xx.FlagVisualImpaired=21932]="FlagVisualImpaired",xx[xx.FlagCommentary=21935]="FlagCommentary",xx[xx.FlagLacing=156]="FlagLacing",xx[xx.Name=21358]="Name",xx[xx.Language=2274716]="Language",xx[xx.LanguageBCP47=2274717]="LanguageBCP47",xx[xx.CodecID=134]="CodecID",xx[xx.CodecPrivate=25506]="CodecPrivate",xx[xx.CodecDelay=22186]="CodecDelay",xx[xx.SeekPreRoll=22203]="SeekPreRoll",xx[xx.DefaultDuration=2352003]="DefaultDuration",xx[xx.Video=224]="Video",xx[xx.PixelWidth=176]="PixelWidth",xx[xx.PixelHeight=186]="PixelHeight",xx[xx.DisplayWidth=21680]="DisplayWidth",xx[xx.DisplayHeight=21690]="DisplayHeight",xx[xx.DisplayUnit=21682]="DisplayUnit",xx[xx.AlphaMode=21440]="AlphaMode",xx[xx.Audio=225]="Audio",xx[xx.SamplingFrequency=181]="SamplingFrequency",xx[xx.Channels=159]="Channels",xx[xx.BitDepth=25188]="BitDepth",xx[xx.SimpleBlock=163]="SimpleBlock",xx[xx.BlockGroup=160]="BlockGroup",xx[xx.Block=161]="Block",xx[xx.BlockAdditions=30113]="BlockAdditions",xx[xx.BlockMore=166]="BlockMore",xx[xx.BlockAdditional=165]="BlockAdditional",xx[xx.BlockAddID=238]="BlockAddID",xx[xx.BlockDuration=155]="BlockDuration",xx[xx.ReferenceBlock=251]="ReferenceBlock",xx[xx.Cluster=524531317]="Cluster",xx[xx.Timestamp=231]="Timestamp",xx[xx.Cues=475249515]="Cues",xx[xx.CuePoint=187]="CuePoint",xx[xx.CueTime=179]="CueTime",xx[xx.CueTrackPositions=183]="CueTrackPositions",xx[xx.CueTrack=247]="CueTrack",xx[xx.CueClusterPosition=241]="CueClusterPosition",xx[xx.Colour=21936]="Colour",xx[xx.MatrixCoefficients=21937]="MatrixCoefficients",xx[xx.TransferCharacteristics=21946]="TransferCharacteristics",xx[xx.Primaries=21947]="Primaries",xx[xx.Range=21945]="Range",xx[xx.Projection=30320]="Projection",xx[xx.ProjectionType=30321]="ProjectionType",xx[xx.ProjectionPoseYaw=30323]="ProjectionPoseYaw",xx[xx.ProjectionPosePitch=30324]="ProjectionPosePitch",xx[xx.ProjectionPoseRoll=30325]="ProjectionPoseRoll",xx[xx.Attachments=423732329]="Attachments",xx[xx.AttachedFile=24999]="AttachedFile",xx[xx.FileDescription=18046]="FileDescription",xx[xx.FileName=18030]="FileName",xx[xx.FileMediaType=18016]="FileMediaType",xx[xx.FileData=18012]="FileData",xx[xx.FileUID=18094]="FileUID",xx[xx.Chapters=272869232]="Chapters",xx[xx.Tags=307544935]="Tags",xx[xx.Tag=29555]="Tag",xx[xx.Targets=25536]="Targets",xx[xx.TargetTypeValue=26826]="TargetTypeValue",xx[xx.TargetType=25546]="TargetType",xx[xx.TagTrackUID=25541]="TagTrackUID",xx[xx.TagEditionUID=25545]="TagEditionUID",xx[xx.TagChapterUID=25540]="TagChapterUID",xx[xx.TagAttachmentUID=25542]="TagAttachmentUID",xx[xx.SimpleTag=26568]="SimpleTag",xx[xx.TagName=17827]="TagName",xx[xx.TagLanguage=17530]="TagLanguage",xx[xx.TagString=17543]="TagString",xx[xx.TagBinary=17541]="TagBinary",xx[xx.ContentEncodings=28032]="ContentEncodings",xx[xx.ContentEncoding=25152]="ContentEncoding",xx[xx.ContentEncodingOrder=20529]="ContentEncodingOrder",xx[xx.ContentEncodingScope=20530]="ContentEncodingScope",xx[xx.ContentCompression=20532]="ContentCompression",xx[xx.ContentCompAlgo=16980]="ContentCompAlgo",xx[xx.ContentCompSettings=16981]="ContentCompSettings",xx[xx.ContentEncryption=20533]="ContentEncryption"}(Nr||(Nr={}));Nr.EBML,Nr.Segment,Nr.SeekHead,Nr.Info,Nr.Cluster,Nr.Tracks,Nr.Cues,Nr.Attachments,Nr.Chapters,Nr.Tags;const Cr=new Uint32Array(256);for(let Uv=0;Uv<256;Uv++){let xx=Uv<<24;for(let Ex=0;Ex<8;Ex++)xx=2147483648&xx?xx<<1^79764919:xx<<1;Cr[Uv]=xx>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const sr=new Uint32Array(256);for(let Uv=0;Uv<256;Uv++){let xx=Uv<<24;for(let Ex=0;Ex<8;Ex++)xx=2147483648&xx?xx<<1^79764919:xx<<1;sr[Uv]=xx>>>0&4294967295}const xv=xx=>{let Ex=4294967295;for(let Hx=0;Hx<xx.length;Hx++){const Kx=xx[Hx];Ex=(Ex<<8^sr[Ex>>>24^Kx])>>>0}return Ex},Ev=new Uint8Array(16);{const xx=zx(Ev);Ev[0]=0,xx.setUint16(1,45069,!1),xx.setUint16(3,1,!1),Ev[5]=193,Ev[6]=0,Ev[7]=0,xx.setUint16(8,1,!1),xx.setUint16(10,61440,!1),xx.setUint32(12,xv(Ev.subarray(0,12)),!1)}const Hv=new Uint8Array(0);class Kv{constructor(xx,Ex,Hx,Kx){let rx=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,vx=arguments.length>5?arguments[5]:void 0,Bx=arguments.length>6?arguments[6]:void 0;if(this.data=xx,this.type=Ex,this.timestamp=Hx,this.duration=Kx,this.sequenceNumber=rx,xx===Hv&&void 0===vx)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===vx&&(vx=xx.byteLength),!(xx instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==Ex&&"delta"!==Ex)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(Hx))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(Kx)||Kx<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(rx))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(vx)||vx<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==Bx&&("object"!==typeof Bx||!Bx))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==Bx?.alpha&&!(Bx.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==Bx?.alphaByteLength&&(!Number.isInteger(Bx.alphaByteLength)||Bx.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=vx,this.sideData=Bx??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===Hv}get microsecondTimestamp(){return Math.trunc(pE*this.timestamp)}get microsecondDuration(){return Math.trunc(pE*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:xx,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(xx,Ex){if(!(xx instanceof EncodedVideoChunk||xx instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const Hx=new Uint8Array(xx.byteLength);return xx.copyTo(Hx),new Kv(Hx,xx.type,xx.timestamp/1e6,(xx.duration??0)/1e6,void 0,void 0,Ex)}clone(xx){if(void 0!==xx&&("object"!==typeof xx||null===xx))throw new TypeError("options, when provided, must be an object.");if(void 0!==xx?.data&&!(xx.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==xx?.type&&"key"!==xx.type&&"delta"!==xx.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==xx?.timestamp&&!Number.isFinite(xx.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==xx?.duration&&!Number.isFinite(xx.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==xx?.sequenceNumber&&!Number.isFinite(xx.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==xx?.sideData&&("object"!==typeof xx.sideData||null===xx.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new Kv(xx?.data??this.data,xx?.type??this.type,xx?.timestamp??this.timestamp,xx?.duration??this.duration,xx?.sequenceNumber??this.sequenceNumber,this.byteLength,xx?.sideData??this.sideData)}}var rv;!function(xx){xx[xx.PCM=1]="PCM",xx[xx.IEEE_FLOAT=3]="IEEE_FLOAT",xx[xx.ALAW=6]="ALAW",xx[xx.MULAW=7]="MULAW",xx[xx.EXTENSIBLE=65534]="EXTENSIBLE"}(rv||(rv={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let vv=-1/0,Bv=-1/0,ov=null;"undefined"!==typeof FinalizationRegistry&&(ov=new FinalizationRegistry((xx=>{const Ex=performance.now();"video"===xx.type?(Ex-vv>=1e3&&(FE._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),vv=Ex),"undefined"!==typeof VideoFrame&&xx.data instanceof VideoFrame&&xx.data.close()):(Ex-Bv>=1e3&&(FE._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),Bv=Ex),"undefined"!==typeof AudioData&&xx.data instanceof AudioData&&xx.data.close())})));const fv=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(fv);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class cv{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(xx){}close(){if(this._closingPromise)return;const xx=this._connectedTrack;if(!xx)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===xx.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==xx.output.state&&"finalized"!==xx.output.state&&xx.output._muxer.onTrackClose(xx)})()}async _flushOrWaitForOngoingClose(xx){return this._closingPromise??=(async()=>{await this._flushAndClose(xx),this._closed=!0})()}}class Tv extends cv{constructor(xx){if(super(),!SH.includes(xx))throw new TypeError(`Invalid video codec \'${xx}\'. Must be one of: ${SH.join(", ")}.`);this._codec=xx}}const pv=(xx,Ex)=>{if(xx.metadata.hasOnlyKeyPackets&&"key"!==Ex.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class hv extends Tv{constructor(xx){super(xx)}add(xx,Ex){if(!(xx instanceof Kv))throw new TypeError("packet must be an EncodedPacket.");if(xx.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==Ex&&(!Ex||"object"!==typeof Ex))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),pv(this._connectedTrack,xx),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,xx,Ex)}}class Pv extends cv{constructor(xx){if(super(),!uH.includes(xx))throw new TypeError(`Invalid audio codec \'${xx}\'. Must be one of: ${uH.join(", ")}.`);this._codec=xx}}class Zv extends cv{constructor(xx){if(super(),!aH.includes(xx))throw new TypeError(`Invalid subtitle codec \'${xx}\'. Must be one of: ${aH.join(", ")}.`);this._codec=xx}}class jv{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((xx=>SH.includes(xx)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((xx=>uH.includes(xx)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((xx=>aH.includes(xx)))}_codecUnsupportedHint(xx){return""}_isFragmentedIsobmff(){return!1}}class Yv extends jv{constructor(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!xx||"object"!==typeof xx)throw new TypeError("options must be an object.");if(void 0!==xx.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(xx.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==xx.minimumFragmentDuration&&(!jE(xx.minimumFragmentDuration)||xx.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==xx.onFtyp&&"function"!==typeof xx.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==xx.onMoov&&"function"!==typeof xx.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==xx.onMdat&&"function"!==typeof xx.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==xx.onMoof&&"function"!==typeof xx.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==xx.metadataFormat&&!["mdir","mdta","udta","auto"].includes(xx.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=xx}getSupportedTrackCounts(){const xx=2**32-1;return{video:{min:0,max:xx},audio:{min:0,max:xx},subtitle:{min:0,max:xx},total:{min:0,max:xx}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(xx){return new zr(xx,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class Sv extends Yv{constructor(xx){super(xx)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...SH,...GH,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...aH]}_codecUnsupportedHint(xx){return(new Gv).getSupportedCodecs().includes(xx)?" Switching to MOV will grant support for this codec.":""}}class dv extends Yv{constructor(xx){super(xx)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...SH,...GH,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...aH]}}class Gv extends Yv{constructor(xx){super(xx)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...SH,...uH]}_codecUnsupportedHint(xx){return(new Sv).getSupportedCodecs().includes(xx)?" Switching to MP4 will grant support for this codec.":""}}const uv=["video","audio","subtitle"];class av{constructor(xx,Ex,Hx,Kx,rx){this.id=xx,this.output=Ex,this.type=Hx,this.source=Kx,this.metadata=rx}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(xx){if(!(xx instanceof av))throw new TypeError("other must be an OutputTrack.");if(this===xx)return!1;const Ex=SE(this.metadata.group),Hx=SE(xx.metadata.group);for(const Kx of Ex){if(this.type!==xx.type&&Hx.some((xx=>Kx===xx)))return!0;if(Hx.some((xx=>Kx._pairedGroups.has(xx))))return!0}return!1}}class Rv extends av{constructor(xx,Ex,Hx,Kx){super(xx,Ex,"video",Hx,Kx)}}class tv extends av{constructor(xx,Ex,Hx,Kx){super(xx,Ex,"audio",Hx,Kx)}}class Av extends av{constructor(xx,Ex,Hx,Kx){super(xx,Ex,"subtitle",Hx,Kx)}}class bv{constructor(){this._pairedGroups=new Set}pairWith(xx){if(!(xx instanceof bv))throw new TypeError("other must be an OutputTrackGroup.");if(this===xx)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(xx),xx._pairedGroups.add(this)}}const Qv=xx=>{if(!xx||"object"!==typeof xx)throw new TypeError("metadata must be an object.");if(void 0!==xx.languageCode&&(Ex=xx.languageCode,!TE.test(Ex)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var Ex;if(void 0!==xx.name&&"string"!==typeof xx.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==xx.disposition&&(xx=>{if(!xx||"object"!==typeof xx)throw new TypeError("disposition must be an object.");if(void 0!==xx.default&&"boolean"!==typeof xx.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==xx.primary&&"boolean"!==typeof xx.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==xx.forced&&"boolean"!==typeof xx.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==xx.original&&"boolean"!==typeof xx.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==xx.commentary&&"boolean"!==typeof xx.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==xx.hearingImpaired&&"boolean"!==typeof xx.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==xx.visuallyImpaired&&"boolean"!==typeof xx.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(xx.disposition),void 0!==xx.maximumPacketCount&&(!Number.isInteger(xx.maximumPacketCount)||xx.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==xx.bitrate&&(!Number.isFinite(xx.bitrate)||xx.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==xx.averageBitrate&&(!Number.isFinite(xx.averageBitrate)||xx.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==xx.group&&!(xx.group instanceof bv)&&(!Array.isArray(xx.group)||xx.group.some((xx=>!(xx instanceof bv)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class nv extends dE{get target(){const xx="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(xx);const Ex=this._getRootTarget();if(PE(Ex))throw new TypeError(xx);return Ex}constructor(xx){if(super(),this.state="pending",this.defaultTrackGroup=new bv,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new rE,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!xx||"object"!==typeof xx)throw new TypeError("options must be an object.");if(!(xx.format instanceof jv))throw new TypeError("options.format must be an OutputFormat.");if(!(xx.target instanceof lr||xx.target instanceof er))throw new TypeError("options.target must be a Target or a PathedTarget.");if(xx.target instanceof lr&&this._rememberTarget(xx.target),void 0!==xx.initTarget&&!(xx.initTarget instanceof lr)&&"function"!==typeof xx.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==xx.onFinalize&&"function"!==typeof xx.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=xx.format,this.Np=xx.target,this._onFinalize=xx.onFinalize??null,this._initTarget=xx.initTarget??null,this._initTarget instanceof lr&&this._rememberTarget(this._initTarget),this._muxer=xx.format._createMuxer(this)}_getTargetValidated(xx){yx(this.Np instanceof er);const Ex=this.Np.getTarget(xx),Hx=xx=>{if(!(xx instanceof lr))throw new TypeError("getTarget must return a Target.");return xx};return PE(Ex)?Ex.then(Hx):Hx(Ex)}async _getTarget(xx){yx(this.Np instanceof er);const Ex=await this._getTargetValidated(xx);return this._emit("target",{target:Ex,request:xx,isRoot:xx.isRoot}),"canceled"===this.state?await Ex._close():this._rememberTarget(Ex),Ex}_rememberTarget(xx){this._unfinalizedTargets.add(xx),xx.on("finalized",(()=>this._unfinalizedTargets.delete(xx)),{once:!0})}async _getInitTarget(){if(yx(null!==this._initTarget),this._initTarget instanceof lr)return this._initTarget;const xx=await this._initTarget();return"canceled"===this.state?await xx._close():this._rememberTarget(xx),xx}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.Np instanceof lr)return this._emit("target",{target:this.Np,request:null,isRoot:!0}),this._rootTarget=this.Np,this.Np;const xx={path:this.Np.rootPath,isRoot:!0,mimeType:this.format.mimeType},Ex=this._getTargetValidated(xx),Hx=Ex=>("canceled"===this.state?Ex._close():this._rememberTarget(Ex),this._emit("target",{target:Ex,request:xx,isRoot:!0}),this._rootTarget=Ex,Ex);return PE(Ex)?this._rootTargetPromise=Ex.then(Hx):Hx(Ex)}_getRootWriter(xx){return this._rootWriterPromise??=(async()=>{const Ex=await this._getRootTarget(),Hx=new Ir(Ex,"boolean"===typeof xx?xx:xx(Ex));return Hx.start(),Hx})()}addVideoTrack(xx){let Ex=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(xx instanceof Tv))throw new TypeError("source must be a VideoSource.");if(Qv(Ex),void 0!==Ex.rotation&&![0,90,180,270].includes(Ex.rotation))throw new TypeError(`Invalid video rotation: ${Ex.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==Ex.flip&&"boolean"!==typeof Ex.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==Ex.transformationMatrix&&(!Array.isArray(Ex.transformationMatrix)||9!==Ex.transformationMatrix.length||!Ex.transformationMatrix.every((xx=>Number.isFinite(xx)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==Ex.frameRate&&(!Number.isFinite(Ex.frameRate)||Ex.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${Ex.frameRate}. Must be a positive number.`);if(void 0!==Ex.hasOnlyKeyPackets&&"boolean"!==typeof Ex.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==Ex.canBeTransparent&&"boolean"!==typeof Ex.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==Ex.decoderConfig&&VH({decoderConfig:Ex.decoderConfig},xx._codec),void 0!==Ex.primingPacket){if(!(Ex.primingPacket instanceof Kv))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Ex.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Hx={...Ex};return Hx.group??=this.defaultTrackGroup,this._addTrack(new Rv(this.tracks.length+1,this,xx,Hx))}addAudioTrack(xx){let Ex=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(xx instanceof Pv))throw new TypeError("source must be an AudioSource.");if(Qv(Ex),void 0!==Ex.decoderConfig&&lH({decoderConfig:Ex.decoderConfig},xx._codec),void 0!==Ex.primingPacket){if(!(Ex.primingPacket instanceof Kv))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Ex.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Hx={...Ex};return Hx.group??=this.defaultTrackGroup,this._addTrack(new tv(this.tracks.length+1,this,xx,Hx))}addSubtitleTrack(xx){let Ex=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(xx instanceof Zv))throw new TypeError("source must be a SubtitleSource.");Qv(Ex);const Hx={...Ex};return Hx.group??=this.defaultTrackGroup,this._addTrack(new Av(this.tracks.length+1,this,xx,Hx))}setMetadataTags(xx){if((xx=>{if(!xx||"object"!==typeof xx)throw new TypeError("tags must be an object.");if(void 0!==xx.title&&"string"!==typeof xx.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==xx.description&&"string"!==typeof xx.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==xx.artist&&"string"!==typeof xx.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==xx.album&&"string"!==typeof xx.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==xx.albumArtist&&"string"!==typeof xx.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==xx.trackNumber&&(!Number.isInteger(xx.trackNumber)||xx.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==xx.tracksTotal&&(!Number.isInteger(xx.tracksTotal)||xx.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==xx.discNumber&&(!Number.isInteger(xx.discNumber)||xx.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==xx.discsTotal&&(!Number.isInteger(xx.discsTotal)||xx.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==xx.genre&&"string"!==typeof xx.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==xx.date&&(!(xx.date instanceof Date)||Number.isNaN(xx.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==xx.beatsPerMinute&&(!Number.isInteger(xx.beatsPerMinute)||xx.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==xx.lyrics&&"string"!==typeof xx.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==xx.images){if(!Array.isArray(xx.images))throw new TypeError("tags.images, when provided, must be an array.");for(const Ex of xx.images){if(!Ex||"object"!==typeof Ex)throw new TypeError("Each image in tags.images must be an object.");if(!(Ex.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof Ex.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(Ex.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==xx.comment&&"string"!==typeof xx.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==xx.raw){if(!xx.raw||"object"!==typeof xx.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const Ex of Object.values(xx.raw))if(null!==Ex&&"string"!==typeof Ex&&(!Array.isArray(Ex)||!Ex.every((xx=>"string"===typeof xx)))&&!(Ex instanceof Uint8Array)&&!(Ex instanceof uE)&&!(Ex instanceof aE)&&!GE(Ex))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(xx),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=xx}_addTrack(xx){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(xx.source._connectedTrack)throw new Error("Source is already used for a track.");const Ex=this.format.getSupportedTrackCounts(),Hx=this.tracks.reduce(((Ex,Hx)=>Ex+(Hx.type===xx.type?1:0)),0),Kx=Ex[xx.type].max;if(Hx===Kx)throw new Error(0===Kx?`${this.format._name} does not support ${xx.type} tracks.`:`${this.format._name} does not support more than ${Kx} ${xx.type} track`+(1===Kx?"":"s")+".");const rx=Ex.total.max;if(this.tracks.length===rx)throw new Error(`${this.format._name} does not support more than ${rx} tracks`+(1===rx?"":"s")+" in total.");if(xx.isVideoTrack()){const Ex=this.format.getSupportedVideoCodecs();if(0===Ex.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(xx.source._codec));if(!Ex.includes(xx.source._codec))throw new Error(`Codec \'${xx.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${Ex.map((xx=>`\'${xx}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(xx.source._codec))}else if(xx.isAudioTrack()){const Ex=this.format.getSupportedAudioCodecs();if(0===Ex.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(xx.source._codec));if(!Ex.includes(xx.source._codec))throw new Error(`Codec \'${xx.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Ex.map((xx=>`\'${xx}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(xx.source._codec))}else if(xx.isSubtitleTrack()){const Ex=this.format.getSupportedSubtitleCodecs();if(0===Ex.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(xx.source._codec));if(!Ex.includes(xx.source._codec))throw new Error(`Codec \'${xx.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Ex.map((xx=>`\'${xx}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(xx.source._codec))}return this.tracks.push(xx),xx.source._connectedTrack=xx,xx}hasEnoughTracks(){const xx=this.format.getSupportedTrackCounts();for(const Hx of uv){if(this.tracks.reduce(((xx,Ex)=>xx+(Ex.type===Hx?1:0)),0)<xx[Hx].min)return!1}const Ex=xx.total.min;return!(this.tracks.length<Ex)}async start(){const xx=this.format.getSupportedTrackCounts();for(const Hx of uv){const Ex=this.tracks.reduce(((xx,Ex)=>xx+(Ex.type===Hx?1:0)),0),Kx=xx[Hx].min;if(Ex<Kx)throw new Error(Kx===xx[Hx].max?`${this.format._name} requires exactly ${Kx} ${Hx} track${1===Kx?"":"s"}.`:`${this.format._name} requires at least ${Kx} ${Hx} track${1===Kx?"":"s"}.`)}const Ex=xx.total.min;if(this.tracks.length<Ex)throw new Error(Ex===xx.total.max?`${this.format._name} requires exactly ${Ex} track`+(1===Ex?"":"s")+".":`${this.format._name} requires at least ${Ex} track`+(1===Ex?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(FE._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const xx=this._mutex.acquire();try{await this._muxer.start();const xx=this.tracks.map((xx=>xx.source._start()));await Promise.all(xx)}finally{(await xx)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const xx=await this._mutex.acquire();try{const xx=this.tracks.map((xx=>xx.source._flushOrWaitForOngoingClose(!0)));await Promise.all(xx),await Promise.all([...this._unfinalizedTargets].map((xx=>xx._close()))),this._unfinalizedTargets.clear()}finally{xx()}})():void("finalized"===this.state&&FE._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(FE._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const xx=await this._mutex.acquire();try{const xx=this.tracks.map((xx=>xx.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(xx),await this._muxer.finalize(),this._rootWriterPromise){const xx=await this._rootWriterPromise;xx.finalized||(await xx.flush(),await xx.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(Ex){throw this.state="canceled",Ex}finally{await Promise.all([...this._unfinalizedTargets].map((xx=>xx._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),xx()}})()}}class wv{constructor(xx,Ex,Hx,Kx,rx){this.frameDurationS=Hx,this.onFragment=rx,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=Ex,this.lastTimestampUs=Ex;const vx=xx=>{this.boxes.push(xx)};this.output=new nv({format:new Sv({fastStart:"fragmented",minimumFragmentDuration:Kx,onFtyp:vx,onMoov:vx,onMoof:vx,onMdat:xx=>{vx(xx),this.fragmentDone()}}),target:new Mr}),this.source=new hv(xx),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(xx,Ex){const Hx=new Uint8Array(xx.byteLength);xx.copyTo(Hx),this.addData(Hx,xx.type,xx.timestamp,Ex)}addData(xx,Ex,Hx,Kx){const rx=new Kv(xx,Ex,(Hx-this.firstTimestampUs)/1e6,this.frameDurationS),vx=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,Hx),this.pending=this.pending.then((()=>(this.addingTimestampUs=Hx,this.source.add(rx,vx?{decoderConfig:Kx}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var xx;const Ex=Dv(this.boxes);this.boxes=[],this.onFragment({bytes:Ex,endUs:null!==(xx=this.addingTimestampUs)&&void 0!==xx?xx:this.lastTimestampUs+1e6*this.frameDurationS})}}function Dv(xx){const Ex=new Uint8Array(xx.reduce(((xx,Ex)=>xx+Ex.byteLength),0));let Hx=0;for(const Kx of xx)Ex.set(Kx,Hx),Hx+=Kx.byteLength;return Ex}class Fv{constructor(xx,Ex,Hx,Kx){this.plan=xx,this.emit=Hx,this.onSlotsLow=Kx,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=Ex}get partCount(){return this.nextIndex}addFragment(xx){let{bytes:Ex,endUs:Hx}=xx;this.pendingBytes>0&&this.pendingBytes+Ex.byteLength>this.plan.maxBytes&&this.emitPending();let Kx=0;for(;Ex.byteLength-Kx>this.plan.maxBytes-this.pendingBytes;){const xx=this.plan.maxBytes-this.pendingBytes;this.hold(Ex.subarray(Kx,Kx+xx)),Kx+=xx,this.emitPending()}this.hold(Ex.subarray(Kx)),this.completeUntilUs=Hx,Hx-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(xx){this.pending.push(xx),this.pendingBytes+=xx.byteLength}emitPending(){var xx;const Ex=Dv(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(xx=this.completeUntilUs)&&void 0!==xx?xx:this.partStartUs,this.emit({index:this.nextIndex++,bytes:Ex,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class Xv{constructor(xx,Ex,Hx,Kx){let rx=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,Bx=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=xx,this.partPlan=Ex,this.post=Hx,this.onSegmentEncoded=Kx,this.journal=rx,this.onMuxFailed=Bx,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new vx,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(xx){this.clock.noteArrival(xx)}recordingMs(xx){return this.clock.recordingMs(xx)}requestCut(){this.cutRequested=!0}needsKeyFrame(xx){const Ex=null===this.segment?0:(xx-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||Ex>=this.segmentDurationMs))&&(this.pendingCutUs=xx);const Hx=this.keyFrameMissed||this.pendingCutUs===xx;return this.cutRequested=!1,this.keyFrameMissed=!1,Hx}onChunk(xx,Ex,Hx){if(null!==Ex&&void 0!==Ex&&Ex.decoderConfig&&(this.decoderConfig=Ex.decoderConfig),null!==this.pendingCutUs&&xx.timestamp>=this.pendingCutUs){if("key"!==xx.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(xx.timestamp,Hx),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const Kx=this.segment;if(null===Kx.journalHeader)return Kx.mp4.add(xx,this.decoderConfig),xx.byteLength;const rx=new Uint8Array(xx.byteLength);return xx.copyTo(rx),Kx.mp4.addData(rx,xx.type,xx.timestamp,this.decoderConfig),Kx.chunkTimestampsUs.push(xx.timestamp),Kx.unjournaled.push({recordingId:Kx.journalHeader.recordingId,segmentId:Kx.journalId,index:Kx.chunkCount++,timestampUs:xx.timestamp,key:"key"===xx.type,data:rx}),performance.now()-Kx.lastJournalMs>=250&&this.journalChunks(Kx),xx.byteLength}openSegment(xx,Ex){const Hx=this.nextJournalId++,Kx=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:Hx,containerCodec:Ex.containerCodec,codec:Ex.codec,width:Ex.width,height:Ex.height,fps:Ex.fps,decoderConfig:this.decoderConfig,firstTimestampUs:xx,epochOffsetMs:this.clock.epochOffsetMs}:null,rx=[],vx=new Fv(this.partPlan,xx,(vx=>{this.postPart(Hx,Ex,xx,vx,null===Kx?null:rx)}),(()=>{var xx;(null===(xx=this.segment)||void 0===xx?void 0:xx.journalId)===Hx&&this.requestCut()})),Bx=this.partPlan.keyframeIntervalMs/1e3*.9,ox=new wv(Ex.containerCodec,xx,1/Ex.fps,Bx,(xx=>{vx.addFragment(xx)}));return this.post({type:"videoSegmentOpened",journalId:Hx}),{mp4:ox,parts:vx,format:Ex,journalId:Hx,journalHeader:Kx,unjournaled:[],chunkTimestampsUs:rx,chunkCount:0,lastJournalMs:performance.now()}}postPart(xx,Ex,Hx,Kx,rx){const{width:vx,height:Bx,codec:ox,fps:fx}=Ex,{startMs:cx}=function(xx,Ex,Hx,Kx){const rx=xx/1e3+Hx;return{startMs:rx,endMs:rx+Ex/1e3+1e3/Kx}}(Hx,0,this.clock.epochOffsetMs,fx),{completeUntilUs:Tx}=Kx,px=null===Tx?cx:this.recordingMs(Tx),hx=Kx.bytes.buffer,Px=null===rx||null===Tx?null:function(xx,Ex){let Hx=0,Kx=xx.length;for(;Hx<Kx;){const rx=Hx+Kx>>1;xx[rx]<Ex?Hx=rx+1:Kx=rx}return Hx}(rx,Tx);this.post({type:"videoPart",journalId:xx,index:Kx.index,bytes:hx,meta:{startMs:cx,endMs:px,width:vx,height:Bx,codec:ox},completeUntilUs:Tx,completeUntilIndex:Px},[hx])}journalChunks(xx){const Ex=xx.journalHeader;null!==this.journal&&null!==Ex&&0!==xx.unjournaled.length&&(Ex.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...Ex},xx.unjournaled),xx.unjournaled=[],xx.lastJournalMs=performance.now())}closeSegment(xx){const Ex=this.segment;this.segment=null,this.pendingCutUs=null,null!==Ex&&(xx&&this.onSegmentEncoded(),this.journalChunks(Ex),this.finishing=this.finishing.then((async()=>{let xx=null;try{await Ex.mp4.finish()}catch(Hx){xx=Hx}Ex.parts.finish(),this.post({type:"videoSegmentClosed",journalId:Ex.journalId,parts:Ex.parts.partCount}),null!==xx&&(console.error("Failed to finish a session replay video segment.",xx),this.onMuxFailed(xx instanceof Error?xx.message:String(xx)))})).catch((xx=>{console.error("Failed to close a session replay video segment.",xx)})))}whenFinished(){return this.finishing}}function qv(xx,Ex){return null!==xx&&Ex>=xx}class gv{constructor(xx,Ex,Hx,Kx,rx){let vx=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=xx,this.cssSize=Hx,this.post=Kx,this.encoderPreference=rx,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new lx,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new Qx(function(xx){const Ex=Ax.map((Ex=>bx(xx,Ex)));let Hx=Ex.length-1;for(;Hx>0&&Ex[Hx].maxFps===Ex[Hx-1].maxFps&&Ex[Hx].maxMacroblocks===Ex[Hx-1].maxMacroblocks;)Hx--;return Hx}(xx)),this.limiter=new Xx(xx.maxFps),this.captureFps=xx.maxFps,this.segmenter=new Xv(xx.segmentDurationMs,Ex,Kx,(()=>{this.encoderFailures=0}),vx,(xx=>{this.stopVideo(`Muxer failed: ${xx}`)})),this.still=new Px(Kx),this.stats=this.emptyStats()}handleFrame(xx,Ex,Hx){const Kx=performance.now();try{this.stats.deliveredFrames++;const rx=xx.timestamp/1e3;if(this.segmenter.noteFrameArrival(rx),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(rx))return void this.stats.droppedForFpsCap++;if(this.still.offer(xx,this.segmenter.recordingMs(xx.timestamp)),null===Hx)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(Ex),this.noteCaptureFps(Hx,Kx),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(qv(this.rebuildDueMs,Kx)||qv(this.fpsRebuildDueMs,Kx)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=qv(this.rebuildDueMs,Kx)?null:this.rebuildDueMs,this.fpsRebuildDueMs=qv(this.fpsRebuildDueMs,Kx)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,xx)}finally{xx.close();const Ex=performance.now()-Kx;this.stats.workerBusyMs+=Ex,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,Ex),this.maybePostStats(Kx)}}resize(xx){0!==xx.width&&0!==xx.height&&(this.cssSize=xx,this.scheduleRebuildIfSizeChanged())}updateHealth(xx,Ex){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const Hx=this.quality.getLevelIndex(),Kx=this.levelLimits().maxMacroblocks,rx=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:xx,pingMs:Ex});if(this.backpressureDropsSinceHealth=0,rx){const{maxFps:xx,maxMacroblocks:Ex}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:xx,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(xx),this.quality.getLevelIndex()<Hx?this.rebuildDueMs=performance.now()+2e3:(null===this.active||Ex!==Kx||xx<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(xx){return this.hidden=xx,xx?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(xx){this.suspended=!0;const Ex=this.operations.then(xx).catch((xx=>{console.error("Session replay encoder operation failed.",xx)})).finally((()=>{this.operations===Ex&&(this.suspended=!1)}));return this.operations=Ex,Ex}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var xx;null===(xx=this.active)||void 0===xx||xx.encoder.close(),this.active=null}async drainAndCloseSegment(){const xx=this.active;null===xx||await async function(xx,Ex){let Hx;const Kx=new Promise((xx=>{Hx=setTimeout((()=>{xx(!1)}),Ex)}));try{return await Promise.race([xx.then((()=>!0)),Kx])}finally{clearTimeout(Hx)}}(xx.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(xx,"flush timed out")}encode(xx,Ex){const Hx=this.segmenter.needsKeyFrame(Ex.timestamp)||Ex.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;Hx&&(this.lastKeyframeUs=Ex.timestamp);const Kx=this.scaleToEncoder(xx,Ex);try{xx.encoder.encode(Kx,{keyFrame:Hx})}catch(rx){return void(rx instanceof DOMException&&("InvalidStateError"===rx.name||"EncodingError"===rx.name)?this.failEncoder(xx,rx.message):++this.refusedFrames>=30?this.failEncoder(xx,`refused 30 frames in a row: ${String(rx)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",rx))}finally{Kx!==Ex&&Kx.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(xx,Ex){let Hx=Ex;if(!this.scalerFailed)try{Hx=this.scaler.scale(Ex,xx.size)}catch(Kx){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",Kx)}return Hx.displayWidth===xx.size.width&&Hx.displayHeight===xx.size.height||(xx.sentMismatchedFrame=!0),Hx}onEncoderOutput(xx,Ex,Hx){const Kx=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(xx,Ex,{containerCodec:Hx.candidate.containerCodec,codec:Hx.candidate.config.codec,width:Hx.size.width,height:Hx.size.height,fps:Hx.fps}),this.stats.workerBusyMs+=performance.now()-Kx}noteBackingSize(xx){null!==this.backingSize&&nx(this.backingSize,xx)||(this.backingSize=xx,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(xx,Ex){this.captureFps=xx,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=Ex+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(xx){return!nx(xx.size,this.targetSize())||xx.maxMacroblocks!==this.levelLimits().maxMacroblocks||xx.fps!==this.encodeFps()}targetSize(){var xx;return function(xx,Ex,Hx){const Kx=Ex.width*Ex.height<xx.width*xx.height?Ex:xx;let rx=wx(Math.max(Kx.width,64)),vx=wx(Math.max(Kx.height,64));if(Dx({width:rx,height:vx})>Hx){const xx=rx,Ex=vx;for(rx=wx(rx*Math.sqrt(16*Hx*16/(rx*vx))),vx=wx(rx*Ex/xx);Dx({width:rx,height:vx})>Hx;)rx-=2,vx=wx(rx*Ex/xx)}return{width:rx,height:vx}}(this.cssSize,null!==(xx=this.backingSize)&&void 0!==xx?xx:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||nx(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const xx=performance.now(),Ex=this.encodeFps(),Hx=this.targetSize(),{maxMacroblocks:Kx}=this.levelLimits(),rx=Kx/this.config.maxMacroblocks,vx=function(xx){const Ex={width:xx.width,height:xx.height,bitrate:xx.bitrate,framerate:xx.maxFps},Hx=[],Kx=[xx.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],rx=xx.preferQualityLatency?Ix:Vx;for(const vx of Kx)for(const xx of qx)for(const Kx of gx)for(const Bx of rx)Hx.push({config:{...Ex,codec:xx,hardwareAcceleration:vx,bitrateMode:Kx,latencyMode:Bx,avc:{format:"avc"}},containerCodec:"avc"});return Hx.push({config:{...Ex,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),Hx}({...Hx,bitrate:Math.round(Fx(this.config,Hx,rx)*Ex/this.config.maxFps),maxFps:Ex,...this.encoderPreference});let Bx=null,ox=0;for(let px=this.firstViableCandidate;px<vx.length&&null===Bx;px++){const xx=await VideoEncoder.isConfigSupported(vx[px].config).catch((xx=>(console.warn("VideoEncoder.isConfigSupported threw.",vx[px].config,xx),null)));null!==xx&&void 0!==xx&&xx.supported&&(Bx=vx[px],ox=px,this.firstViableCandidate=px)}if(null===Bx)return void this.markUnavailable(`No supported encoder config at ${Hx.width}x${Hx.height}`);const fx=new VideoEncoder({output:(xx,Ex)=>{this.onEncoderOutput(xx,Ex,cx)},error:xx=>{this.failEncoder(cx,xx.message)}}),cx={encoder:fx,candidates:vx,candidateIndex:ox,candidate:Bx,size:Hx,fps:Ex,maxMacroblocks:Kx,sentMismatchedFrame:!1};this.active=cx,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=qv(this.rebuildDueMs,xx)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{fx.configure(Bx.config)}catch(Tx){return void this.failEncoder(cx,Tx instanceof Error?Tx.message:String(Tx))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return bx(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(xx,Ex){console.error("Session replay encoder failed.",xx.candidate.config,Ex),this.active===xx&&(this.active=null,"closed"!==xx.encoder.state&&xx.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(xx,Ex,Hx){var Kx;let rx=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const vx=null===(Kx=xx[Ex])||void 0===Kx?void 0:Kx.config.hardwareAcceleration;if(!("prefer-hardware"===vx&&Hx||"no-preference"!==vx&&rx))return Ex+1;for(let Bx=Ex+1;Bx<xx.length;Bx++)if(xx[Bx].config.hardwareAcceleration!==vx)return Bx;return xx.length}(xx.candidates,xx.candidateIndex,xx.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${Ex}`))}stopVideo(xx){if(this.unavailable)return;const Ex=this.active;this.active=null,null!==Ex&&"closed"!==Ex.encoder.state&&Ex.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(xx)}markUnavailable(xx){console.warn(`Session replay video stopped: ${xx}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:xx})}))}maybePostStats(xx){var Ex,Hx,Kx,rx;const vx=xx-this.statsWindowStartMs;if(vx<5e3)return;const Bx=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:vx,qualityLevel:this.quality.getLevelIndex(),codec:null!==(Ex=null===Bx||void 0===Bx?void 0:Bx.candidate.config.codec)&&void 0!==Ex?Ex:null,hardwareAcceleration:null!==(Hx=null===Bx||void 0===Bx?void 0:Bx.candidate.config.hardwareAcceleration)&&void 0!==Hx?Hx:null,encodeWidth:null!==(Kx=null===Bx||void 0===Bx?void 0:Bx.size.width)&&void 0!==Kx?Kx:0,encodeHeight:null!==(rx=null===Bx||void 0===Bx?void 0:Bx.size.height)&&void 0!==rx?rx:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=xx}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let Vv=null,Iv=null,lv=0;function yv(xx){let Ex=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(xx,{transfer:Ex})}self.onmessage=xx=>{const Ex=xx.data;if("stillsInit"!==Ex.type)if(null===Iv)switch(Ex.type){case"init":Vv=new gv(Ex.videoConfig,Ex.partPlan,Ex.cssSize,yv,Ex.encoderPreference,Ex.journalRecordingId&&Rx.supported?{recordingId:Ex.journalRecordingId,journal:new Rx}:null);break;case"frame":if(null===Vv){console.warn("Session replay video worker got a frame before its pipeline started"),Ex.image.close();break}!function(xx,Ex,Hx,Kx,rx){if(Ex instanceof VideoFrame)return void xx.handleFrame(Ex,Kx,rx);let vx;try{vx=new VideoFrame(Ex,{timestamp:Hx})}catch(Bx){return 0===lv++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",Bx),void(30===lv&&xx.stopVideo(`Bitmap frames keep failing: ${Bx instanceof Error?Bx.message:String(Bx)}`))}finally{Ex.close()}lv=0,xx.handleFrame(vx,Kx,rx)}(Vv,Ex.image,Ex.timestampUs,Ex.KB,Ex.captureFps);break;case"resize":Vv.resize(Ex.cssSize);break;case"health":Vv.updateHealth(Ex.gameFps,Ex.pingMs);break;case"hidden":Vv.setHidden(Ex.hidden);break;case"flush":Vv.flushSegment();break;case"cut":Vv.cutAtNextFrame();break;case"gameJoined":Vv.gameJoined()}else!function(xx,Ex){switch(Ex.type){case"frame":Ex.image instanceof ImageBitmap?xx.handleFrame(Ex.image,Ex.timestampUs,Ex.captureFps):Ex.image.close();break;case"hidden":xx.setHidden(Ex.hidden);break;case"flush":case"cut":case"gameJoined":xx.flush()}}(Iv,Ex);else Iv=new jx(Ex.plan,yv)}})();', "Worker", void 0, Hx.p + "sessionReplayVideo.worker.2cf436f3.worker.js")
    }

    function TE(xx) {
      return Math.max(2, 2 * Math.floor(xx / 2))
    }

    function pE(xx) {
      return Math.ceil(xx.width / 16) * Math.ceil(xx.height / 16)
    }
    class hE {
      constructor(xx) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / xx
      }
      setMaxFps(xx) {
        const Ex = 1e3 / xx;
        this.nextDueMs += Ex - this.intervalMs, this.intervalMs = Ex
      }
      shouldKeep(xx) {
        return !(xx < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = xx - this.nextDueMs > this.intervalMs ? xx + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class PE {
      constructor(xx, Ex, Hx) {
        this.budgetMsPerSecond = xx, this.minFps = Ex, this.smoothedCostMs = Hx
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(xx) {
        const Ex = this.paused ? .5 : .05;
        this.smoothedCostMs += (xx - this.smoothedCostMs) * Ex
      }
      maxFps(xx) {
        return this.paused ? .1 : Math.min(xx, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class ZE {
      static isSupported() {
        const xx = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== xx && "requestFrame" in xx.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(xx, Ex, Hx) {
        this.onFrame = Ex, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = xx.captureStream(0);
        const Kx = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in Kx ? Kx : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Hx), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const xx of this.stream.getTracks()) xx.stop();
        this.video.srcObject = null
      }
    }
    class jE {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.worker = xx, this.grab = Kx, this.events = rx, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = Hx.msPerSecond, this.frameCostFloorMs = Hx.frameCostFloorMs, this.budget = new PE(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = Ex, this.captureFps = this.budgetedFps(), this.frameLimiter = new hE(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(xx) {
        if (this.stop(), this.render = xx, "stream" === this.grab.path) {
          const Ex = new ZE(xx.canvas, (xx => {
            this.onStreamFrame(xx)
          }), (xx => {
            this.stream === Ex && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${xx instanceof Error?xx.message:String(xx)}`))
          }));
          this.stream = Ex
        }
      }
      stop() {
        var xx;
        this.render = null, this.pendingGrab = null, null === (xx = this.stream) || void 0 === xx || xx.close(), this.stream = null
      }
      setMaxFps(xx) {
        this.wantedFps = xx, this.applyFps()
      }
      onAfterRender() {
        const xx = performance.timeOrigin + performance.now(),
          Ex = this.render;
        if (null === Ex) return;
        const Hx = performance.now();
        if (null !== this.pendingGrab) {
          if (Hx - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(xx)) return;
        const Kx = {
          startMs: Hx,
          timestampUs: Math.round(1e3 * xx),
          KB: {
            width: Ex.canvas.width,
            height: Ex.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, Kx) : "bitmap" === this.grab.path ? this.grabBitmap(Ex.canvas, Kx) : this.grabVideoFrame(Ex.canvas, Kx)
      }
      requestStreamFrame(xx, Ex) {
        this.pendingGrab = Ex;
        try {
          xx.request()
        } catch (Hx) {
          return this.pendingGrab = null, void this.grabFailed(Hx)
        }
        Ex.syncMs = performance.now() - Ex.startMs
      }
      grabVideoFrame(xx, Ex) {
        let Hx;
        try {
          Hx = new VideoFrame(xx, {
            timestamp: Ex.timestampUs
          })
        } catch (Kx) {
          return void this.grabFailed(Kx)
        }
        this.deliver(Hx, Ex), this.recordCost(Math.max(2 * (performance.now() - Ex.startMs), this.frameCostFloorMs))
      }
      grabBitmap(xx, Ex) {
        const Hx = this.grab.cssSize(),
          Kx = function(xx, Ex, Hx) {
            const Kx = Ex.width * Ex.height < xx.width * xx.height ? Ex : xx;
            let rx = TE(Math.max(Kx.width, 64)),
              vx = TE(Math.max(Kx.height, 64));
            if (pE({
                width: rx,
                height: vx
              }) > Hx) {
              const xx = rx,
                Ex = vx;
              for (rx = TE(rx * Math.sqrt(16 * Hx * 16 / (rx * vx))), vx = TE(rx * Ex / xx); pE({
                  width: rx,
                  height: vx
                }) > Hx;) rx -= 2, vx = TE(rx * Ex / xx)
            }
            return {
              width: rx,
              height: vx
            }
          }(0 === Hx.width ? Ex.KB : Hx, Ex.KB, this.grab.maxMacroblocks);
        this.pendingGrab = Ex, createImageBitmap(xx, {
          resizeWidth: Kx.width,
          resizeHeight: Kx.height,
          resizeQuality: "low"
        }).then((xx => {
          this.pendingGrab === Ex ? (this.pendingGrab = null, this.deliverMeasured(xx, Ex)) : xx.close()
        }), (xx => {
          this.pendingGrab === Ex && (this.pendingGrab = null, this.grabFailed(xx))
        })), Ex.syncMs = performance.now() - Ex.startMs
      }
      onStreamFrame(xx) {
        const Ex = this.pendingGrab;
        if (null === Ex) return;
        this.pendingGrab = null;
        const Hx = performance.now();
        let Kx;
        try {
          Kx = new VideoFrame(xx, {
            timestamp: Ex.timestampUs
          })
        } catch (rx) {
          return void this.grabFailed(rx)
        }
        Ex.syncMs += performance.now() - Hx, this.deliverMeasured(Kx, Ex)
      }
      deliverMeasured(xx, Ex) {
        const Hx = performance.now();
        this.deliver(xx, Ex), this.recordCost(Math.max(Ex.syncMs + performance.now() - Hx, this.frameCostFloorMs))
      }
      deliver(xx, Ex) {
        const Hx = {
          type: "frame",
          image: xx,
          timestampUs: Ex.timestampUs,
          KB: Ex.KB,
          captureFps: Ex.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(Hx, [xx])
        } catch (Kx) {
          return xx.close(), void this.grabFailed(Kx)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(xx) {
        this.budget.record(xx), this.applyFps()
      }
      grabFailed(xx) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", xx);
        !(xx instanceof DOMException && "InvalidStateError" === xx.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${xx instanceof Error?xx.message:String(xx)}`))
      }
      applyFps() {
        const xx = this.budgetedFps();
        if (xx === this.captureFps) return;
        this.captureFps = xx, this.frameLimiter.setMaxFps(xx);
        const Ex = this.budgetMsPerSecond > 0 && this.budget.paused;
        Ex !== this.paused && (this.paused = Ex, this.events.pausedChanged(Ex, this.budget.averageCostMs), Ex && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var YE = Hx(1520);
    class SE {
      constructor(xx) {
        this.events = xx, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var xx;
        const Ex = (0, YE.W)().gameRender();
        if (null === Ex || Ex.canvas === this.canvas) return Ex;
        const Hx = null !== this.canvas;
        return this.canvas = Ex.canvas, this.observe(Ex.canvas, null !== (xx = Ex.contextEvents) && void 0 !== xx ? xx : Ex.canvas), Hx ? this.events.onCanvasSwapped(Ex) : this.events.onFirstCanvas(Ex), Ex
      }
      stop() {
        var xx, Ex;
        null === (xx = this.resizeObserver) || void 0 === xx || xx.disconnect(), null === (Ex = this.listeners) || void 0 === Ex || Ex.abort()
      }
      observe(xx, Ex) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: Hx
        } = this.listeners;
        Ex.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: Hx
        }), Ex.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: Hx
        });
        const Kx = xx.getBoundingClientRect();
        this.size = {
          width: Math.round(Kx.width),
          height: Math.round(Kx.height)
        }, this.resizeObserver = new ResizeObserver((xx => {
          const Ex = xx[xx.length - 1].contentRect,
            Hx = {
              width: Math.round(Ex.width),
              height: Math.round(Ex.height)
            };
          0 !== Hx.width && 0 !== Hx.height && (this.size = Hx, this.events.onResized(Hx))
        })), this.resizeObserver.observe(xx)
      }
    }
    const dE = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      GE = 12e4;
    class uE extends Error {
      constructor(xx, Ex) {
        super(Ex), this.reason = xx
      }
    }
    class aE {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.access = xx, this.uploadToken = Ex, this.transport = Hx, this.callbacks = Kx, this.options = rx, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(xx) {
        return this.segments.has(xx)
      }
      open(xx, Ex) {
        this.segments.set(xx, {
          journalId: xx,
          sequence: Ex,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(xx, Ex) {
        const Hx = this.segments.get(xx);
        if (void 0 !== Hx) {
          Hx.parts.push(Ex), Hx.bytes += Ex.bytes.byteLength, !Hx.cut && null === Hx.totalParts && Hx.bytes > this.options.maxHeldBytes / 2 && (Hx.cut = !0, this.callbacks.cut());
          for (const xx of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(xx, "byteCap"), this.downUntilMs = this.options.nowMs() + GE
          }
          this.pump()
        }
      }
      close(xx, Ex) {
        const Hx = this.segments.get(xx);
        void 0 !== Hx && (Hx.totalParts = Ex, this.pump())
      }
      forget(xx) {
        this.segments.delete(xx)
      }
      releaseAll() {
        for (const xx of this.segments.values()) xx.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: xx.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let xx = 0;
        for (const Ex of this.segments.values()) xx += Ex.bytes;
        return xx
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let Ex = this.nextWork(); null !== Ex; Ex = this.nextWork()) try {
            await this.advance(Ex)
          } catch (xx) {
            const Hx = xx instanceof uE ? xx.reason : "unreachable",
              Kx = "unreachable" === Hx || "refused" === Hx;
            console.warn(`Session replay part joiner failed on video segment ${Ex.sequence}; uploading ${Kx?"every held segment":"it"} straight to storage.`, xx), "unreachable" === Hx && (this.downUntilMs = this.options.nowMs() + GE);
            for (const rx of Kx ? [...this.segments.values()] : [Ex]) this.handBack(rx, Hx)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const xx of this.segments.values())
          if (xx.sentParts < xx.parts.length || xx.totalParts === xx.parts.length) return xx;
        return null
      }
      async advance(xx) {
        if (xx.sentParts < xx.parts.length) return this.expectHeld(await this.sendPart(xx, xx.parts[xx.sentParts])), void xx.sentParts++;
        for (let Ex = 0; this.owns(xx.journalId); Ex++) {
          const Hx = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: xx.sequence,
            parts: xx.parts.length
          })));
          if (!this.owns(xx.journalId)) return;
          if ("stored" === Hx.outcome && Hx.stored.parts === xx.parts.length) return this.segments.delete(xx.journalId), void this.callbacks.stored(xx.journalId, xx.sequence, Hx.stored);
          if ("missing" !== Hx.outcome || Ex >= 2) throw this.failure(Hx);
          for (const Ex of Hx.parts) {
            if (!this.owns(xx.journalId)) return;
            const Hx = xx.parts[Ex];
            if (void 0 === Hx) throw new uE("missing", `the joiner asked for part ${Ex} of ${xx.parts.length}`);
            this.expectHeld(await this.sendPart(xx, Hx))
          }
        }
      }
      sendPart(xx, Ex) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: xx.sequence,
          index: Ex.index,
          meta: {
            ...Ex.meta,
            startMs: Math.round(Ex.meta.startMs),
            endMs: Math.round(Ex.meta.endMs)
          },
          completeUntilUs: Ex.completeUntilUs
        }, Ex.bytes)))
      }
      expectHeld(xx) {
        if ("buffered" !== xx.outcome) throw this.failure(xx)
      }
      failure(xx) {
        if ("refused" === xx.outcome) return this.refused = !0, new uE("refused", `refused: ${xx.reason}`);
        const Ex = "stored" === xx.outcome ? "shortStored" : "missing" === xx.outcome ? "missing" : "closed";
        return new uE(Ex, `answered ${xx.outcome}`)
      }
      async request(xx) {
        for (let Hx = 1;; Hx++) {
          try {
            return await xx()
          } catch (Ex) {
            if (Hx >= 3) throw Ex
          }
          await this.options.wait(1e3 * 2 ** (Hx - 1))
        }
      }
      handBack(xx, Ex) {
        this.segments.delete(xx.journalId) && (this.stats.handBacks[Ex]++, this.callbacks.handBack(xx.journalId, xx.sequence, xx.parts, xx.totalParts))
      }
    }
    const RE = Xx.e;
    class tE {
      constructor(xx, Ex, Hx, Kx) {
        let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = xx, this.uploadToken = Ex, this.nextTelemetrySequence = Hx, this.queuedDomAfter = Kx, this.nowMs = rx, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(xx, Ex, Hx, Kx, rx) {
        const vx = this.segment(xx, Ex, Hx, Kx);
        if (void 0 === rx) return void this.request(vx, 0);
        const Bx = rx.then((() => {
          this.stopped || this.segments.get(bE(xx, Ex)) !== vx || vx.requested || this.request(vx, 0), this.videoDue === Bx && (this.videoDue = null)
        }));
        this.videoDue = Bx
      }
      async takeDom(xx) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, xx);
        const Ex = this.dom;
        if ((null === Ex || void 0 === Ex ? void 0 : Ex.sequence) !== xx) return;
        this.dom = null;
        const Hx = await Ex.upload;
        return void 0 !== Hx && AE(Hx, this.nowMs()) ? Hx.upload : void 0
      }
      async get(xx, Ex, Hx, Kx, rx) {
        const vx = this.segment(xx, Ex, Hx, rx),
          Bx = vx.requests.find((xx => Kx >= xx.first && Kx < xx.end));
        if (void 0 === this.valid(vx, Kx) && void 0 !== Bx) {
          const xx = await Bx.answer.catch((() => null));
          if (null !== xx && "rejected" in xx) return xx
        }
        let ox = this.valid(vx, Kx);
        if (void 0 === ox) {
          const xx = await this.request(vx, Kx).answer;
          if ("rejected" in xx) return xx;
          ox = xx[0]
        }
        return ox
      }
      takeTelemetry(xx) {
        const Ex = this.telemetry;
        if ((null === Ex || void 0 === Ex ? void 0 : Ex.sequence) === xx) return this.telemetry = null, AE(Ex.held, this.nowMs()) ? Ex.held.target : void 0
      }
      peek(xx, Ex, Hx) {
        const Kx = this.segments.get(bE(xx, Ex));
        return void 0 === Kx ? void 0 : this.valid(Kx, Hx)
      }
      expire(xx, Ex, Hx) {
        const Kx = this.segments.get(bE(xx, Ex)),
          rx = null === Kx || void 0 === Kx ? void 0 : Kx.held.get(Hx);
        if (void 0 !== Kx && void 0 !== rx)
          for (const [vx, Bx] of Kx.held) Bx.expiresAtMs <= rx.expiresAtMs && Kx.held.delete(vx)
      }
      stop() {
        this.stopped = !0
      }
      forget(xx, Ex) {
        this.segments.delete(bE(xx, Ex))
      }
      segment(xx, Ex, Hx, Kx) {
        const rx = bE(xx, Ex);
        let vx = this.segments.get(rx);
        return void 0 === vx && (vx = {
          kind: xx,
          sequence: Ex,
          contentType: Hx,
          slots: Kx,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(rx, vx)), vx
      }
      valid(xx, Ex) {
        const Hx = xx.held.get(Ex);
        return void 0 !== Hx && AE(Hx, this.nowMs()) ? Hx.target : void 0
      }
      telemetryToAskFor() {
        const xx = this.nextTelemetrySequence(),
          Ex = this.telemetry;
        return this.telemetryAsked === xx || null !== Ex && Ex.sequence === xx && AE(Ex.held, this.nowMs()) ? null : xx
      }
      domToAskFor() {
        var xx;
        const Ex = this.queuedDomAfter(this.domTaken);
        return null === Ex || Ex.sequence === (null === (xx = this.dom) || void 0 === xx ? void 0 : xx.sequence) ? null : Ex
      }
      request(xx, Ex) {
        const Hx = Ex < xx.slots.count ? xx.slots.count : Ex + 1,
          Kx = this.nowMs();
        xx.requested = !0;
        const rx = "video" === xx.kind ? this.telemetryToAskFor() : null;
        null !== rx && (this.telemetryAsked = rx);
        const vx = "video" === xx.kind ? this.domToAskFor() : null,
          Bx = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: xx.kind,
            sequence: xx.sequence,
            contentType: xx.contentType,
            parts: {
              first: Ex,
              count: Hx - Ex,
              maxBytes: xx.slots.maxBytes
            },
            ...null === rx ? {} : {
              nextTelemetry: {
                sequence: rx,
                maxBytes: RE
              }
            },
            ...null === vx ? {} : {
              dom: vx
            }
          });
        if (null !== vx) {
          const xx = Bx.then((xx => {
            if ("rejected" in xx || void 0 === xx.domUpload) return;
            const {
              expiresInSecs: Ex,
              ...Hx
            } = xx.domUpload;
            return {
              upload: Hx,
              expiresAtMs: Kx + 1e3 * Ex
            }
          }), (() => {
            var xx;
            (null === (xx = this.dom) || void 0 === xx ? void 0 : xx.sequence) === vx.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: vx.sequence,
            upload: xx
          }
        }
        const ox = Bx.then((Hx => {
            var vx, Bx;
            if ("rejected" in Hx) return Hx;
            const ox = Kx + 1e3 * Hx.expiresInSecs;
            Hx.targets.forEach(((Hx, Kx) => {
              xx.held.set(Ex + Kx, {
                target: Hx,
                expiresAtMs: ox
              })
            }));
            return null !== rx && rx >= this.nextTelemetrySequence() && (null !== (vx = null === (Bx = this.telemetry) || void 0 === Bx ? void 0 : Bx.sequence) && void 0 !== vx ? vx : -1) <= rx && void 0 !== Hx.telemetryTarget && (this.telemetry = {
              sequence: rx,
              held: {
                target: Hx.telemetryTarget,
                expiresAtMs: ox
              }
            }), Hx.targets
          })),
          fx = {
            first: Ex,
            end: Hx,
            answer: ox
          };
        xx.requests.push(fx);
        const cx = () => {
          xx.requests.splice(xx.requests.indexOf(fx), 1), null !== rx && this.telemetryAsked === rx && (this.telemetryAsked = null)
        };
        return ox.then(cx, cx), fx
      }
    }

    function AE(xx, Ex) {
      return xx.expiresAtMs - 6e4 > Ex
    }

    function bE(xx, Ex) {
      return `${xx}:${Ex}`
    }
    const QE = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function nE(xx) {
      return new Promise((Ex => {
        const Hx = () => {
            clearTimeout(Kx), window.removeEventListener("online", Hx), Ex()
          },
          Kx = setTimeout(Hx, xx);
        window.addEventListener("online", Hx)
      }))
    }
    const wE = ["video", "dom"],
      DE = "video",
      FE = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      XE = "an earlier part of its segment was dropped",
      qE = new Set([403, 408, 409, 429]),
      gE = new Set(["RequestTimeout", "IncompleteBody"]);
    class VE {
      constructor(xx, Ex, Hx, Kx) {
        this.transport = xx, this.uploadToken = Ex, this.options = Hx, this.callbacks = Kx, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new tE(xx, Ex, (() => {
          var xx;
          return null !== (xx = this.nextSequence.get("telemetry")) && void 0 !== xx ? xx : 0
        }), (xx => {
          const Ex = this.queue.find((Ex => "dom" === Ex.kind && Ex.sequence > xx));
          return void 0 === Ex ? null : {
            sequence: Ex.sequence,
            byteLength: Ex.bytes.byteLength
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
        return this.queue.map((xx => {
          let {
            kind: Ex,
            sequence: Hx,
            meta: Kx
          } = xx;
          return {
            kind: Ex,
            sequence: Hx,
            meta: Kx
          }
        }))
      }
      openSegment(xx, Ex, Hx, Kx) {
        const rx = this.takeSequence(xx);
        return this.prefetchTargets(xx, rx, Ex, Hx, Kx), rx
      }
      prefetchTargets(xx, Ex, Hx, Kx, rx) {
        this.stopped || this.targets.prefetch(xx, Ex, Hx, Kx, rx)
      }
      peekTarget(xx, Ex, Hx) {
        return this.targets.peek(xx, Ex, Hx)
      }
      closeSegment(xx, Ex) {
        this.targets.forget(xx, Ex), xx === DE && this.brokenSegments.delete(Ex)
      }
      enqueue(xx) {
        var Ex, Hx, Kx;
        const rx = null !== (Ex = null !== (Hx = null === (Kx = xx.part) || void 0 === Kx ? void 0 : Kx.sequence) && void 0 !== Hx ? Hx : xx.sequence) && void 0 !== Ex ? Ex : null;
        if (this.stopped) return this.callbacks.onDropped(xx, "uploader stopped", rx), null;
        if (null !== rx && xx.kind === DE && this.brokenSegments.has(rx)) return this.callbacks.onDropped(xx, XE, rx), null;
        "still" === xx.kind && this.removeQueued(xx.kind);
        const vx = {
            ...xx,
            sequence: null !== rx && void 0 !== rx ? rx : this.takeSequence(xx.kind)
          },
          Bx = this.queue.findIndex(((Ex, Hx) => (Hx > 0 || !this.uploadInFlight) && FE[Ex.kind] > FE[xx.kind]));
        return this.queue.splice(-1 === Bx ? this.queue.length : Bx, 0, vx), this.queuedBytes += xx.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(vx) ? vx.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const xx of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= xx.bytes.byteLength, this.callbacks.onDropped(xx, "uploader stopped", xx.sequence)
      }
      takeSequence(xx) {
        var Ex;
        const Hx = null !== (Ex = this.nextSequence.get(xx)) && void 0 !== Ex ? Ex : 0;
        return this.nextSequence.set(xx, Hx + 1), Hx
      }
      removeQueued(xx) {
        for (let Ex = this.queue.length - 1; Ex >= (this.uploadInFlight ? 1 : 0); Ex--)
          if (this.queue[Ex].kind === xx) {
            const [xx] = this.queue.splice(Ex, 1);
            this.queuedBytes -= xx.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const xx of wE)
          for (const Ex of [!1, !0])
            for (let Hx = this.uploadInFlight ? 1 : 0; Hx < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const Kx = this.queue[Hx];
              if (Kx.kind !== xx || !0 === Kx.dropLast && !Ex) {
                Hx++;
                continue
              }
              const [rx] = this.queue.splice(Hx, 1);
              this.queuedBytes -= rx.bytes.byteLength, this.callbacks.onDropped(rx, "backlog over cap", rx.sequence), this.segmentBroken(rx)
            }
      }
      segmentBroken(xx) {
        if (void 0 !== xx.part && xx.kind === DE) {
          this.brokenSegments.add(xx.sequence);
          for (let Ex = this.queue.length - 1; Ex >= (this.uploadInFlight ? 1 : 0); Ex--) {
            const Hx = this.queue[Ex];
            Hx.kind === DE && void 0 !== Hx.part && Hx.sequence === xx.sequence && (this.queue.splice(Ex, 1), this.queuedBytes -= Hx.bytes.byteLength, this.callbacks.onDropped(Hx, XE, Hx.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const xx = this.queue[0];
            this.uploadInFlight = !0;
            const Ex = await this.upload(xx);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= xx.bytes.byteLength, "uploaded" !== Ex.type ? (this.callbacks.onDropped(xx, Ex.reason, xx.sequence), this.segmentBroken(xx), "refused" !== Ex.type || this.stopped || "telemetry" !== xx.kind || (console.warn(`Session replay uploads refused (${Ex.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(Ex.reason))) : this.callbacks.onUploaded(xx, xx.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(xx) {
        let Ex = null,
          Hx = 0;
        for (let rx = 1;; rx++) {
          try {
            if (null === Ex) {
              const Hx = await this.requestTarget(xx);
              if ("rejected" in Hx) {
                if (!Hx.retryable) return {
                  type: "refused",
                  reason: Hx.reason
                };
                throw new Error(`rejected for now: ${Hx.reason}`)
              }
              Ex = Hx
            }
            try {
              "put" === Ex.type ? await this.transport.put(Ex.url, xx.bytes, xx.contentType, Ex.ifNoneMatch) : await this.transport.post(Ex.target, xx.bytes, xx.contentType)
            } catch (Kx) {
              if (Kx instanceof sx.b && null !== Kx.status && Kx.status < 500 && !qE.has(Kx.status) && (null === Kx.storageCode || !gE.has(Kx.storageCode))) return console.warn(`Session replay ${xx.kind} segment ${xx.sequence} refused by storage:`, Kx), {
                type: "dropped",
                reason: Kx.message
              };
              throw Kx
            }
            return {
              type: "uploaded"
            }
          } catch (Kx) {
            const rx = Kx instanceof Error ? Kx.message : String(Kx),
              vx = void 0 === xx.part ? "" : ` part ${xx.part.index}`;
            if (console.warn(`Session replay ${xx.kind} segment ${xx.sequence}${vx} upload failed:`, Kx), Kx instanceof sx.b && (403 === Kx.status && (Ex = null, void 0 !== xx.part && this.targets.expire(xx.kind, xx.sequence, xx.part.index)), ++Hx >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: rx
            }
          }
          const vx = Math.min(3e4, this.options.baseBackoffMs * 2 ** (rx - 1));
          if (await this.options.wait(vx * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(xx) {
        const {
          part: Ex
        } = xx;
        if (void 0 !== Ex) {
          const Hx = await this.targets.get(xx.kind, xx.sequence, xx.contentType, Ex.index, Ex.slots);
          return "rejected" in Hx ? Hx : {
            type: "post",
            target: Hx
          }
        }
        const Hx = "dom" === xx.kind ? await this.targets.takeDom(xx.sequence) : void 0;
        if (void 0 !== Hx) return {
          type: "put",
          url: Hx.uploadUrl,
          ifNoneMatch: Hx.ifNoneMatch
        };
        const Kx = "telemetry" === xx.kind && xx.bytes.byteLength <= RE ? this.targets.takeTelemetry(xx.sequence) : void 0;
        if (void 0 !== Kx) return {
          type: "post",
          target: Kx
        };
        const rx = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: xx.kind,
          sequence: xx.sequence,
          contentType: xx.contentType,
          byteLength: xx.bytes.byteLength
        });
        return "rejected" in rx ? rx : {
          type: "put",
          url: rx.uploadUrl,
          ifNoneMatch: rx.ifNoneMatch
        }
      }
    }

    function IE(xx) {
      return 8 + xx
    }
    class lE {
      constructor(xx, Ex, Hx, Kx, rx) {
        let vx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = xx, this.slots = Ex, this.manifest = Hx, this.journal = Kx, this.cut = rx, this.joiner = vx, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(xx, Ex) {
        switch (xx.type) {
          case "videoSegmentOpened": {
            var Hx, Kx;
            if (null !== (Hx = this.joiner) && void 0 !== Hx && Hx.accepting) {
              var rx;
              const Ex = this.uploader.takeSequence("video");
              this.joiner.open(xx.journalId, Ex), this.openJournalId = xx.journalId, null === (rx = this.journal) || void 0 === rx || rx.videoQueued(xx.journalId, Ex);
              break
            }
            const vx = this.uploader.openSegment("video", "video/mp4", this.slots, Ex);
            this.segments.set(xx.journalId, {
              sequence: vx,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = xx.journalId, null === (Kx = this.journal) || void 0 === Kx || Kx.videoQueued(xx.journalId, vx);
            break
          }
          case "videoPart": {
            var vx;
            if (null !== (vx = this.joiner) && void 0 !== vx && vx.owns(xx.journalId)) {
              const {
                index: Ex,
                bytes: Hx,
                meta: Kx,
                completeUntilUs: rx,
                completeUntilIndex: vx
              } = xx;
              this.joiner.addPart(xx.journalId, {
                index: Ex,
                bytes: Hx,
                meta: Kx,
                completeUntilUs: rx,
                completeUntilIndex: vx
              });
              break
            }
            const Ex = this.segments.get(xx.journalId);
            void 0 !== Ex && this.enqueuePart(xx.journalId, Ex.sequence, xx);
            break
          }
          case "videoSegmentClosed": {
            var Bx;
            if (null !== (Bx = this.joiner) && void 0 !== Bx && Bx.owns(xx.journalId)) {
              var ox;
              if (this.openJournalId === xx.journalId && (this.openJournalId = null), xx.parts > 0) this.joiner.close(xx.journalId, xx.parts);
              else this.joiner.forget(xx.journalId), null === (ox = this.journal) || void 0 === ox || ox.videoSettled(xx.journalId);
              break
            }
            const Ex = this.segments.get(xx.journalId);
            if (void 0 === Ex) break;
            Ex.totalParts = xx.parts, this.openJournalId === xx.journalId && (this.openJournalId = null), this.maybeDone(xx.journalId, Ex);
            break
          }
        }
      }
      joinedStored(xx, Ex, Hx) {
        this.manifest.setVideoSegment(Ex, Hx.meta, null), this.storedWhole.set(Ex, xx)
      }
      joinedHandedBack(xx, Ex, Hx, Kx) {
        const rx = {
          sequence: Ex,
          settledParts: 0,
          totalParts: Kx,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(xx, rx), this.uploader.prefetchTargets("video", Ex, "video/mp4", this.slots);
        for (const vx of Hx) this.enqueuePart(xx, Ex, vx)
      }
      enqueuePart(xx, Ex, Hx) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: Hx.bytes,
          meta: {
            type: "video",
            meta: Hx.meta,
            journalId: xx,
            index: Hx.index,
            completeUntilUs: Hx.completeUntilUs,
            completeUntilIndex: Hx.completeUntilIndex
          },
          part: {
            sequence: Ex,
            index: Hx.index,
            slots: this.slots
          }
        })
      }
      landed(xx, Ex) {
        if (null !== xx.completeUntilUs && xx.meta.endMs > xx.meta.startMs) {
          var Hx, Kx;
          const rx = this.segments.get(xx.journalId);
          void 0 !== rx && (rx.landedParts = xx.index + 1), this.manifest.setVideoSegment(Ex, xx.meta, xx.index + 1), null === (Hx = this.journal) || void 0 === Hx || Hx.videoPartLanded(xx.journalId, {
            partsLanded: xx.index + 1,
            completeUntilUs: xx.completeUntilUs,
            meta: xx.meta
          }, null !== (Kx = xx.completeUntilIndex) && void 0 !== Kx ? Kx : 0)
        }
        this.settled(xx)
      }
      dropped(xx) {
        this.settled(xx), xx.journalId === this.openJournalId && xx.journalId !== this.cutJournalId && (this.cutJournalId = xx.journalId, this.cut())
      }
      listed(xx, Ex) {
        if (null !== Ex)
          for (const [Kx, rx] of this.segments) rx.sequence === xx && (rx.listedParts = Math.max(rx.listedParts, Ex), this.maybeDone(Kx, rx));
        else {
          const Ex = this.storedWhole.get(xx);
          var Hx;
          void 0 !== Ex && (this.storedWhole.delete(xx), null === (Hx = this.journal) || void 0 === Hx || Hx.videoSettled(Ex))
        }
      }
      settled(xx) {
        const Ex = this.segments.get(xx.journalId);
        void 0 !== Ex && (Ex.settledParts++, this.maybeDone(xx.journalId, Ex))
      }
      maybeDone(xx, Ex) {
        if (null === Ex.totalParts || Ex.settledParts < Ex.totalParts) return;
        const Hx = Ex.listedParts >= Ex.landedParts;
        var Kx, rx;
        Ex.uploaded || (Ex.uploaded = !0, this.uploader.closeSegment("video", Ex.sequence), Hx || null === (Kx = this.journal) || void 0 === Kx || Kx.videoUploaded(xx));
        Hx && (this.segments.delete(xx), null === (rx = this.journal) || void 0 === rx || rx.videoSettled(xx))
      }
    }
    var yE = Hx(5531),
      UE = Hx(6689),
      kE = Hx(6665);
    const ME = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (JE = 64, eE = Qx.i, 9 + JE * IE(eE))
    };
    var JE, eE;
    const mE = {
        msPerSecond: vx.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: vx.desktop.captureFrameCostFloorMs
      },
      LE = {
        count: 1,
        maxBytes: ME.maxBytes
      };
    class OE {
      constructor(xx, Ex) {
        this.deps = xx, this.videoStatus = Ex, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new SE({
          onFirstCanvas: xx => {
            void 0 === xx.noVideo ? this.attachToCanvas(xx) : (0, UE.o)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = xx.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: xx => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== xx.noVideo ? this.videoUnavailable(xx.noVideo) : null !== this.capture && (this.capture.start(xx), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: xx => {
            this.postToWorker({
              type: "resize",
              cssSize: xx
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
      attachToCanvas(xx) {
        const Ex = this.deps.videoConfig;
        let Hx = null,
          Kx = "video";
        if ("recorded_stills" === this.videoStatus ? (Hx = () => {
            this.startStills(xx)
          }, Kx = "stills") : "no_game" === this.videoStatus && null !== Ex && (Hx = () => {
            this.startVideo(xx, Ex), this.setVideoStatus("not_filmed", null)
          }), null !== Hx) try {
          Hx()
        } catch (rx) {
          console.warn(`Session replay couldn't start its ${Kx}; recording DOM and events without it.`, rx), this.videoUnavailable(`${Kx} couldn't start: ${rx instanceof Error?rx.message:String(rx)}`)
        }
      }
      startVideo(xx, Ex) {
        var Hx, Kx, rx;
        const vx = new cE,
          Bx = (0, Qx.n)(Ex),
          ox = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          fx = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => cx), ox),
          cx = new lE(this.deps.uploader, Bx, this.deps.manifest, this.deps.journal, ox, fx);
        this.beginCapture(vx, cx), this.joiner = fx, this.deps.debug.joiner = null !== (Hx = null === fx || void 0 === fx ? void 0 : fx.stats) && void 0 !== Hx ? Hx : null;
        const Tx = (0, Mx.getOperatingSystem)(),
          px = (0, kx.e)();
        this.postToWorker({
          type: "init",
          videoConfig: Ex,
          partPlan: {
            ...Bx,
            partDurationMs: Ex.partDurationMs,
            keyframeIntervalMs: Ex.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: Ex.softwareEncoderPlatforms.includes(Tx),
            preferQualityLatency: "ios" === Tx
          },
          journalRecordingId: null !== (Kx = null === (rx = this.deps.journal) || void 0 === rx ? void 0 : rx.recordingId) && void 0 !== Kx ? Kx : null
        });
        const hx = function(xx, Ex, Hx, Kx) {
          const rx = Kx && xx.streamGrabEngines.includes(Hx) ? "stream" : xx.videoFrameGrabPlatforms.includes(Ex) ? "videoFrame" : "bitmap";
          return {
            path: rx,
            frameCostFloorMs: Math.max(xx.captureFrameCostFloorMs, "stream" === rx ? 2.5 : 0, "ios" === Ex ? 3.5 : 0)
          }
        }(Ex, Tx, px, ZE.isSupported() && !xx.renderer.endsWith("webgpu"));
        this.capture = new jE(vx, Ex.maxFps, {
          msPerSecond: Ex.captureBudgetMsPerSecond,
          frameCostFloorMs: hx.frameCostFloorMs
        }, {
          path: hx.path,
          maxMacroblocks: Ex.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: xx => {
            this.endVideo(), this.videoStopped("stopped_error", xx)
          },
          pausedChanged: kE.h
        }), this.capture.start(xx)
      }
      startStills(xx) {
        const Ex = new cE,
          Hx = new lE(this.deps.uploader, LE, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(Ex, Hx), this.postToWorker({
          type: "stillsInit",
          plan: ME
        }), this.capture = new jE(Ex, 2, mE, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: xx => {
            this.endVideo(), this.videoStopped("stopped_error", xx)
          },
          pausedChanged: kE.h
        }), this.capture.start(xx)
      }
      beginCapture(xx, Ex) {
        xx.onmessage = xx => {
          this.onWorkerMessage(xx.data, Ex)
        }, xx.onerror = Ex => {
          console.error("Session replay video worker error.", Ex.message), this.worker === xx && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${Ex.message||"it didn't load"}`))
        }, this.worker = xx, this.uploads = Ex, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(xx, Ex, Hx) {
        return new aE(xx, this.deps.recording.uploadToken, new EE(xx.url), {
          stored: (xx, Hx, Kx) => {
            Ex().joinedStored(xx, Hx, Kx), this.deps.pageExit.segmentLanded()
          },
          handBack: (xx, Hx, Kx, rx) => {
            Ex().joinedHandedBack(xx, Hx, Kx, rx)
          },
          cut: Hx
        }, {
          wait: nE,
          nowMs: Date.now,
          maxHeldBytes: dE[this.deps.platformType]
        })
      }
      onWorkerMessage(xx, Ex) {
        var Hx, Kx, rx, vx;
        switch (xx.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), Ex.onWorkerMessage(xx, "videoSegmentOpened" === xx.type ? null === (Hx = this.deps.dom()) || void 0 === Hx ? void 0 : Hx.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(xx, document.hidden);
            break;
          case "stats":
            rx = this.deps.debug, vx = xx.stats, rx.workerStats.push(vx), rx.workerStats.length > 120 && rx.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(xx.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = xx.level, null === (Kx = this.capture) || void 0 === Kx || Kx.setMaxFps(xx.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, wx.d)(),
              level: xx.level,
              maxFps: xx.maxFps,
              reason: xx.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${xx.level} (${xx.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(xx.reason)
        }
      }
      videoUnavailable(xx) {
        var Ex, Hx;
        null === (Ex = this.capture) || void 0 === Ex || Ex.stop(), this.capture = null, null === (Hx = this.worker) || void 0 === Hx || Hx.terminate(), this.worker = null, this.videoStopped("stopped_error", xx)
      }
      videoStopped(xx, Ex) {
        (0, UE.o)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = Ex, "stopped_error" === xx && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(xx, Ex))
      }
      setVideoStatus(xx, Ex) {
        this.videoStatus = xx, (0, UE.o)(xx) || (0, yE.m)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, kE.k)(xx, Ex)
      }
      maybeLogStats(xx) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const Ex = Math.round(1e3 * xx.encodedFrames / xx.windowMs);
        console.warn(`Session replay stats: ${Ex} fps encoded, ${xx.encodeWidth}x${xx.encodeHeight} ${xx.hardwareAcceleration}`)
      }
      onCellular() {
        (0, UE.o)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var xx;
        null === (xx = this.capture) || void 0 === xx || xx.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const Ex = this.worker;
        this.worker = null, setTimeout((() => {
          null === Ex || void 0 === Ex || Ex.terminate()
        }), 15e3)
      }
      postToWorker(xx) {
        var Ex;
        null === (Ex = this.worker) || void 0 === Ex || Ex.postMessage(xx)
      }
    }
    const WE = 3 * Xx.e / 4,
      iE = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var zE = Hx(41091);
    const NE = {
        count: 1,
        maxBytes: Qx.i
      },
      CE = "image/jpeg";
    class sE {
      constructor(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Xx.i;
        this.uploader = xx, this.manifest = Ex, this.relay = Hx, this.keepalive = Kx, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(xx, Ex) {
        let {
          bytes: Hx,
          small: Kx,
          atMs: rx
        } = xx;
        const vx = Hx.byteLength <= NE.maxBytes ? Hx : Kx;
        null !== vx && (this.latest = {
          bytes: vx,
          small: Kx,
          atMs: rx
        }, Ex && this.upload())
      }
      upload() {
        var xx, Ex;
        const Hx = this.latest;
        if (this.stopped || null === Hx || Hx.atMs <= (null !== (xx = null === (Ex = this.queued) || void 0 === Ex ? void 0 : Ex.atMs) && void 0 !== xx ? xx : -1 / 0)) return;
        const Kx = this.takeSequence();
        this.queued = {
          atMs: Hx.atMs,
          sequence: Kx
        }, this.uploader.enqueue({
          kind: "still",
          contentType: CE,
          bytes: Hx.bytes,
          meta: {
            type: "still",
            atMs: Hx.atMs,
            sequence: Kx
          },
          part: {
            sequence: Kx,
            index: 0,
            slots: NE
          }
        })
      }
      landed(xx) {
        this.manifest.setStill(xx.atMs, xx.sequence), this.uploader.closeSegment("still", xx.sequence)
      }
      dropped(xx) {
        this.uploader.closeSegment("still", xx.sequence)
      }
      beacon() {
        var xx, Ex, Hx, Kx;
        const rx = this.latest;
        if (this.stopped || null === rx || rx.atMs <= (null !== (xx = null === (Ex = this.manifest.contents.still) || void 0 === Ex ? void 0 : Ex.atMs) && void 0 !== xx ? xx : -1 / 0)) return;
        const vx = (null === (Hx = this.queued) || void 0 === Hx ? void 0 : Hx.atMs) === rx.atMs ? this.queued : null;
        if (null !== vx && this.keepalive.isInFlight(CE)) return void this.manifest.setStill(rx.atMs, vx.sequence);
        const Bx = null !== (Kx = null === vx || void 0 === vx ? void 0 : vx.sequence) && void 0 !== Kx ? Kx : this.nextSequence,
          ox = this.uploader.peekTarget("still", Bx, 0);
        if (void 0 !== ox)
          for (const fx of [rx.bytes, rx.small])
            if (null !== fx && this.sendBeacon(ox, fx)) return null === vx && this.takeSequence(), void this.manifest.setStill(rx.atMs, Bx)
      }
      sendBeacon(xx, Ex) {
        var Hx, Kx;
        const rx = null !== (Hx = null === (Kx = this.relay) || void 0 === Kx ? void 0 : Kx.beacon({
          method: "POST",
          url: xx.url,
          fields: xx.fields
        }, Ex, CE, this.keepalive)) && void 0 !== Hx ? Hx : null;
        if (null !== rx) return rx;
        const {
          form: vx,
          byteLength: Bx
        } = (0, zE.j)(xx, Ex, CE);
        return this.keepalive.sendUploadBeacon(xx.url, vx, Bx)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const xx = this.nextSequence++;
        return this.prefetchNext(), xx
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, CE, NE)
      }
    }
    var xH = Hx(6676),
      EH = Hx(41099),
      HH = Hx(41107),
      KH = Hx(41123),
      rH = Hx(8898),
      vH = Hx(8905);

    function BH(xx) {
      return 50 * Math.floor(xx / 50)
    }
    class oH {
      constructor() {
        this.writer = new rH.b((0, wx.d)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(xx, Ex, Hx) {
        null !== xx && (this.setActionBits(xx.getActionBits(), (0, wx.d)()), this.setPointerLocked(xx.isPointerLocked(), (0, wx.d)()), this.unsubscribers.push(xx.onKey(((xx, Ex, Kx, rx, vx, Bx) => {
          const ox = (0, vH.d)(xx);
          vx || !Hx ? this.writer.writeKey(BH(Bx), ox, Ex, Kx, rx) : 0 !== ox && null === (0, vH.h)(xx) && this.writer.writeKey(BH(Bx), 0, Ex, Kx, rx)
        })), xx.onActions(((xx, Ex) => {
          this.setActionBits(xx, Ex)
        })), xx.onPointerLock(((xx, Ex) => {
          this.setPointerLocked(xx, Ex)
        })))), this.unsubscribers.push((0, YE.O)((() => {
          const xx = (0, YE.h)();
          this.writer.writeFrame((0, wx.d)() - xx, xx), this.framesSinceFpsSample++, Ex()
        })))
      }
      writeState(xx, Ex) {
        this.writer.writeState((0, wx.d)(), {
          backingWidth: xx.canvas.width,
          backingHeight: xx.canvas.height,
          cssWidth: xx.cssWidth,
          cssHeight: xx.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: xx.renderer,
          pingMs: xx.pingMs,
          hidden: Ex,
          qualityLevel: xx.qualityLevel
        })
      }
      writeEvent(xx) {
        this.writer.writeEvent((0, wx.d)(), xx)
      }
      sampleFps() {
        const xx = performance.now(),
          Ex = xx - this.lastFpsSampleMs,
          Hx = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = xx, this.framesSinceFpsSample = 0, 0 === Hx || Ex <= 0 ? null : 1e3 * Hx / Ex
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const xx = this.writer.chunkStartMs,
          Ex = (0, wx.d)(),
          Hx = this.writer.takeChunk(Ex);
        return 0 !== this.actionBits && this.writer.writeActions(Ex, this.actionBits), this.pointerLocked && this.writer.writeEvent(Ex, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: Hx,
          startMs: xx,
          endMs: Ex
        }
      }
      stop() {
        for (const xx of this.unsubscribers) xx();
        this.unsubscribers = []
      }
      setPointerLocked(xx, Ex) {
        xx !== this.pointerLocked && (this.pointerLocked = xx, this.writer.writeEvent(Ex, xx ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(xx, Ex) {
        xx !== this.actionBits && (this.actionBits = xx, this.writer.writeActions(BH(Ex), xx))
      }
    }
    var fH = Hx(41131);
    class cH {
      constructor(xx, Ex) {
        var Hx;
        this.recording = xx, this.telemetry = new oH, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const Kx = Ex.dryRun ? null : null !== (Hx = xx.partJoiner) && void 0 !== Hx ? Hx : null,
          rx = null === Kx ? null : (0, Cx.k)(HE(Kx)),
          Bx = Ex.dryRun ? new zE.c : new zE.g((0, Fx.b)().segmentUploadUrl, {
            relay: rx
          }),
          ox = Ex.dryRun ? function(xx) {
            var Ex, Hx, Kx, rx;
            const Bx = vx[xx],
              ox = Ox("replayLowMemoryFps");
            return {
              ...Bx,
              maxFps: null !== (Ex = Ox("replayMaxFps")) && void 0 !== Ex ? Ex : Bx.maxFps,
              maxMacroblocks: null !== (Hx = Ox("replayMaxMacroblocks")) && void 0 !== Hx ? Hx : Bx.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (Kx = Ox("replayCaptureBudgetMs")) && void 0 !== Kx ? Kx : Bx.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (rx = Ox("replayCaptureCostFloorMs")) && void 0 !== rx ? rx : Bx.captureFrameCostFloorMs,
              softwareEncoderPlatforms: Wx("replayEncoder", "software", "hardware", Bx.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: Wx("replayGrab", "videoFrame", "bitmap", Bx.videoFrameGrabPlatforms),
              streamGrabEngines: ix(Bx.streamGrabEngines),
              lowMemoryVideo: null === ox ? Bx.lowMemoryVideo : {
                ...Bx.lowMemoryVideo,
                maxFps: ox
              }
            }
          }(Ex.platformType) : xx.videoConfig && (cx = xx.videoConfig, Tx = Ex.platformType, {
            ...vx[Tx],
            ...cx
          });
        var cx, Tx;
        const px = (0, UE.e)(ox);
        this.videoConfig = ox && (0, UE.k)(ox), (0, yE.m)((0, UE.o)(px) ? "video" : "dom_only", xx), this.manifest = new lx(xx.recordingId, xx.uploadToken, !Ex.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: xx.expiresAtMs - 6e4,
          onSend: xx => {
            var Ex;
            null === (Ex = this.journal) || void 0 === Ex || Ex.manifestSent(xx)
          },
          onListed: xx => {
            let {
              list: Ex,
              value: Hx
            } = xx;
            var Kx, rx;
            if ("videoSegments" === Ex) null === (Kx = this.video.uploads) || void 0 === Kx || Kx.listed(Hx.sequence, null !== (rx = Hx.parts) && void 0 !== rx ? rx : null);
            else if ("telemetrySegments" === Ex) {
              var vx;
              null === (vx = this.journal) || void 0 === vx || vx.telemetrySettled(Hx.sequence)
            } else {
              var Bx;
              null === (Bx = this.journal) || void 0 === Bx || Bx.domSettled(Hx.sequence)
            }
          }
        }), !Ex.dryRun && KH.b.supported && (this.journal = new vE(new KH.b, xx, this.manifest.contents, (0, Fx.b)())), this.debug = function() {
          const xx = {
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
          return window.sessionReplayDebug = xx, xx
        }(), this.uploader = new VE(Bx, xx.uploadToken, {
          ...QE,
          maxBacklogBytes: iE[Ex.platformType],
          wait: nE
        }, {
          onUploaded: (xx, Ex) => {
            var Hx;
            this.debug.uploadedBytesByKind[xx.kind] = (null !== (Hx = this.debug.uploadedBytesByKind[xx.kind]) && void 0 !== Hx ? Hx : 0) + xx.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(xx.meta, Ex, xx.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (xx, Ex, Hx) => {
            var Kx;
            if (console.warn(`Session replay dropped a ${xx.kind} segment: ${Ex}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === xx.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Kx = this.video.uploads) || void 0 === Kx || Kx.dropped(xx.meta);
            else if ("still" === xx.meta.type) this.stills.dropped(xx.meta);
            else if ("telemetry" === xx.meta.type && null !== Hx) {
              var rx;
              null === (rx = this.journal) || void 0 === rx || rx.telemetrySettled(Hx)
            } else if ("dom" === xx.meta.type && null !== Hx) {
              var vx;
              null === (vx = this.journal) || void 0 === vx || vx.domSettled(Hx)
            }
          },
          onStopped: xx => {
            this.stop(`uploads refused: ${xx}`)
          }
        }), this.stills = new sE(this.uploader, this.manifest, rx), this.pageExit = new BE({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var xx, Ex;
            null === (xx = this.dom) || void 0 === xx || xx.cut(), null === (Ex = this.dom) || void 0 === Ex || Ex.cutAfterNextBatch()
          },
          postToWorker: xx => {
            this.video.postToWorker(xx)
          },
          writeEvent: xx => {
            this.telemetry.writeEvent(xx)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var xx;
            null === (xx = this.video.joiner) || void 0 === xx || xx.releaseAll()
          }
        }), this.video = new OE({
          recording: xx,
          videoConfig: this.videoConfig,
          joinerAccess: Kx,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: Ex.dryRun ? {
            logStats: !0 === ex.j.getItem("replayLogStats")
          } : Lx,
          platformType: Ex.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, px);
        const hx = Ex.dryRun ? function() {
          var xx;
          const Ex = null !== (xx = (0, mx.g)() ? Jx.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== xx ? xx : ex.j.getItem("replayPostHogHost");
          return "string" === typeof Ex && Ex.length > 0 ? {
            apiHost: Ex,
            projectApiKey: "dry-run"
          } : null
        }() : xx.posthog;
        if (this.ownFpsMonitor = null === hx ? new fH.d({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, fx.l.subscribe("sessionReplayLowFps", (xx => {
            let {
              low: Ex
            } = xx;
            this.isStopped || this.onLowFps(Ex)
          })), fx.l.subscribe("sessionReplayStayProgress", (xx => {
            !this.isStopped && this.manifest.updateCurrentStay(xx) && this.manifest.sendSoon()
          })), fx.l.subscribe("sessionReplayGameQuit", (xx => {
            let {
              reasons: Ex,
              gameName: Hx
            } = xx;
            Ex.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(Hx) && this.pageExit.sendManifest()
          })), null !== Ex.currentGame && (this.listStay(Ex.currentGame), fx.l.ap("sessionReplayStayOpened", Ex.currentGame.gameNameWithVariation)), this.start(xx.expiresAtMs), this.dom = null, null !== hx) {
          const Hx = new Ax(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: xx => this.isStopped || this.pageExit.isHiding || document.hidden && !xx
          }, this.journal, new bx.d, Ex.dryRun ? null : new Ux(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = Hx, (0, kE.d)({
            recording: xx,
            posthog: hx,
            videoStatus: this.video.videoStatus,
            dryRun: Ex.dryRun,
            timelineJournal: this.journal,
            onDomBatch: xx => {
              Hx.add(xx)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var xx, Ex;
        return null !== (xx = null === (Ex = this.videoConfig) || void 0 === Ex ? void 0 : Ex.manifestIntervalMs) && void 0 !== xx ? xx : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(xx) {
        const {
          lobbyName: Ex,
          ...Hx
        } = xx;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Ex ? Hx : {
          ...Hx,
          lobbyName: Ex
        })
      }
      gameJoined(xx) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(xx), fx.l.ap("sessionReplayStayOpened", xx.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(xx, Ex) {
        this.isStopped || (this.manifest.addCreatorGrant(xx, Ex), this.manifest.send())
      }
      onLowFps(xx) {
        this.lowFpsOpen = xx, xx && this.manifest.flagCurrentGame("lowFps")
      }
      start(xx) {
        const Ex = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var xx;
          this.flushTelemetry(), null === (xx = this.dom) || void 0 === xx || xx.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, xx - Date.now() - 6e4))), this.pageExit.listen(Ex), this.telemetry.attach((0, HH.e)(), (() => {
          var xx;
          null === (xx = this.video.capture) || void 0 === xx || xx.onAfterRender()
        }), (0, Bx.z)(this.recording));
        for (const Hx of ["error", "unhandledrejection"]) window.addEventListener(Hx, (xx => {
          (0, EH.e)(xx) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: Ex
        });
        (0, UE.g)((() => {
          this.video.onCellular()
        }), Ex), null !== this.journal && (0, xH.c)(Ex)
      }
      stop(xx) {
        var Ex, Hx;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${xx}`), this.debug.stoppedReason = xx, this.lifetime.abort();
          for (const xx of this.timers) clearTimeout(xx);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, kE.n)(), this.telemetry.stop(), this.flushTelemetry(), null === (Ex = this.dom) || void 0 === Ex || Ex.cut(), null === (Hx = this.dom) || void 0 === Hx || Hx.close(), this.video.endVideo(), this.manifest.send(), (0, yE.m)("events_only", this.recording)
        }
      }
      onStateTick() {
        var xx, Ex;
        const Hx = this.video.canvasWatch.check();
        if (null === Hx) return;
        const {
          cssSize: Kx
        } = this.video.canvasWatch, rx = ox.e.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (xx = Hx.backing) && void 0 !== xx ? xx : Hx.canvas,
          cssWidth: Kx.width,
          cssHeight: Kx.height,
          renderer: Hx.renderer,
          pingMs: rx,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= WE && this.flushTelemetry();
        const vx = this.telemetry.sampleFps(),
          Bx = document.hidden ? null : vx;
        if (null === (Ex = this.ownFpsMonitor) || void 0 === Ex || Ex.addSample(Bx, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: Bx,
            pingMs: rx
          }), null !== this.video.capture) {
          const {
            averageMs: xx,
            fps: Ex,
            grabPath: Hx
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: xx,
            budgetFps: Ex,
            grabPath: Hx
          }
        }
      }
      onSegmentUploaded(xx, Ex, Hx) {
        var Kx;
        if ("video" === xx.type) null === (Kx = this.video.uploads) || void 0 === Kx || Kx.landed(xx, Ex);
        else if ("still" === xx.type) this.stills.landed(xx);
        else if ("dom" === xx.type) {
          var rx;
          null === (rx = this.journal) || void 0 === rx || rx.domLanded(Ex, xx.chunk), this.manifest.addDomSegment({
            sequence: Ex,
            ...xx.chunk
          })
        } else {
          var vx;
          null === (vx = this.journal) || void 0 === vx || vx.telemetryLanded(Ex, Hx, xx.startMs, xx.endMs), this.manifest.addTelemetrySegment(Ex, xx.startMs, xx.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: xx,
          startMs: Ex,
          endMs: Hx
        } = this.telemetry.takeChunk(), Kx = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: xx,
          meta: {
            type: "telemetry",
            startMs: Ex,
            endMs: Hx
          }
        });
        var rx;
        null !== Kx && (null === (rx = this.journal) || void 0 === rx || rx.telemetryQueued(Kx, xx, Ex, Hx));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  37462: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx,
      f: () => rx,
      i: () => ox,
      l: () => vx,
      m: () => Bx
    });
    const Kx = 4194304,
      rx = 16777216,
      vx = 25,
      Bx = 4096,
      ox = 8192
  },
  37458: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => vx,
      h: () => fx,
      i: () => rx,
      l: () => ox,
      p: () => Bx,
      q: () => Tx,
      u: () => cx,
      y: () => px
    });
    var Kx = Hx(37462);
    const rx = "/v1/part",
      vx = "/v1/finish",
      Bx = "/v1/release",
      ox = "/v1/relay",
      fx = Kx.e,
      cx = 6e4,
      Tx = 15e3;

    function px(xx) {
      return Math.ceil(xx / 16384 * 1e3)
    }
  },
  8898: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Qx,
      e: () => nx
    });
    var Kx = Hx(8905);
    const rx = 827609666,
      vx = 2,
      Bx = 1,
      ox = 13,
      fx = 1,
      cx = 2,
      Tx = 3,
      px = 4,
      hx = 5,
      Px = 7,
      Zx = 19,
      jx = 6,
      Yx = 7,
      Sx = 7,
      dx = 1,
      Gx = 2,
      ux = 4,
      ax = 65535,
      Rx = 10,
      tx = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      Ax = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function bx(xx) {
      return Math.max(0, Math.min(ax, Math.round(xx)))
    }
    class Qx {
      constructor(xx) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(xx)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - ox
      }
      writeFrame(xx, Ex) {
        this.reserve(Px);
        const Hx = this.view,
          Kx = this.length;
        Hx.setUint8(Kx, fx), Hx.setUint32(Kx + 1, this.timeUnits(xx), !0), Hx.setUint16(Kx + 5, bx(100 * Ex), !0), this.length += Px
      }
      writeState(xx, Ex) {
        this.reserve(Zx);
        const Hx = this.view,
          Kx = this.length;
        Hx.setUint8(Kx, cx), Hx.setUint32(Kx + 1, this.timeUnits(xx), !0), Hx.setUint16(Kx + 5, bx(Ex.backingWidth), !0), Hx.setUint16(Kx + 7, bx(Ex.backingHeight), !0), Hx.setUint16(Kx + 9, bx(Ex.cssWidth), !0), Hx.setUint16(Kx + 11, bx(Ex.cssHeight), !0), Hx.setUint16(Kx + 13, bx(100 * Ex.devicePixelRatio), !0), Hx.setUint8(Kx + 15, tx.indexOf(Ex.renderer)), Hx.setUint16(Kx + 16, null === Ex.pingMs ? ax : bx(Math.min(Ex.pingMs, ax - 1)), !0), Hx.setUint8(Kx + 18, (Ex.hidden ? 1 : 0) | (7 & Ex.qualityLevel) << 1), this.length += Zx
      }
      writeEvent(xx, Ex) {
        this.reserve(jx);
        const Hx = this.length;
        this.view.setUint8(Hx, Tx), this.view.setUint32(Hx + 1, this.timeUnits(xx), !0), this.view.setUint8(Hx + 5, Ax.indexOf(Ex)), this.length += jx
      }
      writeActions(xx, Ex) {
        this.reserve(Yx);
        const Hx = this.length;
        this.view.setUint8(Hx, px), this.view.setUint32(Hx + 1, this.timeUnits(xx), !0), this.view.setUint16(Hx + 5, Ex, !0), this.length += Yx
      }
      writeKey(xx, Ex, Hx, Kx, rx) {
        this.reserve(Sx);
        const vx = this.length;
        this.view.setUint8(vx, hx), this.view.setUint32(vx + 1, this.timeUnits(xx), !0), this.view.setUint8(vx + 5, Ex), this.view.setUint8(vx + 6, (Hx ? dx : 0) | (Kx ? Gx : 0) | (rx ? ux : 0)), this.length += Sx
      }
      takeChunk(xx) {
        const Ex = this.buffer.slice(0, this.length);
        return this.startChunk(xx), Ex
      }
      startChunk(xx) {
        this.baseEpochMs = xx, this.view.setUint32(0, rx, !0), this.view.setUint8(4, vx), this.view.setFloat64(5, xx, !0), this.length = ox
      }
      timeUnits(xx) {
        return Math.max(0, Math.round((xx - this.baseEpochMs) * Rx))
      }
      reserve(xx) {
        if (this.length + xx <= this.buffer.byteLength) return;
        const Ex = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(Ex).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = Ex, this.view = new DataView(Ex)
      }
    }

    function nx(xx) {
      const Ex = new DataView(xx),
        Hx = xx.byteLength < ox ? 0 : Ex.getUint8(4);
      if (Hx < Bx || Hx > vx || Ex.getUint32(0, !0) !== rx) throw new Error(`Not a version ${Bx}-${vx} replay telemetry chunk`);
      const bx = Ex.getFloat64(5, !0),
        Qx = {
          baseEpochMs: bx,
          inputRecorded: Hx >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        nx = xx => bx + Ex.getUint32(xx, !0) / Rx;
      let wx = ox;
      for (; wx < xx.byteLength;) {
        const xx = Ex.getUint8(wx);
        if (xx === fx) Qx.frames.push({
          atMs: nx(wx + 1),
          cpuFrameMs: Ex.getUint16(wx + 5, !0) / 100
        }), wx += Px;
        else if (xx === cx) {
          var Dx;
          const xx = Ex.getUint16(wx + 16, !0),
            Hx = Ex.getUint8(wx + 18);
          Qx.states.push({
            atMs: nx(wx + 1),
            backingWidth: Ex.getUint16(wx + 5, !0),
            backingHeight: Ex.getUint16(wx + 7, !0),
            cssWidth: Ex.getUint16(wx + 9, !0),
            cssHeight: Ex.getUint16(wx + 11, !0),
            devicePixelRatio: Ex.getUint16(wx + 13, !0) / 100,
            renderer: null !== (Dx = tx[Ex.getUint8(wx + 15)]) && void 0 !== Dx ? Dx : "unknown",
            pingMs: xx === ax ? null : xx,
            hidden: 1 === (1 & Hx),
            qualityLevel: Hx >> 1 & 7
          }), wx += Zx
        } else if (xx === Tx) {
          var Fx;
          Qx.events.push({
            atMs: nx(wx + 1),
            event: null !== (Fx = Ax[Ex.getUint8(wx + 5)]) && void 0 !== Fx ? Fx : "none"
          }), wx += jx
        } else if (xx === px && Qx.inputRecorded) Qx.actions.push({
          atMs: nx(wx + 1),
          bits: Ex.getUint16(wx + 5, !0)
        }), wx += Yx;
        else {
          if (xx !== hx || !Qx.inputRecorded) throw new Error(`Unknown replay telemetry record type ${xx} at byte ${wx}`);
          {
            var Xx;
            const xx = Ex.getUint8(wx + 6);
            Qx.keys.push({
              atMs: nx(wx + 1),
              code: null !== (Xx = Kx.b[Ex.getUint8(wx + 5)]) && void 0 !== Xx ? Xx : Kx.b[0],
              down: 0 !== (xx & dx),
              bound: 0 !== (xx & Gx),
              inPlay: 0 !== (xx & ux)
            }), wx += Sx
          }
        }
      }
      return Qx
    }
  },
  39733: xx => {
    xx.exports = function(xx, Ex, Hx, Kx) {
      var rx = self || window;
      try {
        try {
          var vx;
          try {
            vx = new rx.Blob([xx])
          } catch (cx) {
            (vx = new(rx.BlobBuilder || rx.WebKitBlobBuilder || rx.MozBlobBuilder || rx.MSBlobBuilder)).append(xx), vx = vx.getBlob()
          }
          var Bx = rx.URL || rx.webkitURL,
            ox = Bx.createObjectURL(vx),
            fx = new rx[Ex](ox, Hx);
          return Bx.revokeObjectURL(ox), fx
        } catch (cx) {
          return new rx[Ex]("data:application/javascript,".concat(encodeURIComponent(xx)), Hx)
        }
      } catch (cx) {
        if (!Kx) throw Error("Inline worker is not supported");
        return new rx[Ex](Kx, Hx)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);