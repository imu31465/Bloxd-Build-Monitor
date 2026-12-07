export const id = 70;
export const ids = [70];
export const modules = {
  43596: (xx, px, gx) => {
    function Zx() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Px(xx) {
      return xx instanceof Uint8Array && (!Zx() || !Buffer.isBuffer(xx))
    }

    function Ux(xx) {
      return xx instanceof ArrayBuffer
    }

    function bx(xx) {
      return !!Zx() && Buffer.isBuffer(xx)
    }
    var Fx = gx(43598).e,
      fx = gx(43603).c,
      zx = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    px.d = function(xx) {
      if (!Px(xx) && !Ux(xx) && !bx(xx)) throw new TypeError(zx);
      var px = !1,
        gx = !1;
      Px(xx) ? px = !0 : Ux(xx) && (gx = !0, xx = new Uint8Array(xx));
      var Zx, Fx, kx, sx = new fx(xx),
        ax = sx.maxCompressedLength();
      if (px ? (Zx = new Uint8Array(ax), kx = sx.compressToBuffer(Zx)) : gx ? (Zx = new ArrayBuffer(ax), Fx = new Uint8Array(Zx), kx = sx.compressToBuffer(Fx)) : (Zx = Buffer.alloc(ax), kx = sx.compressToBuffer(Zx)), !Zx.slice) {
        var wx = new Uint8Array(Array.prototype.slice.call(Zx, 0, kx));
        if (px) return wx;
        if (gx) return wx.buffer;
        throw new Error("Not implemented")
      }
      return Zx.slice(0, kx)
    }
  },
  43603: (xx, px) => {
    var gx = new Array(15);

    function Zx(xx, px) {
      return 506832829 * xx >>> px
    }

    function Px(xx, px) {
      return xx[px] + (xx[px + 1] << 8) + (xx[px + 2] << 16) + (xx[px + 3] << 24)
    }

    function Ux(xx, px, gx) {
      return xx[px] === xx[gx] && xx[px + 1] === xx[gx + 1] && xx[px + 2] === xx[gx + 2] && xx[px + 3] === xx[gx + 3]
    }

    function bx(xx, px, gx, Zx, Px) {
      return gx <= 60 ? (Zx[Px] = gx - 1 << 2, Px += 1) : gx < 256 ? (Zx[Px] = 240, Zx[Px + 1] = gx - 1, Px += 2) : (Zx[Px] = 244, Zx[Px + 1] = gx - 1 & 255, Zx[Px + 2] = gx - 1 >>> 8, Px += 3),
        function(xx, px, gx, Zx, Px) {
          var Ux;
          for (Ux = 0; Ux < Px; Ux++) gx[Zx + Ux] = xx[px + Ux]
        }(xx, px, Zx, Px, gx), Px + gx
    }

    function Fx(xx, px, gx, Zx) {
      return Zx < 12 && gx < 2048 ? (xx[px] = 1 + (Zx - 4 << 2) + (gx >>> 8 << 5), xx[px + 1] = 255 & gx, px + 2) : (xx[px] = 2 + (Zx - 1 << 2), xx[px + 1] = 255 & gx, xx[px + 2] = gx >>> 8, px + 3)
    }

    function fx(xx, px, gx, Zx) {
      for (; Zx >= 68;) px = Fx(xx, px, gx, 64), Zx -= 64;
      return Zx > 64 && (px = Fx(xx, px, gx, 60), Zx -= 60), Fx(xx, px, gx, Zx)
    }

    function zx(xx, px, Fx, zx, kx) {
      for (var sx = 1; 1 << sx <= Fx && sx <= 14;) sx += 1;
      var ax = 32 - (sx -= 1);
      "undefined" === typeof gx[sx] && (gx[sx] = new Uint16Array(1 << sx));
      var wx, Nx = gx[sx];
      for (wx = 0; wx < Nx.length; wx++) Nx[wx] = 0;
      var lx, Ix, cx, vx, dx, Yx, qx, hx, nx, ox, Lx = px + Fx,
        Tx = px,
        Cx = px,
        Hx = !0;
      if (Fx >= 15)
        for (lx = Lx - 15, cx = Zx(Px(xx, px += 1), ax); Hx;) {
          Yx = 32, vx = px;
          do {
            if (Ix = cx, qx = Yx >>> 5, Yx += 1, vx = (px = vx) + qx, px > lx) {
              Hx = !1;
              break
            }
            cx = Zx(Px(xx, vx), ax), dx = Tx + Nx[Ix], Nx[Ix] = px - Tx
          } while (!Ux(xx, px, dx));
          if (!Hx) break;
          kx = bx(xx, Cx, px - Cx, zx, kx);
          do {
            for (hx = px, nx = 4; px + nx < Lx && xx[px + nx] === xx[dx + nx];) nx += 1;
            if (px += nx, kx = fx(zx, kx, hx - dx, nx), Cx = px, px >= lx) {
              Hx = !1;
              break
            }
            Nx[Zx(Px(xx, px - 1), ax)] = px - 1 - Tx, dx = Tx + Nx[ox = Zx(Px(xx, px), ax)], Nx[ox] = px - Tx
          } while (Ux(xx, px, dx));
          if (!Hx) break;
          cx = Zx(Px(xx, px += 1), ax)
        }
      return Cx < Lx && (kx = bx(xx, Cx, Lx - Cx, zx, kx)), kx
    }

    function kx(xx) {
      this.array = xx
    }
    kx.prototype.maxCompressedLength = function() {
      var xx = this.array.length;
      return 32 + xx + Math.floor(xx / 6)
    }, kx.prototype.compressToBuffer = function(xx) {
      var px, gx = this.array,
        Zx = gx.length,
        Px = 0,
        Ux = 0;
      for (Ux = function(xx, px, gx) {
          do {
            px[gx] = 127 & xx, (xx >>>= 7) > 0 && (px[gx] += 128), gx += 1
          } while (xx > 0);
          return gx
        }(Zx, xx, Ux); Px < Zx;) Ux = zx(gx, Px, px = Math.min(Zx - Px, 65536), xx, Ux), Px += px;
      return Ux
    }, px.c = kx
  },
  43598: (xx, px) => {
    var gx = [0, 255, 65535, 16777215, 4294967295];

    function Zx(xx, px, gx, Zx, Px) {
      var Ux;
      for (Ux = 0; Ux < Px; Ux++) gx[Zx + Ux] = xx[px + Ux]
    }

    function Px(xx, px, gx, Zx) {
      var Px;
      for (Px = 0; Px < Zx; Px++) xx[px + Px] = xx[px - gx + Px]
    }

    function Ux(xx) {
      this.array = xx, this.pos = 0
    }
    Ux.prototype.readUncompressedLength = function() {
      for (var xx, px, gx = 0, Zx = 0; Zx < 32 && this.pos < this.array.length;) {
        if (xx = this.array[this.pos], this.pos += 1, (px = 127 & xx) << Zx >>> Zx !== px) return -1;
        if (gx |= px << Zx, xx < 128) return gx;
        Zx += 7
      }
      return -1
    }, Ux.prototype.uncompressToBuffer = function(xx) {
      for (var px, Ux, bx, Fx, fx = this.array, zx = fx.length, kx = this.pos, sx = 0; kx < fx.length;)
        if (px = fx[kx], kx += 1, 0 === (3 & px)) {
          if ((Ux = 1 + (px >>> 2)) > 60) {
            if (kx + 3 >= zx) return !1;
            bx = Ux - 60, Ux = 1 + ((Ux = fx[kx] + (fx[kx + 1] << 8) + (fx[kx + 2] << 16) + (fx[kx + 3] << 24)) & gx[bx]), kx += bx
          }
          if (kx + Ux > zx) return !1;
          Zx(fx, kx, xx, sx, Ux), kx += Ux, sx += Ux
        } else {
          switch (3 & px) {
            case 1:
              Ux = 4 + (px >>> 2 & 7), Fx = fx[kx] + (px >>> 5 << 8), kx += 1;
              break;
            case 2:
              if (kx + 1 >= zx) return !1;
              Ux = 1 + (px >>> 2), Fx = fx[kx] + (fx[kx + 1] << 8), kx += 2;
              break;
            case 3:
              if (kx + 3 >= zx) return !1;
              Ux = 1 + (px >>> 2), Fx = fx[kx] + (fx[kx + 1] << 8) + (fx[kx + 2] << 16) + (fx[kx + 3] << 24), kx += 4
          }
          if (0 === Fx || Fx > sx) return !1;
          Px(xx, sx, Fx, Ux), sx += Ux
        } return !0
    }, px.e = Ux
  },
  43583: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      SessionReplayRecorder: () => Pg
    });
    const Zx = {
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
      Px = {
        ...Zx,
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
      Ux = {
        desktop: Zx,
        mobile: Px,
        tablet: Px
      };
    var bx = gx(4824),
      Fx = gx(4845),
      fx = gx(32),
      zx = gx(36923);
    const kx = [2, 4, 9, 3],
      sx = bx.h,
      ax = [sx.MouseInteraction, sx.MouseMove, sx.TouchMove],
      wx = [sx.MouseMove, sx.MouseInteraction, sx.Scroll, sx.ViewportResize, sx.Input, sx.TouchMove, sx.MediaInteraction, sx.Drag],
      Nx = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function lx(xx) {
      if ("object" !== typeof xx || null === xx || Array.isArray(xx)) return !1;
      const px = xx.timestamp;
      return "number" === typeof px && px > 0 && px <= 864e13
    }

    function Ix(xx) {
      var px;
      return xx.type === bx.d.IncrementalSnapshot ? null === (px = xx.data) || void 0 === px ? void 0 : px.source : void 0
    }
    class cx {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(xx) {
        this.eventCount++;
        const px = Ix(xx);
        this.timestamps.push(xx.timestamp), this.active.push(function(xx) {
          var px;
          return wx.includes(Ix(xx)) || xx.type === bx.d.Custom && (null === (px = xx.data) || void 0 === px ? void 0 : px.tag) === bx.s.active
        }(xx));
        const gx = function(xx) {
          var px;
          const gx = xx.data;
          if (xx.type === bx.d.Custom && "$json_ld" === (null === gx || void 0 === gx ? void 0 : gx.tag)) return;
          const Zx = "string" === typeof(null === gx || void 0 === gx ? void 0 : gx.href) ? gx.href.trim() : void 0,
            Px = "string" === typeof(null === gx || void 0 === gx || null === (px = gx.payload) || void 0 === px ? void 0 : px.href) ? gx.payload.href.trim() : void 0;
          return Zx || Px || void 0
        }(xx);
        gx && this.addUrl(gx), px === sx.MouseInteraction && kx.includes(xx.data.type) && this.clickCount++, px === sx.Input && this.keypressCount++, ax.includes(px) && this.mouseActivityCount++;
        const Zx = xx.data;
        if (xx.type === bx.d.Plugin && "rrweb/console@1" === (null === Zx || void 0 === Zx ? void 0 : Zx.plugin)) {
          var Px;
          const xx = Nx.get(null === (Px = Zx.payload) || void 0 === Px ? void 0 : Px.level);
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
        const px = xx.slice(0, zx.l);
        this.firstUrl ??= px, this.urls.size < zx.h && !this.urls.has(px) && this.urlsLength + px.length <= zx.e && (this.urls.add(px), this.urlsLength += px.length)
      }
      activeMs() {
        var xx;
        const px = this.timestamps.map(((xx, px) => px)).sort(((xx, px) => this.timestamps[xx] - this.timestamps[px]));
        let gx = 0,
          Zx = null,
          Px = 0;
        for (const bx of px) {
          const xx = this.timestamps[bx],
            px = this.active[bx],
            Fx = !Zx || px && !Zx.isActive || Zx.isActive && Px + 5e3 < xx;
          var Ux;
          if (Px = px ? xx : Px, Fx) null !== (Ux = Zx) && void 0 !== Ux && Ux.isActive && (gx += Math.max(1, Zx.end - Zx.start)), Zx = {
            start: xx,
            end: xx,
            isActive: px
          };
          else Zx.end = xx
        }
        return null !== (xx = Zx) && void 0 !== xx && xx.isActive && (gx += Math.max(1, Zx.end - Zx.start)), Math.floor(gx)
      }
    }
    const vx = zx.d / 3;
    class dx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = xx, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new cx, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get ds() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(xx) {
        const px = xx.events.filter(lx),
          gx = px.map((px => JSON.stringify([xx.windowId, px]) + "\n"));
        if (0 === gx.length) return [];
        const Zx = [],
          Px = gx.reduce(((xx, px) => xx + px.length), 0);
        !this.ds && this.chars + Px > this.chunkChars && Zx.push(this.finish());
        let Ux = !1;
        return px.forEach(((xx, px) => {
          const Px = gx[px];
          !this.ds && this.chars + Px.length > this.chunkChars && (Zx.push(this.finish()), Ux = !1), Ux || (this.counter.addMessage(), Ux = !0), this.counter.addEvent(xx), this.lines.push(Px), this.chars += Px.length, this.startMs = Math.min(this.startMs, xx.timestamp), this.endMs = Math.max(this.endMs, xx.timestamp), this.holdsSnapshot ||= xx.type === bx.d.FullSnapshot || xx.type === bx.d.Meta
        })), Zx.filter((xx => null !== xx))
      }
      finish() {
        if (this.ds) return null;
        const {
          startMs: xx,
          endMs: px,
          counter: gx,
          holdsSnapshot: Zx,
          chunkIndex: Px,
          tailedChars: Ux
        } = this, bx = {
          text: this.lines.join(""),
          startMs: xx,
          endMs: px,
          counter: gx,
          holdsSnapshot: Zx,
          chunkIndex: Px,
          tailedChars: Ux
        };
        return this.reset(), bx
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > vx) return null;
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
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new cx, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function Yx(xx) {
      let {
        text: px
      } = xx;
      return px.length <= vx
    }

    function qx(xx) {
      const {
        text: px,
        startMs: gx,
        endMs: Zx,
        counter: Px,
        chunkIndex: Ux,
        tailedChars: bx
      } = xx;
      return bx !== px.length && Yx(xx) ? {
        chunkIndex: Ux,
        fromChar: bx,
        text: px.slice(bx),
        startMs: gx,
        endMs: Zx,
        summary: Px.finish(0)
      } : null
    }

    function hx(xx, px) {
      let {
        startMs: gx,
        endMs: Zx,
        counter: Px,
        holdsSnapshot: Ux
      } = xx, {
        bytes: bx,
        inflatedBytes: Fx
      } = px;
      return bx.byteLength > zx.b || Fx > zx.d ? (console.warn(`Session replay: dropped a ${Fx}-byte page recording chunk, over the size limits`), null) : {
        bytes: bx,
        startMs: gx,
        endMs: Zx,
        summary: Px.finish(Fx),
        holdsSnapshot: Ux
      }
    }
    var nx = gx(43588);
    class ox {
      constructor(xx, px, gx, Zx, Px) {
        this.uploader = xx, this.timing = px, this.journal = gx, this.packer = Zx, this.exit = Px, this.writer = new dx, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(xx) {
        this.pack(this.writer.add(xx)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const px = this.journal;
        null === px || null !== this.tailTimer || this.writer.ds || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const xx = this.writer.takeTail();
          null !== xx && px.domTail(xx)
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
        if (!this.tickedSinceVideoCut || this.writer.ds) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const xx = this.packing[this.packing.length - 1];
        return void 0 !== xx ? new Promise((px => {
          const gx = xx.onQueued;
          xx.onQueued = () => {
            null === gx || void 0 === gx || gx(), px()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(xx) {
        const px = xx.filter((xx => {
            const px = function(xx) {
              let {
                text: px
              } = xx;
              return px.length <= zx.d || (console.warn(`Session replay: dropped a page recording chunk of ${px.length} characters, over the size limits`), !1)
            }(xx);
            var gx;
            px || (null === (gx = this.journal) || void 0 === gx || gx.domTailDropped(xx.chunkIndex));
            return px
          })),
          gx = this.journalWorks() && px.every((xx => Yx(xx))) && this.packing.every((xx => xx.journalled));
        if (this.timing.packsNow(gx)) {
          for (const xx of px) this.packing.push({
            text: xx,
            packed: null,
            journalled: this.tailHolds(xx)
          });
          for (const xx of [...this.packing]) this.packHere(xx);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const Zx of px) {
          const xx = null === this.journal ? null : qx(Zx);
          null !== xx && this.journal.domTail(xx);
          const px = {
            text: Zx,
            packed: null,
            journalled: this.tailHolds(Zx)
          };
          this.packing.push(px), this.packer.pack(Zx.text).then((xx => {
            px.packed = xx, this.queuePacked()
          }), (() => {
            this.packHere(px), this.queuePacked()
          }))
        }
      }
      packHere(xx) {
        const px = this.packing.indexOf(xx);
        if (!(px < 0)) try {
          xx.packed ??= (0, nx.b)(xx.text.text)
        } catch (Px) {
          var gx, Zx;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", Px), this.packing.splice(px, 1), null === (gx = this.journal) || void 0 === gx || gx.domTailDropped(xx.text.chunkIndex), null === (Zx = xx.onQueued) || void 0 === Zx || Zx.call(xx)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(xx) {
        return this.journalWorks() && Yx(xx)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: xx,
            packed: px,
            onQueued: gx
          } = this.packing.shift();
          this.enqueue(xx.chunkIndex, hx(xx, px)), null === gx || void 0 === gx || gx()
        }
      }
      enqueue(xx, px) {
        var gx, Zx;
        if (null === px) return void(null === (Zx = this.journal) || void 0 === Zx || Zx.domTailDropped(xx));
        const {
          startMs: Px,
          endMs: Ux,
          summary: bx,
          holdsSnapshot: Fx
        } = px, fx = px.bytes.buffer, zx = {
          startMs: Px,
          endMs: Ux,
          byteLength: fx.byteLength,
          summary: bx
        }, kx = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: fx,
          meta: {
            type: "dom",
            chunk: zx
          },
          dropLast: Fx
        };
        if (null !== (gx = this.exit) && void 0 !== gx && gx.takes(fx.byteLength)) return void this.exit.send(kx, xx);
        const sx = this.uploader.enqueue(kx);
        var ax, wx;
        null === sx ? null === (ax = this.journal) || void 0 === ax || ax.domTailDropped(xx) : null === (wx = this.journal) || void 0 === wx || wx.domQueued(sx, fx, zx, xx)
      }
    }
    var Lx = gx(43608),
      Tx = gx(43619),
      Cx = gx(5253),
      Hx = gx(43614),
      Bx = gx(8587),
      ex = gx(43617),
      Xx = gx(43627),
      yx = gx(43633),
      Dx = gx(43637);

    function Jx() {
      return (0, ex.c)().manifestUrl
    }
    const Qx = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class Kx {
      constructor(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = px, this.sendEnabled = gx, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...Qx,
          ...Zx
        };
        const Px = Math.round((0, Hx.b)());
        this.manifest = {
          recordingId: xx,
          startedAtMs: Px,
          endedAtMs: Px,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(xx, px, gx) {
        const Zx = {
            sequence: xx,
            ...px,
            startMs: Math.round(px.startMs),
            endMs: Math.round(px.endMs),
            ...null === gx ? {} : {
              parts: gx
            }
          },
          Px = this.manifest.videoSegments.findIndex((px => px.sequence === xx)); - 1 === Px ? this.manifest.videoSegments.push(Zx) : this.manifest.videoSegments[Px] = Zx, this.sendSoon()
      }
      setStill(xx, px) {
        var gx, Zx;
        xx > (null !== (gx = null === (Zx = this.manifest.still) || void 0 === Zx ? void 0 : Zx.atMs) && void 0 !== gx ? gx : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(xx),
          sequence: px
        }, this.sendSoon())
      }
      addTelemetrySegment(xx, px, gx) {
        this.manifest.telemetrySegments.push({
          sequence: xx,
          startMs: Math.round(px),
          endMs: Math.round(gx)
        }), this.sendSoon()
      }
      addDomSegment(xx) {
        this.pendingDom.add(xx), this.sendSoon(2e3)
      }
      addCreatorGrant(xx, px) {
        this.creatorGrants.set(xx, px)
      }
      gameJoined(xx) {
        this.gameLeft(), this.manifest.games.push({
          ...xx,
          joinedAtMs: Math.round((0, Hx.b)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(xx) {
        const px = this.manifest.games.at(-1);
        return !(!px || (null === xx ? null !== px.leftAtMs : px.gameNameWithVariation !== xx)) && (px.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(xx) {
        const px = this.manifest.games.at(-1);
        px && null === px.leftAtMs && (px[xx] = !0)
      }
      updateCurrentStay(xx) {
        var px, gx, Zx;
        const Px = this.manifest.games.at(-1);
        if (!Px || null !== Px.leftAtMs) return !1;
        const Ux = (0, Bx.p)(Px.furthestStep, xx.furthestStep),
          bx = Math.max(null !== (px = Px.unboundKeyPresses) && void 0 !== px ? px : 0, null !== (gx = xx.unboundKeyPresses) && void 0 !== gx ? gx : 0);
        return (Ux !== Px.furthestStep || bx !== (null !== (Zx = Px.unboundKeyPresses) && void 0 !== Zx ? Zx : 0)) && (void 0 !== Ux && (Px.furthestStep = Ux), bx > 0 && (Px.unboundKeyPresses = bx), !0)
      }
      gameLeft() {
        const xx = this.manifest.games.at(-1);
        xx && null === xx.leftAtMs && (xx.leftAtMs = Math.round((0, Hx.b)()))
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
        var px;
        if (this.sending) return void(this.queuedSend = Wx(null !== (px = this.queuedSend) && void 0 !== px ? px : [], xx));
        const gx = this.prepareSend(xx);
        null !== gx && (this.sending = !0, this.postInTurn(gx).then((xx => {
          this.sending = !1, this.retries = "retryLater" === xx ? this.retries + 1 : 0;
          const px = this.queuedSend;
          null !== px ? (this.queuedSend = null, this.send(px)) : "retryLater" === xx && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: gx
          }
          of null !== (px = this.prepareSend(xx)) && void 0 !== px ? px : []) {
          var px;
          Xx.d.sendBeacon(Jx(), JSON.stringify(gx)) || (0, yx.c)(Jx(), gx)
        }
      }
      async postInTurn(xx) {
        for (const {
            request: px,
            items: gx
          }
          of xx) {
          const xx = await (0, yx.c)(Jx(), px);
          if ("retryLater" === xx) return xx;
          for (const px of gx) px.ack("uploaded" === xx);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(xx, px) {
        const gx = Date.now() + xx;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= gx) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const Zx = setTimeout((() => {
          this.send(px())
        }), xx);
        this.sendTimer = {
          timer: Zx,
          dueMs: gx
        }
      }
      prepareSend(xx) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, Hx.b)());
        const px = this.pendingItems(xx);
        return this.options.onSend({
          ...this.manifest,
          games: px.flatMap((xx => "games" === xx.list ? [xx.value] : []))
        }), (0, Dx.e)(this.requestBase(this.manifest.endedAtMs), px)
      }
      requestBase(xx) {
        const {
          recordingId: px,
          startedAtMs: gx,
          still: Zx
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: px,
            startedAtMs: gx,
            endedAtMs: xx,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === Zx ? {} : {
              still: Zx
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(xx) {
        const px = [];
        for (const Zx of this.creatorGrants.values()) this.ackedGrants.has(Zx) || px.push({
          list: "creatorGrants",
          value: Zx,
          ack: () => {
            this.ackedGrants.add(Zx)
          }
        });
        for (const Zx of this.manifest.games) {
          const xx = JSON.stringify(Zx);
          this.ackedGames.get(Zx) !== xx && px.push({
            list: "games",
            value: {
              ...Zx
            },
            ack: () => {
              this.ackedGames.set(Zx, xx)
            }
          })
        }
        for (const Zx of this.manifest.videoSegments) this.ackedVideo.get(Zx.sequence) !== Zx && px.push({
          list: "videoSegments",
          value: Zx,
          ack: xx => {
            this.ackedVideo.set(Zx.sequence, Zx), xx && this.options.onListed({
              list: "videoSegments",
              value: Zx
            })
          }
        });
        const gx = new Set;
        for (const Zx of this.manifest.telemetrySegments) gx.add(Zx.sequence), this.ackedTelemetry.has(Zx) || px.push({
          list: "telemetrySegments",
          value: Zx,
          ack: xx => {
            this.ackedTelemetry.add(Zx), xx && this.options.onListed({
              list: "telemetrySegments",
              value: Zx
            })
          }
        });
        for (const Zx of this.pendingDom) px.push({
          list: "domSegments",
          value: Zx,
          ack: xx => {
            this.pendingDom.delete(Zx), xx && this.options.onListed({
              list: "domSegments",
              value: Zx
            })
          }
        });
        for (const Zx of Wx([], xx)) gx.has(Zx.sequence) || px.push({
          list: "telemetrySegments",
          value: Zx,
          ack: () => {}
        });
        return px
      }
    }

    function Wx(xx, px) {
      const gx = [...xx];
      for (const Zx of px) gx.some((xx => xx.sequence === Zx.sequence)) || gx.push({
        sequence: Zx.sequence,
        startMs: Math.round(Zx.startMs),
        endMs: Math.round(Zx.endMs)
      });
      return gx
    }
    class tx {
      constructor(xx, px, gx, Zx) {
        this.manifest = xx, this.uploader = px, this.journal = gx, this.leaving = Zx
      }
      takes(xx) {
        return this.leaving() && xx <= Tx.c
      }
      send(xx, px) {
        var gx;
        const Zx = this.uploader.takeSequence("dom"),
          {
            chunk: Px
          } = xx.meta;
        null === (gx = this.journal) || void 0 === gx || gx.domQueued(Zx, xx.bytes, Px, px);
        const Ux = this.manifest.requestBase(Math.max(Math.round((0, Hx.b)()), Px.endMs)),
          bx = {
            ...Ux,
            manifest: {
              ...Ux.manifest,
              domSegments: [{
                sequence: Zx,
                ...Px
              }]
            },
            domChunks: [(0, Cx.k)(new Uint8Array(xx.bytes))]
          };
        (0, yx.c)(Jx(), bx).then((px => {
          var gx;
          "uploaded" === px ? null === (gx = this.journal) || void 0 === gx || gx.domSettled(Zx) : this.uploader.enqueue({
            ...xx,
            sequence: Zx
          })
        }))
      }
    }
    var Ox = gx(5115),
      Vx = gx(110),
      Mx = gx(127),
      Gx = gx(47),
      Sx = gx(6320);
    const ux = {
      logStats: !1
    };

    function ix(xx) {
      const px = Gx.e.getItem(xx);
      return "number" === typeof px && Number.isFinite(px) ? px : null
    }

    function rx(xx, px, gx, Zx) {
      const Px = Gx.e.getItem(xx);
      return Px === px ? [(0, Vx.getOperatingSystem)()] : Px === gx ? [] : Zx
    }

    function mx(xx) {
      const px = Gx.e.getItem("replayGrab");
      return "stream" === px ? [(0, Ox.c)()] : "videoFrame" === px || "bitmap" === px ? [] : xx
    }
    var Ex = gx(36916),
      jx = gx(1455),
      Rx = gx(43646),
      Ax = gx(43653);

    function xp(xx) {
      return `replayJoiner/${xx}`
    }
    class pp {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xx.d;
        this.baseUrl = xx, this.keepalive = px
      }
      postPart(xx, px) {
        const gx = (0, Rx.d)(xx, px),
          Zx = Ex.n + (0, Ex.p)(gx.size);
        return this.post(Ex.g, gx, gx.size, Zx, xx.sequence)
      }
      finish(xx) {
        const px = JSON.stringify(xx);
        return this.post(Ex.c, px, (0, Xx.f)(px), 2 * Ex.n, xx.sequence)
      }
      release(xx) {
        return !this.keepalive.isInFlight(xp(xx.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Ex.k}`, JSON.stringify(xx))
      }
      async post(xx, px, gx, Zx, Px) {
        const Ux = `${this.baseUrl}${xx}`,
          bx = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: px,
            signal: (0, jx.r)(Zx)
          },
          Fx = gx <= Xx.c ? await this.keepalive.fetch(Ux, bx, gx, xp(Px)) : await fetch(Ux, bx);
        if (!Fx.ok) throw new Ax.d(`Part joiner ${xx} failed with ${Fx.status}`, Fx.status);
        return await Fx.json()
      }
    }

    function gp(xx) {
      return {
        releaseUrl: `${xx.url}${Ex.k}`,
        token: xx.token,
        relay: {
          url: `${xx.url}${Ex.i}`,
          maxBytes: Ex.f
        }
      }
    }
    var Zp = gx(6329);

    function Pp(xx) {
      return {
        ...xx,
        videoSegments: [],
        telemetrySegments: [],
        games: xx.games.map((xx => ({
          ...xx
        })))
      }
    }
    class Up {
      constructor(xx, px, gx, Zx) {
        var Px;
        this.journal = xx, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: px.recordingId,
          uploadToken: px.uploadToken,
          expiresAtMs: px.expiresAtMs,
          nextVideoSequence: 0,
          manifest: Pp(gx),
          endpoints: Zx,
          lateUploadUntilMs: px.expiresAtMs + Tx.f,
          ...void 0 === px.partJoiner ? {} : {
            partJoiner: gp(px.partJoiner)
          }
        }, null === (Px = navigator.locks) || void 0 === Px || Px.request((0, Zp.t)(px.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(xx) {
        this.record.manifest = Pp(xx), this.putRecording()
      }
      videoQueued(xx, px) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, px + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), xx, px)
      }
      videoPartLanded(xx, px, gx) {
        this.landedVideo.set(xx, {
          segmentId: xx,
          ...px
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: xx,
          ...px
        }, gx)
      }
      telemetryQueued(xx, px, gx, Zx) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: xx,
          startMs: gx,
          endMs: Zx,
          bytes: px
        })
      }
      videoUploaded(xx) {
        this.journal.removeVideoChunks(this.record.recordingId, xx)
      }
      videoSettled(xx) {
        this.landedVideo.delete(xx), this.journal.removeVideo(this.record.recordingId, xx)
      }
      telemetryLanded(xx, px, gx, Zx) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: xx,
          startMs: gx,
          endMs: Zx,
          bytes: px,
          landed: !0
        })
      }
      telemetrySettled(xx) {
        this.journal.removeTelemetry(this.record.recordingId, xx)
      }
      domQueued(xx, px, gx, Zx) {
        var Px;
        this.record.nextDomSequence = Math.max(null !== (Px = this.record.nextDomSequence) && void 0 !== Px ? Px : 0, xx + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: xx,
          chunk: gx,
          bytes: px
        }, Zx)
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
      domLanded(xx, px) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: xx,
          chunk: px,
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
        Gx.e.setItem(Zp.k, !0)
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
    class bp {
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
            sequence: px,
            meta: gx
          } = xx;
          return "telemetry" === gx.type ? [{
            sequence: px,
            startMs: gx.startMs,
            endMs: gx.endMs
          }] : []
        }))
      }
    }
    var Fp = gx(39163),
      fp = gx.n(Fp);

    function zp() {
      return fp()('/*! For license information please see sessionReplayVideo.worker.02bf7b56.worker.js.LICENSE.txt */\n(()=>{var xx={8:()=>{}},px={};function gx(Zx){var Px=px[Zx];if(void 0!==Px)return Px.exports;var Ux=px[Zx]={exports:{}};return xx[Zx](Ux,Ux.exports,gx),Ux.exports}(()=>{var xx,px=Object.getPrototypeOf?xx=>Object.getPrototypeOf(xx):xx=>xx.__proto__;gx.t=function(Zx,Px){if(1&Px&&(Zx=this(Zx)),8&Px)return Zx;if("object"===typeof Zx&&Zx){if(4&Px&&Zx.__esModule)return Zx;if(16&Px&&"function"===typeof Zx.then)return Zx}var Ux=Object.create(null);gx.r(Ux);var bx={};xx=xx||[null,px({}),px([]),px(px)];for(var Fx=2&Px&&Zx;"object"==typeof Fx&&!~xx.indexOf(Fx);Fx=px(Fx))Object.getOwnPropertyNames(Fx).forEach((xx=>bx[xx]=()=>Zx[xx]));return bx.default=()=>Zx,gx.d(Ux,bx),Ux}})(),gx.d=(xx,px)=>{for(var Zx in px)gx.o(px,Zx)&&!gx.o(xx,Zx)&&Object.defineProperty(xx,Zx,{enumerable:!0,get:px[Zx]})},gx.o=(xx,px)=>Object.prototype.hasOwnProperty.call(xx,px),gx.r=xx=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(xx,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(xx,"__esModule",{value:!0})};const Zx="bloxdSessionReplayTails";const Px=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function Ux(xx){return new Promise(((px,gx)=>{xx.onsuccess=()=>{px(xx.result)},xx.onerror=()=>{gx(xx.error)}}))}function bx(xx){return new Promise(((px,gx)=>{xx.oncomplete=()=>{px()},xx.onerror=()=>{gx(xx.error)},xx.onabort=()=>{var px;gx(null!==(px=xx.error)&&void 0!==px?px:new Error("IndexedDB transaction aborted"))}}))}function Fx(xx){return IDBKeyRange.bound([xx],[xx,[]])}function fx(xx,px){return IDBKeyRange.bound([xx,px],[xx,px,[]])}class zx{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(xx){this.write(["recordings"],(px=>{px.objectStore("recordings").put(xx)}))}putVideoSequence(xx,px,gx){this.write(["recordings","videoSequences"],(Zx=>{Zx.objectStore("recordings").put(xx),Zx.objectStore("videoSequences").put({recordingId:xx.recordingId,segmentId:px,sequence:gx})}))}appendVideo(xx,px){this.write(["videoHeaders","videoChunks"],(gx=>{gx.objectStore("videoHeaders").put(xx);const Zx=gx.objectStore("videoChunks");for(const xx of px)Zx.put(xx)}))}putVideoProgress(xx,px){this.write(["videoProgress","videoChunks"],(gx=>{if(gx.objectStore("videoProgress").put(xx),px>0){const{recordingId:Zx,segmentId:Px}=xx;gx.objectStore("videoChunks").delete(IDBKeyRange.bound([Zx,Px,0],[Zx,Px,px],!1,!0))}}))}removeVideoChunks(xx,px){this.write(["videoChunks"],(gx=>{gx.objectStore("videoChunks").delete(fx(xx,px))}))}removeVideo(xx,px){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(gx=>{gx.objectStore("videoHeaders").delete([xx,px]),gx.objectStore("videoChunks").delete(fx(xx,px)),gx.objectStore("videoSequences").delete([xx,px]),gx.objectStore("videoProgress").delete([xx,px])}))}putTelemetry(xx){this.write(["telemetry"],(px=>{px.objectStore("telemetry").put(xx)}))}removeTelemetry(xx,px){this.write(["telemetry"],(gx=>{gx.objectStore("telemetry").delete([xx,px])}))}putDom(xx){this.write(["dom"],(px=>{px.objectStore("dom").put(xx)}))}queueDom(xx,px,gx){this.write(["recordings","dom","domTail"],(Zx=>{Zx.objectStore("recordings").put(xx),Zx.objectStore("dom").put(px),Zx.objectStore("domTail").delete(fx(px.recordingId,gx))}),(Zx=>{console.warn(`Session replay couldn\'t journal page recording chunk ${px.sequence}; a closing tab may lose it.`,Zx),this.write(["recordings","domTail"],(Zx=>{Zx.objectStore("recordings").put(xx),Zx.objectStore("domTail").delete(fx(px.recordingId,gx))}))}))}putDomTail(xx){this.tailRecordings.add(xx.recordingId),this.write(["domTail"],(px=>{px.objectStore("domTail").put(xx)}))}removeDomTail(xx,px){this.write(["domTail"],(gx=>{gx.objectStore("domTail").delete(fx(xx,px))}))}removeDom(xx,px){this.write(["dom"],(gx=>{gx.objectStore("dom").delete([xx,px])}))}putTimeline(xx){this.write(["timeline"],(px=>{px.objectStore("timeline").put(xx)}))}removeTimeline(xx,px){0!==px.length&&this.write(["timeline"],(gx=>{const Zx=gx.objectStore("timeline");for(const Px of px)Zx.delete([xx,Px])}))}async listRecordings(){const xx=await this.open();return await Ux(xx.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(xx){const px=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),gx=Fx(xx.recordingId),Zx=xx=>Ux(px.objectStore(xx).getAll(gx)),[Px,bx,fx,zx,kx,sx,ax,wx]=await Promise.all([Zx("videoHeaders"),Zx("videoChunks"),Zx("videoSequences"),Zx("videoProgress"),Zx("telemetry"),Zx("dom"),Zx("domTail"),Zx("timeline")]);return{recording:xx,telemetry:kx,dom:sx,domTails:ax,timeline:wx,video:Px.map((xx=>{var px,gx,Zx;return{header:xx,sequence:null!==(px=null===(gx=fx.find((px=>px.segmentId===xx.segmentId)))||void 0===gx?void 0:gx.sequence)&&void 0!==px?px:null,progress:null!==(Zx=zx.find((px=>px.segmentId===xx.segmentId)))&&void 0!==Zx?Zx:null,chunks:bx.filter((px=>px.segmentId===xx.segmentId))}}))}}async deleteRecording(xx){const px=(await this.open()).transaction([...Px],"readwrite");px.objectStore("recordings").delete(xx);for(const gx of Px.slice(1))px.objectStore(gx).delete(Fx(xx));await bx(px)}async forgetSent(xx,px){const gx=(await this.open()).transaction([...Px],"readwrite"),{recordingId:Zx}=xx;gx.objectStore("recordings").put(xx);for(const Px of px.videoSegmentIds)gx.objectStore("videoHeaders").delete([Zx,Px]),gx.objectStore("videoChunks").delete(fx(Zx,Px)),gx.objectStore("videoSequences").delete([Zx,Px]),gx.objectStore("videoProgress").delete([Zx,Px]);for(const Px of px.telemetrySequences)gx.objectStore("telemetry").delete([Zx,Px]);for(const Px of px.domSequences)gx.objectStore("dom").delete([Zx,Px]);for(const Px of px.domTailChunks)gx.objectStore("domTail").delete(fx(Zx,Px));for(const Px of px.timelineUuids)gx.objectStore("timeline").delete([Zx,Px]);await bx(gx)}write(xx,px){let gx=arguments.length>2&&void 0!==arguments[2]?arguments[2]:xx=>{this.fail(xx)};if(this.failed)return;const Zx=Zx=>{try{var Px;const Ux=Zx.transaction(xx,"readwrite");px(Ux),null===(Px=Ux.commit)||void 0===Px||Px.call(Ux),bx(Ux).catch(gx)}catch(Ux){gx(Ux)}};null===this.db?this.open().then(Zx,(xx=>{this.fail(xx)})):Zx(this.db)}fail(xx){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",xx),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const xx=xx=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",xx)};try{const px=this.db.transaction(["domTail"],"readwrite");for(const xx of this.tailRecordings)px.objectStore("domTail").delete(Fx(xx));bx(px).catch(xx)}catch(px){xx(px)}}open(){return this.opening??=new Promise(((xx,px)=>{const gx=indexedDB.open(Zx,5);gx.onupgradeneeded=xx=>{const px=gx.result;xx.oldVersion<1&&(px.createObjectStore("recordings",{keyPath:"recordingId"}),px.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),px.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),px.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),px.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),xx.oldVersion<2&&px.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),xx.oldVersion<3&&px.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),xx.oldVersion<4&&px.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),px.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let Px=!1;gx.onblocked=()=>{Px=!0,px(new Error("An older tab holds the upload journal at an earlier version"))},gx.onsuccess=()=>{Px?gx.result.close():(this.db=gx.result,this.db.onversionchange=()=>{var xx;this.dropTails(),null===(xx=this.db)||void 0===xx||xx.close(),this.db=null,this.opening=null},xx(gx.result))},gx.onerror=()=>{px(gx.error)}})),this.opening}}const kx=.56,sx=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:kx},{fpsScale:.5,areaScale:kx},{fpsScale:1/3,areaScale:kx},{fpsScale:1/6,areaScale:kx},{fpsScale:0,areaScale:kx}];function ax(xx,px){const{maxFps:gx,maxMacroblocks:Zx}=xx;return{maxFps:Math.max(Math.min(2,gx),Math.round(gx*px.fpsScale)),maxMacroblocks:Math.max(Math.min(510,Zx),Math.floor(Zx*px.areaScale))}}class wx{constructor(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:sx.length-1;this.lowestLevel=xx,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return sx[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(xx){this.firstSampleMs??=xx.nowMs;const px=null!==xx.pingMs&&xx.pingMs>300,gx=xx.nowMs-this.firstSampleMs>=3e4;gx&&(null!==xx.gameFps&&xx.gameFps<24||px)?this.gameStrugglingSinceMs??=xx.nowMs:this.gameStrugglingSinceMs=null,gx&&xx.encoderBackpressureDrops>0?this.backpressureSinceMs??=xx.nowMs:this.backpressureSinceMs=null;const Zx=null!==this.backpressureSinceMs&&xx.nowMs-this.backpressureSinceMs>=3e3,Px=Zx||null!==this.gameStrugglingSinceMs&&xx.nowMs-this.gameStrugglingSinceMs>=1e4,Ux=this.steppedDownForGameFps?45:24,bx=0===xx.encoderBackpressureDrops&&!px&&(null===xx.gameFps||xx.gameFps>=Ux);return Px?(this.healthySinceMs=null,this.level<this.lowestLevel&&xx.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=xx.nowMs,this.lastChangeReason=Zx?"encoderBackpressure":px?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):bx&&0!==this.level?(this.healthySinceMs??=xx.nowMs,xx.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=xx.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function Nx(xx,px){return xx.width===px.width&&xx.height===px.height}function lx(xx){return Math.max(2,2*Math.floor(xx/2))}function Ix(xx){return Math.ceil(xx.width/16)*Math.ceil(xx.height/16)}function cx(xx,px,gx){const Zx=xx.bitrate*Ix(px)/xx.maxMacroblocks;return gx*Math.min(xx.bitrate,Math.max(xx.minBitrate,Zx/gx))}class vx{constructor(xx){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/xx}setMaxFps(xx){const px=1e3/xx;this.nextDueMs+=px-this.intervalMs,this.intervalMs=px}shouldKeep(xx){return!(xx<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=xx-this.nextDueMs>this.intervalMs?xx+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const dx=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],Yx=["variable","constant"],qx=["realtime","quality"],hx=["quality","realtime"];class nx{constructor(){this.canvas=null,this.context=null}scale(xx,px){if(xx.displayWidth===px.width&&xx.displayHeight===px.height)return xx;return this.contextFor(px).drawImage(xx,0,0,px.width,px.height),new VideoFrame(this.canvas,{timestamp:xx.timestamp,alpha:"discard"})}contextFor(xx){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(xx.width,xx.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===xx.width&&this.canvas.height===xx.height||(this.canvas.width=xx.width,this.canvas.height=xx.height),this.context}}const ox=[...[.7,.6,.5,.42,.35].map((xx=>({width:640,quality:xx}))),{width:480,quality:.35},{width:360,quality:.35}],Lx=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class Tx{constructor(xx,px){this.steps=xx,this.targetBytes=px,this.index=0}get step(){return this.steps[this.index]}record(xx){xx>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):xx<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class Cx{constructor(xx){this.post=xx,this.full=new Tx(ox,28e3),this.small=new Tx(Lx,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(xx,px){if(!(this.failed||this.encoding||xx.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=xx.timestamp;try{const gx=Hx(xx,xx.displayWidth,xx.displayHeight,this.full.step.width),Zx=Hx(gx,gx.width,gx.height,this.small.step.width);this.encoding=!0,this.encode(gx,Zx,px).finally((()=>{this.encoding=!1}))}catch(gx){this.fail(gx)}}}async encode(xx,px,gx){try{const[Zx,Px]=await Promise.all([xx.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),px.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(Zx.size),this.small.record(Px.size);const Ux=await Zx.arrayBuffer(),bx=Px.size<=8192?await Px.arrayBuffer():null;this.post({type:"still",bytes:Ux,small:bx,atMs:gx},null===bx?[Ux]:[Ux,bx])}catch(Zx){this.fail(Zx)}}fail(xx){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",xx)}}function Hx(xx,px,gx,Zx){const Px=Math.min(Zx,px),Ux=Math.max(1,Math.round(gx*Px/px)),bx=new OffscreenCanvas(Px,Ux),Fx=bx.getContext("2d");if(null===Fx)throw new Error("no 2D context");return Fx.drawImage(xx,0,0,Px,Ux),bx}let Bx=Date.now()-performance.now();function ex(){const xx=performance.now(),px=Date.now();return Math.abs(px-(xx+Bx))>20&&(Bx=px-xx),xx+Bx}function Xx(xx){if(!xx)throw new Error("Assertion failed.")}const yx=Math.PI/180,Dx=(Math.PI,[1,0,0,0,1,0,0,0,1]),Jx=xx=>{const px=xx*yx,gx=Math.round(Math.cos(px)),Zx=Math.round(Math.sin(px));return[gx,Zx,0,-Zx,gx,0,0,0,1]},Qx=(xx,px)=>[1,0,0,0,1,0,xx,px,1],Kx=(xx,px)=>{const gx=new Array(9);for(let Zx=0;Zx<3;Zx++)for(let Px=0;Px<3;Px++)gx[3*Zx+Px]=xx[3*Zx]*px[Px]+xx[3*Zx+1]*px[3+Px]+xx[3*Zx+2]*px[6+Px];return gx},Wx=xx=>xx&&xx[xx.length-1],tx=xx=>xx>=0&&xx<2**32,Ox=xx=>{let px=0;for(;0===xx.readBits(1)&&px<32;)px++;if(px>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<px)-1+xx.readBits(px)},Vx=xx=>{const px=Ox(xx);return 0===(1&px)?-(px>>1):px+1>>1},Mx=xx=>xx.constructor===Uint8Array?xx:ArrayBuffer.isView(xx)?new Uint8Array(xx.buffer,xx.byteOffset,xx.byteLength):new Uint8Array(xx),Gx=xx=>xx.constructor===DataView?xx:ArrayBuffer.isView(xx)?new DataView(xx.buffer,xx.byteOffset,xx.byteLength):new DataView(xx),Sx="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const px=new Uint8Array(3*xx.length);let gx=0;for(let Zx=0;Zx<xx.length;Zx++){let Px=xx.charCodeAt(Zx);if(Px<128)px[gx++]=Px;else if(Px<2048)px[gx++]=192|Px>>6,px[gx++]=128|63&Px;else if(Px<55296||Px>57343)px[gx++]=224|Px>>12,px[gx++]=128|Px>>6&63,px[gx++]=128|63&Px;else{const Ux=Zx+1<xx.length?xx.charCodeAt(Zx+1):0;Px<56320&&Ux>=56320&&Ux<=57343?(Px=65536+(Px-55296<<10)+(Ux-56320),Zx++,px[gx++]=240|Px>>18,px[gx++]=128|Px>>12&63,px[gx++]=128|Px>>6&63,px[gx++]=128|63&Px):(px[gx++]=239,px[gx++]=191,px[gx++]=189)}}return px.slice(0,gx)}},ux=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new Sx),ix={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},rx={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},mx={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Ex=xx=>!xx||null==xx.primaries&&null==xx.transfer&&null==xx.matrix&&null==xx.fullRange,jx=xx=>xx instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&xx instanceof SharedArrayBuffer||ArrayBuffer.isView(xx);class Rx{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let xx;const px=new Promise((px=>{let gx=!1;xx=()=>{gx||(px(),this.pending--,gx=!0)}})),gx=this.currentPromise;return this.currentPromise=px,this.pending++,await gx,xx}}const Ax=()=>{let xx,px;return{promise:new Promise(((gx,Zx)=>{xx=gx,px=Zx})),resolve:xx,reject:px}},xp=xx=>{throw new Error(`Unexpected value: ${xx}`)},pp=(xx,px,gx,Zx)=>{gx>>>=0,gx&=16777215,Zx?(xx.setUint8(px,255&gx),xx.setUint8(px+1,gx>>>8&255),xx.setUint8(px+2,gx>>>16&255)):(xx.setUint8(px,gx>>>16&255),xx.setUint8(px+1,gx>>>8&255),xx.setUint8(px+2,255&gx))},gp="und",Zp=xx=>{let px=0;for(;0!==xx;)xx&=xx-1,px++;return px},Pp=/^[a-z]{3}$/,Up=1e6*(1+Number.EPSILON);const bp=(async()=>{})().constructor,Fp=xx=>xx instanceof bp||xx instanceof Promise||"function"===typeof xx?.then,fp=function*(xx){for(const px in xx){const gx=xx[px];void 0!==gx&&(yield{key:px,value:gx})}},zp=xx=>"number"===typeof xx&&!Number.isNaN(xx),kp=xx=>{Xx(Number.isInteger(xx.num)),Xx(Number.isInteger(xx.den)),Xx(0!==xx.den);let px=Math.abs(xx.num),gx=Math.abs(xx.den);for(;0!==gx;){const xx=px%gx;px=gx,gx=xx}const Zx=px||1;return{num:xx.num/Zx,den:xx.den/Zx}};new Map,new Map;const sp=xx=>Array.isArray(xx)?xx:[xx];class ap{constructor(){this._listeners=new Map}on(xx,px,gx){this._listeners.has(xx)||this._listeners.set(xx,new Set);const Zx={bs:px,once:gx?.once??!1};return this._listeners.get(xx).add(Zx),()=>{this._listeners.get(xx)?.delete(Zx)}}_emit(){for(var xx=arguments.length,px=new Array(xx),gx=0;gx<xx;gx++)px[gx]=arguments[gx];const[Zx,Px]=px,Ux=this._listeners.get(Zx);if(Ux)for(const Fx of Ux){try{Fx.bs(Px)}catch(bx){console.error(bx)}Fx.once&&Ux.delete(Fx)}}}const wp=xx=>null!==xx&&"object"===typeof xx&&Object.getPrototypeOf(xx)===Object.prototype&&Object.values(xx).every((xx=>"string"===typeof xx));class Np{constructor(xx,px){if(this.data=xx,this.mimeType=px,!(xx instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof px)throw new TypeError("mimeType must be a string.")}}class lp{constructor(xx,px,gx,Zx){if(this.data=xx,this.mimeType=px,this.name=gx,this.description=Zx,!(xx instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==px&&"string"!==typeof px)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==gx&&"string"!==typeof gx)throw new TypeError("name, when provided, must be a string.");if(void 0!==Zx&&"string"!==typeof Zx)throw new TypeError("description, when provided, must be a string.")}}class Ip{constructor(xx){this.bytes=xx,this.pos=0}seekToByte(xx){this.pos=8*xx}readBit(){const xx=Math.floor(this.pos/8),px=this.bytes[xx]??0,gx=7-(7&this.pos),Zx=(px&1<<gx)>>gx;return this.pos++,Zx}readBits(xx){if(1===xx)return this.readBit();let px=0;for(let gx=0;gx<xx;gx++)px<<=1,px|=this.readBit();return px}writeBits(xx,px){const gx=this.pos+xx;for(let Zx=this.pos;Zx<gx;Zx++){const xx=Math.floor(Zx/8);let Px=this.bytes[xx];const Ux=7-(7&Zx);Px&=~(1<<Ux),Px|=(px&1<<gx-Zx-1)>>gx-Zx-1<<Ux,this.bytes[xx]=Px}this.pos=gx}copyBits(xx,px){let gx=0;for(;gx<xx-7;gx+=8)this.writeBits(8,px.readBits(8));const Zx=xx-gx;Zx>0&&this.writeBits(Zx,px.readBits(Zx))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const xx=this.pos/8,px=this.bytes[xx]??0;return this.pos+=8,px}skipBits(xx){this.pos+=xx}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const xx=new Ip(this.bytes);return xx.pos=this.pos,xx}}const cp=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],vp=[-1,1,2,3,4,5,6,8],dp=xx=>{const px=5===xx.objectType||29===xx.objectType,gx=29===xx.objectType,Zx=px?xx.outputSampleRate/2:xx.outputSampleRate,Px=gx?1:xx.outputNumberOfChannels,Ux=vp.indexOf(Px);if(-1===Ux)throw new TypeError(`Unsupported number of channels: ${xx.outputNumberOfChannels}`);let bx=16;xx.objectType>=32&&(bx+=6),15===hp(Zx)&&(bx+=24),px&&(bx+=9,15===hp(xx.outputSampleRate)&&(bx+=24));const Fx=Math.ceil(bx/8),fx=new Uint8Array(Fx),zx=new Ip(fx);return Yp(zx,xx.objectType),qp(zx,Zx),zx.writeBits(4,Ux),px&&(qp(zx,xx.outputSampleRate),Yp(zx,2)),zx.writeBits(3,0),fx},Yp=(xx,px)=>{px<32?xx.writeBits(5,px):(xx.writeBits(5,31),xx.writeBits(6,px-32))},qp=(xx,px)=>{const gx=hp(px);xx.writeBits(4,gx),15===gx&&xx.writeBits(24,px)},hp=xx=>{const px=cp.indexOf(xx);return-1===px?15:px};var np;!function(xx){xx[xx.Silent=0]="Silent",xx[xx.Errors=1]="Errors",xx[xx.Warnings=2]="Warnings",xx[xx.Info=3]="Info"}(np||(np={}));class op{constructor(){}static get level(){return op._level}static set level(xx){if(xx!==np.Silent&&xx!==np.Errors&&xx!==np.Warnings&&xx!==np.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");op._level=xx}static get _emitter(){return op._emitterInstance??=new ap}static on(xx,px,gx){return op._emitter.on(xx,px,gx)}static _error(){for(var xx=arguments.length,px=new Array(xx),gx=0;gx<xx;gx++)px[gx]=arguments[gx];op._emitter._emit("error",px),op._level>=np.Errors&&console.error(...px)}static _warn(){for(var xx=arguments.length,px=new Array(xx),gx=0;gx<xx;gx++)px[gx]=arguments[gx];op._emitter._emit("warn",px),op._level>=np.Warnings&&console.warn(...px)}static _info(){for(var xx=arguments.length,px=new Array(xx),gx=0;gx<xx;gx++)px[gx]=arguments[gx];op._emitter._emit("info",px),op._level>=np.Info&&console.info(...px)}}op._level=np.Info,op._emitterInstance=null;const Lp=[48e3,44100,32e3],Tp=[24e3,22050,16e3],Cp="Mediabunny v1.61.3";var Hp,Bp;!function(xx){xx[xx.NON_IDR_SLICE=1]="NON_IDR_SLICE",xx[xx.SLICE_DPA=2]="SLICE_DPA",xx[xx.SLICE_DPB=3]="SLICE_DPB",xx[xx.SLICE_DPC=4]="SLICE_DPC",xx[xx.IDR=5]="IDR",xx[xx.SEI=6]="SEI",xx[xx.SPS=7]="SPS",xx[xx.PPS=8]="PPS",xx[xx.AUD=9]="AUD",xx[xx.SPS_EXT=13]="SPS_EXT"}(Hp||(Hp={})),function(xx){xx[xx.RASL_N=8]="RASL_N",xx[xx.RASL_R=9]="RASL_R",xx[xx.BLA_W_LP=16]="BLA_W_LP",xx[xx.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",xx[xx.VPS_NUT=32]="VPS_NUT",xx[xx.SPS_NUT=33]="SPS_NUT",xx[xx.PPS_NUT=34]="PPS_NUT",xx[xx.AUD_NUT=35]="AUD_NUT",xx[xx.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",xx[xx.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(Bp||(Bp={}));const ep=function*(xx){let px=0,gx=-1;for(;px<xx.length-2;){const Zx=xx.indexOf(0,px);if(-1===Zx||Zx>=xx.length-2)break;px=Zx;let Px=0;px+3<xx.length&&0===xx[px+1]&&0===xx[px+2]&&1===xx[px+3]?Px=4:0===xx[px+1]&&1===xx[px+2]&&(Px=3),0!==Px?(-1!==gx&&px>gx&&(yield{offset:gx,length:px-gx}),gx=px+Px,px=gx):px++}-1!==gx&&gx<xx.length&&(yield{offset:gx,length:xx.length-gx})},Xp=xx=>31&xx,yp=xx=>{const px=[],gx=xx.length;for(let Zx=0;Zx<gx;Zx++)Zx+2<gx&&0===xx[Zx]&&0===xx[Zx+1]&&3===xx[Zx+2]?(px.push(0,0),Zx+=2):px.push(xx[Zx]);return new Uint8Array(px)},Dp=(new Uint8Array([0,0,0,1]),(xx,px)=>{const gx=xx.reduce(((xx,gx)=>xx+px+gx.byteLength),0),Zx=new Uint8Array(gx);let Px=0;for(const Ux of xx){const xx=new DataView(Zx.buffer,Zx.byteOffset,Zx.byteLength);switch(px){case 1:xx.setUint8(Px,Ux.byteLength);break;case 2:xx.setUint16(Px,Ux.byteLength,!1);break;case 3:pp(xx,Px,Ux.byteLength,!1);break;case 4:xx.setUint32(Px,Ux.byteLength,!1)}Px+=px,Zx.set(Ux,Px),Px+=Ux.byteLength}return Zx}),Jp=xx=>{try{const px=[],gx=[],Zx=[];for(const Fx of ep(xx)){const Px=xx.subarray(Fx.offset,Fx.offset+Fx.length),Ux=Xp(Px[0]);Ux===Hp.SPS?px.push(Px):Ux===Hp.PPS?gx.push(Px):Ux===Hp.SPS_EXT&&Zx.push(Px)}if(0===px.length)return null;if(0===gx.length)return null;const Px=px[0],Ux=Kp(Px);Xx(null!==Ux);const bx=100===Ux.profileIdc||110===Ux.profileIdc||122===Ux.profileIdc||144===Ux.profileIdc;return{configurationVersion:1,avcProfileIndication:Ux.profileIdc,profileCompatibility:Ux.constraintFlags,avcLevelIndication:Ux.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:px,pictureParameterSets:gx,chromaFormat:bx?Ux.chromaFormatIdc:null,bitDepthLumaMinus8:bx?Ux.bitDepthLumaMinus8:null,bitDepthChromaMinus8:bx?Ux.bitDepthChromaMinus8:null,sequenceParameterSetExt:bx?Zx:null}}catch(px){return op._error("Error building AVC Decoder Configuration Record:",px),null}},Qp={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},Kp=xx=>{try{const px=yp(xx),gx=new Ip(px);gx.skipBits(1),gx.skipBits(2);if(7!==gx.readBits(5))return null;const Zx=gx.readAlignedByte(),Px=gx.readAlignedByte(),Ux=gx.readAlignedByte();Ox(gx);let bx=1,Fx=0,fx=0,zx=0;if(100===Zx||110===Zx||122===Zx||244===Zx||44===Zx||83===Zx||86===Zx||118===Zx||128===Zx){bx=Ox(gx),3===bx&&(zx=gx.readBits(1)),Fx=Ox(gx),fx=Ox(gx),gx.skipBits(1);if(gx.readBits(1))for(let xx=0;xx<(3!==bx?8:12);xx++){if(gx.readBits(1)){const px=xx<6?16:64;let Zx=8,Px=8;for(let xx=0;xx<px;xx++){if(0!==Px){Px=(Zx+Vx(gx)+256)%256}Zx=0===Px?Zx:Px}}}}Ox(gx);const kx=Ox(gx);if(0===kx)Ox(gx);else if(1===kx){gx.skipBits(1),Vx(gx),Vx(gx);const xx=Ox(gx);for(let px=0;px<xx;px++)Vx(gx)}Ox(gx),gx.skipBits(1);const sx=Ox(gx),ax=Ox(gx),wx=16*(sx+1),Nx=16*(ax+1);let lx=wx,Ix=Nx;const cx=gx.readBits(1);cx||gx.skipBits(1),gx.skipBits(1);if(gx.readBits(1)){const xx=Ox(gx),px=Ox(gx),Zx=Ox(gx),Px=Ox(gx);let Ux,Fx;if(0===(0===zx?bx:0))Ux=1,Fx=2-cx;else{Ux=3===bx?1:2,Fx=(1===bx?2:1)*(2-cx)}lx-=Ux*(xx+px),Ix-=Fx*(Zx+Px)}let vx=2,dx=2,Yx=2,qx=0,hx={num:1,den:1},nx=null,ox=null,Lx=null,Tx=null;const Cx=gx.pos;if(gx.readBits(1)){if(gx.readBits(1)){const xx=gx.readBits(8);if(255===xx)hx={num:gx.readBits(16),den:gx.readBits(16)};else{const px=Qp[xx];px&&(hx=px)}}gx.readBits(1)&&gx.skipBits(1);if(gx.readBits(1)){gx.skipBits(3),qx=gx.readBits(1);gx.readBits(1)&&(vx=gx.readBits(8),dx=gx.readBits(8),Yx=gx.readBits(8))}gx.readBits(1)&&(Ox(gx),Ox(gx));gx.readBits(1)&&(gx.skipBits(32),gx.skipBits(32),gx.skipBits(1));const xx=gx.readBits(1);xx&&Wp(gx);const px=gx.readBits(1);px&&Wp(gx),(xx||px)&&gx.skipBits(1),gx.skipBits(1),Lx=gx.pos,Tx=gx.readBits(1),Tx&&(gx.skipBits(1),Ox(gx),Ox(gx),Ox(gx),Ox(gx),nx=Ox(gx),ox=Ox(gx))}if(null===nx){Xx(null===ox);if(44!==Zx&&86!==Zx&&100!==Zx&&110!==Zx&&122!==Zx&&244!==Zx||!(16&Px)){const xx=sx+1,px=(2-cx)*(ax+1),gx=cg.find((xx=>xx.level>=Ux))??Wx(cg),Zx=Math.min(Math.floor(gx.maxDpbMbs/(xx*px)),16);nx=Zx,ox=Zx}else nx=0,ox=0}return Xx(null!==ox),{emulationUnpreventedBytes:px,profileIdc:Zx,constraintFlags:Px,levelIdc:Ux,frameMbsOnlyFlag:cx,chromaFormatIdc:bx,bitDepthLumaMinus8:Fx,bitDepthChromaMinus8:fx,codedWidth:wx,codedHeight:Nx,displayWidth:lx,displayHeight:Ix,pixelAspectRatio:hx,colourPrimaries:vx,matrixCoefficients:Yx,transferCharacteristics:dx,fullRangeFlag:qx,numReorderFrames:nx,maxDecFrameBuffering:ox,vuiParametersFlagBitOffset:Cx,bitstreamRestrictionFlagBitOffset:Lx,bitstreamRestrictionFlag:Tx}}catch(px){return op._error("Error parsing AVC SPS:",px),null}},Wp=xx=>{const px=Ox(xx);xx.skipBits(4),xx.skipBits(4);for(let gx=0;gx<=px;gx++)Ox(xx),Ox(xx),xx.skipBits(1);xx.skipBits(5),xx.skipBits(5),xx.skipBits(5),xx.skipBits(5)},tp=xx=>xx>>1&63,Op=xx=>{try{const px=[],gx=[],Zx=[],Px=[];for(const fx of ep(xx)){const Ux=xx.subarray(fx.offset,fx.offset+fx.length),bx=tp(Ux[0]);bx===Bp.VPS_NUT?px.push(Ux):bx===Bp.SPS_NUT?gx.push(Ux):bx===Bp.PPS_NUT?Zx.push(Ux):bx!==Bp.PREFIX_SEI_NUT&&bx!==Bp.SUFFIX_SEI_NUT||Px.push(Ux)}if(0===gx.length||0===Zx.length)return null;const Ux=(xx=>{try{const px=new Ip(yp(xx));px.skipBits(16),px.readBits(4);const gx=px.readBits(3),Zx=px.readBits(1),{general_profile_space:Px,general_tier_flag:Ux,general_profile_idc:bx,general_profile_compatibility_flags:Fx,general_constraint_indicator_flags:fx,general_level_idc:zx}=Vp(px,gx);Ox(px);const kx=Ox(px);let sx=0;3===kx&&(sx=px.readBits(1));const ax=Ox(px),wx=Ox(px);let Nx=ax,lx=wx;if(px.readBits(1)){const xx=Ox(px),gx=Ox(px),Zx=Ox(px),Px=Ox(px);let Ux=1,bx=1;const Fx=0===sx?kx:0;1===Fx?(Ux=2,bx=2):2===Fx&&(Ux=2,bx=1),Nx-=(xx+gx)*Ux,lx-=(Zx+Px)*bx}const Ix=Ox(px),cx=Ox(px);Ox(px);const vx=px.readBits(1);let dx=0;for(let xx=vx?0:gx;xx<=gx;xx++)Ox(px),dx=Ox(px),Ox(px);Ox(px),Ox(px),Ox(px),Ox(px),Ox(px),Ox(px),px.readBits(1)&&px.readBits(1)&&Mp(px),px.skipBits(1),px.skipBits(1),px.readBits(1)&&(px.skipBits(4),px.skipBits(4),Ox(px),Ox(px),px.skipBits(1));const Yx=Ox(px);if(Gp(px,Yx),px.readBits(1)){const xx=Ox(px);for(let gx=0;gx<xx;gx++)Ox(px),px.skipBits(1)}px.skipBits(1),px.skipBits(1);let qx=2,hx=2,nx=2,ox=0,Lx=0,Tx={num:1,den:1};if(px.readBits(1)){const xx=ip(px,gx);Tx=xx.pixelAspectRatio,qx=xx.colourPrimaries,hx=xx.transferCharacteristics,nx=xx.matrixCoefficients,ox=xx.fullRangeFlag,Lx=xx.minSpatialSegmentationIdc}return{displayWidth:Nx,displayHeight:lx,pixelAspectRatio:Tx,colourPrimaries:qx,transferCharacteristics:hx,matrixCoefficients:nx,fullRangeFlag:ox,maxDecFrameBuffering:dx+1,spsMaxSubLayersMinus1:gx,spsTemporalIdNestingFlag:Zx,generalProfileSpace:Px,generalTierFlag:Ux,generalProfileIdc:bx,generalProfileCompatibilityFlags:Fx,generalConstraintIndicatorFlags:fx,generalLevelIdc:zx,chromaFormatIdc:kx,bitDepthLumaMinus8:Ix,bitDepthChromaMinus8:cx,minSpatialSegmentationIdc:Lx}}catch(px){return op._error("Error parsing HEVC SPS:",px),null}})(gx[0]);if(!Ux)return null;let bx=0;if(Zx.length>0){const xx=Zx[0],px=new Ip(yp(xx));px.skipBits(16),Ox(px),Ox(px),px.skipBits(1),px.skipBits(1),px.skipBits(3),px.skipBits(1),px.skipBits(1),Ox(px),Ox(px),Vx(px),px.skipBits(1),px.skipBits(1),px.readBits(1)&&Ox(px),Vx(px),Vx(px),px.skipBits(1),px.skipBits(1),px.skipBits(1),px.skipBits(1);const gx=px.readBits(1),Px=px.readBits(1);bx=gx||Px?gx&&!Px?2:!gx&&Px?3:0:0}const Fx=[...px.length?[{arrayCompleteness:1,nalUnitType:Bp.VPS_NUT,nalUnits:px}]:[],...gx.length?[{arrayCompleteness:1,nalUnitType:Bp.SPS_NUT,nalUnits:gx}]:[],...Zx.length?[{arrayCompleteness:1,nalUnitType:Bp.PPS_NUT,nalUnits:Zx}]:[],...Px.length?[{arrayCompleteness:1,nalUnitType:tp(Px[0][0]),nalUnits:Px}]:[]];return{configurationVersion:1,generalProfileSpace:Ux.generalProfileSpace,generalTierFlag:Ux.generalTierFlag,generalProfileIdc:Ux.generalProfileIdc,generalProfileCompatibilityFlags:Ux.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:Ux.generalConstraintIndicatorFlags,generalLevelIdc:Ux.generalLevelIdc,minSpatialSegmentationIdc:Ux.minSpatialSegmentationIdc,parallelismType:bx,chromaFormatIdc:Ux.chromaFormatIdc,bitDepthLumaMinus8:Ux.bitDepthLumaMinus8,bitDepthChromaMinus8:Ux.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:Ux.spsMaxSubLayersMinus1+1,temporalIdNested:Ux.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:Fx}}catch(px){return op._error("Error building HEVC Decoder Configuration Record:",px),null}},Vp=(xx,px)=>{const gx=xx.readBits(2),Zx=xx.readBits(1),Px=xx.readBits(5);let Ux=0;for(let kx=0;kx<32;kx++)Ux=Ux<<1|xx.readBits(1);const bx=new Uint8Array(6);for(let kx=0;kx<6;kx++)bx[kx]=xx.readBits(8);const Fx=xx.readBits(8),fx=[],zx=[];for(let kx=0;kx<px;kx++)fx.push(xx.readBits(1)),zx.push(xx.readBits(1));if(px>0)for(let kx=px;kx<8;kx++)xx.skipBits(2);for(let kx=0;kx<px;kx++)fx[kx]&&xx.skipBits(88),zx[kx]&&xx.skipBits(8);return{general_profile_space:gx,general_tier_flag:Zx,general_profile_idc:Px,general_profile_compatibility_flags:Ux,general_constraint_indicator_flags:bx,general_level_idc:Fx}},Mp=xx=>{for(let px=0;px<4;px++)for(let gx=0;gx<(3===px?2:6);gx++){if(xx.readBits(1)){const gx=Math.min(64,1<<4+(px<<1));px>1&&Vx(xx);for(let px=0;px<gx;px++)Vx(xx)}else Ox(xx)}},Gp=(xx,px)=>{const gx=[];for(let Zx=0;Zx<px;Zx++)gx[Zx]=Sp(xx,Zx,px,gx)},Sp=(xx,px,gx,Zx)=>{let Px=0,Ux=0,bx=0;if(0!==px&&(Ux=xx.readBits(1)),Ux){if(px===gx){bx=px-(Ox(xx)+1)}else bx=px-1;xx.readBits(1),Ox(xx);const Ux=Zx[bx]??0;for(let px=0;px<=Ux;px++){xx.readBits(1)||xx.readBits(1)}Px=Zx[bx]}else{const px=Ox(xx),gx=Ox(xx);for(let Zx=0;Zx<px;Zx++)Ox(xx),xx.readBits(1);for(let Zx=0;Zx<gx;Zx++)Ox(xx),xx.readBits(1);Px=px+gx}return Px},ip=(xx,px)=>{let gx=2,Zx=2,Px=2,Ux=0,bx=0,Fx={num:1,den:1};if(xx.readBits(1)){const px=xx.readBits(8);if(255===px)Fx={num:xx.readBits(16),den:xx.readBits(16)};else{const xx=Qp[px];xx&&(Fx=xx)}}return xx.readBits(1)&&xx.readBits(1),xx.readBits(1)&&(xx.readBits(3),Ux=xx.readBits(1),xx.readBits(1)&&(gx=xx.readBits(8),Zx=xx.readBits(8),Px=xx.readBits(8))),xx.readBits(1)&&(Ox(xx),Ox(xx)),xx.readBits(1),xx.readBits(1),xx.readBits(1),xx.readBits(1)&&(Ox(xx),Ox(xx),Ox(xx),Ox(xx)),xx.readBits(1)&&(xx.readBits(32),xx.readBits(32),xx.readBits(1)&&Ox(xx),xx.readBits(1)&&rp(xx,!0,px)),xx.readBits(1)&&(xx.readBits(1),xx.readBits(1),xx.readBits(1),bx=Ox(xx),Ox(xx),Ox(xx),Ox(xx),Ox(xx)),{pixelAspectRatio:Fx,colourPrimaries:gx,transferCharacteristics:Zx,matrixCoefficients:Px,fullRangeFlag:Ux,minSpatialSegmentationIdc:bx}},rp=(xx,px,gx)=>{let Zx=!1,Px=!1,Ux=!1;px&&(Zx=1===xx.readBits(1),Px=1===xx.readBits(1),(Zx||Px)&&(Ux=1===xx.readBits(1),Ux&&(xx.readBits(8),xx.readBits(5),xx.readBits(1),xx.readBits(5)),xx.readBits(4),xx.readBits(4),Ux&&xx.readBits(4),xx.readBits(5),xx.readBits(5),xx.readBits(5)));for(let bx=0;bx<=gx;bx++){let px=!0;1===xx.readBits(1)||(px=1===xx.readBits(1));let gx=!1;px?Ox(xx):gx=1===xx.readBits(1);let bx=1;if(!gx){bx=Ox(xx)+1}Zx&&mp(xx,bx,Ux),Px&&mp(xx,bx,Ux)}},mp=(xx,px,gx)=>{for(let Zx=0;Zx<px;Zx++)Ox(xx),Ox(xx),gx&&(Ox(xx),Ox(xx)),xx.readBits(1)};var Ep;!function(xx){xx[xx.audAllowed=0]="audAllowed",xx[xx.beforeFirstVcl=1]="beforeFirstVcl",xx[xx.afterFirstVcl=2]="afterFirstVcl",xx[xx.eoBitstreamAllowed=3]="eoBitstreamAllowed",xx[xx.noMoreDataAllowed=4]="noMoreDataAllowed"}(Ep||(Ep={}));const jp=xx=>{const px=Gx(xx),gx=px.getUint8(9),Zx=px.getUint16(10,!0),Px=px.getUint32(12,!0),Ux=px.getInt16(16,!0),bx=px.getUint8(18);let Fx=null;return bx&&(Fx=xx.subarray(19,21+gx)),{outputChannelCount:gx,preSkip:Zx,inputSampleRate:Px,outputGain:Ux,channelMappingFamily:bx,channelMappingTable:Fx}};var Rp;!function(xx){xx[xx.STREAMINFO=0]="STREAMINFO",xx[xx.VORBIS_COMMENT=4]="VORBIS_COMMENT",xx[xx.PICTURE=6]="PICTURE"}(Rp||(Rp={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const Ap=[1,2,3,6],xg=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],pg=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],gg=[16,16,20,20,0,24,24,0],Zg=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Pg=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],Ug=[32e3,44100,48e3,0],bg=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Fg=[512,1024,2048,4096],fg=xx=>{const px=zg(xx),gx=Gx(xx);let Zx=px?4*Math.ceil(px.frameSize/4):0,Px=null;for(;Zx+4<=xx.length&&1683496997===gx.getUint32(Zx);){const px=kg(xx.subarray(Zx));if(!px)break;Px??=px,Zx+=px.frameSize}if(px)return{frameSize:Px?Zx:px.frameSize,sampleRate:px.sampleRate,numberOfChannels:px.numberOfChannels,sampleCount:px.sampleCount,channelLayout:px.channelLayout,pcmResolution:px.pcmResolution,bitRate:px.bitRate,core:px,hasExtensions:null!==Px};if(!Px?.asset)return null;const{asset:Ux}=Px;return{frameSize:Zx,sampleRate:Ux.sampleRate,numberOfChannels:Ux.numberOfChannels,sampleCount:Ux.sampleCount,channelLayout:Ux.channelLayout,pcmResolution:Ux.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},zg=xx=>{if(xx.length<18)return null;if(127!==xx[0]||254!==xx[1]||128!==xx[2]||1!==xx[3])return null;const px=new Ip(xx);if(px.skipBits(32),px.skipBits(1),31!==px.readBits(5))return null;const gx=px.readBits(1),Zx=px.readBits(7)+1;if(Zx%8!==0)return null;const Px=px.readBits(14)+1;if(Px<96)return null;const Ux=px.readBits(6);if(Ux>=Zg.length)return null;const bx=xg[px.readBits(4)];if(0===bx)return null;const Fx=pg[px.readBits(5)];if(0!==px.readBits(1))return null;px.skipBits(4),px.skipBits(5);const fx=px.readBits(2);if(3===fx)return null;px.skipBits(1),gx&&px.skipBits(16),px.skipBits(7);const zx=gg[px.readBits(3)];if(0===zx)return null;const kx=0!==fx;return{frameSize:Px,sampleRate:bx,numberOfChannels:Zg[Ux]+(kx?1:0),sampleCount:32*Zx,channelLayout:Pg[Ux]|(kx?8:0),amode:Ux,lfePresent:kx,bitRate:Fx,pcmResolution:zx}},kg=xx=>{if(xx.length<10)return null;if(100!==xx[0]||88!==xx[1]||32!==xx[2]||37!==xx[3])return null;const px=new Ip(xx);px.skipBits(32),px.skipBits(8);const gx=px.readBits(2),Zx=px.readBits(1),Px=8+4*Zx,Ux=16+4*Zx;px.skipBits(Px);const bx=px.readBits(Ux)+1,Fx={frameSize:bx,asset:null};if(!px.readBits(1))return Fx;const fx=Ug[px.readBits(2)],zx=512*(px.readBits(3)+1);px.readBits(1)&&px.skipBits(36);const kx=px.readBits(3)+1,sx=px.readBits(3)+1,ax=[];for(let cx=0;cx<kx;cx++)ax.push(px.readBits(gx+1));for(const cx of ax)px.skipBits(8*Zp(cx));if(px.readBits(1)){px.skipBits(2);const xx=px.readBits(2)+1<<2,gx=px.readBits(2)+1;px.skipBits(gx*xx)}for(let cx=0;cx<sx;cx++)px.skipBits(Ux);px.skipBits(9),px.skipBits(3),px.readBits(1)&&px.skipBits(4),px.readBits(1)&&px.skipBits(24),px.readBits(1)&&px.skipBits(8*(px.readBits(10)+1));const wx=px.readBits(5)+1,Nx=bg[px.readBits(4)],lx=px.readBits(8)+1;let Ix=0;if(px.readBits(1)&&(lx>2&&px.skipBits(1),lx>6&&px.skipBits(1),px.readBits(1))){const xx=px.readBits(2)+1<<2;Ix=px.readBits(xx)}return 0===fx||px.getBitsLeft()<0?Fx:{frameSize:bx,asset:{sampleRate:Nx,numberOfChannels:lx,sampleCount:Math.round(zx*Nx/fx),channelLayout:Ix,pcmResolution:wx}}},sg=xx=>{const px=new Uint8Array(20),gx=Gx(px);gx.setUint32(0,xx.sampleRate),gx.setUint32(4,xx.bitRate),gx.setUint32(8,xx.bitRate),px[12]=xx.pcmResolution;const Zx=xx.core&&!xx.hasExtensions?1:0,Px=new Ip(px);return Px.seekToByte(13),Px.writeBits(2,Math.max(Fg.indexOf(xx.sampleCount),0)),Px.writeBits(5,Zx),Px.writeBits(1,xx.core?.lfePresent?1:0),Px.writeBits(6,xx.core?.amode??0),Px.writeBits(14,xx.core?xx.core.frameSize-1:0),Px.writeBits(1,0),Px.writeBits(3,0),Px.writeBits(16,xx.channelLayout),Px.writeBits(1,0),Px.writeBits(1,0),Px.writeBits(1,0),Px.writeBits(5,0),px},ag=["avc","hevc","vp9","av1","vp8","prores"],wg=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],Ng=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],lg=[...Ng,...wg],Ig=["webvtt"],cg=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],vg=["ap4x","ap4h","apch","apcn","apcs","apco"],dg=["dtsc","dtsh","dtsl","dtse"],Yg=xx=>{const px=xx.split("."),gx=Number(px[1]),Zx=px[2],Px=(gx<<5)+Number(Zx.slice(0,-1)),Ux="H"===Zx.slice(-1)?1:0,bx=Number(px[3]);return[129,Px,(Ux<<7)+((8===bx?0:1)<<6)+((12===bx?1:0)<<5)+((px[4]?Number(px[4]):0)<<4)+((px[5]?Number(px[5][0]):1)<<3)+((px[5]?Number(px[5][1]):1)<<2)+(px[5]?Number(px[5][2]):0),0]},qg=/^pcm-([usf])(\\d+)(be)?$/,hg=xx=>{if(Xx(wg.includes(xx)),"ulaw"===xx)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===xx)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const px=qg.exec(xx);let gx;Xx(px),gx="u"===px[1]?"unsigned":"s"===px[1]?"signed":"float";return{dataType:gx,sampleSize:Number(px[2])/8,littleEndian:"be"!==px[3],silentValue:"pcm-u8"===xx?128:0}},ng=xx=>xx.startsWith("avc1")||xx.startsWith("avc3")?"avc":xx.startsWith("hev1")||xx.startsWith("hvc1")?"hevc":"vp8"===xx?"vp8":xx.startsWith("vp09")?"vp9":xx.startsWith("av01")?"av1":vg.includes(xx)?"prores":"mp3"===xx||"mp4a.69"===xx||"mp4a.6B"===xx||"mp4a.6b"===xx||"mp4a.40.34"===xx?"mp3":xx.startsWith("mp4a.40.")||"mp4a.67"===xx?"aac":"opus"===xx||"Opus"===xx?"opus":"vorbis"===xx?"vorbis":"flac"===xx?"flac":"ac-3"===xx||"ac3"===xx?"ac3":"ec-3"===xx||"eac3"===xx?"eac3":dg.includes(xx)?"dts":"ulaw"===xx?"ulaw":"alaw"===xx?"alaw":qg.test(xx)?xx:"webvtt"===xx?"webvtt":null,og=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...vg],Lg=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,Tg=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,Cg=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,Hg=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,Bg=(xx,px)=>{if(!xx)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof xx)throw new TypeError("Video chunk metadata must be an object.");if(!xx.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof xx.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof xx.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!og.some((px=>xx.decoderConfig.codec.startsWith(px))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(xx.decoderConfig.codedWidth)||xx.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(xx.decoderConfig.codedHeight)||xx.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==xx.decoderConfig.displayAspectWidth&&(!Number.isInteger(xx.decoderConfig.displayAspectWidth)||xx.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==xx.decoderConfig.displayAspectHeight&&(!Number.isInteger(xx.decoderConfig.displayAspectHeight)||xx.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==xx.decoderConfig.displayAspectWidth!==(void 0!==xx.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==xx.decoderConfig.description&&!jx(xx.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==xx.decoderConfig.colorSpace){const{colorSpace:px}=xx.decoderConfig;if("object"!==typeof px)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const gx=Object.keys(ix);if(null!=px.primaries&&!gx.includes(px.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${gx.join(", ")}.`);const Zx=Object.keys(rx);if(null!=px.transfer&&!Zx.includes(px.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Zx.join(", ")}.`);const Px=Object.keys(mx);if(null!=px.matrix&&!Px.includes(px.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Px.join(", ")}.`);if(null!=px.fullRange&&"boolean"!==typeof px.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(xx.decoderConfig.codec.startsWith("avc1")||xx.decoderConfig.codec.startsWith("avc3")){if(!Lg.test(xx.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(xx.decoderConfig.codec.startsWith("hev1")||xx.decoderConfig.codec.startsWith("hvc1")){if(!Tg.test(xx.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(xx.decoderConfig.codec.startsWith("vp8")){if("vp8"!==xx.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(xx.decoderConfig.codec.startsWith("vp09")){if(!Cg.test(xx.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(xx.decoderConfig.codec.startsWith("av01")){if(!Hg.test(xx.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(vg.some((px=>xx.decoderConfig.codec.startsWith(px)))&&!vg.some((px=>xx.decoderConfig.codec===px)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${vg.join(", ")}.`);if(null!==px&&ng(xx.decoderConfig.codec)!==px)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${xx.decoderConfig.codec}\' does not fit to the track codec \'${px}\'.`)},eg=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],Xg=(xx,px)=>{if(!xx)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof xx)throw new TypeError("Audio chunk metadata must be an object.");if(!xx.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof xx.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof xx.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!eg.some((px=>xx.decoderConfig.codec.startsWith(px))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(xx.decoderConfig.sampleRate)||xx.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(xx.decoderConfig.numberOfChannels)||xx.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==xx.decoderConfig.description&&!jx(xx.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(xx.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==xx.decoderConfig.codec&&"mp4a.6B"!==xx.decoderConfig.codec&&"mp4a.6b"!==xx.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(xx.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(xx.decoderConfig.codec.startsWith("mp3")||xx.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==xx.decoderConfig.codec&&"mp4a.69"!==xx.decoderConfig.codec&&"mp4a.6B"!==xx.decoderConfig.codec&&"mp4a.6b"!==xx.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(xx.decoderConfig.codec.startsWith("opus")){if("opus"!==xx.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(xx.decoderConfig.description&&xx.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(xx.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==xx.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!xx.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(xx.decoderConfig.codec.startsWith("flac")){if("flac"!==xx.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const px=42;if(!xx.decoderConfig.description||xx.decoderConfig.description.byteLength<px)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(xx.decoderConfig.codec.startsWith("ac-3")||xx.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==xx.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(xx.decoderConfig.codec.startsWith("ec-3")||xx.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==xx.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(xx.decoderConfig.codec.startsWith("dts")){if(!dg.includes(xx.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${dg.join(", ")}.`)}else if((xx.decoderConfig.codec.startsWith("pcm")||xx.decoderConfig.codec.startsWith("ulaw")||xx.decoderConfig.codec.startsWith("alaw"))&&!wg.includes(xx.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${wg.join(", ")}).`);if(null!==px&&ng(xx.decoderConfig.codec)!==px)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${xx.decoderConfig.codec}\' does not fit to the track codec \'${px}\'.`)},yg=xx=>{if(!xx)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof xx)throw new TypeError("Subtitle metadata must be an object.");if(!xx.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof xx.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof xx.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var Dg;!function(xx){xx[xx.FrameCount=1]="FrameCount",xx[xx.FileSize=2]="FileSize",xx[xx.Toc=4]="Toc"}(Dg||(Dg={}));class Jg{constructor(xx,px,gx,Zx,Px){this.bytes=xx,this.view=px,this.offset=gx,this.start=Zx,this.end=Px,this.bufferPos=Zx-gx}static tempFromBytes(xx){return new Jg(xx,Gx(xx),0,0,xx.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(xx){this.bufferPos=xx-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(xx){this.bufferPos+=xx}slice(xx){let px=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-xx;if(xx<this.start||xx+px>this.end)throw new RangeError("Slicing outside of original slice.");return new Jg(this.bytes,this.view,this.offset,xx,xx+px)}}const Qg=(xx,px)=>{if(xx.filePos<xx.start||xx.filePos+px>xx.end)throw new RangeError(`Tried reading [${xx.filePos}, ${xx.filePos+px}), but slice is [${xx.start}, ${xx.end}). This is likely an internal error, please report it alongside the file that caused it.`)},Kg=(xx,px)=>{Qg(xx,px);const gx=xx.bytes.subarray(xx.bufferPos,xx.bufferPos+px);return xx.bufferPos+=px,gx};var Wg,tg;!function(xx){xx[xx.Unsynchronisation=128]="Unsynchronisation",xx[xx.ExtendedHeader=64]="ExtendedHeader",xx[xx.ExperimentalIndicator=32]="ExperimentalIndicator",xx[xx.Footer=16]="Footer"}(Wg||(Wg={})),function(xx){xx[xx.ISO_8859_1=0]="ISO_8859_1",xx[xx.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",xx[xx.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",xx[xx.UTF_8=3]="UTF_8"}(tg||(tg={}));class Og{constructor(xx){this.mutex=new Rx,this.trackTimestampInfo=new WeakMap,this.output=xx}onTrackClose(xx){}validateTimestamp(xx,px,gx){let Zx=this.trackTimestampInfo.get(xx);if(Zx){if(gx&&(Zx.maxTimestampBeforeLastKeyPacket=Zx.maxTimestamp),null!==Zx.maxTimestampBeforeLastKeyPacket&&px<Zx.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${px}s, but largest timestamp is ${Zx.maxTimestampBeforeLastKeyPacket}s.`);Zx.maxTimestamp=Math.max(Zx.maxTimestamp,px)}else{if(!gx)throw new Error("First packet must be a key packet.");Zx={maxTimestamp:px,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(xx,Zx)}}}const Vg=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const Mg=xx=>{const px=Math.floor(xx/36e5),gx=Math.floor(xx%36e5/6e4),Zx=Math.floor(xx%6e4/1e3),Px=xx%1e3;return px.toString().padStart(2,"0")+":"+gx.toString().padStart(2,"0")+":"+Zx.toString().padStart(2,"0")+"."+Px.toString().padStart(3,"0")};class Gg{constructor(xx){this.writer=xx,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(xx){this.helperView.setUint32(0,xx,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(xx){this.helperView.setUint32(0,Math.floor(xx/2**32),!1),this.helperView.setUint32(4,xx,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(xx){for(let px=0;px<xx.length;px++)this.helperView.setUint8(px%8,xx.charCodeAt(px)),px%8===7&&this.writer.write(this.helper);xx.length%8!==0&&this.writer.write(this.helper.subarray(0,xx.length%8))}writeBox(xx){if(this.offsets.set(xx,this.writer.getPos()),xx.contents&&!xx.children)this.writeBoxHeader(xx,xx.size??xx.contents.byteLength+8),this.writer.write(xx.contents);else{const px=this.writer.getPos();if(this.writeBoxHeader(xx,0),xx.contents&&this.writer.write(xx.contents),xx.children)for(const Px of xx.children)Px&&this.writeBox(Px);const gx=this.writer.getPos(),Zx=xx.size??gx-px;this.writer.seek(px),this.writeBoxHeader(xx,Zx),this.writer.seek(gx)}}writeBoxHeader(xx,px){this.writeU32(xx.largeSize?1:px),this.writeAscii(xx.type),xx.largeSize&&this.writeU64(px)}measureBoxHeader(xx){return 8+(xx.largeSize?8:0)}patchBox(xx){const px=this.offsets.get(xx);Xx(void 0!==px);const gx=this.writer.getPos();this.writer.seek(px),this.writeBox(xx),this.writer.seek(gx)}measureBox(xx){if(xx.contents&&!xx.children){return this.measureBoxHeader(xx)+xx.contents.byteLength}{let px=this.measureBoxHeader(xx);if(xx.contents&&(px+=xx.contents.byteLength),xx.children)for(const gx of xx.children)gx&&(px+=this.measureBox(gx));return px}}}const Sg=new Uint8Array(8),ug=new DataView(Sg.buffer),ig=xx=>[(xx%256+256)%256],rg=xx=>(ug.setUint16(0,xx,!1),[Sg[0],Sg[1]]),mg=xx=>(ug.setInt16(0,xx,!1),[Sg[0],Sg[1]]),Eg=xx=>(ug.setUint32(0,xx,!1),[Sg[1],Sg[2],Sg[3]]),jg=xx=>(ug.setUint32(0,xx,!1),[Sg[0],Sg[1],Sg[2],Sg[3]]),Rg=xx=>(ug.setInt32(0,xx,!1),[Sg[0],Sg[1],Sg[2],Sg[3]]),Ag=xx=>(ug.setUint32(0,Math.floor(xx/2**32),!1),ug.setUint32(4,xx,!1),[Sg[0],Sg[1],Sg[2],Sg[3],Sg[4],Sg[5],Sg[6],Sg[7]]),xZ=xx=>(ug.setInt32(0,Math.floor(xx/2**32),!1),ug.setUint32(4,xx,!1),[Sg[0],Sg[1],Sg[2],Sg[3],Sg[4],Sg[5],Sg[6],Sg[7]]),pZ=xx=>(ug.setInt16(0,256*xx,!1),[Sg[0],Sg[1]]),gZ=xx=>(ug.setInt32(0,65536*xx,!1),[Sg[0],Sg[1],Sg[2],Sg[3]]),ZZ=xx=>(ug.setInt32(0,2**30*xx,!1),[Sg[0],Sg[1],Sg[2],Sg[3]]),PZ=(xx,px)=>{const gx=[];let Zx=xx;do{let xx=127&Zx;Zx>>=7,gx.length>0&&(xx|=128),gx.push(xx),void 0!==px&&px--}while(Zx>0||px);return gx.reverse()},UZ=function(xx){let px=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const gx=Array(xx.length).fill(null).map(((px,gx)=>xx.charCodeAt(gx)));return px&&gx.push(0),gx},bZ=xx=>[gZ(xx[0]),gZ(xx[1]),ZZ(xx[2]),gZ(xx[3]),gZ(xx[4]),ZZ(xx[5]),gZ(xx[6]),gZ(xx[7]),ZZ(xx[8])],FZ=(xx,px,gx)=>({type:xx,contents:px&&new Uint8Array(px.flat(10)),children:gx}),fZ=(xx,px,gx,Zx,Px)=>FZ(xx,[ig(px),Eg(gx),Zx??[]],Px),zZ=()=>FZ("styp",[UZ("iso5"),jg(0),UZ("iso5"),UZ("iso6"),UZ("mp41"),UZ("cmfc"),UZ("dash")]),kZ=(xx,px)=>{const gx=Math.max(0,xx.minWrittenTimestamp);let Zx=Math.max(0,xx.maxWrittenEndTimestamp-gx);return Number.isFinite(Zx)||(Zx=0),fZ("sidx",1,0,[jg(1),jg(OP),Ag(MP(gx,OP)),Ag(0),rg(0),rg(1),jg(2147483647&px),jg(MP(Zx,OP)),jg(0)])},sZ=xx=>({type:"mdat",largeSize:xx}),aZ=xx=>FZ("moov",void 0,[wZ(xx.creationTime,xx.trackDatas),...xx.trackDatas.map((px=>NZ(px,xx.creationTime))),xx.isFragmented?pP(xx.trackDatas):null,lP(xx)]),wZ=(xx,px)=>{const gx=Math.max(0,...px.map((xx=>Math.max(0,MP(GP(xx),OP)+MP(xx.startTimestampOffset??0,OP))))),Zx=Math.max(0,...px.map((xx=>xx.track.id)))+1,Px=!tx(xx)||!tx(gx),Ux=Px?Ag:jg;return fZ("mvhd",+Px,0,[Ux(xx),Ux(xx),jg(OP),Ux(gx),gZ(1),pZ(1),Array(10).fill(0),bZ(Dx),Array(24).fill(0),jg(Zx)])},NZ=(xx,px)=>{const gx=VP(xx),Zx=null!==xx.startTimestampOffset&&0!==xx.startTimestampOffset;return FZ("trak",void 0,[lZ(xx,px),Zx?IZ(xx):null,cZ(xx,px),void 0!==gx.name?FZ("udta",void 0,[FZ("name",[...ux.encode(gx.name)])]):null])},lZ=(xx,px)=>{const gx=Math.max(0,MP(GP(xx),OP)+MP(xx.startTimestampOffset??0,OP)),Zx=!tx(px)||!tx(gx),Px=Zx?Ag:jg;let Ux;if("video"===xx.type&&xx.track.metadata.transformationMatrix)Ux=xx.track.metadata.transformationMatrix;else if("video"===xx.type){const{rotation:px,flip:gx}=xx.track.metadata;Ux=((xx,px,gx)=>{const[Zx,Px,,Ux,bx]=xx,Fx=Math.abs(Zx)*px+Math.abs(Ux)*gx,fx=Math.abs(Px)*px+Math.abs(bx)*gx;return Kx(Kx(Qx(-px/2,-gx/2),xx),Qx(Fx/2,fx/2))})(Kx(Jx(px??0),[gx?-1:1,0,0,0,1,0,0,0,1]),xx.info.width,xx.info.height)}else Ux=Dx;let bx=2;!1!==xx.track.metadata.disposition?.default&&(bx|=1);const Fx="video"===xx.type?0:"audio"===xx.type?1:"subtitle"===xx.type?2:xp(xx);return fZ("tkhd",+Zx,bx,[Px(px),Px(px),jg(xx.track.id),jg(0),Px(gx),Array(8).fill(0),rg(0),rg(Fx),pZ("audio"===xx.type?1:0),rg(0),bZ(Ux),gZ("video"===xx.type?xx.info.width:0),gZ("video"===xx.type?xx.info.height:0)])},IZ=xx=>{const px=xx.startTimestampOffset;if(Xx(null!==px),px>0){const gx=MP(px,OP),Zx=MP(GP(xx),OP),Px=!tx(gx)||!tx(Zx),Ux=Px?Ag:jg,bx=Px?xZ:Rg;return FZ("edts",void 0,[fZ("elst",Px?1:0,0,[jg(2),Ux(gx),bx(-1),gZ(1),Ux(Zx),bx(0),gZ(1)])])}{const Zx=MP(-px,xx.timescale),Px=Math.max(0,MP(GP(xx),OP)+MP(px,OP)),Ux=!((gx=Zx)>=-(2**31)&&gx<2**31)||!tx(Px),bx=Ux?Ag:jg,Fx=Ux?xZ:Rg;return FZ("edts",void 0,[fZ("elst",Ux?1:0,0,[jg(1),bx(Px),Fx(Zx),gZ(1)])])}var gx},cZ=(xx,px)=>FZ("mdia",void 0,[vZ(xx,px),qZ(!0,dZ[xx.type],YZ[xx.type]),hZ(xx)]),vZ=(xx,px)=>{const gx=MP(GP(xx),xx.timescale),Zx=!tx(px)||!tx(gx),Px=Zx?Ag:jg;return fZ("mdhd",+Zx,0,[Px(px),Px(px),jg(xx.timescale),Px(gx),rg(BP(xx.track.metadata.languageCode??gp)),rg(0)])},dZ={video:"vide",audio:"soun",subtitle:"text"},YZ={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},qZ=function(xx,px,gx){let Zx=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return fZ("hdlr",0,0,[xx?UZ("mhlr"):jg(0),UZ(px),UZ(Zx),jg(0),jg(0),UZ(gx,!0)])},hZ=xx=>FZ("minf",void 0,[nZ[xx.type](),oZ(),CZ(xx)]),nZ={video:()=>fZ("vmhd",0,1,[rg(0),rg(0),rg(0),rg(0)]),audio:()=>fZ("smhd",0,0,[rg(0),rg(0)]),subtitle:()=>fZ("nmhd",0,0)},oZ=()=>FZ("dinf",void 0,[LZ()]),LZ=()=>fZ("dref",0,0,[jg(1)],[TZ()]),TZ=()=>fZ("url ",0,1),CZ=xx=>{const px=xx.compositionTimeOffsetTable.length>1||xx.compositionTimeOffsetTable.some((xx=>0!==xx.sampleCompositionTimeOffset));return FZ("stbl",void 0,[HZ(xx),rZ(xx),px?AZ(xx):null,px?xP(xx):null,EZ(xx),jZ(xx),RZ(xx),mZ(xx)])},HZ=xx=>{let px;if("video"===xx.type)px=BZ(nP(xx.track.source._codec,xx.info.decoderConfig.codec),xx);else if("audio"===xx.type){const gx=LP(xx.track.source._codec,xx.info.decoderConfig.codec,xx.muxer.isQuickTime);Xx(gx),px=JZ(gx,xx)}else"subtitle"===xx.type&&(px=iZ(CP[xx.track.source._codec],xx));return Xx(px),fZ("stsd",0,0,[jg(1)],[px])},BZ=(xx,px)=>FZ(xx,[Array(6).fill(0),rg(1),rg(0),rg(0),Array(12).fill(0),rg(px.info.width),rg(px.info.height),jg(4718592),jg(4718592),jg(0),rg(1),ig(18),UZ(Cp),Array(13).fill(0),rg(px.info.hasAlphaChannel?32:24),mg(65535)],[oP[px.track.source._codec]?.(px)??null,XZ(px),Ex(px.info.decoderConfig.colorSpace)?null:yZ(px),eZ(px)]),eZ=xx=>0===xx.avgBitrate&&0===xx.maxBitrate?null:FZ("btrt",[jg(0),jg(xx.maxBitrate),jg(xx.avgBitrate)]),XZ=xx=>xx.info.pixelAspectRatio.num===xx.info.pixelAspectRatio.den?null:FZ("pasp",[jg(xx.info.pixelAspectRatio.num),jg(xx.info.pixelAspectRatio.den)]),yZ=xx=>{const px=xx.info.decoderConfig.colorSpace;return FZ("colr",[UZ(xx.muxer.isQuickTime?"nclc":"nclx"),rg(null!=px?.primaries?ix[px.primaries]:2),rg(null!=px?.transfer?rx[px.transfer]:2),rg(null!=px?.matrix?mx[px.matrix]:2),xx.muxer.isQuickTime?[]:ig((px?.fullRange?1:0)<<7)])},DZ=xx=>{if(!xx.info.decoderConfig)return null;const px=xx.info.decoderConfig,gx=px.codec.split("."),Zx=Number(gx[1]),Px=Number(gx[2]),Ux=(Number(gx[3])<<4)+((gx[4]?Number(gx[4]):1)<<1)+(gx[8]?Number(gx[8]):Number(px.colorSpace?.fullRange??0)),bx=gx[5]?Number(gx[5]):px.colorSpace?.primaries?ix[px.colorSpace.primaries]:1,Fx=gx[6]?Number(gx[6]):px.colorSpace?.transfer?rx[px.colorSpace.transfer]:1,fx=gx[7]?Number(gx[7]):px.colorSpace?.matrix?mx[px.colorSpace.matrix]:1;return fZ("vpcC",1,0,[ig(Zx),ig(Px),ig(Ux),ig(bx),ig(Fx),ig(fx),rg(0)])},JZ=(xx,px)=>{let gx,Zx=0,Px=16;const Ux=wg.includes(px.track.source._codec);if(Ux){const xx=px.track.source._codec,{sampleSize:gx}=hg(xx);Px=8*gx,Px>16&&(Zx=1)}if(px.muxer.isQuickTime&&(Zx=1),0===Zx)gx=[Array(6).fill(0),rg(1),rg(Zx),rg(0),jg(0),rg(px.info.numberOfChannels),rg(Px),rg(0),rg(0),rg(px.info.sampleRate<65536?px.info.sampleRate:0),rg(0)];else{const xx=Ux?0:-2;gx=[Array(6).fill(0),rg(1),rg(Zx),rg(0),jg(0),rg(px.info.numberOfChannels),rg(Math.min(Px,16)),mg(xx),rg(0),rg(px.info.sampleRate<65536?px.info.sampleRate:0),rg(0),Ux?[jg(1),jg(Px/8),jg(px.info.numberOfChannels*Px/8)]:[jg(0),jg(0),jg(0)],jg(2)]}return FZ(xx,gx,[TP(px.track.source._codec,px.muxer.isQuickTime)?.(px)??null,eZ(px)])},QZ=xx=>{let px;switch(xx.track.source._codec){case"aac":px=64;break;case"mp3":px=107;break;case"vorbis":px=221;break;default:throw new Error(`Unhandled audio codec: ${xx.track.source._codec}`)}let gx=[...ig(px),...ig(21),...Eg(0),...jg(xx.maxBitrate),...jg(xx.avgBitrate)];if(xx.info.decoderConfig.description){const px=Mx(xx.info.decoderConfig.description);gx=[...gx,...ig(5),...PZ(px.byteLength),...px]}return gx=[...rg(1),...ig(0),...ig(4),...PZ(gx.length),...gx,...ig(6),...ig(1),...ig(2)],gx=[...ig(3),...PZ(gx.length),...gx],fZ("esds",0,0,gx)},KZ=xx=>FZ("wave",void 0,[WZ(xx),tZ(xx),FZ("\\0\\0\\0\\0")]),WZ=xx=>FZ("frma",[UZ(LP(xx.track.source._codec,xx.info.decoderConfig.codec,xx.muxer.isQuickTime))]),tZ=xx=>{const{littleEndian:px}=hg(xx.track.source._codec);return FZ("enda",[rg(+px)])},OZ=xx=>{let px=xx.info.numberOfChannels,gx=3840,Zx=xx.info.sampleRate,Px=0,Ux=0,bx=new Uint8Array(0);const Fx=xx.info.decoderConfig?.description;if(Fx){Xx(Fx.byteLength>=18);const xx=Mx(Fx),fx=jp(xx);px=fx.outputChannelCount,gx=fx.preSkip,Zx=fx.inputSampleRate,Px=fx.outputGain,Ux=fx.channelMappingFamily,fx.channelMappingTable&&(bx=fx.channelMappingTable)}return FZ("dOps",[ig(0),ig(px),rg(gx),jg(Zx),mg(Px),ig(Ux),...bx])},VZ=xx=>{const px=xx.info.decoderConfig?.description;Xx(px);const gx=Mx(px);return fZ("dfLa",0,0,[...gx.subarray(4)])},MZ=xx=>{const{littleEndian:px,sampleSize:gx}=hg(xx.track.source._codec);return fZ("pcmC",0,0,[ig(+px),ig(8*gx)])},GZ=xx=>{Xx(xx.info.primingPacket);const px=(xx=>{if(xx.length<7)return null;if(11!==xx[0]||119!==xx[1])return null;const px=new Ip(xx);px.skipBits(16),px.skipBits(16);const gx=px.readBits(2);if(3===gx)return null;const Zx=px.readBits(6),Px=px.readBits(5);if(Px>8)return null;const Ux=px.readBits(3),bx=px.readBits(3);return 0!==(1&bx)&&1!==bx&&px.skipBits(2),0!==(4&bx)&&px.skipBits(2),2===bx&&px.skipBits(2),{fscod:gx,bsid:Px,bsmod:Ux,acmod:bx,lfeon:px.readBits(1),bitRateCode:Math.floor(Zx/2)}})(xx.info.primingPacket.data);if(!px)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const gx=new Uint8Array(3),Zx=new Ip(gx);return Zx.writeBits(2,px.fscod),Zx.writeBits(5,px.bsid),Zx.writeBits(3,px.bsmod),Zx.writeBits(3,px.acmod),Zx.writeBits(1,px.lfeon),Zx.writeBits(5,px.bitRateCode),Zx.writeBits(5,0),FZ("dac3",[...gx])},SZ=xx=>{Xx(xx.info.primingPacket);const px=(xx=>{if(xx.length<6)return null;if(11!==xx[0]||119!==xx[1])return null;const px=new Ip(xx);px.skipBits(16);const gx=px.readBits(2);if(px.skipBits(3),0!==gx&&2!==gx)return null;const Zx=px.readBits(11),Px=px.readBits(2);let Ux,bx=0;3===Px?(bx=px.readBits(2),Ux=3):Ux=px.readBits(2);const Fx=px.readBits(3),fx=px.readBits(1),zx=px.readBits(5);if(zx<11||zx>16)return null;const kx=Ap[Ux];let sx;return sx=Px<3?Lp[Px]/1e3:Tp[bx]/1e3,{dataRate:Math.round((Zx+1)*sx/(16*kx)),substreams:[{fscod:Px,fscod2:bx,bsid:zx,bsmod:0,acmod:Fx,lfeon:fx,numDepSub:0,chanLoc:0}]}})(xx.info.primingPacket.data);if(!px)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let gx=16;for(const bx of px.substreams)gx+=23,bx.numDepSub>0?gx+=9:gx+=1;const Zx=Math.ceil(gx/8),Px=new Uint8Array(Zx),Ux=new Ip(Px);Ux.writeBits(13,px.dataRate),Ux.writeBits(3,px.substreams.length-1);for(const bx of px.substreams)Ux.writeBits(2,bx.fscod),Ux.writeBits(5,bx.bsid),Ux.writeBits(1,0),Ux.writeBits(1,0),Ux.writeBits(3,bx.bsmod),Ux.writeBits(3,bx.acmod),Ux.writeBits(1,bx.lfeon),Ux.writeBits(3,0),Ux.writeBits(4,bx.numDepSub),bx.numDepSub>0?Ux.writeBits(9,bx.chanLoc):Ux.writeBits(1,0);return FZ("dec3",[...Px])},uZ=xx=>{Xx(xx.info.primingPacket);const px=fg(xx.info.primingPacket.data);if(!px)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return FZ("ddts",[...sg(px)])},iZ=(xx,px)=>FZ(xx,[Array(6).fill(0),rg(1)],[HP[px.track.source._codec](px),eZ(px)]),rZ=xx=>fZ("stts",0,0,[jg(xx.timeToSampleTable.length),xx.timeToSampleTable.map((xx=>[jg(xx.sampleCount),jg(xx.sampleDelta)]))]),mZ=xx=>{if(xx.samples.every((xx=>"key"===xx.type)))return null;const px=[...xx.samples.entries()].filter((xx=>{let[,px]=xx;return"key"===px.type}));return fZ("stss",0,0,[jg(px.length),px.map((xx=>{let[px]=xx;return jg(px+1)}))])},EZ=xx=>fZ("stsc",0,0,[jg(xx.compactlyCodedChunkTable.length),xx.compactlyCodedChunkTable.map((xx=>[jg(xx.firstChunk),jg(xx.samplesPerChunk),jg(1)]))]),jZ=xx=>{if("audio"===xx.type&&xx.info.requiresPcmTransformation){const{sampleSize:px}=hg(xx.track.source._codec);return fZ("stsz",0,0,[jg(px*xx.info.numberOfChannels),jg(xx.samples.reduce(((px,gx)=>px+MP(gx.duration,xx.timescale)),0))])}return fZ("stsz",0,0,[jg(0),jg(xx.samples.length),xx.samples.map((xx=>jg(xx.size)))])},RZ=xx=>xx.finalizedChunks.length>0&&Wx(xx.finalizedChunks).offset>=2**32?fZ("co64",0,0,[jg(xx.finalizedChunks.length),xx.finalizedChunks.map((xx=>Ag(xx.offset)))]):fZ("stco",0,0,[jg(xx.finalizedChunks.length),xx.finalizedChunks.map((xx=>jg(xx.offset)))]),AZ=xx=>fZ("ctts",1,0,[jg(xx.compositionTimeOffsetTable.length),xx.compositionTimeOffsetTable.map((xx=>[jg(xx.sampleCount),Rg(xx.sampleCompositionTimeOffset)]))]),xP=xx=>{let px=1/0,gx=-1/0,Zx=1/0,Px=-1/0;Xx(xx.compositionTimeOffsetTable.length>0),Xx(xx.samples.length>0);for(let bx=0;bx<xx.compositionTimeOffsetTable.length;bx++){const Zx=xx.compositionTimeOffsetTable[bx];px=Math.min(px,Zx.sampleCompositionTimeOffset),gx=Math.max(gx,Zx.sampleCompositionTimeOffset)}for(let bx=0;bx<xx.samples.length;bx++){const px=xx.samples[bx];Zx=Math.min(Zx,MP(px.timestamp,xx.timescale)),Px=Math.max(Px,MP(px.timestamp+px.duration,xx.timescale))}const Ux=Math.max(-px,0);return Px>=2**31?null:fZ("cslg",0,0,[Rg(Ux),Rg(px),Rg(gx),Rg(Zx),Rg(Px)])},pP=xx=>FZ("mvex",void 0,xx.map(gP)),gP=xx=>fZ("trex",0,0,[jg(xx.track.id),jg(1),jg(0),jg(0),jg(0)]),ZP=(xx,px)=>FZ("moof",void 0,[PP(xx),...px.map(bP)]),PP=xx=>fZ("mfhd",0,0,[jg(xx)]),UP=xx=>{let px=0,gx=0;const Zx="delta"===xx.type;return gx|=+Zx,px|=Zx?1:2,px<<24|gx<<16},bP=xx=>FZ("traf",void 0,[FP(xx),fP(xx),zP(xx)]),FP=xx=>{Xx(xx.currentChunk);let px=0;px|=8,px|=16,px|=32,px|=131072;const gx=xx.currentChunk.samples[1]??xx.currentChunk.samples[0],Zx={duration:gx.timescaleUnitsToNextSample,size:gx.size,flags:UP(gx)};return fZ("tfhd",0,131128,[jg(xx.track.id),jg(Zx.duration),jg(Zx.size),jg(Zx.flags)])},fP=xx=>(Xx(xx.currentChunk),fZ("tfdt",1,0,[Ag(MP(xx.currentChunk.startTimestamp,xx.timescale))])),zP=xx=>{Xx(xx.currentChunk);const px=xx.currentChunk.samples.map((xx=>xx.timescaleUnitsToNextSample)),gx=xx.currentChunk.samples.map((xx=>xx.size)),Zx=xx.currentChunk.samples.map(UP),Px=xx.currentChunk.samples.map((px=>MP(px.timestamp-px.decodeTimestamp,xx.timescale))),Ux=new Set(px),bx=new Set(gx),Fx=new Set(Zx),fx=new Set(Px),zx=2===Fx.size&&Zx[0]!==Zx[1],kx=Ux.size>1,sx=bx.size>1,ax=!zx&&Fx.size>1,wx=fx.size>1||[...fx].some((xx=>0!==xx));let Nx=0;return Nx|=1,Nx|=4*+zx,Nx|=256*+kx,Nx|=512*+sx,Nx|=1024*+ax,Nx|=2048*+wx,fZ("trun",1,Nx,[jg(xx.currentChunk.samples.length),jg(xx.currentChunk.offset-xx.currentChunk.moofOffset||0),zx?jg(Zx[0]):[],xx.currentChunk.samples.map(((xx,Ux)=>[kx?jg(px[Ux]):[],sx?jg(gx[Ux]):[],ax?jg(Zx[Ux]):[],wx?Rg(Px[Ux]):[]]))])},kP=xx=>fZ("tfra",1,0,[jg(xx.track.id),jg(63),jg(xx.finalizedChunks.length),xx.finalizedChunks.map((px=>[Ag(MP(px.samples[0].timestamp,xx.timescale)),Ag(px.moofOffset),jg(px.trafIndex+1),jg(1),jg(1)]))]),sP=()=>fZ("mfro",0,0,[jg(0)]),aP=()=>FZ("vtte"),wP=(xx,px,gx,Zx,Px)=>FZ("vttc",void 0,[null!==Px?FZ("vsid",[Rg(Px)]):null,null!==gx?FZ("iden",[...ux.encode(gx)]):null,null!==px?FZ("ctim",[...ux.encode(Mg(px))]):null,null!==Zx?FZ("sttg",[...ux.encode(Zx)]):null,FZ("payl",[...ux.encode(xx)])]),NP=xx=>FZ("vtta",[...ux.encode(xx)]),lP=xx=>{const px=[],gx=xx.format._options.metadataFormat??"auto",Zx=xx.output._metadataTags;if("mdir"===gx||"auto"===gx&&!xx.isQuickTime){const xx=YP(Zx);xx&&px.push(xx)}else if("mdta"===gx){const xx=qP(Zx);xx&&px.push(xx)}else("udta"===gx||"auto"===gx&&xx.isQuickTime)&&IP(px,xx.output._metadataTags);return 0===px.length?null:FZ("udta",void 0,px)},IP=(xx,px)=>{for(const{key:gx,value:Zx}of fp(px))switch(gx){case"title":xx.push(cP("\\xa9nam",Zx));break;case"description":xx.push(cP("\\xa9des",Zx));break;case"artist":xx.push(cP("\\xa9ART",Zx));break;case"album":xx.push(cP("\\xa9alb",Zx));break;case"albumArtist":xx.push(cP("albr",Zx));break;case"genre":xx.push(cP("\\xa9gen",Zx));break;case"date":xx.push(cP("\\xa9day",Zx.toISOString().slice(0,10)));break;case"comment":xx.push(cP("\\xa9cmt",Zx));break;case"lyrics":xx.push(cP("\\xa9lyr",Zx));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:xp(gx)}if(px.raw)for(const gx in px.raw){const Zx=px.raw[gx];null==Zx||4!==gx.length||xx.some((xx=>xx.type===gx))||("string"===typeof Zx?xx.push(cP(gx,Zx)):Zx instanceof Uint8Array&&xx.push(FZ(gx,Array.from(Zx))))}},cP=(xx,px)=>{const gx=ux.encode(px);return FZ(xx,[rg(gx.length),rg(BP("und")),Array.from(gx)])},vP={"image/jpeg":13,"image/png":14,"image/bmp":27},dP=(xx,px)=>{const gx=[];for(const{key:Zx,value:Px}of fp(xx))switch(Zx){case"title":gx.push({key:px?"title":"\\xa9nam",value:hP(Px)});break;case"description":gx.push({key:px?"description":"\\xa9des",value:hP(Px)});break;case"artist":gx.push({key:px?"artist":"\\xa9ART",value:hP(Px)});break;case"album":gx.push({key:px?"album":"\\xa9alb",value:hP(Px)});break;case"albumArtist":gx.push({key:px?"album_artist":"aART",value:hP(Px)});break;case"comment":gx.push({key:px?"comment":"\\xa9cmt",value:hP(Px)});break;case"genre":gx.push({key:px?"genre":"\\xa9gen",value:hP(Px)});break;case"beatsPerMinute":px||gx.push({key:"tmpo",value:FZ("data",[jg(21),jg(0),rg(Px)])});break;case"lyrics":gx.push({key:px?"lyrics":"\\xa9lyr",value:hP(Px)});break;case"date":gx.push({key:px?"date":"\\xa9day",value:hP(Px.toISOString().slice(0,10))});break;case"images":for(const xx of Px)"coverFront"===xx.kind&&gx.push({key:"covr",value:FZ("data",[jg(vP[xx.mimeType]??0),jg(0),Array.from(xx.data)])});break;case"trackNumber":if(px){const px=void 0!==xx.tracksTotal?`${Px}/${xx.tracksTotal}`:Px.toString();gx.push({key:"track",value:hP(px)})}else gx.push({key:"trkn",value:FZ("data",[jg(0),jg(0),rg(0),rg(Px),rg(xx.tracksTotal??0),rg(0)])});break;case"discNumber":px||gx.push({key:"disc",value:FZ("data",[jg(0),jg(0),rg(0),rg(Px),rg(xx.discsTotal??0),rg(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:xp(Zx)}if(xx.raw)for(const Zx in xx.raw){const Px=xx.raw[Zx];null==Px||!px&&4!==Zx.length||gx.some((xx=>xx.key===Zx))||("string"===typeof Px?gx.push({key:Zx,value:hP(Px)}):Px instanceof Uint8Array?gx.push({key:Zx,value:FZ("data",[jg(0),jg(0),Array.from(Px)])}):Px instanceof Np&&gx.push({key:Zx,value:FZ("data",[jg(vP[Px.mimeType]??0),jg(0),Array.from(Px.data)])}))}return gx},YP=xx=>{const px=dP(xx,!1);return 0===px.length?null:fZ("meta",0,0,void 0,[qZ(!1,"mdir","","appl"),FZ("ilst",void 0,px.map((xx=>FZ(xx.key,void 0,[xx.value]))))])},qP=xx=>{const px=dP(xx,!0);return 0===px.length?null:FZ("meta",void 0,[qZ(!1,"mdta",""),fZ("keys",0,0,[jg(px.length)],px.map((xx=>FZ("mdta",[...ux.encode(xx.key)])))),FZ("ilst",void 0,px.map(((xx,px)=>{const gx=String.fromCharCode(...jg(px+1));return FZ(gx,void 0,[xx.value])})))])},hP=xx=>FZ("data",[jg(1),jg(0),...ux.encode(xx)]),nP=(xx,px)=>{switch(xx){case"avc":return px.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return px}},oP={avc:xx=>xx.info.decoderConfig&&FZ("avcC",[...Mx(xx.info.decoderConfig.description)]),hevc:xx=>xx.info.decoderConfig&&FZ("hvcC",[...Mx(xx.info.decoderConfig.description)]),vp8:DZ,vp9:DZ,av1:xx=>FZ("av1C",Yg(xx.info.decoderConfig.codec)),prores:null},LP=(xx,px,gx)=>{switch(xx){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return px}if(gx)switch(xx){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(xx){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},TP=(xx,px)=>{switch(xx){case"aac":case"mp3":case"vorbis":return QZ;case"opus":return OZ;case"flac":return VZ;case"ac3":return GZ;case"eac3":return SZ;case"dts":return uZ}if(px)switch(xx){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return KZ}else switch(xx){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return MZ}return null},CP={webvtt:"wvtt"},HP={webvtt:xx=>FZ("vttC",[...ux.encode(xx.info.config.description)])},BP=xx=>{Xx(3===xx.length);let px=0;for(let gx=0;gx<3;gx++)px<<=5,px+=xx.charCodeAt(gx)-96;return px};class eP{constructor(xx,px){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,xx._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=xx,xx._setMonotonicity(px),xx._writerAcquired=!0}start(){Xx(!this.started),this.target._start(),this.started=!0}write(xx){Xx(this.started&&!this.finalized),this.maybeTrackWrites(xx),this.target._write(xx,this.pos),this.pos+=xx.byteLength}seek(xx){this.pos=xx}getPos(){return this.pos}async flush(){return Xx(this.started&&!this.finalized),this.target._flush()}async finalize(){Xx(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(xx){if(!this.trackedWrites)return;let px=this.getPos();if(px<this.trackedStart){if(px+xx.byteLength<=this.trackedStart)return;xx=xx.subarray(this.trackedStart-px),px=0}const gx=px+xx.byteLength-this.trackedStart;let Zx=this.trackedWrites.byteLength;for(;Zx<gx;)Zx*=2;if(Zx!==this.trackedWrites.byteLength){const xx=new Uint8Array(Zx);xx.set(this.trackedWrites,0),this.trackedWrites=xx}this.trackedWrites.set(xx,px-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,px+xx.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const xx={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,xx}}gx(8);class XP extends ap{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(xx){!1!==this._monotonicity&&(this._monotonicity=xx)}_dispatchWrite(xx,px){this.onwrite?.(xx,px),this._emit("write",{start:xx,end:px})}slice(xx){if(!Number.isInteger(xx)||xx<0)throw new TypeError("offset must be a non-negative integer.");return new KP(this,xx)}}const yP=65536,DP=2**32;class JP extends XP{constructor(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!xx||"object"!==typeof xx)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==xx.onFinalize&&"function"!==typeof xx.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=xx,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(yP,{maxByteLength:DP})}catch{this._buffer=new ArrayBuffer(yP),this._supportsResize=!1}else this._buffer=new ArrayBuffer(yP);this._bytes=new Uint8Array(this._buffer)}_ensureSize(xx){let px=this._buffer.byteLength;for(;px<xx;)px*=2;if(px!==this._buffer.byteLength){if(px>DP)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(px);else{const xx=new ArrayBuffer(px),gx=new Uint8Array(xx);gx.set(this._bytes,0),this._buffer=xx,this._bytes=gx}}}_start(){}_write(xx,px){this._ensureSize(px+xx.byteLength),this._bytes.set(xx,px),this._maxPos=Math.max(this._maxPos,px+xx.byteLength),this._dispatchWrite(px,px+xx.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(xx,px){return this._bytes.slice(xx,px)}}class QP extends XP{_start(){}_write(xx,px){this._dispatchWrite(px,px+xx.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class KP extends XP{constructor(xx,px){super(),this._baseTarget=xx,this._offset=px}_start(){}_write(xx,px){this._baseTarget._write(xx,this._offset+px),this._dispatchWrite(px,px+xx.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(xx){super._setMonotonicity(xx),this._baseTarget._setMonotonicity(xx)}}class WP{constructor(xx,px){if(this.rootPath=xx,this.getTarget=px,"string"!==typeof xx)throw new TypeError("rootPath must be a string.");if("function"!==typeof px)throw new TypeError("getTarget must be a function.")}}const tP=xx=>{const px=xx.filePos,gx=Kg(xx,9),Zx=new Ip(gx);if(4095!==Zx.readBits(12))return null;Zx.skipBits(1);if(0!==Zx.readBits(2))return null;const Px=Zx.readBits(1),Ux=Zx.readBits(2)+1,bx=Zx.readBits(4);if(15===bx)return null;Zx.skipBits(1);const Fx=Zx.readBits(3);if(0===Fx)throw new Error("ADTS frames with channel configuration 0 are not supported.");Zx.skipBits(1),Zx.skipBits(1),Zx.skipBits(1),Zx.skipBits(1);const fx=Zx.readBits(13);Zx.skipBits(11);const zx=Zx.readBits(2)+1;if(1!==zx)throw new Error("ADTS frames with more than one AAC frame are not supported.");let kx=null;return 1===Px?xx.filePos-=2:kx=Zx.readBits(16),{objectType:Ux,samplingFrequencyIndex:bx,channelConfiguration:Fx,frameLength:fx,numberOfAacFrames:zx,crcCheck:kx,startPos:px}},OP=57600,VP=xx=>{const px={},gx=xx.track;return void 0!==gx.metadata.name&&(px.name=gx.metadata.name),px},MP=function(xx,px){const gx=xx*px;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(gx):gx},GP=xx=>{if(0===xx.samples.length)return 0;let px=1/0,gx=-1/0;for(let Zx=0;Zx<xx.samples.length;Zx++){const Px=xx.samples[Zx];Px.timestamp<px&&(px=Px.timestamp),Px.timestamp+Px.duration>gx&&(gx=Px.timestamp+Px.duration)}return px===1/0?0:gx-px};class SP extends Og{constructor(xx,px){super(xx),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new JP,this.auxWriter=new eP(this.auxTarget,!1),this.auxBoxWriter=new Gg(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=Ax(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=px,this.formatOptions={...px._options},this.isQuickTime=px instanceof NU,this.isCmaf=px instanceof wU,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(px instanceof wU?1/0:1),this.auxWriter.start()}async start(){const xx=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((xx=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:xx instanceof JP)),this.boxWriter=new Gg(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof JP&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const xx=await this.output._getInitTarget(),px=new eP(xx,!0);px.start(),this.initWriter=px,this.initBoxWriter=new Gg(px)}const px=this.output.tracks.some((xx=>xx.isVideoTrack()&&"avc"===xx.source._codec));{const xx=this.initBoxWriter??this.boxWriter;if(Xx(xx),this.formatOptions.onFtyp&&xx.writer.startTrackingWrites(),xx.writeBox((xx=>{const px=512;return xx.isQuickTime?FZ("ftyp",[UZ("qt  "),jg(px),UZ("qt  ")]):xx.fragmented?xx.cmaf?FZ("ftyp",[UZ("iso5"),jg(px),UZ("iso5"),UZ("iso6"),UZ("mp41"),UZ("cmfc"),UZ("dash")]):FZ("ftyp",[UZ("iso5"),jg(px),UZ("iso5"),UZ("iso6"),UZ("mp41")]):FZ("ftyp",[UZ("isom"),jg(px),UZ("isom"),xx.holdsAvc?UZ("avc1"):[],UZ("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:px,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:px,start:gx}=xx.writer.stopTrackingWrites();this.formatOptions.onFtyp(px,gx)}this.ftypSize=xx.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const gx of this.output.tracks)if(void 0===gx.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(Xx(this.writer),Xx(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=sZ(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const gx of this.output.tracks)gx.isVideoTrack()&&gx.metadata.decoderConfig?this.getVideoTrackData(gx,gx.metadata.primingPacket??null,{decoderConfig:gx.metadata.decoderConfig}):gx.isAudioTrack()&&gx.metadata.decoderConfig&&this.getAudioTrackData(gx,gx.metadata.primingPacket??null,{decoderConfig:gx.metadata.decoderConfig});xx()}allTracksAreKnown(){for(const xx of this.output.tracks)if(!xx.source._closed&&!this.trackDatas.some((px=>px.track===xx)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const xx=this.trackDatas.map((xx=>{if("video"===xx.type)return xx.info.decoderConfig.codec;if("audio"===xx.type)return xx.info.decoderConfig.codec;return{webvtt:"wvtt"}[xx.track.source._codec]}));return(xx=>{let px=(xx.hasVideo?"video/":xx.hasAudio?"audio/":"application/")+(xx.isQuickTime?"quicktime":"mp4");xx.codecStrings.length>0&&(px+=`; codecs="${[...new Set(xx.codecStrings)].join(", ")}"`);return px})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((xx=>"video"===xx.type)),hasAudio:this.trackDatas.some((xx=>"audio"===xx.type)),codecStrings:xx})}getVideoTrackData(xx,px,gx){const Zx=this.trackDatas.find((px=>px.track===xx));if(Zx)return Zx;Bg(gx,xx.source._codec),Xx(gx),Xx(gx.decoderConfig);const Px={...gx.decoderConfig};Xx(void 0!==Px.codedWidth),Xx(void 0!==Px.codedHeight);let Ux=!1;if("avc"!==xx.source._codec||Px.description){if("hevc"===xx.source._codec&&!Px.description){if(!px)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const xx=Op(px.data);if(!xx)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");Px.description=(xx=>{const px=[];px.push(xx.configurationVersion),px.push((3&xx.generalProfileSpace)<<6|(1&xx.generalTierFlag)<<5|31&xx.generalProfileIdc),px.push(xx.generalProfileCompatibilityFlags>>>24&255),px.push(xx.generalProfileCompatibilityFlags>>>16&255),px.push(xx.generalProfileCompatibilityFlags>>>8&255),px.push(255&xx.generalProfileCompatibilityFlags),px.push(...xx.generalConstraintIndicatorFlags),px.push(255&xx.generalLevelIdc),px.push(240|xx.minSpatialSegmentationIdc>>8&15),px.push(255&xx.minSpatialSegmentationIdc),px.push(252|3&xx.parallelismType),px.push(252|3&xx.chromaFormatIdc),px.push(248|7&xx.bitDepthLumaMinus8),px.push(248|7&xx.bitDepthChromaMinus8),px.push(xx.avgFrameRate>>8&255),px.push(255&xx.avgFrameRate),px.push((3&xx.constantFrameRate)<<6|(7&xx.numTemporalLayers)<<3|(1&xx.temporalIdNested)<<2|3&xx.lengthSizeMinusOne),px.push(255&xx.arrays.length);for(const gx of xx.arrays){px.push((1&gx.arrayCompleteness)<<7|63&gx.nalUnitType),px.push(gx.nalUnits.length>>8&255),px.push(255&gx.nalUnits.length);for(const xx of gx.nalUnits){px.push(xx.length>>8&255),px.push(255&xx.length);for(let gx=0;gx<xx.length;gx++)px.push(xx[gx])}}return new Uint8Array(px)})(xx),Ux=!0}}else{if(!px)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const xx=Jp(px.data);if(!xx)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");Px.description=(xx=>{const px=[];px.push(xx.configurationVersion),px.push(xx.avcProfileIndication),px.push(xx.profileCompatibility),px.push(xx.avcLevelIndication),px.push(252|3&xx.lengthSizeMinusOne),px.push(224|31&xx.sequenceParameterSets.length);for(const gx of xx.sequenceParameterSets){const xx=gx.byteLength;px.push(xx>>8),px.push(255&xx);for(let Zx=0;Zx<xx;Zx++)px.push(gx[Zx])}px.push(xx.pictureParameterSets.length);for(const gx of xx.pictureParameterSets){const xx=gx.byteLength;px.push(xx>>8),px.push(255&xx);for(let Zx=0;Zx<xx;Zx++)px.push(gx[Zx])}if((100===xx.avcProfileIndication||110===xx.avcProfileIndication||122===xx.avcProfileIndication||144===xx.avcProfileIndication)&&null!==xx.chromaFormat){Xx(null!==xx.bitDepthLumaMinus8),Xx(null!==xx.bitDepthChromaMinus8),Xx(null!==xx.sequenceParameterSetExt),px.push(252|3&xx.chromaFormat),px.push(248|7&xx.bitDepthLumaMinus8),px.push(248|7&xx.bitDepthChromaMinus8),px.push(xx.sequenceParameterSetExt.length);for(const gx of xx.sequenceParameterSetExt){const xx=gx.byteLength;px.push(xx>>8),px.push(255&xx);for(let Zx=0;Zx<xx;Zx++)px.push(gx[Zx])}}return new Uint8Array(px)})(xx),Ux=!0}const bx=((xx,px)=>{const gx=xx<0?-1:1;let Zx=0,Px=1,Ux=1,bx=0,Fx=xx=Math.abs(xx);for(;;){const xx=Math.floor(Fx),fx=xx*Ux+Zx,zx=xx*bx+Px;if(zx>px)return{num:gx*Ux,den:bx};if(Zx=Ux,Px=bx,Ux=fx,bx=zx,Fx=1/(Fx-xx),!isFinite(Fx))break}return{num:gx*Ux,den:bx}})(1/(xx.metadata.frameRate??OP),1e6).den,Fx=Px.displayAspectWidth,fx=Px.displayAspectHeight,zx=void 0===Fx||void 0===fx?{num:1,den:1}:kp({num:Fx*Px.codedHeight,den:fx*Px.codedWidth}),kx="ap4h"===Px.codec||"ap4x"===Px.codec,sx={muxer:this,track:xx,type:"video",info:{width:Px.codedWidth,height:Px.codedHeight,pixelAspectRatio:zx,decoderConfig:Px,requiresAnnexBTransformation:Ux,hasAlphaChannel:kx},timescale:bx,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:xx.source._nominalBitrate??xx.metadata.averageBitrate??0,maxBitrate:xx.source._nominalBitrate??xx.metadata.bitrate??0};return this.trackDatas.push(sx),this.trackDatas.sort(((xx,px)=>xx.track.id-px.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),sx}getAudioTrackData(xx,px,gx){const Zx=this.trackDatas.find((px=>px.track===xx));if(Zx)return Zx;Xg(gx,xx.source._codec),Xx(gx),Xx(gx.decoderConfig);const Px={...gx.decoderConfig};let Ux=!1;if("aac"===xx.source._codec&&!Px.description){if(!px)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const xx=tP(Jg.tempFromBytes(px.data));if(!xx)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const gx=cp[xx.samplingFrequencyIndex],Zx=vp[xx.channelConfiguration];if(void 0===gx||void 0===Zx)throw new Error("Invalid ADTS frame header.");Px.description=dp({objectType:xx.objectType,outputSampleRate:gx,outputNumberOfChannels:Zx}),Ux=!0}if(!px){if("ac3"===xx.source._codec||"eac3"===xx.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===xx.source._codec)throw new Error("DTS requires a priming packet.")}const bx={muxer:this,track:xx,type:"audio",info:{numberOfChannels:gx.decoderConfig.numberOfChannels,sampleRate:gx.decoderConfig.sampleRate,decoderConfig:Px,requiresPcmTransformation:!this.isFragmented&&wg.includes(xx.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:Ux,primingPacket:px},timescale:Px.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:xx.source._nominalBitrate??xx.metadata.averageBitrate??0,maxBitrate:xx.source._nominalBitrate??xx.metadata.bitrate??0};return this.trackDatas.push(bx),this.trackDatas.sort(((xx,px)=>xx.track.id-px.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),bx}getSubtitleTrackData(xx,px){const gx=this.trackDatas.find((px=>px.track===xx));if(gx)return gx;yg(px),Xx(px),Xx(px.config);const Zx={muxer:this,track:xx,type:"subtitle",info:{config:px.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:xx.source._nominalBitrate??xx.metadata.averageBitrate??0,maxBitrate:xx.source._nominalBitrate??xx.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(Zx),this.trackDatas.sort(((xx,px)=>xx.track.id-px.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Zx}async addEncodedVideoPacket(xx,px,gx){const Zx=await this.mutex.acquire();try{const Zx=this.getVideoTrackData(xx,px,gx);let Px=px.data;if(Zx.info.requiresAnnexBTransformation){const xx=[...ep(Px)].map((xx=>Px.subarray(xx.offset,xx.offset+xx.length)));if(0===xx.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");Px=Dp(xx,4)}this.validateTimestamp(Zx.track,px.timestamp,"key"===px.type);const Ux=this.createSampleForTrack(Zx,Px,px.timestamp,px.duration,px.type);await this.registerSample(Zx,Ux)}finally{Zx()}}async addEncodedAudioPacket(xx,px,gx){const Zx=await this.mutex.acquire();try{const Zx=this.getAudioTrackData(xx,px,gx);let Px=px.data;if(Zx.info.requiresAdtsStripping){const xx=tP(Jg.tempFromBytes(Px));if(!xx)throw new Error("Expected ADTS frame, didn\'t get one.");const px=null===xx.crcCheck?7:9;Px=Px.subarray(px)}this.validateTimestamp(Zx.track,px.timestamp,"key"===px.type);let Ux=px.timestamp,bx=px.duration;if(Zx.info.requiresPcmTransformation){const xx=hg(Zx.info.decoderConfig.codec).sampleSize*Zx.info.numberOfChannels;if(bx=Px.byteLength/xx/Zx.info.sampleRate,null!==Zx.info.expectedNextPcmPacketTimestamp){const xx=Ux-Zx.info.expectedNextPcmPacketTimestamp;if(xx<.01)Ux=Zx.info.expectedNextPcmPacketTimestamp;else{const px=await this.padWithSilence(Zx,Zx.info.expectedNextPcmPacketTimestamp,xx);Ux=Zx.info.expectedNextPcmPacketTimestamp+px}}Zx.info.expectedNextPcmPacketTimestamp=Ux+bx}const Fx=this.createSampleForTrack(Zx,Px,Ux,bx,px.type);await this.registerSample(Zx,Fx)}finally{Zx()}}async padWithSilence(xx,px,gx){const Zx=MP(gx,xx.timescale);if(gx=Zx/xx.timescale,Zx>0){const{sampleSize:Px,silentValue:Ux}=hg(xx.info.decoderConfig.codec),bx=Zx*xx.info.numberOfChannels,Fx=new Uint8Array(Px*bx).fill(Ux),fx=this.createSampleForTrack(xx,new Uint8Array(Fx.buffer),px,gx,"key");await this.registerSample(xx,fx)}return gx}async addSubtitleCue(xx,px,gx){const Zx=await this.mutex.acquire();try{const Zx=this.getSubtitleTrackData(xx,gx);this.validateTimestamp(Zx.track,px.timestamp,!0),"webvtt"===xx.source._codec&&(Zx.cueQueue.push(px),await this.processWebVTTCues(Zx,px.timestamp))}finally{Zx()}}async processWebVTTCues(xx,px){for(;xx.cueQueue.length>0;){xx.lastCueEndTimestamp??=Math.min(0,xx.cueQueue[0].timestamp);const gx=new Set([]);for(const fx of xx.cueQueue)Xx(fx.timestamp<=px),Xx(xx.lastCueEndTimestamp<=fx.timestamp+fx.duration),gx.add(Math.max(fx.timestamp,xx.lastCueEndTimestamp)),gx.add(fx.timestamp+fx.duration);const Zx=[...gx].sort(((xx,px)=>xx-px)),Px=Zx[0],Ux=Zx[1]??Px;if(px<Ux)break;if(xx.lastCueEndTimestamp<Px){this.auxWriter.seek(0);const px=aP();this.auxBoxWriter.writeBox(px);const gx=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Zx=this.createSampleForTrack(xx,gx,xx.lastCueEndTimestamp,Px-xx.lastCueEndTimestamp,"key");await this.registerSample(xx,Zx),xx.lastCueEndTimestamp=Px}this.auxWriter.seek(0);for(let px=0;px<xx.cueQueue.length;px++){const gx=xx.cueQueue[px];if(gx.timestamp>=Ux)break;Vg.lastIndex=0;const Zx=Vg.test(gx.text),bx=gx.timestamp+gx.duration;let Fx=xx.cueToSourceId.get(gx);if(void 0===Fx&&Ux<bx&&(Fx=xx.nextSourceId++,xx.cueToSourceId.set(gx,Fx)),gx.notes){const xx=NP(gx.notes);this.auxBoxWriter.writeBox(xx)}const fx=wP(gx.text,Zx?Px:null,gx.identifier??null,gx.settings??null,Fx??null);this.auxBoxWriter.writeBox(fx),bx===Ux&&xx.cueQueue.splice(px--,1)}const bx=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Fx=this.createSampleForTrack(xx,bx,Px,Ux-Px,"key");await this.registerSample(xx,Fx),xx.lastCueEndTimestamp=Ux}}createSampleForTrack(xx,px,gx,Zx,Px){return{timestamp:gx,decodeTimestamp:gx,duration:Zx,data:px,size:px.byteLength,type:Px,timescaleUnitsToNextSample:MP(Zx,xx.timescale)}}processTimestamps(xx,px){if(0===xx.timestampProcessingQueue.length)return;if("audio"===xx.type&&xx.info.requiresPcmTransformation){Xx(!this.isFragmented),xx.startTimestampOffset??=xx.timestampProcessingQueue[0].timestamp;let px=0;for(let gx=0;gx<xx.timestampProcessingQueue.length;gx++){const Zx=xx.timestampProcessingQueue[gx];px+=MP(Zx.duration,xx.timescale)}if(0===xx.timeToSampleTable.length)xx.timeToSampleTable.push({sampleCount:px,sampleDelta:1});else{Wx(xx.timeToSampleTable).sampleCount+=px}return void(xx.timestampProcessingQueue.length=0)}const gx=xx.timestampProcessingQueue.map((xx=>xx.timestamp)).sort(((xx,px)=>xx-px));this.isFragmented?xx.startTimestampOffset??=Math.min(gx[0],0):xx.startTimestampOffset??=gx[0];for(let Zx=0;Zx<xx.timestampProcessingQueue.length;Zx++){const px=xx.timestampProcessingQueue[Zx];px.decodeTimestamp=gx[Zx];const Px=MP(px.timestamp-px.decodeTimestamp,xx.timescale),Ux=MP(px.duration,xx.timescale);if(null!==xx.lastTimescaleUnits){Xx(xx.lastSample);const gx=MP(px.decodeTimestamp,xx.timescale,!1),Zx=Math.round(gx-xx.lastTimescaleUnits);if(Xx(Zx>=0),xx.lastTimescaleUnits+=Zx,xx.lastSample.timescaleUnitsToNextSample=Zx,!this.isFragmented){let px=Wx(xx.timeToSampleTable);if(Xx(px),1===px.sampleCount){px.sampleDelta=Zx;const gx=xx.timeToSampleTable[xx.timeToSampleTable.length-2];gx&&gx.sampleDelta===Zx&&(gx.sampleCount++,xx.timeToSampleTable.pop(),px=gx)}else px.sampleDelta!==Zx&&(px.sampleCount--,xx.timeToSampleTable.push(px={sampleCount:1,sampleDelta:Zx}));px.sampleDelta===Ux?px.sampleCount++:xx.timeToSampleTable.push({sampleCount:1,sampleDelta:Ux});const gx=Wx(xx.compositionTimeOffsetTable);Xx(gx),gx.sampleCompositionTimeOffset===Px?gx.sampleCount++:xx.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Px})}}else xx.lastTimescaleUnits=MP(px.decodeTimestamp,xx.timescale,!1),this.isFragmented||(xx.timeToSampleTable.push({sampleCount:1,sampleDelta:Ux}),xx.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Px}));xx.lastSample=px}if(xx.timestampProcessingQueue.length=0,Xx(xx.lastSample),Xx(null!==xx.lastTimescaleUnits),void 0!==px&&0===xx.lastSample.timescaleUnitsToNextSample){Xx("key"===px.type);const gx=MP(px.timestamp,xx.timescale,!1),Zx=Math.round(gx-xx.lastTimescaleUnits);xx.lastSample.timescaleUnitsToNextSample=Zx}}async registerSample(xx,px){"key"===px.type&&this.processTimestamps(xx,px),xx.timestampProcessingQueue.push(px),this.isFragmented?(xx.sampleQueue.push(px),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(xx,px):await this.addSampleToTrack(xx,px)}async addSampleToTrack(xx,px){if(!this.isFragmented&&(xx.samples.push(px),"reserve"===this.fastStart)){const px=xx.track.metadata.maximumPacketCount;if(Xx(void 0!==px),xx.samples.length>px)throw new Error(`Track #${xx.track.id} has already reached the maximum packet count (${px}). Either add less packets or increase the maximum packet count.`)}let gx=!1;if(xx.currentChunk){xx.currentChunk.startTimestamp=Math.min(xx.currentChunk.startTimestamp,px.timestamp);const Zx=px.timestamp-xx.currentChunk.startTimestamp;if(this.isFragmented){const Px=this.trackDatas.every((gx=>{if(xx===gx)return"key"===px.type;const Zx=gx.sampleQueue[0];return Zx?"key"===Zx.type:gx.closed}));Zx>=this.minimumFragmentDuration&&Px&&px.timestamp>this.maxWrittenTimestamp&&(gx=!0,await this.finalizeFragment())}else gx=Zx>=.5}else gx=!0;gx&&(xx.currentChunk&&await this.finalizeCurrentChunk(xx),xx.currentChunk={startTimestamp:px.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),Xx(xx.currentChunk),xx.currentChunk.samples.push(px),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,px.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,px.timestamp+px.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,px.timestamp))}async finalizeCurrentChunk(xx){if(Xx(!this.isFragmented),Xx(this.writer),!xx.currentChunk)return;xx.finalizedChunks.push(xx.currentChunk),this.finalizedChunks.push(xx.currentChunk);let px=xx.currentChunk.samples.length;if("audio"===xx.type&&xx.info.requiresPcmTransformation&&(px=xx.currentChunk.samples.reduce(((px,gx)=>px+MP(gx.duration,xx.timescale)),0)),0!==xx.compactlyCodedChunkTable.length&&Wx(xx.compactlyCodedChunkTable).samplesPerChunk===px||xx.compactlyCodedChunkTable.push({firstChunk:xx.finalizedChunks.length,samplesPerChunk:px}),"in-memory"!==this.fastStart){xx.currentChunk.offset=this.writer.getPos();for(const px of xx.currentChunk.samples)Xx(px.data),this.writer.write(px.data),px.data=null;await this.writer.flush()}else xx.currentChunk.offset=0}async interleaveSamples(){let xx=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(Xx(this.isFragmented),xx||this.allTracksAreKnown())xx:for(;;){let px=null,gx=1/0;for(const Px of this.trackDatas){if(!xx&&0===Px.sampleQueue.length&&!Px.closed)break xx;Px.sampleQueue.length>0&&Px.sampleQueue[0].timestamp<gx&&(px=Px,gx=Px.sampleQueue[0].timestamp)}if(!px)break;const Zx=px.sampleQueue.shift();await this.addSampleToTrack(px,Zx)}}async finalizeFragment(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(Xx(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const xx=this.initBoxWriter??this.boxWriter;Xx(xx),this.formatOptions.onMoov&&xx.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const px=aZ(this);if(xx.writeBox(px),this.formatOptions.onMoov){const{data:px,start:gx}=xx.writer.stopTrackingWrites();this.formatOptions.onMoov(px,gx)}if(this.isCmaf){Xx(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new Gg(this.writer);const xx=this.boxWriter.measureBox(zZ()),px=this.boxWriter.measureBox(kZ(this,0));this.segmentHeaderSize=xx+px,this.writer.seek(this.segmentHeaderSize)}}Xx(this.writer),Xx(this.boxWriter);const px=this.trackDatas.filter((xx=>xx.currentChunk));if(0===px.length)return void(xx&&await this.writer.flush());const gx=this.nextFragmentNumber++,Zx=ZP(gx,px),Px=this.writer.getPos(),Ux=Px+this.boxWriter.measureBox(Zx);let bx=Ux+8,Fx=1/0;for(let ax=0;ax<px.length;ax++){const xx=px[ax];Xx(xx.currentChunk),Xx(null!==xx.startTimestampOffset),xx.currentChunk.offset=bx,xx.currentChunk.moofOffset=Px,xx.currentChunk.trafIndex=ax,xx.currentChunk.startTimestamp-=xx.startTimestampOffset;for(const px of xx.currentChunk.samples)bx+=px.size,px.timestamp-=xx.startTimestampOffset,px.decodeTimestamp-=xx.startTimestampOffset;Fx=Math.min(Fx,xx.currentChunk.startTimestamp)}const fx=bx-Ux,zx=fx>=2**32;if(zx)for(const ax of px)ax.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const kx=ZP(gx,px);if(this.boxWriter.writeBox(kx),this.formatOptions.onMoof){const{data:xx,start:px}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(xx,px,Fx)}Xx(this.writer.getPos()===Ux),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const sx=sZ(zx);sx.size=fx,this.boxWriter.writeBox(sx),this.writer.seek(Ux+(zx?16:8));for(const ax of px)for(const xx of ax.currentChunk.samples)this.writer.write(xx.data),xx.data=null;if(this.formatOptions.onMdat){const{data:xx,start:px}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(xx,px)}for(const ax of px)ax.finalizedChunks.push(ax.currentChunk),this.finalizedChunks.push(ax.currentChunk),ax.currentChunk=null;xx&&await this.writer.flush()}async registerSampleFastStartReserve(xx,px){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(xx,px)):xx.sampleQueue.push(px)}async createFastStartReserveMdat(){Xx(this.writer),Xx(this.boxWriter),this.ensureOneEnabledTrack();const xx=aZ(this),px=this.boxWriter.measureBox(xx)+this.computeSampleTableSizeUpperBound()+4096;Xx(null!==this.ftypSize),this.writer.seek(this.ftypSize+px),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=sZ(!0),this.boxWriter.writeBox(this.mdat);for(const gx of this.trackDatas){for(const xx of gx.sampleQueue)await this.addSampleToTrack(gx,xx);gx.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){Xx("reserve"===this.fastStart);let xx=0;for(const px of this.trackDatas){const gx=px.track.metadata.maximumPacketCount;Xx(void 0!==gx),xx+=8*Math.ceil(2/3*gx),xx+=4*gx,xx+=8*Math.ceil(2/3*gx),xx+=12*Math.ceil(2/3*gx),xx+=4*gx,xx+=8*gx}return xx}async onTrackClose(xx){const px=await this.mutex.acquire(),gx=this.trackDatas.find((px=>px.track===xx));gx&&(gx.closed=!0,"subtitle"===gx.type&&"webvtt"===xx.source._codec&&await this.processWebVTTCues(gx,1/0),this.processTimestamps(gx)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),px()}ensureOneEnabledTrack(){for(const xx of["video","audio","subtitle"]){const px=this.trackDatas.filter((px=>px.type===xx));if(0===px.length)continue;if(!px.some((xx=>!1!==xx.track.metadata.disposition?.default))){const xx=px[0];xx.track.metadata.disposition={...xx.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){Xx(this.isFragmented);const xx=await this.mutex.acquire();try{for(const xx of this.trackDatas)"subtitle"===xx.type&&"webvtt"===xx.track.source._codec&&await this.processWebVTTCues(xx,1/0),this.processTimestamps(xx);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{xx()}}async finalize(){const xx=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const gx of this.trackDatas)gx.closed=!0,"subtitle"===gx.type&&"webvtt"===gx.track.source._codec&&await this.processWebVTTCues(gx,1/0),this.processTimestamps(gx);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const gx of this.trackDatas){await this.finalizeCurrentChunk(gx);const xx=GP(gx);if(xx>0){let px=0;for(const xx of gx.samples)px+=xx.size;gx.avgBitrate=Math.round(8*px/xx)}else gx.avgBitrate=0;let px=0,Zx=0,Px=0;for(let Ux=0;Ux<gx.samples.length;Ux++){const xx=gx.samples[Ux];for(Zx+=xx.size;xx.decodeTimestamp-gx.samples[px].decodeTimestamp>=1;)Zx-=gx.samples[px].size,px++;Px=Math.max(Px,Zx)}if(gx.maxBitrate=8*Px,null!==gx.startTimestampOffset)for(let Ux=0;Ux<gx.samples.length;Ux++){const xx=gx.samples[Ux];xx.timestamp-=gx.startTimestampOffset,xx.decodeTimestamp-=gx.startTimestampOffset}}if(Xx(this.writer),Xx(this.boxWriter),"in-memory"===this.fastStart){let xx;this.mdat=sZ(!1);for(let gx=0;gx<2;gx++){const px=aZ(this),gx=this.boxWriter.measureBox(px);xx=this.boxWriter.measureBox(this.mdat);let Zx=this.writer.getPos()+gx+xx;for(const Px of this.finalizedChunks){Px.offset=Zx;for(const{data:px}of Px.samples)Xx(px),Zx+=px.byteLength,xx+=px.byteLength}if(Zx<2**32)break;xx>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const px=aZ(this);if(this.boxWriter.writeBox(px),this.formatOptions.onMoov){const{data:xx,start:px}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(xx,px)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=xx,this.boxWriter.writeBox(this.mdat);for(const gx of this.finalizedChunks)for(const xx of gx.samples)Xx(xx.data),this.writer.write(xx.data),xx.data=null;if(this.formatOptions.onMdat){const{data:xx,start:px}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(xx,px)}}else if(this.isFragmented)if(this.isCmaf){const xx=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(zZ()),this.boxWriter.writeBox(kZ(this,xx))}else{const xx=this.writer.getPos(),gx=(px=this.trackDatas,FZ("mfra",void 0,[...px.map(kP),sP()]));this.boxWriter.writeBox(gx);const Zx=this.writer.getPos()-xx;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(Zx)}else{Xx(this.mdat);const xx=this.boxWriter.offsets.get(this.mdat);Xx(void 0!==xx);const px=this.writer.getPos()-xx;if(this.mdat.size=px,this.mdat.largeSize=px>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:xx,start:px}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(xx,px)}const gx=aZ(this);if("reserve"===this.fastStart){Xx(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(gx);const xx=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:xx})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(gx);if(this.formatOptions.onMoov){const{data:xx,start:px}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(xx,px)}}var px;xx()}}var uP;!function(xx){xx[xx.EBML=440786851]="EBML",xx[xx.EBMLVersion=17030]="EBMLVersion",xx[xx.EBMLReadVersion=17143]="EBMLReadVersion",xx[xx.EBMLMaxIDLength=17138]="EBMLMaxIDLength",xx[xx.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",xx[xx.DocType=17026]="DocType",xx[xx.DocTypeVersion=17031]="DocTypeVersion",xx[xx.DocTypeReadVersion=17029]="DocTypeReadVersion",xx[xx.Void=236]="Void",xx[xx.Segment=408125543]="Segment",xx[xx.SeekHead=290298740]="SeekHead",xx[xx.Seek=19899]="Seek",xx[xx.SeekID=21419]="SeekID",xx[xx.SeekPosition=21420]="SeekPosition",xx[xx.Duration=17545]="Duration",xx[xx.Info=357149030]="Info",xx[xx.TimestampScale=2807729]="TimestampScale",xx[xx.MuxingApp=19840]="MuxingApp",xx[xx.WritingApp=22337]="WritingApp",xx[xx.Tracks=374648427]="Tracks",xx[xx.TrackEntry=174]="TrackEntry",xx[xx.TrackNumber=215]="TrackNumber",xx[xx.TrackUID=29637]="TrackUID",xx[xx.TrackType=131]="TrackType",xx[xx.FlagEnabled=185]="FlagEnabled",xx[xx.FlagDefault=136]="FlagDefault",xx[xx.FlagForced=21930]="FlagForced",xx[xx.FlagOriginal=21934]="FlagOriginal",xx[xx.FlagHearingImpaired=21931]="FlagHearingImpaired",xx[xx.FlagVisualImpaired=21932]="FlagVisualImpaired",xx[xx.FlagCommentary=21935]="FlagCommentary",xx[xx.FlagLacing=156]="FlagLacing",xx[xx.Name=21358]="Name",xx[xx.Language=2274716]="Language",xx[xx.LanguageBCP47=2274717]="LanguageBCP47",xx[xx.CodecID=134]="CodecID",xx[xx.CodecPrivate=25506]="CodecPrivate",xx[xx.CodecDelay=22186]="CodecDelay",xx[xx.SeekPreRoll=22203]="SeekPreRoll",xx[xx.DefaultDuration=2352003]="DefaultDuration",xx[xx.Video=224]="Video",xx[xx.PixelWidth=176]="PixelWidth",xx[xx.PixelHeight=186]="PixelHeight",xx[xx.DisplayWidth=21680]="DisplayWidth",xx[xx.DisplayHeight=21690]="DisplayHeight",xx[xx.DisplayUnit=21682]="DisplayUnit",xx[xx.AlphaMode=21440]="AlphaMode",xx[xx.Audio=225]="Audio",xx[xx.SamplingFrequency=181]="SamplingFrequency",xx[xx.Channels=159]="Channels",xx[xx.BitDepth=25188]="BitDepth",xx[xx.SimpleBlock=163]="SimpleBlock",xx[xx.BlockGroup=160]="BlockGroup",xx[xx.Block=161]="Block",xx[xx.BlockAdditions=30113]="BlockAdditions",xx[xx.BlockMore=166]="BlockMore",xx[xx.BlockAdditional=165]="BlockAdditional",xx[xx.BlockAddID=238]="BlockAddID",xx[xx.BlockDuration=155]="BlockDuration",xx[xx.ReferenceBlock=251]="ReferenceBlock",xx[xx.Cluster=524531317]="Cluster",xx[xx.Timestamp=231]="Timestamp",xx[xx.Cues=475249515]="Cues",xx[xx.CuePoint=187]="CuePoint",xx[xx.CueTime=179]="CueTime",xx[xx.CueTrackPositions=183]="CueTrackPositions",xx[xx.CueTrack=247]="CueTrack",xx[xx.CueClusterPosition=241]="CueClusterPosition",xx[xx.Colour=21936]="Colour",xx[xx.MatrixCoefficients=21937]="MatrixCoefficients",xx[xx.TransferCharacteristics=21946]="TransferCharacteristics",xx[xx.Primaries=21947]="Primaries",xx[xx.Range=21945]="Range",xx[xx.Projection=30320]="Projection",xx[xx.ProjectionType=30321]="ProjectionType",xx[xx.ProjectionPoseYaw=30323]="ProjectionPoseYaw",xx[xx.ProjectionPosePitch=30324]="ProjectionPosePitch",xx[xx.ProjectionPoseRoll=30325]="ProjectionPoseRoll",xx[xx.Attachments=423732329]="Attachments",xx[xx.AttachedFile=24999]="AttachedFile",xx[xx.FileDescription=18046]="FileDescription",xx[xx.FileName=18030]="FileName",xx[xx.FileMediaType=18016]="FileMediaType",xx[xx.FileData=18012]="FileData",xx[xx.FileUID=18094]="FileUID",xx[xx.Chapters=272869232]="Chapters",xx[xx.Tags=307544935]="Tags",xx[xx.Tag=29555]="Tag",xx[xx.Targets=25536]="Targets",xx[xx.TargetTypeValue=26826]="TargetTypeValue",xx[xx.TargetType=25546]="TargetType",xx[xx.TagTrackUID=25541]="TagTrackUID",xx[xx.TagEditionUID=25545]="TagEditionUID",xx[xx.TagChapterUID=25540]="TagChapterUID",xx[xx.TagAttachmentUID=25542]="TagAttachmentUID",xx[xx.SimpleTag=26568]="SimpleTag",xx[xx.TagName=17827]="TagName",xx[xx.TagLanguage=17530]="TagLanguage",xx[xx.TagString=17543]="TagString",xx[xx.TagBinary=17541]="TagBinary",xx[xx.ContentEncodings=28032]="ContentEncodings",xx[xx.ContentEncoding=25152]="ContentEncoding",xx[xx.ContentEncodingOrder=20529]="ContentEncodingOrder",xx[xx.ContentEncodingScope=20530]="ContentEncodingScope",xx[xx.ContentCompression=20532]="ContentCompression",xx[xx.ContentCompAlgo=16980]="ContentCompAlgo",xx[xx.ContentCompSettings=16981]="ContentCompSettings",xx[xx.ContentEncryption=20533]="ContentEncryption"}(uP||(uP={}));uP.EBML,uP.Segment,uP.SeekHead,uP.Info,uP.Cluster,uP.Tracks,uP.Cues,uP.Attachments,uP.Chapters,uP.Tags;const iP=new Uint32Array(256);for(let yU=0;yU<256;yU++){let xx=yU<<24;for(let px=0;px<8;px++)xx=2147483648&xx?xx<<1^79764919:xx<<1;iP[yU]=xx>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const rP=new Uint32Array(256);for(let yU=0;yU<256;yU++){let xx=yU<<24;for(let px=0;px<8;px++)xx=2147483648&xx?xx<<1^79764919:xx<<1;rP[yU]=xx>>>0&4294967295}const mP=xx=>{let px=4294967295;for(let gx=0;gx<xx.length;gx++){const Zx=xx[gx];px=(px<<8^rP[px>>>24^Zx])>>>0}return px},EP=new Uint8Array(16);{const xx=Gx(EP);EP[0]=0,xx.setUint16(1,45069,!1),xx.setUint16(3,1,!1),EP[5]=193,EP[6]=0,EP[7]=0,xx.setUint16(8,1,!1),xx.setUint16(10,61440,!1),xx.setUint32(12,mP(EP.subarray(0,12)),!1)}const jP=new Uint8Array(0);class RP{constructor(xx,px,gx,Zx){let Px=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,Ux=arguments.length>5?arguments[5]:void 0,bx=arguments.length>6?arguments[6]:void 0;if(this.data=xx,this.type=px,this.timestamp=gx,this.duration=Zx,this.sequenceNumber=Px,xx===jP&&void 0===Ux)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===Ux&&(Ux=xx.byteLength),!(xx instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==px&&"delta"!==px)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(gx))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(Zx)||Zx<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(Px))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(Ux)||Ux<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==bx&&("object"!==typeof bx||!bx))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==bx?.alpha&&!(bx.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==bx?.alphaByteLength&&(!Number.isInteger(bx.alphaByteLength)||bx.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=Ux,this.sideData=bx??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===jP}get microsecondTimestamp(){return Math.trunc(Up*this.timestamp)}get microsecondDuration(){return Math.trunc(Up*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:xx,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(xx,px){if(!(xx instanceof EncodedVideoChunk||xx instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const gx=new Uint8Array(xx.byteLength);return xx.copyTo(gx),new RP(gx,xx.type,xx.timestamp/1e6,(xx.duration??0)/1e6,void 0,void 0,px)}clone(xx){if(void 0!==xx&&("object"!==typeof xx||null===xx))throw new TypeError("options, when provided, must be an object.");if(void 0!==xx?.data&&!(xx.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==xx?.type&&"key"!==xx.type&&"delta"!==xx.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==xx?.timestamp&&!Number.isFinite(xx.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==xx?.duration&&!Number.isFinite(xx.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==xx?.sequenceNumber&&!Number.isFinite(xx.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==xx?.sideData&&("object"!==typeof xx.sideData||null===xx.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new RP(xx?.data??this.data,xx?.type??this.type,xx?.timestamp??this.timestamp,xx?.duration??this.duration,xx?.sequenceNumber??this.sequenceNumber,this.byteLength,xx?.sideData??this.sideData)}}var AP;!function(xx){xx[xx.PCM=1]="PCM",xx[xx.IEEE_FLOAT=3]="IEEE_FLOAT",xx[xx.ALAW=6]="ALAW",xx[xx.MULAW=7]="MULAW",xx[xx.EXTENSIBLE=65534]="EXTENSIBLE"}(AP||(AP={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let xU=-1/0,pU=-1/0,gU=null;"undefined"!==typeof FinalizationRegistry&&(gU=new FinalizationRegistry((xx=>{const px=performance.now();"video"===xx.type?(px-xU>=1e3&&(op._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),xU=px),"undefined"!==typeof VideoFrame&&xx.data instanceof VideoFrame&&xx.data.close()):(px-pU>=1e3&&(op._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),pU=px),"undefined"!==typeof AudioData&&xx.data instanceof AudioData&&xx.data.close())})));const ZU=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(ZU);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class PU{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(xx){}close(){if(this._closingPromise)return;const xx=this._connectedTrack;if(!xx)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===xx.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==xx.output.state&&"finalized"!==xx.output.state&&xx.output._muxer.onTrackClose(xx)})()}async _flushOrWaitForOngoingClose(xx){return this._closingPromise??=(async()=>{await this._flushAndClose(xx),this._closed=!0})()}}class UU extends PU{constructor(xx){if(super(),!ag.includes(xx))throw new TypeError(`Invalid video codec \'${xx}\'. Must be one of: ${ag.join(", ")}.`);this._codec=xx}}const bU=(xx,px)=>{if(xx.metadata.hasOnlyKeyPackets&&"key"!==px.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class FU extends UU{constructor(xx){super(xx)}add(xx,px){if(!(xx instanceof RP))throw new TypeError("packet must be an EncodedPacket.");if(xx.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==px&&(!px||"object"!==typeof px))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),bU(this._connectedTrack,xx),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,xx,px)}}class fU extends PU{constructor(xx){if(super(),!lg.includes(xx))throw new TypeError(`Invalid audio codec \'${xx}\'. Must be one of: ${lg.join(", ")}.`);this._codec=xx}}class zU extends PU{constructor(xx){if(super(),!Ig.includes(xx))throw new TypeError(`Invalid subtitle codec \'${xx}\'. Must be one of: ${Ig.join(", ")}.`);this._codec=xx}}class kU{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((xx=>ag.includes(xx)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((xx=>lg.includes(xx)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((xx=>Ig.includes(xx)))}_codecUnsupportedHint(xx){return""}_isFragmentedIsobmff(){return!1}}class sU extends kU{constructor(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!xx||"object"!==typeof xx)throw new TypeError("options must be an object.");if(void 0!==xx.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(xx.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==xx.minimumFragmentDuration&&(!zp(xx.minimumFragmentDuration)||xx.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==xx.onFtyp&&"function"!==typeof xx.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==xx.onMoov&&"function"!==typeof xx.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==xx.onMdat&&"function"!==typeof xx.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==xx.onMoof&&"function"!==typeof xx.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==xx.metadataFormat&&!["mdir","mdta","udta","auto"].includes(xx.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=xx}getSupportedTrackCounts(){const xx=2**32-1;return{video:{min:0,max:xx},audio:{min:0,max:xx},subtitle:{min:0,max:xx},total:{min:0,max:xx}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(xx){return new SP(xx,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class aU extends sU{constructor(xx){super(xx)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...ag,...Ng,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Ig]}_codecUnsupportedHint(xx){return(new NU).getSupportedCodecs().includes(xx)?" Switching to MOV will grant support for this codec.":""}}class wU extends sU{constructor(xx){super(xx)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...ag,...Ng,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Ig]}}class NU extends sU{constructor(xx){super(xx)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...ag,...lg]}_codecUnsupportedHint(xx){return(new aU).getSupportedCodecs().includes(xx)?" Switching to MP4 will grant support for this codec.":""}}const lU=["video","audio","subtitle"];class IU{constructor(xx,px,gx,Zx,Px){this.id=xx,this.output=px,this.type=gx,this.source=Zx,this.metadata=Px}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(xx){if(!(xx instanceof IU))throw new TypeError("other must be an OutputTrack.");if(this===xx)return!1;const px=sp(this.metadata.group),gx=sp(xx.metadata.group);for(const Zx of px){if(this.type!==xx.type&&gx.some((xx=>Zx===xx)))return!0;if(gx.some((xx=>Zx._pairedGroups.has(xx))))return!0}return!1}}class cU extends IU{constructor(xx,px,gx,Zx){super(xx,px,"video",gx,Zx)}}class vU extends IU{constructor(xx,px,gx,Zx){super(xx,px,"audio",gx,Zx)}}class dU extends IU{constructor(xx,px,gx,Zx){super(xx,px,"subtitle",gx,Zx)}}class YU{constructor(){this._pairedGroups=new Set}pairWith(xx){if(!(xx instanceof YU))throw new TypeError("other must be an OutputTrackGroup.");if(this===xx)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(xx),xx._pairedGroups.add(this)}}const qU=xx=>{if(!xx||"object"!==typeof xx)throw new TypeError("metadata must be an object.");if(void 0!==xx.languageCode&&(px=xx.languageCode,!Pp.test(px)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var px;if(void 0!==xx.name&&"string"!==typeof xx.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==xx.disposition&&(xx=>{if(!xx||"object"!==typeof xx)throw new TypeError("disposition must be an object.");if(void 0!==xx.default&&"boolean"!==typeof xx.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==xx.primary&&"boolean"!==typeof xx.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==xx.forced&&"boolean"!==typeof xx.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==xx.original&&"boolean"!==typeof xx.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==xx.commentary&&"boolean"!==typeof xx.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==xx.hearingImpaired&&"boolean"!==typeof xx.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==xx.visuallyImpaired&&"boolean"!==typeof xx.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(xx.disposition),void 0!==xx.maximumPacketCount&&(!Number.isInteger(xx.maximumPacketCount)||xx.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==xx.bitrate&&(!Number.isFinite(xx.bitrate)||xx.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==xx.averageBitrate&&(!Number.isFinite(xx.averageBitrate)||xx.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==xx.group&&!(xx.group instanceof YU)&&(!Array.isArray(xx.group)||xx.group.some((xx=>!(xx instanceof YU)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class hU extends ap{get target(){const xx="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(xx);const px=this._getRootTarget();if(Fp(px))throw new TypeError(xx);return px}constructor(xx){if(super(),this.state="pending",this.defaultTrackGroup=new YU,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new Rx,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!xx||"object"!==typeof xx)throw new TypeError("options must be an object.");if(!(xx.format instanceof kU))throw new TypeError("options.format must be an OutputFormat.");if(!(xx.target instanceof XP||xx.target instanceof WP))throw new TypeError("options.target must be a Target or a PathedTarget.");if(xx.target instanceof XP&&this._rememberTarget(xx.target),void 0!==xx.initTarget&&!(xx.initTarget instanceof XP)&&"function"!==typeof xx.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==xx.onFinalize&&"function"!==typeof xx.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=xx.format,this.Bs=xx.target,this._onFinalize=xx.onFinalize??null,this._initTarget=xx.initTarget??null,this._initTarget instanceof XP&&this._rememberTarget(this._initTarget),this._muxer=xx.format._createMuxer(this)}_getTargetValidated(xx){Xx(this.Bs instanceof WP);const px=this.Bs.getTarget(xx),gx=xx=>{if(!(xx instanceof XP))throw new TypeError("getTarget must return a Target.");return xx};return Fp(px)?px.then(gx):gx(px)}async _getTarget(xx){Xx(this.Bs instanceof WP);const px=await this._getTargetValidated(xx);return this._emit("target",{target:px,request:xx,isRoot:xx.isRoot}),"canceled"===this.state?await px._close():this._rememberTarget(px),px}_rememberTarget(xx){this._unfinalizedTargets.add(xx),xx.on("finalized",(()=>this._unfinalizedTargets.delete(xx)),{once:!0})}async _getInitTarget(){if(Xx(null!==this._initTarget),this._initTarget instanceof XP)return this._initTarget;const xx=await this._initTarget();return"canceled"===this.state?await xx._close():this._rememberTarget(xx),xx}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.Bs instanceof XP)return this._emit("target",{target:this.Bs,request:null,isRoot:!0}),this._rootTarget=this.Bs,this.Bs;const xx={path:this.Bs.rootPath,isRoot:!0,mimeType:this.format.mimeType},px=this._getTargetValidated(xx),gx=px=>("canceled"===this.state?px._close():this._rememberTarget(px),this._emit("target",{target:px,request:xx,isRoot:!0}),this._rootTarget=px,px);return Fp(px)?this._rootTargetPromise=px.then(gx):gx(px)}_getRootWriter(xx){return this._rootWriterPromise??=(async()=>{const px=await this._getRootTarget(),gx=new eP(px,"boolean"===typeof xx?xx:xx(px));return gx.start(),gx})()}addVideoTrack(xx){let px=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(xx instanceof UU))throw new TypeError("source must be a VideoSource.");if(qU(px),void 0!==px.rotation&&![0,90,180,270].includes(px.rotation))throw new TypeError(`Invalid video rotation: ${px.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==px.flip&&"boolean"!==typeof px.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==px.transformationMatrix&&(!Array.isArray(px.transformationMatrix)||9!==px.transformationMatrix.length||!px.transformationMatrix.every((xx=>Number.isFinite(xx)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==px.frameRate&&(!Number.isFinite(px.frameRate)||px.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${px.frameRate}. Must be a positive number.`);if(void 0!==px.hasOnlyKeyPackets&&"boolean"!==typeof px.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==px.canBeTransparent&&"boolean"!==typeof px.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==px.decoderConfig&&Bg({decoderConfig:px.decoderConfig},xx._codec),void 0!==px.primingPacket){if(!(px.primingPacket instanceof RP))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===px.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const gx={...px};return gx.group??=this.defaultTrackGroup,this._addTrack(new cU(this.tracks.length+1,this,xx,gx))}addAudioTrack(xx){let px=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(xx instanceof fU))throw new TypeError("source must be an AudioSource.");if(qU(px),void 0!==px.decoderConfig&&Xg({decoderConfig:px.decoderConfig},xx._codec),void 0!==px.primingPacket){if(!(px.primingPacket instanceof RP))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===px.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const gx={...px};return gx.group??=this.defaultTrackGroup,this._addTrack(new vU(this.tracks.length+1,this,xx,gx))}addSubtitleTrack(xx){let px=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(xx instanceof zU))throw new TypeError("source must be a SubtitleSource.");qU(px);const gx={...px};return gx.group??=this.defaultTrackGroup,this._addTrack(new dU(this.tracks.length+1,this,xx,gx))}setMetadataTags(xx){if((xx=>{if(!xx||"object"!==typeof xx)throw new TypeError("tags must be an object.");if(void 0!==xx.title&&"string"!==typeof xx.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==xx.description&&"string"!==typeof xx.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==xx.artist&&"string"!==typeof xx.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==xx.album&&"string"!==typeof xx.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==xx.albumArtist&&"string"!==typeof xx.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==xx.trackNumber&&(!Number.isInteger(xx.trackNumber)||xx.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==xx.tracksTotal&&(!Number.isInteger(xx.tracksTotal)||xx.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==xx.discNumber&&(!Number.isInteger(xx.discNumber)||xx.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==xx.discsTotal&&(!Number.isInteger(xx.discsTotal)||xx.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==xx.genre&&"string"!==typeof xx.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==xx.date&&(!(xx.date instanceof Date)||Number.isNaN(xx.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==xx.beatsPerMinute&&(!Number.isInteger(xx.beatsPerMinute)||xx.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==xx.lyrics&&"string"!==typeof xx.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==xx.images){if(!Array.isArray(xx.images))throw new TypeError("tags.images, when provided, must be an array.");for(const px of xx.images){if(!px||"object"!==typeof px)throw new TypeError("Each image in tags.images must be an object.");if(!(px.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof px.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(px.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==xx.comment&&"string"!==typeof xx.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==xx.raw){if(!xx.raw||"object"!==typeof xx.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const px of Object.values(xx.raw))if(null!==px&&"string"!==typeof px&&(!Array.isArray(px)||!px.every((xx=>"string"===typeof xx)))&&!(px instanceof Uint8Array)&&!(px instanceof Np)&&!(px instanceof lp)&&!wp(px))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(xx),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=xx}_addTrack(xx){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(xx.source._connectedTrack)throw new Error("Source is already used for a track.");const px=this.format.getSupportedTrackCounts(),gx=this.tracks.reduce(((px,gx)=>px+(gx.type===xx.type?1:0)),0),Zx=px[xx.type].max;if(gx===Zx)throw new Error(0===Zx?`${this.format._name} does not support ${xx.type} tracks.`:`${this.format._name} does not support more than ${Zx} ${xx.type} track`+(1===Zx?"":"s")+".");const Px=px.total.max;if(this.tracks.length===Px)throw new Error(`${this.format._name} does not support more than ${Px} tracks`+(1===Px?"":"s")+" in total.");if(xx.isVideoTrack()){const px=this.format.getSupportedVideoCodecs();if(0===px.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(xx.source._codec));if(!px.includes(xx.source._codec))throw new Error(`Codec \'${xx.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${px.map((xx=>`\'${xx}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(xx.source._codec))}else if(xx.isAudioTrack()){const px=this.format.getSupportedAudioCodecs();if(0===px.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(xx.source._codec));if(!px.includes(xx.source._codec))throw new Error(`Codec \'${xx.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${px.map((xx=>`\'${xx}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(xx.source._codec))}else if(xx.isSubtitleTrack()){const px=this.format.getSupportedSubtitleCodecs();if(0===px.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(xx.source._codec));if(!px.includes(xx.source._codec))throw new Error(`Codec \'${xx.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${px.map((xx=>`\'${xx}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(xx.source._codec))}return this.tracks.push(xx),xx.source._connectedTrack=xx,xx}hasEnoughTracks(){const xx=this.format.getSupportedTrackCounts();for(const gx of lU){if(this.tracks.reduce(((xx,px)=>xx+(px.type===gx?1:0)),0)<xx[gx].min)return!1}const px=xx.total.min;return!(this.tracks.length<px)}async start(){const xx=this.format.getSupportedTrackCounts();for(const gx of lU){const px=this.tracks.reduce(((xx,px)=>xx+(px.type===gx?1:0)),0),Zx=xx[gx].min;if(px<Zx)throw new Error(Zx===xx[gx].max?`${this.format._name} requires exactly ${Zx} ${gx} track${1===Zx?"":"s"}.`:`${this.format._name} requires at least ${Zx} ${gx} track${1===Zx?"":"s"}.`)}const px=xx.total.min;if(this.tracks.length<px)throw new Error(px===xx.total.max?`${this.format._name} requires exactly ${px} track`+(1===px?"":"s")+".":`${this.format._name} requires at least ${px} track`+(1===px?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(op._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const xx=this._mutex.acquire();try{await this._muxer.start();const xx=this.tracks.map((xx=>xx.source._start()));await Promise.all(xx)}finally{(await xx)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const xx=await this._mutex.acquire();try{const xx=this.tracks.map((xx=>xx.source._flushOrWaitForOngoingClose(!0)));await Promise.all(xx),await Promise.all([...this._unfinalizedTargets].map((xx=>xx._close()))),this._unfinalizedTargets.clear()}finally{xx()}})():void("finalized"===this.state&&op._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(op._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const xx=await this._mutex.acquire();try{const xx=this.tracks.map((xx=>xx.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(xx),await this._muxer.finalize(),this._rootWriterPromise){const xx=await this._rootWriterPromise;xx.finalized||(await xx.flush(),await xx.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(px){throw this.state="canceled",px}finally{await Promise.all([...this._unfinalizedTargets].map((xx=>xx._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),xx()}})()}}class nU{constructor(xx,px,gx,Zx,Px){this.frameDurationS=gx,this.onFragment=Px,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=px,this.lastTimestampUs=px;const Ux=xx=>{this.boxes.push(xx)};this.output=new hU({format:new aU({fastStart:"fragmented",minimumFragmentDuration:Zx,onFtyp:Ux,onMoov:Ux,onMoof:Ux,onMdat:xx=>{Ux(xx),this.fragmentDone()}}),target:new QP}),this.source=new FU(xx),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(xx,px){const gx=new Uint8Array(xx.byteLength);xx.copyTo(gx),this.addData(gx,xx.type,xx.timestamp,px)}addData(xx,px,gx,Zx){const Px=new RP(xx,px,(gx-this.firstTimestampUs)/1e6,this.frameDurationS),Ux=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,gx),this.pending=this.pending.then((()=>(this.addingTimestampUs=gx,this.source.add(Px,Ux?{decoderConfig:Zx}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var xx;const px=oU(this.boxes);this.boxes=[],this.onFragment({bytes:px,endUs:null!==(xx=this.addingTimestampUs)&&void 0!==xx?xx:this.lastTimestampUs+1e6*this.frameDurationS})}}function oU(xx){const px=new Uint8Array(xx.reduce(((xx,px)=>xx+px.byteLength),0));let gx=0;for(const Zx of xx)px.set(Zx,gx),gx+=Zx.byteLength;return px}class LU{constructor(xx,px,gx,Zx){this.plan=xx,this.emit=gx,this.onSlotsLow=Zx,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=px}get partCount(){return this.nextIndex}addFragment(xx){let{bytes:px,endUs:gx}=xx;this.pendingBytes>0&&this.pendingBytes+px.byteLength>this.plan.maxBytes&&this.emitPending();let Zx=0;for(;px.byteLength-Zx>this.plan.maxBytes-this.pendingBytes;){const xx=this.plan.maxBytes-this.pendingBytes;this.hold(px.subarray(Zx,Zx+xx)),Zx+=xx,this.emitPending()}this.hold(px.subarray(Zx)),this.completeUntilUs=gx,gx-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(xx){this.pending.push(xx),this.pendingBytes+=xx.byteLength}emitPending(){var xx;const px=oU(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(xx=this.completeUntilUs)&&void 0!==xx?xx:this.partStartUs,this.emit({index:this.nextIndex++,bytes:px,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class TU{constructor(xx,px,gx,Zx){let Px=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,Ux=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=xx,this.partPlan=px,this.post=gx,this.onSegmentEncoded=Zx,this.journal=Px,this.onMuxFailed=Ux,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(xx){const px=ex()-xx;(px<this.epochOffsetMs||px-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=px)}recordingMs(xx){return xx/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(xx){const px=null===this.segment?0:(xx-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||px>=this.segmentDurationMs))&&(this.pendingCutUs=xx);const gx=this.keyFrameMissed||this.pendingCutUs===xx;return this.cutRequested=!1,this.keyFrameMissed=!1,gx}onChunk(xx,px,gx){if(null!==px&&void 0!==px&&px.decoderConfig&&(this.decoderConfig=px.decoderConfig),null!==this.pendingCutUs&&xx.timestamp>=this.pendingCutUs){if("key"!==xx.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(xx.timestamp,gx),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const Zx=this.segment;if(null===Zx.journalHeader)return Zx.mp4.add(xx,this.decoderConfig),xx.byteLength;const Px=new Uint8Array(xx.byteLength);return xx.copyTo(Px),Zx.mp4.addData(Px,xx.type,xx.timestamp,this.decoderConfig),Zx.chunkTimestampsUs.push(xx.timestamp),Zx.unjournaled.push({recordingId:Zx.journalHeader.recordingId,segmentId:Zx.journalId,index:Zx.chunkCount++,timestampUs:xx.timestamp,key:"key"===xx.type,data:Px}),performance.now()-Zx.lastJournalMs>=250&&this.journalChunks(Zx),xx.byteLength}openSegment(xx,px){const gx=this.nextJournalId++,Zx=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:gx,containerCodec:px.containerCodec,codec:px.codec,width:px.width,height:px.height,fps:px.fps,decoderConfig:this.decoderConfig,firstTimestampUs:xx,epochOffsetMs:this.epochOffsetMs}:null,Px=[],Ux=new LU(this.partPlan,xx,(Ux=>{this.postPart(gx,px,xx,Ux,null===Zx?null:Px)}),(()=>{var xx;(null===(xx=this.segment)||void 0===xx?void 0:xx.journalId)===gx&&this.requestCut()})),bx=this.partPlan.keyframeIntervalMs/1e3*.9,Fx=new nU(px.containerCodec,xx,1/px.fps,bx,(xx=>{Ux.addFragment(xx)}));return this.post({type:"videoSegmentOpened",journalId:gx}),{mp4:Fx,parts:Ux,format:px,journalId:gx,journalHeader:Zx,unjournaled:[],chunkTimestampsUs:Px,chunkCount:0,lastJournalMs:performance.now()}}postPart(xx,px,gx,Zx,Px){const{width:Ux,height:bx,codec:Fx,fps:fx}=px,{startMs:zx}=function(xx,px,gx,Zx){const Px=xx/1e3+gx;return{startMs:Px,endMs:Px+px/1e3+1e3/Zx}}(gx,0,this.epochOffsetMs,fx),{completeUntilUs:kx}=Zx,sx=null===kx?zx:this.recordingMs(kx),ax=Zx.bytes.buffer,wx=null===Px||null===kx?null:function(xx,px){let gx=0,Zx=xx.length;for(;gx<Zx;){const Px=gx+Zx>>1;xx[Px]<px?gx=Px+1:Zx=Px}return gx}(Px,kx);this.post({type:"videoPart",journalId:xx,index:Zx.index,bytes:ax,meta:{startMs:zx,endMs:sx,width:Ux,height:bx,codec:Fx},completeUntilUs:kx,completeUntilIndex:wx},[ax])}journalChunks(xx){const px=xx.journalHeader;null!==this.journal&&null!==px&&0!==xx.unjournaled.length&&(px.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...px},xx.unjournaled),xx.unjournaled=[],xx.lastJournalMs=performance.now())}closeSegment(xx){const px=this.segment;this.segment=null,this.pendingCutUs=null,null!==px&&(xx&&this.onSegmentEncoded(),this.journalChunks(px),this.finishing=this.finishing.then((async()=>{let xx=null;try{await px.mp4.finish()}catch(gx){xx=gx}px.parts.finish(),this.post({type:"videoSegmentClosed",journalId:px.journalId,parts:px.parts.partCount}),null!==xx&&(console.error("Failed to finish a session replay video segment.",xx),this.onMuxFailed(xx instanceof Error?xx.message:String(xx)))})).catch((xx=>{console.error("Failed to close a session replay video segment.",xx)})))}whenFinished(){return this.finishing}}function CU(xx,px){return null!==xx&&px>=xx}class HU{constructor(xx,px,gx,Zx,Px){let Ux=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=xx,this.cssSize=gx,this.post=Zx,this.encoderPreference=Px,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new nx,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new wx(function(xx){const px=sx.map((px=>ax(xx,px)));let gx=px.length-1;for(;gx>0&&px[gx].maxFps===px[gx-1].maxFps&&px[gx].maxMacroblocks===px[gx-1].maxMacroblocks;)gx--;return gx}(xx)),this.limiter=new vx(xx.maxFps),this.captureFps=xx.maxFps,this.segmenter=new TU(xx.segmentDurationMs,px,Zx,(()=>{this.encoderFailures=0}),Ux,(xx=>{this.stopVideo(`Muxer failed: ${xx}`)})),this.still=new Cx(Zx),this.stats=this.emptyStats()}handleFrame(xx,px,gx){const Zx=performance.now();try{this.stats.deliveredFrames++;const Px=xx.timestamp/1e3;if(this.segmenter.noteFrameArrival(Px),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(Px))return void this.stats.droppedForFpsCap++;if(this.still.offer(xx,this.segmenter.recordingMs(xx.timestamp)),null===gx)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(px),this.noteCaptureFps(gx,Zx),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(CU(this.rebuildDueMs,Zx)||CU(this.fpsRebuildDueMs,Zx)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=CU(this.rebuildDueMs,Zx)?null:this.rebuildDueMs,this.fpsRebuildDueMs=CU(this.fpsRebuildDueMs,Zx)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,xx)}finally{xx.close();const px=performance.now()-Zx;this.stats.workerBusyMs+=px,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,px),this.maybePostStats(Zx)}}resize(xx){0!==xx.width&&0!==xx.height&&(this.cssSize=xx,this.scheduleRebuildIfSizeChanged())}updateHealth(xx,px){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const gx=this.quality.getLevelIndex(),Zx=this.levelLimits().maxMacroblocks,Px=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:xx,pingMs:px});if(this.backpressureDropsSinceHealth=0,Px){const{maxFps:xx,maxMacroblocks:px}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:xx,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(xx),this.quality.getLevelIndex()<gx?this.rebuildDueMs=performance.now()+2e3:(null===this.active||px!==Zx||xx<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(xx){return this.hidden=xx,xx?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(xx){this.suspended=!0;const px=this.operations.then(xx).catch((xx=>{console.error("Session replay encoder operation failed.",xx)})).finally((()=>{this.operations===px&&(this.suspended=!1)}));return this.operations=px,px}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var xx;null===(xx=this.active)||void 0===xx||xx.encoder.close(),this.active=null}async drainAndCloseSegment(){const xx=this.active;null===xx||await async function(xx,px){let gx;const Zx=new Promise((xx=>{gx=setTimeout((()=>{xx(!1)}),px)}));try{return await Promise.race([xx.then((()=>!0)),Zx])}finally{clearTimeout(gx)}}(xx.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(xx,"flush timed out")}encode(xx,px){const gx=this.segmenter.needsKeyFrame(px.timestamp)||px.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;gx&&(this.lastKeyframeUs=px.timestamp);const Zx=this.scaleToEncoder(xx,px);try{xx.encoder.encode(Zx,{keyFrame:gx})}catch(Px){return void(Px instanceof DOMException&&("InvalidStateError"===Px.name||"EncodingError"===Px.name)?this.failEncoder(xx,Px.message):++this.refusedFrames>=30?this.failEncoder(xx,`refused 30 frames in a row: ${String(Px)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",Px))}finally{Zx!==px&&Zx.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(xx,px){let gx=px;if(!this.scalerFailed)try{gx=this.scaler.scale(px,xx.size)}catch(Zx){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",Zx)}return gx.displayWidth===xx.size.width&&gx.displayHeight===xx.size.height||(xx.sentMismatchedFrame=!0),gx}onEncoderOutput(xx,px,gx){const Zx=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(xx,px,{containerCodec:gx.candidate.containerCodec,codec:gx.candidate.config.codec,width:gx.size.width,height:gx.size.height,fps:gx.fps}),this.stats.workerBusyMs+=performance.now()-Zx}noteBackingSize(xx){null!==this.backingSize&&Nx(this.backingSize,xx)||(this.backingSize=xx,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(xx,px){this.captureFps=xx,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=px+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(xx){return!Nx(xx.size,this.targetSize())||xx.maxMacroblocks!==this.levelLimits().maxMacroblocks||xx.fps!==this.encodeFps()}targetSize(){var xx;return function(xx,px,gx){const Zx=px.width*px.height<xx.width*xx.height?px:xx;let Px=lx(Math.max(Zx.width,64)),Ux=lx(Math.max(Zx.height,64));if(Ix({width:Px,height:Ux})>gx){const xx=Px,px=Ux;for(Px=lx(Px*Math.sqrt(16*gx*16/(Px*Ux))),Ux=lx(Px*px/xx);Ix({width:Px,height:Ux})>gx;)Px-=2,Ux=lx(Px*px/xx)}return{width:Px,height:Ux}}(this.cssSize,null!==(xx=this.backingSize)&&void 0!==xx?xx:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||Nx(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const xx=performance.now(),px=this.encodeFps(),gx=this.targetSize(),{maxMacroblocks:Zx}=this.levelLimits(),Px=Zx/this.config.maxMacroblocks,Ux=function(xx){const px={width:xx.width,height:xx.height,bitrate:xx.bitrate,framerate:xx.maxFps},gx=[],Zx=[xx.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],Px=xx.preferQualityLatency?hx:qx;for(const Ux of Zx)for(const xx of dx)for(const Zx of Yx)for(const bx of Px)gx.push({config:{...px,codec:xx,hardwareAcceleration:Ux,bitrateMode:Zx,latencyMode:bx,avc:{format:"avc"}},containerCodec:"avc"});return gx.push({config:{...px,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),gx}({...gx,bitrate:Math.round(cx(this.config,gx,Px)*px/this.config.maxFps),maxFps:px,...this.encoderPreference});let bx=null,Fx=0;for(let sx=this.firstViableCandidate;sx<Ux.length&&null===bx;sx++){const xx=await VideoEncoder.isConfigSupported(Ux[sx].config).catch((xx=>(console.warn("VideoEncoder.isConfigSupported threw.",Ux[sx].config,xx),null)));null!==xx&&void 0!==xx&&xx.supported&&(bx=Ux[sx],Fx=sx,this.firstViableCandidate=sx)}if(null===bx)return void this.markUnavailable(`No supported encoder config at ${gx.width}x${gx.height}`);const fx=new VideoEncoder({output:(xx,px)=>{this.onEncoderOutput(xx,px,zx)},error:xx=>{this.failEncoder(zx,xx.message)}}),zx={encoder:fx,candidates:Ux,candidateIndex:Fx,candidate:bx,size:gx,fps:px,maxMacroblocks:Zx,sentMismatchedFrame:!1};this.active=zx,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=CU(this.rebuildDueMs,xx)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{fx.configure(bx.config)}catch(kx){return void this.failEncoder(zx,kx instanceof Error?kx.message:String(kx))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return ax(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(xx,px){console.error("Session replay encoder failed.",xx.candidate.config,px),this.active===xx&&(this.active=null,"closed"!==xx.encoder.state&&xx.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(xx,px,gx){var Zx;let Px=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const Ux=null===(Zx=xx[px])||void 0===Zx?void 0:Zx.config.hardwareAcceleration;if(!("prefer-hardware"===Ux&&gx||"no-preference"!==Ux&&Px))return px+1;for(let bx=px+1;bx<xx.length;bx++)if(xx[bx].config.hardwareAcceleration!==Ux)return bx;return xx.length}(xx.candidates,xx.candidateIndex,xx.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${px}`))}stopVideo(xx){if(this.unavailable)return;const px=this.active;this.active=null,null!==px&&"closed"!==px.encoder.state&&px.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(xx)}markUnavailable(xx){console.warn(`Session replay video stopped: ${xx}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:xx})}))}maybePostStats(xx){var px,gx,Zx,Px;const Ux=xx-this.statsWindowStartMs;if(Ux<5e3)return;const bx=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:Ux,qualityLevel:this.quality.getLevelIndex(),codec:null!==(px=null===bx||void 0===bx?void 0:bx.candidate.config.codec)&&void 0!==px?px:null,hardwareAcceleration:null!==(gx=null===bx||void 0===bx?void 0:bx.candidate.config.hardwareAcceleration)&&void 0!==gx?gx:null,encodeWidth:null!==(Zx=null===bx||void 0===bx?void 0:bx.size.width)&&void 0!==Zx?Zx:0,encodeHeight:null!==(Px=null===bx||void 0===bx?void 0:bx.size.height)&&void 0!==Px?Px:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=xx}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let BU=null,eU=0;function XU(xx){let px=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(xx,{transfer:px})}self.onmessage=xx=>{const px=xx.data;switch(px.type){case"init":BU=new HU(px.videoConfig,px.partPlan,px.cssSize,XU,px.encoderPreference,px.journalRecordingId&&zx.supported?{recordingId:px.journalRecordingId,journal:new zx}:null);break;case"frame":if(null===BU){console.warn("Session replay video worker got a frame before its pipeline started"),px.image.close();break}!function(xx,px,gx,Zx,Px){if(px instanceof VideoFrame)return void xx.handleFrame(px,Zx,Px);let Ux;try{Ux=new VideoFrame(px,{timestamp:gx})}catch(bx){return 0===eU++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",bx),void(30===eU&&xx.stopVideo(`Bitmap frames keep failing: ${bx instanceof Error?bx.message:String(bx)}`))}finally{px.close()}eU=0,xx.handleFrame(Ux,Zx,Px)}(BU,px.image,px.timestampUs,px.xx,px.captureFps);break;case"resize":BU.resize(px.cssSize);break;case"health":BU.updateHealth(px.gameFps,px.pingMs);break;case"hidden":BU.setHidden(px.hidden);break;case"flush":BU.flushSegment();break;case"cut":BU.cutAtNextFrame();break;case"gameJoined":BU.gameJoined()}}})();', "Worker", void 0, gx.p + "sessionReplayVideo.worker.02bf7b56.worker.js")
    }

    function kp(xx) {
      return Math.max(2, 2 * Math.floor(xx / 2))
    }

    function sp(xx) {
      return Math.ceil(xx.width / 16) * Math.ceil(xx.height / 16)
    }
    class ap {
      constructor(xx) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / xx
      }
      setMaxFps(xx) {
        const px = 1e3 / xx;
        this.nextDueMs += px - this.intervalMs, this.intervalMs = px
      }
      shouldKeep(xx) {
        return !(xx < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = xx - this.nextDueMs > this.intervalMs ? xx + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class wp {
      constructor(xx, px, gx) {
        this.budgetMsPerSecond = xx, this.minFps = px, this.smoothedCostMs = gx
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(xx) {
        const px = this.paused ? .5 : .05;
        this.smoothedCostMs += (xx - this.smoothedCostMs) * px
      }
      maxFps(xx) {
        return this.paused ? .1 : Math.min(xx, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class Np {
      static isSupported() {
        const xx = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== xx && "requestFrame" in xx.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(xx, px, gx) {
        this.onFrame = px, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = xx.captureStream(0);
        const Zx = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in Zx ? Zx : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(gx), this.video.requestVideoFrameCallback(this.onVideoFrame)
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
    class lp {
      constructor(xx, px, gx, Zx, Px) {
        this.worker = xx, this.grab = Zx, this.events = Px, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = gx.msPerSecond, this.frameCostFloorMs = gx.frameCostFloorMs, this.budget = new wp(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = px, this.captureFps = this.budgetedFps(), this.frameLimiter = new ap(this.captureFps)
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
          const px = new Np(xx.canvas, (xx => {
            this.onStreamFrame(xx)
          }), (xx => {
            this.stream === px && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${xx instanceof Error?xx.message:String(xx)}`))
          }));
          this.stream = px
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
          px = this.render;
        if (null === px) return;
        const gx = performance.now();
        if (null !== this.pendingGrab) {
          if (gx - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(xx)) return;
        const Zx = {
          startMs: gx,
          timestampUs: Math.round(1e3 * xx),
          xx: {
            width: px.canvas.width,
            height: px.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, Zx) : "bitmap" === this.grab.path ? this.grabBitmap(px.canvas, Zx) : this.grabVideoFrame(px.canvas, Zx)
      }
      requestStreamFrame(xx, px) {
        this.pendingGrab = px;
        try {
          xx.request()
        } catch (gx) {
          return this.pendingGrab = null, void this.grabFailed(gx)
        }
        px.syncMs = performance.now() - px.startMs
      }
      grabVideoFrame(xx, px) {
        let gx;
        try {
          gx = new VideoFrame(xx, {
            timestamp: px.timestampUs
          })
        } catch (Zx) {
          return void this.grabFailed(Zx)
        }
        this.deliver(gx, px), this.recordCost(Math.max(2 * (performance.now() - px.startMs), this.frameCostFloorMs))
      }
      grabBitmap(xx, px) {
        const gx = this.grab.cssSize(),
          Zx = function(xx, px, gx) {
            const Zx = px.width * px.height < xx.width * xx.height ? px : xx;
            let Px = kp(Math.max(Zx.width, 64)),
              Ux = kp(Math.max(Zx.height, 64));
            if (sp({
                width: Px,
                height: Ux
              }) > gx) {
              const xx = Px,
                px = Ux;
              for (Px = kp(Px * Math.sqrt(16 * gx * 16 / (Px * Ux))), Ux = kp(Px * px / xx); sp({
                  width: Px,
                  height: Ux
                }) > gx;) Px -= 2, Ux = kp(Px * px / xx)
            }
            return {
              width: Px,
              height: Ux
            }
          }(0 === gx.width ? px.xx : gx, px.xx, this.grab.maxMacroblocks);
        this.pendingGrab = px, createImageBitmap(xx, {
          resizeWidth: Zx.width,
          resizeHeight: Zx.height,
          resizeQuality: "low"
        }).then((xx => {
          this.pendingGrab === px ? (this.pendingGrab = null, this.deliverMeasured(xx, px)) : xx.close()
        }), (xx => {
          this.pendingGrab === px && (this.pendingGrab = null, this.grabFailed(xx))
        })), px.syncMs = performance.now() - px.startMs
      }
      onStreamFrame(xx) {
        const px = this.pendingGrab;
        if (null === px) return;
        this.pendingGrab = null;
        const gx = performance.now();
        let Zx;
        try {
          Zx = new VideoFrame(xx, {
            timestamp: px.timestampUs
          })
        } catch (Px) {
          return void this.grabFailed(Px)
        }
        px.syncMs += performance.now() - gx, this.deliverMeasured(Zx, px)
      }
      deliverMeasured(xx, px) {
        const gx = performance.now();
        this.deliver(xx, px), this.recordCost(Math.max(px.syncMs + performance.now() - gx, this.frameCostFloorMs))
      }
      deliver(xx, px) {
        const gx = {
          type: "frame",
          image: xx,
          timestampUs: px.timestampUs,
          xx: px.xx,
          captureFps: px.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(gx, [xx])
        } catch (Zx) {
          return xx.close(), void this.grabFailed(Zx)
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
        const px = this.budgetMsPerSecond > 0 && this.budget.paused;
        px !== this.paused && (this.paused = px, this.events.pausedChanged(px, this.budget.averageCostMs), px && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var Ip = gx(1547);
    class cp {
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
        const px = (0, Ip.Q)().gameRender();
        if (null === px || px.canvas === this.canvas) return px;
        const gx = null !== this.canvas;
        return this.canvas = px.canvas, this.observe(px.canvas, null !== (xx = px.contextEvents) && void 0 !== xx ? xx : px.canvas), gx ? this.events.onCanvasSwapped(px) : this.events.onFirstCanvas(px), px
      }
      stop() {
        var xx, px;
        null === (xx = this.resizeObserver) || void 0 === xx || xx.disconnect(), null === (px = this.listeners) || void 0 === px || px.abort()
      }
      observe(xx, px) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: gx
        } = this.listeners;
        px.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: gx
        }), px.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: gx
        });
        const Zx = xx.getBoundingClientRect();
        this.size = {
          width: Math.round(Zx.width),
          height: Math.round(Zx.height)
        }, this.resizeObserver = new ResizeObserver((xx => {
          const px = xx[xx.length - 1].contentRect,
            gx = {
              width: Math.round(px.width),
              height: Math.round(px.height)
            };
          0 !== gx.width && 0 !== gx.height && (this.size = gx, this.events.onResized(gx))
        })), this.resizeObserver.observe(xx)
      }
    }
    const vp = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      dp = 12e4;
    class Yp extends Error {
      constructor(xx, px) {
        super(px), this.reason = xx
      }
    }
    class qp {
      constructor(xx, px, gx, Zx, Px) {
        this.access = xx, this.uploadToken = px, this.transport = gx, this.callbacks = Zx, this.options = Px, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      open(xx, px) {
        this.segments.set(xx, {
          journalId: xx,
          sequence: px,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(xx, px) {
        const gx = this.segments.get(xx);
        if (void 0 !== gx) {
          gx.parts.push(px), gx.bytes += px.bytes.byteLength, !gx.cut && null === gx.totalParts && gx.bytes > this.options.maxHeldBytes / 2 && (gx.cut = !0, this.callbacks.cut());
          for (const xx of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(xx, "byteCap"), this.downUntilMs = this.options.nowMs() + dp
          }
          this.pump()
        }
      }
      close(xx, px) {
        const gx = this.segments.get(xx);
        void 0 !== gx && (gx.totalParts = px, this.pump())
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
        for (const px of this.segments.values()) xx += px.bytes;
        return xx
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let px = this.nextWork(); null !== px; px = this.nextWork()) try {
            await this.advance(px)
          } catch (xx) {
            const gx = xx instanceof Yp ? xx.reason : "unreachable",
              Zx = "unreachable" === gx || "refused" === gx;
            console.warn(`Session replay part joiner failed on video segment ${px.sequence}; uploading ${Zx?"every held segment":"it"} straight to storage.`, xx), "unreachable" === gx && (this.downUntilMs = this.options.nowMs() + dp);
            for (const Px of Zx ? [...this.segments.values()] : [px]) this.handBack(Px, gx)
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
        for (let px = 0; this.owns(xx.journalId); px++) {
          const gx = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: xx.sequence,
            parts: xx.parts.length
          })));
          if (!this.owns(xx.journalId)) return;
          if ("stored" === gx.outcome && gx.stored.parts === xx.parts.length) return this.segments.delete(xx.journalId), void this.callbacks.stored(xx.journalId, xx.sequence, gx.stored);
          if ("missing" !== gx.outcome || px >= 2) throw this.failure(gx);
          for (const px of gx.parts) {
            if (!this.owns(xx.journalId)) return;
            const gx = xx.parts[px];
            if (void 0 === gx) throw new Yp("missing", `the joiner asked for part ${px} of ${xx.parts.length}`);
            this.expectHeld(await this.sendPart(xx, gx))
          }
        }
      }
      sendPart(xx, px) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: xx.sequence,
          index: px.index,
          meta: {
            ...px.meta,
            startMs: Math.round(px.meta.startMs),
            endMs: Math.round(px.meta.endMs)
          },
          completeUntilUs: px.completeUntilUs
        }, px.bytes)))
      }
      expectHeld(xx) {
        if ("buffered" !== xx.outcome) throw this.failure(xx)
      }
      failure(xx) {
        if ("refused" === xx.outcome) return this.refused = !0, new Yp("refused", `refused: ${xx.reason}`);
        const px = "stored" === xx.outcome ? "shortStored" : "missing" === xx.outcome ? "missing" : "closed";
        return new Yp(px, `answered ${xx.outcome}`)
      }
      async request(xx) {
        for (let gx = 1;; gx++) {
          try {
            return await xx()
          } catch (px) {
            if (gx >= 3) throw px
          }
          await this.options.wait(1e3 * 2 ** (gx - 1))
        }
      }
      handBack(xx, px) {
        this.segments.delete(xx.journalId) && (this.stats.handBacks[px]++, this.callbacks.handBack(xx.journalId, xx.sequence, xx.parts, xx.totalParts))
      }
    }
    const hp = Xx.c;
    class np {
      constructor(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = xx, this.uploadToken = px, this.nextTelemetrySequence = gx, this.queuedDomAfter = Zx, this.nowMs = Px, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(xx, px, gx, Zx, Px) {
        const Ux = this.segment(xx, px, gx, Zx);
        if (void 0 === Px) return void this.request(Ux, 0);
        const bx = Px.then((() => {
          this.stopped || this.segments.get(Lp(xx, px)) !== Ux || Ux.requested || this.request(Ux, 0), this.videoDue === bx && (this.videoDue = null)
        }));
        this.videoDue = bx
      }
      async takeDom(xx) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, xx);
        const px = this.dom;
        if ((null === px || void 0 === px ? void 0 : px.sequence) !== xx) return;
        this.dom = null;
        const gx = await px.upload;
        return void 0 !== gx && op(gx, this.nowMs()) ? gx.upload : void 0
      }
      async get(xx, px, gx, Zx, Px) {
        const Ux = this.segment(xx, px, gx, Px),
          bx = Ux.requests.find((xx => Zx >= xx.first && Zx < xx.end));
        if (void 0 === this.valid(Ux, Zx) && void 0 !== bx) {
          const xx = await bx.answer.catch((() => null));
          if (null !== xx && "rejected" in xx) return xx
        }
        let Fx = this.valid(Ux, Zx);
        if (void 0 === Fx) {
          const xx = await this.request(Ux, Zx).answer;
          if ("rejected" in xx) return xx;
          Fx = xx[0]
        }
        return Fx
      }
      takeTelemetry(xx) {
        const px = this.telemetry;
        if ((null === px || void 0 === px ? void 0 : px.sequence) === xx) return this.telemetry = null, op(px.vk, this.nowMs()) ? px.vk.target : void 0
      }
      peek(xx, px, gx) {
        const Zx = this.segments.get(Lp(xx, px));
        return void 0 === Zx ? void 0 : this.valid(Zx, gx)
      }
      expire(xx, px, gx) {
        const Zx = this.segments.get(Lp(xx, px)),
          Px = null === Zx || void 0 === Zx ? void 0 : Zx.vk.get(gx);
        if (void 0 !== Zx && void 0 !== Px)
          for (const [Ux, bx] of Zx.vk) bx.expiresAtMs <= Px.expiresAtMs && Zx.vk.delete(Ux)
      }
      stop() {
        this.stopped = !0
      }
      forget(xx, px) {
        this.segments.delete(Lp(xx, px))
      }
      segment(xx, px, gx, Zx) {
        const Px = Lp(xx, px);
        let Ux = this.segments.get(Px);
        return void 0 === Ux && (Ux = {
          kind: xx,
          sequence: px,
          contentType: gx,
          slots: Zx,
          vk: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(Px, Ux)), Ux
      }
      valid(xx, px) {
        const gx = xx.vk.get(px);
        return void 0 !== gx && op(gx, this.nowMs()) ? gx.target : void 0
      }
      telemetryToAskFor() {
        const xx = this.nextTelemetrySequence(),
          px = this.telemetry;
        return this.telemetryAsked === xx || null !== px && px.sequence === xx && op(px.vk, this.nowMs()) ? null : xx
      }
      domToAskFor() {
        var xx;
        const px = this.queuedDomAfter(this.domTaken);
        return null === px || px.sequence === (null === (xx = this.dom) || void 0 === xx ? void 0 : xx.sequence) ? null : px
      }
      request(xx, px) {
        const gx = px < xx.slots.count ? xx.slots.count : px + 1,
          Zx = this.nowMs();
        xx.requested = !0;
        const Px = "video" === xx.kind ? this.telemetryToAskFor() : null;
        null !== Px && (this.telemetryAsked = Px);
        const Ux = "video" === xx.kind ? this.domToAskFor() : null,
          bx = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: xx.kind,
            sequence: xx.sequence,
            contentType: xx.contentType,
            parts: {
              first: px,
              count: gx - px,
              maxBytes: xx.slots.maxBytes
            },
            ...null === Px ? {} : {
              nextTelemetry: {
                sequence: Px,
                maxBytes: hp
              }
            },
            ...null === Ux ? {} : {
              dom: Ux
            }
          });
        if (null !== Ux) {
          const xx = bx.then((xx => {
            if ("rejected" in xx || void 0 === xx.domUpload) return;
            const {
              expiresInSecs: px,
              ...gx
            } = xx.domUpload;
            return {
              upload: gx,
              expiresAtMs: Zx + 1e3 * px
            }
          }), (() => {
            var xx;
            (null === (xx = this.dom) || void 0 === xx ? void 0 : xx.sequence) === Ux.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: Ux.sequence,
            upload: xx
          }
        }
        const Fx = bx.then((gx => {
            var Ux, bx;
            if ("rejected" in gx) return gx;
            const Fx = Zx + 1e3 * gx.expiresInSecs;
            gx.targets.forEach(((gx, Zx) => {
              xx.vk.set(px + Zx, {
                target: gx,
                expiresAtMs: Fx
              })
            }));
            return null !== Px && Px >= this.nextTelemetrySequence() && (null !== (Ux = null === (bx = this.telemetry) || void 0 === bx ? void 0 : bx.sequence) && void 0 !== Ux ? Ux : -1) <= Px && void 0 !== gx.telemetryTarget && (this.telemetry = {
              sequence: Px,
              vk: {
                target: gx.telemetryTarget,
                expiresAtMs: Fx
              }
            }), gx.targets
          })),
          fx = {
            first: px,
            end: gx,
            answer: Fx
          };
        xx.requests.push(fx);
        const zx = () => {
          xx.requests.splice(xx.requests.indexOf(fx), 1), null !== Px && this.telemetryAsked === Px && (this.telemetryAsked = null)
        };
        return Fx.then(zx, zx), fx
      }
    }

    function op(xx, px) {
      return xx.expiresAtMs - 6e4 > px
    }

    function Lp(xx, px) {
      return `${xx}:${px}`
    }
    const Tp = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function Cp(xx) {
      return new Promise((px => {
        const gx = () => {
            clearTimeout(Zx), window.removeEventListener("online", gx), px()
          },
          Zx = setTimeout(gx, xx);
        window.addEventListener("online", gx)
      }))
    }
    const Hp = ["video", "dom"],
      Bp = "video",
      ep = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      Xp = "an earlier part of its segment was dropped",
      yp = new Set([403, 408, 409, 429]),
      Dp = new Set(["RequestTimeout", "IncompleteBody"]);
    class Jp {
      constructor(xx, px, gx, Zx) {
        this.transport = xx, this.uploadToken = px, this.options = gx, this.callbacks = Zx, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new np(xx, px, (() => {
          var xx;
          return null !== (xx = this.nextSequence.get("telemetry")) && void 0 !== xx ? xx : 0
        }), (xx => {
          const px = this.queue.find((px => "dom" === px.kind && px.sequence > xx));
          return void 0 === px ? null : {
            sequence: px.sequence,
            byteLength: px.bytes.byteLength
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
            kind: px,
            sequence: gx,
            meta: Zx
          } = xx;
          return {
            kind: px,
            sequence: gx,
            meta: Zx
          }
        }))
      }
      openSegment(xx, px, gx, Zx) {
        const Px = this.takeSequence(xx);
        return this.prefetchTargets(xx, Px, px, gx, Zx), Px
      }
      prefetchTargets(xx, px, gx, Zx, Px) {
        this.stopped || this.targets.prefetch(xx, px, gx, Zx, Px)
      }
      peekTarget(xx, px, gx) {
        return this.targets.peek(xx, px, gx)
      }
      closeSegment(xx, px) {
        this.targets.forget(xx, px), xx === Bp && this.brokenSegments.delete(px)
      }
      enqueue(xx) {
        var px, gx, Zx;
        const Px = null !== (px = null !== (gx = null === (Zx = xx.part) || void 0 === Zx ? void 0 : Zx.sequence) && void 0 !== gx ? gx : xx.sequence) && void 0 !== px ? px : null;
        if (this.stopped) return this.callbacks.onDropped(xx, "uploader stopped", Px), null;
        if (null !== Px && xx.kind === Bp && this.brokenSegments.has(Px)) return this.callbacks.onDropped(xx, Xp, Px), null;
        "still" === xx.kind && this.removeQueued(xx.kind);
        const Ux = {
            ...xx,
            sequence: null !== Px && void 0 !== Px ? Px : this.takeSequence(xx.kind)
          },
          bx = this.queue.findIndex(((px, gx) => (gx > 0 || !this.uploadInFlight) && ep[px.kind] > ep[xx.kind]));
        return this.queue.splice(-1 === bx ? this.queue.length : bx, 0, Ux), this.queuedBytes += xx.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(Ux) ? Ux.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const xx of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= xx.bytes.byteLength, this.callbacks.onDropped(xx, "uploader stopped", xx.sequence)
      }
      takeSequence(xx) {
        var px;
        const gx = null !== (px = this.nextSequence.get(xx)) && void 0 !== px ? px : 0;
        return this.nextSequence.set(xx, gx + 1), gx
      }
      removeQueued(xx) {
        for (let px = this.queue.length - 1; px >= (this.uploadInFlight ? 1 : 0); px--)
          if (this.queue[px].kind === xx) {
            const [xx] = this.queue.splice(px, 1);
            this.queuedBytes -= xx.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const xx of Hp)
          for (const px of [!1, !0])
            for (let gx = this.uploadInFlight ? 1 : 0; gx < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const Zx = this.queue[gx];
              if (Zx.kind !== xx || !0 === Zx.dropLast && !px) {
                gx++;
                continue
              }
              const [Px] = this.queue.splice(gx, 1);
              this.queuedBytes -= Px.bytes.byteLength, this.callbacks.onDropped(Px, "backlog over cap", Px.sequence), this.segmentBroken(Px)
            }
      }
      segmentBroken(xx) {
        if (void 0 !== xx.part && xx.kind === Bp) {
          this.brokenSegments.add(xx.sequence);
          for (let px = this.queue.length - 1; px >= (this.uploadInFlight ? 1 : 0); px--) {
            const gx = this.queue[px];
            gx.kind === Bp && void 0 !== gx.part && gx.sequence === xx.sequence && (this.queue.splice(px, 1), this.queuedBytes -= gx.bytes.byteLength, this.callbacks.onDropped(gx, Xp, gx.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const xx = this.queue[0];
            this.uploadInFlight = !0;
            const px = await this.upload(xx);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= xx.bytes.byteLength, "uploaded" !== px.type ? (this.callbacks.onDropped(xx, px.reason, xx.sequence), this.segmentBroken(xx), "refused" !== px.type || this.stopped || "telemetry" !== xx.kind || (console.warn(`Session replay uploads refused (${px.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(px.reason))) : this.callbacks.onUploaded(xx, xx.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(xx) {
        let px = null,
          gx = 0;
        for (let Px = 1;; Px++) {
          try {
            if (null === px) {
              const gx = await this.requestTarget(xx);
              if ("rejected" in gx) {
                if (!gx.retryable) return {
                  type: "refused",
                  reason: gx.reason
                };
                throw new Error(`rejected for now: ${gx.reason}`)
              }
              px = gx
            }
            try {
              "put" === px.type ? await this.transport.put(px.url, xx.bytes, xx.contentType, px.ifNoneMatch) : await this.transport.post(px.target, xx.bytes, xx.contentType)
            } catch (Zx) {
              if (Zx instanceof Ax.d && null !== Zx.status && Zx.status < 500 && !yp.has(Zx.status) && (null === Zx.storageCode || !Dp.has(Zx.storageCode))) return console.warn(`Session replay ${xx.kind} segment ${xx.sequence} refused by storage:`, Zx), {
                type: "dropped",
                reason: Zx.message
              };
              throw Zx
            }
            return {
              type: "uploaded"
            }
          } catch (Zx) {
            const Px = Zx instanceof Error ? Zx.message : String(Zx),
              Ux = void 0 === xx.part ? "" : ` part ${xx.part.index}`;
            if (console.warn(`Session replay ${xx.kind} segment ${xx.sequence}${Ux} upload failed:`, Zx), Zx instanceof Ax.d && (403 === Zx.status && (px = null, void 0 !== xx.part && this.targets.expire(xx.kind, xx.sequence, xx.part.index)), ++gx >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: Px
            }
          }
          const Ux = Math.min(3e4, this.options.baseBackoffMs * 2 ** (Px - 1));
          if (await this.options.wait(Ux * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(xx) {
        const {
          part: px
        } = xx;
        if (void 0 !== px) {
          const gx = await this.targets.get(xx.kind, xx.sequence, xx.contentType, px.index, px.slots);
          return "rejected" in gx ? gx : {
            type: "post",
            target: gx
          }
        }
        const gx = "dom" === xx.kind ? await this.targets.takeDom(xx.sequence) : void 0;
        if (void 0 !== gx) return {
          type: "put",
          url: gx.uploadUrl,
          ifNoneMatch: gx.ifNoneMatch
        };
        const Zx = "telemetry" === xx.kind && xx.bytes.byteLength <= hp ? this.targets.takeTelemetry(xx.sequence) : void 0;
        if (void 0 !== Zx) return {
          type: "post",
          target: Zx
        };
        const Px = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: xx.kind,
          sequence: xx.sequence,
          contentType: xx.contentType,
          byteLength: xx.bytes.byteLength
        });
        return "rejected" in Px ? Px : {
          type: "put",
          url: Px.uploadUrl,
          ifNoneMatch: Px.ifNoneMatch
        }
      }
    }
    class Qp {
      constructor(xx, px, gx, Zx, Px) {
        let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = xx, this.slots = px, this.manifest = gx, this.journal = Zx, this.cut = Px, this.joiner = Ux, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(xx, px) {
        switch (xx.type) {
          case "videoSegmentOpened": {
            var gx, Zx;
            if (null !== (gx = this.joiner) && void 0 !== gx && gx.accepting) {
              var Px;
              const px = this.uploader.takeSequence("video");
              this.joiner.open(xx.journalId, px), this.openJournalId = xx.journalId, null === (Px = this.journal) || void 0 === Px || Px.videoQueued(xx.journalId, px);
              break
            }
            const Ux = this.uploader.openSegment("video", "video/mp4", this.slots, px);
            this.segments.set(xx.journalId, {
              sequence: Ux,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = xx.journalId, null === (Zx = this.journal) || void 0 === Zx || Zx.videoQueued(xx.journalId, Ux);
            break
          }
          case "videoPart": {
            var Ux;
            if (null !== (Ux = this.joiner) && void 0 !== Ux && Ux.owns(xx.journalId)) {
              const {
                index: px,
                bytes: gx,
                meta: Zx,
                completeUntilUs: Px,
                completeUntilIndex: Ux
              } = xx;
              this.joiner.addPart(xx.journalId, {
                index: px,
                bytes: gx,
                meta: Zx,
                completeUntilUs: Px,
                completeUntilIndex: Ux
              });
              break
            }
            const px = this.segments.get(xx.journalId);
            void 0 !== px && this.enqueuePart(xx.journalId, px.sequence, xx);
            break
          }
          case "videoSegmentClosed": {
            var bx;
            if (null !== (bx = this.joiner) && void 0 !== bx && bx.owns(xx.journalId)) {
              var Fx;
              if (this.openJournalId === xx.journalId && (this.openJournalId = null), xx.parts > 0) this.joiner.close(xx.journalId, xx.parts);
              else this.joiner.forget(xx.journalId), null === (Fx = this.journal) || void 0 === Fx || Fx.videoSettled(xx.journalId);
              break
            }
            const px = this.segments.get(xx.journalId);
            if (void 0 === px) break;
            px.totalParts = xx.parts, this.openJournalId === xx.journalId && (this.openJournalId = null), this.maybeDone(xx.journalId, px);
            break
          }
        }
      }
      joinedStored(xx, px, gx) {
        this.manifest.setVideoSegment(px, gx.meta, null), this.storedWhole.set(px, xx)
      }
      joinedHandedBack(xx, px, gx, Zx) {
        const Px = {
          sequence: px,
          settledParts: 0,
          totalParts: Zx,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(xx, Px), this.uploader.prefetchTargets("video", px, "video/mp4", this.slots);
        for (const Ux of gx) this.enqueuePart(xx, px, Ux)
      }
      enqueuePart(xx, px, gx) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: gx.bytes,
          meta: {
            type: "video",
            meta: gx.meta,
            journalId: xx,
            index: gx.index,
            completeUntilUs: gx.completeUntilUs,
            completeUntilIndex: gx.completeUntilIndex
          },
          part: {
            sequence: px,
            index: gx.index,
            slots: this.slots
          }
        })
      }
      landed(xx, px) {
        if (null !== xx.completeUntilUs && xx.meta.endMs > xx.meta.startMs) {
          var gx, Zx;
          const Px = this.segments.get(xx.journalId);
          void 0 !== Px && (Px.landedParts = xx.index + 1), this.manifest.setVideoSegment(px, xx.meta, xx.index + 1), null === (gx = this.journal) || void 0 === gx || gx.videoPartLanded(xx.journalId, {
            partsLanded: xx.index + 1,
            completeUntilUs: xx.completeUntilUs,
            meta: xx.meta
          }, null !== (Zx = xx.completeUntilIndex) && void 0 !== Zx ? Zx : 0)
        }
        this.settled(xx)
      }
      dropped(xx) {
        this.settled(xx), xx.journalId === this.openJournalId && xx.journalId !== this.cutJournalId && (this.cutJournalId = xx.journalId, this.cut())
      }
      listed(xx, px) {
        if (null !== px)
          for (const [Zx, Px] of this.segments) Px.sequence === xx && (Px.listedParts = Math.max(Px.listedParts, px), this.maybeDone(Zx, Px));
        else {
          const px = this.storedWhole.get(xx);
          var gx;
          void 0 !== px && (this.storedWhole.delete(xx), null === (gx = this.journal) || void 0 === gx || gx.videoSettled(px))
        }
      }
      settled(xx) {
        const px = this.segments.get(xx.journalId);
        void 0 !== px && (px.settledParts++, this.maybeDone(xx.journalId, px))
      }
      maybeDone(xx, px) {
        if (null === px.totalParts || px.settledParts < px.totalParts) return;
        const gx = px.listedParts >= px.landedParts;
        var Zx, Px;
        px.uploaded || (px.uploaded = !0, this.uploader.closeSegment("video", px.sequence), gx || null === (Zx = this.journal) || void 0 === Zx || Zx.videoUploaded(xx));
        gx && (this.segments.delete(xx), null === (Px = this.journal) || void 0 === Px || Px.videoSettled(xx))
      }
    }
    var Kp = gx(5113),
      Wp = gx(6312);
    class tp {
      constructor(xx, px) {
        this.deps = xx, this.videoStatus = px, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new cp({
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
        } catch (px) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", px), this.videoUnavailable(`video couldn't start: ${px instanceof Error?px.message:String(px)}`)
        }
      }
      startVideo(xx, px) {
        var gx, Zx, Px;
        const Ux = new zp,
          bx = (0, Tx.p)(px),
          Fx = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          fx = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => zx), Fx),
          zx = new Qp(this.deps.uploader, bx, this.deps.manifest, this.deps.journal, Fx, fx);
        Ux.onmessage = xx => {
          this.onWorkerMessage(xx.data, zx)
        }, Ux.onerror = xx => {
          console.error("Session replay video worker error.", xx.message), this.worker === Ux && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${xx.message||"it didn't load"}`))
        }, this.worker = Ux, this.uploads = zx, this.joiner = fx, this.deps.debug.joiner = null !== (gx = null === fx || void 0 === fx ? void 0 : fx.stats) && void 0 !== gx ? gx : null, this.videoStarted = !0, this.deps.stills.start();
        const kx = (0, Vx.getOperatingSystem)(),
          sx = (0, Ox.c)();
        this.postToWorker({
          type: "init",
          videoConfig: px,
          partPlan: {
            ...bx,
            partDurationMs: px.partDurationMs,
            keyframeIntervalMs: px.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: px.softwareEncoderPlatforms.includes(kx),
            preferQualityLatency: "ios" === kx
          },
          journalRecordingId: null !== (Zx = null === (Px = this.deps.journal) || void 0 === Px ? void 0 : Px.recordingId) && void 0 !== Zx ? Zx : null
        });
        const ax = function(xx, px, gx, Zx) {
          const Px = Zx && xx.streamGrabEngines.includes(gx) ? "stream" : xx.videoFrameGrabPlatforms.includes(px) ? "videoFrame" : "bitmap";
          return {
            path: Px,
            frameCostFloorMs: Math.max(xx.captureFrameCostFloorMs, "stream" === Px ? 2.5 : 0, "ios" === px ? 3.5 : 0)
          }
        }(px, kx, sx, Np.isSupported() && !xx.renderer.endsWith("webgpu"));
        this.capture = new lp(Ux, px.maxFps, {
          msPerSecond: px.captureBudgetMsPerSecond,
          frameCostFloorMs: ax.frameCostFloorMs
        }, {
          path: ax.path,
          maxMacroblocks: px.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: xx => {
            this.endVideo(), this.videoStopped("stopped_error", xx)
          },
          pausedChanged: Wp.i
        }), this.capture.start(xx)
      }
      createJoiner(xx, px, gx) {
        return new qp(xx, this.deps.recording.uploadToken, new pp(xx.url), {
          stored: (xx, gx, Zx) => {
            px().joinedStored(xx, gx, Zx), this.deps.pageExit.segmentLanded()
          },
          handBack: (xx, gx, Zx, Px) => {
            px().joinedHandedBack(xx, gx, Zx, Px)
          },
          cut: gx
        }, {
          wait: Cp,
          nowMs: Date.now,
          maxHeldBytes: vp[this.deps.platformType]
        })
      }
      onWorkerMessage(xx, px) {
        var gx, Zx, Px, Ux;
        switch (xx.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            px.onWorkerMessage(xx, "videoSegmentOpened" === xx.type ? null === (gx = this.deps.dom()) || void 0 === gx ? void 0 : gx.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(xx, document.hidden);
            break;
          case "stats":
            Px = this.deps.debug, Ux = xx.stats, Px.workerStats.push(Ux), Px.workerStats.length > 120 && Px.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(xx.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = xx.level, null === (Zx = this.capture) || void 0 === Zx || Zx.setMaxFps(xx.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, Hx.b)(),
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
        var px, gx;
        null === (px = this.capture) || void 0 === px || px.stop(), this.capture = null, null === (gx = this.worker) || void 0 === gx || gx.terminate(), this.worker = null, this.videoStopped("stopped_error", xx)
      }
      videoStopped(xx, px) {
        "recorded" !== this.videoStatus || this.deps.isStopped() || (this.deps.debug.videoUnavailableReason = px, "stopped_error" === xx && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(xx, px))
      }
      setVideoStatus(xx, px) {
        this.videoStatus = xx, (0, Kp.i)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, Wp.j)(xx, px)
      }
      maybeLogStats(xx) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const px = Math.round(1e3 * xx.encodedFrames / xx.windowMs);
        console.warn(`Session replay stats: ${px} fps encoded, ${xx.encodeWidth}x${xx.encodeHeight} ${xx.hardwareAcceleration}`)
      }
      onCellular() {
        "recorded" === this.videoStatus && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var xx;
        null === (xx = this.capture) || void 0 === xx || xx.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const px = this.worker;
        this.worker = null, setTimeout((() => {
          null === px || void 0 === px || px.terminate()
        }), 15e3)
      }
      postToWorker(xx) {
        var px;
        null === (px = this.worker) || void 0 === px || px.postMessage(xx)
      }
    }
    const Op = 3 * Xx.c / 4,
      Vp = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var Mp = gx(43657);
    const Gp = {
        count: 1,
        maxBytes: Tx.k
      },
      Sp = "image/jpeg";
    class ip {
      constructor(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Xx.d;
        this.uploader = xx, this.manifest = px, this.relay = gx, this.keepalive = Zx, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(xx, px) {
        let {
          bytes: gx,
          small: Zx,
          atMs: Px
        } = xx;
        const Ux = gx.byteLength <= Gp.maxBytes ? gx : Zx;
        null !== Ux && (this.latest = {
          bytes: Ux,
          small: Zx,
          atMs: Px
        }, px && this.upload())
      }
      upload() {
        var xx, px;
        const gx = this.latest;
        if (this.stopped || null === gx || gx.atMs <= (null !== (xx = null === (px = this.queued) || void 0 === px ? void 0 : px.atMs) && void 0 !== xx ? xx : -1 / 0)) return;
        const Zx = this.takeSequence();
        this.queued = {
          atMs: gx.atMs,
          sequence: Zx
        }, this.uploader.enqueue({
          kind: "still",
          contentType: Sp,
          bytes: gx.bytes,
          meta: {
            type: "still",
            atMs: gx.atMs,
            sequence: Zx
          },
          part: {
            sequence: Zx,
            index: 0,
            slots: Gp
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
        var xx, px, gx, Zx;
        const Px = this.latest;
        if (this.stopped || null === Px || Px.atMs <= (null !== (xx = null === (px = this.manifest.contents.still) || void 0 === px ? void 0 : px.atMs) && void 0 !== xx ? xx : -1 / 0)) return;
        const Ux = (null === (gx = this.queued) || void 0 === gx ? void 0 : gx.atMs) === Px.atMs ? this.queued : null;
        if (null !== Ux && this.keepalive.isInFlight(Sp)) return void this.manifest.setStill(Px.atMs, Ux.sequence);
        const bx = null !== (Zx = null === Ux || void 0 === Ux ? void 0 : Ux.sequence) && void 0 !== Zx ? Zx : this.nextSequence,
          Fx = this.uploader.peekTarget("still", bx, 0);
        if (void 0 !== Fx)
          for (const fx of [Px.bytes, Px.small])
            if (null !== fx && this.sendBeacon(Fx, fx)) return null === Ux && this.takeSequence(), void this.manifest.setStill(Px.atMs, bx)
      }
      sendBeacon(xx, px) {
        var gx, Zx;
        const Px = null !== (gx = null === (Zx = this.relay) || void 0 === Zx ? void 0 : Zx.beacon({
          method: "POST",
          url: xx.url,
          fields: xx.fields
        }, px, Sp, this.keepalive)) && void 0 !== gx ? gx : null;
        if (null !== Px) return Px;
        const {
          form: Ux,
          byteLength: bx
        } = (0, Mp.i)(xx, px, Sp);
        return this.keepalive.sendUploadBeacon(xx.url, Ux, bx)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const xx = this.nextSequence++;
        return this.prefetchNext(), xx
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, Sp, Gp)
      }
    }
    var rp = gx(6323),
      mp = gx(43661),
      Ep = gx(43666),
      jp = gx(43673),
      Rp = gx(8596),
      Ap = gx(8598);

    function xg(xx) {
      return 50 * Math.floor(xx / 50)
    }
    class pg {
      constructor() {
        this.writer = new Rp.c((0, Hx.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(xx, px, gx) {
        null !== xx && (this.setActionBits(xx.getActionBits(), (0, Hx.b)()), this.setPointerLocked(xx.isPointerLocked(), (0, Hx.b)()), this.unsubscribers.push(xx.onKey(((xx, px, Zx, Px, Ux, bx) => {
          const Fx = (0, Ap.f)(xx);
          Ux || !gx ? this.writer.writeKey(xg(bx), Fx, px, Zx, Px) : 0 !== Fx && null === (0, Ap.j)(xx) && this.writer.writeKey(xg(bx), 0, px, Zx, Px)
        })), xx.onActions(((xx, px) => {
          this.setActionBits(xx, px)
        })), xx.onPointerLock(((xx, px) => {
          this.setPointerLocked(xx, px)
        })))), this.unsubscribers.push((0, Ip.H)((() => {
          const xx = (0, Ip.f)();
          this.writer.writeFrame((0, Hx.b)() - xx, xx), this.framesSinceFpsSample++, px()
        })))
      }
      writeState(xx, px) {
        this.writer.writeState((0, Hx.b)(), {
          backingWidth: xx.canvas.width,
          backingHeight: xx.canvas.height,
          cssWidth: xx.cssWidth,
          cssHeight: xx.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: xx.renderer,
          pingMs: xx.pingMs,
          hidden: px,
          qualityLevel: xx.qualityLevel
        })
      }
      writeEvent(xx) {
        this.writer.writeEvent((0, Hx.b)(), xx)
      }
      sampleFps() {
        const xx = performance.now(),
          px = xx - this.lastFpsSampleMs,
          gx = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = xx, this.framesSinceFpsSample = 0, 0 === gx || px <= 0 ? null : 1e3 * gx / px
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const xx = this.writer.chunkStartMs,
          px = (0, Hx.b)(),
          gx = this.writer.takeChunk(px);
        return 0 !== this.actionBits && this.writer.writeActions(px, this.actionBits), this.pointerLocked && this.writer.writeEvent(px, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: gx,
          startMs: xx,
          endMs: px
        }
      }
      stop() {
        for (const xx of this.unsubscribers) xx();
        this.unsubscribers = []
      }
      setPointerLocked(xx, px) {
        xx !== this.pointerLocked && (this.pointerLocked = xx, this.writer.writeEvent(px, xx ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(xx, px) {
        xx !== this.actionBits && (this.actionBits = xx, this.writer.writeActions(xg(px), xx))
      }
    }
    var gg = gx(6336),
      Zg = gx(43680);
    class Pg {
      constructor(xx, px) {
        var gx;
        this.recording = xx, this.telemetry = new pg, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const Zx = px.dryRun ? null : null !== (gx = xx.partJoiner) && void 0 !== gx ? gx : null,
          Px = null === Zx ? null : (0, Rx.e)(gp(Zx)),
          bx = px.dryRun ? new Mp.c : new Mp.e((0, ex.c)().segmentUploadUrl, {
            relay: Px
          }),
          Fx = px.dryRun ? function(xx) {
            var px, gx, Zx, Px;
            const bx = Ux[xx],
              Fx = ix("replayLowMemoryFps");
            return {
              ...bx,
              maxFps: null !== (px = ix("replayMaxFps")) && void 0 !== px ? px : bx.maxFps,
              maxMacroblocks: null !== (gx = ix("replayMaxMacroblocks")) && void 0 !== gx ? gx : bx.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (Zx = ix("replayCaptureBudgetMs")) && void 0 !== Zx ? Zx : bx.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (Px = ix("replayCaptureCostFloorMs")) && void 0 !== Px ? Px : bx.captureFrameCostFloorMs,
              softwareEncoderPlatforms: rx("replayEncoder", "software", "hardware", bx.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: rx("replayGrab", "videoFrame", "bitmap", bx.videoFrameGrabPlatforms),
              streamGrabEngines: mx(bx.streamGrabEngines),
              lowMemoryVideo: null === Fx ? bx.lowMemoryVideo : {
                ...bx.lowMemoryVideo,
                maxFps: Fx
              }
            }
          }(px.platformType) : xx.videoConfig && (zx = xx.videoConfig, kx = px.platformType, {
            ...Ux[kx],
            ...zx
          });
        var zx, kx;
        const sx = (0, gg.d)(Fx);
        this.videoConfig = Fx && (0, gg.h)(Fx), (0, Kp.i)("recorded" === sx ? "video" : "dom_only", xx), this.manifest = new Kx(xx.recordingId, xx.uploadToken, !px.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: xx.expiresAtMs - 6e4,
          onSend: xx => {
            var px;
            null === (px = this.journal) || void 0 === px || px.manifestSent(xx)
          },
          onListed: xx => {
            let {
              list: px,
              value: gx
            } = xx;
            var Zx, Px;
            if ("videoSegments" === px) null === (Zx = this.video.uploads) || void 0 === Zx || Zx.listed(gx.sequence, null !== (Px = gx.parts) && void 0 !== Px ? Px : null);
            else if ("telemetrySegments" === px) {
              var Ux;
              null === (Ux = this.journal) || void 0 === Ux || Ux.telemetrySettled(gx.sequence)
            } else {
              var bx;
              null === (bx = this.journal) || void 0 === bx || bx.domSettled(gx.sequence)
            }
          }
        }), !px.dryRun && jp.b.supported && (this.journal = new Up(new jp.b, xx, this.manifest.contents, (0, ex.c)())), this.debug = function() {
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
        }(), this.uploader = new Jp(bx, xx.uploadToken, {
          ...Tp,
          maxBacklogBytes: Vp[px.platformType],
          wait: Cp
        }, {
          onUploaded: (xx, px) => {
            var gx;
            this.debug.uploadedBytesByKind[xx.kind] = (null !== (gx = this.debug.uploadedBytesByKind[xx.kind]) && void 0 !== gx ? gx : 0) + xx.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(xx.meta, px, xx.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (xx, px, gx) => {
            var Zx;
            if (console.warn(`Session replay dropped a ${xx.kind} segment: ${px}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === xx.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Zx = this.video.uploads) || void 0 === Zx || Zx.dropped(xx.meta);
            else if ("still" === xx.meta.type) this.stills.dropped(xx.meta);
            else if ("telemetry" === xx.meta.type && null !== gx) {
              var Px;
              null === (Px = this.journal) || void 0 === Px || Px.telemetrySettled(gx)
            } else if ("dom" === xx.meta.type && null !== gx) {
              var Ux;
              null === (Ux = this.journal) || void 0 === Ux || Ux.domSettled(gx)
            }
          },
          onStopped: xx => {
            this.stop(`uploads refused: ${xx}`)
          }
        }), this.stills = new ip(this.uploader, this.manifest, Px), this.pageExit = new bp({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var xx, px;
            null === (xx = this.dom) || void 0 === xx || xx.cut(), null === (px = this.dom) || void 0 === px || px.cutAfterNextBatch()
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
        }), this.video = new tp({
          recording: xx,
          videoConfig: this.videoConfig,
          joinerAccess: Zx,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: px.dryRun ? {
            logStats: !0 === Gx.e.getItem("replayLogStats")
          } : ux,
          platformType: px.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, sx);
        const ax = px.dryRun ? function() {
          var xx;
          const px = null !== (xx = (0, Sx.g)() ? Mx.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== xx ? xx : Gx.e.getItem("replayPostHogHost");
          return "string" === typeof px && px.length > 0 ? {
            apiHost: px,
            projectApiKey: "dry-run"
          } : null
        }() : xx.posthog;
        if (this.ownFpsMonitor = null === ax ? new Zg.c({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, fx.m.subscribe("sessionReplayLowFps", (xx => {
            let {
              low: px
            } = xx;
            this.isStopped || this.onLowFps(px)
          })), fx.m.subscribe("sessionReplayStayProgress", (xx => {
            !this.isStopped && this.manifest.updateCurrentStay(xx) && this.manifest.sendSoon()
          })), fx.m.subscribe("sessionReplayGameQuit", (xx => {
            let {
              reasons: px,
              gameName: gx
            } = xx;
            px.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(gx) && this.pageExit.sendManifest()
          })), null !== px.currentGame && (this.listStay(px.currentGame), fx.m.Ak("sessionReplayStayOpened", px.currentGame.gameNameWithVariation)), this.start(xx.expiresAtMs), this.dom = null, null !== ax) {
          const gx = new ox(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: xx => this.isStopped || this.pageExit.isHiding || document.hidden && !xx
          }, this.journal, new Lx.b, px.dryRun ? null : new tx(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = gx, (0, Wp.d)({
            recording: xx,
            posthog: ax,
            videoStatus: this.video.videoStatus,
            dryRun: px.dryRun,
            timelineJournal: this.journal,
            onDomBatch: xx => {
              gx.add(xx)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var xx, px;
        return null !== (xx = null === (px = this.videoConfig) || void 0 === px ? void 0 : px.manifestIntervalMs) && void 0 !== xx ? xx : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(xx) {
        const {
          lobbyName: px,
          ...gx
        } = xx;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === px ? gx : {
          ...gx,
          lobbyName: px
        })
      }
      gameJoined(xx) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(xx), fx.m.Ak("sessionReplayStayOpened", xx.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(xx, px) {
        this.isStopped || (this.manifest.addCreatorGrant(xx, px), this.manifest.send())
      }
      onLowFps(xx) {
        this.lowFpsOpen = xx, xx && this.manifest.flagCurrentGame("lowFps")
      }
      start(xx) {
        const px = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var xx;
          this.flushTelemetry(), null === (xx = this.dom) || void 0 === xx || xx.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, xx - Date.now() - 6e4))), this.pageExit.listen(px), this.telemetry.attach((0, Ep.c)(), (() => {
          var xx;
          null === (xx = this.video.capture) || void 0 === xx || xx.onAfterRender()
        }), (0, bx.z)(this.recording));
        for (const gx of ["error", "unhandledrejection"]) window.addEventListener(gx, (xx => {
          (0, mp.d)(xx) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: px
        });
        (0, gg.g)((() => {
          this.video.onCellular()
        }), px), null !== this.journal && (0, rp.d)(px)
      }
      stop(xx) {
        var px, gx;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${xx}`), this.debug.stoppedReason = xx, this.lifetime.abort();
          for (const xx of this.timers) clearTimeout(xx);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, Wp.m)(), this.telemetry.stop(), this.flushTelemetry(), null === (px = this.dom) || void 0 === px || px.cut(), null === (gx = this.dom) || void 0 === gx || gx.close(), this.video.endVideo(), this.manifest.send(), (0, Kp.i)("events_only", this.recording)
        }
      }
      onStateTick() {
        var xx, px;
        const gx = this.video.canvasWatch.check();
        if (null === gx) return;
        const {
          cssSize: Zx
        } = this.video.canvasWatch, Px = Fx.c.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (xx = gx.backing) && void 0 !== xx ? xx : gx.canvas,
          cssWidth: Zx.width,
          cssHeight: Zx.height,
          renderer: gx.renderer,
          pingMs: Px,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= Op && this.flushTelemetry();
        const Ux = this.telemetry.sampleFps(),
          bx = document.hidden ? null : Ux;
        if (null === (px = this.ownFpsMonitor) || void 0 === px || px.addSample(bx, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: bx,
            pingMs: Px
          }), null !== this.video.capture) {
          const {
            averageMs: xx,
            fps: px,
            grabPath: gx
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: xx,
            budgetFps: px,
            grabPath: gx
          }
        }
      }
      onSegmentUploaded(xx, px, gx) {
        var Zx;
        if ("video" === xx.type) null === (Zx = this.video.uploads) || void 0 === Zx || Zx.landed(xx, px);
        else if ("still" === xx.type) this.stills.landed(xx);
        else if ("dom" === xx.type) {
          var Px;
          null === (Px = this.journal) || void 0 === Px || Px.domLanded(px, xx.chunk), this.manifest.addDomSegment({
            sequence: px,
            ...xx.chunk
          })
        } else {
          var Ux;
          null === (Ux = this.journal) || void 0 === Ux || Ux.telemetryLanded(px, gx, xx.startMs, xx.endMs), this.manifest.addTelemetrySegment(px, xx.startMs, xx.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: xx,
          startMs: px,
          endMs: gx
        } = this.telemetry.takeChunk(), Zx = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: xx,
          meta: {
            type: "telemetry",
            startMs: px,
            endMs: gx
          }
        });
        var Px;
        null !== Zx && (null === (Px = this.journal) || void 0 === Px || Px.telemetryQueued(Zx, xx, px, gx));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  36923: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx,
      d: () => Px,
      e: () => Fx,
      h: () => Ux,
      l: () => bx
    });
    const Zx = 4194304,
      Px = 16777216,
      Ux = 25,
      bx = 4096,
      Fx = 8192
  },
  36916: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux,
      f: () => fx,
      g: () => Px,
      i: () => Fx,
      k: () => bx,
      n: () => kx,
      o: () => zx,
      p: () => sx
    });
    var Zx = gx(36923);
    const Px = "/v1/part",
      Ux = "/v1/finish",
      bx = "/v1/release",
      Fx = "/v1/relay",
      fx = Zx.b,
      zx = 6e4,
      kx = 15e3;

    function sx(xx) {
      return Math.ceil(xx / 16384 * 1e3)
    }
  },
  8596: (xx, px, gx) => {
    gx.d(px, {
      c: () => Tx,
      e: () => Cx
    });
    var Zx = gx(8598);
    const Px = 827609666,
      Ux = 2,
      bx = 1,
      Fx = 13,
      fx = 1,
      zx = 2,
      kx = 3,
      sx = 4,
      ax = 5,
      wx = 7,
      Nx = 19,
      lx = 6,
      Ix = 7,
      cx = 7,
      vx = 1,
      dx = 2,
      Yx = 4,
      qx = 65535,
      hx = 10,
      nx = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      ox = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function Lx(xx) {
      return Math.max(0, Math.min(qx, Math.round(xx)))
    }
    class Tx {
      constructor(xx) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(xx)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - Fx
      }
      writeFrame(xx, px) {
        this.reserve(wx);
        const gx = this.view,
          Zx = this.length;
        gx.setUint8(Zx, fx), gx.setUint32(Zx + 1, this.timeUnits(xx), !0), gx.setUint16(Zx + 5, Lx(100 * px), !0), this.length += wx
      }
      writeState(xx, px) {
        this.reserve(Nx);
        const gx = this.view,
          Zx = this.length;
        gx.setUint8(Zx, zx), gx.setUint32(Zx + 1, this.timeUnits(xx), !0), gx.setUint16(Zx + 5, Lx(px.backingWidth), !0), gx.setUint16(Zx + 7, Lx(px.backingHeight), !0), gx.setUint16(Zx + 9, Lx(px.cssWidth), !0), gx.setUint16(Zx + 11, Lx(px.cssHeight), !0), gx.setUint16(Zx + 13, Lx(100 * px.devicePixelRatio), !0), gx.setUint8(Zx + 15, nx.indexOf(px.renderer)), gx.setUint16(Zx + 16, null === px.pingMs ? qx : Lx(Math.min(px.pingMs, qx - 1)), !0), gx.setUint8(Zx + 18, (px.hidden ? 1 : 0) | (7 & px.qualityLevel) << 1), this.length += Nx
      }
      writeEvent(xx, px) {
        this.reserve(lx);
        const gx = this.length;
        this.view.setUint8(gx, kx), this.view.setUint32(gx + 1, this.timeUnits(xx), !0), this.view.setUint8(gx + 5, ox.indexOf(px)), this.length += lx
      }
      writeActions(xx, px) {
        this.reserve(Ix);
        const gx = this.length;
        this.view.setUint8(gx, sx), this.view.setUint32(gx + 1, this.timeUnits(xx), !0), this.view.setUint16(gx + 5, px, !0), this.length += Ix
      }
      writeKey(xx, px, gx, Zx, Px) {
        this.reserve(cx);
        const Ux = this.length;
        this.view.setUint8(Ux, ax), this.view.setUint32(Ux + 1, this.timeUnits(xx), !0), this.view.setUint8(Ux + 5, px), this.view.setUint8(Ux + 6, (gx ? vx : 0) | (Zx ? dx : 0) | (Px ? Yx : 0)), this.length += cx
      }
      takeChunk(xx) {
        const px = this.buffer.slice(0, this.length);
        return this.startChunk(xx), px
      }
      startChunk(xx) {
        this.baseEpochMs = xx, this.view.setUint32(0, Px, !0), this.view.setUint8(4, Ux), this.view.setFloat64(5, xx, !0), this.length = Fx
      }
      timeUnits(xx) {
        return Math.max(0, Math.round((xx - this.baseEpochMs) * hx))
      }
      reserve(xx) {
        if (this.length + xx <= this.buffer.byteLength) return;
        const px = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(px).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = px, this.view = new DataView(px)
      }
    }

    function Cx(xx) {
      const px = new DataView(xx),
        gx = xx.byteLength < Fx ? 0 : px.getUint8(4);
      if (gx < bx || gx > Ux || px.getUint32(0, !0) !== Px) throw new Error(`Not a version ${bx}-${Ux} replay telemetry chunk`);
      const Lx = px.getFloat64(5, !0),
        Tx = {
          baseEpochMs: Lx,
          inputRecorded: gx >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        Cx = xx => Lx + px.getUint32(xx, !0) / hx;
      let Hx = Fx;
      for (; Hx < xx.byteLength;) {
        const xx = px.getUint8(Hx);
        if (xx === fx) Tx.frames.push({
          atMs: Cx(Hx + 1),
          cpuFrameMs: px.getUint16(Hx + 5, !0) / 100
        }), Hx += wx;
        else if (xx === zx) {
          var Bx;
          const xx = px.getUint16(Hx + 16, !0),
            gx = px.getUint8(Hx + 18);
          Tx.states.push({
            atMs: Cx(Hx + 1),
            backingWidth: px.getUint16(Hx + 5, !0),
            backingHeight: px.getUint16(Hx + 7, !0),
            cssWidth: px.getUint16(Hx + 9, !0),
            cssHeight: px.getUint16(Hx + 11, !0),
            devicePixelRatio: px.getUint16(Hx + 13, !0) / 100,
            renderer: null !== (Bx = nx[px.getUint8(Hx + 15)]) && void 0 !== Bx ? Bx : "unknown",
            pingMs: xx === qx ? null : xx,
            hidden: 1 === (1 & gx),
            qualityLevel: gx >> 1 & 7
          }), Hx += Nx
        } else if (xx === kx) {
          var ex;
          Tx.events.push({
            atMs: Cx(Hx + 1),
            event: null !== (ex = ox[px.getUint8(Hx + 5)]) && void 0 !== ex ? ex : "none"
          }), Hx += lx
        } else if (xx === sx && Tx.inputRecorded) Tx.actions.push({
          atMs: Cx(Hx + 1),
          bits: px.getUint16(Hx + 5, !0)
        }), Hx += Ix;
        else {
          if (xx !== ax || !Tx.inputRecorded) throw new Error(`Unknown replay telemetry record type ${xx} at byte ${Hx}`);
          {
            var Xx;
            const xx = px.getUint8(Hx + 6);
            Tx.keys.push({
              atMs: Cx(Hx + 1),
              code: null !== (Xx = Zx.d[px.getUint8(Hx + 5)]) && void 0 !== Xx ? Xx : Zx.d[0],
              down: 0 !== (xx & vx),
              bound: 0 !== (xx & dx),
              inPlay: 0 !== (xx & Yx)
            }), Hx += cx
          }
        }
      }
      return Tx
    }
  },
  39163: xx => {
    xx.exports = function(xx, px, gx, Zx) {
      var Px = self || window;
      try {
        try {
          var Ux;
          try {
            Ux = new Px.Blob([xx])
          } catch (zx) {
            (Ux = new(Px.BlobBuilder || Px.WebKitBlobBuilder || Px.MozBlobBuilder || Px.MSBlobBuilder)).append(xx), Ux = Ux.getBlob()
          }
          var bx = Px.URL || Px.webkitURL,
            Fx = bx.createObjectURL(Ux),
            fx = new Px[px](Fx, gx);
          return bx.revokeObjectURL(Fx), fx
        } catch (zx) {
          return new Px[px]("data:application/javascript,".concat(encodeURIComponent(xx)), gx)
        }
      } catch (zx) {
        if (!Zx) throw Error("Inline worker is not supported");
        return new Px[px](Zx, gx)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);