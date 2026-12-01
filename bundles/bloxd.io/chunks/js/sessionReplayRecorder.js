export const id = 65;
export const ids = [65];
export const modules = {
  42166: (xx, Hx, Ox) => {
    function rx() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Kx(xx) {
      return xx instanceof Uint8Array && (!rx() || !Buffer.isBuffer(xx))
    }

    function hx(xx) {
      return xx instanceof ArrayBuffer
    }

    function cx(xx) {
      return !!rx() && Buffer.isBuffer(xx)
    }
    var Jx = Ox(42168).c,
      tx = Ox(42173).b,
      Sx = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Hx.b = function(xx) {
      if (!Kx(xx) && !hx(xx) && !cx(xx)) throw new TypeError(Sx);
      var Hx = !1,
        Ox = !1;
      Kx(xx) ? Hx = !0 : hx(xx) && (Ox = !0, xx = new Uint8Array(xx));
      var rx, Jx, Dx, ox = new tx(xx),
        ix = ox.maxCompressedLength();
      if (Hx ? (rx = new Uint8Array(ix), Dx = ox.compressToBuffer(rx)) : Ox ? (rx = new ArrayBuffer(ix), Jx = new Uint8Array(rx), Dx = ox.compressToBuffer(Jx)) : (rx = Buffer.alloc(ix), Dx = ox.compressToBuffer(rx)), !rx.slice) {
        var Xx = new Uint8Array(Array.prototype.slice.call(rx, 0, Dx));
        if (Hx) return Xx;
        if (Ox) return Xx.buffer;
        throw new Error("Not implemented")
      }
      return rx.slice(0, Dx)
    }
  },
  42173: (xx, Hx) => {
    var Ox = new Array(15);

    function rx(xx, Hx) {
      return 506832829 * xx >>> Hx
    }

    function Kx(xx, Hx) {
      return xx[Hx] + (xx[Hx + 1] << 8) + (xx[Hx + 2] << 16) + (xx[Hx + 3] << 24)
    }

    function hx(xx, Hx, Ox) {
      return xx[Hx] === xx[Ox] && xx[Hx + 1] === xx[Ox + 1] && xx[Hx + 2] === xx[Ox + 2] && xx[Hx + 3] === xx[Ox + 3]
    }

    function cx(xx, Hx, Ox, rx, Kx) {
      return Ox <= 60 ? (rx[Kx] = Ox - 1 << 2, Kx += 1) : Ox < 256 ? (rx[Kx] = 240, rx[Kx + 1] = Ox - 1, Kx += 2) : (rx[Kx] = 244, rx[Kx + 1] = Ox - 1 & 255, rx[Kx + 2] = Ox - 1 >>> 8, Kx += 3),
        function(xx, Hx, Ox, rx, Kx) {
          var hx;
          for (hx = 0; hx < Kx; hx++) Ox[rx + hx] = xx[Hx + hx]
        }(xx, Hx, rx, Kx, Ox), Kx + Ox
    }

    function Jx(xx, Hx, Ox, rx) {
      return rx < 12 && Ox < 2048 ? (xx[Hx] = 1 + (rx - 4 << 2) + (Ox >>> 8 << 5), xx[Hx + 1] = 255 & Ox, Hx + 2) : (xx[Hx] = 2 + (rx - 1 << 2), xx[Hx + 1] = 255 & Ox, xx[Hx + 2] = Ox >>> 8, Hx + 3)
    }

    function tx(xx, Hx, Ox, rx) {
      for (; rx >= 68;) Hx = Jx(xx, Hx, Ox, 64), rx -= 64;
      return rx > 64 && (Hx = Jx(xx, Hx, Ox, 60), rx -= 60), Jx(xx, Hx, Ox, rx)
    }

    function Sx(xx, Hx, Jx, Sx, Dx) {
      for (var ox = 1; 1 << ox <= Jx && ox <= 14;) ox += 1;
      var ix = 32 - (ox -= 1);
      "undefined" === typeof Ox[ox] && (Ox[ox] = new Uint16Array(1 << ox));
      var Xx, Ix = Ox[ox];
      for (Xx = 0; Xx < Ix.length; Xx++) Ix[Xx] = 0;
      var jx, Nx, Ax, fx, Tx, ax, Px, zx, Wx, Yx, Fx = Hx + Jx,
        ux = Hx,
        dx = Hx,
        Gx = !0;
      if (Jx >= 15)
        for (jx = Fx - 15, Ax = rx(Kx(xx, Hx += 1), ix); Gx;) {
          ax = 32, fx = Hx;
          do {
            if (Nx = Ax, Px = ax >>> 5, ax += 1, fx = (Hx = fx) + Px, Hx > jx) {
              Gx = !1;
              break
            }
            Ax = rx(Kx(xx, fx), ix), Tx = ux + Ix[Nx], Ix[Nx] = Hx - ux
          } while (!hx(xx, Hx, Tx));
          if (!Gx) break;
          Dx = cx(xx, dx, Hx - dx, Sx, Dx);
          do {
            for (zx = Hx, Wx = 4; Hx + Wx < Fx && xx[Hx + Wx] === xx[Tx + Wx];) Wx += 1;
            if (Hx += Wx, Dx = tx(Sx, Dx, zx - Tx, Wx), dx = Hx, Hx >= jx) {
              Gx = !1;
              break
            }
            Ix[rx(Kx(xx, Hx - 1), ix)] = Hx - 1 - ux, Tx = ux + Ix[Yx = rx(Kx(xx, Hx), ix)], Ix[Yx] = Hx - ux
          } while (hx(xx, Hx, Tx));
          if (!Gx) break;
          Ax = rx(Kx(xx, Hx += 1), ix)
        }
      return dx < Fx && (Dx = cx(xx, dx, Fx - dx, Sx, Dx)), Dx
    }

    function Dx(xx) {
      this.array = xx
    }
    Dx.prototype.maxCompressedLength = function() {
      var xx = this.array.length;
      return 32 + xx + Math.floor(xx / 6)
    }, Dx.prototype.compressToBuffer = function(xx) {
      var Hx, Ox = this.array,
        rx = Ox.length,
        Kx = 0,
        hx = 0;
      for (hx = function(xx, Hx, Ox) {
          do {
            Hx[Ox] = 127 & xx, (xx >>>= 7) > 0 && (Hx[Ox] += 128), Ox += 1
          } while (xx > 0);
          return Ox
        }(rx, xx, hx); Kx < rx;) hx = Sx(Ox, Kx, Hx = Math.min(rx - Kx, 65536), xx, hx), Kx += Hx;
      return hx
    }, Hx.b = Dx
  },
  42168: (xx, Hx) => {
    var Ox = [0, 255, 65535, 16777215, 4294967295];

    function rx(xx, Hx, Ox, rx, Kx) {
      var hx;
      for (hx = 0; hx < Kx; hx++) Ox[rx + hx] = xx[Hx + hx]
    }

    function Kx(xx, Hx, Ox, rx) {
      var Kx;
      for (Kx = 0; Kx < rx; Kx++) xx[Hx + Kx] = xx[Hx - Ox + Kx]
    }

    function hx(xx) {
      this.array = xx, this.pos = 0
    }
    hx.prototype.readUncompressedLength = function() {
      for (var xx, Hx, Ox = 0, rx = 0; rx < 32 && this.pos < this.array.length;) {
        if (xx = this.array[this.pos], this.pos += 1, (Hx = 127 & xx) << rx >>> rx !== Hx) return -1;
        if (Ox |= Hx << rx, xx < 128) return Ox;
        rx += 7
      }
      return -1
    }, hx.prototype.uncompressToBuffer = function(xx) {
      for (var Hx, hx, cx, Jx, tx = this.array, Sx = tx.length, Dx = this.pos, ox = 0; Dx < tx.length;)
        if (Hx = tx[Dx], Dx += 1, 0 === (3 & Hx)) {
          if ((hx = 1 + (Hx >>> 2)) > 60) {
            if (Dx + 3 >= Sx) return !1;
            cx = hx - 60, hx = 1 + ((hx = tx[Dx] + (tx[Dx + 1] << 8) + (tx[Dx + 2] << 16) + (tx[Dx + 3] << 24)) & Ox[cx]), Dx += cx
          }
          if (Dx + hx > Sx) return !1;
          rx(tx, Dx, xx, ox, hx), Dx += hx, ox += hx
        } else {
          switch (3 & Hx) {
            case 1:
              hx = 4 + (Hx >>> 2 & 7), Jx = tx[Dx] + (Hx >>> 5 << 8), Dx += 1;
              break;
            case 2:
              if (Dx + 1 >= Sx) return !1;
              hx = 1 + (Hx >>> 2), Jx = tx[Dx] + (tx[Dx + 1] << 8), Dx += 2;
              break;
            case 3:
              if (Dx + 3 >= Sx) return !1;
              hx = 1 + (Hx >>> 2), Jx = tx[Dx] + (tx[Dx + 1] << 8) + (tx[Dx + 2] << 16) + (tx[Dx + 3] << 24), Dx += 4
          }
          if (0 === Jx || Jx > ox) return !1;
          Kx(xx, ox, Jx, hx), ox += hx
        } return !0
    }, Hx.c = hx
  },
  42149: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      SessionReplayRecorder: () => HO
    });
    const rx = {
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
      Kx = {
        ...rx,
        maxFps: 15,
        bitrate: 5e5,
        maxMacroblocks: 2040,
        captureBudgetMsPerSecond: 60,
        skipLowMemoryDevices: !0
      },
      hx = {
        desktop: rx,
        mobile: Kx,
        tablet: Kx
      };
    var cx = Ox(4116),
      Jx = Ox(21),
      tx = Ox(35963),
      Sx = Ox(4936);
    const Dx = [2, 4, 9, 3],
      ox = Sx.f,
      ix = [ox.MouseInteraction, ox.MouseMove, ox.TouchMove],
      Xx = [ox.MouseMove, ox.MouseInteraction, ox.Scroll, ox.ViewportResize, ox.Input, ox.TouchMove, ox.MediaInteraction, ox.Drag],
      Ix = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function jx(xx) {
      if ("object" !== typeof xx || null === xx || Array.isArray(xx)) return !1;
      const Hx = xx.timestamp;
      return "number" === typeof Hx && Hx > 0 && Hx <= 864e13
    }

    function Nx(xx) {
      var Hx;
      return xx.type === Sx.b.IncrementalSnapshot ? null === (Hx = xx.data) || void 0 === Hx ? void 0 : Hx.source : void 0
    }
    class Ax {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(xx) {
        this.eventCount++;
        const Hx = Nx(xx);
        this.timestamps.push(xx.timestamp), this.active.push(function(xx) {
          var Hx;
          return Xx.includes(Nx(xx)) || xx.type === Sx.b.Custom && (null === (Hx = xx.data) || void 0 === Hx ? void 0 : Hx.tag) === Sx.k.active
        }(xx));
        const Ox = function(xx) {
          var Hx;
          const Ox = xx.data;
          if (xx.type === Sx.b.Custom && "$json_ld" === (null === Ox || void 0 === Ox ? void 0 : Ox.tag)) return;
          const rx = "string" === typeof(null === Ox || void 0 === Ox ? void 0 : Ox.href) ? Ox.href.trim() : void 0,
            Kx = "string" === typeof(null === Ox || void 0 === Ox || null === (Hx = Ox.payload) || void 0 === Hx ? void 0 : Hx.href) ? Ox.payload.href.trim() : void 0;
          return rx || Kx || void 0
        }(xx);
        Ox && this.addUrl(Ox), Hx === ox.MouseInteraction && Dx.includes(xx.data.type) && this.clickCount++, Hx === ox.Input && this.keypressCount++, ix.includes(Hx) && this.mouseActivityCount++;
        const rx = xx.data;
        if (xx.type === Sx.b.Plugin && "rrweb/console@1" === (null === rx || void 0 === rx ? void 0 : rx.plugin)) {
          var Kx;
          const xx = Ix.get(null === (Kx = rx.payload) || void 0 === Kx ? void 0 : Kx.level);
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
        const Hx = xx.slice(0, tx.k);
        this.firstUrl ??= Hx, this.urls.size < tx.i && !this.urls.has(Hx) && this.urlsLength + Hx.length <= tx.g && (this.urls.add(Hx), this.urlsLength += Hx.length)
      }
      activeMs() {
        var xx;
        const Hx = this.timestamps.map(((xx, Hx) => Hx)).sort(((xx, Hx) => this.timestamps[xx] - this.timestamps[Hx]));
        let Ox = 0,
          rx = null,
          Kx = 0;
        for (const cx of Hx) {
          const xx = this.timestamps[cx],
            Hx = this.active[cx],
            Jx = !rx || Hx && !rx.isActive || rx.isActive && Kx + 5e3 < xx;
          var hx;
          if (Kx = Hx ? xx : Kx, Jx) null !== (hx = rx) && void 0 !== hx && hx.isActive && (Ox += Math.max(1, rx.end - rx.start)), rx = {
            start: xx,
            end: xx,
            isActive: Hx
          };
          else rx.end = xx
        }
        return null !== (xx = rx) && void 0 !== xx && xx.isActive && (Ox += Math.max(1, rx.end - rx.start)), Math.floor(Ox)
      }
    }
    const fx = tx.f / 3;
    class Tx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = xx, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Ax, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get Vo() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(xx) {
        const Hx = xx.events.filter(jx),
          Ox = Hx.map((Hx => JSON.stringify([xx.windowId, Hx]) + "\n"));
        if (0 === Ox.length) return [];
        const rx = [],
          Kx = Ox.reduce(((xx, Hx) => xx + Hx.length), 0);
        !this.Vo && this.chars + Kx > this.chunkChars && rx.push(this.finish());
        let hx = !1;
        return Hx.forEach(((xx, Hx) => {
          const Kx = Ox[Hx];
          !this.Vo && this.chars + Kx.length > this.chunkChars && (rx.push(this.finish()), hx = !1), hx || (this.counter.addMessage(), hx = !0), this.counter.addEvent(xx), this.lines.push(Kx), this.chars += Kx.length, this.startMs = Math.min(this.startMs, xx.timestamp), this.endMs = Math.max(this.endMs, xx.timestamp), this.holdsSnapshot ||= xx.type === Sx.b.FullSnapshot || xx.type === Sx.b.Meta
        })), rx.filter((xx => null !== xx))
      }
      finish() {
        if (this.Vo) return null;
        const {
          startMs: xx,
          endMs: Hx,
          counter: Ox,
          holdsSnapshot: rx,
          chunkIndex: Kx,
          tailedChars: hx
        } = this, cx = {
          text: this.lines.join(""),
          startMs: xx,
          endMs: Hx,
          counter: Ox,
          holdsSnapshot: rx,
          chunkIndex: Kx,
          tailedChars: hx
        };
        return this.reset(), cx
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > fx) return null;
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
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Ax, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function ax(xx) {
      let {
        text: Hx
      } = xx;
      return Hx.length <= fx
    }

    function Px(xx) {
      const {
        text: Hx,
        startMs: Ox,
        endMs: rx,
        counter: Kx,
        chunkIndex: hx,
        tailedChars: cx
      } = xx;
      return cx !== Hx.length && ax(xx) ? {
        chunkIndex: hx,
        fromChar: cx,
        text: Hx.slice(cx),
        startMs: Ox,
        endMs: rx,
        summary: Kx.finish(0)
      } : null
    }

    function zx(xx, Hx) {
      let {
        startMs: Ox,
        endMs: rx,
        counter: Kx,
        holdsSnapshot: hx
      } = xx, {
        bytes: cx,
        inflatedBytes: Jx
      } = Hx;
      return cx.byteLength > tx.b || Jx > tx.f ? (console.warn(`Session replay: dropped a ${Jx}-byte page recording chunk, over the size limits`), null) : {
        bytes: cx,
        startMs: Ox,
        endMs: rx,
        summary: Kx.finish(Jx),
        holdsSnapshot: hx
      }
    }
    var Wx = Ox(42158);
    class Yx {
      constructor(xx, Hx, Ox, rx) {
        this.uploader = xx, this.timing = Hx, this.journal = Ox, this.packer = rx, this.writer = new Tx, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(xx) {
        this.pack(this.writer.add(xx)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const Hx = this.journal;
        null === Hx || null !== this.tailTimer || this.writer.Vo || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const xx = this.writer.takeTail();
          null !== xx && Hx.domTail(xx)
        }), 3e3))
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
        if (!this.tickedSinceVideoCut || this.writer.Vo) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const xx = this.packing[this.packing.length - 1];
        return void 0 !== xx ? new Promise((Hx => {
          const Ox = xx.onQueued;
          xx.onQueued = () => {
            null === Ox || void 0 === Ox || Ox(), Hx()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(xx) {
        const Hx = xx.filter((xx => {
            const Hx = function(xx) {
              let {
                text: Hx
              } = xx;
              return Hx.length <= tx.f || (console.warn(`Session replay: dropped a page recording chunk of ${Hx.length} characters, over the size limits`), !1)
            }(xx);
            var Ox;
            Hx || (null === (Ox = this.journal) || void 0 === Ox || Ox.domTailDropped(xx.chunkIndex));
            return Hx
          })),
          Ox = this.journalWorks() && Hx.every((xx => ax(xx))) && this.packing.every((xx => xx.journalled));
        if (this.timing.packsNow(Ox)) {
          for (const xx of Hx) this.packing.push({
            text: xx,
            packed: null,
            journalled: this.tailHolds(xx)
          });
          for (const xx of [...this.packing]) this.packHere(xx);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const rx of Hx) {
          const xx = null === this.journal ? null : Px(rx);
          null !== xx && this.journal.domTail(xx);
          const Hx = {
            text: rx,
            packed: null,
            journalled: this.tailHolds(rx)
          };
          this.packing.push(Hx), this.packer.pack(rx.text).then((xx => {
            Hx.packed = xx, this.queuePacked()
          }), (() => {
            this.packHere(Hx), this.queuePacked()
          }))
        }
      }
      packHere(xx) {
        const Hx = this.packing.indexOf(xx);
        if (!(Hx < 0)) try {
          xx.packed ??= (0, Wx.b)(xx.text.text)
        } catch (Kx) {
          var Ox, rx;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", Kx), this.packing.splice(Hx, 1), null === (Ox = this.journal) || void 0 === Ox || Ox.domTailDropped(xx.text.chunkIndex), null === (rx = xx.onQueued) || void 0 === rx || rx.call(xx)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(xx) {
        return this.journalWorks() && ax(xx)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: xx,
            packed: Hx,
            onQueued: Ox
          } = this.packing.shift();
          this.enqueue(xx.chunkIndex, zx(xx, Hx)), null === Ox || void 0 === Ox || Ox()
        }
      }
      enqueue(xx, Hx) {
        var Ox;
        if (null === Hx) return void(null === (Ox = this.journal) || void 0 === Ox || Ox.domTailDropped(xx));
        const {
          startMs: rx,
          endMs: Kx,
          summary: hx,
          holdsSnapshot: cx
        } = Hx, Jx = Hx.bytes.buffer, tx = {
          startMs: rx,
          endMs: Kx,
          byteLength: Jx.byteLength,
          summary: hx
        }, Sx = this.uploader.enqueue({
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: Jx,
          meta: {
            type: "dom",
            chunk: tx
          },
          dropLast: cx
        });
        var Dx, ox;
        null === Sx ? null === (Dx = this.journal) || void 0 === Dx || Dx.domTailDropped(xx) : null === (ox = this.journal) || void 0 === ox || ox.domQueued(Sx, Jx, tx, xx)
      }
    }
    var Fx = Ox(42175);
    var ux = Ox(42177),
      dx = Ox(4368),
      Gx = Ox(99),
      bx = Ox(107),
      Mx = Ox(29),
      Qx = Ox(5785);
    const mx = {
      logStats: !1
    };

    function sx(xx) {
      const Hx = Mx.g.getItem(xx);
      return "number" === typeof Hx && Number.isFinite(Hx) ? Hx : null
    }

    function nx(xx, Hx, Ox, rx) {
      const Kx = Mx.g.getItem(xx);
      return Kx === Hx ? [(0, Gx.getOperatingSystem)()] : Kx === Ox ? [] : rx
    }

    function lx(xx) {
      const Hx = Mx.g.getItem("replayGrab");
      return "stream" === Hx ? [(0, dx.b)()] : "videoFrame" === Hx || "bitmap" === Hx ? [] : xx
    }
    var ex = Ox(35957),
      px = Ox(1379),
      Ex = Ox(42188),
      Rx = Ox(42192),
      Ux = Ox(42196);

    function qx(xx) {
      return `replayJoiner/${xx}`
    }
    class Lx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ex.h;
        this.baseUrl = xx, this.keepalive = Hx
      }
      postPart(xx, Hx) {
        const Ox = (0, Rx.f)(xx, Hx),
          rx = ex.n + (0, ex.r)(Ox.size);
        return this.post(ex.g, Ox, Ox.size, rx, xx.sequence)
      }
      finish(xx) {
        const Hx = JSON.stringify(xx);
        return this.post(ex.d, Hx, (0, Ex.k)(Hx), 2 * ex.n, xx.sequence)
      }
      release(xx) {
        return !this.keepalive.isInFlight(qx(xx.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${ex.l}`, JSON.stringify(xx))
      }
      async post(xx, Hx, Ox, rx, Kx) {
        const hx = `${this.baseUrl}${xx}`,
          cx = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Hx,
            signal: (0, px.s)(rx)
          },
          Jx = Ox <= Ex.e ? await this.keepalive.fetch(hx, cx, Ox, qx(Kx)) : await fetch(hx, cx);
        if (!Jx.ok) throw new Ux.e(`Part joiner ${xx} failed with ${Jx.status}`, Jx.status);
        return await Jx.json()
      }
    }

    function Vx(xx) {
      return {
        releaseUrl: `${xx.url}${ex.l}`,
        token: xx.token,
        relay: {
          url: `${xx.url}${ex.j}`,
          maxBytes: ex.e
        }
      }
    }
    var wx = Ox(7826),
      Bx = Ox(42198),
      Zx = Ox(42202),
      gx = Ox(42208);

    function Cx() {
      return (0, ux.b)().manifestUrl
    }
    const kx = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class yx {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = Hx, this.sendEnabled = Ox, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...kx,
          ...rx
        };
        const Kx = Math.round((0, Bx.c)());
        this.manifest = {
          recordingId: xx,
          startedAtMs: Kx,
          endedAtMs: Kx,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(xx, Hx, Ox) {
        const rx = {
            sequence: xx,
            ...Hx,
            startMs: Math.round(Hx.startMs),
            endMs: Math.round(Hx.endMs),
            ...null === Ox ? {} : {
              parts: Ox
            }
          },
          Kx = this.manifest.videoSegments.findIndex((Hx => Hx.sequence === xx)); - 1 === Kx ? this.manifest.videoSegments.push(rx) : this.manifest.videoSegments[Kx] = rx, this.sendSoon()
      }
      setStill(xx, Hx) {
        var Ox, rx;
        xx > (null !== (Ox = null === (rx = this.manifest.still) || void 0 === rx ? void 0 : rx.atMs) && void 0 !== Ox ? Ox : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(xx),
          sequence: Hx
        }, this.sendSoon())
      }
      addTelemetrySegment(xx, Hx, Ox) {
        this.manifest.telemetrySegments.push({
          sequence: xx,
          startMs: Math.round(Hx),
          endMs: Math.round(Ox)
        }), this.sendSoon()
      }
      addDomSegment(xx) {
        this.pendingDom.add(xx), this.sendSoon()
      }
      addCreatorGrant(xx, Hx) {
        this.creatorGrants.set(xx, Hx)
      }
      gameJoined(xx) {
        this.gameLeft(), this.manifest.games.push({
          ...xx,
          joinedAtMs: Math.round((0, Bx.c)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(xx) {
        const Hx = this.manifest.games.at(-1);
        return !(!Hx || (null === xx ? null !== Hx.leftAtMs : Hx.gameNameWithVariation !== xx)) && (Hx.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(xx) {
        const Hx = this.manifest.games.at(-1);
        Hx && null === Hx.leftAtMs && (Hx[xx] = !0)
      }
      updateCurrentStay(xx) {
        var Hx, Ox, rx;
        const Kx = this.manifest.games.at(-1);
        if (!Kx || null !== Kx.leftAtMs) return !1;
        const hx = (0, wx.n)(Kx.furthestStep, xx.furthestStep),
          cx = Math.max(null !== (Hx = Kx.unboundKeyPresses) && void 0 !== Hx ? Hx : 0, null !== (Ox = xx.unboundKeyPresses) && void 0 !== Ox ? Ox : 0);
        return (hx !== Kx.furthestStep || cx !== (null !== (rx = Kx.unboundKeyPresses) && void 0 !== rx ? rx : 0)) && (void 0 !== hx && (Kx.furthestStep = hx), cx > 0 && (Kx.unboundKeyPresses = cx), !0)
      }
      gameLeft() {
        const xx = this.manifest.games.at(-1);
        xx && null === xx.leftAtMs && (xx.leftAtMs = Math.round((0, Bx.c)()))
      }
      sendSoon() {
        this.schedule(this.options.sendIntervalMs, (() => []))
      }
      sendShortly(xx) {
        this.schedule(1e3, xx)
      }
      send() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var Hx;
        if (this.sending) return void(this.queuedSend = vx(null !== (Hx = this.queuedSend) && void 0 !== Hx ? Hx : [], xx));
        const Ox = this.prepareSend(xx);
        null !== Ox && (this.sending = !0, this.postInTurn(Ox).then((xx => {
          this.sending = !1, this.retries = "retryLater" === xx ? this.retries + 1 : 0;
          const Hx = this.queuedSend;
          null !== Hx ? (this.queuedSend = null, this.send(Hx)) : "retryLater" === xx && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: Ox
          }
          of null !== (Hx = this.prepareSend(xx)) && void 0 !== Hx ? Hx : []) {
          var Hx;
          Ex.h.sendBeacon(Cx(), JSON.stringify(Ox)) || (0, Zx.d)(Cx(), Ox)
        }
      }
      async postInTurn(xx) {
        for (const {
            request: Hx,
            items: Ox
          }
          of xx) {
          const xx = await (0, Zx.d)(Cx(), Hx);
          if ("retryLater" === xx) return xx;
          for (const Hx of Ox) Hx.ack("uploaded" === xx);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(xx, Hx) {
        const Ox = Date.now() + xx;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= Ox) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const rx = setTimeout((() => {
          this.send(Hx())
        }), xx);
        this.sendTimer = {
          timer: rx,
          dueMs: Ox
        }
      }
      prepareSend(xx) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, Bx.c)());
        const Hx = this.pendingItems(xx);
        this.options.onSend({
          ...this.manifest,
          games: Hx.flatMap((xx => "games" === xx.list ? [xx.value] : []))
        });
        const {
          recordingId: Ox,
          startedAtMs: rx,
          endedAtMs: Kx,
          still: hx
        } = this.manifest, cx = {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: Ox,
            startedAtMs: rx,
            endedAtMs: Kx,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === hx ? {} : {
              still: hx
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        };
        return (0, gx.b)(cx, Hx)
      }
      pendingItems(xx) {
        const Hx = [];
        for (const rx of this.creatorGrants.values()) this.ackedGrants.has(rx) || Hx.push({
          list: "creatorGrants",
          value: rx,
          ack: () => {
            this.ackedGrants.add(rx)
          }
        });
        for (const rx of this.manifest.games) {
          const xx = JSON.stringify(rx);
          this.ackedGames.get(rx) !== xx && Hx.push({
            list: "games",
            value: {
              ...rx
            },
            ack: () => {
              this.ackedGames.set(rx, xx)
            }
          })
        }
        for (const rx of this.manifest.videoSegments) this.ackedVideo.get(rx.sequence) !== rx && Hx.push({
          list: "videoSegments",
          value: rx,
          ack: xx => {
            this.ackedVideo.set(rx.sequence, rx), xx && this.options.onListed({
              list: "videoSegments",
              value: rx
            })
          }
        });
        const Ox = new Set;
        for (const rx of this.manifest.telemetrySegments) Ox.add(rx.sequence), this.ackedTelemetry.has(rx) || Hx.push({
          list: "telemetrySegments",
          value: rx,
          ack: xx => {
            this.ackedTelemetry.add(rx), xx && this.options.onListed({
              list: "telemetrySegments",
              value: rx
            })
          }
        });
        for (const rx of this.pendingDom) Hx.push({
          list: "domSegments",
          value: rx,
          ack: xx => {
            this.pendingDom.delete(rx), xx && this.options.onListed({
              list: "domSegments",
              value: rx
            })
          }
        });
        for (const rx of vx([], xx)) Ox.has(rx.sequence) || Hx.push({
          list: "telemetrySegments",
          value: rx,
          ack: () => {}
        });
        return Hx
      }
    }

    function vx(xx, Hx) {
      const Ox = [...xx];
      for (const rx of Hx) Ox.some((xx => xx.sequence === rx.sequence)) || Ox.push({
        sequence: rx.sequence,
        startMs: Math.round(rx.startMs),
        endMs: Math.round(rx.endMs)
      });
      return Ox
    }
    var xH = Ox(42186),
      HH = Ox(5801);

    function OH(xx) {
      return {
        ...xx,
        videoSegments: [],
        telemetrySegments: [],
        games: xx.games.map((xx => ({
          ...xx
        })))
      }
    }
    class rH {
      constructor(xx, Hx, Ox, rx) {
        var Kx;
        this.journal = xx, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: Hx.recordingId,
          uploadToken: Hx.uploadToken,
          expiresAtMs: Hx.expiresAtMs,
          nextVideoSequence: 0,
          manifest: OH(Ox),
          endpoints: rx,
          lateUploadUntilMs: Hx.expiresAtMs + xH.b,
          ...void 0 === Hx.partJoiner ? {} : {
            partJoiner: Vx(Hx.partJoiner)
          }
        }, null === (Kx = navigator.locks) || void 0 === Kx || Kx.request((0, HH.t)(Hx.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(xx) {
        this.record.manifest = OH(xx), this.putRecording()
      }
      videoQueued(xx, Hx) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, Hx + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), xx, Hx)
      }
      videoPartLanded(xx, Hx, Ox) {
        this.landedVideo.set(xx, {
          segmentId: xx,
          ...Hx
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: xx,
          ...Hx
        }, Ox)
      }
      telemetryQueued(xx, Hx, Ox, rx) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: xx,
          startMs: Ox,
          endMs: rx,
          bytes: Hx
        })
      }
      videoUploaded(xx) {
        this.journal.removeVideoChunks(this.record.recordingId, xx)
      }
      videoSettled(xx) {
        this.landedVideo.delete(xx), this.journal.removeVideo(this.record.recordingId, xx)
      }
      telemetryLanded(xx, Hx, Ox, rx) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: xx,
          startMs: Ox,
          endMs: rx,
          bytes: Hx,
          landed: !0
        })
      }
      telemetrySettled(xx) {
        this.journal.removeTelemetry(this.record.recordingId, xx)
      }
      domQueued(xx, Hx, Ox, rx) {
        var Kx;
        this.record.nextDomSequence = Math.max(null !== (Kx = this.record.nextDomSequence) && void 0 !== Kx ? Kx : 0, xx + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: xx,
          chunk: Ox,
          bytes: Hx
        }, rx)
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
      domLanded(xx, Hx) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: xx,
          chunk: Hx,
          bytes: null
        })
      }
      domSettled(xx) {
        this.journal.removeDom(this.record.recordingId, xx)
      }
      setMarker() {
        Mx.g.setItem(HH.o, !0)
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
    class KH {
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
          }), this.flushTelemetryOnExit(), this.deps.stills.beacon(), this.sendManifest(), xx.persisted || this.deps.releaseJoined(), this.deps.cutPageRecording()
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
            sequence: Hx,
            meta: Ox
          } = xx;
          return "telemetry" === Ox.type ? [{
            sequence: Hx,
            startMs: Ox.startMs,
            endMs: Ox.endMs
          }] : []
        }))
      }
    }
    var hH = Ox(38213),
      cH = Ox.n(hH);

    function JH() {
      return cH()('/*! For license information please see sessionReplayVideo.worker.da7fb6f1.worker.js.LICENSE.txt */\n(()=>{var xx={10:()=>{}},Hx={};function Ox(rx){var Kx=Hx[rx];if(void 0!==Kx)return Kx.exports;var hx=Hx[rx]={exports:{}};return xx[rx](hx,hx.exports,Ox),hx.exports}(()=>{var xx,Hx=Object.getPrototypeOf?xx=>Object.getPrototypeOf(xx):xx=>xx.__proto__;Ox.t=function(rx,Kx){if(1&Kx&&(rx=this(rx)),8&Kx)return rx;if("object"===typeof rx&&rx){if(4&Kx&&rx.__esModule)return rx;if(16&Kx&&"function"===typeof rx.then)return rx}var hx=Object.create(null);Ox.r(hx);var cx={};xx=xx||[null,Hx({}),Hx([]),Hx(Hx)];for(var Jx=2&Kx&&rx;"object"==typeof Jx&&!~xx.indexOf(Jx);Jx=Hx(Jx))Object.getOwnPropertyNames(Jx).forEach((xx=>cx[xx]=()=>rx[xx]));return cx.default=()=>rx,Ox.d(hx,cx),hx}})(),Ox.d=(xx,Hx)=>{for(var rx in Hx)Ox.o(Hx,rx)&&!Ox.o(xx,rx)&&Object.defineProperty(xx,rx,{enumerable:!0,get:Hx[rx]})},Ox.o=(xx,Hx)=>Object.prototype.hasOwnProperty.call(xx,Hx),Ox.r=xx=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(xx,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(xx,"__esModule",{value:!0})};const rx="bloxdSessionReplayTails";const Kx=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"];function hx(xx){return new Promise(((Hx,Ox)=>{xx.onsuccess=()=>{Hx(xx.result)},xx.onerror=()=>{Ox(xx.error)}}))}function cx(xx){return new Promise(((Hx,Ox)=>{xx.oncomplete=()=>{Hx()},xx.onerror=()=>{Ox(xx.error)},xx.onabort=()=>{var Hx;Ox(null!==(Hx=xx.error)&&void 0!==Hx?Hx:new Error("IndexedDB transaction aborted"))}}))}function Jx(xx){return IDBKeyRange.bound([xx],[xx,[]])}function tx(xx,Hx){return IDBKeyRange.bound([xx,Hx],[xx,Hx,[]])}class Sx{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(xx){this.write(["recordings"],(Hx=>{Hx.objectStore("recordings").put(xx)}))}putVideoSequence(xx,Hx,Ox){this.write(["recordings","videoSequences"],(rx=>{rx.objectStore("recordings").put(xx),rx.objectStore("videoSequences").put({recordingId:xx.recordingId,segmentId:Hx,sequence:Ox})}))}appendVideo(xx,Hx){this.write(["videoHeaders","videoChunks"],(Ox=>{Ox.objectStore("videoHeaders").put(xx);const rx=Ox.objectStore("videoChunks");for(const xx of Hx)rx.put(xx)}))}putVideoProgress(xx,Hx){this.write(["videoProgress","videoChunks"],(Ox=>{if(Ox.objectStore("videoProgress").put(xx),Hx>0){const{recordingId:rx,segmentId:Kx}=xx;Ox.objectStore("videoChunks").delete(IDBKeyRange.bound([rx,Kx,0],[rx,Kx,Hx],!1,!0))}}))}removeVideoChunks(xx,Hx){this.write(["videoChunks"],(Ox=>{Ox.objectStore("videoChunks").delete(tx(xx,Hx))}))}removeVideo(xx,Hx){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(Ox=>{Ox.objectStore("videoHeaders").delete([xx,Hx]),Ox.objectStore("videoChunks").delete(tx(xx,Hx)),Ox.objectStore("videoSequences").delete([xx,Hx]),Ox.objectStore("videoProgress").delete([xx,Hx])}))}putTelemetry(xx){this.write(["telemetry"],(Hx=>{Hx.objectStore("telemetry").put(xx)}))}removeTelemetry(xx,Hx){this.write(["telemetry"],(Ox=>{Ox.objectStore("telemetry").delete([xx,Hx])}))}putDom(xx){this.write(["dom"],(Hx=>{Hx.objectStore("dom").put(xx)}))}queueDom(xx,Hx,Ox){this.write(["recordings","dom","domTail"],(rx=>{rx.objectStore("recordings").put(xx),rx.objectStore("dom").put(Hx),rx.objectStore("domTail").delete(tx(Hx.recordingId,Ox))}),(rx=>{console.warn(`Session replay couldn\'t journal page recording chunk ${Hx.sequence}; a closing tab may lose it.`,rx),this.write(["recordings","domTail"],(rx=>{rx.objectStore("recordings").put(xx),rx.objectStore("domTail").delete(tx(Hx.recordingId,Ox))}))}))}putDomTail(xx){this.tailRecordings.add(xx.recordingId),this.write(["domTail"],(Hx=>{Hx.objectStore("domTail").put(xx)}))}removeDomTail(xx,Hx){this.write(["domTail"],(Ox=>{Ox.objectStore("domTail").delete(tx(xx,Hx))}))}removeDom(xx,Hx){this.write(["dom"],(Ox=>{Ox.objectStore("dom").delete([xx,Hx])}))}async listRecordings(){const xx=await this.open();return await hx(xx.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(xx){const Hx=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"],"readonly"),Ox=Jx(xx.recordingId),rx=xx=>hx(Hx.objectStore(xx).getAll(Ox)),[Kx,cx,tx,Sx,Dx,ox,ix]=await Promise.all([rx("videoHeaders"),rx("videoChunks"),rx("videoSequences"),rx("videoProgress"),rx("telemetry"),rx("dom"),rx("domTail")]);return{recording:xx,telemetry:Dx,dom:ox,domTails:ix,video:Kx.map((xx=>{var Hx,Ox,rx;return{header:xx,sequence:null!==(Hx=null===(Ox=tx.find((Hx=>Hx.segmentId===xx.segmentId)))||void 0===Ox?void 0:Ox.sequence)&&void 0!==Hx?Hx:null,progress:null!==(rx=Sx.find((Hx=>Hx.segmentId===xx.segmentId)))&&void 0!==rx?rx:null,chunks:cx.filter((Hx=>Hx.segmentId===xx.segmentId))}}))}}async deleteRecording(xx){const Hx=(await this.open()).transaction([...Kx],"readwrite");Hx.objectStore("recordings").delete(xx);for(const Ox of Kx.slice(1))Hx.objectStore(Ox).delete(Jx(xx));await cx(Hx)}async forgetSent(xx,Hx){const Ox=(await this.open()).transaction([...Kx],"readwrite"),{recordingId:rx}=xx;Ox.objectStore("recordings").put(xx);for(const Kx of Hx.videoSegmentIds)Ox.objectStore("videoHeaders").delete([rx,Kx]),Ox.objectStore("videoChunks").delete(tx(rx,Kx)),Ox.objectStore("videoSequences").delete([rx,Kx]),Ox.objectStore("videoProgress").delete([rx,Kx]);for(const Kx of Hx.telemetrySequences)Ox.objectStore("telemetry").delete([rx,Kx]);for(const Kx of Hx.domSequences)Ox.objectStore("dom").delete([rx,Kx]);for(const Kx of Hx.domTailChunks)Ox.objectStore("domTail").delete(tx(rx,Kx));await cx(Ox)}write(xx,Hx){let Ox=arguments.length>2&&void 0!==arguments[2]?arguments[2]:xx=>{this.fail(xx)};if(this.failed)return;const rx=rx=>{try{var Kx;const hx=rx.transaction(xx,"readwrite");Hx(hx),null===(Kx=hx.commit)||void 0===Kx||Kx.call(hx),cx(hx).catch(Ox)}catch(hx){Ox(hx)}};null===this.db?this.open().then(rx,(xx=>{this.fail(xx)})):rx(this.db)}fail(xx){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",xx),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const xx=xx=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",xx)};try{const Hx=this.db.transaction(["domTail"],"readwrite");for(const xx of this.tailRecordings)Hx.objectStore("domTail").delete(Jx(xx));cx(Hx).catch(xx)}catch(Hx){xx(Hx)}}open(){return this.opening??=new Promise(((xx,Hx)=>{const Ox=indexedDB.open(rx,4);Ox.onupgradeneeded=xx=>{const Hx=Ox.result;xx.oldVersion<1&&(Hx.createObjectStore("recordings",{keyPath:"recordingId"}),Hx.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),Hx.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),Hx.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),Hx.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),xx.oldVersion<2&&Hx.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),xx.oldVersion<3&&Hx.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),Hx.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]})};let Kx=!1;Ox.onblocked=()=>{Kx=!0,Hx(new Error("An older tab holds the upload journal at an earlier version"))},Ox.onsuccess=()=>{Kx?Ox.result.close():(this.db=Ox.result,this.db.onversionchange=()=>{var xx;this.dropTails(),null===(xx=this.db)||void 0===xx||xx.close(),this.db=null,this.opening=null},xx(Ox.result))},Ox.onerror=()=>{Hx(Ox.error)}})),this.opening}}const Dx=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:.56},{fpsScale:.5,areaScale:.36},{fpsScale:1/3,areaScale:.25}];class ox{constructor(){this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return Dx[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(xx){this.firstSampleMs??=xx.nowMs;const Hx=null!==xx.pingMs&&xx.pingMs>300,Ox=xx.nowMs-this.firstSampleMs>=3e4;Ox&&(null!==xx.gameFps&&xx.gameFps<24||Hx)?this.gameStrugglingSinceMs??=xx.nowMs:this.gameStrugglingSinceMs=null,Ox&&xx.encoderBackpressureDrops>0?this.backpressureSinceMs??=xx.nowMs:this.backpressureSinceMs=null;const rx=null!==this.backpressureSinceMs&&xx.nowMs-this.backpressureSinceMs>=3e3,Kx=rx||null!==this.gameStrugglingSinceMs&&xx.nowMs-this.gameStrugglingSinceMs>=1e4,hx=this.steppedDownForGameFps?45:24,cx=0===xx.encoderBackpressureDrops&&!Hx&&(null===xx.gameFps||xx.gameFps>=hx);return Kx?(this.healthySinceMs=null,this.level<Dx.length-1&&xx.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=xx.nowMs,this.lastChangeReason=rx?"encoderBackpressure":Hx?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):cx&&0!==this.level?(this.healthySinceMs??=xx.nowMs,xx.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=xx.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function ix(xx,Hx){return xx.width===Hx.width&&xx.height===Hx.height}function Xx(xx){return Math.max(2,2*Math.floor(xx/2))}function Ix(xx){return Math.ceil(xx.width/16)*Math.ceil(xx.height/16)}function jx(xx,Hx,Ox){const rx=xx.bitrate*Ix(Hx)/xx.maxMacroblocks;return Ox*Math.min(xx.bitrate,Math.max(xx.minBitrate,rx/Ox))}class Nx{constructor(xx){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/xx}setMaxFps(xx){this.intervalMs=1e3/xx}shouldKeep(xx){return!(xx<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=xx-this.nextDueMs>this.intervalMs?xx+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const Ax=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],fx=["variable","constant"],Tx=["realtime","quality"],ax=["quality","realtime"];class Px{constructor(){this.canvas=null,this.context=null}scale(xx,Hx){if(xx.displayWidth===Hx.width&&xx.displayHeight===Hx.height)return xx;return this.contextFor(Hx).drawImage(xx,0,0,Hx.width,Hx.height),new VideoFrame(this.canvas,{timestamp:xx.timestamp,alpha:"discard"})}contextFor(xx){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(xx.width,xx.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===xx.width&&this.canvas.height===xx.height||(this.canvas.width=xx.width,this.canvas.height=xx.height),this.context}}const zx=[...[.7,.6,.5,.42,.35].map((xx=>({width:640,quality:xx}))),{width:480,quality:.35},{width:360,quality:.35}],Wx=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class Yx{constructor(xx,Hx){this.steps=xx,this.targetBytes=Hx,this.index=0}get step(){return this.steps[this.index]}record(xx){xx>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):xx<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class Fx{constructor(xx){this.post=xx,this.full=new Yx(zx,28e3),this.small=new Yx(Wx,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(xx,Hx){if(!(this.failed||this.encoding||xx.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=xx.timestamp;try{const Ox=ux(xx,xx.displayWidth,xx.displayHeight,this.full.step.width),rx=ux(Ox,Ox.width,Ox.height,this.small.step.width);this.encoding=!0,this.encode(Ox,rx,Hx).finally((()=>{this.encoding=!1}))}catch(Ox){this.fail(Ox)}}}async encode(xx,Hx,Ox){try{const[rx,Kx]=await Promise.all([xx.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),Hx.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(rx.size),this.small.record(Kx.size);const hx=await rx.arrayBuffer(),cx=Kx.size<=8192?await Kx.arrayBuffer():null;this.post({type:"still",bytes:hx,small:cx,atMs:Ox},null===cx?[hx]:[hx,cx])}catch(rx){this.fail(rx)}}fail(xx){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",xx)}}function ux(xx,Hx,Ox,rx){const Kx=Math.min(rx,Hx),hx=Math.max(1,Math.round(Ox*Kx/Hx)),cx=new OffscreenCanvas(Kx,hx),Jx=cx.getContext("2d");if(null===Jx)throw new Error("no 2D context");return Jx.drawImage(xx,0,0,Kx,hx),cx}let dx=Date.now()-performance.now();function Gx(){const xx=performance.now(),Hx=Date.now();return Math.abs(Hx-(xx+dx))>20&&(dx=Hx-xx),xx+dx}function bx(xx){if(!xx)throw new Error("Assertion failed.")}const Mx=Math.PI/180,Qx=(Math.PI,[1,0,0,0,1,0,0,0,1]),mx=xx=>{const Hx=xx*Mx,Ox=Math.round(Math.cos(Hx)),rx=Math.round(Math.sin(Hx));return[Ox,rx,0,-rx,Ox,0,0,0,1]},sx=(xx,Hx)=>[1,0,0,0,1,0,xx,Hx,1],nx=(xx,Hx)=>{const Ox=new Array(9);for(let rx=0;rx<3;rx++)for(let Kx=0;Kx<3;Kx++)Ox[3*rx+Kx]=xx[3*rx]*Hx[Kx]+xx[3*rx+1]*Hx[3+Kx]+xx[3*rx+2]*Hx[6+Kx];return Ox},lx=xx=>xx&&xx[xx.length-1],ex=xx=>xx>=0&&xx<2**32,px=xx=>{let Hx=0;for(;0===xx.readBits(1)&&Hx<32;)Hx++;if(Hx>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<Hx)-1+xx.readBits(Hx)},Ex=xx=>{const Hx=px(xx);return 0===(1&Hx)?-(Hx>>1):Hx+1>>1},Rx=xx=>xx.constructor===Uint8Array?xx:ArrayBuffer.isView(xx)?new Uint8Array(xx.buffer,xx.byteOffset,xx.byteLength):new Uint8Array(xx),Ux=xx=>xx.constructor===DataView?xx:ArrayBuffer.isView(xx)?new DataView(xx.buffer,xx.byteOffset,xx.byteLength):new DataView(xx),qx="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const Hx=new Uint8Array(3*xx.length);let Ox=0;for(let rx=0;rx<xx.length;rx++){let Kx=xx.charCodeAt(rx);if(Kx<128)Hx[Ox++]=Kx;else if(Kx<2048)Hx[Ox++]=192|Kx>>6,Hx[Ox++]=128|63&Kx;else if(Kx<55296||Kx>57343)Hx[Ox++]=224|Kx>>12,Hx[Ox++]=128|Kx>>6&63,Hx[Ox++]=128|63&Kx;else{const hx=rx+1<xx.length?xx.charCodeAt(rx+1):0;Kx<56320&&hx>=56320&&hx<=57343?(Kx=65536+(Kx-55296<<10)+(hx-56320),rx++,Hx[Ox++]=240|Kx>>18,Hx[Ox++]=128|Kx>>12&63,Hx[Ox++]=128|Kx>>6&63,Hx[Ox++]=128|63&Kx):(Hx[Ox++]=239,Hx[Ox++]=191,Hx[Ox++]=189)}}return Hx.slice(0,Ox)}},Lx=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new qx),Vx={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},wx={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},Bx={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Zx=xx=>!xx||null==xx.primaries&&null==xx.transfer&&null==xx.matrix&&null==xx.fullRange,gx=xx=>xx instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&xx instanceof SharedArrayBuffer||ArrayBuffer.isView(xx);class Cx{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let xx;const Hx=new Promise((Hx=>{let Ox=!1;xx=()=>{Ox||(Hx(),this.pending--,Ox=!0)}})),Ox=this.currentPromise;return this.currentPromise=Hx,this.pending++,await Ox,xx}}const kx=()=>{let xx,Hx;return{promise:new Promise(((Ox,rx)=>{xx=Ox,Hx=rx})),resolve:xx,reject:Hx}},yx=xx=>{throw new Error(`Unexpected value: ${xx}`)},vx=(xx,Hx,Ox,rx)=>{Ox>>>=0,Ox&=16777215,rx?(xx.setUint8(Hx,255&Ox),xx.setUint8(Hx+1,Ox>>>8&255),xx.setUint8(Hx+2,Ox>>>16&255)):(xx.setUint8(Hx,Ox>>>16&255),xx.setUint8(Hx+1,Ox>>>8&255),xx.setUint8(Hx+2,255&Ox))},xH="und",HH=xx=>{let Hx=0;for(;0!==xx;)xx&=xx-1,Hx++;return Hx},OH=/^[a-z]{3}$/,rH=1e6*(1+Number.EPSILON);const KH=(async()=>{})().constructor,hH=xx=>xx instanceof KH||xx instanceof Promise||"function"===typeof xx?.then,cH=function*(xx){for(const Hx in xx){const Ox=xx[Hx];void 0!==Ox&&(yield{key:Hx,value:Ox})}},JH=xx=>"number"===typeof xx&&!Number.isNaN(xx),tH=xx=>{bx(Number.isInteger(xx.num)),bx(Number.isInteger(xx.den)),bx(0!==xx.den);let Hx=Math.abs(xx.num),Ox=Math.abs(xx.den);for(;0!==Ox;){const xx=Hx%Ox;Hx=Ox,Ox=xx}const rx=Hx||1;return{num:xx.num/rx,den:xx.den/rx}};new Map,new Map;const SH=xx=>Array.isArray(xx)?xx:[xx];class DH{constructor(){this._listeners=new Map}on(xx,Hx,Ox){this._listeners.has(xx)||this._listeners.set(xx,new Set);const rx={Go:Hx,once:Ox?.once??!1};return this._listeners.get(xx).add(rx),()=>{this._listeners.get(xx)?.delete(rx)}}_emit(){for(var xx=arguments.length,Hx=new Array(xx),Ox=0;Ox<xx;Ox++)Hx[Ox]=arguments[Ox];const[rx,Kx]=Hx,hx=this._listeners.get(rx);if(hx)for(const Jx of hx){try{Jx.Go(Kx)}catch(cx){console.error(cx)}Jx.once&&hx.delete(Jx)}}}const oH=xx=>null!==xx&&"object"===typeof xx&&Object.getPrototypeOf(xx)===Object.prototype&&Object.values(xx).every((xx=>"string"===typeof xx));class iH{constructor(xx,Hx){if(this.data=xx,this.mimeType=Hx,!(xx instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof Hx)throw new TypeError("mimeType must be a string.")}}class XH{constructor(xx,Hx,Ox,rx){if(this.data=xx,this.mimeType=Hx,this.name=Ox,this.description=rx,!(xx instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==Hx&&"string"!==typeof Hx)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==Ox&&"string"!==typeof Ox)throw new TypeError("name, when provided, must be a string.");if(void 0!==rx&&"string"!==typeof rx)throw new TypeError("description, when provided, must be a string.")}}class IH{constructor(xx){this.bytes=xx,this.pos=0}seekToByte(xx){this.pos=8*xx}readBit(){const xx=Math.floor(this.pos/8),Hx=this.bytes[xx]??0,Ox=7-(7&this.pos),rx=(Hx&1<<Ox)>>Ox;return this.pos++,rx}readBits(xx){if(1===xx)return this.readBit();let Hx=0;for(let Ox=0;Ox<xx;Ox++)Hx<<=1,Hx|=this.readBit();return Hx}writeBits(xx,Hx){const Ox=this.pos+xx;for(let rx=this.pos;rx<Ox;rx++){const xx=Math.floor(rx/8);let Kx=this.bytes[xx];const hx=7-(7&rx);Kx&=~(1<<hx),Kx|=(Hx&1<<Ox-rx-1)>>Ox-rx-1<<hx,this.bytes[xx]=Kx}this.pos=Ox}copyBits(xx,Hx){let Ox=0;for(;Ox<xx-7;Ox+=8)this.writeBits(8,Hx.readBits(8));const rx=xx-Ox;rx>0&&this.writeBits(rx,Hx.readBits(rx))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const xx=this.pos/8,Hx=this.bytes[xx]??0;return this.pos+=8,Hx}skipBits(xx){this.pos+=xx}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const xx=new IH(this.bytes);return xx.pos=this.pos,xx}}const jH=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],NH=[-1,1,2,3,4,5,6,8],AH=xx=>{const Hx=5===xx.objectType||29===xx.objectType,Ox=29===xx.objectType,rx=Hx?xx.outputSampleRate/2:xx.outputSampleRate,Kx=Ox?1:xx.outputNumberOfChannels,hx=NH.indexOf(Kx);if(-1===hx)throw new TypeError(`Unsupported number of channels: ${xx.outputNumberOfChannels}`);let cx=16;xx.objectType>=32&&(cx+=6),15===aH(rx)&&(cx+=24),Hx&&(cx+=9,15===aH(xx.outputSampleRate)&&(cx+=24));const Jx=Math.ceil(cx/8),tx=new Uint8Array(Jx),Sx=new IH(tx);return fH(Sx,xx.objectType),TH(Sx,rx),Sx.writeBits(4,hx),Hx&&(TH(Sx,xx.outputSampleRate),fH(Sx,2)),Sx.writeBits(3,0),tx},fH=(xx,Hx)=>{Hx<32?xx.writeBits(5,Hx):(xx.writeBits(5,31),xx.writeBits(6,Hx-32))},TH=(xx,Hx)=>{const Ox=aH(Hx);xx.writeBits(4,Ox),15===Ox&&xx.writeBits(24,Hx)},aH=xx=>{const Hx=jH.indexOf(xx);return-1===Hx?15:Hx};var PH;!function(xx){xx[xx.Silent=0]="Silent",xx[xx.Errors=1]="Errors",xx[xx.Warnings=2]="Warnings",xx[xx.Info=3]="Info"}(PH||(PH={}));class zH{constructor(){}static get level(){return zH._level}static set level(xx){if(xx!==PH.Silent&&xx!==PH.Errors&&xx!==PH.Warnings&&xx!==PH.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");zH._level=xx}static get _emitter(){return zH._emitterInstance??=new DH}static on(xx,Hx,Ox){return zH._emitter.on(xx,Hx,Ox)}static _error(){for(var xx=arguments.length,Hx=new Array(xx),Ox=0;Ox<xx;Ox++)Hx[Ox]=arguments[Ox];zH._emitter._emit("error",Hx),zH._level>=PH.Errors&&console.error(...Hx)}static _warn(){for(var xx=arguments.length,Hx=new Array(xx),Ox=0;Ox<xx;Ox++)Hx[Ox]=arguments[Ox];zH._emitter._emit("warn",Hx),zH._level>=PH.Warnings&&console.warn(...Hx)}static _info(){for(var xx=arguments.length,Hx=new Array(xx),Ox=0;Ox<xx;Ox++)Hx[Ox]=arguments[Ox];zH._emitter._emit("info",Hx),zH._level>=PH.Info&&console.info(...Hx)}}zH._level=PH.Info,zH._emitterInstance=null;const WH=[48e3,44100,32e3],YH=[24e3,22050,16e3],FH="Mediabunny v1.61.3";var uH,dH;!function(xx){xx[xx.NON_IDR_SLICE=1]="NON_IDR_SLICE",xx[xx.SLICE_DPA=2]="SLICE_DPA",xx[xx.SLICE_DPB=3]="SLICE_DPB",xx[xx.SLICE_DPC=4]="SLICE_DPC",xx[xx.IDR=5]="IDR",xx[xx.SEI=6]="SEI",xx[xx.SPS=7]="SPS",xx[xx.PPS=8]="PPS",xx[xx.AUD=9]="AUD",xx[xx.SPS_EXT=13]="SPS_EXT"}(uH||(uH={})),function(xx){xx[xx.RASL_N=8]="RASL_N",xx[xx.RASL_R=9]="RASL_R",xx[xx.BLA_W_LP=16]="BLA_W_LP",xx[xx.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",xx[xx.VPS_NUT=32]="VPS_NUT",xx[xx.SPS_NUT=33]="SPS_NUT",xx[xx.PPS_NUT=34]="PPS_NUT",xx[xx.AUD_NUT=35]="AUD_NUT",xx[xx.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",xx[xx.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(dH||(dH={}));const GH=function*(xx){let Hx=0,Ox=-1;for(;Hx<xx.length-2;){const rx=xx.indexOf(0,Hx);if(-1===rx||rx>=xx.length-2)break;Hx=rx;let Kx=0;Hx+3<xx.length&&0===xx[Hx+1]&&0===xx[Hx+2]&&1===xx[Hx+3]?Kx=4:0===xx[Hx+1]&&1===xx[Hx+2]&&(Kx=3),0!==Kx?(-1!==Ox&&Hx>Ox&&(yield{offset:Ox,length:Hx-Ox}),Ox=Hx+Kx,Hx=Ox):Hx++}-1!==Ox&&Ox<xx.length&&(yield{offset:Ox,length:xx.length-Ox})},bH=xx=>31&xx,MH=xx=>{const Hx=[],Ox=xx.length;for(let rx=0;rx<Ox;rx++)rx+2<Ox&&0===xx[rx]&&0===xx[rx+1]&&3===xx[rx+2]?(Hx.push(0,0),rx+=2):Hx.push(xx[rx]);return new Uint8Array(Hx)},QH=(new Uint8Array([0,0,0,1]),(xx,Hx)=>{const Ox=xx.reduce(((xx,Ox)=>xx+Hx+Ox.byteLength),0),rx=new Uint8Array(Ox);let Kx=0;for(const hx of xx){const xx=new DataView(rx.buffer,rx.byteOffset,rx.byteLength);switch(Hx){case 1:xx.setUint8(Kx,hx.byteLength);break;case 2:xx.setUint16(Kx,hx.byteLength,!1);break;case 3:vx(xx,Kx,hx.byteLength,!1);break;case 4:xx.setUint32(Kx,hx.byteLength,!1)}Kx+=Hx,rx.set(hx,Kx),Kx+=hx.byteLength}return rx}),mH=xx=>{try{const Hx=[],Ox=[],rx=[];for(const Jx of GH(xx)){const Kx=xx.subarray(Jx.offset,Jx.offset+Jx.length),hx=bH(Kx[0]);hx===uH.SPS?Hx.push(Kx):hx===uH.PPS?Ox.push(Kx):hx===uH.SPS_EXT&&rx.push(Kx)}if(0===Hx.length)return null;if(0===Ox.length)return null;const Kx=Hx[0],hx=nH(Kx);bx(null!==hx);const cx=100===hx.profileIdc||110===hx.profileIdc||122===hx.profileIdc||144===hx.profileIdc;return{configurationVersion:1,avcProfileIndication:hx.profileIdc,profileCompatibility:hx.constraintFlags,avcLevelIndication:hx.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:Hx,pictureParameterSets:Ox,chromaFormat:cx?hx.chromaFormatIdc:null,bitDepthLumaMinus8:cx?hx.bitDepthLumaMinus8:null,bitDepthChromaMinus8:cx?hx.bitDepthChromaMinus8:null,sequenceParameterSetExt:cx?rx:null}}catch(Hx){return zH._error("Error building AVC Decoder Configuration Record:",Hx),null}},sH={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},nH=xx=>{try{const Hx=MH(xx),Ox=new IH(Hx);Ox.skipBits(1),Ox.skipBits(2);if(7!==Ox.readBits(5))return null;const rx=Ox.readAlignedByte(),Kx=Ox.readAlignedByte(),hx=Ox.readAlignedByte();px(Ox);let cx=1,Jx=0,tx=0,Sx=0;if(100===rx||110===rx||122===rx||244===rx||44===rx||83===rx||86===rx||118===rx||128===rx){cx=px(Ox),3===cx&&(Sx=Ox.readBits(1)),Jx=px(Ox),tx=px(Ox),Ox.skipBits(1);if(Ox.readBits(1))for(let xx=0;xx<(3!==cx?8:12);xx++){if(Ox.readBits(1)){const Hx=xx<6?16:64;let rx=8,Kx=8;for(let xx=0;xx<Hx;xx++){if(0!==Kx){Kx=(rx+Ex(Ox)+256)%256}rx=0===Kx?rx:Kx}}}}px(Ox);const Dx=px(Ox);if(0===Dx)px(Ox);else if(1===Dx){Ox.skipBits(1),Ex(Ox),Ex(Ox);const xx=px(Ox);for(let Hx=0;Hx<xx;Hx++)Ex(Ox)}px(Ox),Ox.skipBits(1);const ox=px(Ox),ix=px(Ox),Xx=16*(ox+1),Ix=16*(ix+1);let jx=Xx,Nx=Ix;const Ax=Ox.readBits(1);Ax||Ox.skipBits(1),Ox.skipBits(1);if(Ox.readBits(1)){const xx=px(Ox),Hx=px(Ox),rx=px(Ox),Kx=px(Ox);let hx,Jx;if(0===(0===Sx?cx:0))hx=1,Jx=2-Ax;else{hx=3===cx?1:2,Jx=(1===cx?2:1)*(2-Ax)}jx-=hx*(xx+Hx),Nx-=Jx*(rx+Kx)}let fx=2,Tx=2,ax=2,Px=0,zx={num:1,den:1},Wx=null,Yx=null,Fx=null,ux=null;const dx=Ox.pos;if(Ox.readBits(1)){if(Ox.readBits(1)){const xx=Ox.readBits(8);if(255===xx)zx={num:Ox.readBits(16),den:Ox.readBits(16)};else{const Hx=sH[xx];Hx&&(zx=Hx)}}Ox.readBits(1)&&Ox.skipBits(1);if(Ox.readBits(1)){Ox.skipBits(3),Px=Ox.readBits(1);Ox.readBits(1)&&(fx=Ox.readBits(8),Tx=Ox.readBits(8),ax=Ox.readBits(8))}Ox.readBits(1)&&(px(Ox),px(Ox));Ox.readBits(1)&&(Ox.skipBits(32),Ox.skipBits(32),Ox.skipBits(1));const xx=Ox.readBits(1);xx&&lH(Ox);const Hx=Ox.readBits(1);Hx&&lH(Ox),(xx||Hx)&&Ox.skipBits(1),Ox.skipBits(1),Fx=Ox.pos,ux=Ox.readBits(1),ux&&(Ox.skipBits(1),px(Ox),px(Ox),px(Ox),px(Ox),Wx=px(Ox),Yx=px(Ox))}if(null===Wx){bx(null===Yx);if(44!==rx&&86!==rx&&100!==rx&&110!==rx&&122!==rx&&244!==rx||!(16&Kx)){const xx=ox+1,Hx=(2-Ax)*(ix+1),Ox=IO.find((xx=>xx.level>=hx))??lx(IO),rx=Math.min(Math.floor(Ox.maxDpbMbs/(xx*Hx)),16);Wx=rx,Yx=rx}else Wx=0,Yx=0}return bx(null!==Yx),{emulationUnpreventedBytes:Hx,profileIdc:rx,constraintFlags:Kx,levelIdc:hx,frameMbsOnlyFlag:Ax,chromaFormatIdc:cx,bitDepthLumaMinus8:Jx,bitDepthChromaMinus8:tx,codedWidth:Xx,codedHeight:Ix,displayWidth:jx,displayHeight:Nx,pixelAspectRatio:zx,colourPrimaries:fx,matrixCoefficients:ax,transferCharacteristics:Tx,fullRangeFlag:Px,numReorderFrames:Wx,maxDecFrameBuffering:Yx,vuiParametersFlagBitOffset:dx,bitstreamRestrictionFlagBitOffset:Fx,bitstreamRestrictionFlag:ux}}catch(Hx){return zH._error("Error parsing AVC SPS:",Hx),null}},lH=xx=>{const Hx=px(xx);xx.skipBits(4),xx.skipBits(4);for(let Ox=0;Ox<=Hx;Ox++)px(xx),px(xx),xx.skipBits(1);xx.skipBits(5),xx.skipBits(5),xx.skipBits(5),xx.skipBits(5)},eH=xx=>xx>>1&63,pH=xx=>{try{const Hx=[],Ox=[],rx=[],Kx=[];for(const tx of GH(xx)){const hx=xx.subarray(tx.offset,tx.offset+tx.length),cx=eH(hx[0]);cx===dH.VPS_NUT?Hx.push(hx):cx===dH.SPS_NUT?Ox.push(hx):cx===dH.PPS_NUT?rx.push(hx):cx!==dH.PREFIX_SEI_NUT&&cx!==dH.SUFFIX_SEI_NUT||Kx.push(hx)}if(0===Ox.length||0===rx.length)return null;const hx=(xx=>{try{const Hx=new IH(MH(xx));Hx.skipBits(16),Hx.readBits(4);const Ox=Hx.readBits(3),rx=Hx.readBits(1),{general_profile_space:Kx,general_tier_flag:hx,general_profile_idc:cx,general_profile_compatibility_flags:Jx,general_constraint_indicator_flags:tx,general_level_idc:Sx}=EH(Hx,Ox);px(Hx);const Dx=px(Hx);let ox=0;3===Dx&&(ox=Hx.readBits(1));const ix=px(Hx),Xx=px(Hx);let Ix=ix,jx=Xx;if(Hx.readBits(1)){const xx=px(Hx),Ox=px(Hx),rx=px(Hx),Kx=px(Hx);let hx=1,cx=1;const Jx=0===ox?Dx:0;1===Jx?(hx=2,cx=2):2===Jx&&(hx=2,cx=1),Ix-=(xx+Ox)*hx,jx-=(rx+Kx)*cx}const Nx=px(Hx),Ax=px(Hx);px(Hx);const fx=Hx.readBits(1);let Tx=0;for(let xx=fx?0:Ox;xx<=Ox;xx++)px(Hx),Tx=px(Hx),px(Hx);px(Hx),px(Hx),px(Hx),px(Hx),px(Hx),px(Hx),Hx.readBits(1)&&Hx.readBits(1)&&RH(Hx),Hx.skipBits(1),Hx.skipBits(1),Hx.readBits(1)&&(Hx.skipBits(4),Hx.skipBits(4),px(Hx),px(Hx),Hx.skipBits(1));const ax=px(Hx);if(UH(Hx,ax),Hx.readBits(1)){const xx=px(Hx);for(let Ox=0;Ox<xx;Ox++)px(Hx),Hx.skipBits(1)}Hx.skipBits(1),Hx.skipBits(1);let Px=2,zx=2,Wx=2,Yx=0,Fx=0,ux={num:1,den:1};if(Hx.readBits(1)){const xx=LH(Hx,Ox);ux=xx.pixelAspectRatio,Px=xx.colourPrimaries,zx=xx.transferCharacteristics,Wx=xx.matrixCoefficients,Yx=xx.fullRangeFlag,Fx=xx.minSpatialSegmentationIdc}return{displayWidth:Ix,displayHeight:jx,pixelAspectRatio:ux,colourPrimaries:Px,transferCharacteristics:zx,matrixCoefficients:Wx,fullRangeFlag:Yx,maxDecFrameBuffering:Tx+1,spsMaxSubLayersMinus1:Ox,spsTemporalIdNestingFlag:rx,generalProfileSpace:Kx,generalTierFlag:hx,generalProfileIdc:cx,generalProfileCompatibilityFlags:Jx,generalConstraintIndicatorFlags:tx,generalLevelIdc:Sx,chromaFormatIdc:Dx,bitDepthLumaMinus8:Nx,bitDepthChromaMinus8:Ax,minSpatialSegmentationIdc:Fx}}catch(Hx){return zH._error("Error parsing HEVC SPS:",Hx),null}})(Ox[0]);if(!hx)return null;let cx=0;if(rx.length>0){const xx=rx[0],Hx=new IH(MH(xx));Hx.skipBits(16),px(Hx),px(Hx),Hx.skipBits(1),Hx.skipBits(1),Hx.skipBits(3),Hx.skipBits(1),Hx.skipBits(1),px(Hx),px(Hx),Ex(Hx),Hx.skipBits(1),Hx.skipBits(1),Hx.readBits(1)&&px(Hx),Ex(Hx),Ex(Hx),Hx.skipBits(1),Hx.skipBits(1),Hx.skipBits(1),Hx.skipBits(1);const Ox=Hx.readBits(1),Kx=Hx.readBits(1);cx=Ox||Kx?Ox&&!Kx?2:!Ox&&Kx?3:0:0}const Jx=[...Hx.length?[{arrayCompleteness:1,nalUnitType:dH.VPS_NUT,nalUnits:Hx}]:[],...Ox.length?[{arrayCompleteness:1,nalUnitType:dH.SPS_NUT,nalUnits:Ox}]:[],...rx.length?[{arrayCompleteness:1,nalUnitType:dH.PPS_NUT,nalUnits:rx}]:[],...Kx.length?[{arrayCompleteness:1,nalUnitType:eH(Kx[0][0]),nalUnits:Kx}]:[]];return{configurationVersion:1,generalProfileSpace:hx.generalProfileSpace,generalTierFlag:hx.generalTierFlag,generalProfileIdc:hx.generalProfileIdc,generalProfileCompatibilityFlags:hx.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:hx.generalConstraintIndicatorFlags,generalLevelIdc:hx.generalLevelIdc,minSpatialSegmentationIdc:hx.minSpatialSegmentationIdc,parallelismType:cx,chromaFormatIdc:hx.chromaFormatIdc,bitDepthLumaMinus8:hx.bitDepthLumaMinus8,bitDepthChromaMinus8:hx.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:hx.spsMaxSubLayersMinus1+1,temporalIdNested:hx.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:Jx}}catch(Hx){return zH._error("Error building HEVC Decoder Configuration Record:",Hx),null}},EH=(xx,Hx)=>{const Ox=xx.readBits(2),rx=xx.readBits(1),Kx=xx.readBits(5);let hx=0;for(let Dx=0;Dx<32;Dx++)hx=hx<<1|xx.readBits(1);const cx=new Uint8Array(6);for(let Dx=0;Dx<6;Dx++)cx[Dx]=xx.readBits(8);const Jx=xx.readBits(8),tx=[],Sx=[];for(let Dx=0;Dx<Hx;Dx++)tx.push(xx.readBits(1)),Sx.push(xx.readBits(1));if(Hx>0)for(let Dx=Hx;Dx<8;Dx++)xx.skipBits(2);for(let Dx=0;Dx<Hx;Dx++)tx[Dx]&&xx.skipBits(88),Sx[Dx]&&xx.skipBits(8);return{general_profile_space:Ox,general_tier_flag:rx,general_profile_idc:Kx,general_profile_compatibility_flags:hx,general_constraint_indicator_flags:cx,general_level_idc:Jx}},RH=xx=>{for(let Hx=0;Hx<4;Hx++)for(let Ox=0;Ox<(3===Hx?2:6);Ox++){if(xx.readBits(1)){const Ox=Math.min(64,1<<4+(Hx<<1));Hx>1&&Ex(xx);for(let Hx=0;Hx<Ox;Hx++)Ex(xx)}else px(xx)}},UH=(xx,Hx)=>{const Ox=[];for(let rx=0;rx<Hx;rx++)Ox[rx]=qH(xx,rx,Hx,Ox)},qH=(xx,Hx,Ox,rx)=>{let Kx=0,hx=0,cx=0;if(0!==Hx&&(hx=xx.readBits(1)),hx){if(Hx===Ox){cx=Hx-(px(xx)+1)}else cx=Hx-1;xx.readBits(1),px(xx);const hx=rx[cx]??0;for(let Hx=0;Hx<=hx;Hx++){xx.readBits(1)||xx.readBits(1)}Kx=rx[cx]}else{const Hx=px(xx),Ox=px(xx);for(let rx=0;rx<Hx;rx++)px(xx),xx.readBits(1);for(let rx=0;rx<Ox;rx++)px(xx),xx.readBits(1);Kx=Hx+Ox}return Kx},LH=(xx,Hx)=>{let Ox=2,rx=2,Kx=2,hx=0,cx=0,Jx={num:1,den:1};if(xx.readBits(1)){const Hx=xx.readBits(8);if(255===Hx)Jx={num:xx.readBits(16),den:xx.readBits(16)};else{const xx=sH[Hx];xx&&(Jx=xx)}}return xx.readBits(1)&&xx.readBits(1),xx.readBits(1)&&(xx.readBits(3),hx=xx.readBits(1),xx.readBits(1)&&(Ox=xx.readBits(8),rx=xx.readBits(8),Kx=xx.readBits(8))),xx.readBits(1)&&(px(xx),px(xx)),xx.readBits(1),xx.readBits(1),xx.readBits(1),xx.readBits(1)&&(px(xx),px(xx),px(xx),px(xx)),xx.readBits(1)&&(xx.readBits(32),xx.readBits(32),xx.readBits(1)&&px(xx),xx.readBits(1)&&VH(xx,!0,Hx)),xx.readBits(1)&&(xx.readBits(1),xx.readBits(1),xx.readBits(1),cx=px(xx),px(xx),px(xx),px(xx),px(xx)),{pixelAspectRatio:Jx,colourPrimaries:Ox,transferCharacteristics:rx,matrixCoefficients:Kx,fullRangeFlag:hx,minSpatialSegmentationIdc:cx}},VH=(xx,Hx,Ox)=>{let rx=!1,Kx=!1,hx=!1;Hx&&(rx=1===xx.readBits(1),Kx=1===xx.readBits(1),(rx||Kx)&&(hx=1===xx.readBits(1),hx&&(xx.readBits(8),xx.readBits(5),xx.readBits(1),xx.readBits(5)),xx.readBits(4),xx.readBits(4),hx&&xx.readBits(4),xx.readBits(5),xx.readBits(5),xx.readBits(5)));for(let cx=0;cx<=Ox;cx++){let Hx=!0;1===xx.readBits(1)||(Hx=1===xx.readBits(1));let Ox=!1;Hx?px(xx):Ox=1===xx.readBits(1);let cx=1;if(!Ox){cx=px(xx)+1}rx&&wH(xx,cx,hx),Kx&&wH(xx,cx,hx)}},wH=(xx,Hx,Ox)=>{for(let rx=0;rx<Hx;rx++)px(xx),px(xx),Ox&&(px(xx),px(xx)),xx.readBits(1)};var BH;!function(xx){xx[xx.audAllowed=0]="audAllowed",xx[xx.beforeFirstVcl=1]="beforeFirstVcl",xx[xx.afterFirstVcl=2]="afterFirstVcl",xx[xx.eoBitstreamAllowed=3]="eoBitstreamAllowed",xx[xx.noMoreDataAllowed=4]="noMoreDataAllowed"}(BH||(BH={}));const ZH=xx=>{const Hx=Ux(xx),Ox=Hx.getUint8(9),rx=Hx.getUint16(10,!0),Kx=Hx.getUint32(12,!0),hx=Hx.getInt16(16,!0),cx=Hx.getUint8(18);let Jx=null;return cx&&(Jx=xx.subarray(19,21+Ox)),{outputChannelCount:Ox,preSkip:rx,inputSampleRate:Kx,outputGain:hx,channelMappingFamily:cx,channelMappingTable:Jx}};var gH;!function(xx){xx[xx.STREAMINFO=0]="STREAMINFO",xx[xx.VORBIS_COMMENT=4]="VORBIS_COMMENT",xx[xx.PICTURE=6]="PICTURE"}(gH||(gH={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const CH=[1,2,3,6],kH=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],yH=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],vH=[16,16,20,20,0,24,24,0],xO=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],HO=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],OO=[32e3,44100,48e3,0],rO=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],KO=[512,1024,2048,4096],hO=xx=>{const Hx=cO(xx),Ox=Ux(xx);let rx=Hx?4*Math.ceil(Hx.frameSize/4):0,Kx=null;for(;rx+4<=xx.length&&1683496997===Ox.getUint32(rx);){const Hx=JO(xx.subarray(rx));if(!Hx)break;Kx??=Hx,rx+=Hx.frameSize}if(Hx)return{frameSize:Kx?rx:Hx.frameSize,sampleRate:Hx.sampleRate,numberOfChannels:Hx.numberOfChannels,sampleCount:Hx.sampleCount,channelLayout:Hx.channelLayout,pcmResolution:Hx.pcmResolution,bitRate:Hx.bitRate,core:Hx,hasExtensions:null!==Kx};if(!Kx?.asset)return null;const{asset:hx}=Kx;return{frameSize:rx,sampleRate:hx.sampleRate,numberOfChannels:hx.numberOfChannels,sampleCount:hx.sampleCount,channelLayout:hx.channelLayout,pcmResolution:hx.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},cO=xx=>{if(xx.length<18)return null;if(127!==xx[0]||254!==xx[1]||128!==xx[2]||1!==xx[3])return null;const Hx=new IH(xx);if(Hx.skipBits(32),Hx.skipBits(1),31!==Hx.readBits(5))return null;const Ox=Hx.readBits(1),rx=Hx.readBits(7)+1;if(rx%8!==0)return null;const Kx=Hx.readBits(14)+1;if(Kx<96)return null;const hx=Hx.readBits(6);if(hx>=xO.length)return null;const cx=kH[Hx.readBits(4)];if(0===cx)return null;const Jx=yH[Hx.readBits(5)];if(0!==Hx.readBits(1))return null;Hx.skipBits(4),Hx.skipBits(5);const tx=Hx.readBits(2);if(3===tx)return null;Hx.skipBits(1),Ox&&Hx.skipBits(16),Hx.skipBits(7);const Sx=vH[Hx.readBits(3)];if(0===Sx)return null;const Dx=0!==tx;return{frameSize:Kx,sampleRate:cx,numberOfChannels:xO[hx]+(Dx?1:0),sampleCount:32*rx,channelLayout:HO[hx]|(Dx?8:0),amode:hx,lfePresent:Dx,bitRate:Jx,pcmResolution:Sx}},JO=xx=>{if(xx.length<10)return null;if(100!==xx[0]||88!==xx[1]||32!==xx[2]||37!==xx[3])return null;const Hx=new IH(xx);Hx.skipBits(32),Hx.skipBits(8);const Ox=Hx.readBits(2),rx=Hx.readBits(1),Kx=8+4*rx,hx=16+4*rx;Hx.skipBits(Kx);const cx=Hx.readBits(hx)+1,Jx={frameSize:cx,asset:null};if(!Hx.readBits(1))return Jx;const tx=OO[Hx.readBits(2)],Sx=512*(Hx.readBits(3)+1);Hx.readBits(1)&&Hx.skipBits(36);const Dx=Hx.readBits(3)+1,ox=Hx.readBits(3)+1,ix=[];for(let Ax=0;Ax<Dx;Ax++)ix.push(Hx.readBits(Ox+1));for(const Ax of ix)Hx.skipBits(8*HH(Ax));if(Hx.readBits(1)){Hx.skipBits(2);const xx=Hx.readBits(2)+1<<2,Ox=Hx.readBits(2)+1;Hx.skipBits(Ox*xx)}for(let Ax=0;Ax<ox;Ax++)Hx.skipBits(hx);Hx.skipBits(9),Hx.skipBits(3),Hx.readBits(1)&&Hx.skipBits(4),Hx.readBits(1)&&Hx.skipBits(24),Hx.readBits(1)&&Hx.skipBits(8*(Hx.readBits(10)+1));const Xx=Hx.readBits(5)+1,Ix=rO[Hx.readBits(4)],jx=Hx.readBits(8)+1;let Nx=0;if(Hx.readBits(1)&&(jx>2&&Hx.skipBits(1),jx>6&&Hx.skipBits(1),Hx.readBits(1))){const xx=Hx.readBits(2)+1<<2;Nx=Hx.readBits(xx)}return 0===tx||Hx.getBitsLeft()<0?Jx:{frameSize:cx,asset:{sampleRate:Ix,numberOfChannels:jx,sampleCount:Math.round(Sx*Ix/tx),channelLayout:Nx,pcmResolution:Xx}}},tO=xx=>{const Hx=new Uint8Array(20),Ox=Ux(Hx);Ox.setUint32(0,xx.sampleRate),Ox.setUint32(4,xx.bitRate),Ox.setUint32(8,xx.bitRate),Hx[12]=xx.pcmResolution;const rx=xx.core&&!xx.hasExtensions?1:0,Kx=new IH(Hx);return Kx.seekToByte(13),Kx.writeBits(2,Math.max(KO.indexOf(xx.sampleCount),0)),Kx.writeBits(5,rx),Kx.writeBits(1,xx.core?.lfePresent?1:0),Kx.writeBits(6,xx.core?.amode??0),Kx.writeBits(14,xx.core?xx.core.frameSize-1:0),Kx.writeBits(1,0),Kx.writeBits(3,0),Kx.writeBits(16,xx.channelLayout),Kx.writeBits(1,0),Kx.writeBits(1,0),Kx.writeBits(1,0),Kx.writeBits(5,0),Hx},SO=["avc","hevc","vp9","av1","vp8","prores"],DO=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],oO=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],iO=[...oO,...DO],XO=["webvtt"],IO=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],jO=["ap4x","ap4h","apch","apcn","apcs","apco"],NO=["dtsc","dtsh","dtsl","dtse"],AO=xx=>{const Hx=xx.split("."),Ox=Number(Hx[1]),rx=Hx[2],Kx=(Ox<<5)+Number(rx.slice(0,-1)),hx="H"===rx.slice(-1)?1:0,cx=Number(Hx[3]);return[129,Kx,(hx<<7)+((8===cx?0:1)<<6)+((12===cx?1:0)<<5)+((Hx[4]?Number(Hx[4]):0)<<4)+((Hx[5]?Number(Hx[5][0]):1)<<3)+((Hx[5]?Number(Hx[5][1]):1)<<2)+(Hx[5]?Number(Hx[5][2]):0),0]},fO=/^pcm-([usf])(\\d+)(be)?$/,TO=xx=>{if(bx(DO.includes(xx)),"ulaw"===xx)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===xx)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const Hx=fO.exec(xx);let Ox;bx(Hx),Ox="u"===Hx[1]?"unsigned":"s"===Hx[1]?"signed":"float";return{dataType:Ox,sampleSize:Number(Hx[2])/8,littleEndian:"be"!==Hx[3],silentValue:"pcm-u8"===xx?128:0}},aO=xx=>xx.startsWith("avc1")||xx.startsWith("avc3")?"avc":xx.startsWith("hev1")||xx.startsWith("hvc1")?"hevc":"vp8"===xx?"vp8":xx.startsWith("vp09")?"vp9":xx.startsWith("av01")?"av1":jO.includes(xx)?"prores":"mp3"===xx||"mp4a.69"===xx||"mp4a.6B"===xx||"mp4a.6b"===xx||"mp4a.40.34"===xx?"mp3":xx.startsWith("mp4a.40.")||"mp4a.67"===xx?"aac":"opus"===xx||"Opus"===xx?"opus":"vorbis"===xx?"vorbis":"flac"===xx?"flac":"ac-3"===xx||"ac3"===xx?"ac3":"ec-3"===xx||"eac3"===xx?"eac3":NO.includes(xx)?"dts":"ulaw"===xx?"ulaw":"alaw"===xx?"alaw":fO.test(xx)?xx:"webvtt"===xx?"webvtt":null,PO=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...jO],zO=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,WO=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,YO=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,FO=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,uO=(xx,Hx)=>{if(!xx)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof xx)throw new TypeError("Video chunk metadata must be an object.");if(!xx.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof xx.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof xx.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!PO.some((Hx=>xx.decoderConfig.codec.startsWith(Hx))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(xx.decoderConfig.codedWidth)||xx.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(xx.decoderConfig.codedHeight)||xx.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==xx.decoderConfig.displayAspectWidth&&(!Number.isInteger(xx.decoderConfig.displayAspectWidth)||xx.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==xx.decoderConfig.displayAspectHeight&&(!Number.isInteger(xx.decoderConfig.displayAspectHeight)||xx.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==xx.decoderConfig.displayAspectWidth!==(void 0!==xx.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==xx.decoderConfig.description&&!gx(xx.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==xx.decoderConfig.colorSpace){const{colorSpace:Hx}=xx.decoderConfig;if("object"!==typeof Hx)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const Ox=Object.keys(Vx);if(null!=Hx.primaries&&!Ox.includes(Hx.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Ox.join(", ")}.`);const rx=Object.keys(wx);if(null!=Hx.transfer&&!rx.includes(Hx.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${rx.join(", ")}.`);const Kx=Object.keys(Bx);if(null!=Hx.matrix&&!Kx.includes(Hx.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Kx.join(", ")}.`);if(null!=Hx.fullRange&&"boolean"!==typeof Hx.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(xx.decoderConfig.codec.startsWith("avc1")||xx.decoderConfig.codec.startsWith("avc3")){if(!zO.test(xx.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(xx.decoderConfig.codec.startsWith("hev1")||xx.decoderConfig.codec.startsWith("hvc1")){if(!WO.test(xx.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(xx.decoderConfig.codec.startsWith("vp8")){if("vp8"!==xx.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(xx.decoderConfig.codec.startsWith("vp09")){if(!YO.test(xx.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(xx.decoderConfig.codec.startsWith("av01")){if(!FO.test(xx.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(jO.some((Hx=>xx.decoderConfig.codec.startsWith(Hx)))&&!jO.some((Hx=>xx.decoderConfig.codec===Hx)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${jO.join(", ")}.`);if(null!==Hx&&aO(xx.decoderConfig.codec)!==Hx)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${xx.decoderConfig.codec}\' does not fit to the track codec \'${Hx}\'.`)},dO=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],GO=(xx,Hx)=>{if(!xx)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof xx)throw new TypeError("Audio chunk metadata must be an object.");if(!xx.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof xx.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof xx.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!dO.some((Hx=>xx.decoderConfig.codec.startsWith(Hx))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(xx.decoderConfig.sampleRate)||xx.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(xx.decoderConfig.numberOfChannels)||xx.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==xx.decoderConfig.description&&!gx(xx.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(xx.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==xx.decoderConfig.codec&&"mp4a.6B"!==xx.decoderConfig.codec&&"mp4a.6b"!==xx.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(xx.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(xx.decoderConfig.codec.startsWith("mp3")||xx.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==xx.decoderConfig.codec&&"mp4a.69"!==xx.decoderConfig.codec&&"mp4a.6B"!==xx.decoderConfig.codec&&"mp4a.6b"!==xx.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(xx.decoderConfig.codec.startsWith("opus")){if("opus"!==xx.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(xx.decoderConfig.description&&xx.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(xx.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==xx.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!xx.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(xx.decoderConfig.codec.startsWith("flac")){if("flac"!==xx.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const Hx=42;if(!xx.decoderConfig.description||xx.decoderConfig.description.byteLength<Hx)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(xx.decoderConfig.codec.startsWith("ac-3")||xx.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==xx.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(xx.decoderConfig.codec.startsWith("ec-3")||xx.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==xx.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(xx.decoderConfig.codec.startsWith("dts")){if(!NO.includes(xx.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${NO.join(", ")}.`)}else if((xx.decoderConfig.codec.startsWith("pcm")||xx.decoderConfig.codec.startsWith("ulaw")||xx.decoderConfig.codec.startsWith("alaw"))&&!DO.includes(xx.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${DO.join(", ")}).`);if(null!==Hx&&aO(xx.decoderConfig.codec)!==Hx)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${xx.decoderConfig.codec}\' does not fit to the track codec \'${Hx}\'.`)},bO=xx=>{if(!xx)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof xx)throw new TypeError("Subtitle metadata must be an object.");if(!xx.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof xx.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof xx.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var MO;!function(xx){xx[xx.FrameCount=1]="FrameCount",xx[xx.FileSize=2]="FileSize",xx[xx.Toc=4]="Toc"}(MO||(MO={}));class QO{constructor(xx,Hx,Ox,rx,Kx){this.bytes=xx,this.view=Hx,this.offset=Ox,this.start=rx,this.end=Kx,this.bufferPos=rx-Ox}static tempFromBytes(xx){return new QO(xx,Ux(xx),0,0,xx.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(xx){this.bufferPos=xx-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(xx){this.bufferPos+=xx}slice(xx){let Hx=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-xx;if(xx<this.start||xx+Hx>this.end)throw new RangeError("Slicing outside of original slice.");return new QO(this.bytes,this.view,this.offset,xx,xx+Hx)}}const mO=(xx,Hx)=>{if(xx.filePos<xx.start||xx.filePos+Hx>xx.end)throw new RangeError(`Tried reading [${xx.filePos}, ${xx.filePos+Hx}), but slice is [${xx.start}, ${xx.end}). This is likely an internal error, please report it alongside the file that caused it.`)},sO=(xx,Hx)=>{mO(xx,Hx);const Ox=xx.bytes.subarray(xx.bufferPos,xx.bufferPos+Hx);return xx.bufferPos+=Hx,Ox};var nO,lO;!function(xx){xx[xx.Unsynchronisation=128]="Unsynchronisation",xx[xx.ExtendedHeader=64]="ExtendedHeader",xx[xx.ExperimentalIndicator=32]="ExperimentalIndicator",xx[xx.Footer=16]="Footer"}(nO||(nO={})),function(xx){xx[xx.ISO_8859_1=0]="ISO_8859_1",xx[xx.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",xx[xx.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",xx[xx.UTF_8=3]="UTF_8"}(lO||(lO={}));class eO{constructor(xx){this.mutex=new Cx,this.trackTimestampInfo=new WeakMap,this.output=xx}onTrackClose(xx){}validateTimestamp(xx,Hx,Ox){let rx=this.trackTimestampInfo.get(xx);if(rx){if(Ox&&(rx.maxTimestampBeforeLastKeyPacket=rx.maxTimestamp),null!==rx.maxTimestampBeforeLastKeyPacket&&Hx<rx.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Hx}s, but largest timestamp is ${rx.maxTimestampBeforeLastKeyPacket}s.`);rx.maxTimestamp=Math.max(rx.maxTimestamp,Hx)}else{if(!Ox)throw new Error("First packet must be a key packet.");rx={maxTimestamp:Hx,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(xx,rx)}}}const pO=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const EO=xx=>{const Hx=Math.floor(xx/36e5),Ox=Math.floor(xx%36e5/6e4),rx=Math.floor(xx%6e4/1e3),Kx=xx%1e3;return Hx.toString().padStart(2,"0")+":"+Ox.toString().padStart(2,"0")+":"+rx.toString().padStart(2,"0")+"."+Kx.toString().padStart(3,"0")};class RO{constructor(xx){this.writer=xx,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(xx){this.helperView.setUint32(0,xx,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(xx){this.helperView.setUint32(0,Math.floor(xx/2**32),!1),this.helperView.setUint32(4,xx,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(xx){for(let Hx=0;Hx<xx.length;Hx++)this.helperView.setUint8(Hx%8,xx.charCodeAt(Hx)),Hx%8===7&&this.writer.write(this.helper);xx.length%8!==0&&this.writer.write(this.helper.subarray(0,xx.length%8))}writeBox(xx){if(this.offsets.set(xx,this.writer.getPos()),xx.contents&&!xx.children)this.writeBoxHeader(xx,xx.size??xx.contents.byteLength+8),this.writer.write(xx.contents);else{const Hx=this.writer.getPos();if(this.writeBoxHeader(xx,0),xx.contents&&this.writer.write(xx.contents),xx.children)for(const Kx of xx.children)Kx&&this.writeBox(Kx);const Ox=this.writer.getPos(),rx=xx.size??Ox-Hx;this.writer.seek(Hx),this.writeBoxHeader(xx,rx),this.writer.seek(Ox)}}writeBoxHeader(xx,Hx){this.writeU32(xx.largeSize?1:Hx),this.writeAscii(xx.type),xx.largeSize&&this.writeU64(Hx)}measureBoxHeader(xx){return 8+(xx.largeSize?8:0)}patchBox(xx){const Hx=this.offsets.get(xx);bx(void 0!==Hx);const Ox=this.writer.getPos();this.writer.seek(Hx),this.writeBox(xx),this.writer.seek(Ox)}measureBox(xx){if(xx.contents&&!xx.children){return this.measureBoxHeader(xx)+xx.contents.byteLength}{let Hx=this.measureBoxHeader(xx);if(xx.contents&&(Hx+=xx.contents.byteLength),xx.children)for(const Ox of xx.children)Ox&&(Hx+=this.measureBox(Ox));return Hx}}}const UO=new Uint8Array(8),qO=new DataView(UO.buffer),LO=xx=>[(xx%256+256)%256],VO=xx=>(qO.setUint16(0,xx,!1),[UO[0],UO[1]]),wO=xx=>(qO.setInt16(0,xx,!1),[UO[0],UO[1]]),BO=xx=>(qO.setUint32(0,xx,!1),[UO[1],UO[2],UO[3]]),ZO=xx=>(qO.setUint32(0,xx,!1),[UO[0],UO[1],UO[2],UO[3]]),gO=xx=>(qO.setInt32(0,xx,!1),[UO[0],UO[1],UO[2],UO[3]]),CO=xx=>(qO.setUint32(0,Math.floor(xx/2**32),!1),qO.setUint32(4,xx,!1),[UO[0],UO[1],UO[2],UO[3],UO[4],UO[5],UO[6],UO[7]]),kO=xx=>(qO.setInt32(0,Math.floor(xx/2**32),!1),qO.setUint32(4,xx,!1),[UO[0],UO[1],UO[2],UO[3],UO[4],UO[5],UO[6],UO[7]]),yO=xx=>(qO.setInt16(0,256*xx,!1),[UO[0],UO[1]]),vO=xx=>(qO.setInt32(0,65536*xx,!1),[UO[0],UO[1],UO[2],UO[3]]),xr=xx=>(qO.setInt32(0,2**30*xx,!1),[UO[0],UO[1],UO[2],UO[3]]),Hr=(xx,Hx)=>{const Ox=[];let rx=xx;do{let xx=127&rx;rx>>=7,Ox.length>0&&(xx|=128),Ox.push(xx),void 0!==Hx&&Hx--}while(rx>0||Hx);return Ox.reverse()},Or=function(xx){let Hx=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const Ox=Array(xx.length).fill(null).map(((Hx,Ox)=>xx.charCodeAt(Ox)));return Hx&&Ox.push(0),Ox},rr=xx=>[vO(xx[0]),vO(xx[1]),xr(xx[2]),vO(xx[3]),vO(xx[4]),xr(xx[5]),vO(xx[6]),vO(xx[7]),xr(xx[8])],Kr=(xx,Hx,Ox)=>({type:xx,contents:Hx&&new Uint8Array(Hx.flat(10)),children:Ox}),hr=(xx,Hx,Ox,rx,Kx)=>Kr(xx,[LO(Hx),BO(Ox),rx??[]],Kx),cr=()=>Kr("styp",[Or("iso5"),ZO(0),Or("iso5"),Or("iso6"),Or("mp41"),Or("cmfc"),Or("dash")]),Jr=(xx,Hx)=>{const Ox=Math.max(0,xx.minWrittenTimestamp);let rx=Math.max(0,xx.maxWrittenEndTimestamp-Ox);return Number.isFinite(rx)||(rx=0),hr("sidx",1,0,[ZO(1),ZO(eK),CO(EK(Ox,eK)),CO(0),VO(0),VO(1),ZO(2147483647&Hx),ZO(EK(rx,eK)),ZO(0)])},tr=xx=>({type:"mdat",largeSize:xx}),Sr=xx=>Kr("moov",void 0,[Dr(xx.creationTime,xx.trackDatas),...xx.trackDatas.map((Hx=>or(Hx,xx.creationTime))),xx.isFragmented?yr(xx.trackDatas):null,iK(xx)]),Dr=(xx,Hx)=>{const Ox=Math.max(0,...Hx.map((xx=>Math.max(0,EK(RK(xx),eK)+EK(xx.startTimestampOffset??0,eK))))),rx=Math.max(0,...Hx.map((xx=>xx.track.id)))+1,Kx=!ex(xx)||!ex(Ox),hx=Kx?CO:ZO;return hr("mvhd",+Kx,0,[hx(xx),hx(xx),ZO(eK),hx(Ox),vO(1),yO(1),Array(10).fill(0),rr(Qx),Array(24).fill(0),ZO(rx)])},or=(xx,Hx)=>{const Ox=pK(xx),rx=null!==xx.startTimestampOffset&&0!==xx.startTimestampOffset;return Kr("trak",void 0,[ir(xx,Hx),rx?Xr(xx):null,Ir(xx,Hx),void 0!==Ox.name?Kr("udta",void 0,[Kr("name",[...Lx.encode(Ox.name)])]):null])},ir=(xx,Hx)=>{const Ox=Math.max(0,EK(RK(xx),eK)+EK(xx.startTimestampOffset??0,eK)),rx=!ex(Hx)||!ex(Ox),Kx=rx?CO:ZO;let hx;if("video"===xx.type&&xx.track.metadata.transformationMatrix)hx=xx.track.metadata.transformationMatrix;else if("video"===xx.type){const{rotation:Hx,flip:Ox}=xx.track.metadata;hx=((xx,Hx,Ox)=>{const[rx,Kx,,hx,cx]=xx,Jx=Math.abs(rx)*Hx+Math.abs(hx)*Ox,tx=Math.abs(Kx)*Hx+Math.abs(cx)*Ox;return nx(nx(sx(-Hx/2,-Ox/2),xx),sx(Jx/2,tx/2))})(nx(mx(Hx??0),[Ox?-1:1,0,0,0,1,0,0,0,1]),xx.info.width,xx.info.height)}else hx=Qx;let cx=2;!1!==xx.track.metadata.disposition?.default&&(cx|=1);const Jx="video"===xx.type?0:"audio"===xx.type?1:"subtitle"===xx.type?2:yx(xx);return hr("tkhd",+rx,cx,[Kx(Hx),Kx(Hx),ZO(xx.track.id),ZO(0),Kx(Ox),Array(8).fill(0),VO(0),VO(Jx),yO("audio"===xx.type?1:0),VO(0),rr(hx),vO("video"===xx.type?xx.info.width:0),vO("video"===xx.type?xx.info.height:0)])},Xr=xx=>{const Hx=xx.startTimestampOffset;if(bx(null!==Hx),Hx>0){const Ox=EK(Hx,eK),rx=EK(RK(xx),eK),Kx=!ex(Ox)||!ex(rx),hx=Kx?CO:ZO,cx=Kx?kO:gO;return Kr("edts",void 0,[hr("elst",Kx?1:0,0,[ZO(2),hx(Ox),cx(-1),vO(1),hx(rx),cx(0),vO(1)])])}{const rx=EK(-Hx,xx.timescale),Kx=Math.max(0,EK(RK(xx),eK)+EK(Hx,eK)),hx=!((Ox=rx)>=-(2**31)&&Ox<2**31)||!ex(Kx),cx=hx?CO:ZO,Jx=hx?kO:gO;return Kr("edts",void 0,[hr("elst",hx?1:0,0,[ZO(1),cx(Kx),Jx(rx),vO(1)])])}var Ox},Ir=(xx,Hx)=>Kr("mdia",void 0,[jr(xx,Hx),fr(!0,Nr[xx.type],Ar[xx.type]),Tr(xx)]),jr=(xx,Hx)=>{const Ox=EK(RK(xx),xx.timescale),rx=!ex(Hx)||!ex(Ox),Kx=rx?CO:ZO;return hr("mdhd",+rx,0,[Kx(Hx),Kx(Hx),ZO(xx.timescale),Kx(Ox),VO(uK(xx.track.metadata.languageCode??xH)),VO(0)])},Nr={video:"vide",audio:"soun",subtitle:"text"},Ar={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},fr=function(xx,Hx,Ox){let rx=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return hr("hdlr",0,0,[xx?Or("mhlr"):ZO(0),Or(Hx),Or(rx),ZO(0),ZO(0),Or(Ox,!0)])},Tr=xx=>Kr("minf",void 0,[ar[xx.type](),Pr(),Yr(xx)]),ar={video:()=>hr("vmhd",0,1,[VO(0),VO(0),VO(0),VO(0)]),audio:()=>hr("smhd",0,0,[VO(0),VO(0)]),subtitle:()=>hr("nmhd",0,0)},Pr=()=>Kr("dinf",void 0,[zr()]),zr=()=>hr("dref",0,0,[ZO(1)],[Wr()]),Wr=()=>hr("url ",0,1),Yr=xx=>{const Hx=xx.compositionTimeOffsetTable.length>1||xx.compositionTimeOffsetTable.some((xx=>0!==xx.sampleCompositionTimeOffset));return Kr("stbl",void 0,[Fr(xx),Vr(xx),Hx?Cr(xx):null,Hx?kr(xx):null,Br(xx),Zr(xx),gr(xx),wr(xx)])},Fr=xx=>{let Hx;if("video"===xx.type)Hx=ur(aK(xx.track.source._codec,xx.info.decoderConfig.codec),xx);else if("audio"===xx.type){const Ox=zK(xx.track.source._codec,xx.info.decoderConfig.codec,xx.muxer.isQuickTime);bx(Ox),Hx=Qr(Ox,xx)}else"subtitle"===xx.type&&(Hx=Lr(YK[xx.track.source._codec],xx));return bx(Hx),hr("stsd",0,0,[ZO(1)],[Hx])},ur=(xx,Hx)=>Kr(xx,[Array(6).fill(0),VO(1),VO(0),VO(0),Array(12).fill(0),VO(Hx.info.width),VO(Hx.info.height),ZO(4718592),ZO(4718592),ZO(0),VO(1),LO(18),Or(FH),Array(13).fill(0),VO(Hx.info.hasAlphaChannel?32:24),wO(65535)],[PK[Hx.track.source._codec]?.(Hx)??null,Gr(Hx),Zx(Hx.info.decoderConfig.colorSpace)?null:br(Hx),dr(Hx)]),dr=xx=>0===xx.avgBitrate&&0===xx.maxBitrate?null:Kr("btrt",[ZO(0),ZO(xx.maxBitrate),ZO(xx.avgBitrate)]),Gr=xx=>xx.info.pixelAspectRatio.num===xx.info.pixelAspectRatio.den?null:Kr("pasp",[ZO(xx.info.pixelAspectRatio.num),ZO(xx.info.pixelAspectRatio.den)]),br=xx=>{const Hx=xx.info.decoderConfig.colorSpace;return Kr("colr",[Or(xx.muxer.isQuickTime?"nclc":"nclx"),VO(null!=Hx?.primaries?Vx[Hx.primaries]:2),VO(null!=Hx?.transfer?wx[Hx.transfer]:2),VO(null!=Hx?.matrix?Bx[Hx.matrix]:2),xx.muxer.isQuickTime?[]:LO((Hx?.fullRange?1:0)<<7)])},Mr=xx=>{if(!xx.info.decoderConfig)return null;const Hx=xx.info.decoderConfig,Ox=Hx.codec.split("."),rx=Number(Ox[1]),Kx=Number(Ox[2]),hx=(Number(Ox[3])<<4)+((Ox[4]?Number(Ox[4]):1)<<1)+(Ox[8]?Number(Ox[8]):Number(Hx.colorSpace?.fullRange??0)),cx=Ox[5]?Number(Ox[5]):Hx.colorSpace?.primaries?Vx[Hx.colorSpace.primaries]:1,Jx=Ox[6]?Number(Ox[6]):Hx.colorSpace?.transfer?wx[Hx.colorSpace.transfer]:1,tx=Ox[7]?Number(Ox[7]):Hx.colorSpace?.matrix?Bx[Hx.colorSpace.matrix]:1;return hr("vpcC",1,0,[LO(rx),LO(Kx),LO(hx),LO(cx),LO(Jx),LO(tx),VO(0)])},Qr=(xx,Hx)=>{let Ox,rx=0,Kx=16;const hx=DO.includes(Hx.track.source._codec);if(hx){const xx=Hx.track.source._codec,{sampleSize:Ox}=TO(xx);Kx=8*Ox,Kx>16&&(rx=1)}if(Hx.muxer.isQuickTime&&(rx=1),0===rx)Ox=[Array(6).fill(0),VO(1),VO(rx),VO(0),ZO(0),VO(Hx.info.numberOfChannels),VO(Kx),VO(0),VO(0),VO(Hx.info.sampleRate<65536?Hx.info.sampleRate:0),VO(0)];else{const xx=hx?0:-2;Ox=[Array(6).fill(0),VO(1),VO(rx),VO(0),ZO(0),VO(Hx.info.numberOfChannels),VO(Math.min(Kx,16)),wO(xx),VO(0),VO(Hx.info.sampleRate<65536?Hx.info.sampleRate:0),VO(0),hx?[ZO(1),ZO(Kx/8),ZO(Hx.info.numberOfChannels*Kx/8)]:[ZO(0),ZO(0),ZO(0)],ZO(2)]}return Kr(xx,Ox,[WK(Hx.track.source._codec,Hx.muxer.isQuickTime)?.(Hx)??null,dr(Hx)])},mr=xx=>{let Hx;switch(xx.track.source._codec){case"aac":Hx=64;break;case"mp3":Hx=107;break;case"vorbis":Hx=221;break;default:throw new Error(`Unhandled audio codec: ${xx.track.source._codec}`)}let Ox=[...LO(Hx),...LO(21),...BO(0),...ZO(xx.maxBitrate),...ZO(xx.avgBitrate)];if(xx.info.decoderConfig.description){const Hx=Rx(xx.info.decoderConfig.description);Ox=[...Ox,...LO(5),...Hr(Hx.byteLength),...Hx]}return Ox=[...VO(1),...LO(0),...LO(4),...Hr(Ox.length),...Ox,...LO(6),...LO(1),...LO(2)],Ox=[...LO(3),...Hr(Ox.length),...Ox],hr("esds",0,0,Ox)},sr=xx=>Kr("wave",void 0,[nr(xx),lr(xx),Kr("\\0\\0\\0\\0")]),nr=xx=>Kr("frma",[Or(zK(xx.track.source._codec,xx.info.decoderConfig.codec,xx.muxer.isQuickTime))]),lr=xx=>{const{littleEndian:Hx}=TO(xx.track.source._codec);return Kr("enda",[VO(+Hx)])},er=xx=>{let Hx=xx.info.numberOfChannels,Ox=3840,rx=xx.info.sampleRate,Kx=0,hx=0,cx=new Uint8Array(0);const Jx=xx.info.decoderConfig?.description;if(Jx){bx(Jx.byteLength>=18);const xx=Rx(Jx),tx=ZH(xx);Hx=tx.outputChannelCount,Ox=tx.preSkip,rx=tx.inputSampleRate,Kx=tx.outputGain,hx=tx.channelMappingFamily,tx.channelMappingTable&&(cx=tx.channelMappingTable)}return Kr("dOps",[LO(0),LO(Hx),VO(Ox),ZO(rx),wO(Kx),LO(hx),...cx])},pr=xx=>{const Hx=xx.info.decoderConfig?.description;bx(Hx);const Ox=Rx(Hx);return hr("dfLa",0,0,[...Ox.subarray(4)])},Er=xx=>{const{littleEndian:Hx,sampleSize:Ox}=TO(xx.track.source._codec);return hr("pcmC",0,0,[LO(+Hx),LO(8*Ox)])},Rr=xx=>{bx(xx.info.primingPacket);const Hx=(xx=>{if(xx.length<7)return null;if(11!==xx[0]||119!==xx[1])return null;const Hx=new IH(xx);Hx.skipBits(16),Hx.skipBits(16);const Ox=Hx.readBits(2);if(3===Ox)return null;const rx=Hx.readBits(6),Kx=Hx.readBits(5);if(Kx>8)return null;const hx=Hx.readBits(3),cx=Hx.readBits(3);return 0!==(1&cx)&&1!==cx&&Hx.skipBits(2),0!==(4&cx)&&Hx.skipBits(2),2===cx&&Hx.skipBits(2),{fscod:Ox,bsid:Kx,bsmod:hx,acmod:cx,lfeon:Hx.readBits(1),bitRateCode:Math.floor(rx/2)}})(xx.info.primingPacket.data);if(!Hx)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const Ox=new Uint8Array(3),rx=new IH(Ox);return rx.writeBits(2,Hx.fscod),rx.writeBits(5,Hx.bsid),rx.writeBits(3,Hx.bsmod),rx.writeBits(3,Hx.acmod),rx.writeBits(1,Hx.lfeon),rx.writeBits(5,Hx.bitRateCode),rx.writeBits(5,0),Kr("dac3",[...Ox])},Ur=xx=>{bx(xx.info.primingPacket);const Hx=(xx=>{if(xx.length<6)return null;if(11!==xx[0]||119!==xx[1])return null;const Hx=new IH(xx);Hx.skipBits(16);const Ox=Hx.readBits(2);if(Hx.skipBits(3),0!==Ox&&2!==Ox)return null;const rx=Hx.readBits(11),Kx=Hx.readBits(2);let hx,cx=0;3===Kx?(cx=Hx.readBits(2),hx=3):hx=Hx.readBits(2);const Jx=Hx.readBits(3),tx=Hx.readBits(1),Sx=Hx.readBits(5);if(Sx<11||Sx>16)return null;const Dx=CH[hx];let ox;return ox=Kx<3?WH[Kx]/1e3:YH[cx]/1e3,{dataRate:Math.round((rx+1)*ox/(16*Dx)),substreams:[{fscod:Kx,fscod2:cx,bsid:Sx,bsmod:0,acmod:Jx,lfeon:tx,numDepSub:0,chanLoc:0}]}})(xx.info.primingPacket.data);if(!Hx)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let Ox=16;for(const cx of Hx.substreams)Ox+=23,cx.numDepSub>0?Ox+=9:Ox+=1;const rx=Math.ceil(Ox/8),Kx=new Uint8Array(rx),hx=new IH(Kx);hx.writeBits(13,Hx.dataRate),hx.writeBits(3,Hx.substreams.length-1);for(const cx of Hx.substreams)hx.writeBits(2,cx.fscod),hx.writeBits(5,cx.bsid),hx.writeBits(1,0),hx.writeBits(1,0),hx.writeBits(3,cx.bsmod),hx.writeBits(3,cx.acmod),hx.writeBits(1,cx.lfeon),hx.writeBits(3,0),hx.writeBits(4,cx.numDepSub),cx.numDepSub>0?hx.writeBits(9,cx.chanLoc):hx.writeBits(1,0);return Kr("dec3",[...Kx])},qr=xx=>{bx(xx.info.primingPacket);const Hx=hO(xx.info.primingPacket.data);if(!Hx)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Kr("ddts",[...tO(Hx)])},Lr=(xx,Hx)=>Kr(xx,[Array(6).fill(0),VO(1)],[FK[Hx.track.source._codec](Hx),dr(Hx)]),Vr=xx=>hr("stts",0,0,[ZO(xx.timeToSampleTable.length),xx.timeToSampleTable.map((xx=>[ZO(xx.sampleCount),ZO(xx.sampleDelta)]))]),wr=xx=>{if(xx.samples.every((xx=>"key"===xx.type)))return null;const Hx=[...xx.samples.entries()].filter((xx=>{let[,Hx]=xx;return"key"===Hx.type}));return hr("stss",0,0,[ZO(Hx.length),Hx.map((xx=>{let[Hx]=xx;return ZO(Hx+1)}))])},Br=xx=>hr("stsc",0,0,[ZO(xx.compactlyCodedChunkTable.length),xx.compactlyCodedChunkTable.map((xx=>[ZO(xx.firstChunk),ZO(xx.samplesPerChunk),ZO(1)]))]),Zr=xx=>{if("audio"===xx.type&&xx.info.requiresPcmTransformation){const{sampleSize:Hx}=TO(xx.track.source._codec);return hr("stsz",0,0,[ZO(Hx*xx.info.numberOfChannels),ZO(xx.samples.reduce(((Hx,Ox)=>Hx+EK(Ox.duration,xx.timescale)),0))])}return hr("stsz",0,0,[ZO(0),ZO(xx.samples.length),xx.samples.map((xx=>ZO(xx.size)))])},gr=xx=>xx.finalizedChunks.length>0&&lx(xx.finalizedChunks).offset>=2**32?hr("co64",0,0,[ZO(xx.finalizedChunks.length),xx.finalizedChunks.map((xx=>CO(xx.offset)))]):hr("stco",0,0,[ZO(xx.finalizedChunks.length),xx.finalizedChunks.map((xx=>ZO(xx.offset)))]),Cr=xx=>hr("ctts",1,0,[ZO(xx.compositionTimeOffsetTable.length),xx.compositionTimeOffsetTable.map((xx=>[ZO(xx.sampleCount),gO(xx.sampleCompositionTimeOffset)]))]),kr=xx=>{let Hx=1/0,Ox=-1/0,rx=1/0,Kx=-1/0;bx(xx.compositionTimeOffsetTable.length>0),bx(xx.samples.length>0);for(let cx=0;cx<xx.compositionTimeOffsetTable.length;cx++){const rx=xx.compositionTimeOffsetTable[cx];Hx=Math.min(Hx,rx.sampleCompositionTimeOffset),Ox=Math.max(Ox,rx.sampleCompositionTimeOffset)}for(let cx=0;cx<xx.samples.length;cx++){const Hx=xx.samples[cx];rx=Math.min(rx,EK(Hx.timestamp,xx.timescale)),Kx=Math.max(Kx,EK(Hx.timestamp+Hx.duration,xx.timescale))}const hx=Math.max(-Hx,0);return Kx>=2**31?null:hr("cslg",0,0,[gO(hx),gO(Hx),gO(Ox),gO(rx),gO(Kx)])},yr=xx=>Kr("mvex",void 0,xx.map(vr)),vr=xx=>hr("trex",0,0,[ZO(xx.track.id),ZO(1),ZO(0),ZO(0),ZO(0)]),xK=(xx,Hx)=>Kr("moof",void 0,[HK(xx),...Hx.map(rK)]),HK=xx=>hr("mfhd",0,0,[ZO(xx)]),OK=xx=>{let Hx=0,Ox=0;const rx="delta"===xx.type;return Ox|=+rx,Hx|=rx?1:2,Hx<<24|Ox<<16},rK=xx=>Kr("traf",void 0,[KK(xx),hK(xx),cK(xx)]),KK=xx=>{bx(xx.currentChunk);let Hx=0;Hx|=8,Hx|=16,Hx|=32,Hx|=131072;const Ox=xx.currentChunk.samples[1]??xx.currentChunk.samples[0],rx={duration:Ox.timescaleUnitsToNextSample,size:Ox.size,flags:OK(Ox)};return hr("tfhd",0,131128,[ZO(xx.track.id),ZO(rx.duration),ZO(rx.size),ZO(rx.flags)])},hK=xx=>(bx(xx.currentChunk),hr("tfdt",1,0,[CO(EK(xx.currentChunk.startTimestamp,xx.timescale))])),cK=xx=>{bx(xx.currentChunk);const Hx=xx.currentChunk.samples.map((xx=>xx.timescaleUnitsToNextSample)),Ox=xx.currentChunk.samples.map((xx=>xx.size)),rx=xx.currentChunk.samples.map(OK),Kx=xx.currentChunk.samples.map((Hx=>EK(Hx.timestamp-Hx.decodeTimestamp,xx.timescale))),hx=new Set(Hx),cx=new Set(Ox),Jx=new Set(rx),tx=new Set(Kx),Sx=2===Jx.size&&rx[0]!==rx[1],Dx=hx.size>1,ox=cx.size>1,ix=!Sx&&Jx.size>1,Xx=tx.size>1||[...tx].some((xx=>0!==xx));let Ix=0;return Ix|=1,Ix|=4*+Sx,Ix|=256*+Dx,Ix|=512*+ox,Ix|=1024*+ix,Ix|=2048*+Xx,hr("trun",1,Ix,[ZO(xx.currentChunk.samples.length),ZO(xx.currentChunk.offset-xx.currentChunk.moofOffset||0),Sx?ZO(rx[0]):[],xx.currentChunk.samples.map(((xx,hx)=>[Dx?ZO(Hx[hx]):[],ox?ZO(Ox[hx]):[],ix?ZO(rx[hx]):[],Xx?gO(Kx[hx]):[]]))])},JK=xx=>hr("tfra",1,0,[ZO(xx.track.id),ZO(63),ZO(xx.finalizedChunks.length),xx.finalizedChunks.map((Hx=>[CO(EK(Hx.samples[0].timestamp,xx.timescale)),CO(Hx.moofOffset),ZO(Hx.trafIndex+1),ZO(1),ZO(1)]))]),tK=()=>hr("mfro",0,0,[ZO(0)]),SK=()=>Kr("vtte"),DK=(xx,Hx,Ox,rx,Kx)=>Kr("vttc",void 0,[null!==Kx?Kr("vsid",[gO(Kx)]):null,null!==Ox?Kr("iden",[...Lx.encode(Ox)]):null,null!==Hx?Kr("ctim",[...Lx.encode(EO(Hx))]):null,null!==rx?Kr("sttg",[...Lx.encode(rx)]):null,Kr("payl",[...Lx.encode(xx)])]),oK=xx=>Kr("vtta",[...Lx.encode(xx)]),iK=xx=>{const Hx=[],Ox=xx.format._options.metadataFormat??"auto",rx=xx.output._metadataTags;if("mdir"===Ox||"auto"===Ox&&!xx.isQuickTime){const xx=AK(rx);xx&&Hx.push(xx)}else if("mdta"===Ox){const xx=fK(rx);xx&&Hx.push(xx)}else("udta"===Ox||"auto"===Ox&&xx.isQuickTime)&&XK(Hx,xx.output._metadataTags);return 0===Hx.length?null:Kr("udta",void 0,Hx)},XK=(xx,Hx)=>{for(const{key:Ox,value:rx}of cH(Hx))switch(Ox){case"title":xx.push(IK("\\xa9nam",rx));break;case"description":xx.push(IK("\\xa9des",rx));break;case"artist":xx.push(IK("\\xa9ART",rx));break;case"album":xx.push(IK("\\xa9alb",rx));break;case"albumArtist":xx.push(IK("albr",rx));break;case"genre":xx.push(IK("\\xa9gen",rx));break;case"date":xx.push(IK("\\xa9day",rx.toISOString().slice(0,10)));break;case"comment":xx.push(IK("\\xa9cmt",rx));break;case"lyrics":xx.push(IK("\\xa9lyr",rx));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:yx(Ox)}if(Hx.raw)for(const Ox in Hx.raw){const rx=Hx.raw[Ox];null==rx||4!==Ox.length||xx.some((xx=>xx.type===Ox))||("string"===typeof rx?xx.push(IK(Ox,rx)):rx instanceof Uint8Array&&xx.push(Kr(Ox,Array.from(rx))))}},IK=(xx,Hx)=>{const Ox=Lx.encode(Hx);return Kr(xx,[VO(Ox.length),VO(uK("und")),Array.from(Ox)])},jK={"image/jpeg":13,"image/png":14,"image/bmp":27},NK=(xx,Hx)=>{const Ox=[];for(const{key:rx,value:Kx}of cH(xx))switch(rx){case"title":Ox.push({key:Hx?"title":"\\xa9nam",value:TK(Kx)});break;case"description":Ox.push({key:Hx?"description":"\\xa9des",value:TK(Kx)});break;case"artist":Ox.push({key:Hx?"artist":"\\xa9ART",value:TK(Kx)});break;case"album":Ox.push({key:Hx?"album":"\\xa9alb",value:TK(Kx)});break;case"albumArtist":Ox.push({key:Hx?"album_artist":"aART",value:TK(Kx)});break;case"comment":Ox.push({key:Hx?"comment":"\\xa9cmt",value:TK(Kx)});break;case"genre":Ox.push({key:Hx?"genre":"\\xa9gen",value:TK(Kx)});break;case"beatsPerMinute":Hx||Ox.push({key:"tmpo",value:Kr("data",[ZO(21),ZO(0),VO(Kx)])});break;case"lyrics":Ox.push({key:Hx?"lyrics":"\\xa9lyr",value:TK(Kx)});break;case"date":Ox.push({key:Hx?"date":"\\xa9day",value:TK(Kx.toISOString().slice(0,10))});break;case"images":for(const xx of Kx)"coverFront"===xx.kind&&Ox.push({key:"covr",value:Kr("data",[ZO(jK[xx.mimeType]??0),ZO(0),Array.from(xx.data)])});break;case"trackNumber":if(Hx){const Hx=void 0!==xx.tracksTotal?`${Kx}/${xx.tracksTotal}`:Kx.toString();Ox.push({key:"track",value:TK(Hx)})}else Ox.push({key:"trkn",value:Kr("data",[ZO(0),ZO(0),VO(0),VO(Kx),VO(xx.tracksTotal??0),VO(0)])});break;case"discNumber":Hx||Ox.push({key:"disc",value:Kr("data",[ZO(0),ZO(0),VO(0),VO(Kx),VO(xx.discsTotal??0),VO(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:yx(rx)}if(xx.raw)for(const rx in xx.raw){const Kx=xx.raw[rx];null==Kx||!Hx&&4!==rx.length||Ox.some((xx=>xx.key===rx))||("string"===typeof Kx?Ox.push({key:rx,value:TK(Kx)}):Kx instanceof Uint8Array?Ox.push({key:rx,value:Kr("data",[ZO(0),ZO(0),Array.from(Kx)])}):Kx instanceof iH&&Ox.push({key:rx,value:Kr("data",[ZO(jK[Kx.mimeType]??0),ZO(0),Array.from(Kx.data)])}))}return Ox},AK=xx=>{const Hx=NK(xx,!1);return 0===Hx.length?null:hr("meta",0,0,void 0,[fr(!1,"mdir","","appl"),Kr("ilst",void 0,Hx.map((xx=>Kr(xx.key,void 0,[xx.value]))))])},fK=xx=>{const Hx=NK(xx,!0);return 0===Hx.length?null:Kr("meta",void 0,[fr(!1,"mdta",""),hr("keys",0,0,[ZO(Hx.length)],Hx.map((xx=>Kr("mdta",[...Lx.encode(xx.key)])))),Kr("ilst",void 0,Hx.map(((xx,Hx)=>{const Ox=String.fromCharCode(...ZO(Hx+1));return Kr(Ox,void 0,[xx.value])})))])},TK=xx=>Kr("data",[ZO(1),ZO(0),...Lx.encode(xx)]),aK=(xx,Hx)=>{switch(xx){case"avc":return Hx.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return Hx}},PK={avc:xx=>xx.info.decoderConfig&&Kr("avcC",[...Rx(xx.info.decoderConfig.description)]),hevc:xx=>xx.info.decoderConfig&&Kr("hvcC",[...Rx(xx.info.decoderConfig.description)]),vp8:Mr,vp9:Mr,av1:xx=>Kr("av1C",AO(xx.info.decoderConfig.codec)),prores:null},zK=(xx,Hx,Ox)=>{switch(xx){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return Hx}if(Ox)switch(xx){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(xx){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},WK=(xx,Hx)=>{switch(xx){case"aac":case"mp3":case"vorbis":return mr;case"opus":return er;case"flac":return pr;case"ac3":return Rr;case"eac3":return Ur;case"dts":return qr}if(Hx)switch(xx){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return sr}else switch(xx){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Er}return null},YK={webvtt:"wvtt"},FK={webvtt:xx=>Kr("vttC",[...Lx.encode(xx.info.config.description)])},uK=xx=>{bx(3===xx.length);let Hx=0;for(let Ox=0;Ox<3;Ox++)Hx<<=5,Hx+=xx.charCodeAt(Ox)-96;return Hx};class dK{constructor(xx,Hx){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,xx._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=xx,xx._setMonotonicity(Hx),xx._writerAcquired=!0}start(){bx(!this.started),this.target._start(),this.started=!0}write(xx){bx(this.started&&!this.finalized),this.maybeTrackWrites(xx),this.target._write(xx,this.pos),this.pos+=xx.byteLength}seek(xx){this.pos=xx}getPos(){return this.pos}async flush(){return bx(this.started&&!this.finalized),this.target._flush()}async finalize(){bx(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(xx){if(!this.trackedWrites)return;let Hx=this.getPos();if(Hx<this.trackedStart){if(Hx+xx.byteLength<=this.trackedStart)return;xx=xx.subarray(this.trackedStart-Hx),Hx=0}const Ox=Hx+xx.byteLength-this.trackedStart;let rx=this.trackedWrites.byteLength;for(;rx<Ox;)rx*=2;if(rx!==this.trackedWrites.byteLength){const xx=new Uint8Array(rx);xx.set(this.trackedWrites,0),this.trackedWrites=xx}this.trackedWrites.set(xx,Hx-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,Hx+xx.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const xx={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,xx}}Ox(10);class GK extends DH{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(xx){!1!==this._monotonicity&&(this._monotonicity=xx)}_dispatchWrite(xx,Hx){this.onwrite?.(xx,Hx),this._emit("write",{start:xx,end:Hx})}slice(xx){if(!Number.isInteger(xx)||xx<0)throw new TypeError("offset must be a non-negative integer.");return new sK(this,xx)}}const bK=65536,MK=2**32;class QK extends GK{constructor(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!xx||"object"!==typeof xx)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==xx.onFinalize&&"function"!==typeof xx.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=xx,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(bK,{maxByteLength:MK})}catch{this._buffer=new ArrayBuffer(bK),this._supportsResize=!1}else this._buffer=new ArrayBuffer(bK);this._bytes=new Uint8Array(this._buffer)}_ensureSize(xx){let Hx=this._buffer.byteLength;for(;Hx<xx;)Hx*=2;if(Hx!==this._buffer.byteLength){if(Hx>MK)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(Hx);else{const xx=new ArrayBuffer(Hx),Ox=new Uint8Array(xx);Ox.set(this._bytes,0),this._buffer=xx,this._bytes=Ox}}}_start(){}_write(xx,Hx){this._ensureSize(Hx+xx.byteLength),this._bytes.set(xx,Hx),this._maxPos=Math.max(this._maxPos,Hx+xx.byteLength),this._dispatchWrite(Hx,Hx+xx.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(xx,Hx){return this._bytes.slice(xx,Hx)}}class mK extends GK{_start(){}_write(xx,Hx){this._dispatchWrite(Hx,Hx+xx.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class sK extends GK{constructor(xx,Hx){super(),this._baseTarget=xx,this._offset=Hx}_start(){}_write(xx,Hx){this._baseTarget._write(xx,this._offset+Hx),this._dispatchWrite(Hx,Hx+xx.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(xx){super._setMonotonicity(xx),this._baseTarget._setMonotonicity(xx)}}class nK{constructor(xx,Hx){if(this.rootPath=xx,this.getTarget=Hx,"string"!==typeof xx)throw new TypeError("rootPath must be a string.");if("function"!==typeof Hx)throw new TypeError("getTarget must be a function.")}}const lK=xx=>{const Hx=xx.filePos,Ox=sO(xx,9),rx=new IH(Ox);if(4095!==rx.readBits(12))return null;rx.skipBits(1);if(0!==rx.readBits(2))return null;const Kx=rx.readBits(1),hx=rx.readBits(2)+1,cx=rx.readBits(4);if(15===cx)return null;rx.skipBits(1);const Jx=rx.readBits(3);if(0===Jx)throw new Error("ADTS frames with channel configuration 0 are not supported.");rx.skipBits(1),rx.skipBits(1),rx.skipBits(1),rx.skipBits(1);const tx=rx.readBits(13);rx.skipBits(11);const Sx=rx.readBits(2)+1;if(1!==Sx)throw new Error("ADTS frames with more than one AAC frame are not supported.");let Dx=null;return 1===Kx?xx.filePos-=2:Dx=rx.readBits(16),{objectType:hx,samplingFrequencyIndex:cx,channelConfiguration:Jx,frameLength:tx,numberOfAacFrames:Sx,crcCheck:Dx,startPos:Hx}},eK=57600,pK=xx=>{const Hx={},Ox=xx.track;return void 0!==Ox.metadata.name&&(Hx.name=Ox.metadata.name),Hx},EK=function(xx,Hx){const Ox=xx*Hx;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(Ox):Ox},RK=xx=>{if(0===xx.samples.length)return 0;let Hx=1/0,Ox=-1/0;for(let rx=0;rx<xx.samples.length;rx++){const Kx=xx.samples[rx];Kx.timestamp<Hx&&(Hx=Kx.timestamp),Kx.timestamp+Kx.duration>Ox&&(Ox=Kx.timestamp+Kx.duration)}return Hx===1/0?0:Ox-Hx};class UK extends eO{constructor(xx,Hx){super(xx),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new QK,this.auxWriter=new dK(this.auxTarget,!1),this.auxBoxWriter=new RO(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=kx(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=Hx,this.formatOptions={...Hx._options},this.isQuickTime=Hx instanceof oh,this.isCmaf=Hx instanceof Dh,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(Hx instanceof Dh?1/0:1),this.auxWriter.start()}async start(){const xx=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((xx=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:xx instanceof QK)),this.boxWriter=new RO(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof QK&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const xx=await this.output._getInitTarget(),Hx=new dK(xx,!0);Hx.start(),this.initWriter=Hx,this.initBoxWriter=new RO(Hx)}const Hx=this.output.tracks.some((xx=>xx.isVideoTrack()&&"avc"===xx.source._codec));{const xx=this.initBoxWriter??this.boxWriter;if(bx(xx),this.formatOptions.onFtyp&&xx.writer.startTrackingWrites(),xx.writeBox((xx=>{const Hx=512;return xx.isQuickTime?Kr("ftyp",[Or("qt  "),ZO(Hx),Or("qt  ")]):xx.fragmented?xx.cmaf?Kr("ftyp",[Or("iso5"),ZO(Hx),Or("iso5"),Or("iso6"),Or("mp41"),Or("cmfc"),Or("dash")]):Kr("ftyp",[Or("iso5"),ZO(Hx),Or("iso5"),Or("iso6"),Or("mp41")]):Kr("ftyp",[Or("isom"),ZO(Hx),Or("isom"),xx.holdsAvc?Or("avc1"):[],Or("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:Hx,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:Hx,start:Ox}=xx.writer.stopTrackingWrites();this.formatOptions.onFtyp(Hx,Ox)}this.ftypSize=xx.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const Ox of this.output.tracks)if(void 0===Ox.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(bx(this.writer),bx(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=tr(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const Ox of this.output.tracks)Ox.isVideoTrack()&&Ox.metadata.decoderConfig?this.getVideoTrackData(Ox,Ox.metadata.primingPacket??null,{decoderConfig:Ox.metadata.decoderConfig}):Ox.isAudioTrack()&&Ox.metadata.decoderConfig&&this.getAudioTrackData(Ox,Ox.metadata.primingPacket??null,{decoderConfig:Ox.metadata.decoderConfig});xx()}allTracksAreKnown(){for(const xx of this.output.tracks)if(!xx.source._closed&&!this.trackDatas.some((Hx=>Hx.track===xx)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const xx=this.trackDatas.map((xx=>{if("video"===xx.type)return xx.info.decoderConfig.codec;if("audio"===xx.type)return xx.info.decoderConfig.codec;return{webvtt:"wvtt"}[xx.track.source._codec]}));return(xx=>{let Hx=(xx.hasVideo?"video/":xx.hasAudio?"audio/":"application/")+(xx.isQuickTime?"quicktime":"mp4");xx.codecStrings.length>0&&(Hx+=`; codecs="${[...new Set(xx.codecStrings)].join(", ")}"`);return Hx})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((xx=>"video"===xx.type)),hasAudio:this.trackDatas.some((xx=>"audio"===xx.type)),codecStrings:xx})}getVideoTrackData(xx,Hx,Ox){const rx=this.trackDatas.find((Hx=>Hx.track===xx));if(rx)return rx;uO(Ox,xx.source._codec),bx(Ox),bx(Ox.decoderConfig);const Kx={...Ox.decoderConfig};bx(void 0!==Kx.codedWidth),bx(void 0!==Kx.codedHeight);let hx=!1;if("avc"!==xx.source._codec||Kx.description){if("hevc"===xx.source._codec&&!Kx.description){if(!Hx)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const xx=pH(Hx.data);if(!xx)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");Kx.description=(xx=>{const Hx=[];Hx.push(xx.configurationVersion),Hx.push((3&xx.generalProfileSpace)<<6|(1&xx.generalTierFlag)<<5|31&xx.generalProfileIdc),Hx.push(xx.generalProfileCompatibilityFlags>>>24&255),Hx.push(xx.generalProfileCompatibilityFlags>>>16&255),Hx.push(xx.generalProfileCompatibilityFlags>>>8&255),Hx.push(255&xx.generalProfileCompatibilityFlags),Hx.push(...xx.generalConstraintIndicatorFlags),Hx.push(255&xx.generalLevelIdc),Hx.push(240|xx.minSpatialSegmentationIdc>>8&15),Hx.push(255&xx.minSpatialSegmentationIdc),Hx.push(252|3&xx.parallelismType),Hx.push(252|3&xx.chromaFormatIdc),Hx.push(248|7&xx.bitDepthLumaMinus8),Hx.push(248|7&xx.bitDepthChromaMinus8),Hx.push(xx.avgFrameRate>>8&255),Hx.push(255&xx.avgFrameRate),Hx.push((3&xx.constantFrameRate)<<6|(7&xx.numTemporalLayers)<<3|(1&xx.temporalIdNested)<<2|3&xx.lengthSizeMinusOne),Hx.push(255&xx.arrays.length);for(const Ox of xx.arrays){Hx.push((1&Ox.arrayCompleteness)<<7|63&Ox.nalUnitType),Hx.push(Ox.nalUnits.length>>8&255),Hx.push(255&Ox.nalUnits.length);for(const xx of Ox.nalUnits){Hx.push(xx.length>>8&255),Hx.push(255&xx.length);for(let Ox=0;Ox<xx.length;Ox++)Hx.push(xx[Ox])}}return new Uint8Array(Hx)})(xx),hx=!0}}else{if(!Hx)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const xx=mH(Hx.data);if(!xx)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");Kx.description=(xx=>{const Hx=[];Hx.push(xx.configurationVersion),Hx.push(xx.avcProfileIndication),Hx.push(xx.profileCompatibility),Hx.push(xx.avcLevelIndication),Hx.push(252|3&xx.lengthSizeMinusOne),Hx.push(224|31&xx.sequenceParameterSets.length);for(const Ox of xx.sequenceParameterSets){const xx=Ox.byteLength;Hx.push(xx>>8),Hx.push(255&xx);for(let rx=0;rx<xx;rx++)Hx.push(Ox[rx])}Hx.push(xx.pictureParameterSets.length);for(const Ox of xx.pictureParameterSets){const xx=Ox.byteLength;Hx.push(xx>>8),Hx.push(255&xx);for(let rx=0;rx<xx;rx++)Hx.push(Ox[rx])}if((100===xx.avcProfileIndication||110===xx.avcProfileIndication||122===xx.avcProfileIndication||144===xx.avcProfileIndication)&&null!==xx.chromaFormat){bx(null!==xx.bitDepthLumaMinus8),bx(null!==xx.bitDepthChromaMinus8),bx(null!==xx.sequenceParameterSetExt),Hx.push(252|3&xx.chromaFormat),Hx.push(248|7&xx.bitDepthLumaMinus8),Hx.push(248|7&xx.bitDepthChromaMinus8),Hx.push(xx.sequenceParameterSetExt.length);for(const Ox of xx.sequenceParameterSetExt){const xx=Ox.byteLength;Hx.push(xx>>8),Hx.push(255&xx);for(let rx=0;rx<xx;rx++)Hx.push(Ox[rx])}}return new Uint8Array(Hx)})(xx),hx=!0}const cx=((xx,Hx)=>{const Ox=xx<0?-1:1;let rx=0,Kx=1,hx=1,cx=0,Jx=xx=Math.abs(xx);for(;;){const xx=Math.floor(Jx),tx=xx*hx+rx,Sx=xx*cx+Kx;if(Sx>Hx)return{num:Ox*hx,den:cx};if(rx=hx,Kx=cx,hx=tx,cx=Sx,Jx=1/(Jx-xx),!isFinite(Jx))break}return{num:Ox*hx,den:cx}})(1/(xx.metadata.frameRate??eK),1e6).den,Jx=Kx.displayAspectWidth,tx=Kx.displayAspectHeight,Sx=void 0===Jx||void 0===tx?{num:1,den:1}:tH({num:Jx*Kx.codedHeight,den:tx*Kx.codedWidth}),Dx="ap4h"===Kx.codec||"ap4x"===Kx.codec,ox={muxer:this,track:xx,type:"video",info:{width:Kx.codedWidth,height:Kx.codedHeight,pixelAspectRatio:Sx,decoderConfig:Kx,requiresAnnexBTransformation:hx,hasAlphaChannel:Dx},timescale:cx,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:xx.source._nominalBitrate??xx.metadata.averageBitrate??0,maxBitrate:xx.source._nominalBitrate??xx.metadata.bitrate??0};return this.trackDatas.push(ox),this.trackDatas.sort(((xx,Hx)=>xx.track.id-Hx.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),ox}getAudioTrackData(xx,Hx,Ox){const rx=this.trackDatas.find((Hx=>Hx.track===xx));if(rx)return rx;GO(Ox,xx.source._codec),bx(Ox),bx(Ox.decoderConfig);const Kx={...Ox.decoderConfig};let hx=!1;if("aac"===xx.source._codec&&!Kx.description){if(!Hx)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const xx=lK(QO.tempFromBytes(Hx.data));if(!xx)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const Ox=jH[xx.samplingFrequencyIndex],rx=NH[xx.channelConfiguration];if(void 0===Ox||void 0===rx)throw new Error("Invalid ADTS frame header.");Kx.description=AH({objectType:xx.objectType,outputSampleRate:Ox,outputNumberOfChannels:rx}),hx=!0}if(!Hx){if("ac3"===xx.source._codec||"eac3"===xx.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===xx.source._codec)throw new Error("DTS requires a priming packet.")}const cx={muxer:this,track:xx,type:"audio",info:{numberOfChannels:Ox.decoderConfig.numberOfChannels,sampleRate:Ox.decoderConfig.sampleRate,decoderConfig:Kx,requiresPcmTransformation:!this.isFragmented&&DO.includes(xx.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:hx,primingPacket:Hx},timescale:Kx.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:xx.source._nominalBitrate??xx.metadata.averageBitrate??0,maxBitrate:xx.source._nominalBitrate??xx.metadata.bitrate??0};return this.trackDatas.push(cx),this.trackDatas.sort(((xx,Hx)=>xx.track.id-Hx.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),cx}getSubtitleTrackData(xx,Hx){const Ox=this.trackDatas.find((Hx=>Hx.track===xx));if(Ox)return Ox;bO(Hx),bx(Hx),bx(Hx.config);const rx={muxer:this,track:xx,type:"subtitle",info:{config:Hx.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:xx.source._nominalBitrate??xx.metadata.averageBitrate??0,maxBitrate:xx.source._nominalBitrate??xx.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(rx),this.trackDatas.sort(((xx,Hx)=>xx.track.id-Hx.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),rx}async addEncodedVideoPacket(xx,Hx,Ox){const rx=await this.mutex.acquire();try{const rx=this.getVideoTrackData(xx,Hx,Ox);let Kx=Hx.data;if(rx.info.requiresAnnexBTransformation){const xx=[...GH(Kx)].map((xx=>Kx.subarray(xx.offset,xx.offset+xx.length)));if(0===xx.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");Kx=QH(xx,4)}this.validateTimestamp(rx.track,Hx.timestamp,"key"===Hx.type);const hx=this.createSampleForTrack(rx,Kx,Hx.timestamp,Hx.duration,Hx.type);await this.registerSample(rx,hx)}finally{rx()}}async addEncodedAudioPacket(xx,Hx,Ox){const rx=await this.mutex.acquire();try{const rx=this.getAudioTrackData(xx,Hx,Ox);let Kx=Hx.data;if(rx.info.requiresAdtsStripping){const xx=lK(QO.tempFromBytes(Kx));if(!xx)throw new Error("Expected ADTS frame, didn\'t get one.");const Hx=null===xx.crcCheck?7:9;Kx=Kx.subarray(Hx)}this.validateTimestamp(rx.track,Hx.timestamp,"key"===Hx.type);let hx=Hx.timestamp,cx=Hx.duration;if(rx.info.requiresPcmTransformation){const xx=TO(rx.info.decoderConfig.codec).sampleSize*rx.info.numberOfChannels;if(cx=Kx.byteLength/xx/rx.info.sampleRate,null!==rx.info.expectedNextPcmPacketTimestamp){const xx=hx-rx.info.expectedNextPcmPacketTimestamp;if(xx<.01)hx=rx.info.expectedNextPcmPacketTimestamp;else{const Hx=await this.padWithSilence(rx,rx.info.expectedNextPcmPacketTimestamp,xx);hx=rx.info.expectedNextPcmPacketTimestamp+Hx}}rx.info.expectedNextPcmPacketTimestamp=hx+cx}const Jx=this.createSampleForTrack(rx,Kx,hx,cx,Hx.type);await this.registerSample(rx,Jx)}finally{rx()}}async padWithSilence(xx,Hx,Ox){const rx=EK(Ox,xx.timescale);if(Ox=rx/xx.timescale,rx>0){const{sampleSize:Kx,silentValue:hx}=TO(xx.info.decoderConfig.codec),cx=rx*xx.info.numberOfChannels,Jx=new Uint8Array(Kx*cx).fill(hx),tx=this.createSampleForTrack(xx,new Uint8Array(Jx.buffer),Hx,Ox,"key");await this.registerSample(xx,tx)}return Ox}async addSubtitleCue(xx,Hx,Ox){const rx=await this.mutex.acquire();try{const rx=this.getSubtitleTrackData(xx,Ox);this.validateTimestamp(rx.track,Hx.timestamp,!0),"webvtt"===xx.source._codec&&(rx.cueQueue.push(Hx),await this.processWebVTTCues(rx,Hx.timestamp))}finally{rx()}}async processWebVTTCues(xx,Hx){for(;xx.cueQueue.length>0;){xx.lastCueEndTimestamp??=Math.min(0,xx.cueQueue[0].timestamp);const Ox=new Set([]);for(const tx of xx.cueQueue)bx(tx.timestamp<=Hx),bx(xx.lastCueEndTimestamp<=tx.timestamp+tx.duration),Ox.add(Math.max(tx.timestamp,xx.lastCueEndTimestamp)),Ox.add(tx.timestamp+tx.duration);const rx=[...Ox].sort(((xx,Hx)=>xx-Hx)),Kx=rx[0],hx=rx[1]??Kx;if(Hx<hx)break;if(xx.lastCueEndTimestamp<Kx){this.auxWriter.seek(0);const Hx=SK();this.auxBoxWriter.writeBox(Hx);const Ox=this.auxTarget._getSlice(0,this.auxWriter.getPos()),rx=this.createSampleForTrack(xx,Ox,xx.lastCueEndTimestamp,Kx-xx.lastCueEndTimestamp,"key");await this.registerSample(xx,rx),xx.lastCueEndTimestamp=Kx}this.auxWriter.seek(0);for(let Hx=0;Hx<xx.cueQueue.length;Hx++){const Ox=xx.cueQueue[Hx];if(Ox.timestamp>=hx)break;pO.lastIndex=0;const rx=pO.test(Ox.text),cx=Ox.timestamp+Ox.duration;let Jx=xx.cueToSourceId.get(Ox);if(void 0===Jx&&hx<cx&&(Jx=xx.nextSourceId++,xx.cueToSourceId.set(Ox,Jx)),Ox.notes){const xx=oK(Ox.notes);this.auxBoxWriter.writeBox(xx)}const tx=DK(Ox.text,rx?Kx:null,Ox.identifier??null,Ox.settings??null,Jx??null);this.auxBoxWriter.writeBox(tx),cx===hx&&xx.cueQueue.splice(Hx--,1)}const cx=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Jx=this.createSampleForTrack(xx,cx,Kx,hx-Kx,"key");await this.registerSample(xx,Jx),xx.lastCueEndTimestamp=hx}}createSampleForTrack(xx,Hx,Ox,rx,Kx){return{timestamp:Ox,decodeTimestamp:Ox,duration:rx,data:Hx,size:Hx.byteLength,type:Kx,timescaleUnitsToNextSample:EK(rx,xx.timescale)}}processTimestamps(xx,Hx){if(0===xx.timestampProcessingQueue.length)return;if("audio"===xx.type&&xx.info.requiresPcmTransformation){bx(!this.isFragmented),xx.startTimestampOffset??=xx.timestampProcessingQueue[0].timestamp;let Hx=0;for(let Ox=0;Ox<xx.timestampProcessingQueue.length;Ox++){const rx=xx.timestampProcessingQueue[Ox];Hx+=EK(rx.duration,xx.timescale)}if(0===xx.timeToSampleTable.length)xx.timeToSampleTable.push({sampleCount:Hx,sampleDelta:1});else{lx(xx.timeToSampleTable).sampleCount+=Hx}return void(xx.timestampProcessingQueue.length=0)}const Ox=xx.timestampProcessingQueue.map((xx=>xx.timestamp)).sort(((xx,Hx)=>xx-Hx));this.isFragmented?xx.startTimestampOffset??=Math.min(Ox[0],0):xx.startTimestampOffset??=Ox[0];for(let rx=0;rx<xx.timestampProcessingQueue.length;rx++){const Hx=xx.timestampProcessingQueue[rx];Hx.decodeTimestamp=Ox[rx];const Kx=EK(Hx.timestamp-Hx.decodeTimestamp,xx.timescale),hx=EK(Hx.duration,xx.timescale);if(null!==xx.lastTimescaleUnits){bx(xx.lastSample);const Ox=EK(Hx.decodeTimestamp,xx.timescale,!1),rx=Math.round(Ox-xx.lastTimescaleUnits);if(bx(rx>=0),xx.lastTimescaleUnits+=rx,xx.lastSample.timescaleUnitsToNextSample=rx,!this.isFragmented){let Hx=lx(xx.timeToSampleTable);if(bx(Hx),1===Hx.sampleCount){Hx.sampleDelta=rx;const Ox=xx.timeToSampleTable[xx.timeToSampleTable.length-2];Ox&&Ox.sampleDelta===rx&&(Ox.sampleCount++,xx.timeToSampleTable.pop(),Hx=Ox)}else Hx.sampleDelta!==rx&&(Hx.sampleCount--,xx.timeToSampleTable.push(Hx={sampleCount:1,sampleDelta:rx}));Hx.sampleDelta===hx?Hx.sampleCount++:xx.timeToSampleTable.push({sampleCount:1,sampleDelta:hx});const Ox=lx(xx.compositionTimeOffsetTable);bx(Ox),Ox.sampleCompositionTimeOffset===Kx?Ox.sampleCount++:xx.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Kx})}}else xx.lastTimescaleUnits=EK(Hx.decodeTimestamp,xx.timescale,!1),this.isFragmented||(xx.timeToSampleTable.push({sampleCount:1,sampleDelta:hx}),xx.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Kx}));xx.lastSample=Hx}if(xx.timestampProcessingQueue.length=0,bx(xx.lastSample),bx(null!==xx.lastTimescaleUnits),void 0!==Hx&&0===xx.lastSample.timescaleUnitsToNextSample){bx("key"===Hx.type);const Ox=EK(Hx.timestamp,xx.timescale,!1),rx=Math.round(Ox-xx.lastTimescaleUnits);xx.lastSample.timescaleUnitsToNextSample=rx}}async registerSample(xx,Hx){"key"===Hx.type&&this.processTimestamps(xx,Hx),xx.timestampProcessingQueue.push(Hx),this.isFragmented?(xx.sampleQueue.push(Hx),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(xx,Hx):await this.addSampleToTrack(xx,Hx)}async addSampleToTrack(xx,Hx){if(!this.isFragmented&&(xx.samples.push(Hx),"reserve"===this.fastStart)){const Hx=xx.track.metadata.maximumPacketCount;if(bx(void 0!==Hx),xx.samples.length>Hx)throw new Error(`Track #${xx.track.id} has already reached the maximum packet count (${Hx}). Either add less packets or increase the maximum packet count.`)}let Ox=!1;if(xx.currentChunk){xx.currentChunk.startTimestamp=Math.min(xx.currentChunk.startTimestamp,Hx.timestamp);const rx=Hx.timestamp-xx.currentChunk.startTimestamp;if(this.isFragmented){const Kx=this.trackDatas.every((Ox=>{if(xx===Ox)return"key"===Hx.type;const rx=Ox.sampleQueue[0];return rx?"key"===rx.type:Ox.closed}));rx>=this.minimumFragmentDuration&&Kx&&Hx.timestamp>this.maxWrittenTimestamp&&(Ox=!0,await this.finalizeFragment())}else Ox=rx>=.5}else Ox=!0;Ox&&(xx.currentChunk&&await this.finalizeCurrentChunk(xx),xx.currentChunk={startTimestamp:Hx.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),bx(xx.currentChunk),xx.currentChunk.samples.push(Hx),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,Hx.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,Hx.timestamp+Hx.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,Hx.timestamp))}async finalizeCurrentChunk(xx){if(bx(!this.isFragmented),bx(this.writer),!xx.currentChunk)return;xx.finalizedChunks.push(xx.currentChunk),this.finalizedChunks.push(xx.currentChunk);let Hx=xx.currentChunk.samples.length;if("audio"===xx.type&&xx.info.requiresPcmTransformation&&(Hx=xx.currentChunk.samples.reduce(((Hx,Ox)=>Hx+EK(Ox.duration,xx.timescale)),0)),0!==xx.compactlyCodedChunkTable.length&&lx(xx.compactlyCodedChunkTable).samplesPerChunk===Hx||xx.compactlyCodedChunkTable.push({firstChunk:xx.finalizedChunks.length,samplesPerChunk:Hx}),"in-memory"!==this.fastStart){xx.currentChunk.offset=this.writer.getPos();for(const Hx of xx.currentChunk.samples)bx(Hx.data),this.writer.write(Hx.data),Hx.data=null;await this.writer.flush()}else xx.currentChunk.offset=0}async interleaveSamples(){let xx=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(bx(this.isFragmented),xx||this.allTracksAreKnown())xx:for(;;){let Hx=null,Ox=1/0;for(const Kx of this.trackDatas){if(!xx&&0===Kx.sampleQueue.length&&!Kx.closed)break xx;Kx.sampleQueue.length>0&&Kx.sampleQueue[0].timestamp<Ox&&(Hx=Kx,Ox=Kx.sampleQueue[0].timestamp)}if(!Hx)break;const rx=Hx.sampleQueue.shift();await this.addSampleToTrack(Hx,rx)}}async finalizeFragment(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(bx(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const xx=this.initBoxWriter??this.boxWriter;bx(xx),this.formatOptions.onMoov&&xx.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const Hx=Sr(this);if(xx.writeBox(Hx),this.formatOptions.onMoov){const{data:Hx,start:Ox}=xx.writer.stopTrackingWrites();this.formatOptions.onMoov(Hx,Ox)}if(this.isCmaf){bx(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new RO(this.writer);const xx=this.boxWriter.measureBox(cr()),Hx=this.boxWriter.measureBox(Jr(this,0));this.segmentHeaderSize=xx+Hx,this.writer.seek(this.segmentHeaderSize)}}bx(this.writer),bx(this.boxWriter);const Hx=this.trackDatas.filter((xx=>xx.currentChunk));if(0===Hx.length)return void(xx&&await this.writer.flush());const Ox=this.nextFragmentNumber++,rx=xK(Ox,Hx),Kx=this.writer.getPos(),hx=Kx+this.boxWriter.measureBox(rx);let cx=hx+8,Jx=1/0;for(let ix=0;ix<Hx.length;ix++){const xx=Hx[ix];bx(xx.currentChunk),bx(null!==xx.startTimestampOffset),xx.currentChunk.offset=cx,xx.currentChunk.moofOffset=Kx,xx.currentChunk.trafIndex=ix,xx.currentChunk.startTimestamp-=xx.startTimestampOffset;for(const Hx of xx.currentChunk.samples)cx+=Hx.size,Hx.timestamp-=xx.startTimestampOffset,Hx.decodeTimestamp-=xx.startTimestampOffset;Jx=Math.min(Jx,xx.currentChunk.startTimestamp)}const tx=cx-hx,Sx=tx>=2**32;if(Sx)for(const ix of Hx)ix.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const Dx=xK(Ox,Hx);if(this.boxWriter.writeBox(Dx),this.formatOptions.onMoof){const{data:xx,start:Hx}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(xx,Hx,Jx)}bx(this.writer.getPos()===hx),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const ox=tr(Sx);ox.size=tx,this.boxWriter.writeBox(ox),this.writer.seek(hx+(Sx?16:8));for(const ix of Hx)for(const xx of ix.currentChunk.samples)this.writer.write(xx.data),xx.data=null;if(this.formatOptions.onMdat){const{data:xx,start:Hx}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(xx,Hx)}for(const ix of Hx)ix.finalizedChunks.push(ix.currentChunk),this.finalizedChunks.push(ix.currentChunk),ix.currentChunk=null;xx&&await this.writer.flush()}async registerSampleFastStartReserve(xx,Hx){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(xx,Hx)):xx.sampleQueue.push(Hx)}async createFastStartReserveMdat(){bx(this.writer),bx(this.boxWriter),this.ensureOneEnabledTrack();const xx=Sr(this),Hx=this.boxWriter.measureBox(xx)+this.computeSampleTableSizeUpperBound()+4096;bx(null!==this.ftypSize),this.writer.seek(this.ftypSize+Hx),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=tr(!0),this.boxWriter.writeBox(this.mdat);for(const Ox of this.trackDatas){for(const xx of Ox.sampleQueue)await this.addSampleToTrack(Ox,xx);Ox.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){bx("reserve"===this.fastStart);let xx=0;for(const Hx of this.trackDatas){const Ox=Hx.track.metadata.maximumPacketCount;bx(void 0!==Ox),xx+=8*Math.ceil(2/3*Ox),xx+=4*Ox,xx+=8*Math.ceil(2/3*Ox),xx+=12*Math.ceil(2/3*Ox),xx+=4*Ox,xx+=8*Ox}return xx}async onTrackClose(xx){const Hx=await this.mutex.acquire(),Ox=this.trackDatas.find((Hx=>Hx.track===xx));Ox&&(Ox.closed=!0,"subtitle"===Ox.type&&"webvtt"===xx.source._codec&&await this.processWebVTTCues(Ox,1/0),this.processTimestamps(Ox)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),Hx()}ensureOneEnabledTrack(){for(const xx of["video","audio","subtitle"]){const Hx=this.trackDatas.filter((Hx=>Hx.type===xx));if(0===Hx.length)continue;if(!Hx.some((xx=>!1!==xx.track.metadata.disposition?.default))){const xx=Hx[0];xx.track.metadata.disposition={...xx.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){bx(this.isFragmented);const xx=await this.mutex.acquire();try{for(const xx of this.trackDatas)"subtitle"===xx.type&&"webvtt"===xx.track.source._codec&&await this.processWebVTTCues(xx,1/0),this.processTimestamps(xx);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{xx()}}async finalize(){const xx=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const Ox of this.trackDatas)Ox.closed=!0,"subtitle"===Ox.type&&"webvtt"===Ox.track.source._codec&&await this.processWebVTTCues(Ox,1/0),this.processTimestamps(Ox);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const Ox of this.trackDatas){await this.finalizeCurrentChunk(Ox);const xx=RK(Ox);if(xx>0){let Hx=0;for(const xx of Ox.samples)Hx+=xx.size;Ox.avgBitrate=Math.round(8*Hx/xx)}else Ox.avgBitrate=0;let Hx=0,rx=0,Kx=0;for(let hx=0;hx<Ox.samples.length;hx++){const xx=Ox.samples[hx];for(rx+=xx.size;xx.decodeTimestamp-Ox.samples[Hx].decodeTimestamp>=1;)rx-=Ox.samples[Hx].size,Hx++;Kx=Math.max(Kx,rx)}if(Ox.maxBitrate=8*Kx,null!==Ox.startTimestampOffset)for(let hx=0;hx<Ox.samples.length;hx++){const xx=Ox.samples[hx];xx.timestamp-=Ox.startTimestampOffset,xx.decodeTimestamp-=Ox.startTimestampOffset}}if(bx(this.writer),bx(this.boxWriter),"in-memory"===this.fastStart){let xx;this.mdat=tr(!1);for(let Ox=0;Ox<2;Ox++){const Hx=Sr(this),Ox=this.boxWriter.measureBox(Hx);xx=this.boxWriter.measureBox(this.mdat);let rx=this.writer.getPos()+Ox+xx;for(const Kx of this.finalizedChunks){Kx.offset=rx;for(const{data:Hx}of Kx.samples)bx(Hx),rx+=Hx.byteLength,xx+=Hx.byteLength}if(rx<2**32)break;xx>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const Hx=Sr(this);if(this.boxWriter.writeBox(Hx),this.formatOptions.onMoov){const{data:xx,start:Hx}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(xx,Hx)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=xx,this.boxWriter.writeBox(this.mdat);for(const Ox of this.finalizedChunks)for(const xx of Ox.samples)bx(xx.data),this.writer.write(xx.data),xx.data=null;if(this.formatOptions.onMdat){const{data:xx,start:Hx}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(xx,Hx)}}else if(this.isFragmented)if(this.isCmaf){const xx=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(cr()),this.boxWriter.writeBox(Jr(this,xx))}else{const xx=this.writer.getPos(),Ox=(Hx=this.trackDatas,Kr("mfra",void 0,[...Hx.map(JK),tK()]));this.boxWriter.writeBox(Ox);const rx=this.writer.getPos()-xx;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(rx)}else{bx(this.mdat);const xx=this.boxWriter.offsets.get(this.mdat);bx(void 0!==xx);const Hx=this.writer.getPos()-xx;if(this.mdat.size=Hx,this.mdat.largeSize=Hx>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:xx,start:Hx}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(xx,Hx)}const Ox=Sr(this);if("reserve"===this.fastStart){bx(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Ox);const xx=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:xx})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Ox);if(this.formatOptions.onMoov){const{data:xx,start:Hx}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(xx,Hx)}}var Hx;xx()}}var qK;!function(xx){xx[xx.EBML=440786851]="EBML",xx[xx.EBMLVersion=17030]="EBMLVersion",xx[xx.EBMLReadVersion=17143]="EBMLReadVersion",xx[xx.EBMLMaxIDLength=17138]="EBMLMaxIDLength",xx[xx.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",xx[xx.DocType=17026]="DocType",xx[xx.DocTypeVersion=17031]="DocTypeVersion",xx[xx.DocTypeReadVersion=17029]="DocTypeReadVersion",xx[xx.Void=236]="Void",xx[xx.Segment=408125543]="Segment",xx[xx.SeekHead=290298740]="SeekHead",xx[xx.Seek=19899]="Seek",xx[xx.SeekID=21419]="SeekID",xx[xx.SeekPosition=21420]="SeekPosition",xx[xx.Duration=17545]="Duration",xx[xx.Info=357149030]="Info",xx[xx.TimestampScale=2807729]="TimestampScale",xx[xx.MuxingApp=19840]="MuxingApp",xx[xx.WritingApp=22337]="WritingApp",xx[xx.Tracks=374648427]="Tracks",xx[xx.TrackEntry=174]="TrackEntry",xx[xx.TrackNumber=215]="TrackNumber",xx[xx.TrackUID=29637]="TrackUID",xx[xx.TrackType=131]="TrackType",xx[xx.FlagEnabled=185]="FlagEnabled",xx[xx.FlagDefault=136]="FlagDefault",xx[xx.FlagForced=21930]="FlagForced",xx[xx.FlagOriginal=21934]="FlagOriginal",xx[xx.FlagHearingImpaired=21931]="FlagHearingImpaired",xx[xx.FlagVisualImpaired=21932]="FlagVisualImpaired",xx[xx.FlagCommentary=21935]="FlagCommentary",xx[xx.FlagLacing=156]="FlagLacing",xx[xx.Name=21358]="Name",xx[xx.Language=2274716]="Language",xx[xx.LanguageBCP47=2274717]="LanguageBCP47",xx[xx.CodecID=134]="CodecID",xx[xx.CodecPrivate=25506]="CodecPrivate",xx[xx.CodecDelay=22186]="CodecDelay",xx[xx.SeekPreRoll=22203]="SeekPreRoll",xx[xx.DefaultDuration=2352003]="DefaultDuration",xx[xx.Video=224]="Video",xx[xx.PixelWidth=176]="PixelWidth",xx[xx.PixelHeight=186]="PixelHeight",xx[xx.DisplayWidth=21680]="DisplayWidth",xx[xx.DisplayHeight=21690]="DisplayHeight",xx[xx.DisplayUnit=21682]="DisplayUnit",xx[xx.AlphaMode=21440]="AlphaMode",xx[xx.Audio=225]="Audio",xx[xx.SamplingFrequency=181]="SamplingFrequency",xx[xx.Channels=159]="Channels",xx[xx.BitDepth=25188]="BitDepth",xx[xx.SimpleBlock=163]="SimpleBlock",xx[xx.BlockGroup=160]="BlockGroup",xx[xx.Block=161]="Block",xx[xx.BlockAdditions=30113]="BlockAdditions",xx[xx.BlockMore=166]="BlockMore",xx[xx.BlockAdditional=165]="BlockAdditional",xx[xx.BlockAddID=238]="BlockAddID",xx[xx.BlockDuration=155]="BlockDuration",xx[xx.ReferenceBlock=251]="ReferenceBlock",xx[xx.Cluster=524531317]="Cluster",xx[xx.Timestamp=231]="Timestamp",xx[xx.Cues=475249515]="Cues",xx[xx.CuePoint=187]="CuePoint",xx[xx.CueTime=179]="CueTime",xx[xx.CueTrackPositions=183]="CueTrackPositions",xx[xx.CueTrack=247]="CueTrack",xx[xx.CueClusterPosition=241]="CueClusterPosition",xx[xx.Colour=21936]="Colour",xx[xx.MatrixCoefficients=21937]="MatrixCoefficients",xx[xx.TransferCharacteristics=21946]="TransferCharacteristics",xx[xx.Primaries=21947]="Primaries",xx[xx.Range=21945]="Range",xx[xx.Projection=30320]="Projection",xx[xx.ProjectionType=30321]="ProjectionType",xx[xx.ProjectionPoseYaw=30323]="ProjectionPoseYaw",xx[xx.ProjectionPosePitch=30324]="ProjectionPosePitch",xx[xx.ProjectionPoseRoll=30325]="ProjectionPoseRoll",xx[xx.Attachments=423732329]="Attachments",xx[xx.AttachedFile=24999]="AttachedFile",xx[xx.FileDescription=18046]="FileDescription",xx[xx.FileName=18030]="FileName",xx[xx.FileMediaType=18016]="FileMediaType",xx[xx.FileData=18012]="FileData",xx[xx.FileUID=18094]="FileUID",xx[xx.Chapters=272869232]="Chapters",xx[xx.Tags=307544935]="Tags",xx[xx.Tag=29555]="Tag",xx[xx.Targets=25536]="Targets",xx[xx.TargetTypeValue=26826]="TargetTypeValue",xx[xx.TargetType=25546]="TargetType",xx[xx.TagTrackUID=25541]="TagTrackUID",xx[xx.TagEditionUID=25545]="TagEditionUID",xx[xx.TagChapterUID=25540]="TagChapterUID",xx[xx.TagAttachmentUID=25542]="TagAttachmentUID",xx[xx.SimpleTag=26568]="SimpleTag",xx[xx.TagName=17827]="TagName",xx[xx.TagLanguage=17530]="TagLanguage",xx[xx.TagString=17543]="TagString",xx[xx.TagBinary=17541]="TagBinary",xx[xx.ContentEncodings=28032]="ContentEncodings",xx[xx.ContentEncoding=25152]="ContentEncoding",xx[xx.ContentEncodingOrder=20529]="ContentEncodingOrder",xx[xx.ContentEncodingScope=20530]="ContentEncodingScope",xx[xx.ContentCompression=20532]="ContentCompression",xx[xx.ContentCompAlgo=16980]="ContentCompAlgo",xx[xx.ContentCompSettings=16981]="ContentCompSettings",xx[xx.ContentEncryption=20533]="ContentEncryption"}(qK||(qK={}));qK.EBML,qK.Segment,qK.SeekHead,qK.Info,qK.Cluster,qK.Tracks,qK.Cues,qK.Attachments,qK.Chapters,qK.Tags;const LK=new Uint32Array(256);for(let bh=0;bh<256;bh++){let xx=bh<<24;for(let Hx=0;Hx<8;Hx++)xx=2147483648&xx?xx<<1^79764919:xx<<1;LK[bh]=xx>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const VK=new Uint32Array(256);for(let bh=0;bh<256;bh++){let xx=bh<<24;for(let Hx=0;Hx<8;Hx++)xx=2147483648&xx?xx<<1^79764919:xx<<1;VK[bh]=xx>>>0&4294967295}const wK=xx=>{let Hx=4294967295;for(let Ox=0;Ox<xx.length;Ox++){const rx=xx[Ox];Hx=(Hx<<8^VK[Hx>>>24^rx])>>>0}return Hx},BK=new Uint8Array(16);{const xx=Ux(BK);BK[0]=0,xx.setUint16(1,45069,!1),xx.setUint16(3,1,!1),BK[5]=193,BK[6]=0,BK[7]=0,xx.setUint16(8,1,!1),xx.setUint16(10,61440,!1),xx.setUint32(12,wK(BK.subarray(0,12)),!1)}const ZK=new Uint8Array(0);class gK{constructor(xx,Hx,Ox,rx){let Kx=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,hx=arguments.length>5?arguments[5]:void 0,cx=arguments.length>6?arguments[6]:void 0;if(this.data=xx,this.type=Hx,this.timestamp=Ox,this.duration=rx,this.sequenceNumber=Kx,xx===ZK&&void 0===hx)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===hx&&(hx=xx.byteLength),!(xx instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==Hx&&"delta"!==Hx)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(Ox))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(rx)||rx<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(Kx))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(hx)||hx<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==cx&&("object"!==typeof cx||!cx))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==cx?.alpha&&!(cx.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==cx?.alphaByteLength&&(!Number.isInteger(cx.alphaByteLength)||cx.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=hx,this.sideData=cx??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===ZK}get microsecondTimestamp(){return Math.trunc(rH*this.timestamp)}get microsecondDuration(){return Math.trunc(rH*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:xx,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(xx,Hx){if(!(xx instanceof EncodedVideoChunk||xx instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const Ox=new Uint8Array(xx.byteLength);return xx.copyTo(Ox),new gK(Ox,xx.type,xx.timestamp/1e6,(xx.duration??0)/1e6,void 0,void 0,Hx)}clone(xx){if(void 0!==xx&&("object"!==typeof xx||null===xx))throw new TypeError("options, when provided, must be an object.");if(void 0!==xx?.data&&!(xx.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==xx?.type&&"key"!==xx.type&&"delta"!==xx.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==xx?.timestamp&&!Number.isFinite(xx.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==xx?.duration&&!Number.isFinite(xx.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==xx?.sequenceNumber&&!Number.isFinite(xx.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==xx?.sideData&&("object"!==typeof xx.sideData||null===xx.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new gK(xx?.data??this.data,xx?.type??this.type,xx?.timestamp??this.timestamp,xx?.duration??this.duration,xx?.sequenceNumber??this.sequenceNumber,this.byteLength,xx?.sideData??this.sideData)}}var CK;!function(xx){xx[xx.PCM=1]="PCM",xx[xx.IEEE_FLOAT=3]="IEEE_FLOAT",xx[xx.ALAW=6]="ALAW",xx[xx.MULAW=7]="MULAW",xx[xx.EXTENSIBLE=65534]="EXTENSIBLE"}(CK||(CK={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let kK=-1/0,yK=-1/0,vK=null;"undefined"!==typeof FinalizationRegistry&&(vK=new FinalizationRegistry((xx=>{const Hx=performance.now();"video"===xx.type?(Hx-kK>=1e3&&(zH._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),kK=Hx),"undefined"!==typeof VideoFrame&&xx.data instanceof VideoFrame&&xx.data.close()):(Hx-yK>=1e3&&(zH._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),yK=Hx),"undefined"!==typeof AudioData&&xx.data instanceof AudioData&&xx.data.close())})));const xh=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(xh);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class Hh{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(xx){}close(){if(this._closingPromise)return;const xx=this._connectedTrack;if(!xx)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===xx.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==xx.output.state&&"finalized"!==xx.output.state&&xx.output._muxer.onTrackClose(xx)})()}async _flushOrWaitForOngoingClose(xx){return this._closingPromise??=(async()=>{await this._flushAndClose(xx),this._closed=!0})()}}class Oh extends Hh{constructor(xx){if(super(),!SO.includes(xx))throw new TypeError(`Invalid video codec \'${xx}\'. Must be one of: ${SO.join(", ")}.`);this._codec=xx}}const rh=(xx,Hx)=>{if(xx.metadata.hasOnlyKeyPackets&&"key"!==Hx.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class Kh extends Oh{constructor(xx){super(xx)}add(xx,Hx){if(!(xx instanceof gK))throw new TypeError("packet must be an EncodedPacket.");if(xx.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==Hx&&(!Hx||"object"!==typeof Hx))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),rh(this._connectedTrack,xx),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,xx,Hx)}}class hh extends Hh{constructor(xx){if(super(),!iO.includes(xx))throw new TypeError(`Invalid audio codec \'${xx}\'. Must be one of: ${iO.join(", ")}.`);this._codec=xx}}class ch extends Hh{constructor(xx){if(super(),!XO.includes(xx))throw new TypeError(`Invalid subtitle codec \'${xx}\'. Must be one of: ${XO.join(", ")}.`);this._codec=xx}}class Jh{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((xx=>SO.includes(xx)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((xx=>iO.includes(xx)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((xx=>XO.includes(xx)))}_codecUnsupportedHint(xx){return""}_isFragmentedIsobmff(){return!1}}class th extends Jh{constructor(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!xx||"object"!==typeof xx)throw new TypeError("options must be an object.");if(void 0!==xx.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(xx.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==xx.minimumFragmentDuration&&(!JH(xx.minimumFragmentDuration)||xx.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==xx.onFtyp&&"function"!==typeof xx.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==xx.onMoov&&"function"!==typeof xx.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==xx.onMdat&&"function"!==typeof xx.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==xx.onMoof&&"function"!==typeof xx.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==xx.metadataFormat&&!["mdir","mdta","udta","auto"].includes(xx.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=xx}getSupportedTrackCounts(){const xx=2**32-1;return{video:{min:0,max:xx},audio:{min:0,max:xx},subtitle:{min:0,max:xx},total:{min:0,max:xx}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(xx){return new UK(xx,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class Sh extends th{constructor(xx){super(xx)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...SO,...oO,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...XO]}_codecUnsupportedHint(xx){return(new oh).getSupportedCodecs().includes(xx)?" Switching to MOV will grant support for this codec.":""}}class Dh extends th{constructor(xx){super(xx)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...SO,...oO,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...XO]}}class oh extends th{constructor(xx){super(xx)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...SO,...iO]}_codecUnsupportedHint(xx){return(new Sh).getSupportedCodecs().includes(xx)?" Switching to MP4 will grant support for this codec.":""}}const ih=["video","audio","subtitle"];class Xh{constructor(xx,Hx,Ox,rx,Kx){this.id=xx,this.output=Hx,this.type=Ox,this.source=rx,this.metadata=Kx}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(xx){if(!(xx instanceof Xh))throw new TypeError("other must be an OutputTrack.");if(this===xx)return!1;const Hx=SH(this.metadata.group),Ox=SH(xx.metadata.group);for(const rx of Hx){if(this.type!==xx.type&&Ox.some((xx=>rx===xx)))return!0;if(Ox.some((xx=>rx._pairedGroups.has(xx))))return!0}return!1}}class Ih extends Xh{constructor(xx,Hx,Ox,rx){super(xx,Hx,"video",Ox,rx)}}class jh extends Xh{constructor(xx,Hx,Ox,rx){super(xx,Hx,"audio",Ox,rx)}}class Nh extends Xh{constructor(xx,Hx,Ox,rx){super(xx,Hx,"subtitle",Ox,rx)}}class Ah{constructor(){this._pairedGroups=new Set}pairWith(xx){if(!(xx instanceof Ah))throw new TypeError("other must be an OutputTrackGroup.");if(this===xx)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(xx),xx._pairedGroups.add(this)}}const fh=xx=>{if(!xx||"object"!==typeof xx)throw new TypeError("metadata must be an object.");if(void 0!==xx.languageCode&&(Hx=xx.languageCode,!OH.test(Hx)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var Hx;if(void 0!==xx.name&&"string"!==typeof xx.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==xx.disposition&&(xx=>{if(!xx||"object"!==typeof xx)throw new TypeError("disposition must be an object.");if(void 0!==xx.default&&"boolean"!==typeof xx.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==xx.primary&&"boolean"!==typeof xx.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==xx.forced&&"boolean"!==typeof xx.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==xx.original&&"boolean"!==typeof xx.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==xx.commentary&&"boolean"!==typeof xx.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==xx.hearingImpaired&&"boolean"!==typeof xx.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==xx.visuallyImpaired&&"boolean"!==typeof xx.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(xx.disposition),void 0!==xx.maximumPacketCount&&(!Number.isInteger(xx.maximumPacketCount)||xx.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==xx.bitrate&&(!Number.isFinite(xx.bitrate)||xx.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==xx.averageBitrate&&(!Number.isFinite(xx.averageBitrate)||xx.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==xx.group&&!(xx.group instanceof Ah)&&(!Array.isArray(xx.group)||xx.group.some((xx=>!(xx instanceof Ah)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class Th extends DH{get target(){const xx="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(xx);const Hx=this._getRootTarget();if(hH(Hx))throw new TypeError(xx);return Hx}constructor(xx){if(super(),this.state="pending",this.defaultTrackGroup=new Ah,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new Cx,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!xx||"object"!==typeof xx)throw new TypeError("options must be an object.");if(!(xx.format instanceof Jh))throw new TypeError("options.format must be an OutputFormat.");if(!(xx.target instanceof GK||xx.target instanceof nK))throw new TypeError("options.target must be a Target or a PathedTarget.");if(xx.target instanceof GK&&this._rememberTarget(xx.target),void 0!==xx.initTarget&&!(xx.initTarget instanceof GK)&&"function"!==typeof xx.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==xx.onFinalize&&"function"!==typeof xx.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=xx.format,this.Hi=xx.target,this._onFinalize=xx.onFinalize??null,this._initTarget=xx.initTarget??null,this._initTarget instanceof GK&&this._rememberTarget(this._initTarget),this._muxer=xx.format._createMuxer(this)}_getTargetValidated(xx){bx(this.Hi instanceof nK);const Hx=this.Hi.getTarget(xx),Ox=xx=>{if(!(xx instanceof GK))throw new TypeError("getTarget must return a Target.");return xx};return hH(Hx)?Hx.then(Ox):Ox(Hx)}async _getTarget(xx){bx(this.Hi instanceof nK);const Hx=await this._getTargetValidated(xx);return this._emit("target",{target:Hx,request:xx,isRoot:xx.isRoot}),"canceled"===this.state?await Hx._close():this._rememberTarget(Hx),Hx}_rememberTarget(xx){this._unfinalizedTargets.add(xx),xx.on("finalized",(()=>this._unfinalizedTargets.delete(xx)),{once:!0})}async _getInitTarget(){if(bx(null!==this._initTarget),this._initTarget instanceof GK)return this._initTarget;const xx=await this._initTarget();return"canceled"===this.state?await xx._close():this._rememberTarget(xx),xx}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.Hi instanceof GK)return this._emit("target",{target:this.Hi,request:null,isRoot:!0}),this._rootTarget=this.Hi,this.Hi;const xx={path:this.Hi.rootPath,isRoot:!0,mimeType:this.format.mimeType},Hx=this._getTargetValidated(xx),Ox=Hx=>("canceled"===this.state?Hx._close():this._rememberTarget(Hx),this._emit("target",{target:Hx,request:xx,isRoot:!0}),this._rootTarget=Hx,Hx);return hH(Hx)?this._rootTargetPromise=Hx.then(Ox):Ox(Hx)}_getRootWriter(xx){return this._rootWriterPromise??=(async()=>{const Hx=await this._getRootTarget(),Ox=new dK(Hx,"boolean"===typeof xx?xx:xx(Hx));return Ox.start(),Ox})()}addVideoTrack(xx){let Hx=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(xx instanceof Oh))throw new TypeError("source must be a VideoSource.");if(fh(Hx),void 0!==Hx.rotation&&![0,90,180,270].includes(Hx.rotation))throw new TypeError(`Invalid video rotation: ${Hx.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==Hx.flip&&"boolean"!==typeof Hx.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==Hx.transformationMatrix&&(!Array.isArray(Hx.transformationMatrix)||9!==Hx.transformationMatrix.length||!Hx.transformationMatrix.every((xx=>Number.isFinite(xx)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==Hx.frameRate&&(!Number.isFinite(Hx.frameRate)||Hx.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${Hx.frameRate}. Must be a positive number.`);if(void 0!==Hx.hasOnlyKeyPackets&&"boolean"!==typeof Hx.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==Hx.canBeTransparent&&"boolean"!==typeof Hx.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==Hx.decoderConfig&&uO({decoderConfig:Hx.decoderConfig},xx._codec),void 0!==Hx.primingPacket){if(!(Hx.primingPacket instanceof gK))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Hx.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Ox={...Hx};return Ox.group??=this.defaultTrackGroup,this._addTrack(new Ih(this.tracks.length+1,this,xx,Ox))}addAudioTrack(xx){let Hx=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(xx instanceof hh))throw new TypeError("source must be an AudioSource.");if(fh(Hx),void 0!==Hx.decoderConfig&&GO({decoderConfig:Hx.decoderConfig},xx._codec),void 0!==Hx.primingPacket){if(!(Hx.primingPacket instanceof gK))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Hx.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Ox={...Hx};return Ox.group??=this.defaultTrackGroup,this._addTrack(new jh(this.tracks.length+1,this,xx,Ox))}addSubtitleTrack(xx){let Hx=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(xx instanceof ch))throw new TypeError("source must be a SubtitleSource.");fh(Hx);const Ox={...Hx};return Ox.group??=this.defaultTrackGroup,this._addTrack(new Nh(this.tracks.length+1,this,xx,Ox))}setMetadataTags(xx){if((xx=>{if(!xx||"object"!==typeof xx)throw new TypeError("tags must be an object.");if(void 0!==xx.title&&"string"!==typeof xx.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==xx.description&&"string"!==typeof xx.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==xx.artist&&"string"!==typeof xx.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==xx.album&&"string"!==typeof xx.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==xx.albumArtist&&"string"!==typeof xx.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==xx.trackNumber&&(!Number.isInteger(xx.trackNumber)||xx.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==xx.tracksTotal&&(!Number.isInteger(xx.tracksTotal)||xx.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==xx.discNumber&&(!Number.isInteger(xx.discNumber)||xx.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==xx.discsTotal&&(!Number.isInteger(xx.discsTotal)||xx.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==xx.genre&&"string"!==typeof xx.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==xx.date&&(!(xx.date instanceof Date)||Number.isNaN(xx.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==xx.beatsPerMinute&&(!Number.isInteger(xx.beatsPerMinute)||xx.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==xx.lyrics&&"string"!==typeof xx.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==xx.images){if(!Array.isArray(xx.images))throw new TypeError("tags.images, when provided, must be an array.");for(const Hx of xx.images){if(!Hx||"object"!==typeof Hx)throw new TypeError("Each image in tags.images must be an object.");if(!(Hx.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof Hx.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(Hx.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==xx.comment&&"string"!==typeof xx.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==xx.raw){if(!xx.raw||"object"!==typeof xx.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const Hx of Object.values(xx.raw))if(null!==Hx&&"string"!==typeof Hx&&(!Array.isArray(Hx)||!Hx.every((xx=>"string"===typeof xx)))&&!(Hx instanceof Uint8Array)&&!(Hx instanceof iH)&&!(Hx instanceof XH)&&!oH(Hx))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(xx),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=xx}_addTrack(xx){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(xx.source._connectedTrack)throw new Error("Source is already used for a track.");const Hx=this.format.getSupportedTrackCounts(),Ox=this.tracks.reduce(((Hx,Ox)=>Hx+(Ox.type===xx.type?1:0)),0),rx=Hx[xx.type].max;if(Ox===rx)throw new Error(0===rx?`${this.format._name} does not support ${xx.type} tracks.`:`${this.format._name} does not support more than ${rx} ${xx.type} track`+(1===rx?"":"s")+".");const Kx=Hx.total.max;if(this.tracks.length===Kx)throw new Error(`${this.format._name} does not support more than ${Kx} tracks`+(1===Kx?"":"s")+" in total.");if(xx.isVideoTrack()){const Hx=this.format.getSupportedVideoCodecs();if(0===Hx.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(xx.source._codec));if(!Hx.includes(xx.source._codec))throw new Error(`Codec \'${xx.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${Hx.map((xx=>`\'${xx}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(xx.source._codec))}else if(xx.isAudioTrack()){const Hx=this.format.getSupportedAudioCodecs();if(0===Hx.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(xx.source._codec));if(!Hx.includes(xx.source._codec))throw new Error(`Codec \'${xx.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Hx.map((xx=>`\'${xx}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(xx.source._codec))}else if(xx.isSubtitleTrack()){const Hx=this.format.getSupportedSubtitleCodecs();if(0===Hx.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(xx.source._codec));if(!Hx.includes(xx.source._codec))throw new Error(`Codec \'${xx.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Hx.map((xx=>`\'${xx}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(xx.source._codec))}return this.tracks.push(xx),xx.source._connectedTrack=xx,xx}hasEnoughTracks(){const xx=this.format.getSupportedTrackCounts();for(const Ox of ih){if(this.tracks.reduce(((xx,Hx)=>xx+(Hx.type===Ox?1:0)),0)<xx[Ox].min)return!1}const Hx=xx.total.min;return!(this.tracks.length<Hx)}async start(){const xx=this.format.getSupportedTrackCounts();for(const Ox of ih){const Hx=this.tracks.reduce(((xx,Hx)=>xx+(Hx.type===Ox?1:0)),0),rx=xx[Ox].min;if(Hx<rx)throw new Error(rx===xx[Ox].max?`${this.format._name} requires exactly ${rx} ${Ox} track${1===rx?"":"s"}.`:`${this.format._name} requires at least ${rx} ${Ox} track${1===rx?"":"s"}.`)}const Hx=xx.total.min;if(this.tracks.length<Hx)throw new Error(Hx===xx.total.max?`${this.format._name} requires exactly ${Hx} track`+(1===Hx?"":"s")+".":`${this.format._name} requires at least ${Hx} track`+(1===Hx?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(zH._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const xx=this._mutex.acquire();try{await this._muxer.start();const xx=this.tracks.map((xx=>xx.source._start()));await Promise.all(xx)}finally{(await xx)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const xx=await this._mutex.acquire();try{const xx=this.tracks.map((xx=>xx.source._flushOrWaitForOngoingClose(!0)));await Promise.all(xx),await Promise.all([...this._unfinalizedTargets].map((xx=>xx._close()))),this._unfinalizedTargets.clear()}finally{xx()}})():void("finalized"===this.state&&zH._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(zH._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const xx=await this._mutex.acquire();try{const xx=this.tracks.map((xx=>xx.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(xx),await this._muxer.finalize(),this._rootWriterPromise){const xx=await this._rootWriterPromise;xx.finalized||(await xx.flush(),await xx.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(Hx){throw this.state="canceled",Hx}finally{await Promise.all([...this._unfinalizedTargets].map((xx=>xx._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),xx()}})()}}class ah{constructor(xx,Hx,Ox,rx,Kx){this.frameDurationS=Ox,this.onFragment=Kx,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=Hx,this.lastTimestampUs=Hx;const hx=xx=>{this.boxes.push(xx)};this.output=new Th({format:new Sh({fastStart:"fragmented",minimumFragmentDuration:rx,onFtyp:hx,onMoov:hx,onMoof:hx,onMdat:xx=>{hx(xx),this.fragmentDone()}}),target:new mK}),this.source=new Kh(xx),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(xx,Hx){const Ox=new Uint8Array(xx.byteLength);xx.copyTo(Ox),this.addData(Ox,xx.type,xx.timestamp,Hx)}addData(xx,Hx,Ox,rx){const Kx=new gK(xx,Hx,(Ox-this.firstTimestampUs)/1e6,this.frameDurationS),hx=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,Ox),this.pending=this.pending.then((()=>(this.addingTimestampUs=Ox,this.source.add(Kx,hx?{decoderConfig:rx}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var xx;const Hx=Ph(this.boxes);this.boxes=[],this.onFragment({bytes:Hx,endUs:null!==(xx=this.addingTimestampUs)&&void 0!==xx?xx:this.lastTimestampUs+1e6*this.frameDurationS})}}function Ph(xx){const Hx=new Uint8Array(xx.reduce(((xx,Hx)=>xx+Hx.byteLength),0));let Ox=0;for(const rx of xx)Hx.set(rx,Ox),Ox+=rx.byteLength;return Hx}class zh{constructor(xx,Hx,Ox,rx){this.plan=xx,this.emit=Ox,this.onSlotsLow=rx,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=Hx}get partCount(){return this.nextIndex}addFragment(xx){let{bytes:Hx,endUs:Ox}=xx;this.pendingBytes>0&&this.pendingBytes+Hx.byteLength>this.plan.maxBytes&&this.emitPending();let rx=0;for(;Hx.byteLength-rx>this.plan.maxBytes-this.pendingBytes;){const xx=this.plan.maxBytes-this.pendingBytes;this.hold(Hx.subarray(rx,rx+xx)),rx+=xx,this.emitPending()}this.hold(Hx.subarray(rx)),this.completeUntilUs=Ox,Ox-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(xx){this.pending.push(xx),this.pendingBytes+=xx.byteLength}emitPending(){var xx;const Hx=Ph(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(xx=this.completeUntilUs)&&void 0!==xx?xx:this.partStartUs,this.emit({index:this.nextIndex++,bytes:Hx,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class Wh{constructor(xx,Hx,Ox,rx){let Kx=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,hx=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=xx,this.partPlan=Hx,this.post=Ox,this.onSegmentEncoded=rx,this.journal=Kx,this.onMuxFailed=hx,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(xx){const Hx=Gx()-xx;(Hx<this.epochOffsetMs||Hx-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=Hx)}recordingMs(xx){return xx/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(xx){const Hx=null===this.segment?0:(xx-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||Hx>=this.segmentDurationMs))&&(this.pendingCutUs=xx);const Ox=this.keyFrameMissed||this.pendingCutUs===xx;return this.cutRequested=!1,this.keyFrameMissed=!1,Ox}onChunk(xx,Hx,Ox){if(null!==Hx&&void 0!==Hx&&Hx.decoderConfig&&(this.decoderConfig=Hx.decoderConfig),null!==this.pendingCutUs&&xx.timestamp>=this.pendingCutUs){if("key"!==xx.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(xx.timestamp,Ox),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const rx=this.segment;if(null===rx.journalHeader)return rx.mp4.add(xx,this.decoderConfig),xx.byteLength;const Kx=new Uint8Array(xx.byteLength);return xx.copyTo(Kx),rx.mp4.addData(Kx,xx.type,xx.timestamp,this.decoderConfig),rx.chunkTimestampsUs.push(xx.timestamp),rx.unjournaled.push({recordingId:rx.journalHeader.recordingId,segmentId:rx.journalId,index:rx.chunkCount++,timestampUs:xx.timestamp,key:"key"===xx.type,data:Kx}),performance.now()-rx.lastJournalMs>=250&&this.journalChunks(rx),xx.byteLength}openSegment(xx,Hx){const Ox=this.nextJournalId++,rx=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:Ox,containerCodec:Hx.containerCodec,codec:Hx.codec,width:Hx.width,height:Hx.height,fps:Hx.fps,decoderConfig:this.decoderConfig,firstTimestampUs:xx,epochOffsetMs:this.epochOffsetMs}:null,Kx=[],hx=new zh(this.partPlan,xx,(hx=>{this.postPart(Ox,Hx,xx,hx,null===rx?null:Kx)}),(()=>{var xx;(null===(xx=this.segment)||void 0===xx?void 0:xx.journalId)===Ox&&this.requestCut()})),cx=this.partPlan.keyframeIntervalMs/1e3*.9,Jx=new ah(Hx.containerCodec,xx,1/Hx.fps,cx,(xx=>{hx.addFragment(xx)}));return this.post({type:"videoSegmentOpened",journalId:Ox}),{mp4:Jx,parts:hx,format:Hx,journalId:Ox,journalHeader:rx,unjournaled:[],chunkTimestampsUs:Kx,chunkCount:0,lastJournalMs:performance.now()}}postPart(xx,Hx,Ox,rx,Kx){const{width:hx,height:cx,codec:Jx,fps:tx}=Hx,{startMs:Sx}=function(xx,Hx,Ox,rx){const Kx=xx/1e3+Ox;return{startMs:Kx,endMs:Kx+Hx/1e3+1e3/rx}}(Ox,0,this.epochOffsetMs,tx),{completeUntilUs:Dx}=rx,ox=null===Dx?Sx:this.recordingMs(Dx),ix=rx.bytes.buffer,Xx=null===Kx||null===Dx?null:function(xx,Hx){let Ox=0,rx=xx.length;for(;Ox<rx;){const Kx=Ox+rx>>1;xx[Kx]<Hx?Ox=Kx+1:rx=Kx}return Ox}(Kx,Dx);this.post({type:"videoPart",journalId:xx,index:rx.index,bytes:ix,meta:{startMs:Sx,endMs:ox,width:hx,height:cx,codec:Jx},completeUntilUs:Dx,completeUntilIndex:Xx},[ix])}journalChunks(xx){const Hx=xx.journalHeader;null!==this.journal&&null!==Hx&&0!==xx.unjournaled.length&&(Hx.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...Hx},xx.unjournaled),xx.unjournaled=[],xx.lastJournalMs=performance.now())}closeSegment(xx){const Hx=this.segment;this.segment=null,this.pendingCutUs=null,null!==Hx&&(xx&&this.onSegmentEncoded(),this.journalChunks(Hx),this.finishing=this.finishing.then((async()=>{let xx=null;try{await Hx.mp4.finish()}catch(Ox){xx=Ox}Hx.parts.finish(),this.post({type:"videoSegmentClosed",journalId:Hx.journalId,parts:Hx.parts.partCount}),null!==xx&&(console.error("Failed to finish a session replay video segment.",xx),this.onMuxFailed(xx instanceof Error?xx.message:String(xx)))})).catch((xx=>{console.error("Failed to close a session replay video segment.",xx)})))}whenFinished(){return this.finishing}}function Yh(xx,Hx){return null!==xx&&Hx>=xx}class Fh{constructor(xx,Hx,Ox,rx,Kx){let hx=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=xx,this.cssSize=Ox,this.post=rx,this.encoderPreference=Kx,this.quality=new ox,this.limiter=void 0,this.segmenter=void 0,this.scaler=new Px,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.limiter=new Nx(xx.maxFps),this.captureFps=xx.maxFps,this.segmenter=new Wh(xx.segmentDurationMs,Hx,rx,(()=>{this.encoderFailures=0}),hx,(xx=>{this.stopVideo(`Muxer failed: ${xx}`)})),this.still=new Fx(rx),this.stats=this.emptyStats()}handleFrame(xx,Hx,Ox){const rx=performance.now();try{this.stats.deliveredFrames++;const Kx=xx.timestamp/1e3;if(this.segmenter.noteFrameArrival(Kx),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(Kx))return void this.stats.droppedForFpsCap++;if(this.still.offer(xx,this.segmenter.recordingMs(xx.timestamp)),null===Ox)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(Hx),this.noteCaptureFps(Ox,rx),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(Yh(this.rebuildDueMs,rx)||Yh(this.fpsRebuildDueMs,rx))return void this.rebuild();if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,xx)}finally{xx.close();const Hx=performance.now()-rx;this.stats.workerBusyMs+=Hx,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,Hx),this.maybePostStats(rx)}}resize(xx){0!==xx.width&&0!==xx.height&&(this.cssSize=xx,this.scheduleRebuildIfSizeChanged())}updateHealth(xx,Hx){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const Ox=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:xx,pingMs:Hx});this.backpressureDropsSinceHealth=0,Ox&&(this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:this.levelMaxFps(),reason:this.quality.getLastChangeReason()}),this.rebuildDueMs=performance.now())}setHidden(xx){return this.hidden=xx,xx?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(xx){this.suspended=!0;const Hx=this.operations.then(xx).catch((xx=>{console.error("Session replay encoder operation failed.",xx)})).finally((()=>{this.operations===Hx&&(this.suspended=!1)}));return this.operations=Hx,Hx}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var xx;null===(xx=this.active)||void 0===xx||xx.encoder.close(),this.active=null}async drainAndCloseSegment(){const xx=this.active;null===xx||await async function(xx,Hx){let Ox;const rx=new Promise((xx=>{Ox=setTimeout((()=>{xx(!1)}),Hx)}));try{return await Promise.race([xx.then((()=>!0)),rx])}finally{clearTimeout(Ox)}}(xx.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(xx,"flush timed out")}encode(xx,Hx){const Ox=this.segmenter.needsKeyFrame(Hx.timestamp)||Hx.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;Ox&&(this.lastKeyframeUs=Hx.timestamp);const rx=this.scaleToEncoder(xx,Hx);try{xx.encoder.encode(rx,{keyFrame:Ox})}catch(Kx){return void(Kx instanceof DOMException&&("InvalidStateError"===Kx.name||"EncodingError"===Kx.name)?this.failEncoder(xx,Kx.message):++this.refusedFrames>=30?this.failEncoder(xx,`refused 30 frames in a row: ${String(Kx)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",Kx))}finally{rx!==Hx&&rx.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(xx,Hx){let Ox=Hx;if(!this.scalerFailed)try{Ox=this.scaler.scale(Hx,xx.size)}catch(rx){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",rx)}return Ox.displayWidth===xx.size.width&&Ox.displayHeight===xx.size.height||(xx.sentMismatchedFrame=!0),Ox}onEncoderOutput(xx,Hx,Ox){const rx=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(xx,Hx,{containerCodec:Ox.candidate.containerCodec,codec:Ox.candidate.config.codec,width:Ox.size.width,height:Ox.size.height,fps:Ox.fps}),this.stats.workerBusyMs+=performance.now()-rx}noteBackingSize(xx){null!==this.backingSize&&ix(this.backingSize,xx)||(this.backingSize=xx,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(xx,Hx){this.captureFps=xx,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>.3*this.active.fps?this.fpsRebuildDueMs??=Hx+2e3:this.fpsRebuildDueMs=null}targetSize(){var xx;const Hx=Math.floor(this.config.maxMacroblocks*this.quality.getLevel().areaScale);return function(xx,Hx,Ox){const rx=Hx.width*Hx.height<xx.width*xx.height?Hx:xx;let Kx=Xx(Math.max(rx.width,64)),hx=Xx(Math.max(rx.height,64));if(Ix({width:Kx,height:hx})>Ox){const xx=Kx,Hx=hx;for(Kx=Xx(Kx*Math.sqrt(16*Ox*16/(Kx*hx))),hx=Xx(Kx*Hx/xx);Ix({width:Kx,height:hx})>Ox;)Kx-=2,hx=Xx(Kx*Hx/xx)}return{width:Kx,height:hx}}(this.cssSize,null!==(xx=this.backingSize)&&void 0!==xx?xx:this.cssSize,Hx)}scheduleRebuildIfSizeChanged(){null===this.active||ix(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const xx=this.quality.getLevel(),Hx=this.encodeFps(),Ox=this.targetSize(),rx=function(xx){const Hx={width:xx.width,height:xx.height,bitrate:xx.bitrate,framerate:xx.maxFps},Ox=[],rx=[xx.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],Kx=xx.preferQualityLatency?ax:Tx;for(const hx of rx)for(const xx of Ax)for(const rx of fx)for(const cx of Kx)Ox.push({config:{...Hx,codec:xx,hardwareAcceleration:hx,bitrateMode:rx,latencyMode:cx,avc:{format:"avc"}},containerCodec:"avc"});return Ox.push({config:{...Hx,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),Ox}({...Ox,bitrate:Math.round(jx(this.config,Ox,xx.areaScale)*Hx/this.config.maxFps),maxFps:Hx,...this.encoderPreference});let Kx=null,hx=0;for(let Sx=this.firstViableCandidate;Sx<rx.length&&null===Kx;Sx++){const xx=await VideoEncoder.isConfigSupported(rx[Sx].config).catch((xx=>(console.warn("VideoEncoder.isConfigSupported threw.",rx[Sx].config,xx),null)));null!==xx&&void 0!==xx&&xx.supported&&(Kx=rx[Sx],hx=Sx,this.firstViableCandidate=Sx)}if(null===Kx)return void this.markUnavailable(`No supported encoder config at ${Ox.width}x${Ox.height}`);const cx=new VideoEncoder({output:(xx,Hx)=>{this.onEncoderOutput(xx,Hx,Jx)},error:xx=>{this.failEncoder(Jx,xx.message)}}),Jx={encoder:cx,candidates:rx,candidateIndex:hx,candidate:Kx,size:Ox,fps:Hx,sentMismatchedFrame:!1};this.active=Jx,this.refusedFrames=0,this.limiter.setMaxFps(this.levelMaxFps()),this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{cx.configure(Kx.config)}catch(tx){return void this.failEncoder(Jx,tx instanceof Error?tx.message:String(tx))}this.scheduleRebuildIfSizeChanged()}levelMaxFps(){return Math.max(8,Math.round(this.config.maxFps*this.quality.getLevel().fpsScale))}encodeFps(){return Math.max(1,Math.min(this.levelMaxFps(),Math.round(this.captureFps)))}failEncoder(xx,Hx){console.error("Session replay encoder failed.",xx.candidate.config,Hx),this.active===xx&&(this.active=null,"closed"!==xx.encoder.state&&xx.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(xx,Hx,Ox){var rx;let Kx=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const hx=null===(rx=xx[Hx])||void 0===rx?void 0:rx.config.hardwareAcceleration;if(!("prefer-hardware"===hx&&Ox||"no-preference"!==hx&&Kx))return Hx+1;for(let cx=Hx+1;cx<xx.length;cx++)if(xx[cx].config.hardwareAcceleration!==hx)return cx;return xx.length}(xx.candidates,xx.candidateIndex,xx.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${Hx}`))}stopVideo(xx){if(this.unavailable)return;const Hx=this.active;this.active=null,null!==Hx&&"closed"!==Hx.encoder.state&&Hx.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(xx)}markUnavailable(xx){console.warn(`Session replay video stopped: ${xx}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:xx})}))}maybePostStats(xx){var Hx,Ox,rx,Kx;const hx=xx-this.statsWindowStartMs;if(hx<5e3)return;const cx=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:hx,qualityLevel:this.quality.getLevelIndex(),codec:null!==(Hx=null===cx||void 0===cx?void 0:cx.candidate.config.codec)&&void 0!==Hx?Hx:null,hardwareAcceleration:null!==(Ox=null===cx||void 0===cx?void 0:cx.candidate.config.hardwareAcceleration)&&void 0!==Ox?Ox:null,encodeWidth:null!==(rx=null===cx||void 0===cx?void 0:cx.size.width)&&void 0!==rx?rx:0,encodeHeight:null!==(Kx=null===cx||void 0===cx?void 0:cx.size.height)&&void 0!==Kx?Kx:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=xx}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let uh=null,dh=0;function Gh(xx){let Hx=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(xx,{transfer:Hx})}self.onmessage=xx=>{const Hx=xx.data;switch(Hx.type){case"init":uh=new Fh(Hx.videoConfig,Hx.partPlan,Hx.cssSize,Gh,Hx.encoderPreference,Hx.journalRecordingId&&Sx.supported?{recordingId:Hx.journalRecordingId,journal:new Sx}:null);break;case"frame":if(null===uh){console.warn("Session replay video worker got a frame before its pipeline started"),Hx.image.close();break}!function(xx,Hx,Ox,rx,Kx){if(Hx instanceof VideoFrame)return void xx.handleFrame(Hx,rx,Kx);let hx;try{hx=new VideoFrame(Hx,{timestamp:Ox})}catch(cx){return 0===dh++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",cx),void(30===dh&&xx.stopVideo(`Bitmap frames keep failing: ${cx instanceof Error?cx.message:String(cx)}`))}finally{Hx.close()}dh=0,xx.handleFrame(hx,rx,Kx)}(uh,Hx.image,Hx.timestampUs,Hx.ci,Hx.captureFps);break;case"resize":uh.resize(Hx.cssSize);break;case"health":uh.updateHealth(Hx.gameFps,Hx.pingMs);break;case"hidden":uh.setHidden(Hx.hidden);break;case"flush":uh.flushSegment();break;case"cut":uh.cutAtNextFrame();break;case"gameJoined":uh.gameJoined()}}})();', "Worker", void 0, Ox.p + "sessionReplayVideo.worker.da7fb6f1.worker.js")
    }

    function tH(xx) {
      return Math.max(2, 2 * Math.floor(xx / 2))
    }

    function SH(xx) {
      return Math.ceil(xx.width / 16) * Math.ceil(xx.height / 16)
    }
    class DH {
      constructor(xx) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / xx
      }
      setMaxFps(xx) {
        this.intervalMs = 1e3 / xx
      }
      shouldKeep(xx) {
        return !(xx < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = xx - this.nextDueMs > this.intervalMs ? xx + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class oH {
      constructor(xx, Hx, Ox) {
        this.budgetMsPerSecond = xx, this.minFps = Hx, this.smoothedCostMs = Ox
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.affordableFps() < this.minFps
      }
      record(xx) {
        const Hx = this.paused ? .5 : .05;
        this.smoothedCostMs += (xx - this.smoothedCostMs) * Hx
      }
      maxFps(xx) {
        return this.paused ? .1 : Math.min(xx, this.affordableFps())
      }
      affordableFps() {
        return this.budgetMsPerSecond / this.smoothedCostMs
      }
    }
    class iH {
      static isSupported() {
        const xx = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== xx && "requestFrame" in xx.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(xx, Hx, Ox) {
        this.onFrame = Hx, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = xx.captureStream(0);
        const rx = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in rx ? rx : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Ox), this.video.requestVideoFrameCallback(this.onVideoFrame)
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
    class XH {
      constructor(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.worker = xx, this.grab = rx, this.onUnavailable = Kx, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = Ox.msPerSecond, this.frameCostFloorMs = Ox.frameCostFloorMs, this.budget = new oH(this.budgetMsPerSecond, 5, this.frameCostFloorMs), this.wantedFps = Hx, this.captureFps = this.budgetedFps(), this.frameLimiter = new DH(this.captureFps)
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
          const Hx = new iH(xx.canvas, (xx => {
            this.onStreamFrame(xx)
          }), (xx => {
            this.stream === Hx && (this.stop(), this.onUnavailable(`the canvas capture stream didn't play: ${xx instanceof Error?xx.message:String(xx)}`))
          }));
          this.stream = Hx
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
          Hx = this.render;
        if (null === Hx) return;
        const Ox = performance.now();
        if (null !== this.pendingGrab) {
          if (Ox - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(xx)) return;
        const rx = {
          startMs: Ox,
          timestampUs: Math.round(1e3 * xx),
          ci: {
            width: Hx.canvas.width,
            height: Hx.canvas.height
          },
          syncMs: 0,
          paused: this.isPaused()
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, rx) : "bitmap" === this.grab.path ? this.grabBitmap(Hx.canvas, rx) : this.grabVideoFrame(Hx.canvas, rx)
      }
      requestStreamFrame(xx, Hx) {
        this.pendingGrab = Hx;
        try {
          xx.request()
        } catch (Ox) {
          return this.pendingGrab = null, void this.grabFailed(Ox)
        }
        Hx.syncMs = performance.now() - Hx.startMs
      }
      grabVideoFrame(xx, Hx) {
        let Ox;
        try {
          Ox = new VideoFrame(xx, {
            timestamp: Hx.timestampUs
          })
        } catch (rx) {
          return void this.grabFailed(rx)
        }
        this.deliver(Ox, Hx), this.recordCost(Math.max(2 * (performance.now() - Hx.startMs), this.frameCostFloorMs))
      }
      grabBitmap(xx, Hx) {
        const Ox = this.grab.cssSize(),
          rx = function(xx, Hx, Ox) {
            const rx = Hx.width * Hx.height < xx.width * xx.height ? Hx : xx;
            let Kx = tH(Math.max(rx.width, 64)),
              hx = tH(Math.max(rx.height, 64));
            if (SH({
                width: Kx,
                height: hx
              }) > Ox) {
              const xx = Kx,
                Hx = hx;
              for (Kx = tH(Kx * Math.sqrt(16 * Ox * 16 / (Kx * hx))), hx = tH(Kx * Hx / xx); SH({
                  width: Kx,
                  height: hx
                }) > Ox;) Kx -= 2, hx = tH(Kx * Hx / xx)
            }
            return {
              width: Kx,
              height: hx
            }
          }(0 === Ox.width ? Hx.ci : Ox, Hx.ci, this.grab.maxMacroblocks);
        this.pendingGrab = Hx, createImageBitmap(xx, {
          resizeWidth: rx.width,
          resizeHeight: rx.height,
          resizeQuality: "low"
        }).then((xx => {
          this.pendingGrab === Hx ? (this.pendingGrab = null, this.deliverMeasured(xx, Hx)) : xx.close()
        }), (xx => {
          this.pendingGrab === Hx && (this.pendingGrab = null, this.grabFailed(xx))
        })), Hx.syncMs = performance.now() - Hx.startMs
      }
      onStreamFrame(xx) {
        const Hx = this.pendingGrab;
        if (null === Hx) return;
        this.pendingGrab = null;
        const Ox = performance.now();
        let rx;
        try {
          rx = new VideoFrame(xx, {
            timestamp: Hx.timestampUs
          })
        } catch (Kx) {
          return void this.grabFailed(Kx)
        }
        Hx.syncMs += performance.now() - Ox, this.deliverMeasured(rx, Hx)
      }
      deliverMeasured(xx, Hx) {
        const Ox = performance.now();
        this.deliver(xx, Hx), this.recordCost(Math.max(Hx.syncMs + performance.now() - Ox, this.frameCostFloorMs))
      }
      deliver(xx, Hx) {
        const Ox = {
          type: "frame",
          image: xx,
          timestampUs: Hx.timestampUs,
          ci: Hx.ci,
          captureFps: Hx.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(Ox, [xx])
        } catch (rx) {
          return xx.close(), void this.grabFailed(rx)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(xx) {
        this.budget.record(xx), this.applyFps()
      }
      grabFailed(xx) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", xx);
        !(xx instanceof DOMException && "InvalidStateError" === xx.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.onUnavailable(`canvas grabs keep failing: ${xx instanceof Error?xx.message:String(xx)}`))
      }
      applyFps() {
        const xx = this.budgetedFps();
        xx !== this.captureFps && (this.captureFps = xx, this.frameLimiter.setMaxFps(xx), this.isPaused() && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over a budget of ${this.budgetMsPerSecond} ms/s at 5 fps.`)))
      }
      isPaused() {
        return this.budgetMsPerSecond > 0 && this.budget.paused
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var IH = Ox(1510);
    class jH {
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
        const Hx = (0, IH.S)().gameRender();
        if (null === Hx || Hx.canvas === this.canvas) return Hx;
        const Ox = null !== this.canvas;
        return this.canvas = Hx.canvas, this.observe(Hx.canvas, null !== (xx = Hx.contextEvents) && void 0 !== xx ? xx : Hx.canvas), Ox ? this.events.onCanvasSwapped(Hx) : this.events.onFirstCanvas(Hx), Hx
      }
      stop() {
        var xx, Hx;
        null === (xx = this.resizeObserver) || void 0 === xx || xx.disconnect(), null === (Hx = this.listeners) || void 0 === Hx || Hx.abort()
      }
      observe(xx, Hx) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: Ox
        } = this.listeners;
        Hx.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: Ox
        }), Hx.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: Ox
        });
        const rx = xx.getBoundingClientRect();
        this.size = {
          width: Math.round(rx.width),
          height: Math.round(rx.height)
        }, this.resizeObserver = new ResizeObserver((xx => {
          const Hx = xx[xx.length - 1].contentRect,
            Ox = {
              width: Math.round(Hx.width),
              height: Math.round(Hx.height)
            };
          0 !== Ox.width && 0 !== Ox.height && (this.size = Ox, this.events.onResized(Ox))
        })), this.resizeObserver.observe(xx)
      }
    }
    const NH = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      AH = 12e4;
    class fH extends Error {
      constructor(xx, Hx) {
        super(Hx), this.reason = xx
      }
    }
    class TH {
      constructor(xx, Hx, Ox, rx, Kx) {
        this.access = xx, this.uploadToken = Hx, this.transport = Ox, this.callbacks = rx, this.options = Kx, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      open(xx, Hx) {
        this.segments.set(xx, {
          journalId: xx,
          sequence: Hx,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(xx, Hx) {
        const Ox = this.segments.get(xx);
        if (void 0 !== Ox) {
          Ox.parts.push(Hx), Ox.bytes += Hx.bytes.byteLength, !Ox.cut && null === Ox.totalParts && Ox.bytes > this.options.maxHeldBytes / 2 && (Ox.cut = !0, this.callbacks.cut());
          for (const xx of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(xx, "byteCap"), this.downUntilMs = this.options.nowMs() + AH
          }
          this.pump()
        }
      }
      close(xx, Hx) {
        const Ox = this.segments.get(xx);
        void 0 !== Ox && (Ox.totalParts = Hx, this.pump())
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
        for (const Hx of this.segments.values()) xx += Hx.bytes;
        return xx
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let Hx = this.nextWork(); null !== Hx; Hx = this.nextWork()) try {
            await this.advance(Hx)
          } catch (xx) {
            console.warn(`Session replay part joiner failed on video segment ${Hx.sequence}; uploading it straight to storage.`, xx), xx instanceof fH || (this.downUntilMs = this.options.nowMs() + AH), this.handBack(Hx, xx instanceof fH ? xx.reason : "unreachable")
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
        for (let Hx = 0; this.owns(xx.journalId); Hx++) {
          const Ox = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: xx.sequence,
            parts: xx.parts.length
          })));
          if (!this.owns(xx.journalId)) return;
          if ("stored" === Ox.outcome && Ox.stored.parts === xx.parts.length) return this.segments.delete(xx.journalId), void this.callbacks.stored(xx.journalId, xx.sequence, Ox.stored);
          if ("missing" !== Ox.outcome || Hx >= 2) throw this.failure(Ox);
          for (const Hx of Ox.parts) {
            if (!this.owns(xx.journalId)) return;
            const Ox = xx.parts[Hx];
            if (void 0 === Ox) throw new fH("missing", `the joiner asked for part ${Hx} of ${xx.parts.length}`);
            this.expectHeld(await this.sendPart(xx, Ox))
          }
        }
      }
      sendPart(xx, Hx) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: xx.sequence,
          index: Hx.index,
          meta: {
            ...Hx.meta,
            startMs: Math.round(Hx.meta.startMs),
            endMs: Math.round(Hx.meta.endMs)
          },
          completeUntilUs: Hx.completeUntilUs
        }, Hx.bytes)))
      }
      expectHeld(xx) {
        if ("buffered" !== xx.outcome) throw this.failure(xx)
      }
      failure(xx) {
        if ("refused" === xx.outcome) {
          this.refused = !0;
          for (const xx of [...this.segments.values()]) this.handBack(xx, "refused");
          return new fH("refused", `refused: ${xx.reason}`)
        }
        const Hx = "stored" === xx.outcome ? "shortStored" : "missing" === xx.outcome ? "missing" : "closed";
        return new fH(Hx, `answered ${xx.outcome}`)
      }
      async request(xx) {
        for (let Ox = 1;; Ox++) {
          try {
            return await xx()
          } catch (Hx) {
            if (Ox >= 3) throw Hx
          }
          await this.options.wait(1e3 * 2 ** (Ox - 1))
        }
      }
      handBack(xx, Hx) {
        this.segments.delete(xx.journalId) && (this.stats.handBacks[Hx]++, this.callbacks.handBack(xx.journalId, xx.sequence, xx.parts, xx.totalParts))
      }
    }
    const aH = Ex.e;
    class PH {
      constructor(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = xx, this.uploadToken = Hx, this.nextTelemetrySequence = Ox, this.queuedDomAfter = rx, this.nowMs = Kx, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(xx, Hx, Ox, rx, Kx) {
        const hx = this.segment(xx, Hx, Ox, rx);
        if (void 0 === Kx) return void this.request(hx, 0);
        const cx = Kx.then((() => {
          this.stopped || this.segments.get(WH(xx, Hx)) !== hx || hx.requested || this.request(hx, 0), this.videoDue === cx && (this.videoDue = null)
        }));
        this.videoDue = cx
      }
      async takeDom(xx) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, xx);
        const Hx = this.dom;
        if ((null === Hx || void 0 === Hx ? void 0 : Hx.sequence) !== xx) return;
        this.dom = null;
        const Ox = await Hx.upload;
        return void 0 !== Ox && zH(Ox, this.nowMs()) ? Ox.upload : void 0
      }
      async get(xx, Hx, Ox, rx, Kx) {
        const hx = this.segment(xx, Hx, Ox, Kx),
          cx = hx.requests.find((xx => rx >= xx.first && rx < xx.end));
        if (void 0 === this.valid(hx, rx) && void 0 !== cx) {
          const xx = await cx.answer.catch((() => null));
          if (null !== xx && "rejected" in xx) return xx
        }
        let Jx = this.valid(hx, rx);
        if (void 0 === Jx) {
          const xx = await this.request(hx, rx).answer;
          if ("rejected" in xx) return xx;
          Jx = xx[0]
        }
        return Jx
      }
      takeTelemetry(xx) {
        const Hx = this.telemetry;
        if ((null === Hx || void 0 === Hx ? void 0 : Hx.sequence) === xx) return this.telemetry = null, zH(Hx.UJ, this.nowMs()) ? Hx.UJ.target : void 0
      }
      peek(xx, Hx, Ox) {
        const rx = this.segments.get(WH(xx, Hx));
        return void 0 === rx ? void 0 : this.valid(rx, Ox)
      }
      expire(xx, Hx, Ox) {
        const rx = this.segments.get(WH(xx, Hx)),
          Kx = null === rx || void 0 === rx ? void 0 : rx.UJ.get(Ox);
        if (void 0 !== rx && void 0 !== Kx)
          for (const [hx, cx] of rx.UJ) cx.expiresAtMs <= Kx.expiresAtMs && rx.UJ.delete(hx)
      }
      stop() {
        this.stopped = !0
      }
      forget(xx, Hx) {
        this.segments.delete(WH(xx, Hx))
      }
      segment(xx, Hx, Ox, rx) {
        const Kx = WH(xx, Hx);
        let hx = this.segments.get(Kx);
        return void 0 === hx && (hx = {
          kind: xx,
          sequence: Hx,
          contentType: Ox,
          slots: rx,
          UJ: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(Kx, hx)), hx
      }
      valid(xx, Hx) {
        const Ox = xx.UJ.get(Hx);
        return void 0 !== Ox && zH(Ox, this.nowMs()) ? Ox.target : void 0
      }
      telemetryToAskFor() {
        const xx = this.nextTelemetrySequence(),
          Hx = this.telemetry;
        return this.telemetryAsked === xx || null !== Hx && Hx.sequence === xx && zH(Hx.UJ, this.nowMs()) ? null : xx
      }
      domToAskFor() {
        var xx;
        const Hx = this.queuedDomAfter(this.domTaken);
        return null === Hx || Hx.sequence === (null === (xx = this.dom) || void 0 === xx ? void 0 : xx.sequence) ? null : Hx
      }
      request(xx, Hx) {
        const Ox = Hx < xx.slots.count ? xx.slots.count : Hx + 1,
          rx = this.nowMs();
        xx.requested = !0;
        const Kx = "video" === xx.kind ? this.telemetryToAskFor() : null;
        null !== Kx && (this.telemetryAsked = Kx);
        const hx = "video" === xx.kind ? this.domToAskFor() : null,
          cx = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: xx.kind,
            sequence: xx.sequence,
            contentType: xx.contentType,
            parts: {
              first: Hx,
              count: Ox - Hx,
              maxBytes: xx.slots.maxBytes
            },
            ...null === Kx ? {} : {
              nextTelemetry: {
                sequence: Kx,
                maxBytes: aH
              }
            },
            ...null === hx ? {} : {
              dom: hx
            }
          });
        if (null !== hx) {
          const xx = cx.then((xx => {
            if ("rejected" in xx || void 0 === xx.domUpload) return;
            const {
              expiresInSecs: Hx,
              ...Ox
            } = xx.domUpload;
            return {
              upload: Ox,
              expiresAtMs: rx + 1e3 * Hx
            }
          }), (() => {
            var xx;
            (null === (xx = this.dom) || void 0 === xx ? void 0 : xx.sequence) === hx.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: hx.sequence,
            upload: xx
          }
        }
        const Jx = cx.then((Ox => {
            var hx, cx;
            if ("rejected" in Ox) return Ox;
            const Jx = rx + 1e3 * Ox.expiresInSecs;
            Ox.targets.forEach(((Ox, rx) => {
              xx.UJ.set(Hx + rx, {
                target: Ox,
                expiresAtMs: Jx
              })
            }));
            return null !== Kx && Kx >= this.nextTelemetrySequence() && (null !== (hx = null === (cx = this.telemetry) || void 0 === cx ? void 0 : cx.sequence) && void 0 !== hx ? hx : -1) <= Kx && void 0 !== Ox.telemetryTarget && (this.telemetry = {
              sequence: Kx,
              UJ: {
                target: Ox.telemetryTarget,
                expiresAtMs: Jx
              }
            }), Ox.targets
          })),
          tx = {
            first: Hx,
            end: Ox,
            answer: Jx
          };
        xx.requests.push(tx);
        const Sx = () => {
          xx.requests.splice(xx.requests.indexOf(tx), 1), null !== Kx && this.telemetryAsked === Kx && (this.telemetryAsked = null)
        };
        return Jx.then(Sx, Sx), tx
      }
    }

    function zH(xx, Hx) {
      return xx.expiresAtMs - 6e4 > Hx
    }

    function WH(xx, Hx) {
      return `${xx}:${Hx}`
    }
    const YH = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function FH(xx) {
      return new Promise((Hx => {
        const Ox = () => {
            clearTimeout(rx), window.removeEventListener("online", Ox), Hx()
          },
          rx = setTimeout(Ox, xx);
        window.addEventListener("online", Ox)
      }))
    }
    const uH = ["video", "dom"],
      dH = "video",
      GH = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      bH = "an earlier part of its segment was dropped",
      MH = new Set([403, 408, 409, 429]),
      QH = new Set(["RequestTimeout", "IncompleteBody"]);
    class mH {
      constructor(xx, Hx, Ox, rx) {
        this.transport = xx, this.uploadToken = Hx, this.options = Ox, this.callbacks = rx, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new PH(xx, Hx, (() => {
          var xx;
          return null !== (xx = this.nextSequence.get("telemetry")) && void 0 !== xx ? xx : 0
        }), (xx => {
          const Hx = this.queue.find((Hx => "dom" === Hx.kind && Hx.sequence > xx));
          return void 0 === Hx ? null : {
            sequence: Hx.sequence,
            byteLength: Hx.bytes.byteLength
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
            kind: Hx,
            sequence: Ox,
            meta: rx
          } = xx;
          return {
            kind: Hx,
            sequence: Ox,
            meta: rx
          }
        }))
      }
      openSegment(xx, Hx, Ox, rx) {
        const Kx = this.takeSequence(xx);
        return this.prefetchTargets(xx, Kx, Hx, Ox, rx), Kx
      }
      prefetchTargets(xx, Hx, Ox, rx, Kx) {
        this.stopped || this.targets.prefetch(xx, Hx, Ox, rx, Kx)
      }
      peekTarget(xx, Hx, Ox) {
        return this.targets.peek(xx, Hx, Ox)
      }
      closeSegment(xx, Hx) {
        this.targets.forget(xx, Hx), xx === dH && this.brokenSegments.delete(Hx)
      }
      enqueue(xx) {
        var Hx, Ox;
        const rx = null !== (Hx = null === (Ox = xx.part) || void 0 === Ox ? void 0 : Ox.sequence) && void 0 !== Hx ? Hx : null;
        if (this.stopped) return this.callbacks.onDropped(xx, "uploader stopped", rx), null;
        if (null !== rx && xx.kind === dH && this.brokenSegments.has(rx)) return this.callbacks.onDropped(xx, bH, rx), null;
        "still" === xx.kind && this.removeQueued(xx.kind);
        const Kx = {
            ...xx,
            sequence: null !== rx && void 0 !== rx ? rx : this.takeSequence(xx.kind)
          },
          hx = this.queue.findIndex(((Hx, Ox) => (Ox > 0 || !this.uploadInFlight) && GH[Hx.kind] > GH[xx.kind]));
        return this.queue.splice(-1 === hx ? this.queue.length : hx, 0, Kx), this.queuedBytes += xx.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(Kx) ? Kx.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const xx of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= xx.bytes.byteLength, this.callbacks.onDropped(xx, "uploader stopped", xx.sequence)
      }
      takeSequence(xx) {
        var Hx;
        const Ox = null !== (Hx = this.nextSequence.get(xx)) && void 0 !== Hx ? Hx : 0;
        return this.nextSequence.set(xx, Ox + 1), Ox
      }
      removeQueued(xx) {
        for (let Hx = this.queue.length - 1; Hx >= (this.uploadInFlight ? 1 : 0); Hx--)
          if (this.queue[Hx].kind === xx) {
            const [xx] = this.queue.splice(Hx, 1);
            this.queuedBytes -= xx.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const xx of uH)
          for (const Hx of [!1, !0])
            for (let Ox = this.uploadInFlight ? 1 : 0; Ox < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const rx = this.queue[Ox];
              if (rx.kind !== xx || !0 === rx.dropLast && !Hx) {
                Ox++;
                continue
              }
              const [Kx] = this.queue.splice(Ox, 1);
              this.queuedBytes -= Kx.bytes.byteLength, this.callbacks.onDropped(Kx, "backlog over cap", Kx.sequence), this.segmentBroken(Kx)
            }
      }
      segmentBroken(xx) {
        if (void 0 !== xx.part && xx.kind === dH) {
          this.brokenSegments.add(xx.sequence);
          for (let Hx = this.queue.length - 1; Hx >= (this.uploadInFlight ? 1 : 0); Hx--) {
            const Ox = this.queue[Hx];
            Ox.kind === dH && void 0 !== Ox.part && Ox.sequence === xx.sequence && (this.queue.splice(Hx, 1), this.queuedBytes -= Ox.bytes.byteLength, this.callbacks.onDropped(Ox, bH, Ox.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const xx = this.queue[0];
            this.uploadInFlight = !0;
            const Hx = await this.upload(xx);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= xx.bytes.byteLength, "uploaded" !== Hx.type ? (this.callbacks.onDropped(xx, Hx.reason, xx.sequence), this.segmentBroken(xx), "refused" !== Hx.type || this.stopped || "telemetry" !== xx.kind || (console.warn(`Session replay uploads refused (${Hx.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(Hx.reason))) : this.callbacks.onUploaded(xx, xx.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(xx) {
        let Hx = null,
          Ox = 0;
        for (let Kx = 1;; Kx++) {
          try {
            if (null === Hx) {
              const Ox = await this.requestTarget(xx);
              if ("rejected" in Ox) {
                if (!Ox.retryable) return {
                  type: "refused",
                  reason: Ox.reason
                };
                throw new Error(`rejected for now: ${Ox.reason}`)
              }
              Hx = Ox
            }
            try {
              "put" === Hx.type ? await this.transport.put(Hx.url, xx.bytes, xx.contentType, Hx.ifNoneMatch) : await this.transport.post(Hx.target, xx.bytes, xx.contentType)
            } catch (rx) {
              if (rx instanceof Ux.e && null !== rx.status && rx.status < 500 && !MH.has(rx.status) && (null === rx.storageCode || !QH.has(rx.storageCode))) return console.warn(`Session replay ${xx.kind} segment ${xx.sequence} refused by storage:`, rx), {
                type: "dropped",
                reason: rx.message
              };
              throw rx
            }
            return {
              type: "uploaded"
            }
          } catch (rx) {
            const Kx = rx instanceof Error ? rx.message : String(rx),
              hx = void 0 === xx.part ? "" : ` part ${xx.part.index}`;
            if (console.warn(`Session replay ${xx.kind} segment ${xx.sequence}${hx} upload failed:`, rx), rx instanceof Ux.e && (403 === rx.status && (Hx = null, void 0 !== xx.part && this.targets.expire(xx.kind, xx.sequence, xx.part.index)), ++Ox >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: Kx
            }
          }
          const hx = Math.min(3e4, this.options.baseBackoffMs * 2 ** (Kx - 1));
          if (await this.options.wait(hx * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(xx) {
        const {
          part: Hx
        } = xx;
        if (void 0 !== Hx) {
          const Ox = await this.targets.get(xx.kind, xx.sequence, xx.contentType, Hx.index, Hx.slots);
          return "rejected" in Ox ? Ox : {
            type: "post",
            target: Ox
          }
        }
        const Ox = "dom" === xx.kind ? await this.targets.takeDom(xx.sequence) : void 0;
        if (void 0 !== Ox) return {
          type: "put",
          url: Ox.uploadUrl,
          ifNoneMatch: Ox.ifNoneMatch
        };
        const rx = "telemetry" === xx.kind && xx.bytes.byteLength <= aH ? this.targets.takeTelemetry(xx.sequence) : void 0;
        if (void 0 !== rx) return {
          type: "post",
          target: rx
        };
        const Kx = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: xx.kind,
          sequence: xx.sequence,
          contentType: xx.contentType,
          byteLength: xx.bytes.byteLength
        });
        return "rejected" in Kx ? Kx : {
          type: "put",
          url: Kx.uploadUrl,
          ifNoneMatch: Kx.ifNoneMatch
        }
      }
    }
    class sH {
      constructor(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = xx, this.slots = Hx, this.manifest = Ox, this.journal = rx, this.cut = Kx, this.joiner = hx, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(xx, Hx) {
        switch (xx.type) {
          case "videoSegmentOpened": {
            var Ox, rx;
            if (null !== (Ox = this.joiner) && void 0 !== Ox && Ox.accepting) {
              var Kx;
              const Hx = this.uploader.takeSequence("video");
              this.joiner.open(xx.journalId, Hx), this.openJournalId = xx.journalId, null === (Kx = this.journal) || void 0 === Kx || Kx.videoQueued(xx.journalId, Hx);
              break
            }
            const hx = this.uploader.openSegment("video", "video/mp4", this.slots, Hx);
            this.segments.set(xx.journalId, {
              sequence: hx,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = xx.journalId, null === (rx = this.journal) || void 0 === rx || rx.videoQueued(xx.journalId, hx);
            break
          }
          case "videoPart": {
            var hx;
            if (null !== (hx = this.joiner) && void 0 !== hx && hx.owns(xx.journalId)) {
              const {
                index: Hx,
                bytes: Ox,
                meta: rx,
                completeUntilUs: Kx,
                completeUntilIndex: hx
              } = xx;
              this.joiner.addPart(xx.journalId, {
                index: Hx,
                bytes: Ox,
                meta: rx,
                completeUntilUs: Kx,
                completeUntilIndex: hx
              });
              break
            }
            const Hx = this.segments.get(xx.journalId);
            void 0 !== Hx && this.enqueuePart(xx.journalId, Hx.sequence, xx);
            break
          }
          case "videoSegmentClosed": {
            var cx;
            if (null !== (cx = this.joiner) && void 0 !== cx && cx.owns(xx.journalId)) {
              var Jx;
              if (this.openJournalId === xx.journalId && (this.openJournalId = null), xx.parts > 0) this.joiner.close(xx.journalId, xx.parts);
              else this.joiner.forget(xx.journalId), null === (Jx = this.journal) || void 0 === Jx || Jx.videoSettled(xx.journalId);
              break
            }
            const Hx = this.segments.get(xx.journalId);
            if (void 0 === Hx) break;
            Hx.totalParts = xx.parts, this.openJournalId === xx.journalId && (this.openJournalId = null), this.maybeDone(xx.journalId, Hx);
            break
          }
        }
      }
      joinedStored(xx, Hx, Ox) {
        this.manifest.setVideoSegment(Hx, Ox.meta, null), this.storedWhole.set(Hx, xx)
      }
      joinedHandedBack(xx, Hx, Ox, rx) {
        const Kx = {
          sequence: Hx,
          settledParts: 0,
          totalParts: rx,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(xx, Kx), this.uploader.prefetchTargets("video", Hx, "video/mp4", this.slots);
        for (const hx of Ox) this.enqueuePart(xx, Hx, hx)
      }
      enqueuePart(xx, Hx, Ox) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: Ox.bytes,
          meta: {
            type: "video",
            meta: Ox.meta,
            journalId: xx,
            index: Ox.index,
            completeUntilUs: Ox.completeUntilUs,
            completeUntilIndex: Ox.completeUntilIndex
          },
          part: {
            sequence: Hx,
            index: Ox.index,
            slots: this.slots
          }
        })
      }
      landed(xx, Hx) {
        if (null !== xx.completeUntilUs && xx.meta.endMs > xx.meta.startMs) {
          var Ox, rx;
          const Kx = this.segments.get(xx.journalId);
          void 0 !== Kx && (Kx.landedParts = xx.index + 1), this.manifest.setVideoSegment(Hx, xx.meta, xx.index + 1), null === (Ox = this.journal) || void 0 === Ox || Ox.videoPartLanded(xx.journalId, {
            partsLanded: xx.index + 1,
            completeUntilUs: xx.completeUntilUs,
            meta: xx.meta
          }, null !== (rx = xx.completeUntilIndex) && void 0 !== rx ? rx : 0)
        }
        this.settled(xx)
      }
      dropped(xx) {
        this.settled(xx), xx.journalId === this.openJournalId && xx.journalId !== this.cutJournalId && (this.cutJournalId = xx.journalId, this.cut())
      }
      listed(xx, Hx) {
        if (null !== Hx)
          for (const [rx, Kx] of this.segments) Kx.sequence === xx && (Kx.listedParts = Math.max(Kx.listedParts, Hx), this.maybeDone(rx, Kx));
        else {
          const Hx = this.storedWhole.get(xx);
          var Ox;
          void 0 !== Hx && (this.storedWhole.delete(xx), null === (Ox = this.journal) || void 0 === Ox || Ox.videoSettled(Hx))
        }
      }
      settled(xx) {
        const Hx = this.segments.get(xx.journalId);
        void 0 !== Hx && (Hx.settledParts++, this.maybeDone(xx.journalId, Hx))
      }
      maybeDone(xx, Hx) {
        if (null === Hx.totalParts || Hx.settledParts < Hx.totalParts) return;
        const Ox = Hx.listedParts >= Hx.landedParts;
        var rx, Kx;
        Hx.uploaded || (Hx.uploaded = !0, this.uploader.closeSegment("video", Hx.sequence), Ox || null === (rx = this.journal) || void 0 === rx || rx.videoUploaded(xx));
        Ox && (this.segments.delete(xx), null === (Kx = this.journal) || void 0 === Kx || Kx.videoSettled(xx))
      }
    }
    var nH = Ox(4365),
      lH = Ox(5783);
    class eH {
      constructor(xx, Hx) {
        this.deps = xx, this.videoStatus = Hx, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new jH({
          onFirstCanvas: xx => {
            void 0 === xx.noVideo ? this.attachToCanvas(xx) : "recorded" === this.videoStatus && (this.deps.debug.videoUnavailableReason = xx.noVideo, this.setVideoStatus("unsupported", null))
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
        if (null !== this.deps.videoConfig && "recorded" === this.videoStatus) try {
          this.startVideo(xx, this.deps.videoConfig)
        } catch (Hx) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", Hx), this.videoUnavailable(`video couldn't start: ${Hx instanceof Error?Hx.message:String(Hx)}`)
        }
      }
      startVideo(xx, Hx) {
        var Ox, rx, Kx;
        const hx = new JH,
          cx = (0, xH.k)(Hx),
          Jx = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          tx = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => Sx), Jx),
          Sx = new sH(this.deps.uploader, cx, this.deps.manifest, this.deps.journal, Jx, tx);
        hx.onmessage = xx => {
          this.onWorkerMessage(xx.data, Sx)
        }, hx.onerror = xx => {
          console.error("Session replay video worker error.", xx.message), this.worker === hx && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${xx.message||"it didn't load"}`))
        }, this.worker = hx, this.uploads = Sx, this.joiner = tx, this.deps.debug.joiner = null !== (Ox = null === tx || void 0 === tx ? void 0 : tx.stats) && void 0 !== Ox ? Ox : null, this.videoStarted = !0, this.deps.stills.start();
        const Dx = (0, Gx.getOperatingSystem)(),
          ox = (0, dx.b)();
        this.postToWorker({
          type: "init",
          videoConfig: Hx,
          partPlan: {
            ...cx,
            partDurationMs: Hx.partDurationMs,
            keyframeIntervalMs: Hx.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: Hx.softwareEncoderPlatforms.includes(Dx),
            preferQualityLatency: "ios" === Dx
          },
          journalRecordingId: null !== (rx = null === (Kx = this.deps.journal) || void 0 === Kx ? void 0 : Kx.recordingId) && void 0 !== rx ? rx : null
        });
        const ix = function(xx, Hx, Ox, rx) {
          const Kx = rx && xx.streamGrabEngines.includes(Ox) ? "stream" : xx.videoFrameGrabPlatforms.includes(Hx) ? "videoFrame" : "bitmap";
          return {
            path: Kx,
            frameCostFloorMs: Math.max(xx.captureFrameCostFloorMs, "stream" === Kx ? 2.5 : 0, "ios" === Hx ? 3.5 : 0)
          }
        }(Hx, Dx, ox, iH.isSupported() && !xx.renderer.endsWith("webgpu"));
        this.capture = new XH(hx, Hx.maxFps, {
          msPerSecond: Hx.captureBudgetMsPerSecond,
          frameCostFloorMs: ix.frameCostFloorMs
        }, {
          path: ix.path,
          maxMacroblocks: Hx.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, (xx => {
          this.endVideo(), this.videoStopped("stopped_error", xx)
        })), this.capture.start(xx)
      }
      createJoiner(xx, Hx, Ox) {
        return new TH(xx, this.deps.recording.uploadToken, new Lx(xx.url), {
          stored: (xx, Ox, rx) => {
            Hx().joinedStored(xx, Ox, rx), this.deps.pageExit.segmentLanded()
          },
          handBack: (xx, Ox, rx, Kx) => {
            Hx().joinedHandedBack(xx, Ox, rx, Kx)
          },
          cut: Ox
        }, {
          wait: FH,
          nowMs: Date.now,
          maxHeldBytes: NH[this.deps.platformType]
        })
      }
      onWorkerMessage(xx, Hx) {
        var Ox, rx, Kx, hx;
        switch (xx.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            Hx.onWorkerMessage(xx, "videoSegmentOpened" === xx.type ? null === (Ox = this.deps.dom()) || void 0 === Ox ? void 0 : Ox.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(xx, document.hidden);
            break;
          case "stats":
            Kx = this.deps.debug, hx = xx.stats, Kx.workerStats.push(hx), Kx.workerStats.length > 120 && Kx.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(xx.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = xx.level, null === (rx = this.capture) || void 0 === rx || rx.setMaxFps(xx.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, Bx.c)(),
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
        var Hx, Ox;
        null === (Hx = this.capture) || void 0 === Hx || Hx.stop(), this.capture = null, null === (Ox = this.worker) || void 0 === Ox || Ox.terminate(), this.worker = null, this.videoStopped("stopped_error", xx)
      }
      videoStopped(xx, Hx) {
        "recorded" !== this.videoStatus || this.deps.isStopped() || (this.deps.debug.videoUnavailableReason = Hx, "stopped_error" === xx && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(xx, Hx))
      }
      setVideoStatus(xx, Hx) {
        this.videoStatus = xx, (0, nH.m)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, lH.h)(xx, Hx)
      }
      maybeLogStats(xx) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const Hx = Math.round(1e3 * xx.encodedFrames / xx.windowMs);
        console.warn(`Session replay stats: ${Hx} fps encoded, ${xx.encodeWidth}x${xx.encodeHeight} ${xx.hardwareAcceleration}`)
      }
      onCellular() {
        "recorded" === this.videoStatus && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var xx;
        null === (xx = this.capture) || void 0 === xx || xx.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const Hx = this.worker;
        this.worker = null, setTimeout((() => {
          null === Hx || void 0 === Hx || Hx.terminate()
        }), 15e3)
      }
      postToWorker(xx) {
        var Hx;
        null === (Hx = this.worker) || void 0 === Hx || Hx.postMessage(xx)
      }
    }
    const pH = 3 * Ex.e / 4,
      EH = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var RH = Ox(42215);
    const UH = {
        count: 1,
        maxBytes: xH.i
      },
      qH = "image/jpeg";
    class LH {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ex.h;
        this.uploader = xx, this.manifest = Hx, this.relay = Ox, this.keepalive = rx, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(xx, Hx) {
        let {
          bytes: Ox,
          small: rx,
          atMs: Kx
        } = xx;
        const hx = Ox.byteLength <= UH.maxBytes ? Ox : rx;
        null !== hx && (this.latest = {
          bytes: hx,
          small: rx,
          atMs: Kx
        }, Hx && this.upload())
      }
      upload() {
        var xx, Hx;
        const Ox = this.latest;
        if (this.stopped || null === Ox || Ox.atMs <= (null !== (xx = null === (Hx = this.queued) || void 0 === Hx ? void 0 : Hx.atMs) && void 0 !== xx ? xx : -1 / 0)) return;
        const rx = this.takeSequence();
        this.queued = {
          atMs: Ox.atMs,
          sequence: rx
        }, this.uploader.enqueue({
          kind: "still",
          contentType: qH,
          bytes: Ox.bytes,
          meta: {
            type: "still",
            atMs: Ox.atMs,
            sequence: rx
          },
          part: {
            sequence: rx,
            index: 0,
            slots: UH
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
        var xx, Hx, Ox, rx;
        const Kx = this.latest;
        if (this.stopped || null === Kx || Kx.atMs <= (null !== (xx = null === (Hx = this.manifest.contents.still) || void 0 === Hx ? void 0 : Hx.atMs) && void 0 !== xx ? xx : -1 / 0)) return;
        const hx = (null === (Ox = this.queued) || void 0 === Ox ? void 0 : Ox.atMs) === Kx.atMs ? this.queued : null;
        if (null !== hx && this.keepalive.isInFlight(qH)) return void this.manifest.setStill(Kx.atMs, hx.sequence);
        const cx = null !== (rx = null === hx || void 0 === hx ? void 0 : hx.sequence) && void 0 !== rx ? rx : this.nextSequence,
          Jx = this.uploader.peekTarget("still", cx, 0);
        if (void 0 !== Jx)
          for (const tx of [Kx.bytes, Kx.small])
            if (null !== tx && this.sendBeacon(Jx, tx)) return null === hx && this.takeSequence(), void this.manifest.setStill(Kx.atMs, cx)
      }
      sendBeacon(xx, Hx) {
        var Ox, rx;
        const Kx = null !== (Ox = null === (rx = this.relay) || void 0 === rx ? void 0 : rx.beacon({
          method: "POST",
          url: xx.url,
          fields: xx.fields
        }, Hx, qH, this.keepalive)) && void 0 !== Ox ? Ox : null;
        if (null !== Kx) return Kx;
        const {
          form: hx,
          byteLength: cx
        } = (0, RH.j)(xx, Hx, qH);
        return this.keepalive.sendUploadBeacon(xx.url, hx, cx)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const xx = this.nextSequence++;
        return this.prefetchNext(), xx
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, qH, UH)
      }
    }
    var VH = Ox(5794),
      wH = Ox(42222),
      BH = Ox(42230),
      ZH = Ox(42232),
      gH = Ox(7829),
      CH = Ox(7833);

    function kH(xx) {
      return 50 * Math.floor(xx / 50)
    }
    class yH {
      constructor() {
        this.writer = new gH.b((0, Bx.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.carriedBytes = 0
      }
      attach(xx, Hx) {
        null !== xx && (this.setActionBits(xx.getActionBits(), (0, Bx.c)()), this.unsubscribers.push(xx.onKey(((xx, Hx, Ox, rx, Kx, hx) => {
          const cx = (0, CH.e)(xx);
          Kx ? this.writer.writeKey(kH(hx), cx, Hx, Ox, rx) : 0 !== cx && null === (0, CH.i)(xx) && this.writer.writeKey(kH(hx), 0, Hx, Ox, rx)
        })), xx.onActions(((xx, Hx) => {
          this.setActionBits(xx, Hx)
        })), xx.onPointerLock(((xx, Hx) => {
          this.writer.writeEvent(Hx, xx ? "pointerLocked" : "pointerUnlocked")
        })))), this.unsubscribers.push((0, IH.J)((() => {
          const xx = (0, IH.h)();
          this.writer.writeFrame((0, Bx.c)() - xx, xx), this.framesSinceFpsSample++, Hx()
        })))
      }
      writeState(xx, Hx) {
        this.writer.writeState((0, Bx.c)(), {
          backingWidth: xx.canvas.width,
          backingHeight: xx.canvas.height,
          cssWidth: xx.cssWidth,
          cssHeight: xx.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: xx.renderer,
          pingMs: xx.pingMs,
          hidden: Hx,
          qualityLevel: xx.qualityLevel
        })
      }
      writeEvent(xx) {
        this.writer.writeEvent((0, Bx.c)(), xx)
      }
      sampleFps() {
        const xx = performance.now(),
          Hx = xx - this.lastFpsSampleMs,
          Ox = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = xx, this.framesSinceFpsSample = 0, 0 === Ox || Hx <= 0 ? null : 1e3 * Ox / Hx
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const xx = this.writer.chunkStartMs,
          Hx = (0, Bx.c)(),
          Ox = this.writer.takeChunk(Hx);
        return this.carriedBytes = 0, 0 !== this.actionBits && (this.writer.writeActions(Hx, this.actionBits), this.carriedBytes = this.writer.recordBytes), {
          bytes: Ox,
          startMs: xx,
          endMs: Hx
        }
      }
      stop() {
        for (const xx of this.unsubscribers) xx();
        this.unsubscribers = []
      }
      setActionBits(xx, Hx) {
        xx !== this.actionBits && (this.actionBits = xx, this.writer.writeActions(kH(Hx), xx))
      }
    }
    var vH = Ox(5803),
      xO = Ox(42237);
    class HO {
      constructor(xx, Hx) {
        var Ox;
        this.recording = xx, this.telemetry = new yH, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const rx = Hx.dryRun ? null : null !== (Ox = xx.partJoiner) && void 0 !== Ox ? Ox : null,
          Kx = null === rx ? null : (0, Rx.h)(Vx(rx)),
          cx = Hx.dryRun ? new RH.d : new RH.f((0, ux.b)().segmentUploadUrl, {
            relay: Kx
          });
        var tx, Sx;
        this.videoConfig = Hx.dryRun ? function(xx) {
          var Hx, Ox, rx, Kx;
          const cx = hx[xx],
            Jx = Mx.g.getItem("replaySkipLowMemory"),
            tx = "boolean" === typeof Jx ? Jx : null;
          return {
            ...cx,
            maxFps: null !== (Hx = sx("replayMaxFps")) && void 0 !== Hx ? Hx : cx.maxFps,
            maxMacroblocks: null !== (Ox = sx("replayMaxMacroblocks")) && void 0 !== Ox ? Ox : cx.maxMacroblocks,
            captureBudgetMsPerSecond: null !== (rx = sx("replayCaptureBudgetMs")) && void 0 !== rx ? rx : cx.captureBudgetMsPerSecond,
            captureFrameCostFloorMs: null !== (Kx = sx("replayCaptureCostFloorMs")) && void 0 !== Kx ? Kx : cx.captureFrameCostFloorMs,
            softwareEncoderPlatforms: nx("replayEncoder", "software", "hardware", cx.softwareEncoderPlatforms),
            videoFrameGrabPlatforms: nx("replayGrab", "videoFrame", "bitmap", cx.videoFrameGrabPlatforms),
            streamGrabEngines: lx(cx.streamGrabEngines),
            skipLowMemoryDevices: null !== tx && void 0 !== tx ? tx : cx.skipLowMemoryDevices
          }
        }(Hx.platformType) : xx.videoConfig && (tx = xx.videoConfig, Sx = Hx.platformType, {
          ...hx[Sx],
          ...tx
        });
        const Dx = (0, vH.e)(this.videoConfig);
        (0, nH.m)("recorded" === Dx ? "video" : "dom_only", xx), this.manifest = new yx(xx.recordingId, xx.uploadToken, !Hx.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: xx.expiresAtMs - 6e4,
          onSend: xx => {
            var Hx;
            null === (Hx = this.journal) || void 0 === Hx || Hx.manifestSent(xx)
          },
          onListed: xx => {
            let {
              list: Hx,
              value: Ox
            } = xx;
            var rx, Kx;
            if ("videoSegments" === Hx) null === (rx = this.video.uploads) || void 0 === rx || rx.listed(Ox.sequence, null !== (Kx = Ox.parts) && void 0 !== Kx ? Kx : null);
            else if ("telemetrySegments" === Hx) {
              var hx;
              null === (hx = this.journal) || void 0 === hx || hx.telemetrySettled(Ox.sequence)
            } else {
              var cx;
              null === (cx = this.journal) || void 0 === cx || cx.domSettled(Ox.sequence)
            }
          }
        }), !Hx.dryRun && ZH.b.supported && (this.journal = new rH(new ZH.b, xx, this.manifest.contents, (0, ux.b)())), this.debug = function() {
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
        }(), this.uploader = new mH(cx, xx.uploadToken, {
          ...YH,
          maxBacklogBytes: EH[Hx.platformType],
          wait: FH
        }, {
          onUploaded: (xx, Hx) => {
            var Ox;
            this.debug.uploadedBytesByKind[xx.kind] = (null !== (Ox = this.debug.uploadedBytesByKind[xx.kind]) && void 0 !== Ox ? Ox : 0) + xx.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(xx.meta, Hx, xx.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (xx, Hx, Ox) => {
            var rx;
            if (console.warn(`Session replay dropped a ${xx.kind} segment: ${Hx}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === xx.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (rx = this.video.uploads) || void 0 === rx || rx.dropped(xx.meta);
            else if ("still" === xx.meta.type) this.stills.dropped(xx.meta);
            else if ("telemetry" === xx.meta.type && null !== Ox) {
              var Kx;
              null === (Kx = this.journal) || void 0 === Kx || Kx.telemetrySettled(Ox)
            } else if ("dom" === xx.meta.type && null !== Ox) {
              var hx;
              null === (hx = this.journal) || void 0 === hx || hx.domSettled(Ox)
            }
          },
          onStopped: xx => {
            this.stop(`uploads refused: ${xx}`)
          }
        }), this.stills = new LH(this.uploader, this.manifest, Kx), this.pageExit = new KH({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var xx, Hx;
            null === (xx = this.dom) || void 0 === xx || xx.cut(), null === (Hx = this.dom) || void 0 === Hx || Hx.cutAfterNextBatch()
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
        }), this.video = new eH({
          recording: xx,
          videoConfig: this.videoConfig,
          joinerAccess: rx,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: Hx.dryRun ? {
            logStats: !0 === Mx.g.getItem("replayLogStats")
          } : mx,
          platformType: Hx.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, Dx);
        const ox = Hx.dryRun ? function() {
          var xx;
          const Hx = null !== (xx = (0, Qx.c)() ? bx.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== xx ? xx : Mx.g.getItem("replayPostHogHost");
          return "string" === typeof Hx && Hx.length > 0 ? {
            apiHost: Hx,
            projectApiKey: "dry-run"
          } : null
        }() : xx.posthog;
        if (this.ownFpsMonitor = null === ox ? new xO.d({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, Jx.j.subscribe("sessionReplayLowFps", (xx => {
            let {
              low: Hx
            } = xx;
            this.isStopped || this.onLowFps(Hx)
          })), Jx.j.subscribe("sessionReplayStayProgress", (xx => {
            !this.isStopped && this.manifest.updateCurrentStay(xx) && this.manifest.sendSoon()
          })), Jx.j.subscribe("sessionReplayGameQuit", (xx => {
            let {
              reasons: Hx,
              gameName: Ox
            } = xx;
            Hx.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(Ox) && this.pageExit.sendManifest()
          })), null !== Hx.currentGame && (this.listStay(Hx.currentGame), Jx.j.ao("sessionReplayStayOpened", Hx.currentGame.gameNameWithVariation)), this.start(xx.expiresAtMs), this.dom = null, null !== ox) {
          const Ox = new Yx(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: xx => this.isStopped || this.pageExit.isHiding || document.hidden && !xx
          }, this.journal, new Fx.d);
          this.dom = Ox, (0, lH.d)({
            recording: xx,
            posthog: ox,
            videoStatus: this.video.videoStatus,
            dryRun: Hx.dryRun,
            onDomBatch: xx => {
              Ox.add(xx)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.videoConfig) || void 0 === Hx ? void 0 : Hx.manifestIntervalMs) && void 0 !== xx ? xx : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(xx) {
        const {
          lobbyName: Hx,
          ...Ox
        } = xx;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Hx ? Ox : {
          ...Ox,
          lobbyName: Hx
        })
      }
      gameJoined(xx) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(xx), Jx.j.ao("sessionReplayStayOpened", xx.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(xx, Hx) {
        this.isStopped || (this.manifest.addCreatorGrant(xx, Hx), this.manifest.send())
      }
      onLowFps(xx) {
        this.lowFpsOpen = xx, xx && this.manifest.flagCurrentGame("lowFps")
      }
      start(xx) {
        const Hx = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var xx;
          this.flushTelemetry(), null === (xx = this.dom) || void 0 === xx || xx.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, xx - Date.now() - 6e4))), this.pageExit.listen(Hx), this.telemetry.attach((0, BH.e)(), (() => {
          var xx;
          null === (xx = this.video.capture) || void 0 === xx || xx.onAfterRender()
        }));
        for (const Ox of ["error", "unhandledrejection"]) window.addEventListener(Ox, (xx => {
          (0, wH.c)(xx) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: Hx
        });
        (0, vH.i)((() => {
          this.video.onCellular()
        }), Hx), null !== this.journal && (0, VH.c)(Hx)
      }
      stop(xx) {
        var Hx, Ox;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${xx}`), this.debug.stoppedReason = xx, this.lifetime.abort();
          for (const xx of this.timers) clearTimeout(xx);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, lH.j)(), this.telemetry.stop(), this.flushTelemetry(), null === (Hx = this.dom) || void 0 === Hx || Hx.cut(), null === (Ox = this.dom) || void 0 === Ox || Ox.close(), this.video.endVideo(), this.manifest.send(), (0, nH.m)("events_only", this.recording)
        }
      }
      onStateTick() {
        var xx, Hx;
        const Ox = this.video.canvasWatch.check();
        if (null === Ox) return;
        const {
          cssSize: rx
        } = this.video.canvasWatch, Kx = cx.d.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (xx = Ox.backing) && void 0 !== xx ? xx : Ox.canvas,
          cssWidth: rx.width,
          cssHeight: rx.height,
          renderer: Ox.renderer,
          pingMs: Kx,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= pH && this.flushTelemetry();
        const hx = this.telemetry.sampleFps(),
          Jx = document.hidden ? null : hx;
        if (null === (Hx = this.ownFpsMonitor) || void 0 === Hx || Hx.addSample(Jx, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: Jx,
            pingMs: Kx
          }), null !== this.video.capture) {
          const {
            averageMs: xx,
            fps: Hx,
            grabPath: Ox
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: xx,
            budgetFps: Hx,
            grabPath: Ox
          }
        }
      }
      onSegmentUploaded(xx, Hx, Ox) {
        var rx;
        if ("video" === xx.type) null === (rx = this.video.uploads) || void 0 === rx || rx.landed(xx, Hx);
        else if ("still" === xx.type) this.stills.landed(xx);
        else if ("dom" === xx.type) {
          var Kx;
          null === (Kx = this.journal) || void 0 === Kx || Kx.domLanded(Hx, xx.chunk), this.manifest.addDomSegment({
            sequence: Hx,
            ...xx.chunk
          })
        } else {
          var hx;
          null === (hx = this.journal) || void 0 === hx || hx.telemetryLanded(Hx, Ox, xx.startMs, xx.endMs), this.manifest.addTelemetrySegment(Hx, xx.startMs, xx.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: xx,
          startMs: Hx,
          endMs: Ox
        } = this.telemetry.takeChunk(), rx = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: xx,
          meta: {
            type: "telemetry",
            startMs: Hx,
            endMs: Ox
          }
        });
        var Kx;
        null !== rx && (null === (Kx = this.journal) || void 0 === Kx || Kx.telemetryQueued(rx, xx, Hx, Ox));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  35963: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx,
      f: () => Kx,
      g: () => Jx,
      i: () => hx,
      k: () => cx
    });
    const rx = 4194304,
      Kx = 16777216,
      hx = 25,
      cx = 4096,
      Jx = 8192
  },
  35957: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      e: () => tx,
      g: () => Kx,
      j: () => Jx,
      l: () => cx,
      n: () => Dx,
      p: () => Sx,
      r: () => ox
    });
    var rx = Ox(35963);
    const Kx = "/v1/part",
      hx = "/v1/finish",
      cx = "/v1/release",
      Jx = "/v1/relay",
      tx = rx.b,
      Sx = 6e4,
      Dx = 15e3;

    function ox(xx) {
      return Math.ceil(xx / 16384 * 1e3)
    }
  },
  7829: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => ux,
      c: () => dx
    });
    var rx = Ox(7833);
    const Kx = 827609666,
      hx = 2,
      cx = 1,
      Jx = 13,
      tx = 1,
      Sx = 2,
      Dx = 3,
      ox = 4,
      ix = 5,
      Xx = 7,
      Ix = 19,
      jx = 6,
      Nx = 7,
      Ax = 7,
      fx = 1,
      Tx = 2,
      ax = 4,
      Px = 65535,
      zx = 10,
      Wx = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      Yx = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function Fx(xx) {
      return Math.max(0, Math.min(Px, Math.round(xx)))
    }
    class ux {
      constructor(xx) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(xx)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - Jx
      }
      writeFrame(xx, Hx) {
        this.reserve(Xx);
        const Ox = this.view,
          rx = this.length;
        Ox.setUint8(rx, tx), Ox.setUint32(rx + 1, this.timeUnits(xx), !0), Ox.setUint16(rx + 5, Fx(100 * Hx), !0), this.length += Xx
      }
      writeState(xx, Hx) {
        this.reserve(Ix);
        const Ox = this.view,
          rx = this.length;
        Ox.setUint8(rx, Sx), Ox.setUint32(rx + 1, this.timeUnits(xx), !0), Ox.setUint16(rx + 5, Fx(Hx.backingWidth), !0), Ox.setUint16(rx + 7, Fx(Hx.backingHeight), !0), Ox.setUint16(rx + 9, Fx(Hx.cssWidth), !0), Ox.setUint16(rx + 11, Fx(Hx.cssHeight), !0), Ox.setUint16(rx + 13, Fx(100 * Hx.devicePixelRatio), !0), Ox.setUint8(rx + 15, Wx.indexOf(Hx.renderer)), Ox.setUint16(rx + 16, null === Hx.pingMs ? Px : Fx(Math.min(Hx.pingMs, Px - 1)), !0), Ox.setUint8(rx + 18, (Hx.hidden ? 1 : 0) | (7 & Hx.qualityLevel) << 1), this.length += Ix
      }
      writeEvent(xx, Hx) {
        this.reserve(jx);
        const Ox = this.length;
        this.view.setUint8(Ox, Dx), this.view.setUint32(Ox + 1, this.timeUnits(xx), !0), this.view.setUint8(Ox + 5, Yx.indexOf(Hx)), this.length += jx
      }
      writeActions(xx, Hx) {
        this.reserve(Nx);
        const Ox = this.length;
        this.view.setUint8(Ox, ox), this.view.setUint32(Ox + 1, this.timeUnits(xx), !0), this.view.setUint16(Ox + 5, Hx, !0), this.length += Nx
      }
      writeKey(xx, Hx, Ox, rx, Kx) {
        this.reserve(Ax);
        const hx = this.length;
        this.view.setUint8(hx, ix), this.view.setUint32(hx + 1, this.timeUnits(xx), !0), this.view.setUint8(hx + 5, Hx), this.view.setUint8(hx + 6, (Ox ? fx : 0) | (rx ? Tx : 0) | (Kx ? ax : 0)), this.length += Ax
      }
      takeChunk(xx) {
        const Hx = this.buffer.slice(0, this.length);
        return this.startChunk(xx), Hx
      }
      startChunk(xx) {
        this.baseEpochMs = xx, this.view.setUint32(0, Kx, !0), this.view.setUint8(4, hx), this.view.setFloat64(5, xx, !0), this.length = Jx
      }
      timeUnits(xx) {
        return Math.max(0, Math.round((xx - this.baseEpochMs) * zx))
      }
      reserve(xx) {
        if (this.length + xx <= this.buffer.byteLength) return;
        const Hx = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(Hx).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = Hx, this.view = new DataView(Hx)
      }
    }

    function dx(xx) {
      const Hx = new DataView(xx),
        Ox = xx.byteLength < Jx ? 0 : Hx.getUint8(4);
      if (Ox < cx || Ox > hx || Hx.getUint32(0, !0) !== Kx) throw new Error(`Not a version ${cx}-${hx} replay telemetry chunk`);
      const Fx = Hx.getFloat64(5, !0),
        ux = {
          baseEpochMs: Fx,
          inputRecorded: Ox >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        dx = xx => Fx + Hx.getUint32(xx, !0) / zx;
      let Gx = Jx;
      for (; Gx < xx.byteLength;) {
        const xx = Hx.getUint8(Gx);
        if (xx === tx) ux.frames.push({
          atMs: dx(Gx + 1),
          cpuFrameMs: Hx.getUint16(Gx + 5, !0) / 100
        }), Gx += Xx;
        else if (xx === Sx) {
          var bx;
          const xx = Hx.getUint16(Gx + 16, !0),
            Ox = Hx.getUint8(Gx + 18);
          ux.states.push({
            atMs: dx(Gx + 1),
            backingWidth: Hx.getUint16(Gx + 5, !0),
            backingHeight: Hx.getUint16(Gx + 7, !0),
            cssWidth: Hx.getUint16(Gx + 9, !0),
            cssHeight: Hx.getUint16(Gx + 11, !0),
            devicePixelRatio: Hx.getUint16(Gx + 13, !0) / 100,
            renderer: null !== (bx = Wx[Hx.getUint8(Gx + 15)]) && void 0 !== bx ? bx : "unknown",
            pingMs: xx === Px ? null : xx,
            hidden: 1 === (1 & Ox),
            qualityLevel: Ox >> 1 & 7
          }), Gx += Ix
        } else if (xx === Dx) {
          var Mx;
          ux.events.push({
            atMs: dx(Gx + 1),
            event: null !== (Mx = Yx[Hx.getUint8(Gx + 5)]) && void 0 !== Mx ? Mx : "none"
          }), Gx += jx
        } else if (xx === ox && ux.inputRecorded) ux.actions.push({
          atMs: dx(Gx + 1),
          bits: Hx.getUint16(Gx + 5, !0)
        }), Gx += Nx;
        else {
          if (xx !== ix || !ux.inputRecorded) throw new Error(`Unknown replay telemetry record type ${xx} at byte ${Gx}`);
          {
            var Qx;
            const xx = Hx.getUint8(Gx + 6);
            ux.keys.push({
              atMs: dx(Gx + 1),
              code: null !== (Qx = rx.d[Hx.getUint8(Gx + 5)]) && void 0 !== Qx ? Qx : rx.d[0],
              down: 0 !== (xx & fx),
              bound: 0 !== (xx & Tx),
              inPlay: 0 !== (xx & ax)
            }), Gx += Ax
          }
        }
      }
      return ux
    }
  },
  38213: xx => {
    xx.exports = function(xx, Hx, Ox, rx) {
      var Kx = self || window;
      try {
        try {
          var hx;
          try {
            hx = new Kx.Blob([xx])
          } catch (Sx) {
            (hx = new(Kx.BlobBuilder || Kx.WebKitBlobBuilder || Kx.MozBlobBuilder || Kx.MSBlobBuilder)).append(xx), hx = hx.getBlob()
          }
          var cx = Kx.URL || Kx.webkitURL,
            Jx = cx.createObjectURL(hx),
            tx = new Kx[Hx](Jx, Ox);
          return cx.revokeObjectURL(Jx), tx
        } catch (Sx) {
          return new Kx[Hx]("data:application/javascript,".concat(encodeURIComponent(xx)), Ox)
        }
      } catch (Sx) {
        if (!rx) throw Error("Inline worker is not supported");
        return new Kx[Hx](rx, Ox)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);