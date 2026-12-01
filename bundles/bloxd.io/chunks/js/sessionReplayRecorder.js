export const id = 67;
export const ids = [67];
export const modules = {
  42233: (rr, Lr, tr) => {
    function pr() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function sr(rr) {
      return rr instanceof Uint8Array && (!pr() || !Buffer.isBuffer(rr))
    }

    function Kr(rr) {
      return rr instanceof ArrayBuffer
    }

    function Cr(rr) {
      return !!pr() && Buffer.isBuffer(rr)
    }
    var br = tr(42236).b,
      kr = tr(42244).d,
      Sr = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Lr.d = function(rr) {
      if (!sr(rr) && !Kr(rr) && !Cr(rr)) throw new TypeError(Sr);
      var Lr = !1,
        tr = !1;
      sr(rr) ? Lr = !0 : Kr(rr) && (tr = !0, rr = new Uint8Array(rr));
      var pr, br, Rr, Nr = new kr(rr),
        yr = Nr.maxCompressedLength();
      if (Lr ? (pr = new Uint8Array(yr), Rr = Nr.compressToBuffer(pr)) : tr ? (pr = new ArrayBuffer(yr), br = new Uint8Array(pr), Rr = Nr.compressToBuffer(br)) : (pr = Buffer.alloc(yr), Rr = Nr.compressToBuffer(pr)), !pr.slice) {
        var qr = new Uint8Array(Array.prototype.slice.call(pr, 0, Rr));
        if (Lr) return qr;
        if (tr) return qr.buffer;
        throw new Error("Not implemented")
      }
      return pr.slice(0, Rr)
    }
  },
  42244: (rr, Lr) => {
    var tr = new Array(15);

    function pr(rr, Lr) {
      return 506832829 * rr >>> Lr
    }

    function sr(rr, Lr) {
      return rr[Lr] + (rr[Lr + 1] << 8) + (rr[Lr + 2] << 16) + (rr[Lr + 3] << 24)
    }

    function Kr(rr, Lr, tr) {
      return rr[Lr] === rr[tr] && rr[Lr + 1] === rr[tr + 1] && rr[Lr + 2] === rr[tr + 2] && rr[Lr + 3] === rr[tr + 3]
    }

    function Cr(rr, Lr, tr, pr, sr) {
      return tr <= 60 ? (pr[sr] = tr - 1 << 2, sr += 1) : tr < 256 ? (pr[sr] = 240, pr[sr + 1] = tr - 1, sr += 2) : (pr[sr] = 244, pr[sr + 1] = tr - 1 & 255, pr[sr + 2] = tr - 1 >>> 8, sr += 3),
        function(rr, Lr, tr, pr, sr) {
          var Kr;
          for (Kr = 0; Kr < sr; Kr++) tr[pr + Kr] = rr[Lr + Kr]
        }(rr, Lr, pr, sr, tr), sr + tr
    }

    function br(rr, Lr, tr, pr) {
      return pr < 12 && tr < 2048 ? (rr[Lr] = 1 + (pr - 4 << 2) + (tr >>> 8 << 5), rr[Lr + 1] = 255 & tr, Lr + 2) : (rr[Lr] = 2 + (pr - 1 << 2), rr[Lr + 1] = 255 & tr, rr[Lr + 2] = tr >>> 8, Lr + 3)
    }

    function kr(rr, Lr, tr, pr) {
      for (; pr >= 68;) Lr = br(rr, Lr, tr, 64), pr -= 64;
      return pr > 64 && (Lr = br(rr, Lr, tr, 60), pr -= 60), br(rr, Lr, tr, pr)
    }

    function Sr(rr, Lr, br, Sr, Rr) {
      for (var Nr = 1; 1 << Nr <= br && Nr <= 14;) Nr += 1;
      var yr = 32 - (Nr -= 1);
      "undefined" === typeof tr[Nr] && (tr[Nr] = new Uint16Array(1 << Nr));
      var qr, Br = tr[Nr];
      for (qr = 0; qr < Br.length; qr++) Br[qr] = 0;
      var ar, er, Zr, vr, wr, xr, jr, gr, cr, lr, fr = Lr + br,
        ur = Lr,
        Hr = Lr,
        Er = !0;
      if (br >= 15)
        for (ar = fr - 15, Zr = pr(sr(rr, Lr += 1), yr); Er;) {
          xr = 32, vr = Lr;
          do {
            if (er = Zr, jr = xr >>> 5, xr += 1, vr = (Lr = vr) + jr, Lr > ar) {
              Er = !1;
              break
            }
            Zr = pr(sr(rr, vr), yr), wr = ur + Br[er], Br[er] = Lr - ur
          } while (!Kr(rr, Lr, wr));
          if (!Er) break;
          Rr = Cr(rr, Hr, Lr - Hr, Sr, Rr);
          do {
            for (gr = Lr, cr = 4; Lr + cr < fr && rr[Lr + cr] === rr[wr + cr];) cr += 1;
            if (Lr += cr, Rr = kr(Sr, Rr, gr - wr, cr), Hr = Lr, Lr >= ar) {
              Er = !1;
              break
            }
            Br[pr(sr(rr, Lr - 1), yr)] = Lr - 1 - ur, wr = ur + Br[lr = pr(sr(rr, Lr), yr)], Br[lr] = Lr - ur
          } while (Kr(rr, Lr, wr));
          if (!Er) break;
          Zr = pr(sr(rr, Lr += 1), yr)
        }
      return Hr < fr && (Rr = Cr(rr, Hr, fr - Hr, Sr, Rr)), Rr
    }

    function Rr(rr) {
      this.array = rr
    }
    Rr.prototype.maxCompressedLength = function() {
      var rr = this.array.length;
      return 32 + rr + Math.floor(rr / 6)
    }, Rr.prototype.compressToBuffer = function(rr) {
      var Lr, tr = this.array,
        pr = tr.length,
        sr = 0,
        Kr = 0;
      for (Kr = function(rr, Lr, tr) {
          do {
            Lr[tr] = 127 & rr, (rr >>>= 7) > 0 && (Lr[tr] += 128), tr += 1
          } while (rr > 0);
          return tr
        }(pr, rr, Kr); sr < pr;) Kr = Sr(tr, sr, Lr = Math.min(pr - sr, 65536), rr, Kr), sr += Lr;
      return Kr
    }, Lr.d = Rr
  },
  42236: (rr, Lr) => {
    var tr = [0, 255, 65535, 16777215, 4294967295];

    function pr(rr, Lr, tr, pr, sr) {
      var Kr;
      for (Kr = 0; Kr < sr; Kr++) tr[pr + Kr] = rr[Lr + Kr]
    }

    function sr(rr, Lr, tr, pr) {
      var sr;
      for (sr = 0; sr < pr; sr++) rr[Lr + sr] = rr[Lr - tr + sr]
    }

    function Kr(rr) {
      this.array = rr, this.pos = 0
    }
    Kr.prototype.readUncompressedLength = function() {
      for (var rr, Lr, tr = 0, pr = 0; pr < 32 && this.pos < this.array.length;) {
        if (rr = this.array[this.pos], this.pos += 1, (Lr = 127 & rr) << pr >>> pr !== Lr) return -1;
        if (tr |= Lr << pr, rr < 128) return tr;
        pr += 7
      }
      return -1
    }, Kr.prototype.uncompressToBuffer = function(rr) {
      for (var Lr, Kr, Cr, br, kr = this.array, Sr = kr.length, Rr = this.pos, Nr = 0; Rr < kr.length;)
        if (Lr = kr[Rr], Rr += 1, 0 === (3 & Lr)) {
          if ((Kr = 1 + (Lr >>> 2)) > 60) {
            if (Rr + 3 >= Sr) return !1;
            Cr = Kr - 60, Kr = 1 + ((Kr = kr[Rr] + (kr[Rr + 1] << 8) + (kr[Rr + 2] << 16) + (kr[Rr + 3] << 24)) & tr[Cr]), Rr += Cr
          }
          if (Rr + Kr > Sr) return !1;
          pr(kr, Rr, rr, Nr, Kr), Rr += Kr, Nr += Kr
        } else {
          switch (3 & Lr) {
            case 1:
              Kr = 4 + (Lr >>> 2 & 7), br = kr[Rr] + (Lr >>> 5 << 8), Rr += 1;
              break;
            case 2:
              if (Rr + 1 >= Sr) return !1;
              Kr = 1 + (Lr >>> 2), br = kr[Rr] + (kr[Rr + 1] << 8), Rr += 2;
              break;
            case 3:
              if (Rr + 3 >= Sr) return !1;
              Kr = 1 + (Lr >>> 2), br = kr[Rr] + (kr[Rr + 1] << 8) + (kr[Rr + 2] << 16) + (kr[Rr + 3] << 24), Rr += 4
          }
          if (0 === br || br > Nr) return !1;
          sr(rr, Nr, br, Kr), Nr += Kr
        } return !0
    }, Lr.b = Kr
  },
  42226: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      SessionReplayRecorder: () => pt
    });
    const pr = {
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
      sr = {
        ...pr,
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
      Kr = {
        desktop: pr,
        mobile: sr,
        tablet: sr
      };
    var Cr = tr(4133),
      br = tr(33),
      kr = tr(35930),
      Sr = tr(4959);
    const Rr = [2, 4, 9, 3],
      Nr = Sr.e,
      yr = [Nr.MouseInteraction, Nr.MouseMove, Nr.TouchMove],
      qr = [Nr.MouseMove, Nr.MouseInteraction, Nr.Scroll, Nr.ViewportResize, Nr.Input, Nr.TouchMove, Nr.MediaInteraction, Nr.Drag],
      Br = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function ar(rr) {
      if ("object" !== typeof rr || null === rr || Array.isArray(rr)) return !1;
      const Lr = rr.timestamp;
      return "number" === typeof Lr && Lr > 0 && Lr <= 864e13
    }

    function er(rr) {
      var Lr;
      return rr.type === Sr.d.IncrementalSnapshot ? null === (Lr = rr.data) || void 0 === Lr ? void 0 : Lr.source : void 0
    }
    class Zr {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(rr) {
        this.eventCount++;
        const Lr = er(rr);
        this.timestamps.push(rr.timestamp), this.active.push(function(rr) {
          var Lr;
          return qr.includes(er(rr)) || rr.type === Sr.d.Custom && (null === (Lr = rr.data) || void 0 === Lr ? void 0 : Lr.tag) === Sr.m.active
        }(rr));
        const tr = function(rr) {
          var Lr;
          const tr = rr.data;
          if (rr.type === Sr.d.Custom && "$json_ld" === (null === tr || void 0 === tr ? void 0 : tr.tag)) return;
          const pr = "string" === typeof(null === tr || void 0 === tr ? void 0 : tr.href) ? tr.href.trim() : void 0,
            sr = "string" === typeof(null === tr || void 0 === tr || null === (Lr = tr.payload) || void 0 === Lr ? void 0 : Lr.href) ? tr.payload.href.trim() : void 0;
          return pr || sr || void 0
        }(rr);
        tr && this.addUrl(tr), Lr === Nr.MouseInteraction && Rr.includes(rr.data.type) && this.clickCount++, Lr === Nr.Input && this.keypressCount++, yr.includes(Lr) && this.mouseActivityCount++;
        const pr = rr.data;
        if (rr.type === Sr.d.Plugin && "rrweb/console@1" === (null === pr || void 0 === pr ? void 0 : pr.plugin)) {
          var sr;
          const rr = Br.get(null === (sr = pr.payload) || void 0 === sr ? void 0 : sr.level);
          "warn" === rr ? this.consoleWarnCount++ : "error" === rr ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(rr) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: rr,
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
      addUrl(rr) {
        const Lr = rr.slice(0, kr.m);
        this.firstUrl ??= Lr, this.urls.size < kr.j && !this.urls.has(Lr) && this.urlsLength + Lr.length <= kr.f && (this.urls.add(Lr), this.urlsLength += Lr.length)
      }
      activeMs() {
        var rr;
        const Lr = this.timestamps.map(((rr, Lr) => Lr)).sort(((rr, Lr) => this.timestamps[rr] - this.timestamps[Lr]));
        let tr = 0,
          pr = null,
          sr = 0;
        for (const Cr of Lr) {
          const rr = this.timestamps[Cr],
            Lr = this.active[Cr],
            br = !pr || Lr && !pr.isActive || pr.isActive && sr + 5e3 < rr;
          var Kr;
          if (sr = Lr ? rr : sr, br) null !== (Kr = pr) && void 0 !== Kr && Kr.isActive && (tr += Math.max(1, pr.end - pr.start)), pr = {
            start: rr,
            end: rr,
            isActive: Lr
          };
          else pr.end = rr
        }
        return null !== (rr = pr) && void 0 !== rr && rr.isActive && (tr += Math.max(1, pr.end - pr.start)), Math.floor(tr)
      }
    }
    const vr = kr.d / 3;
    class wr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = rr, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Zr, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get iN() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(rr) {
        const Lr = rr.events.filter(ar),
          tr = Lr.map((Lr => JSON.stringify([rr.windowId, Lr]) + "\n"));
        if (0 === tr.length) return [];
        const pr = [],
          sr = tr.reduce(((rr, Lr) => rr + Lr.length), 0);
        !this.iN && this.chars + sr > this.chunkChars && pr.push(this.finish());
        let Kr = !1;
        return Lr.forEach(((rr, Lr) => {
          const sr = tr[Lr];
          !this.iN && this.chars + sr.length > this.chunkChars && (pr.push(this.finish()), Kr = !1), Kr || (this.counter.addMessage(), Kr = !0), this.counter.addEvent(rr), this.lines.push(sr), this.chars += sr.length, this.startMs = Math.min(this.startMs, rr.timestamp), this.endMs = Math.max(this.endMs, rr.timestamp), this.holdsSnapshot ||= rr.type === Sr.d.FullSnapshot || rr.type === Sr.d.Meta
        })), pr.filter((rr => null !== rr))
      }
      finish() {
        if (this.iN) return null;
        const {
          startMs: rr,
          endMs: Lr,
          counter: tr,
          holdsSnapshot: pr,
          chunkIndex: sr,
          tailedChars: Kr
        } = this, Cr = {
          text: this.lines.join(""),
          startMs: rr,
          endMs: Lr,
          counter: tr,
          holdsSnapshot: pr,
          chunkIndex: sr,
          tailedChars: Kr
        };
        return this.reset(), Cr
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > vr) return null;
        const rr = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, rr
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Zr, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function xr(rr) {
      let {
        text: Lr
      } = rr;
      return Lr.length <= vr
    }

    function jr(rr) {
      const {
        text: Lr,
        startMs: tr,
        endMs: pr,
        counter: sr,
        chunkIndex: Kr,
        tailedChars: Cr
      } = rr;
      return Cr !== Lr.length && xr(rr) ? {
        chunkIndex: Kr,
        fromChar: Cr,
        text: Lr.slice(Cr),
        startMs: tr,
        endMs: pr,
        summary: sr.finish(0)
      } : null
    }

    function gr(rr, Lr) {
      let {
        startMs: tr,
        endMs: pr,
        counter: sr,
        holdsSnapshot: Kr
      } = rr, {
        bytes: Cr,
        inflatedBytes: br
      } = Lr;
      return Cr.byteLength > kr.b || br > kr.d ? (console.warn(`Session replay: dropped a ${br}-byte page recording chunk, over the size limits`), null) : {
        bytes: Cr,
        startMs: tr,
        endMs: pr,
        summary: sr.finish(br),
        holdsSnapshot: Kr
      }
    }
    var cr = tr(42229);
    class lr {
      constructor(rr, Lr, tr, pr, sr) {
        this.uploader = rr, this.timing = Lr, this.journal = tr, this.packer = pr, this.exit = sr, this.writer = new wr, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(rr) {
        this.pack(this.writer.add(rr)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const Lr = this.journal;
        null === Lr || null !== this.tailTimer || this.writer.iN || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const rr = this.writer.takeTail();
          null !== rr && Lr.domTail(rr)
        }), 3e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const rr = this.writer.finish();
        this.pack(null === rr ? [] : [rr])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.iN) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const rr = this.packing[this.packing.length - 1];
        return void 0 !== rr ? new Promise((Lr => {
          const tr = rr.onQueued;
          rr.onQueued = () => {
            null === tr || void 0 === tr || tr(), Lr()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(rr) {
        const Lr = rr.filter((rr => {
            const Lr = function(rr) {
              let {
                text: Lr
              } = rr;
              return Lr.length <= kr.d || (console.warn(`Session replay: dropped a page recording chunk of ${Lr.length} characters, over the size limits`), !1)
            }(rr);
            var tr;
            Lr || (null === (tr = this.journal) || void 0 === tr || tr.domTailDropped(rr.chunkIndex));
            return Lr
          })),
          tr = this.journalWorks() && Lr.every((rr => xr(rr))) && this.packing.every((rr => rr.journalled));
        if (this.timing.packsNow(tr)) {
          for (const rr of Lr) this.packing.push({
            text: rr,
            packed: null,
            journalled: this.tailHolds(rr)
          });
          for (const rr of [...this.packing]) this.packHere(rr);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const pr of Lr) {
          const rr = null === this.journal ? null : jr(pr);
          null !== rr && this.journal.domTail(rr);
          const Lr = {
            text: pr,
            packed: null,
            journalled: this.tailHolds(pr)
          };
          this.packing.push(Lr), this.packer.pack(pr.text).then((rr => {
            Lr.packed = rr, this.queuePacked()
          }), (() => {
            this.packHere(Lr), this.queuePacked()
          }))
        }
      }
      packHere(rr) {
        const Lr = this.packing.indexOf(rr);
        if (!(Lr < 0)) try {
          rr.packed ??= (0, cr.e)(rr.text.text)
        } catch (sr) {
          var tr, pr;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", sr), this.packing.splice(Lr, 1), null === (tr = this.journal) || void 0 === tr || tr.domTailDropped(rr.text.chunkIndex), null === (pr = rr.onQueued) || void 0 === pr || pr.call(rr)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(rr) {
        return this.journalWorks() && xr(rr)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: rr,
            packed: Lr,
            onQueued: tr
          } = this.packing.shift();
          this.enqueue(rr.chunkIndex, gr(rr, Lr)), null === tr || void 0 === tr || tr()
        }
      }
      enqueue(rr, Lr) {
        var tr, pr;
        if (null === Lr) return void(null === (pr = this.journal) || void 0 === pr || pr.domTailDropped(rr));
        const {
          startMs: sr,
          endMs: Kr,
          summary: Cr,
          holdsSnapshot: br
        } = Lr, kr = Lr.bytes.buffer, Sr = {
          startMs: sr,
          endMs: Kr,
          byteLength: kr.byteLength,
          summary: Cr
        }, Rr = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: kr,
          meta: {
            type: "dom",
            chunk: Sr
          },
          dropLast: br
        };
        if (null !== (tr = this.exit) && void 0 !== tr && tr.takes(kr.byteLength)) return void this.exit.send(Rr, rr);
        const Nr = this.uploader.enqueue(Rr);
        var yr, qr;
        null === Nr ? null === (yr = this.journal) || void 0 === yr || yr.domTailDropped(rr) : null === (qr = this.journal) || void 0 === qr || qr.domQueued(Nr, kr, Sr, rr)
      }
    }
    var fr = tr(42246),
      ur = tr(42268),
      Hr = tr(4766),
      Er = tr(42252),
      Yr = tr(7772),
      Fr = tr(42261),
      ir = tr(42271),
      nr = tr(42275),
      Dr = tr(42277);

    function Tr() {
      return (0, Fr.c)().manifestUrl
    }
    const Jr = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class Wr {
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = Lr, this.sendEnabled = tr, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...Jr,
          ...pr
        };
        const sr = Math.round((0, Er.c)());
        this.manifest = {
          recordingId: rr,
          startedAtMs: sr,
          endedAtMs: sr,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(rr, Lr, tr) {
        const pr = {
            sequence: rr,
            ...Lr,
            startMs: Math.round(Lr.startMs),
            endMs: Math.round(Lr.endMs),
            ...null === tr ? {} : {
              parts: tr
            }
          },
          sr = this.manifest.videoSegments.findIndex((Lr => Lr.sequence === rr)); - 1 === sr ? this.manifest.videoSegments.push(pr) : this.manifest.videoSegments[sr] = pr, this.sendSoon()
      }
      setStill(rr, Lr) {
        var tr, pr;
        rr > (null !== (tr = null === (pr = this.manifest.still) || void 0 === pr ? void 0 : pr.atMs) && void 0 !== tr ? tr : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(rr),
          sequence: Lr
        }, this.sendSoon())
      }
      addTelemetrySegment(rr, Lr, tr) {
        this.manifest.telemetrySegments.push({
          sequence: rr,
          startMs: Math.round(Lr),
          endMs: Math.round(tr)
        }), this.sendSoon()
      }
      addDomSegment(rr) {
        this.pendingDom.add(rr), this.sendSoon(2e3)
      }
      addCreatorGrant(rr, Lr) {
        this.creatorGrants.set(rr, Lr)
      }
      gameJoined(rr) {
        this.gameLeft(), this.manifest.games.push({
          ...rr,
          joinedAtMs: Math.round((0, Er.c)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(rr) {
        const Lr = this.manifest.games.at(-1);
        return !(!Lr || (null === rr ? null !== Lr.leftAtMs : Lr.gameNameWithVariation !== rr)) && (Lr.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(rr) {
        const Lr = this.manifest.games.at(-1);
        Lr && null === Lr.leftAtMs && (Lr[rr] = !0)
      }
      updateCurrentStay(rr) {
        var Lr, tr, pr;
        const sr = this.manifest.games.at(-1);
        if (!sr || null !== sr.leftAtMs) return !1;
        const Kr = (0, Yr.o)(sr.furthestStep, rr.furthestStep),
          Cr = Math.max(null !== (Lr = sr.unboundKeyPresses) && void 0 !== Lr ? Lr : 0, null !== (tr = rr.unboundKeyPresses) && void 0 !== tr ? tr : 0);
        return (Kr !== sr.furthestStep || Cr !== (null !== (pr = sr.unboundKeyPresses) && void 0 !== pr ? pr : 0)) && (void 0 !== Kr && (sr.furthestStep = Kr), Cr > 0 && (sr.unboundKeyPresses = Cr), !0)
      }
      gameLeft() {
        const rr = this.manifest.games.at(-1);
        rr && null === rr.leftAtMs && (rr.leftAtMs = Math.round((0, Er.c)()))
      }
      sendSoon() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(rr, (() => []))
      }
      sendShortly(rr) {
        this.schedule(1e3, rr)
      }
      send() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var Lr;
        if (this.sending) return void(this.queuedSend = Pr(null !== (Lr = this.queuedSend) && void 0 !== Lr ? Lr : [], rr));
        const tr = this.prepareSend(rr);
        null !== tr && (this.sending = !0, this.postInTurn(tr).then((rr => {
          this.sending = !1, this.retries = "retryLater" === rr ? this.retries + 1 : 0;
          const Lr = this.queuedSend;
          null !== Lr ? (this.queuedSend = null, this.send(Lr)) : "retryLater" === rr && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: tr
          }
          of null !== (Lr = this.prepareSend(rr)) && void 0 !== Lr ? Lr : []) {
          var Lr;
          ir.h.sendBeacon(Tr(), JSON.stringify(tr)) || (0, nr.d)(Tr(), tr)
        }
      }
      async postInTurn(rr) {
        for (const {
            request: Lr,
            items: tr
          }
          of rr) {
          const rr = await (0, nr.d)(Tr(), Lr);
          if ("retryLater" === rr) return rr;
          for (const Lr of tr) Lr.ack("uploaded" === rr);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(rr, Lr) {
        const tr = Date.now() + rr;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= tr) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const pr = setTimeout((() => {
          this.send(Lr())
        }), rr);
        this.sendTimer = {
          timer: pr,
          dueMs: tr
        }
      }
      prepareSend(rr) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, Er.c)());
        const Lr = this.pendingItems(rr);
        return this.options.onSend({
          ...this.manifest,
          games: Lr.flatMap((rr => "games" === rr.list ? [rr.value] : []))
        }), (0, Dr.c)(this.requestBase(this.manifest.endedAtMs), Lr)
      }
      requestBase(rr) {
        const {
          recordingId: Lr,
          startedAtMs: tr,
          still: pr
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: Lr,
            startedAtMs: tr,
            endedAtMs: rr,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === pr ? {} : {
              still: pr
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(rr) {
        const Lr = [];
        for (const pr of this.creatorGrants.values()) this.ackedGrants.has(pr) || Lr.push({
          list: "creatorGrants",
          value: pr,
          ack: () => {
            this.ackedGrants.add(pr)
          }
        });
        for (const pr of this.manifest.games) {
          const rr = JSON.stringify(pr);
          this.ackedGames.get(pr) !== rr && Lr.push({
            list: "games",
            value: {
              ...pr
            },
            ack: () => {
              this.ackedGames.set(pr, rr)
            }
          })
        }
        for (const pr of this.manifest.videoSegments) this.ackedVideo.get(pr.sequence) !== pr && Lr.push({
          list: "videoSegments",
          value: pr,
          ack: rr => {
            this.ackedVideo.set(pr.sequence, pr), rr && this.options.onListed({
              list: "videoSegments",
              value: pr
            })
          }
        });
        const tr = new Set;
        for (const pr of this.manifest.telemetrySegments) tr.add(pr.sequence), this.ackedTelemetry.has(pr) || Lr.push({
          list: "telemetrySegments",
          value: pr,
          ack: rr => {
            this.ackedTelemetry.add(pr), rr && this.options.onListed({
              list: "telemetrySegments",
              value: pr
            })
          }
        });
        for (const pr of this.pendingDom) Lr.push({
          list: "domSegments",
          value: pr,
          ack: rr => {
            this.pendingDom.delete(pr), rr && this.options.onListed({
              list: "domSegments",
              value: pr
            })
          }
        });
        for (const pr of Pr([], rr)) tr.has(pr.sequence) || Lr.push({
          list: "telemetrySegments",
          value: pr,
          ack: () => {}
        });
        return Lr
      }
    }

    function Pr(rr, Lr) {
      const tr = [...rr];
      for (const pr of Lr) tr.some((rr => rr.sequence === pr.sequence)) || tr.push({
        sequence: pr.sequence,
        startMs: Math.round(pr.startMs),
        endMs: Math.round(pr.endMs)
      });
      return tr
    }
    class or {
      constructor(rr, Lr, tr, pr) {
        this.manifest = rr, this.uploader = Lr, this.journal = tr, this.leaving = pr
      }
      takes(rr) {
        return this.leaving() && rr <= ur.e
      }
      send(rr, Lr) {
        var tr;
        const pr = this.uploader.takeSequence("dom"),
          {
            chunk: sr
          } = rr.meta;
        null === (tr = this.journal) || void 0 === tr || tr.domQueued(pr, rr.bytes, sr, Lr);
        const Kr = this.manifest.requestBase(Math.max(Math.round((0, Er.c)()), sr.endMs)),
          Cr = {
            ...Kr,
            manifest: {
              ...Kr.manifest,
              domSegments: [{
                sequence: pr,
                ...sr
              }]
            },
            domChunks: [(0, Hr.l)(new Uint8Array(rr.bytes))]
          };
        (0, nr.d)(Tr(), Cr).then((Lr => {
          var tr;
          "uploaded" === Lr ? null === (tr = this.journal) || void 0 === tr || tr.domSettled(pr) : this.uploader.enqueue({
            ...rr,
            sequence: pr
          })
        }))
      }
    }
    var Or = tr(4425),
      Ar = tr(107),
      dr = tr(120),
      Ir = tr(50),
      Xr = tr(5875);
    const Mr = {
      logStats: !1
    };

    function hr(rr) {
      const Lr = Ir.h.getItem(rr);
      return "number" === typeof Lr && Number.isFinite(Lr) ? Lr : null
    }

    function mr(rr, Lr, tr, pr) {
      const sr = Ir.h.getItem(rr);
      return sr === Lr ? [(0, Ar.getOperatingSystem)()] : sr === tr ? [] : pr
    }

    function Gr(rr) {
      const Lr = Ir.h.getItem("replayGrab");
      return "stream" === Lr ? [(0, Or.c)()] : "videoFrame" === Lr || "bitmap" === Lr ? [] : rr
    }
    var Qr = tr(35921),
      Vr = tr(1344),
      zr = tr(42285),
      Ur = tr(42290);

    function rL(rr) {
      return `replayJoiner/${rr}`
    }
    class LL {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ir.h;
        this.baseUrl = rr, this.keepalive = Lr
      }
      postPart(rr, Lr) {
        const tr = (0, zr.h)(rr, Lr),
          pr = Qr.o + (0, Qr.s)(tr.size);
        return this.post(Qr.f, tr, tr.size, pr, rr.sequence)
      }
      finish(rr) {
        const Lr = JSON.stringify(rr);
        return this.post(Qr.c, Lr, (0, ir.k)(Lr), 2 * Qr.o, rr.sequence)
      }
      release(rr) {
        return !this.keepalive.isInFlight(rL(rr.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Qr.l}`, JSON.stringify(rr))
      }
      async post(rr, Lr, tr, pr, sr) {
        const Kr = `${this.baseUrl}${rr}`,
          Cr = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Lr,
            signal: (0, Vr.u)(pr)
          },
          br = tr <= ir.e ? await this.keepalive.fetch(Kr, Cr, tr, rL(sr)) : await fetch(Kr, Cr);
        if (!br.ok) throw new Ur.b(`Part joiner ${rr} failed with ${br.status}`, br.status);
        return await br.json()
      }
    }

    function tL(rr) {
      return {
        releaseUrl: `${rr.url}${Qr.l}`,
        token: rr.token,
        relay: {
          url: `${rr.url}${Qr.h}`,
          maxBytes: Qr.d
        }
      }
    }
    var pL = tr(5893);

    function sL(rr) {
      return {
        ...rr,
        videoSegments: [],
        telemetrySegments: [],
        games: rr.games.map((rr => ({
          ...rr
        })))
      }
    }
    class KL {
      constructor(rr, Lr, tr, pr) {
        var sr;
        this.journal = rr, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: Lr.recordingId,
          uploadToken: Lr.uploadToken,
          expiresAtMs: Lr.expiresAtMs,
          nextVideoSequence: 0,
          manifest: sL(tr),
          endpoints: pr,
          lateUploadUntilMs: Lr.expiresAtMs + ur.f,
          ...void 0 === Lr.partJoiner ? {} : {
            partJoiner: tL(Lr.partJoiner)
          }
        }, null === (sr = navigator.locks) || void 0 === sr || sr.request((0, pL.s)(Lr.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(rr) {
        this.record.manifest = sL(rr), this.putRecording()
      }
      videoQueued(rr, Lr) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, Lr + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), rr, Lr)
      }
      videoPartLanded(rr, Lr, tr) {
        this.landedVideo.set(rr, {
          segmentId: rr,
          ...Lr
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: rr,
          ...Lr
        }, tr)
      }
      telemetryQueued(rr, Lr, tr, pr) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: rr,
          startMs: tr,
          endMs: pr,
          bytes: Lr
        })
      }
      videoUploaded(rr) {
        this.journal.removeVideoChunks(this.record.recordingId, rr)
      }
      videoSettled(rr) {
        this.landedVideo.delete(rr), this.journal.removeVideo(this.record.recordingId, rr)
      }
      telemetryLanded(rr, Lr, tr, pr) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: rr,
          startMs: tr,
          endMs: pr,
          bytes: Lr,
          landed: !0
        })
      }
      telemetrySettled(rr) {
        this.journal.removeTelemetry(this.record.recordingId, rr)
      }
      domQueued(rr, Lr, tr, pr) {
        var sr;
        this.record.nextDomSequence = Math.max(null !== (sr = this.record.nextDomSequence) && void 0 !== sr ? sr : 0, rr + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: rr,
          chunk: tr,
          bytes: Lr
        }, pr)
      }
      domTail(rr) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...rr
        })
      }
      domTailDropped(rr) {
        this.journal.removeDomTail(this.record.recordingId, rr)
      }
      domLanded(rr, Lr) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: rr,
          chunk: Lr,
          bytes: null
        })
      }
      domSettled(rr) {
        this.journal.removeDom(this.record.recordingId, rr)
      }
      setMarker() {
        Ir.h.setItem(pL.m, !0)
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
    class CL {
      constructor(rr) {
        this.deps = rr, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(rr) {
        document.addEventListener("visibilitychange", (() => {
          const rr = document.hidden;
          this.deps.writeEvent(rr ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: rr
          }), rr ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: rr
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: rr
        }), window.addEventListener("pagehide", (rr => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), rr.persisted || this.deps.releaseJoined()
        }), {
          signal: rr
        })
      }
      flushTelemetryOnExit() {
        const rr = performance.now();
        rr - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = rr)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((rr => {
          let {
            sequence: Lr,
            meta: tr
          } = rr;
          return "telemetry" === tr.type ? [{
            sequence: Lr,
            startMs: tr.startMs,
            endMs: tr.endMs
          }] : []
        }))
      }
    }
    var bL = tr(38044),
      kL = tr.n(bL);

    function SL() {
      return kL()('/*! For license information please see sessionReplayVideo.worker.bd6c518a.worker.js.LICENSE.txt */\n(()=>{var rr={16:()=>{}},Lr={};function tr(pr){var sr=Lr[pr];if(void 0!==sr)return sr.exports;var Kr=Lr[pr]={exports:{}};return rr[pr](Kr,Kr.exports,tr),Kr.exports}(()=>{var rr,Lr=Object.getPrototypeOf?rr=>Object.getPrototypeOf(rr):rr=>rr.__proto__;tr.t=function(pr,sr){if(1&sr&&(pr=this(pr)),8&sr)return pr;if("object"===typeof pr&&pr){if(4&sr&&pr.__esModule)return pr;if(16&sr&&"function"===typeof pr.then)return pr}var Kr=Object.create(null);tr.r(Kr);var Cr={};rr=rr||[null,Lr({}),Lr([]),Lr(Lr)];for(var br=2&sr&&pr;"object"==typeof br&&!~rr.indexOf(br);br=Lr(br))Object.getOwnPropertyNames(br).forEach((rr=>Cr[rr]=()=>pr[rr]));return Cr.default=()=>pr,tr.d(Kr,Cr),Kr}})(),tr.d=(rr,Lr)=>{for(var pr in Lr)tr.o(Lr,pr)&&!tr.o(rr,pr)&&Object.defineProperty(rr,pr,{enumerable:!0,get:Lr[pr]})},tr.o=(rr,Lr)=>Object.prototype.hasOwnProperty.call(rr,Lr),tr.r=rr=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(rr,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(rr,"__esModule",{value:!0})};const pr="bloxdSessionReplayTails";const sr=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"];function Kr(rr){return new Promise(((Lr,tr)=>{rr.onsuccess=()=>{Lr(rr.result)},rr.onerror=()=>{tr(rr.error)}}))}function Cr(rr){return new Promise(((Lr,tr)=>{rr.oncomplete=()=>{Lr()},rr.onerror=()=>{tr(rr.error)},rr.onabort=()=>{var Lr;tr(null!==(Lr=rr.error)&&void 0!==Lr?Lr:new Error("IndexedDB transaction aborted"))}}))}function br(rr){return IDBKeyRange.bound([rr],[rr,[]])}function kr(rr,Lr){return IDBKeyRange.bound([rr,Lr],[rr,Lr,[]])}class Sr{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(rr){this.write(["recordings"],(Lr=>{Lr.objectStore("recordings").put(rr)}))}putVideoSequence(rr,Lr,tr){this.write(["recordings","videoSequences"],(pr=>{pr.objectStore("recordings").put(rr),pr.objectStore("videoSequences").put({recordingId:rr.recordingId,segmentId:Lr,sequence:tr})}))}appendVideo(rr,Lr){this.write(["videoHeaders","videoChunks"],(tr=>{tr.objectStore("videoHeaders").put(rr);const pr=tr.objectStore("videoChunks");for(const rr of Lr)pr.put(rr)}))}putVideoProgress(rr,Lr){this.write(["videoProgress","videoChunks"],(tr=>{if(tr.objectStore("videoProgress").put(rr),Lr>0){const{recordingId:pr,segmentId:sr}=rr;tr.objectStore("videoChunks").delete(IDBKeyRange.bound([pr,sr,0],[pr,sr,Lr],!1,!0))}}))}removeVideoChunks(rr,Lr){this.write(["videoChunks"],(tr=>{tr.objectStore("videoChunks").delete(kr(rr,Lr))}))}removeVideo(rr,Lr){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(tr=>{tr.objectStore("videoHeaders").delete([rr,Lr]),tr.objectStore("videoChunks").delete(kr(rr,Lr)),tr.objectStore("videoSequences").delete([rr,Lr]),tr.objectStore("videoProgress").delete([rr,Lr])}))}putTelemetry(rr){this.write(["telemetry"],(Lr=>{Lr.objectStore("telemetry").put(rr)}))}removeTelemetry(rr,Lr){this.write(["telemetry"],(tr=>{tr.objectStore("telemetry").delete([rr,Lr])}))}putDom(rr){this.write(["dom"],(Lr=>{Lr.objectStore("dom").put(rr)}))}queueDom(rr,Lr,tr){this.write(["recordings","dom","domTail"],(pr=>{pr.objectStore("recordings").put(rr),pr.objectStore("dom").put(Lr),pr.objectStore("domTail").delete(kr(Lr.recordingId,tr))}),(pr=>{console.warn(`Session replay couldn\'t journal page recording chunk ${Lr.sequence}; a closing tab may lose it.`,pr),this.write(["recordings","domTail"],(pr=>{pr.objectStore("recordings").put(rr),pr.objectStore("domTail").delete(kr(Lr.recordingId,tr))}))}))}putDomTail(rr){this.tailRecordings.add(rr.recordingId),this.write(["domTail"],(Lr=>{Lr.objectStore("domTail").put(rr)}))}removeDomTail(rr,Lr){this.write(["domTail"],(tr=>{tr.objectStore("domTail").delete(kr(rr,Lr))}))}removeDom(rr,Lr){this.write(["dom"],(tr=>{tr.objectStore("dom").delete([rr,Lr])}))}async listRecordings(){const rr=await this.open();return await Kr(rr.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(rr){const Lr=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"],"readonly"),tr=br(rr.recordingId),pr=rr=>Kr(Lr.objectStore(rr).getAll(tr)),[sr,Cr,kr,Sr,Rr,Nr,yr]=await Promise.all([pr("videoHeaders"),pr("videoChunks"),pr("videoSequences"),pr("videoProgress"),pr("telemetry"),pr("dom"),pr("domTail")]);return{recording:rr,telemetry:Rr,dom:Nr,domTails:yr,video:sr.map((rr=>{var Lr,tr,pr;return{header:rr,sequence:null!==(Lr=null===(tr=kr.find((Lr=>Lr.segmentId===rr.segmentId)))||void 0===tr?void 0:tr.sequence)&&void 0!==Lr?Lr:null,progress:null!==(pr=Sr.find((Lr=>Lr.segmentId===rr.segmentId)))&&void 0!==pr?pr:null,chunks:Cr.filter((Lr=>Lr.segmentId===rr.segmentId))}}))}}async deleteRecording(rr){const Lr=(await this.open()).transaction([...sr],"readwrite");Lr.objectStore("recordings").delete(rr);for(const tr of sr.slice(1))Lr.objectStore(tr).delete(br(rr));await Cr(Lr)}async forgetSent(rr,Lr){const tr=(await this.open()).transaction([...sr],"readwrite"),{recordingId:pr}=rr;tr.objectStore("recordings").put(rr);for(const sr of Lr.videoSegmentIds)tr.objectStore("videoHeaders").delete([pr,sr]),tr.objectStore("videoChunks").delete(kr(pr,sr)),tr.objectStore("videoSequences").delete([pr,sr]),tr.objectStore("videoProgress").delete([pr,sr]);for(const sr of Lr.telemetrySequences)tr.objectStore("telemetry").delete([pr,sr]);for(const sr of Lr.domSequences)tr.objectStore("dom").delete([pr,sr]);for(const sr of Lr.domTailChunks)tr.objectStore("domTail").delete(kr(pr,sr));await Cr(tr)}write(rr,Lr){let tr=arguments.length>2&&void 0!==arguments[2]?arguments[2]:rr=>{this.fail(rr)};if(this.failed)return;const pr=pr=>{try{var sr;const Kr=pr.transaction(rr,"readwrite");Lr(Kr),null===(sr=Kr.commit)||void 0===sr||sr.call(Kr),Cr(Kr).catch(tr)}catch(Kr){tr(Kr)}};null===this.db?this.open().then(pr,(rr=>{this.fail(rr)})):pr(this.db)}fail(rr){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",rr),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const rr=rr=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",rr)};try{const Lr=this.db.transaction(["domTail"],"readwrite");for(const rr of this.tailRecordings)Lr.objectStore("domTail").delete(br(rr));Cr(Lr).catch(rr)}catch(Lr){rr(Lr)}}open(){return this.opening??=new Promise(((rr,Lr)=>{const tr=indexedDB.open(pr,4);tr.onupgradeneeded=rr=>{const Lr=tr.result;rr.oldVersion<1&&(Lr.createObjectStore("recordings",{keyPath:"recordingId"}),Lr.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),Lr.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),Lr.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),Lr.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),rr.oldVersion<2&&Lr.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),rr.oldVersion<3&&Lr.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),Lr.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]})};let sr=!1;tr.onblocked=()=>{sr=!0,Lr(new Error("An older tab holds the upload journal at an earlier version"))},tr.onsuccess=()=>{sr?tr.result.close():(this.db=tr.result,this.db.onversionchange=()=>{var rr;this.dropTails(),null===(rr=this.db)||void 0===rr||rr.close(),this.db=null,this.opening=null},rr(tr.result))},tr.onerror=()=>{Lr(tr.error)}})),this.opening}}const Rr=.56,Nr=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:Rr},{fpsScale:.5,areaScale:Rr},{fpsScale:1/3,areaScale:Rr},{fpsScale:1/6,areaScale:Rr},{fpsScale:0,areaScale:Rr}];function yr(rr,Lr){const{maxFps:tr,maxMacroblocks:pr}=rr;return{maxFps:Math.max(Math.min(2,tr),Math.round(tr*Lr.fpsScale)),maxMacroblocks:Math.max(Math.min(510,pr),Math.floor(pr*Lr.areaScale))}}class qr{constructor(){let rr=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Nr.length-1;this.lowestLevel=rr,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return Nr[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(rr){this.firstSampleMs??=rr.nowMs;const Lr=null!==rr.pingMs&&rr.pingMs>300,tr=rr.nowMs-this.firstSampleMs>=3e4;tr&&(null!==rr.gameFps&&rr.gameFps<24||Lr)?this.gameStrugglingSinceMs??=rr.nowMs:this.gameStrugglingSinceMs=null,tr&&rr.encoderBackpressureDrops>0?this.backpressureSinceMs??=rr.nowMs:this.backpressureSinceMs=null;const pr=null!==this.backpressureSinceMs&&rr.nowMs-this.backpressureSinceMs>=3e3,sr=pr||null!==this.gameStrugglingSinceMs&&rr.nowMs-this.gameStrugglingSinceMs>=1e4,Kr=this.steppedDownForGameFps?45:24,Cr=0===rr.encoderBackpressureDrops&&!Lr&&(null===rr.gameFps||rr.gameFps>=Kr);return sr?(this.healthySinceMs=null,this.level<this.lowestLevel&&rr.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=rr.nowMs,this.lastChangeReason=pr?"encoderBackpressure":Lr?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):Cr&&0!==this.level?(this.healthySinceMs??=rr.nowMs,rr.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=rr.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function Br(rr,Lr){return rr.width===Lr.width&&rr.height===Lr.height}function ar(rr){return Math.max(2,2*Math.floor(rr/2))}function er(rr){return Math.ceil(rr.width/16)*Math.ceil(rr.height/16)}function Zr(rr,Lr,tr){const pr=rr.bitrate*er(Lr)/rr.maxMacroblocks;return tr*Math.min(rr.bitrate,Math.max(rr.minBitrate,pr/tr))}class vr{constructor(rr){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/rr}setMaxFps(rr){const Lr=1e3/rr;this.nextDueMs+=Lr-this.intervalMs,this.intervalMs=Lr}shouldKeep(rr){return!(rr<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=rr-this.nextDueMs>this.intervalMs?rr+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const wr=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],xr=["variable","constant"],jr=["realtime","quality"],gr=["quality","realtime"];class cr{constructor(){this.canvas=null,this.context=null}scale(rr,Lr){if(rr.displayWidth===Lr.width&&rr.displayHeight===Lr.height)return rr;return this.contextFor(Lr).drawImage(rr,0,0,Lr.width,Lr.height),new VideoFrame(this.canvas,{timestamp:rr.timestamp,alpha:"discard"})}contextFor(rr){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(rr.width,rr.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===rr.width&&this.canvas.height===rr.height||(this.canvas.width=rr.width,this.canvas.height=rr.height),this.context}}const lr=[...[.7,.6,.5,.42,.35].map((rr=>({width:640,quality:rr}))),{width:480,quality:.35},{width:360,quality:.35}],fr=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class ur{constructor(rr,Lr){this.steps=rr,this.targetBytes=Lr,this.index=0}get step(){return this.steps[this.index]}record(rr){rr>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):rr<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class Hr{constructor(rr){this.post=rr,this.full=new ur(lr,28e3),this.small=new ur(fr,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(rr,Lr){if(!(this.failed||this.encoding||rr.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=rr.timestamp;try{const tr=Er(rr,rr.displayWidth,rr.displayHeight,this.full.step.width),pr=Er(tr,tr.width,tr.height,this.small.step.width);this.encoding=!0,this.encode(tr,pr,Lr).finally((()=>{this.encoding=!1}))}catch(tr){this.fail(tr)}}}async encode(rr,Lr,tr){try{const[pr,sr]=await Promise.all([rr.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),Lr.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(pr.size),this.small.record(sr.size);const Kr=await pr.arrayBuffer(),Cr=sr.size<=8192?await sr.arrayBuffer():null;this.post({type:"still",bytes:Kr,small:Cr,atMs:tr},null===Cr?[Kr]:[Kr,Cr])}catch(pr){this.fail(pr)}}fail(rr){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",rr)}}function Er(rr,Lr,tr,pr){const sr=Math.min(pr,Lr),Kr=Math.max(1,Math.round(tr*sr/Lr)),Cr=new OffscreenCanvas(sr,Kr),br=Cr.getContext("2d");if(null===br)throw new Error("no 2D context");return br.drawImage(rr,0,0,sr,Kr),Cr}let Yr=Date.now()-performance.now();function Fr(){const rr=performance.now(),Lr=Date.now();return Math.abs(Lr-(rr+Yr))>20&&(Yr=Lr-rr),rr+Yr}function ir(rr){if(!rr)throw new Error("Assertion failed.")}const nr=Math.PI/180,Dr=(Math.PI,[1,0,0,0,1,0,0,0,1]),Tr=rr=>{const Lr=rr*nr,tr=Math.round(Math.cos(Lr)),pr=Math.round(Math.sin(Lr));return[tr,pr,0,-pr,tr,0,0,0,1]},Jr=(rr,Lr)=>[1,0,0,0,1,0,rr,Lr,1],Wr=(rr,Lr)=>{const tr=new Array(9);for(let pr=0;pr<3;pr++)for(let sr=0;sr<3;sr++)tr[3*pr+sr]=rr[3*pr]*Lr[sr]+rr[3*pr+1]*Lr[3+sr]+rr[3*pr+2]*Lr[6+sr];return tr},Pr=rr=>rr&&rr[rr.length-1],or=rr=>rr>=0&&rr<2**32,Or=rr=>{let Lr=0;for(;0===rr.readBits(1)&&Lr<32;)Lr++;if(Lr>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<Lr)-1+rr.readBits(Lr)},Ar=rr=>{const Lr=Or(rr);return 0===(1&Lr)?-(Lr>>1):Lr+1>>1},dr=rr=>rr.constructor===Uint8Array?rr:ArrayBuffer.isView(rr)?new Uint8Array(rr.buffer,rr.byteOffset,rr.byteLength):new Uint8Array(rr),Ir=rr=>rr.constructor===DataView?rr:ArrayBuffer.isView(rr)?new DataView(rr.buffer,rr.byteOffset,rr.byteLength):new DataView(rr),Xr="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let rr=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const Lr=new Uint8Array(3*rr.length);let tr=0;for(let pr=0;pr<rr.length;pr++){let sr=rr.charCodeAt(pr);if(sr<128)Lr[tr++]=sr;else if(sr<2048)Lr[tr++]=192|sr>>6,Lr[tr++]=128|63&sr;else if(sr<55296||sr>57343)Lr[tr++]=224|sr>>12,Lr[tr++]=128|sr>>6&63,Lr[tr++]=128|63&sr;else{const Kr=pr+1<rr.length?rr.charCodeAt(pr+1):0;sr<56320&&Kr>=56320&&Kr<=57343?(sr=65536+(sr-55296<<10)+(Kr-56320),pr++,Lr[tr++]=240|sr>>18,Lr[tr++]=128|sr>>12&63,Lr[tr++]=128|sr>>6&63,Lr[tr++]=128|63&sr):(Lr[tr++]=239,Lr[tr++]=191,Lr[tr++]=189)}}return Lr.slice(0,tr)}},Mr=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new Xr),hr={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},mr={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},Gr={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Qr=rr=>!rr||null==rr.primaries&&null==rr.transfer&&null==rr.matrix&&null==rr.fullRange,Vr=rr=>rr instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&rr instanceof SharedArrayBuffer||ArrayBuffer.isView(rr);class zr{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let rr;const Lr=new Promise((Lr=>{let tr=!1;rr=()=>{tr||(Lr(),this.pending--,tr=!0)}})),tr=this.currentPromise;return this.currentPromise=Lr,this.pending++,await tr,rr}}const Ur=()=>{let rr,Lr;return{promise:new Promise(((tr,pr)=>{rr=tr,Lr=pr})),resolve:rr,reject:Lr}},rL=rr=>{throw new Error(`Unexpected value: ${rr}`)},LL=(rr,Lr,tr,pr)=>{tr>>>=0,tr&=16777215,pr?(rr.setUint8(Lr,255&tr),rr.setUint8(Lr+1,tr>>>8&255),rr.setUint8(Lr+2,tr>>>16&255)):(rr.setUint8(Lr,tr>>>16&255),rr.setUint8(Lr+1,tr>>>8&255),rr.setUint8(Lr+2,255&tr))},tL="und",pL=rr=>{let Lr=0;for(;0!==rr;)rr&=rr-1,Lr++;return Lr},sL=/^[a-z]{3}$/,KL=1e6*(1+Number.EPSILON);const CL=(async()=>{})().constructor,bL=rr=>rr instanceof CL||rr instanceof Promise||"function"===typeof rr?.then,kL=function*(rr){for(const Lr in rr){const tr=rr[Lr];void 0!==tr&&(yield{key:Lr,value:tr})}},SL=rr=>"number"===typeof rr&&!Number.isNaN(rr),RL=rr=>{ir(Number.isInteger(rr.num)),ir(Number.isInteger(rr.den)),ir(0!==rr.den);let Lr=Math.abs(rr.num),tr=Math.abs(rr.den);for(;0!==tr;){const rr=Lr%tr;Lr=tr,tr=rr}const pr=Lr||1;return{num:rr.num/pr,den:rr.den/pr}};new Map,new Map;const NL=rr=>Array.isArray(rr)?rr:[rr];class yL{constructor(){this._listeners=new Map}on(rr,Lr,tr){this._listeners.has(rr)||this._listeners.set(rr,new Set);const pr={xN:Lr,once:tr?.once??!1};return this._listeners.get(rr).add(pr),()=>{this._listeners.get(rr)?.delete(pr)}}_emit(){for(var rr=arguments.length,Lr=new Array(rr),tr=0;tr<rr;tr++)Lr[tr]=arguments[tr];const[pr,sr]=Lr,Kr=this._listeners.get(pr);if(Kr)for(const br of Kr){try{br.xN(sr)}catch(Cr){console.error(Cr)}br.once&&Kr.delete(br)}}}const qL=rr=>null!==rr&&"object"===typeof rr&&Object.getPrototypeOf(rr)===Object.prototype&&Object.values(rr).every((rr=>"string"===typeof rr));class BL{constructor(rr,Lr){if(this.data=rr,this.mimeType=Lr,!(rr instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof Lr)throw new TypeError("mimeType must be a string.")}}class aL{constructor(rr,Lr,tr,pr){if(this.data=rr,this.mimeType=Lr,this.name=tr,this.description=pr,!(rr instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==Lr&&"string"!==typeof Lr)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==tr&&"string"!==typeof tr)throw new TypeError("name, when provided, must be a string.");if(void 0!==pr&&"string"!==typeof pr)throw new TypeError("description, when provided, must be a string.")}}class eL{constructor(rr){this.bytes=rr,this.pos=0}seekToByte(rr){this.pos=8*rr}readBit(){const rr=Math.floor(this.pos/8),Lr=this.bytes[rr]??0,tr=7-(7&this.pos),pr=(Lr&1<<tr)>>tr;return this.pos++,pr}readBits(rr){if(1===rr)return this.readBit();let Lr=0;for(let tr=0;tr<rr;tr++)Lr<<=1,Lr|=this.readBit();return Lr}writeBits(rr,Lr){const tr=this.pos+rr;for(let pr=this.pos;pr<tr;pr++){const rr=Math.floor(pr/8);let sr=this.bytes[rr];const Kr=7-(7&pr);sr&=~(1<<Kr),sr|=(Lr&1<<tr-pr-1)>>tr-pr-1<<Kr,this.bytes[rr]=sr}this.pos=tr}copyBits(rr,Lr){let tr=0;for(;tr<rr-7;tr+=8)this.writeBits(8,Lr.readBits(8));const pr=rr-tr;pr>0&&this.writeBits(pr,Lr.readBits(pr))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const rr=this.pos/8,Lr=this.bytes[rr]??0;return this.pos+=8,Lr}skipBits(rr){this.pos+=rr}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const rr=new eL(this.bytes);return rr.pos=this.pos,rr}}const ZL=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],vL=[-1,1,2,3,4,5,6,8],wL=rr=>{const Lr=5===rr.objectType||29===rr.objectType,tr=29===rr.objectType,pr=Lr?rr.outputSampleRate/2:rr.outputSampleRate,sr=tr?1:rr.outputNumberOfChannels,Kr=vL.indexOf(sr);if(-1===Kr)throw new TypeError(`Unsupported number of channels: ${rr.outputNumberOfChannels}`);let Cr=16;rr.objectType>=32&&(Cr+=6),15===gL(pr)&&(Cr+=24),Lr&&(Cr+=9,15===gL(rr.outputSampleRate)&&(Cr+=24));const br=Math.ceil(Cr/8),kr=new Uint8Array(br),Sr=new eL(kr);return xL(Sr,rr.objectType),jL(Sr,pr),Sr.writeBits(4,Kr),Lr&&(jL(Sr,rr.outputSampleRate),xL(Sr,2)),Sr.writeBits(3,0),kr},xL=(rr,Lr)=>{Lr<32?rr.writeBits(5,Lr):(rr.writeBits(5,31),rr.writeBits(6,Lr-32))},jL=(rr,Lr)=>{const tr=gL(Lr);rr.writeBits(4,tr),15===tr&&rr.writeBits(24,Lr)},gL=rr=>{const Lr=ZL.indexOf(rr);return-1===Lr?15:Lr};var cL;!function(rr){rr[rr.Silent=0]="Silent",rr[rr.Errors=1]="Errors",rr[rr.Warnings=2]="Warnings",rr[rr.Info=3]="Info"}(cL||(cL={}));class lL{constructor(){}static get level(){return lL._level}static set level(rr){if(rr!==cL.Silent&&rr!==cL.Errors&&rr!==cL.Warnings&&rr!==cL.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");lL._level=rr}static get _emitter(){return lL._emitterInstance??=new yL}static on(rr,Lr,tr){return lL._emitter.on(rr,Lr,tr)}static _error(){for(var rr=arguments.length,Lr=new Array(rr),tr=0;tr<rr;tr++)Lr[tr]=arguments[tr];lL._emitter._emit("error",Lr),lL._level>=cL.Errors&&console.error(...Lr)}static _warn(){for(var rr=arguments.length,Lr=new Array(rr),tr=0;tr<rr;tr++)Lr[tr]=arguments[tr];lL._emitter._emit("warn",Lr),lL._level>=cL.Warnings&&console.warn(...Lr)}static _info(){for(var rr=arguments.length,Lr=new Array(rr),tr=0;tr<rr;tr++)Lr[tr]=arguments[tr];lL._emitter._emit("info",Lr),lL._level>=cL.Info&&console.info(...Lr)}}lL._level=cL.Info,lL._emitterInstance=null;const fL=[48e3,44100,32e3],uL=[24e3,22050,16e3],HL="Mediabunny v1.61.3";var EL,YL;!function(rr){rr[rr.NON_IDR_SLICE=1]="NON_IDR_SLICE",rr[rr.SLICE_DPA=2]="SLICE_DPA",rr[rr.SLICE_DPB=3]="SLICE_DPB",rr[rr.SLICE_DPC=4]="SLICE_DPC",rr[rr.IDR=5]="IDR",rr[rr.SEI=6]="SEI",rr[rr.SPS=7]="SPS",rr[rr.PPS=8]="PPS",rr[rr.AUD=9]="AUD",rr[rr.SPS_EXT=13]="SPS_EXT"}(EL||(EL={})),function(rr){rr[rr.RASL_N=8]="RASL_N",rr[rr.RASL_R=9]="RASL_R",rr[rr.BLA_W_LP=16]="BLA_W_LP",rr[rr.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",rr[rr.VPS_NUT=32]="VPS_NUT",rr[rr.SPS_NUT=33]="SPS_NUT",rr[rr.PPS_NUT=34]="PPS_NUT",rr[rr.AUD_NUT=35]="AUD_NUT",rr[rr.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",rr[rr.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(YL||(YL={}));const FL=function*(rr){let Lr=0,tr=-1;for(;Lr<rr.length-2;){const pr=rr.indexOf(0,Lr);if(-1===pr||pr>=rr.length-2)break;Lr=pr;let sr=0;Lr+3<rr.length&&0===rr[Lr+1]&&0===rr[Lr+2]&&1===rr[Lr+3]?sr=4:0===rr[Lr+1]&&1===rr[Lr+2]&&(sr=3),0!==sr?(-1!==tr&&Lr>tr&&(yield{offset:tr,length:Lr-tr}),tr=Lr+sr,Lr=tr):Lr++}-1!==tr&&tr<rr.length&&(yield{offset:tr,length:rr.length-tr})},iL=rr=>31&rr,nL=rr=>{const Lr=[],tr=rr.length;for(let pr=0;pr<tr;pr++)pr+2<tr&&0===rr[pr]&&0===rr[pr+1]&&3===rr[pr+2]?(Lr.push(0,0),pr+=2):Lr.push(rr[pr]);return new Uint8Array(Lr)},DL=(new Uint8Array([0,0,0,1]),(rr,Lr)=>{const tr=rr.reduce(((rr,tr)=>rr+Lr+tr.byteLength),0),pr=new Uint8Array(tr);let sr=0;for(const Kr of rr){const rr=new DataView(pr.buffer,pr.byteOffset,pr.byteLength);switch(Lr){case 1:rr.setUint8(sr,Kr.byteLength);break;case 2:rr.setUint16(sr,Kr.byteLength,!1);break;case 3:LL(rr,sr,Kr.byteLength,!1);break;case 4:rr.setUint32(sr,Kr.byteLength,!1)}sr+=Lr,pr.set(Kr,sr),sr+=Kr.byteLength}return pr}),TL=rr=>{try{const Lr=[],tr=[],pr=[];for(const br of FL(rr)){const sr=rr.subarray(br.offset,br.offset+br.length),Kr=iL(sr[0]);Kr===EL.SPS?Lr.push(sr):Kr===EL.PPS?tr.push(sr):Kr===EL.SPS_EXT&&pr.push(sr)}if(0===Lr.length)return null;if(0===tr.length)return null;const sr=Lr[0],Kr=WL(sr);ir(null!==Kr);const Cr=100===Kr.profileIdc||110===Kr.profileIdc||122===Kr.profileIdc||144===Kr.profileIdc;return{configurationVersion:1,avcProfileIndication:Kr.profileIdc,profileCompatibility:Kr.constraintFlags,avcLevelIndication:Kr.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:Lr,pictureParameterSets:tr,chromaFormat:Cr?Kr.chromaFormatIdc:null,bitDepthLumaMinus8:Cr?Kr.bitDepthLumaMinus8:null,bitDepthChromaMinus8:Cr?Kr.bitDepthChromaMinus8:null,sequenceParameterSetExt:Cr?pr:null}}catch(Lr){return lL._error("Error building AVC Decoder Configuration Record:",Lr),null}},JL={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},WL=rr=>{try{const Lr=nL(rr),tr=new eL(Lr);tr.skipBits(1),tr.skipBits(2);if(7!==tr.readBits(5))return null;const pr=tr.readAlignedByte(),sr=tr.readAlignedByte(),Kr=tr.readAlignedByte();Or(tr);let Cr=1,br=0,kr=0,Sr=0;if(100===pr||110===pr||122===pr||244===pr||44===pr||83===pr||86===pr||118===pr||128===pr){Cr=Or(tr),3===Cr&&(Sr=tr.readBits(1)),br=Or(tr),kr=Or(tr),tr.skipBits(1);if(tr.readBits(1))for(let rr=0;rr<(3!==Cr?8:12);rr++){if(tr.readBits(1)){const Lr=rr<6?16:64;let pr=8,sr=8;for(let rr=0;rr<Lr;rr++){if(0!==sr){sr=(pr+Ar(tr)+256)%256}pr=0===sr?pr:sr}}}}Or(tr);const Rr=Or(tr);if(0===Rr)Or(tr);else if(1===Rr){tr.skipBits(1),Ar(tr),Ar(tr);const rr=Or(tr);for(let Lr=0;Lr<rr;Lr++)Ar(tr)}Or(tr),tr.skipBits(1);const Nr=Or(tr),yr=Or(tr),qr=16*(Nr+1),Br=16*(yr+1);let ar=qr,er=Br;const Zr=tr.readBits(1);Zr||tr.skipBits(1),tr.skipBits(1);if(tr.readBits(1)){const rr=Or(tr),Lr=Or(tr),pr=Or(tr),sr=Or(tr);let Kr,br;if(0===(0===Sr?Cr:0))Kr=1,br=2-Zr;else{Kr=3===Cr?1:2,br=(1===Cr?2:1)*(2-Zr)}ar-=Kr*(rr+Lr),er-=br*(pr+sr)}let vr=2,wr=2,xr=2,jr=0,gr={num:1,den:1},cr=null,lr=null,fr=null,ur=null;const Hr=tr.pos;if(tr.readBits(1)){if(tr.readBits(1)){const rr=tr.readBits(8);if(255===rr)gr={num:tr.readBits(16),den:tr.readBits(16)};else{const Lr=JL[rr];Lr&&(gr=Lr)}}tr.readBits(1)&&tr.skipBits(1);if(tr.readBits(1)){tr.skipBits(3),jr=tr.readBits(1);tr.readBits(1)&&(vr=tr.readBits(8),wr=tr.readBits(8),xr=tr.readBits(8))}tr.readBits(1)&&(Or(tr),Or(tr));tr.readBits(1)&&(tr.skipBits(32),tr.skipBits(32),tr.skipBits(1));const rr=tr.readBits(1);rr&&PL(tr);const Lr=tr.readBits(1);Lr&&PL(tr),(rr||Lr)&&tr.skipBits(1),tr.skipBits(1),fr=tr.pos,ur=tr.readBits(1),ur&&(tr.skipBits(1),Or(tr),Or(tr),Or(tr),Or(tr),cr=Or(tr),lr=Or(tr))}if(null===cr){ir(null===lr);if(44!==pr&&86!==pr&&100!==pr&&110!==pr&&122!==pr&&244!==pr||!(16&sr)){const rr=Nr+1,Lr=(2-Zr)*(yr+1),tr=Zt.find((rr=>rr.level>=Kr))??Pr(Zt),pr=Math.min(Math.floor(tr.maxDpbMbs/(rr*Lr)),16);cr=pr,lr=pr}else cr=0,lr=0}return ir(null!==lr),{emulationUnpreventedBytes:Lr,profileIdc:pr,constraintFlags:sr,levelIdc:Kr,frameMbsOnlyFlag:Zr,chromaFormatIdc:Cr,bitDepthLumaMinus8:br,bitDepthChromaMinus8:kr,codedWidth:qr,codedHeight:Br,displayWidth:ar,displayHeight:er,pixelAspectRatio:gr,colourPrimaries:vr,matrixCoefficients:xr,transferCharacteristics:wr,fullRangeFlag:jr,numReorderFrames:cr,maxDecFrameBuffering:lr,vuiParametersFlagBitOffset:Hr,bitstreamRestrictionFlagBitOffset:fr,bitstreamRestrictionFlag:ur}}catch(Lr){return lL._error("Error parsing AVC SPS:",Lr),null}},PL=rr=>{const Lr=Or(rr);rr.skipBits(4),rr.skipBits(4);for(let tr=0;tr<=Lr;tr++)Or(rr),Or(rr),rr.skipBits(1);rr.skipBits(5),rr.skipBits(5),rr.skipBits(5),rr.skipBits(5)},oL=rr=>rr>>1&63,OL=rr=>{try{const Lr=[],tr=[],pr=[],sr=[];for(const kr of FL(rr)){const Kr=rr.subarray(kr.offset,kr.offset+kr.length),Cr=oL(Kr[0]);Cr===YL.VPS_NUT?Lr.push(Kr):Cr===YL.SPS_NUT?tr.push(Kr):Cr===YL.PPS_NUT?pr.push(Kr):Cr!==YL.PREFIX_SEI_NUT&&Cr!==YL.SUFFIX_SEI_NUT||sr.push(Kr)}if(0===tr.length||0===pr.length)return null;const Kr=(rr=>{try{const Lr=new eL(nL(rr));Lr.skipBits(16),Lr.readBits(4);const tr=Lr.readBits(3),pr=Lr.readBits(1),{general_profile_space:sr,general_tier_flag:Kr,general_profile_idc:Cr,general_profile_compatibility_flags:br,general_constraint_indicator_flags:kr,general_level_idc:Sr}=AL(Lr,tr);Or(Lr);const Rr=Or(Lr);let Nr=0;3===Rr&&(Nr=Lr.readBits(1));const yr=Or(Lr),qr=Or(Lr);let Br=yr,ar=qr;if(Lr.readBits(1)){const rr=Or(Lr),tr=Or(Lr),pr=Or(Lr),sr=Or(Lr);let Kr=1,Cr=1;const br=0===Nr?Rr:0;1===br?(Kr=2,Cr=2):2===br&&(Kr=2,Cr=1),Br-=(rr+tr)*Kr,ar-=(pr+sr)*Cr}const er=Or(Lr),Zr=Or(Lr);Or(Lr);const vr=Lr.readBits(1);let wr=0;for(let rr=vr?0:tr;rr<=tr;rr++)Or(Lr),wr=Or(Lr),Or(Lr);Or(Lr),Or(Lr),Or(Lr),Or(Lr),Or(Lr),Or(Lr),Lr.readBits(1)&&Lr.readBits(1)&&dL(Lr),Lr.skipBits(1),Lr.skipBits(1),Lr.readBits(1)&&(Lr.skipBits(4),Lr.skipBits(4),Or(Lr),Or(Lr),Lr.skipBits(1));const xr=Or(Lr);if(IL(Lr,xr),Lr.readBits(1)){const rr=Or(Lr);for(let tr=0;tr<rr;tr++)Or(Lr),Lr.skipBits(1)}Lr.skipBits(1),Lr.skipBits(1);let jr=2,gr=2,cr=2,lr=0,fr=0,ur={num:1,den:1};if(Lr.readBits(1)){const rr=ML(Lr,tr);ur=rr.pixelAspectRatio,jr=rr.colourPrimaries,gr=rr.transferCharacteristics,cr=rr.matrixCoefficients,lr=rr.fullRangeFlag,fr=rr.minSpatialSegmentationIdc}return{displayWidth:Br,displayHeight:ar,pixelAspectRatio:ur,colourPrimaries:jr,transferCharacteristics:gr,matrixCoefficients:cr,fullRangeFlag:lr,maxDecFrameBuffering:wr+1,spsMaxSubLayersMinus1:tr,spsTemporalIdNestingFlag:pr,generalProfileSpace:sr,generalTierFlag:Kr,generalProfileIdc:Cr,generalProfileCompatibilityFlags:br,generalConstraintIndicatorFlags:kr,generalLevelIdc:Sr,chromaFormatIdc:Rr,bitDepthLumaMinus8:er,bitDepthChromaMinus8:Zr,minSpatialSegmentationIdc:fr}}catch(Lr){return lL._error("Error parsing HEVC SPS:",Lr),null}})(tr[0]);if(!Kr)return null;let Cr=0;if(pr.length>0){const rr=pr[0],Lr=new eL(nL(rr));Lr.skipBits(16),Or(Lr),Or(Lr),Lr.skipBits(1),Lr.skipBits(1),Lr.skipBits(3),Lr.skipBits(1),Lr.skipBits(1),Or(Lr),Or(Lr),Ar(Lr),Lr.skipBits(1),Lr.skipBits(1),Lr.readBits(1)&&Or(Lr),Ar(Lr),Ar(Lr),Lr.skipBits(1),Lr.skipBits(1),Lr.skipBits(1),Lr.skipBits(1);const tr=Lr.readBits(1),sr=Lr.readBits(1);Cr=tr||sr?tr&&!sr?2:!tr&&sr?3:0:0}const br=[...Lr.length?[{arrayCompleteness:1,nalUnitType:YL.VPS_NUT,nalUnits:Lr}]:[],...tr.length?[{arrayCompleteness:1,nalUnitType:YL.SPS_NUT,nalUnits:tr}]:[],...pr.length?[{arrayCompleteness:1,nalUnitType:YL.PPS_NUT,nalUnits:pr}]:[],...sr.length?[{arrayCompleteness:1,nalUnitType:oL(sr[0][0]),nalUnits:sr}]:[]];return{configurationVersion:1,generalProfileSpace:Kr.generalProfileSpace,generalTierFlag:Kr.generalTierFlag,generalProfileIdc:Kr.generalProfileIdc,generalProfileCompatibilityFlags:Kr.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:Kr.generalConstraintIndicatorFlags,generalLevelIdc:Kr.generalLevelIdc,minSpatialSegmentationIdc:Kr.minSpatialSegmentationIdc,parallelismType:Cr,chromaFormatIdc:Kr.chromaFormatIdc,bitDepthLumaMinus8:Kr.bitDepthLumaMinus8,bitDepthChromaMinus8:Kr.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:Kr.spsMaxSubLayersMinus1+1,temporalIdNested:Kr.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:br}}catch(Lr){return lL._error("Error building HEVC Decoder Configuration Record:",Lr),null}},AL=(rr,Lr)=>{const tr=rr.readBits(2),pr=rr.readBits(1),sr=rr.readBits(5);let Kr=0;for(let Rr=0;Rr<32;Rr++)Kr=Kr<<1|rr.readBits(1);const Cr=new Uint8Array(6);for(let Rr=0;Rr<6;Rr++)Cr[Rr]=rr.readBits(8);const br=rr.readBits(8),kr=[],Sr=[];for(let Rr=0;Rr<Lr;Rr++)kr.push(rr.readBits(1)),Sr.push(rr.readBits(1));if(Lr>0)for(let Rr=Lr;Rr<8;Rr++)rr.skipBits(2);for(let Rr=0;Rr<Lr;Rr++)kr[Rr]&&rr.skipBits(88),Sr[Rr]&&rr.skipBits(8);return{general_profile_space:tr,general_tier_flag:pr,general_profile_idc:sr,general_profile_compatibility_flags:Kr,general_constraint_indicator_flags:Cr,general_level_idc:br}},dL=rr=>{for(let Lr=0;Lr<4;Lr++)for(let tr=0;tr<(3===Lr?2:6);tr++){if(rr.readBits(1)){const tr=Math.min(64,1<<4+(Lr<<1));Lr>1&&Ar(rr);for(let Lr=0;Lr<tr;Lr++)Ar(rr)}else Or(rr)}},IL=(rr,Lr)=>{const tr=[];for(let pr=0;pr<Lr;pr++)tr[pr]=XL(rr,pr,Lr,tr)},XL=(rr,Lr,tr,pr)=>{let sr=0,Kr=0,Cr=0;if(0!==Lr&&(Kr=rr.readBits(1)),Kr){if(Lr===tr){Cr=Lr-(Or(rr)+1)}else Cr=Lr-1;rr.readBits(1),Or(rr);const Kr=pr[Cr]??0;for(let Lr=0;Lr<=Kr;Lr++){rr.readBits(1)||rr.readBits(1)}sr=pr[Cr]}else{const Lr=Or(rr),tr=Or(rr);for(let pr=0;pr<Lr;pr++)Or(rr),rr.readBits(1);for(let pr=0;pr<tr;pr++)Or(rr),rr.readBits(1);sr=Lr+tr}return sr},ML=(rr,Lr)=>{let tr=2,pr=2,sr=2,Kr=0,Cr=0,br={num:1,den:1};if(rr.readBits(1)){const Lr=rr.readBits(8);if(255===Lr)br={num:rr.readBits(16),den:rr.readBits(16)};else{const rr=JL[Lr];rr&&(br=rr)}}return rr.readBits(1)&&rr.readBits(1),rr.readBits(1)&&(rr.readBits(3),Kr=rr.readBits(1),rr.readBits(1)&&(tr=rr.readBits(8),pr=rr.readBits(8),sr=rr.readBits(8))),rr.readBits(1)&&(Or(rr),Or(rr)),rr.readBits(1),rr.readBits(1),rr.readBits(1),rr.readBits(1)&&(Or(rr),Or(rr),Or(rr),Or(rr)),rr.readBits(1)&&(rr.readBits(32),rr.readBits(32),rr.readBits(1)&&Or(rr),rr.readBits(1)&&hL(rr,!0,Lr)),rr.readBits(1)&&(rr.readBits(1),rr.readBits(1),rr.readBits(1),Cr=Or(rr),Or(rr),Or(rr),Or(rr),Or(rr)),{pixelAspectRatio:br,colourPrimaries:tr,transferCharacteristics:pr,matrixCoefficients:sr,fullRangeFlag:Kr,minSpatialSegmentationIdc:Cr}},hL=(rr,Lr,tr)=>{let pr=!1,sr=!1,Kr=!1;Lr&&(pr=1===rr.readBits(1),sr=1===rr.readBits(1),(pr||sr)&&(Kr=1===rr.readBits(1),Kr&&(rr.readBits(8),rr.readBits(5),rr.readBits(1),rr.readBits(5)),rr.readBits(4),rr.readBits(4),Kr&&rr.readBits(4),rr.readBits(5),rr.readBits(5),rr.readBits(5)));for(let Cr=0;Cr<=tr;Cr++){let Lr=!0;1===rr.readBits(1)||(Lr=1===rr.readBits(1));let tr=!1;Lr?Or(rr):tr=1===rr.readBits(1);let Cr=1;if(!tr){Cr=Or(rr)+1}pr&&mL(rr,Cr,Kr),sr&&mL(rr,Cr,Kr)}},mL=(rr,Lr,tr)=>{for(let pr=0;pr<Lr;pr++)Or(rr),Or(rr),tr&&(Or(rr),Or(rr)),rr.readBits(1)};var GL;!function(rr){rr[rr.audAllowed=0]="audAllowed",rr[rr.beforeFirstVcl=1]="beforeFirstVcl",rr[rr.afterFirstVcl=2]="afterFirstVcl",rr[rr.eoBitstreamAllowed=3]="eoBitstreamAllowed",rr[rr.noMoreDataAllowed=4]="noMoreDataAllowed"}(GL||(GL={}));const QL=rr=>{const Lr=Ir(rr),tr=Lr.getUint8(9),pr=Lr.getUint16(10,!0),sr=Lr.getUint32(12,!0),Kr=Lr.getInt16(16,!0),Cr=Lr.getUint8(18);let br=null;return Cr&&(br=rr.subarray(19,21+tr)),{outputChannelCount:tr,preSkip:pr,inputSampleRate:sr,outputGain:Kr,channelMappingFamily:Cr,channelMappingTable:br}};var VL;!function(rr){rr[rr.STREAMINFO=0]="STREAMINFO",rr[rr.VORBIS_COMMENT=4]="VORBIS_COMMENT",rr[rr.PICTURE=6]="PICTURE"}(VL||(VL={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const zL=[1,2,3,6],UL=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],rt=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],Lt=[16,16,20,20,0,24,24,0],tt=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],pt=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],st=[32e3,44100,48e3,0],Kt=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Ct=[512,1024,2048,4096],bt=rr=>{const Lr=kt(rr),tr=Ir(rr);let pr=Lr?4*Math.ceil(Lr.frameSize/4):0,sr=null;for(;pr+4<=rr.length&&1683496997===tr.getUint32(pr);){const Lr=St(rr.subarray(pr));if(!Lr)break;sr??=Lr,pr+=Lr.frameSize}if(Lr)return{frameSize:sr?pr:Lr.frameSize,sampleRate:Lr.sampleRate,numberOfChannels:Lr.numberOfChannels,sampleCount:Lr.sampleCount,channelLayout:Lr.channelLayout,pcmResolution:Lr.pcmResolution,bitRate:Lr.bitRate,core:Lr,hasExtensions:null!==sr};if(!sr?.asset)return null;const{asset:Kr}=sr;return{frameSize:pr,sampleRate:Kr.sampleRate,numberOfChannels:Kr.numberOfChannels,sampleCount:Kr.sampleCount,channelLayout:Kr.channelLayout,pcmResolution:Kr.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},kt=rr=>{if(rr.length<18)return null;if(127!==rr[0]||254!==rr[1]||128!==rr[2]||1!==rr[3])return null;const Lr=new eL(rr);if(Lr.skipBits(32),Lr.skipBits(1),31!==Lr.readBits(5))return null;const tr=Lr.readBits(1),pr=Lr.readBits(7)+1;if(pr%8!==0)return null;const sr=Lr.readBits(14)+1;if(sr<96)return null;const Kr=Lr.readBits(6);if(Kr>=tt.length)return null;const Cr=UL[Lr.readBits(4)];if(0===Cr)return null;const br=rt[Lr.readBits(5)];if(0!==Lr.readBits(1))return null;Lr.skipBits(4),Lr.skipBits(5);const kr=Lr.readBits(2);if(3===kr)return null;Lr.skipBits(1),tr&&Lr.skipBits(16),Lr.skipBits(7);const Sr=Lt[Lr.readBits(3)];if(0===Sr)return null;const Rr=0!==kr;return{frameSize:sr,sampleRate:Cr,numberOfChannels:tt[Kr]+(Rr?1:0),sampleCount:32*pr,channelLayout:pt[Kr]|(Rr?8:0),amode:Kr,lfePresent:Rr,bitRate:br,pcmResolution:Sr}},St=rr=>{if(rr.length<10)return null;if(100!==rr[0]||88!==rr[1]||32!==rr[2]||37!==rr[3])return null;const Lr=new eL(rr);Lr.skipBits(32),Lr.skipBits(8);const tr=Lr.readBits(2),pr=Lr.readBits(1),sr=8+4*pr,Kr=16+4*pr;Lr.skipBits(sr);const Cr=Lr.readBits(Kr)+1,br={frameSize:Cr,asset:null};if(!Lr.readBits(1))return br;const kr=st[Lr.readBits(2)],Sr=512*(Lr.readBits(3)+1);Lr.readBits(1)&&Lr.skipBits(36);const Rr=Lr.readBits(3)+1,Nr=Lr.readBits(3)+1,yr=[];for(let Zr=0;Zr<Rr;Zr++)yr.push(Lr.readBits(tr+1));for(const Zr of yr)Lr.skipBits(8*pL(Zr));if(Lr.readBits(1)){Lr.skipBits(2);const rr=Lr.readBits(2)+1<<2,tr=Lr.readBits(2)+1;Lr.skipBits(tr*rr)}for(let Zr=0;Zr<Nr;Zr++)Lr.skipBits(Kr);Lr.skipBits(9),Lr.skipBits(3),Lr.readBits(1)&&Lr.skipBits(4),Lr.readBits(1)&&Lr.skipBits(24),Lr.readBits(1)&&Lr.skipBits(8*(Lr.readBits(10)+1));const qr=Lr.readBits(5)+1,Br=Kt[Lr.readBits(4)],ar=Lr.readBits(8)+1;let er=0;if(Lr.readBits(1)&&(ar>2&&Lr.skipBits(1),ar>6&&Lr.skipBits(1),Lr.readBits(1))){const rr=Lr.readBits(2)+1<<2;er=Lr.readBits(rr)}return 0===kr||Lr.getBitsLeft()<0?br:{frameSize:Cr,asset:{sampleRate:Br,numberOfChannels:ar,sampleCount:Math.round(Sr*Br/kr),channelLayout:er,pcmResolution:qr}}},Rt=rr=>{const Lr=new Uint8Array(20),tr=Ir(Lr);tr.setUint32(0,rr.sampleRate),tr.setUint32(4,rr.bitRate),tr.setUint32(8,rr.bitRate),Lr[12]=rr.pcmResolution;const pr=rr.core&&!rr.hasExtensions?1:0,sr=new eL(Lr);return sr.seekToByte(13),sr.writeBits(2,Math.max(Ct.indexOf(rr.sampleCount),0)),sr.writeBits(5,pr),sr.writeBits(1,rr.core?.lfePresent?1:0),sr.writeBits(6,rr.core?.amode??0),sr.writeBits(14,rr.core?rr.core.frameSize-1:0),sr.writeBits(1,0),sr.writeBits(3,0),sr.writeBits(16,rr.channelLayout),sr.writeBits(1,0),sr.writeBits(1,0),sr.writeBits(1,0),sr.writeBits(5,0),Lr},Nt=["avc","hevc","vp9","av1","vp8","prores"],yt=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],qt=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],Bt=[...qt,...yt],et=["webvtt"],Zt=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],vt=["ap4x","ap4h","apch","apcn","apcs","apco"],wt=["dtsc","dtsh","dtsl","dtse"],xt=rr=>{const Lr=rr.split("."),tr=Number(Lr[1]),pr=Lr[2],sr=(tr<<5)+Number(pr.slice(0,-1)),Kr="H"===pr.slice(-1)?1:0,Cr=Number(Lr[3]);return[129,sr,(Kr<<7)+((8===Cr?0:1)<<6)+((12===Cr?1:0)<<5)+((Lr[4]?Number(Lr[4]):0)<<4)+((Lr[5]?Number(Lr[5][0]):1)<<3)+((Lr[5]?Number(Lr[5][1]):1)<<2)+(Lr[5]?Number(Lr[5][2]):0),0]},jt=/^pcm-([usf])(\\d+)(be)?$/,gt=rr=>{if(ir(yt.includes(rr)),"ulaw"===rr)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===rr)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const Lr=jt.exec(rr);let tr;ir(Lr),tr="u"===Lr[1]?"unsigned":"s"===Lr[1]?"signed":"float";return{dataType:tr,sampleSize:Number(Lr[2])/8,littleEndian:"be"!==Lr[3],silentValue:"pcm-u8"===rr?128:0}},ct=rr=>rr.startsWith("avc1")||rr.startsWith("avc3")?"avc":rr.startsWith("hev1")||rr.startsWith("hvc1")?"hevc":"vp8"===rr?"vp8":rr.startsWith("vp09")?"vp9":rr.startsWith("av01")?"av1":vt.includes(rr)?"prores":"mp3"===rr||"mp4a.69"===rr||"mp4a.6B"===rr||"mp4a.6b"===rr||"mp4a.40.34"===rr?"mp3":rr.startsWith("mp4a.40.")||"mp4a.67"===rr?"aac":"opus"===rr||"Opus"===rr?"opus":"vorbis"===rr?"vorbis":"flac"===rr?"flac":"ac-3"===rr||"ac3"===rr?"ac3":"ec-3"===rr||"eac3"===rr?"eac3":wt.includes(rr)?"dts":"ulaw"===rr?"ulaw":"alaw"===rr?"alaw":jt.test(rr)?rr:"webvtt"===rr?"webvtt":null,lt=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...vt],ft=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,ut=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,Ht=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,Et=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,Yt=(rr,Lr)=>{if(!rr)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof rr)throw new TypeError("Video chunk metadata must be an object.");if(!rr.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof rr.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof rr.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!lt.some((Lr=>rr.decoderConfig.codec.startsWith(Lr))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(rr.decoderConfig.codedWidth)||rr.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(rr.decoderConfig.codedHeight)||rr.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==rr.decoderConfig.displayAspectWidth&&(!Number.isInteger(rr.decoderConfig.displayAspectWidth)||rr.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==rr.decoderConfig.displayAspectHeight&&(!Number.isInteger(rr.decoderConfig.displayAspectHeight)||rr.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==rr.decoderConfig.displayAspectWidth!==(void 0!==rr.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==rr.decoderConfig.description&&!Vr(rr.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==rr.decoderConfig.colorSpace){const{colorSpace:Lr}=rr.decoderConfig;if("object"!==typeof Lr)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const tr=Object.keys(hr);if(null!=Lr.primaries&&!tr.includes(Lr.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${tr.join(", ")}.`);const pr=Object.keys(mr);if(null!=Lr.transfer&&!pr.includes(Lr.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${pr.join(", ")}.`);const sr=Object.keys(Gr);if(null!=Lr.matrix&&!sr.includes(Lr.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${sr.join(", ")}.`);if(null!=Lr.fullRange&&"boolean"!==typeof Lr.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(rr.decoderConfig.codec.startsWith("avc1")||rr.decoderConfig.codec.startsWith("avc3")){if(!ft.test(rr.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(rr.decoderConfig.codec.startsWith("hev1")||rr.decoderConfig.codec.startsWith("hvc1")){if(!ut.test(rr.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(rr.decoderConfig.codec.startsWith("vp8")){if("vp8"!==rr.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(rr.decoderConfig.codec.startsWith("vp09")){if(!Ht.test(rr.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(rr.decoderConfig.codec.startsWith("av01")){if(!Et.test(rr.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(vt.some((Lr=>rr.decoderConfig.codec.startsWith(Lr)))&&!vt.some((Lr=>rr.decoderConfig.codec===Lr)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${vt.join(", ")}.`);if(null!==Lr&&ct(rr.decoderConfig.codec)!==Lr)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${rr.decoderConfig.codec}\' does not fit to the track codec \'${Lr}\'.`)},Ft=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],it=(rr,Lr)=>{if(!rr)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof rr)throw new TypeError("Audio chunk metadata must be an object.");if(!rr.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof rr.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof rr.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!Ft.some((Lr=>rr.decoderConfig.codec.startsWith(Lr))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(rr.decoderConfig.sampleRate)||rr.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(rr.decoderConfig.numberOfChannels)||rr.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==rr.decoderConfig.description&&!Vr(rr.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(rr.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==rr.decoderConfig.codec&&"mp4a.6B"!==rr.decoderConfig.codec&&"mp4a.6b"!==rr.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(rr.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(rr.decoderConfig.codec.startsWith("mp3")||rr.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==rr.decoderConfig.codec&&"mp4a.69"!==rr.decoderConfig.codec&&"mp4a.6B"!==rr.decoderConfig.codec&&"mp4a.6b"!==rr.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(rr.decoderConfig.codec.startsWith("opus")){if("opus"!==rr.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(rr.decoderConfig.description&&rr.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(rr.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==rr.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!rr.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(rr.decoderConfig.codec.startsWith("flac")){if("flac"!==rr.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const Lr=42;if(!rr.decoderConfig.description||rr.decoderConfig.description.byteLength<Lr)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(rr.decoderConfig.codec.startsWith("ac-3")||rr.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==rr.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(rr.decoderConfig.codec.startsWith("ec-3")||rr.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==rr.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(rr.decoderConfig.codec.startsWith("dts")){if(!wt.includes(rr.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${wt.join(", ")}.`)}else if((rr.decoderConfig.codec.startsWith("pcm")||rr.decoderConfig.codec.startsWith("ulaw")||rr.decoderConfig.codec.startsWith("alaw"))&&!yt.includes(rr.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${yt.join(", ")}).`);if(null!==Lr&&ct(rr.decoderConfig.codec)!==Lr)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${rr.decoderConfig.codec}\' does not fit to the track codec \'${Lr}\'.`)},nt=rr=>{if(!rr)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof rr)throw new TypeError("Subtitle metadata must be an object.");if(!rr.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof rr.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof rr.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var Dt;!function(rr){rr[rr.FrameCount=1]="FrameCount",rr[rr.FileSize=2]="FileSize",rr[rr.Toc=4]="Toc"}(Dt||(Dt={}));class Tt{constructor(rr,Lr,tr,pr,sr){this.bytes=rr,this.view=Lr,this.offset=tr,this.start=pr,this.end=sr,this.bufferPos=pr-tr}static tempFromBytes(rr){return new Tt(rr,Ir(rr),0,0,rr.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(rr){this.bufferPos=rr-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(rr){this.bufferPos+=rr}slice(rr){let Lr=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-rr;if(rr<this.start||rr+Lr>this.end)throw new RangeError("Slicing outside of original slice.");return new Tt(this.bytes,this.view,this.offset,rr,rr+Lr)}}const Jt=(rr,Lr)=>{if(rr.filePos<rr.start||rr.filePos+Lr>rr.end)throw new RangeError(`Tried reading [${rr.filePos}, ${rr.filePos+Lr}), but slice is [${rr.start}, ${rr.end}). This is likely an internal error, please report it alongside the file that caused it.`)},Wt=(rr,Lr)=>{Jt(rr,Lr);const tr=rr.bytes.subarray(rr.bufferPos,rr.bufferPos+Lr);return rr.bufferPos+=Lr,tr};var Pt,ot;!function(rr){rr[rr.Unsynchronisation=128]="Unsynchronisation",rr[rr.ExtendedHeader=64]="ExtendedHeader",rr[rr.ExperimentalIndicator=32]="ExperimentalIndicator",rr[rr.Footer=16]="Footer"}(Pt||(Pt={})),function(rr){rr[rr.ISO_8859_1=0]="ISO_8859_1",rr[rr.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",rr[rr.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",rr[rr.UTF_8=3]="UTF_8"}(ot||(ot={}));class Ot{constructor(rr){this.mutex=new zr,this.trackTimestampInfo=new WeakMap,this.output=rr}onTrackClose(rr){}validateTimestamp(rr,Lr,tr){let pr=this.trackTimestampInfo.get(rr);if(pr){if(tr&&(pr.maxTimestampBeforeLastKeyPacket=pr.maxTimestamp),null!==pr.maxTimestampBeforeLastKeyPacket&&Lr<pr.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Lr}s, but largest timestamp is ${pr.maxTimestampBeforeLastKeyPacket}s.`);pr.maxTimestamp=Math.max(pr.maxTimestamp,Lr)}else{if(!tr)throw new Error("First packet must be a key packet.");pr={maxTimestamp:Lr,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(rr,pr)}}}const At=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const dt=rr=>{const Lr=Math.floor(rr/36e5),tr=Math.floor(rr%36e5/6e4),pr=Math.floor(rr%6e4/1e3),sr=rr%1e3;return Lr.toString().padStart(2,"0")+":"+tr.toString().padStart(2,"0")+":"+pr.toString().padStart(2,"0")+"."+sr.toString().padStart(3,"0")};class It{constructor(rr){this.writer=rr,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(rr){this.helperView.setUint32(0,rr,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(rr){this.helperView.setUint32(0,Math.floor(rr/2**32),!1),this.helperView.setUint32(4,rr,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(rr){for(let Lr=0;Lr<rr.length;Lr++)this.helperView.setUint8(Lr%8,rr.charCodeAt(Lr)),Lr%8===7&&this.writer.write(this.helper);rr.length%8!==0&&this.writer.write(this.helper.subarray(0,rr.length%8))}writeBox(rr){if(this.offsets.set(rr,this.writer.getPos()),rr.contents&&!rr.children)this.writeBoxHeader(rr,rr.size??rr.contents.byteLength+8),this.writer.write(rr.contents);else{const Lr=this.writer.getPos();if(this.writeBoxHeader(rr,0),rr.contents&&this.writer.write(rr.contents),rr.children)for(const sr of rr.children)sr&&this.writeBox(sr);const tr=this.writer.getPos(),pr=rr.size??tr-Lr;this.writer.seek(Lr),this.writeBoxHeader(rr,pr),this.writer.seek(tr)}}writeBoxHeader(rr,Lr){this.writeU32(rr.largeSize?1:Lr),this.writeAscii(rr.type),rr.largeSize&&this.writeU64(Lr)}measureBoxHeader(rr){return 8+(rr.largeSize?8:0)}patchBox(rr){const Lr=this.offsets.get(rr);ir(void 0!==Lr);const tr=this.writer.getPos();this.writer.seek(Lr),this.writeBox(rr),this.writer.seek(tr)}measureBox(rr){if(rr.contents&&!rr.children){return this.measureBoxHeader(rr)+rr.contents.byteLength}{let Lr=this.measureBoxHeader(rr);if(rr.contents&&(Lr+=rr.contents.byteLength),rr.children)for(const tr of rr.children)tr&&(Lr+=this.measureBox(tr));return Lr}}}const Xt=new Uint8Array(8),Mt=new DataView(Xt.buffer),ht=rr=>[(rr%256+256)%256],mt=rr=>(Mt.setUint16(0,rr,!1),[Xt[0],Xt[1]]),Gt=rr=>(Mt.setInt16(0,rr,!1),[Xt[0],Xt[1]]),Qt=rr=>(Mt.setUint32(0,rr,!1),[Xt[1],Xt[2],Xt[3]]),Vt=rr=>(Mt.setUint32(0,rr,!1),[Xt[0],Xt[1],Xt[2],Xt[3]]),zt=rr=>(Mt.setInt32(0,rr,!1),[Xt[0],Xt[1],Xt[2],Xt[3]]),Ut=rr=>(Mt.setUint32(0,Math.floor(rr/2**32),!1),Mt.setUint32(4,rr,!1),[Xt[0],Xt[1],Xt[2],Xt[3],Xt[4],Xt[5],Xt[6],Xt[7]]),rp=rr=>(Mt.setInt32(0,Math.floor(rr/2**32),!1),Mt.setUint32(4,rr,!1),[Xt[0],Xt[1],Xt[2],Xt[3],Xt[4],Xt[5],Xt[6],Xt[7]]),Lp=rr=>(Mt.setInt16(0,256*rr,!1),[Xt[0],Xt[1]]),tp=rr=>(Mt.setInt32(0,65536*rr,!1),[Xt[0],Xt[1],Xt[2],Xt[3]]),pp=rr=>(Mt.setInt32(0,2**30*rr,!1),[Xt[0],Xt[1],Xt[2],Xt[3]]),sp=(rr,Lr)=>{const tr=[];let pr=rr;do{let rr=127&pr;pr>>=7,tr.length>0&&(rr|=128),tr.push(rr),void 0!==Lr&&Lr--}while(pr>0||Lr);return tr.reverse()},Kp=function(rr){let Lr=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const tr=Array(rr.length).fill(null).map(((Lr,tr)=>rr.charCodeAt(tr)));return Lr&&tr.push(0),tr},Cp=rr=>[tp(rr[0]),tp(rr[1]),pp(rr[2]),tp(rr[3]),tp(rr[4]),pp(rr[5]),tp(rr[6]),tp(rr[7]),pp(rr[8])],bp=(rr,Lr,tr)=>({type:rr,contents:Lr&&new Uint8Array(Lr.flat(10)),children:tr}),kp=(rr,Lr,tr,pr,sr)=>bp(rr,[ht(Lr),Qt(tr),pr??[]],sr),Sp=()=>bp("styp",[Kp("iso5"),Vt(0),Kp("iso5"),Kp("iso6"),Kp("mp41"),Kp("cmfc"),Kp("dash")]),Rp=(rr,Lr)=>{const tr=Math.max(0,rr.minWrittenTimestamp);let pr=Math.max(0,rr.maxWrittenEndTimestamp-tr);return Number.isFinite(pr)||(pr=0),kp("sidx",1,0,[Vt(1),Vt(Is),Ut(Ms(tr,Is)),Ut(0),mt(0),mt(1),Vt(2147483647&Lr),Vt(Ms(pr,Is)),Vt(0)])},Np=rr=>({type:"mdat",largeSize:rr}),yp=rr=>bp("moov",void 0,[qp(rr.creationTime,rr.trackDatas),...rr.trackDatas.map((Lr=>Bp(Lr,rr.creationTime))),rr.isFragmented?ts(rr.trackDatas):null,es(rr)]),qp=(rr,Lr)=>{const tr=Math.max(0,...Lr.map((rr=>Math.max(0,Ms(hs(rr),Is)+Ms(rr.startTimestampOffset??0,Is))))),pr=Math.max(0,...Lr.map((rr=>rr.track.id)))+1,sr=!or(rr)||!or(tr),Kr=sr?Ut:Vt;return kp("mvhd",+sr,0,[Kr(rr),Kr(rr),Vt(Is),Kr(tr),tp(1),Lp(1),Array(10).fill(0),Cp(Dr),Array(24).fill(0),Vt(pr)])},Bp=(rr,Lr)=>{const tr=Xs(rr),pr=null!==rr.startTimestampOffset&&0!==rr.startTimestampOffset;return bp("trak",void 0,[ap(rr,Lr),pr?ep(rr):null,Zp(rr,Lr),void 0!==tr.name?bp("udta",void 0,[bp("name",[...Mr.encode(tr.name)])]):null])},ap=(rr,Lr)=>{const tr=Math.max(0,Ms(hs(rr),Is)+Ms(rr.startTimestampOffset??0,Is)),pr=!or(Lr)||!or(tr),sr=pr?Ut:Vt;let Kr;if("video"===rr.type&&rr.track.metadata.transformationMatrix)Kr=rr.track.metadata.transformationMatrix;else if("video"===rr.type){const{rotation:Lr,flip:tr}=rr.track.metadata;Kr=((rr,Lr,tr)=>{const[pr,sr,,Kr,Cr]=rr,br=Math.abs(pr)*Lr+Math.abs(Kr)*tr,kr=Math.abs(sr)*Lr+Math.abs(Cr)*tr;return Wr(Wr(Jr(-Lr/2,-tr/2),rr),Jr(br/2,kr/2))})(Wr(Tr(Lr??0),[tr?-1:1,0,0,0,1,0,0,0,1]),rr.info.width,rr.info.height)}else Kr=Dr;let Cr=2;!1!==rr.track.metadata.disposition?.default&&(Cr|=1);const br="video"===rr.type?0:"audio"===rr.type?1:"subtitle"===rr.type?2:rL(rr);return kp("tkhd",+pr,Cr,[sr(Lr),sr(Lr),Vt(rr.track.id),Vt(0),sr(tr),Array(8).fill(0),mt(0),mt(br),Lp("audio"===rr.type?1:0),mt(0),Cp(Kr),tp("video"===rr.type?rr.info.width:0),tp("video"===rr.type?rr.info.height:0)])},ep=rr=>{const Lr=rr.startTimestampOffset;if(ir(null!==Lr),Lr>0){const tr=Ms(Lr,Is),pr=Ms(hs(rr),Is),sr=!or(tr)||!or(pr),Kr=sr?Ut:Vt,Cr=sr?rp:zt;return bp("edts",void 0,[kp("elst",sr?1:0,0,[Vt(2),Kr(tr),Cr(-1),tp(1),Kr(pr),Cr(0),tp(1)])])}{const pr=Ms(-Lr,rr.timescale),sr=Math.max(0,Ms(hs(rr),Is)+Ms(Lr,Is)),Kr=!((tr=pr)>=-(2**31)&&tr<2**31)||!or(sr),Cr=Kr?Ut:Vt,br=Kr?rp:zt;return bp("edts",void 0,[kp("elst",Kr?1:0,0,[Vt(1),Cr(sr),br(pr),tp(1)])])}var tr},Zp=(rr,Lr)=>bp("mdia",void 0,[vp(rr,Lr),jp(!0,wp[rr.type],xp[rr.type]),gp(rr)]),vp=(rr,Lr)=>{const tr=Ms(hs(rr),rr.timescale),pr=!or(Lr)||!or(tr),sr=pr?Ut:Vt;return kp("mdhd",+pr,0,[sr(Lr),sr(Lr),Vt(rr.timescale),sr(tr),mt(is(rr.track.metadata.languageCode??tL)),mt(0)])},wp={video:"vide",audio:"soun",subtitle:"text"},xp={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},jp=function(rr,Lr,tr){let pr=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return kp("hdlr",0,0,[rr?Kp("mhlr"):Vt(0),Kp(Lr),Kp(pr),Vt(0),Vt(0),Kp(tr,!0)])},gp=rr=>bp("minf",void 0,[cp[rr.type](),lp(),Ep(rr)]),cp={video:()=>kp("vmhd",0,1,[mt(0),mt(0),mt(0),mt(0)]),audio:()=>kp("smhd",0,0,[mt(0),mt(0)]),subtitle:()=>kp("nmhd",0,0)},lp=()=>bp("dinf",void 0,[fp()]),fp=()=>kp("dref",0,0,[Vt(1)],[Hp()]),Hp=()=>kp("url ",0,1),Ep=rr=>{const Lr=rr.compositionTimeOffsetTable.length>1||rr.compositionTimeOffsetTable.some((rr=>0!==rr.sampleCompositionTimeOffset));return bp("stbl",void 0,[Yp(rr),Gp(rr),Lr?rs(rr):null,Lr?Ls(rr):null,Vp(rr),zp(rr),Up(rr),Qp(rr)])},Yp=rr=>{let Lr;if("video"===rr.type)Lr=Fp(fs(rr.track.source._codec,rr.info.decoderConfig.codec),rr);else if("audio"===rr.type){const tr=Hs(rr.track.source._codec,rr.info.decoderConfig.codec,rr.muxer.isQuickTime);ir(tr),Lr=Jp(tr,rr)}else"subtitle"===rr.type&&(Lr=mp(Ys[rr.track.source._codec],rr));return ir(Lr),kp("stsd",0,0,[Vt(1)],[Lr])},Fp=(rr,Lr)=>bp(rr,[Array(6).fill(0),mt(1),mt(0),mt(0),Array(12).fill(0),mt(Lr.info.width),mt(Lr.info.height),Vt(4718592),Vt(4718592),Vt(0),mt(1),ht(18),Kp(HL),Array(13).fill(0),mt(Lr.info.hasAlphaChannel?32:24),Gt(65535)],[us[Lr.track.source._codec]?.(Lr)??null,np(Lr),Qr(Lr.info.decoderConfig.colorSpace)?null:Dp(Lr),ip(Lr)]),ip=rr=>0===rr.avgBitrate&&0===rr.maxBitrate?null:bp("btrt",[Vt(0),Vt(rr.maxBitrate),Vt(rr.avgBitrate)]),np=rr=>rr.info.pixelAspectRatio.num===rr.info.pixelAspectRatio.den?null:bp("pasp",[Vt(rr.info.pixelAspectRatio.num),Vt(rr.info.pixelAspectRatio.den)]),Dp=rr=>{const Lr=rr.info.decoderConfig.colorSpace;return bp("colr",[Kp(rr.muxer.isQuickTime?"nclc":"nclx"),mt(null!=Lr?.primaries?hr[Lr.primaries]:2),mt(null!=Lr?.transfer?mr[Lr.transfer]:2),mt(null!=Lr?.matrix?Gr[Lr.matrix]:2),rr.muxer.isQuickTime?[]:ht((Lr?.fullRange?1:0)<<7)])},Tp=rr=>{if(!rr.info.decoderConfig)return null;const Lr=rr.info.decoderConfig,tr=Lr.codec.split("."),pr=Number(tr[1]),sr=Number(tr[2]),Kr=(Number(tr[3])<<4)+((tr[4]?Number(tr[4]):1)<<1)+(tr[8]?Number(tr[8]):Number(Lr.colorSpace?.fullRange??0)),Cr=tr[5]?Number(tr[5]):Lr.colorSpace?.primaries?hr[Lr.colorSpace.primaries]:1,br=tr[6]?Number(tr[6]):Lr.colorSpace?.transfer?mr[Lr.colorSpace.transfer]:1,kr=tr[7]?Number(tr[7]):Lr.colorSpace?.matrix?Gr[Lr.colorSpace.matrix]:1;return kp("vpcC",1,0,[ht(pr),ht(sr),ht(Kr),ht(Cr),ht(br),ht(kr),mt(0)])},Jp=(rr,Lr)=>{let tr,pr=0,sr=16;const Kr=yt.includes(Lr.track.source._codec);if(Kr){const rr=Lr.track.source._codec,{sampleSize:tr}=gt(rr);sr=8*tr,sr>16&&(pr=1)}if(Lr.muxer.isQuickTime&&(pr=1),0===pr)tr=[Array(6).fill(0),mt(1),mt(pr),mt(0),Vt(0),mt(Lr.info.numberOfChannels),mt(sr),mt(0),mt(0),mt(Lr.info.sampleRate<65536?Lr.info.sampleRate:0),mt(0)];else{const rr=Kr?0:-2;tr=[Array(6).fill(0),mt(1),mt(pr),mt(0),Vt(0),mt(Lr.info.numberOfChannels),mt(Math.min(sr,16)),Gt(rr),mt(0),mt(Lr.info.sampleRate<65536?Lr.info.sampleRate:0),mt(0),Kr?[Vt(1),Vt(sr/8),Vt(Lr.info.numberOfChannels*sr/8)]:[Vt(0),Vt(0),Vt(0)],Vt(2)]}return bp(rr,tr,[Es(Lr.track.source._codec,Lr.muxer.isQuickTime)?.(Lr)??null,ip(Lr)])},Wp=rr=>{let Lr;switch(rr.track.source._codec){case"aac":Lr=64;break;case"mp3":Lr=107;break;case"vorbis":Lr=221;break;default:throw new Error(`Unhandled audio codec: ${rr.track.source._codec}`)}let tr=[...ht(Lr),...ht(21),...Qt(0),...Vt(rr.maxBitrate),...Vt(rr.avgBitrate)];if(rr.info.decoderConfig.description){const Lr=dr(rr.info.decoderConfig.description);tr=[...tr,...ht(5),...sp(Lr.byteLength),...Lr]}return tr=[...mt(1),...ht(0),...ht(4),...sp(tr.length),...tr,...ht(6),...ht(1),...ht(2)],tr=[...ht(3),...sp(tr.length),...tr],kp("esds",0,0,tr)},Pp=rr=>bp("wave",void 0,[op(rr),Op(rr),bp("\\0\\0\\0\\0")]),op=rr=>bp("frma",[Kp(Hs(rr.track.source._codec,rr.info.decoderConfig.codec,rr.muxer.isQuickTime))]),Op=rr=>{const{littleEndian:Lr}=gt(rr.track.source._codec);return bp("enda",[mt(+Lr)])},Ap=rr=>{let Lr=rr.info.numberOfChannels,tr=3840,pr=rr.info.sampleRate,sr=0,Kr=0,Cr=new Uint8Array(0);const br=rr.info.decoderConfig?.description;if(br){ir(br.byteLength>=18);const rr=dr(br),kr=QL(rr);Lr=kr.outputChannelCount,tr=kr.preSkip,pr=kr.inputSampleRate,sr=kr.outputGain,Kr=kr.channelMappingFamily,kr.channelMappingTable&&(Cr=kr.channelMappingTable)}return bp("dOps",[ht(0),ht(Lr),mt(tr),Vt(pr),Gt(sr),ht(Kr),...Cr])},dp=rr=>{const Lr=rr.info.decoderConfig?.description;ir(Lr);const tr=dr(Lr);return kp("dfLa",0,0,[...tr.subarray(4)])},Ip=rr=>{const{littleEndian:Lr,sampleSize:tr}=gt(rr.track.source._codec);return kp("pcmC",0,0,[ht(+Lr),ht(8*tr)])},Xp=rr=>{ir(rr.info.primingPacket);const Lr=(rr=>{if(rr.length<7)return null;if(11!==rr[0]||119!==rr[1])return null;const Lr=new eL(rr);Lr.skipBits(16),Lr.skipBits(16);const tr=Lr.readBits(2);if(3===tr)return null;const pr=Lr.readBits(6),sr=Lr.readBits(5);if(sr>8)return null;const Kr=Lr.readBits(3),Cr=Lr.readBits(3);return 0!==(1&Cr)&&1!==Cr&&Lr.skipBits(2),0!==(4&Cr)&&Lr.skipBits(2),2===Cr&&Lr.skipBits(2),{fscod:tr,bsid:sr,bsmod:Kr,acmod:Cr,lfeon:Lr.readBits(1),bitRateCode:Math.floor(pr/2)}})(rr.info.primingPacket.data);if(!Lr)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const tr=new Uint8Array(3),pr=new eL(tr);return pr.writeBits(2,Lr.fscod),pr.writeBits(5,Lr.bsid),pr.writeBits(3,Lr.bsmod),pr.writeBits(3,Lr.acmod),pr.writeBits(1,Lr.lfeon),pr.writeBits(5,Lr.bitRateCode),pr.writeBits(5,0),bp("dac3",[...tr])},Mp=rr=>{ir(rr.info.primingPacket);const Lr=(rr=>{if(rr.length<6)return null;if(11!==rr[0]||119!==rr[1])return null;const Lr=new eL(rr);Lr.skipBits(16);const tr=Lr.readBits(2);if(Lr.skipBits(3),0!==tr&&2!==tr)return null;const pr=Lr.readBits(11),sr=Lr.readBits(2);let Kr,Cr=0;3===sr?(Cr=Lr.readBits(2),Kr=3):Kr=Lr.readBits(2);const br=Lr.readBits(3),kr=Lr.readBits(1),Sr=Lr.readBits(5);if(Sr<11||Sr>16)return null;const Rr=zL[Kr];let Nr;return Nr=sr<3?fL[sr]/1e3:uL[Cr]/1e3,{dataRate:Math.round((pr+1)*Nr/(16*Rr)),substreams:[{fscod:sr,fscod2:Cr,bsid:Sr,bsmod:0,acmod:br,lfeon:kr,numDepSub:0,chanLoc:0}]}})(rr.info.primingPacket.data);if(!Lr)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let tr=16;for(const Cr of Lr.substreams)tr+=23,Cr.numDepSub>0?tr+=9:tr+=1;const pr=Math.ceil(tr/8),sr=new Uint8Array(pr),Kr=new eL(sr);Kr.writeBits(13,Lr.dataRate),Kr.writeBits(3,Lr.substreams.length-1);for(const Cr of Lr.substreams)Kr.writeBits(2,Cr.fscod),Kr.writeBits(5,Cr.bsid),Kr.writeBits(1,0),Kr.writeBits(1,0),Kr.writeBits(3,Cr.bsmod),Kr.writeBits(3,Cr.acmod),Kr.writeBits(1,Cr.lfeon),Kr.writeBits(3,0),Kr.writeBits(4,Cr.numDepSub),Cr.numDepSub>0?Kr.writeBits(9,Cr.chanLoc):Kr.writeBits(1,0);return bp("dec3",[...sr])},hp=rr=>{ir(rr.info.primingPacket);const Lr=bt(rr.info.primingPacket.data);if(!Lr)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return bp("ddts",[...Rt(Lr)])},mp=(rr,Lr)=>bp(rr,[Array(6).fill(0),mt(1)],[Fs[Lr.track.source._codec](Lr),ip(Lr)]),Gp=rr=>kp("stts",0,0,[Vt(rr.timeToSampleTable.length),rr.timeToSampleTable.map((rr=>[Vt(rr.sampleCount),Vt(rr.sampleDelta)]))]),Qp=rr=>{if(rr.samples.every((rr=>"key"===rr.type)))return null;const Lr=[...rr.samples.entries()].filter((rr=>{let[,Lr]=rr;return"key"===Lr.type}));return kp("stss",0,0,[Vt(Lr.length),Lr.map((rr=>{let[Lr]=rr;return Vt(Lr+1)}))])},Vp=rr=>kp("stsc",0,0,[Vt(rr.compactlyCodedChunkTable.length),rr.compactlyCodedChunkTable.map((rr=>[Vt(rr.firstChunk),Vt(rr.samplesPerChunk),Vt(1)]))]),zp=rr=>{if("audio"===rr.type&&rr.info.requiresPcmTransformation){const{sampleSize:Lr}=gt(rr.track.source._codec);return kp("stsz",0,0,[Vt(Lr*rr.info.numberOfChannels),Vt(rr.samples.reduce(((Lr,tr)=>Lr+Ms(tr.duration,rr.timescale)),0))])}return kp("stsz",0,0,[Vt(0),Vt(rr.samples.length),rr.samples.map((rr=>Vt(rr.size)))])},Up=rr=>rr.finalizedChunks.length>0&&Pr(rr.finalizedChunks).offset>=2**32?kp("co64",0,0,[Vt(rr.finalizedChunks.length),rr.finalizedChunks.map((rr=>Ut(rr.offset)))]):kp("stco",0,0,[Vt(rr.finalizedChunks.length),rr.finalizedChunks.map((rr=>Vt(rr.offset)))]),rs=rr=>kp("ctts",1,0,[Vt(rr.compositionTimeOffsetTable.length),rr.compositionTimeOffsetTable.map((rr=>[Vt(rr.sampleCount),zt(rr.sampleCompositionTimeOffset)]))]),Ls=rr=>{let Lr=1/0,tr=-1/0,pr=1/0,sr=-1/0;ir(rr.compositionTimeOffsetTable.length>0),ir(rr.samples.length>0);for(let Cr=0;Cr<rr.compositionTimeOffsetTable.length;Cr++){const pr=rr.compositionTimeOffsetTable[Cr];Lr=Math.min(Lr,pr.sampleCompositionTimeOffset),tr=Math.max(tr,pr.sampleCompositionTimeOffset)}for(let Cr=0;Cr<rr.samples.length;Cr++){const Lr=rr.samples[Cr];pr=Math.min(pr,Ms(Lr.timestamp,rr.timescale)),sr=Math.max(sr,Ms(Lr.timestamp+Lr.duration,rr.timescale))}const Kr=Math.max(-Lr,0);return sr>=2**31?null:kp("cslg",0,0,[zt(Kr),zt(Lr),zt(tr),zt(pr),zt(sr)])},ts=rr=>bp("mvex",void 0,rr.map(ps)),ps=rr=>kp("trex",0,0,[Vt(rr.track.id),Vt(1),Vt(0),Vt(0),Vt(0)]),ss=(rr,Lr)=>bp("moof",void 0,[Ks(rr),...Lr.map(bs)]),Ks=rr=>kp("mfhd",0,0,[Vt(rr)]),Cs=rr=>{let Lr=0,tr=0;const pr="delta"===rr.type;return tr|=+pr,Lr|=pr?1:2,Lr<<24|tr<<16},bs=rr=>bp("traf",void 0,[ks(rr),Ss(rr),Rs(rr)]),ks=rr=>{ir(rr.currentChunk);let Lr=0;Lr|=8,Lr|=16,Lr|=32,Lr|=131072;const tr=rr.currentChunk.samples[1]??rr.currentChunk.samples[0],pr={duration:tr.timescaleUnitsToNextSample,size:tr.size,flags:Cs(tr)};return kp("tfhd",0,131128,[Vt(rr.track.id),Vt(pr.duration),Vt(pr.size),Vt(pr.flags)])},Ss=rr=>(ir(rr.currentChunk),kp("tfdt",1,0,[Ut(Ms(rr.currentChunk.startTimestamp,rr.timescale))])),Rs=rr=>{ir(rr.currentChunk);const Lr=rr.currentChunk.samples.map((rr=>rr.timescaleUnitsToNextSample)),tr=rr.currentChunk.samples.map((rr=>rr.size)),pr=rr.currentChunk.samples.map(Cs),sr=rr.currentChunk.samples.map((Lr=>Ms(Lr.timestamp-Lr.decodeTimestamp,rr.timescale))),Kr=new Set(Lr),Cr=new Set(tr),br=new Set(pr),kr=new Set(sr),Sr=2===br.size&&pr[0]!==pr[1],Rr=Kr.size>1,Nr=Cr.size>1,yr=!Sr&&br.size>1,qr=kr.size>1||[...kr].some((rr=>0!==rr));let Br=0;return Br|=1,Br|=4*+Sr,Br|=256*+Rr,Br|=512*+Nr,Br|=1024*+yr,Br|=2048*+qr,kp("trun",1,Br,[Vt(rr.currentChunk.samples.length),Vt(rr.currentChunk.offset-rr.currentChunk.moofOffset||0),Sr?Vt(pr[0]):[],rr.currentChunk.samples.map(((rr,Kr)=>[Rr?Vt(Lr[Kr]):[],Nr?Vt(tr[Kr]):[],yr?Vt(pr[Kr]):[],qr?zt(sr[Kr]):[]]))])},Ns=rr=>kp("tfra",1,0,[Vt(rr.track.id),Vt(63),Vt(rr.finalizedChunks.length),rr.finalizedChunks.map((Lr=>[Ut(Ms(Lr.samples[0].timestamp,rr.timescale)),Ut(Lr.moofOffset),Vt(Lr.trafIndex+1),Vt(1),Vt(1)]))]),ys=()=>kp("mfro",0,0,[Vt(0)]),qs=()=>bp("vtte"),Bs=(rr,Lr,tr,pr,sr)=>bp("vttc",void 0,[null!==sr?bp("vsid",[zt(sr)]):null,null!==tr?bp("iden",[...Mr.encode(tr)]):null,null!==Lr?bp("ctim",[...Mr.encode(dt(Lr))]):null,null!==pr?bp("sttg",[...Mr.encode(pr)]):null,bp("payl",[...Mr.encode(rr)])]),as=rr=>bp("vtta",[...Mr.encode(rr)]),es=rr=>{const Lr=[],tr=rr.format._options.metadataFormat??"auto",pr=rr.output._metadataTags;if("mdir"===tr||"auto"===tr&&!rr.isQuickTime){const rr=gs(pr);rr&&Lr.push(rr)}else if("mdta"===tr){const rr=cs(pr);rr&&Lr.push(rr)}else("udta"===tr||"auto"===tr&&rr.isQuickTime)&&Zs(Lr,rr.output._metadataTags);return 0===Lr.length?null:bp("udta",void 0,Lr)},Zs=(rr,Lr)=>{for(const{key:tr,value:pr}of kL(Lr))switch(tr){case"title":rr.push(vs("\\xa9nam",pr));break;case"description":rr.push(vs("\\xa9des",pr));break;case"artist":rr.push(vs("\\xa9ART",pr));break;case"album":rr.push(vs("\\xa9alb",pr));break;case"albumArtist":rr.push(vs("albr",pr));break;case"genre":rr.push(vs("\\xa9gen",pr));break;case"date":rr.push(vs("\\xa9day",pr.toISOString().slice(0,10)));break;case"comment":rr.push(vs("\\xa9cmt",pr));break;case"lyrics":rr.push(vs("\\xa9lyr",pr));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:rL(tr)}if(Lr.raw)for(const tr in Lr.raw){const pr=Lr.raw[tr];null==pr||4!==tr.length||rr.some((rr=>rr.type===tr))||("string"===typeof pr?rr.push(vs(tr,pr)):pr instanceof Uint8Array&&rr.push(bp(tr,Array.from(pr))))}},vs=(rr,Lr)=>{const tr=Mr.encode(Lr);return bp(rr,[mt(tr.length),mt(is("und")),Array.from(tr)])},ws={"image/jpeg":13,"image/png":14,"image/bmp":27},xs=(rr,Lr)=>{const tr=[];for(const{key:pr,value:sr}of kL(rr))switch(pr){case"title":tr.push({key:Lr?"title":"\\xa9nam",value:ls(sr)});break;case"description":tr.push({key:Lr?"description":"\\xa9des",value:ls(sr)});break;case"artist":tr.push({key:Lr?"artist":"\\xa9ART",value:ls(sr)});break;case"album":tr.push({key:Lr?"album":"\\xa9alb",value:ls(sr)});break;case"albumArtist":tr.push({key:Lr?"album_artist":"aART",value:ls(sr)});break;case"comment":tr.push({key:Lr?"comment":"\\xa9cmt",value:ls(sr)});break;case"genre":tr.push({key:Lr?"genre":"\\xa9gen",value:ls(sr)});break;case"beatsPerMinute":Lr||tr.push({key:"tmpo",value:bp("data",[Vt(21),Vt(0),mt(sr)])});break;case"lyrics":tr.push({key:Lr?"lyrics":"\\xa9lyr",value:ls(sr)});break;case"date":tr.push({key:Lr?"date":"\\xa9day",value:ls(sr.toISOString().slice(0,10))});break;case"images":for(const rr of sr)"coverFront"===rr.kind&&tr.push({key:"covr",value:bp("data",[Vt(ws[rr.mimeType]??0),Vt(0),Array.from(rr.data)])});break;case"trackNumber":if(Lr){const Lr=void 0!==rr.tracksTotal?`${sr}/${rr.tracksTotal}`:sr.toString();tr.push({key:"track",value:ls(Lr)})}else tr.push({key:"trkn",value:bp("data",[Vt(0),Vt(0),mt(0),mt(sr),mt(rr.tracksTotal??0),mt(0)])});break;case"discNumber":Lr||tr.push({key:"disc",value:bp("data",[Vt(0),Vt(0),mt(0),mt(sr),mt(rr.discsTotal??0),mt(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:rL(pr)}if(rr.raw)for(const pr in rr.raw){const sr=rr.raw[pr];null==sr||!Lr&&4!==pr.length||tr.some((rr=>rr.key===pr))||("string"===typeof sr?tr.push({key:pr,value:ls(sr)}):sr instanceof Uint8Array?tr.push({key:pr,value:bp("data",[Vt(0),Vt(0),Array.from(sr)])}):sr instanceof BL&&tr.push({key:pr,value:bp("data",[Vt(ws[sr.mimeType]??0),Vt(0),Array.from(sr.data)])}))}return tr},gs=rr=>{const Lr=xs(rr,!1);return 0===Lr.length?null:kp("meta",0,0,void 0,[jp(!1,"mdir","","appl"),bp("ilst",void 0,Lr.map((rr=>bp(rr.key,void 0,[rr.value]))))])},cs=rr=>{const Lr=xs(rr,!0);return 0===Lr.length?null:bp("meta",void 0,[jp(!1,"mdta",""),kp("keys",0,0,[Vt(Lr.length)],Lr.map((rr=>bp("mdta",[...Mr.encode(rr.key)])))),bp("ilst",void 0,Lr.map(((rr,Lr)=>{const tr=String.fromCharCode(...Vt(Lr+1));return bp(tr,void 0,[rr.value])})))])},ls=rr=>bp("data",[Vt(1),Vt(0),...Mr.encode(rr)]),fs=(rr,Lr)=>{switch(rr){case"avc":return Lr.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return Lr}},us={avc:rr=>rr.info.decoderConfig&&bp("avcC",[...dr(rr.info.decoderConfig.description)]),hevc:rr=>rr.info.decoderConfig&&bp("hvcC",[...dr(rr.info.decoderConfig.description)]),vp8:Tp,vp9:Tp,av1:rr=>bp("av1C",xt(rr.info.decoderConfig.codec)),prores:null},Hs=(rr,Lr,tr)=>{switch(rr){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return Lr}if(tr)switch(rr){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(rr){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},Es=(rr,Lr)=>{switch(rr){case"aac":case"mp3":case"vorbis":return Wp;case"opus":return Ap;case"flac":return dp;case"ac3":return Xp;case"eac3":return Mp;case"dts":return hp}if(Lr)switch(rr){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Pp}else switch(rr){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Ip}return null},Ys={webvtt:"wvtt"},Fs={webvtt:rr=>bp("vttC",[...Mr.encode(rr.info.config.description)])},is=rr=>{ir(3===rr.length);let Lr=0;for(let tr=0;tr<3;tr++)Lr<<=5,Lr+=rr.charCodeAt(tr)-96;return Lr};class ns{constructor(rr,Lr){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,rr._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=rr,rr._setMonotonicity(Lr),rr._writerAcquired=!0}start(){ir(!this.started),this.target._start(),this.started=!0}write(rr){ir(this.started&&!this.finalized),this.maybeTrackWrites(rr),this.target._write(rr,this.pos),this.pos+=rr.byteLength}seek(rr){this.pos=rr}getPos(){return this.pos}async flush(){return ir(this.started&&!this.finalized),this.target._flush()}async finalize(){ir(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(rr){if(!this.trackedWrites)return;let Lr=this.getPos();if(Lr<this.trackedStart){if(Lr+rr.byteLength<=this.trackedStart)return;rr=rr.subarray(this.trackedStart-Lr),Lr=0}const tr=Lr+rr.byteLength-this.trackedStart;let pr=this.trackedWrites.byteLength;for(;pr<tr;)pr*=2;if(pr!==this.trackedWrites.byteLength){const rr=new Uint8Array(pr);rr.set(this.trackedWrites,0),this.trackedWrites=rr}this.trackedWrites.set(rr,Lr-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,Lr+rr.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const rr={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,rr}}tr(16);class Ds extends yL{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(rr){!1!==this._monotonicity&&(this._monotonicity=rr)}_dispatchWrite(rr,Lr){this.onwrite?.(rr,Lr),this._emit("write",{start:rr,end:Lr})}slice(rr){if(!Number.isInteger(rr)||rr<0)throw new TypeError("offset must be a non-negative integer.");return new Os(this,rr)}}const Ts=65536,Ws=2**32;class Ps extends Ds{constructor(){let rr=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!rr||"object"!==typeof rr)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==rr.onFinalize&&"function"!==typeof rr.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=rr,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Ts,{maxByteLength:Ws})}catch{this._buffer=new ArrayBuffer(Ts),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Ts);this._bytes=new Uint8Array(this._buffer)}_ensureSize(rr){let Lr=this._buffer.byteLength;for(;Lr<rr;)Lr*=2;if(Lr!==this._buffer.byteLength){if(Lr>Ws)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(Lr);else{const rr=new ArrayBuffer(Lr),tr=new Uint8Array(rr);tr.set(this._bytes,0),this._buffer=rr,this._bytes=tr}}}_start(){}_write(rr,Lr){this._ensureSize(Lr+rr.byteLength),this._bytes.set(rr,Lr),this._maxPos=Math.max(this._maxPos,Lr+rr.byteLength),this._dispatchWrite(Lr,Lr+rr.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(rr,Lr){return this._bytes.slice(rr,Lr)}}class os extends Ds{_start(){}_write(rr,Lr){this._dispatchWrite(Lr,Lr+rr.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class Os extends Ds{constructor(rr,Lr){super(),this._baseTarget=rr,this._offset=Lr}_start(){}_write(rr,Lr){this._baseTarget._write(rr,this._offset+Lr),this._dispatchWrite(Lr,Lr+rr.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(rr){super._setMonotonicity(rr),this._baseTarget._setMonotonicity(rr)}}class As{constructor(rr,Lr){if(this.rootPath=rr,this.getTarget=Lr,"string"!==typeof rr)throw new TypeError("rootPath must be a string.");if("function"!==typeof Lr)throw new TypeError("getTarget must be a function.")}}const ds=rr=>{const Lr=rr.filePos,tr=Wt(rr,9),pr=new eL(tr);if(4095!==pr.readBits(12))return null;pr.skipBits(1);if(0!==pr.readBits(2))return null;const sr=pr.readBits(1),Kr=pr.readBits(2)+1,Cr=pr.readBits(4);if(15===Cr)return null;pr.skipBits(1);const br=pr.readBits(3);if(0===br)throw new Error("ADTS frames with channel configuration 0 are not supported.");pr.skipBits(1),pr.skipBits(1),pr.skipBits(1),pr.skipBits(1);const kr=pr.readBits(13);pr.skipBits(11);const Sr=pr.readBits(2)+1;if(1!==Sr)throw new Error("ADTS frames with more than one AAC frame are not supported.");let Rr=null;return 1===sr?rr.filePos-=2:Rr=pr.readBits(16),{objectType:Kr,samplingFrequencyIndex:Cr,channelConfiguration:br,frameLength:kr,numberOfAacFrames:Sr,crcCheck:Rr,startPos:Lr}},Is=57600,Xs=rr=>{const Lr={},tr=rr.track;return void 0!==tr.metadata.name&&(Lr.name=tr.metadata.name),Lr},Ms=function(rr,Lr){const tr=rr*Lr;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(tr):tr},hs=rr=>{if(0===rr.samples.length)return 0;let Lr=1/0,tr=-1/0;for(let pr=0;pr<rr.samples.length;pr++){const sr=rr.samples[pr];sr.timestamp<Lr&&(Lr=sr.timestamp),sr.timestamp+sr.duration>tr&&(tr=sr.timestamp+sr.duration)}return Lr===1/0?0:tr-Lr};class ms extends Ot{constructor(rr,Lr){super(rr),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new Ps,this.auxWriter=new ns(this.auxTarget,!1),this.auxBoxWriter=new It(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=Ur(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=Lr,this.formatOptions={...Lr._options},this.isQuickTime=Lr instanceof ZK,this.isCmaf=Lr instanceof eK,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(Lr instanceof eK?1/0:1),this.auxWriter.start()}async start(){const rr=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((rr=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:rr instanceof Ps)),this.boxWriter=new It(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof Ps&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const rr=await this.output._getInitTarget(),Lr=new ns(rr,!0);Lr.start(),this.initWriter=Lr,this.initBoxWriter=new It(Lr)}const Lr=this.output.tracks.some((rr=>rr.isVideoTrack()&&"avc"===rr.source._codec));{const rr=this.initBoxWriter??this.boxWriter;if(ir(rr),this.formatOptions.onFtyp&&rr.writer.startTrackingWrites(),rr.writeBox((rr=>{const Lr=512;return rr.isQuickTime?bp("ftyp",[Kp("qt  "),Vt(Lr),Kp("qt  ")]):rr.fragmented?rr.cmaf?bp("ftyp",[Kp("iso5"),Vt(Lr),Kp("iso5"),Kp("iso6"),Kp("mp41"),Kp("cmfc"),Kp("dash")]):bp("ftyp",[Kp("iso5"),Vt(Lr),Kp("iso5"),Kp("iso6"),Kp("mp41")]):bp("ftyp",[Kp("isom"),Vt(Lr),Kp("isom"),rr.holdsAvc?Kp("avc1"):[],Kp("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:Lr,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:Lr,start:tr}=rr.writer.stopTrackingWrites();this.formatOptions.onFtyp(Lr,tr)}this.ftypSize=rr.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const tr of this.output.tracks)if(void 0===tr.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(ir(this.writer),ir(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Np(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const tr of this.output.tracks)tr.isVideoTrack()&&tr.metadata.decoderConfig?this.getVideoTrackData(tr,tr.metadata.primingPacket??null,{decoderConfig:tr.metadata.decoderConfig}):tr.isAudioTrack()&&tr.metadata.decoderConfig&&this.getAudioTrackData(tr,tr.metadata.primingPacket??null,{decoderConfig:tr.metadata.decoderConfig});rr()}allTracksAreKnown(){for(const rr of this.output.tracks)if(!rr.source._closed&&!this.trackDatas.some((Lr=>Lr.track===rr)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const rr=this.trackDatas.map((rr=>{if("video"===rr.type)return rr.info.decoderConfig.codec;if("audio"===rr.type)return rr.info.decoderConfig.codec;return{webvtt:"wvtt"}[rr.track.source._codec]}));return(rr=>{let Lr=(rr.hasVideo?"video/":rr.hasAudio?"audio/":"application/")+(rr.isQuickTime?"quicktime":"mp4");rr.codecStrings.length>0&&(Lr+=`; codecs="${[...new Set(rr.codecStrings)].join(", ")}"`);return Lr})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((rr=>"video"===rr.type)),hasAudio:this.trackDatas.some((rr=>"audio"===rr.type)),codecStrings:rr})}getVideoTrackData(rr,Lr,tr){const pr=this.trackDatas.find((Lr=>Lr.track===rr));if(pr)return pr;Yt(tr,rr.source._codec),ir(tr),ir(tr.decoderConfig);const sr={...tr.decoderConfig};ir(void 0!==sr.codedWidth),ir(void 0!==sr.codedHeight);let Kr=!1;if("avc"!==rr.source._codec||sr.description){if("hevc"===rr.source._codec&&!sr.description){if(!Lr)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const rr=OL(Lr.data);if(!rr)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");sr.description=(rr=>{const Lr=[];Lr.push(rr.configurationVersion),Lr.push((3&rr.generalProfileSpace)<<6|(1&rr.generalTierFlag)<<5|31&rr.generalProfileIdc),Lr.push(rr.generalProfileCompatibilityFlags>>>24&255),Lr.push(rr.generalProfileCompatibilityFlags>>>16&255),Lr.push(rr.generalProfileCompatibilityFlags>>>8&255),Lr.push(255&rr.generalProfileCompatibilityFlags),Lr.push(...rr.generalConstraintIndicatorFlags),Lr.push(255&rr.generalLevelIdc),Lr.push(240|rr.minSpatialSegmentationIdc>>8&15),Lr.push(255&rr.minSpatialSegmentationIdc),Lr.push(252|3&rr.parallelismType),Lr.push(252|3&rr.chromaFormatIdc),Lr.push(248|7&rr.bitDepthLumaMinus8),Lr.push(248|7&rr.bitDepthChromaMinus8),Lr.push(rr.avgFrameRate>>8&255),Lr.push(255&rr.avgFrameRate),Lr.push((3&rr.constantFrameRate)<<6|(7&rr.numTemporalLayers)<<3|(1&rr.temporalIdNested)<<2|3&rr.lengthSizeMinusOne),Lr.push(255&rr.arrays.length);for(const tr of rr.arrays){Lr.push((1&tr.arrayCompleteness)<<7|63&tr.nalUnitType),Lr.push(tr.nalUnits.length>>8&255),Lr.push(255&tr.nalUnits.length);for(const rr of tr.nalUnits){Lr.push(rr.length>>8&255),Lr.push(255&rr.length);for(let tr=0;tr<rr.length;tr++)Lr.push(rr[tr])}}return new Uint8Array(Lr)})(rr),Kr=!0}}else{if(!Lr)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const rr=TL(Lr.data);if(!rr)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");sr.description=(rr=>{const Lr=[];Lr.push(rr.configurationVersion),Lr.push(rr.avcProfileIndication),Lr.push(rr.profileCompatibility),Lr.push(rr.avcLevelIndication),Lr.push(252|3&rr.lengthSizeMinusOne),Lr.push(224|31&rr.sequenceParameterSets.length);for(const tr of rr.sequenceParameterSets){const rr=tr.byteLength;Lr.push(rr>>8),Lr.push(255&rr);for(let pr=0;pr<rr;pr++)Lr.push(tr[pr])}Lr.push(rr.pictureParameterSets.length);for(const tr of rr.pictureParameterSets){const rr=tr.byteLength;Lr.push(rr>>8),Lr.push(255&rr);for(let pr=0;pr<rr;pr++)Lr.push(tr[pr])}if((100===rr.avcProfileIndication||110===rr.avcProfileIndication||122===rr.avcProfileIndication||144===rr.avcProfileIndication)&&null!==rr.chromaFormat){ir(null!==rr.bitDepthLumaMinus8),ir(null!==rr.bitDepthChromaMinus8),ir(null!==rr.sequenceParameterSetExt),Lr.push(252|3&rr.chromaFormat),Lr.push(248|7&rr.bitDepthLumaMinus8),Lr.push(248|7&rr.bitDepthChromaMinus8),Lr.push(rr.sequenceParameterSetExt.length);for(const tr of rr.sequenceParameterSetExt){const rr=tr.byteLength;Lr.push(rr>>8),Lr.push(255&rr);for(let pr=0;pr<rr;pr++)Lr.push(tr[pr])}}return new Uint8Array(Lr)})(rr),Kr=!0}const Cr=((rr,Lr)=>{const tr=rr<0?-1:1;let pr=0,sr=1,Kr=1,Cr=0,br=rr=Math.abs(rr);for(;;){const rr=Math.floor(br),kr=rr*Kr+pr,Sr=rr*Cr+sr;if(Sr>Lr)return{num:tr*Kr,den:Cr};if(pr=Kr,sr=Cr,Kr=kr,Cr=Sr,br=1/(br-rr),!isFinite(br))break}return{num:tr*Kr,den:Cr}})(1/(rr.metadata.frameRate??Is),1e6).den,br=sr.displayAspectWidth,kr=sr.displayAspectHeight,Sr=void 0===br||void 0===kr?{num:1,den:1}:RL({num:br*sr.codedHeight,den:kr*sr.codedWidth}),Rr="ap4h"===sr.codec||"ap4x"===sr.codec,Nr={muxer:this,track:rr,type:"video",info:{width:sr.codedWidth,height:sr.codedHeight,pixelAspectRatio:Sr,decoderConfig:sr,requiresAnnexBTransformation:Kr,hasAlphaChannel:Rr},timescale:Cr,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:rr.source._nominalBitrate??rr.metadata.averageBitrate??0,maxBitrate:rr.source._nominalBitrate??rr.metadata.bitrate??0};return this.trackDatas.push(Nr),this.trackDatas.sort(((rr,Lr)=>rr.track.id-Lr.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Nr}getAudioTrackData(rr,Lr,tr){const pr=this.trackDatas.find((Lr=>Lr.track===rr));if(pr)return pr;it(tr,rr.source._codec),ir(tr),ir(tr.decoderConfig);const sr={...tr.decoderConfig};let Kr=!1;if("aac"===rr.source._codec&&!sr.description){if(!Lr)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const rr=ds(Tt.tempFromBytes(Lr.data));if(!rr)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const tr=ZL[rr.samplingFrequencyIndex],pr=vL[rr.channelConfiguration];if(void 0===tr||void 0===pr)throw new Error("Invalid ADTS frame header.");sr.description=wL({objectType:rr.objectType,outputSampleRate:tr,outputNumberOfChannels:pr}),Kr=!0}if(!Lr){if("ac3"===rr.source._codec||"eac3"===rr.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===rr.source._codec)throw new Error("DTS requires a priming packet.")}const Cr={muxer:this,track:rr,type:"audio",info:{numberOfChannels:tr.decoderConfig.numberOfChannels,sampleRate:tr.decoderConfig.sampleRate,decoderConfig:sr,requiresPcmTransformation:!this.isFragmented&&yt.includes(rr.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:Kr,primingPacket:Lr},timescale:sr.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:rr.source._nominalBitrate??rr.metadata.averageBitrate??0,maxBitrate:rr.source._nominalBitrate??rr.metadata.bitrate??0};return this.trackDatas.push(Cr),this.trackDatas.sort(((rr,Lr)=>rr.track.id-Lr.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Cr}getSubtitleTrackData(rr,Lr){const tr=this.trackDatas.find((Lr=>Lr.track===rr));if(tr)return tr;nt(Lr),ir(Lr),ir(Lr.config);const pr={muxer:this,track:rr,type:"subtitle",info:{config:Lr.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:rr.source._nominalBitrate??rr.metadata.averageBitrate??0,maxBitrate:rr.source._nominalBitrate??rr.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(pr),this.trackDatas.sort(((rr,Lr)=>rr.track.id-Lr.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),pr}async addEncodedVideoPacket(rr,Lr,tr){const pr=await this.mutex.acquire();try{const pr=this.getVideoTrackData(rr,Lr,tr);let sr=Lr.data;if(pr.info.requiresAnnexBTransformation){const rr=[...FL(sr)].map((rr=>sr.subarray(rr.offset,rr.offset+rr.length)));if(0===rr.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");sr=DL(rr,4)}this.validateTimestamp(pr.track,Lr.timestamp,"key"===Lr.type);const Kr=this.createSampleForTrack(pr,sr,Lr.timestamp,Lr.duration,Lr.type);await this.registerSample(pr,Kr)}finally{pr()}}async addEncodedAudioPacket(rr,Lr,tr){const pr=await this.mutex.acquire();try{const pr=this.getAudioTrackData(rr,Lr,tr);let sr=Lr.data;if(pr.info.requiresAdtsStripping){const rr=ds(Tt.tempFromBytes(sr));if(!rr)throw new Error("Expected ADTS frame, didn\'t get one.");const Lr=null===rr.crcCheck?7:9;sr=sr.subarray(Lr)}this.validateTimestamp(pr.track,Lr.timestamp,"key"===Lr.type);let Kr=Lr.timestamp,Cr=Lr.duration;if(pr.info.requiresPcmTransformation){const rr=gt(pr.info.decoderConfig.codec).sampleSize*pr.info.numberOfChannels;if(Cr=sr.byteLength/rr/pr.info.sampleRate,null!==pr.info.expectedNextPcmPacketTimestamp){const rr=Kr-pr.info.expectedNextPcmPacketTimestamp;if(rr<.01)Kr=pr.info.expectedNextPcmPacketTimestamp;else{const Lr=await this.padWithSilence(pr,pr.info.expectedNextPcmPacketTimestamp,rr);Kr=pr.info.expectedNextPcmPacketTimestamp+Lr}}pr.info.expectedNextPcmPacketTimestamp=Kr+Cr}const br=this.createSampleForTrack(pr,sr,Kr,Cr,Lr.type);await this.registerSample(pr,br)}finally{pr()}}async padWithSilence(rr,Lr,tr){const pr=Ms(tr,rr.timescale);if(tr=pr/rr.timescale,pr>0){const{sampleSize:sr,silentValue:Kr}=gt(rr.info.decoderConfig.codec),Cr=pr*rr.info.numberOfChannels,br=new Uint8Array(sr*Cr).fill(Kr),kr=this.createSampleForTrack(rr,new Uint8Array(br.buffer),Lr,tr,"key");await this.registerSample(rr,kr)}return tr}async addSubtitleCue(rr,Lr,tr){const pr=await this.mutex.acquire();try{const pr=this.getSubtitleTrackData(rr,tr);this.validateTimestamp(pr.track,Lr.timestamp,!0),"webvtt"===rr.source._codec&&(pr.cueQueue.push(Lr),await this.processWebVTTCues(pr,Lr.timestamp))}finally{pr()}}async processWebVTTCues(rr,Lr){for(;rr.cueQueue.length>0;){rr.lastCueEndTimestamp??=Math.min(0,rr.cueQueue[0].timestamp);const tr=new Set([]);for(const kr of rr.cueQueue)ir(kr.timestamp<=Lr),ir(rr.lastCueEndTimestamp<=kr.timestamp+kr.duration),tr.add(Math.max(kr.timestamp,rr.lastCueEndTimestamp)),tr.add(kr.timestamp+kr.duration);const pr=[...tr].sort(((rr,Lr)=>rr-Lr)),sr=pr[0],Kr=pr[1]??sr;if(Lr<Kr)break;if(rr.lastCueEndTimestamp<sr){this.auxWriter.seek(0);const Lr=qs();this.auxBoxWriter.writeBox(Lr);const tr=this.auxTarget._getSlice(0,this.auxWriter.getPos()),pr=this.createSampleForTrack(rr,tr,rr.lastCueEndTimestamp,sr-rr.lastCueEndTimestamp,"key");await this.registerSample(rr,pr),rr.lastCueEndTimestamp=sr}this.auxWriter.seek(0);for(let Lr=0;Lr<rr.cueQueue.length;Lr++){const tr=rr.cueQueue[Lr];if(tr.timestamp>=Kr)break;At.lastIndex=0;const pr=At.test(tr.text),Cr=tr.timestamp+tr.duration;let br=rr.cueToSourceId.get(tr);if(void 0===br&&Kr<Cr&&(br=rr.nextSourceId++,rr.cueToSourceId.set(tr,br)),tr.notes){const rr=as(tr.notes);this.auxBoxWriter.writeBox(rr)}const kr=Bs(tr.text,pr?sr:null,tr.identifier??null,tr.settings??null,br??null);this.auxBoxWriter.writeBox(kr),Cr===Kr&&rr.cueQueue.splice(Lr--,1)}const Cr=this.auxTarget._getSlice(0,this.auxWriter.getPos()),br=this.createSampleForTrack(rr,Cr,sr,Kr-sr,"key");await this.registerSample(rr,br),rr.lastCueEndTimestamp=Kr}}createSampleForTrack(rr,Lr,tr,pr,sr){return{timestamp:tr,decodeTimestamp:tr,duration:pr,data:Lr,size:Lr.byteLength,type:sr,timescaleUnitsToNextSample:Ms(pr,rr.timescale)}}processTimestamps(rr,Lr){if(0===rr.timestampProcessingQueue.length)return;if("audio"===rr.type&&rr.info.requiresPcmTransformation){ir(!this.isFragmented),rr.startTimestampOffset??=rr.timestampProcessingQueue[0].timestamp;let Lr=0;for(let tr=0;tr<rr.timestampProcessingQueue.length;tr++){const pr=rr.timestampProcessingQueue[tr];Lr+=Ms(pr.duration,rr.timescale)}if(0===rr.timeToSampleTable.length)rr.timeToSampleTable.push({sampleCount:Lr,sampleDelta:1});else{Pr(rr.timeToSampleTable).sampleCount+=Lr}return void(rr.timestampProcessingQueue.length=0)}const tr=rr.timestampProcessingQueue.map((rr=>rr.timestamp)).sort(((rr,Lr)=>rr-Lr));this.isFragmented?rr.startTimestampOffset??=Math.min(tr[0],0):rr.startTimestampOffset??=tr[0];for(let pr=0;pr<rr.timestampProcessingQueue.length;pr++){const Lr=rr.timestampProcessingQueue[pr];Lr.decodeTimestamp=tr[pr];const sr=Ms(Lr.timestamp-Lr.decodeTimestamp,rr.timescale),Kr=Ms(Lr.duration,rr.timescale);if(null!==rr.lastTimescaleUnits){ir(rr.lastSample);const tr=Ms(Lr.decodeTimestamp,rr.timescale,!1),pr=Math.round(tr-rr.lastTimescaleUnits);if(ir(pr>=0),rr.lastTimescaleUnits+=pr,rr.lastSample.timescaleUnitsToNextSample=pr,!this.isFragmented){let Lr=Pr(rr.timeToSampleTable);if(ir(Lr),1===Lr.sampleCount){Lr.sampleDelta=pr;const tr=rr.timeToSampleTable[rr.timeToSampleTable.length-2];tr&&tr.sampleDelta===pr&&(tr.sampleCount++,rr.timeToSampleTable.pop(),Lr=tr)}else Lr.sampleDelta!==pr&&(Lr.sampleCount--,rr.timeToSampleTable.push(Lr={sampleCount:1,sampleDelta:pr}));Lr.sampleDelta===Kr?Lr.sampleCount++:rr.timeToSampleTable.push({sampleCount:1,sampleDelta:Kr});const tr=Pr(rr.compositionTimeOffsetTable);ir(tr),tr.sampleCompositionTimeOffset===sr?tr.sampleCount++:rr.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:sr})}}else rr.lastTimescaleUnits=Ms(Lr.decodeTimestamp,rr.timescale,!1),this.isFragmented||(rr.timeToSampleTable.push({sampleCount:1,sampleDelta:Kr}),rr.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:sr}));rr.lastSample=Lr}if(rr.timestampProcessingQueue.length=0,ir(rr.lastSample),ir(null!==rr.lastTimescaleUnits),void 0!==Lr&&0===rr.lastSample.timescaleUnitsToNextSample){ir("key"===Lr.type);const tr=Ms(Lr.timestamp,rr.timescale,!1),pr=Math.round(tr-rr.lastTimescaleUnits);rr.lastSample.timescaleUnitsToNextSample=pr}}async registerSample(rr,Lr){"key"===Lr.type&&this.processTimestamps(rr,Lr),rr.timestampProcessingQueue.push(Lr),this.isFragmented?(rr.sampleQueue.push(Lr),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(rr,Lr):await this.addSampleToTrack(rr,Lr)}async addSampleToTrack(rr,Lr){if(!this.isFragmented&&(rr.samples.push(Lr),"reserve"===this.fastStart)){const Lr=rr.track.metadata.maximumPacketCount;if(ir(void 0!==Lr),rr.samples.length>Lr)throw new Error(`Track #${rr.track.id} has already reached the maximum packet count (${Lr}). Either add less packets or increase the maximum packet count.`)}let tr=!1;if(rr.currentChunk){rr.currentChunk.startTimestamp=Math.min(rr.currentChunk.startTimestamp,Lr.timestamp);const pr=Lr.timestamp-rr.currentChunk.startTimestamp;if(this.isFragmented){const sr=this.trackDatas.every((tr=>{if(rr===tr)return"key"===Lr.type;const pr=tr.sampleQueue[0];return pr?"key"===pr.type:tr.closed}));pr>=this.minimumFragmentDuration&&sr&&Lr.timestamp>this.maxWrittenTimestamp&&(tr=!0,await this.finalizeFragment())}else tr=pr>=.5}else tr=!0;tr&&(rr.currentChunk&&await this.finalizeCurrentChunk(rr),rr.currentChunk={startTimestamp:Lr.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),ir(rr.currentChunk),rr.currentChunk.samples.push(Lr),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,Lr.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,Lr.timestamp+Lr.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,Lr.timestamp))}async finalizeCurrentChunk(rr){if(ir(!this.isFragmented),ir(this.writer),!rr.currentChunk)return;rr.finalizedChunks.push(rr.currentChunk),this.finalizedChunks.push(rr.currentChunk);let Lr=rr.currentChunk.samples.length;if("audio"===rr.type&&rr.info.requiresPcmTransformation&&(Lr=rr.currentChunk.samples.reduce(((Lr,tr)=>Lr+Ms(tr.duration,rr.timescale)),0)),0!==rr.compactlyCodedChunkTable.length&&Pr(rr.compactlyCodedChunkTable).samplesPerChunk===Lr||rr.compactlyCodedChunkTable.push({firstChunk:rr.finalizedChunks.length,samplesPerChunk:Lr}),"in-memory"!==this.fastStart){rr.currentChunk.offset=this.writer.getPos();for(const Lr of rr.currentChunk.samples)ir(Lr.data),this.writer.write(Lr.data),Lr.data=null;await this.writer.flush()}else rr.currentChunk.offset=0}async interleaveSamples(){let rr=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(ir(this.isFragmented),rr||this.allTracksAreKnown())rr:for(;;){let Lr=null,tr=1/0;for(const sr of this.trackDatas){if(!rr&&0===sr.sampleQueue.length&&!sr.closed)break rr;sr.sampleQueue.length>0&&sr.sampleQueue[0].timestamp<tr&&(Lr=sr,tr=sr.sampleQueue[0].timestamp)}if(!Lr)break;const pr=Lr.sampleQueue.shift();await this.addSampleToTrack(Lr,pr)}}async finalizeFragment(){let rr=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(ir(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const rr=this.initBoxWriter??this.boxWriter;ir(rr),this.formatOptions.onMoov&&rr.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const Lr=yp(this);if(rr.writeBox(Lr),this.formatOptions.onMoov){const{data:Lr,start:tr}=rr.writer.stopTrackingWrites();this.formatOptions.onMoov(Lr,tr)}if(this.isCmaf){ir(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new It(this.writer);const rr=this.boxWriter.measureBox(Sp()),Lr=this.boxWriter.measureBox(Rp(this,0));this.segmentHeaderSize=rr+Lr,this.writer.seek(this.segmentHeaderSize)}}ir(this.writer),ir(this.boxWriter);const Lr=this.trackDatas.filter((rr=>rr.currentChunk));if(0===Lr.length)return void(rr&&await this.writer.flush());const tr=this.nextFragmentNumber++,pr=ss(tr,Lr),sr=this.writer.getPos(),Kr=sr+this.boxWriter.measureBox(pr);let Cr=Kr+8,br=1/0;for(let yr=0;yr<Lr.length;yr++){const rr=Lr[yr];ir(rr.currentChunk),ir(null!==rr.startTimestampOffset),rr.currentChunk.offset=Cr,rr.currentChunk.moofOffset=sr,rr.currentChunk.trafIndex=yr,rr.currentChunk.startTimestamp-=rr.startTimestampOffset;for(const Lr of rr.currentChunk.samples)Cr+=Lr.size,Lr.timestamp-=rr.startTimestampOffset,Lr.decodeTimestamp-=rr.startTimestampOffset;br=Math.min(br,rr.currentChunk.startTimestamp)}const kr=Cr-Kr,Sr=kr>=2**32;if(Sr)for(const yr of Lr)yr.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const Rr=ss(tr,Lr);if(this.boxWriter.writeBox(Rr),this.formatOptions.onMoof){const{data:rr,start:Lr}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(rr,Lr,br)}ir(this.writer.getPos()===Kr),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const Nr=Np(Sr);Nr.size=kr,this.boxWriter.writeBox(Nr),this.writer.seek(Kr+(Sr?16:8));for(const yr of Lr)for(const rr of yr.currentChunk.samples)this.writer.write(rr.data),rr.data=null;if(this.formatOptions.onMdat){const{data:rr,start:Lr}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(rr,Lr)}for(const yr of Lr)yr.finalizedChunks.push(yr.currentChunk),this.finalizedChunks.push(yr.currentChunk),yr.currentChunk=null;rr&&await this.writer.flush()}async registerSampleFastStartReserve(rr,Lr){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(rr,Lr)):rr.sampleQueue.push(Lr)}async createFastStartReserveMdat(){ir(this.writer),ir(this.boxWriter),this.ensureOneEnabledTrack();const rr=yp(this),Lr=this.boxWriter.measureBox(rr)+this.computeSampleTableSizeUpperBound()+4096;ir(null!==this.ftypSize),this.writer.seek(this.ftypSize+Lr),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Np(!0),this.boxWriter.writeBox(this.mdat);for(const tr of this.trackDatas){for(const rr of tr.sampleQueue)await this.addSampleToTrack(tr,rr);tr.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){ir("reserve"===this.fastStart);let rr=0;for(const Lr of this.trackDatas){const tr=Lr.track.metadata.maximumPacketCount;ir(void 0!==tr),rr+=8*Math.ceil(2/3*tr),rr+=4*tr,rr+=8*Math.ceil(2/3*tr),rr+=12*Math.ceil(2/3*tr),rr+=4*tr,rr+=8*tr}return rr}async onTrackClose(rr){const Lr=await this.mutex.acquire(),tr=this.trackDatas.find((Lr=>Lr.track===rr));tr&&(tr.closed=!0,"subtitle"===tr.type&&"webvtt"===rr.source._codec&&await this.processWebVTTCues(tr,1/0),this.processTimestamps(tr)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),Lr()}ensureOneEnabledTrack(){for(const rr of["video","audio","subtitle"]){const Lr=this.trackDatas.filter((Lr=>Lr.type===rr));if(0===Lr.length)continue;if(!Lr.some((rr=>!1!==rr.track.metadata.disposition?.default))){const rr=Lr[0];rr.track.metadata.disposition={...rr.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){ir(this.isFragmented);const rr=await this.mutex.acquire();try{for(const rr of this.trackDatas)"subtitle"===rr.type&&"webvtt"===rr.track.source._codec&&await this.processWebVTTCues(rr,1/0),this.processTimestamps(rr);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{rr()}}async finalize(){const rr=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const tr of this.trackDatas)tr.closed=!0,"subtitle"===tr.type&&"webvtt"===tr.track.source._codec&&await this.processWebVTTCues(tr,1/0),this.processTimestamps(tr);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const tr of this.trackDatas){await this.finalizeCurrentChunk(tr);const rr=hs(tr);if(rr>0){let Lr=0;for(const rr of tr.samples)Lr+=rr.size;tr.avgBitrate=Math.round(8*Lr/rr)}else tr.avgBitrate=0;let Lr=0,pr=0,sr=0;for(let Kr=0;Kr<tr.samples.length;Kr++){const rr=tr.samples[Kr];for(pr+=rr.size;rr.decodeTimestamp-tr.samples[Lr].decodeTimestamp>=1;)pr-=tr.samples[Lr].size,Lr++;sr=Math.max(sr,pr)}if(tr.maxBitrate=8*sr,null!==tr.startTimestampOffset)for(let Kr=0;Kr<tr.samples.length;Kr++){const rr=tr.samples[Kr];rr.timestamp-=tr.startTimestampOffset,rr.decodeTimestamp-=tr.startTimestampOffset}}if(ir(this.writer),ir(this.boxWriter),"in-memory"===this.fastStart){let rr;this.mdat=Np(!1);for(let tr=0;tr<2;tr++){const Lr=yp(this),tr=this.boxWriter.measureBox(Lr);rr=this.boxWriter.measureBox(this.mdat);let pr=this.writer.getPos()+tr+rr;for(const sr of this.finalizedChunks){sr.offset=pr;for(const{data:Lr}of sr.samples)ir(Lr),pr+=Lr.byteLength,rr+=Lr.byteLength}if(pr<2**32)break;rr>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const Lr=yp(this);if(this.boxWriter.writeBox(Lr),this.formatOptions.onMoov){const{data:rr,start:Lr}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(rr,Lr)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=rr,this.boxWriter.writeBox(this.mdat);for(const tr of this.finalizedChunks)for(const rr of tr.samples)ir(rr.data),this.writer.write(rr.data),rr.data=null;if(this.formatOptions.onMdat){const{data:rr,start:Lr}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(rr,Lr)}}else if(this.isFragmented)if(this.isCmaf){const rr=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(Sp()),this.boxWriter.writeBox(Rp(this,rr))}else{const rr=this.writer.getPos(),tr=(Lr=this.trackDatas,bp("mfra",void 0,[...Lr.map(Ns),ys()]));this.boxWriter.writeBox(tr);const pr=this.writer.getPos()-rr;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(pr)}else{ir(this.mdat);const rr=this.boxWriter.offsets.get(this.mdat);ir(void 0!==rr);const Lr=this.writer.getPos()-rr;if(this.mdat.size=Lr,this.mdat.largeSize=Lr>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:rr,start:Lr}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(rr,Lr)}const tr=yp(this);if("reserve"===this.fastStart){ir(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(tr);const rr=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:rr})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(tr);if(this.formatOptions.onMoov){const{data:rr,start:Lr}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(rr,Lr)}}var Lr;rr()}}var Gs;!function(rr){rr[rr.EBML=440786851]="EBML",rr[rr.EBMLVersion=17030]="EBMLVersion",rr[rr.EBMLReadVersion=17143]="EBMLReadVersion",rr[rr.EBMLMaxIDLength=17138]="EBMLMaxIDLength",rr[rr.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",rr[rr.DocType=17026]="DocType",rr[rr.DocTypeVersion=17031]="DocTypeVersion",rr[rr.DocTypeReadVersion=17029]="DocTypeReadVersion",rr[rr.Void=236]="Void",rr[rr.Segment=408125543]="Segment",rr[rr.SeekHead=290298740]="SeekHead",rr[rr.Seek=19899]="Seek",rr[rr.SeekID=21419]="SeekID",rr[rr.SeekPosition=21420]="SeekPosition",rr[rr.Duration=17545]="Duration",rr[rr.Info=357149030]="Info",rr[rr.TimestampScale=2807729]="TimestampScale",rr[rr.MuxingApp=19840]="MuxingApp",rr[rr.WritingApp=22337]="WritingApp",rr[rr.Tracks=374648427]="Tracks",rr[rr.TrackEntry=174]="TrackEntry",rr[rr.TrackNumber=215]="TrackNumber",rr[rr.TrackUID=29637]="TrackUID",rr[rr.TrackType=131]="TrackType",rr[rr.FlagEnabled=185]="FlagEnabled",rr[rr.FlagDefault=136]="FlagDefault",rr[rr.FlagForced=21930]="FlagForced",rr[rr.FlagOriginal=21934]="FlagOriginal",rr[rr.FlagHearingImpaired=21931]="FlagHearingImpaired",rr[rr.FlagVisualImpaired=21932]="FlagVisualImpaired",rr[rr.FlagCommentary=21935]="FlagCommentary",rr[rr.FlagLacing=156]="FlagLacing",rr[rr.Name=21358]="Name",rr[rr.Language=2274716]="Language",rr[rr.LanguageBCP47=2274717]="LanguageBCP47",rr[rr.CodecID=134]="CodecID",rr[rr.CodecPrivate=25506]="CodecPrivate",rr[rr.CodecDelay=22186]="CodecDelay",rr[rr.SeekPreRoll=22203]="SeekPreRoll",rr[rr.DefaultDuration=2352003]="DefaultDuration",rr[rr.Video=224]="Video",rr[rr.PixelWidth=176]="PixelWidth",rr[rr.PixelHeight=186]="PixelHeight",rr[rr.DisplayWidth=21680]="DisplayWidth",rr[rr.DisplayHeight=21690]="DisplayHeight",rr[rr.DisplayUnit=21682]="DisplayUnit",rr[rr.AlphaMode=21440]="AlphaMode",rr[rr.Audio=225]="Audio",rr[rr.SamplingFrequency=181]="SamplingFrequency",rr[rr.Channels=159]="Channels",rr[rr.BitDepth=25188]="BitDepth",rr[rr.SimpleBlock=163]="SimpleBlock",rr[rr.BlockGroup=160]="BlockGroup",rr[rr.Block=161]="Block",rr[rr.BlockAdditions=30113]="BlockAdditions",rr[rr.BlockMore=166]="BlockMore",rr[rr.BlockAdditional=165]="BlockAdditional",rr[rr.BlockAddID=238]="BlockAddID",rr[rr.BlockDuration=155]="BlockDuration",rr[rr.ReferenceBlock=251]="ReferenceBlock",rr[rr.Cluster=524531317]="Cluster",rr[rr.Timestamp=231]="Timestamp",rr[rr.Cues=475249515]="Cues",rr[rr.CuePoint=187]="CuePoint",rr[rr.CueTime=179]="CueTime",rr[rr.CueTrackPositions=183]="CueTrackPositions",rr[rr.CueTrack=247]="CueTrack",rr[rr.CueClusterPosition=241]="CueClusterPosition",rr[rr.Colour=21936]="Colour",rr[rr.MatrixCoefficients=21937]="MatrixCoefficients",rr[rr.TransferCharacteristics=21946]="TransferCharacteristics",rr[rr.Primaries=21947]="Primaries",rr[rr.Range=21945]="Range",rr[rr.Projection=30320]="Projection",rr[rr.ProjectionType=30321]="ProjectionType",rr[rr.ProjectionPoseYaw=30323]="ProjectionPoseYaw",rr[rr.ProjectionPosePitch=30324]="ProjectionPosePitch",rr[rr.ProjectionPoseRoll=30325]="ProjectionPoseRoll",rr[rr.Attachments=423732329]="Attachments",rr[rr.AttachedFile=24999]="AttachedFile",rr[rr.FileDescription=18046]="FileDescription",rr[rr.FileName=18030]="FileName",rr[rr.FileMediaType=18016]="FileMediaType",rr[rr.FileData=18012]="FileData",rr[rr.FileUID=18094]="FileUID",rr[rr.Chapters=272869232]="Chapters",rr[rr.Tags=307544935]="Tags",rr[rr.Tag=29555]="Tag",rr[rr.Targets=25536]="Targets",rr[rr.TargetTypeValue=26826]="TargetTypeValue",rr[rr.TargetType=25546]="TargetType",rr[rr.TagTrackUID=25541]="TagTrackUID",rr[rr.TagEditionUID=25545]="TagEditionUID",rr[rr.TagChapterUID=25540]="TagChapterUID",rr[rr.TagAttachmentUID=25542]="TagAttachmentUID",rr[rr.SimpleTag=26568]="SimpleTag",rr[rr.TagName=17827]="TagName",rr[rr.TagLanguage=17530]="TagLanguage",rr[rr.TagString=17543]="TagString",rr[rr.TagBinary=17541]="TagBinary",rr[rr.ContentEncodings=28032]="ContentEncodings",rr[rr.ContentEncoding=25152]="ContentEncoding",rr[rr.ContentEncodingOrder=20529]="ContentEncodingOrder",rr[rr.ContentEncodingScope=20530]="ContentEncodingScope",rr[rr.ContentCompression=20532]="ContentCompression",rr[rr.ContentCompAlgo=16980]="ContentCompAlgo",rr[rr.ContentCompSettings=16981]="ContentCompSettings",rr[rr.ContentEncryption=20533]="ContentEncryption"}(Gs||(Gs={}));Gs.EBML,Gs.Segment,Gs.SeekHead,Gs.Info,Gs.Cluster,Gs.Tracks,Gs.Cues,Gs.Attachments,Gs.Chapters,Gs.Tags;const Qs=new Uint32Array(256);for(let JK=0;JK<256;JK++){let rr=JK<<24;for(let Lr=0;Lr<8;Lr++)rr=2147483648&rr?rr<<1^79764919:rr<<1;Qs[JK]=rr>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const Vs=new Uint32Array(256);for(let JK=0;JK<256;JK++){let rr=JK<<24;for(let Lr=0;Lr<8;Lr++)rr=2147483648&rr?rr<<1^79764919:rr<<1;Vs[JK]=rr>>>0&4294967295}const zs=rr=>{let Lr=4294967295;for(let tr=0;tr<rr.length;tr++){const pr=rr[tr];Lr=(Lr<<8^Vs[Lr>>>24^pr])>>>0}return Lr},Us=new Uint8Array(16);{const rr=Ir(Us);Us[0]=0,rr.setUint16(1,45069,!1),rr.setUint16(3,1,!1),Us[5]=193,Us[6]=0,Us[7]=0,rr.setUint16(8,1,!1),rr.setUint16(10,61440,!1),rr.setUint32(12,zs(Us.subarray(0,12)),!1)}const rK=new Uint8Array(0);class LK{constructor(rr,Lr,tr,pr){let sr=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,Kr=arguments.length>5?arguments[5]:void 0,Cr=arguments.length>6?arguments[6]:void 0;if(this.data=rr,this.type=Lr,this.timestamp=tr,this.duration=pr,this.sequenceNumber=sr,rr===rK&&void 0===Kr)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===Kr&&(Kr=rr.byteLength),!(rr instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==Lr&&"delta"!==Lr)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(tr))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(pr)||pr<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(sr))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(Kr)||Kr<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==Cr&&("object"!==typeof Cr||!Cr))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==Cr?.alpha&&!(Cr.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==Cr?.alphaByteLength&&(!Number.isInteger(Cr.alphaByteLength)||Cr.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=Kr,this.sideData=Cr??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===rK}get microsecondTimestamp(){return Math.trunc(KL*this.timestamp)}get microsecondDuration(){return Math.trunc(KL*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let rr=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:rr,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(rr,Lr){if(!(rr instanceof EncodedVideoChunk||rr instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const tr=new Uint8Array(rr.byteLength);return rr.copyTo(tr),new LK(tr,rr.type,rr.timestamp/1e6,(rr.duration??0)/1e6,void 0,void 0,Lr)}clone(rr){if(void 0!==rr&&("object"!==typeof rr||null===rr))throw new TypeError("options, when provided, must be an object.");if(void 0!==rr?.data&&!(rr.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==rr?.type&&"key"!==rr.type&&"delta"!==rr.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==rr?.timestamp&&!Number.isFinite(rr.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==rr?.duration&&!Number.isFinite(rr.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==rr?.sequenceNumber&&!Number.isFinite(rr.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==rr?.sideData&&("object"!==typeof rr.sideData||null===rr.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new LK(rr?.data??this.data,rr?.type??this.type,rr?.timestamp??this.timestamp,rr?.duration??this.duration,rr?.sequenceNumber??this.sequenceNumber,this.byteLength,rr?.sideData??this.sideData)}}var tK;!function(rr){rr[rr.PCM=1]="PCM",rr[rr.IEEE_FLOAT=3]="IEEE_FLOAT",rr[rr.ALAW=6]="ALAW",rr[rr.MULAW=7]="MULAW",rr[rr.EXTENSIBLE=65534]="EXTENSIBLE"}(tK||(tK={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let pK=-1/0,sK=-1/0,KK=null;"undefined"!==typeof FinalizationRegistry&&(KK=new FinalizationRegistry((rr=>{const Lr=performance.now();"video"===rr.type?(Lr-pK>=1e3&&(lL._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),pK=Lr),"undefined"!==typeof VideoFrame&&rr.data instanceof VideoFrame&&rr.data.close()):(Lr-sK>=1e3&&(lL._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),sK=Lr),"undefined"!==typeof AudioData&&rr.data instanceof AudioData&&rr.data.close())})));const CK=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(CK);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class bK{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(rr){}close(){if(this._closingPromise)return;const rr=this._connectedTrack;if(!rr)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===rr.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==rr.output.state&&"finalized"!==rr.output.state&&rr.output._muxer.onTrackClose(rr)})()}async _flushOrWaitForOngoingClose(rr){return this._closingPromise??=(async()=>{await this._flushAndClose(rr),this._closed=!0})()}}class kK extends bK{constructor(rr){if(super(),!Nt.includes(rr))throw new TypeError(`Invalid video codec \'${rr}\'. Must be one of: ${Nt.join(", ")}.`);this._codec=rr}}const SK=(rr,Lr)=>{if(rr.metadata.hasOnlyKeyPackets&&"key"!==Lr.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class RK extends kK{constructor(rr){super(rr)}add(rr,Lr){if(!(rr instanceof LK))throw new TypeError("packet must be an EncodedPacket.");if(rr.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==Lr&&(!Lr||"object"!==typeof Lr))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),SK(this._connectedTrack,rr),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,rr,Lr)}}class NK extends bK{constructor(rr){if(super(),!Bt.includes(rr))throw new TypeError(`Invalid audio codec \'${rr}\'. Must be one of: ${Bt.join(", ")}.`);this._codec=rr}}class yK extends bK{constructor(rr){if(super(),!et.includes(rr))throw new TypeError(`Invalid subtitle codec \'${rr}\'. Must be one of: ${et.join(", ")}.`);this._codec=rr}}class qK{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((rr=>Nt.includes(rr)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((rr=>Bt.includes(rr)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((rr=>et.includes(rr)))}_codecUnsupportedHint(rr){return""}_isFragmentedIsobmff(){return!1}}class BK extends qK{constructor(){let rr=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!rr||"object"!==typeof rr)throw new TypeError("options must be an object.");if(void 0!==rr.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(rr.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==rr.minimumFragmentDuration&&(!SL(rr.minimumFragmentDuration)||rr.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==rr.onFtyp&&"function"!==typeof rr.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==rr.onMoov&&"function"!==typeof rr.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==rr.onMdat&&"function"!==typeof rr.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==rr.onMoof&&"function"!==typeof rr.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==rr.metadataFormat&&!["mdir","mdta","udta","auto"].includes(rr.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=rr}getSupportedTrackCounts(){const rr=2**32-1;return{video:{min:0,max:rr},audio:{min:0,max:rr},subtitle:{min:0,max:rr},total:{min:0,max:rr}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(rr){return new ms(rr,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class aK extends BK{constructor(rr){super(rr)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Nt,...qt,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...et]}_codecUnsupportedHint(rr){return(new ZK).getSupportedCodecs().includes(rr)?" Switching to MOV will grant support for this codec.":""}}class eK extends BK{constructor(rr){super(rr)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Nt,...qt,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...et]}}class ZK extends BK{constructor(rr){super(rr)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Nt,...Bt]}_codecUnsupportedHint(rr){return(new aK).getSupportedCodecs().includes(rr)?" Switching to MP4 will grant support for this codec.":""}}const vK=["video","audio","subtitle"];class wK{constructor(rr,Lr,tr,pr,sr){this.id=rr,this.output=Lr,this.type=tr,this.source=pr,this.metadata=sr}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(rr){if(!(rr instanceof wK))throw new TypeError("other must be an OutputTrack.");if(this===rr)return!1;const Lr=NL(this.metadata.group),tr=NL(rr.metadata.group);for(const pr of Lr){if(this.type!==rr.type&&tr.some((rr=>pr===rr)))return!0;if(tr.some((rr=>pr._pairedGroups.has(rr))))return!0}return!1}}class xK extends wK{constructor(rr,Lr,tr,pr){super(rr,Lr,"video",tr,pr)}}class jK extends wK{constructor(rr,Lr,tr,pr){super(rr,Lr,"audio",tr,pr)}}class gK extends wK{constructor(rr,Lr,tr,pr){super(rr,Lr,"subtitle",tr,pr)}}class cK{constructor(){this._pairedGroups=new Set}pairWith(rr){if(!(rr instanceof cK))throw new TypeError("other must be an OutputTrackGroup.");if(this===rr)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(rr),rr._pairedGroups.add(this)}}const lK=rr=>{if(!rr||"object"!==typeof rr)throw new TypeError("metadata must be an object.");if(void 0!==rr.languageCode&&(Lr=rr.languageCode,!sL.test(Lr)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var Lr;if(void 0!==rr.name&&"string"!==typeof rr.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==rr.disposition&&(rr=>{if(!rr||"object"!==typeof rr)throw new TypeError("disposition must be an object.");if(void 0!==rr.default&&"boolean"!==typeof rr.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==rr.primary&&"boolean"!==typeof rr.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==rr.forced&&"boolean"!==typeof rr.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==rr.original&&"boolean"!==typeof rr.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==rr.commentary&&"boolean"!==typeof rr.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==rr.hearingImpaired&&"boolean"!==typeof rr.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==rr.visuallyImpaired&&"boolean"!==typeof rr.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(rr.disposition),void 0!==rr.maximumPacketCount&&(!Number.isInteger(rr.maximumPacketCount)||rr.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==rr.bitrate&&(!Number.isFinite(rr.bitrate)||rr.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==rr.averageBitrate&&(!Number.isFinite(rr.averageBitrate)||rr.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==rr.group&&!(rr.group instanceof cK)&&(!Array.isArray(rr.group)||rr.group.some((rr=>!(rr instanceof cK)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class fK extends yL{get target(){const rr="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(rr);const Lr=this._getRootTarget();if(bL(Lr))throw new TypeError(rr);return Lr}constructor(rr){if(super(),this.state="pending",this.defaultTrackGroup=new cK,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new zr,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!rr||"object"!==typeof rr)throw new TypeError("options must be an object.");if(!(rr.format instanceof qK))throw new TypeError("options.format must be an OutputFormat.");if(!(rr.target instanceof Ds||rr.target instanceof As))throw new TypeError("options.target must be a Target or a PathedTarget.");if(rr.target instanceof Ds&&this._rememberTarget(rr.target),void 0!==rr.initTarget&&!(rr.initTarget instanceof Ds)&&"function"!==typeof rr.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==rr.onFinalize&&"function"!==typeof rr.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=rr.format,this.dN=rr.target,this._onFinalize=rr.onFinalize??null,this._initTarget=rr.initTarget??null,this._initTarget instanceof Ds&&this._rememberTarget(this._initTarget),this._muxer=rr.format._createMuxer(this)}_getTargetValidated(rr){ir(this.dN instanceof As);const Lr=this.dN.getTarget(rr),tr=rr=>{if(!(rr instanceof Ds))throw new TypeError("getTarget must return a Target.");return rr};return bL(Lr)?Lr.then(tr):tr(Lr)}async _getTarget(rr){ir(this.dN instanceof As);const Lr=await this._getTargetValidated(rr);return this._emit("target",{target:Lr,request:rr,isRoot:rr.isRoot}),"canceled"===this.state?await Lr._close():this._rememberTarget(Lr),Lr}_rememberTarget(rr){this._unfinalizedTargets.add(rr),rr.on("finalized",(()=>this._unfinalizedTargets.delete(rr)),{once:!0})}async _getInitTarget(){if(ir(null!==this._initTarget),this._initTarget instanceof Ds)return this._initTarget;const rr=await this._initTarget();return"canceled"===this.state?await rr._close():this._rememberTarget(rr),rr}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.dN instanceof Ds)return this._emit("target",{target:this.dN,request:null,isRoot:!0}),this._rootTarget=this.dN,this.dN;const rr={path:this.dN.rootPath,isRoot:!0,mimeType:this.format.mimeType},Lr=this._getTargetValidated(rr),tr=Lr=>("canceled"===this.state?Lr._close():this._rememberTarget(Lr),this._emit("target",{target:Lr,request:rr,isRoot:!0}),this._rootTarget=Lr,Lr);return bL(Lr)?this._rootTargetPromise=Lr.then(tr):tr(Lr)}_getRootWriter(rr){return this._rootWriterPromise??=(async()=>{const Lr=await this._getRootTarget(),tr=new ns(Lr,"boolean"===typeof rr?rr:rr(Lr));return tr.start(),tr})()}addVideoTrack(rr){let Lr=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(rr instanceof kK))throw new TypeError("source must be a VideoSource.");if(lK(Lr),void 0!==Lr.rotation&&![0,90,180,270].includes(Lr.rotation))throw new TypeError(`Invalid video rotation: ${Lr.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==Lr.flip&&"boolean"!==typeof Lr.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==Lr.transformationMatrix&&(!Array.isArray(Lr.transformationMatrix)||9!==Lr.transformationMatrix.length||!Lr.transformationMatrix.every((rr=>Number.isFinite(rr)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==Lr.frameRate&&(!Number.isFinite(Lr.frameRate)||Lr.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${Lr.frameRate}. Must be a positive number.`);if(void 0!==Lr.hasOnlyKeyPackets&&"boolean"!==typeof Lr.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==Lr.canBeTransparent&&"boolean"!==typeof Lr.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==Lr.decoderConfig&&Yt({decoderConfig:Lr.decoderConfig},rr._codec),void 0!==Lr.primingPacket){if(!(Lr.primingPacket instanceof LK))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Lr.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const tr={...Lr};return tr.group??=this.defaultTrackGroup,this._addTrack(new xK(this.tracks.length+1,this,rr,tr))}addAudioTrack(rr){let Lr=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(rr instanceof NK))throw new TypeError("source must be an AudioSource.");if(lK(Lr),void 0!==Lr.decoderConfig&&it({decoderConfig:Lr.decoderConfig},rr._codec),void 0!==Lr.primingPacket){if(!(Lr.primingPacket instanceof LK))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Lr.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const tr={...Lr};return tr.group??=this.defaultTrackGroup,this._addTrack(new jK(this.tracks.length+1,this,rr,tr))}addSubtitleTrack(rr){let Lr=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(rr instanceof yK))throw new TypeError("source must be a SubtitleSource.");lK(Lr);const tr={...Lr};return tr.group??=this.defaultTrackGroup,this._addTrack(new gK(this.tracks.length+1,this,rr,tr))}setMetadataTags(rr){if((rr=>{if(!rr||"object"!==typeof rr)throw new TypeError("tags must be an object.");if(void 0!==rr.title&&"string"!==typeof rr.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==rr.description&&"string"!==typeof rr.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==rr.artist&&"string"!==typeof rr.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==rr.album&&"string"!==typeof rr.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==rr.albumArtist&&"string"!==typeof rr.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==rr.trackNumber&&(!Number.isInteger(rr.trackNumber)||rr.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==rr.tracksTotal&&(!Number.isInteger(rr.tracksTotal)||rr.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==rr.discNumber&&(!Number.isInteger(rr.discNumber)||rr.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==rr.discsTotal&&(!Number.isInteger(rr.discsTotal)||rr.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==rr.genre&&"string"!==typeof rr.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==rr.date&&(!(rr.date instanceof Date)||Number.isNaN(rr.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==rr.beatsPerMinute&&(!Number.isInteger(rr.beatsPerMinute)||rr.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==rr.lyrics&&"string"!==typeof rr.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==rr.images){if(!Array.isArray(rr.images))throw new TypeError("tags.images, when provided, must be an array.");for(const Lr of rr.images){if(!Lr||"object"!==typeof Lr)throw new TypeError("Each image in tags.images must be an object.");if(!(Lr.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof Lr.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(Lr.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==rr.comment&&"string"!==typeof rr.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==rr.raw){if(!rr.raw||"object"!==typeof rr.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const Lr of Object.values(rr.raw))if(null!==Lr&&"string"!==typeof Lr&&(!Array.isArray(Lr)||!Lr.every((rr=>"string"===typeof rr)))&&!(Lr instanceof Uint8Array)&&!(Lr instanceof BL)&&!(Lr instanceof aL)&&!qL(Lr))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(rr),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=rr}_addTrack(rr){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(rr.source._connectedTrack)throw new Error("Source is already used for a track.");const Lr=this.format.getSupportedTrackCounts(),tr=this.tracks.reduce(((Lr,tr)=>Lr+(tr.type===rr.type?1:0)),0),pr=Lr[rr.type].max;if(tr===pr)throw new Error(0===pr?`${this.format._name} does not support ${rr.type} tracks.`:`${this.format._name} does not support more than ${pr} ${rr.type} track`+(1===pr?"":"s")+".");const sr=Lr.total.max;if(this.tracks.length===sr)throw new Error(`${this.format._name} does not support more than ${sr} tracks`+(1===sr?"":"s")+" in total.");if(rr.isVideoTrack()){const Lr=this.format.getSupportedVideoCodecs();if(0===Lr.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(rr.source._codec));if(!Lr.includes(rr.source._codec))throw new Error(`Codec \'${rr.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${Lr.map((rr=>`\'${rr}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(rr.source._codec))}else if(rr.isAudioTrack()){const Lr=this.format.getSupportedAudioCodecs();if(0===Lr.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(rr.source._codec));if(!Lr.includes(rr.source._codec))throw new Error(`Codec \'${rr.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Lr.map((rr=>`\'${rr}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(rr.source._codec))}else if(rr.isSubtitleTrack()){const Lr=this.format.getSupportedSubtitleCodecs();if(0===Lr.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(rr.source._codec));if(!Lr.includes(rr.source._codec))throw new Error(`Codec \'${rr.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Lr.map((rr=>`\'${rr}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(rr.source._codec))}return this.tracks.push(rr),rr.source._connectedTrack=rr,rr}hasEnoughTracks(){const rr=this.format.getSupportedTrackCounts();for(const tr of vK){if(this.tracks.reduce(((rr,Lr)=>rr+(Lr.type===tr?1:0)),0)<rr[tr].min)return!1}const Lr=rr.total.min;return!(this.tracks.length<Lr)}async start(){const rr=this.format.getSupportedTrackCounts();for(const tr of vK){const Lr=this.tracks.reduce(((rr,Lr)=>rr+(Lr.type===tr?1:0)),0),pr=rr[tr].min;if(Lr<pr)throw new Error(pr===rr[tr].max?`${this.format._name} requires exactly ${pr} ${tr} track${1===pr?"":"s"}.`:`${this.format._name} requires at least ${pr} ${tr} track${1===pr?"":"s"}.`)}const Lr=rr.total.min;if(this.tracks.length<Lr)throw new Error(Lr===rr.total.max?`${this.format._name} requires exactly ${Lr} track`+(1===Lr?"":"s")+".":`${this.format._name} requires at least ${Lr} track`+(1===Lr?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(lL._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const rr=this._mutex.acquire();try{await this._muxer.start();const rr=this.tracks.map((rr=>rr.source._start()));await Promise.all(rr)}finally{(await rr)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const rr=await this._mutex.acquire();try{const rr=this.tracks.map((rr=>rr.source._flushOrWaitForOngoingClose(!0)));await Promise.all(rr),await Promise.all([...this._unfinalizedTargets].map((rr=>rr._close()))),this._unfinalizedTargets.clear()}finally{rr()}})():void("finalized"===this.state&&lL._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(lL._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const rr=await this._mutex.acquire();try{const rr=this.tracks.map((rr=>rr.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(rr),await this._muxer.finalize(),this._rootWriterPromise){const rr=await this._rootWriterPromise;rr.finalized||(await rr.flush(),await rr.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(Lr){throw this.state="canceled",Lr}finally{await Promise.all([...this._unfinalizedTargets].map((rr=>rr._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),rr()}})()}}class uK{constructor(rr,Lr,tr,pr,sr){this.frameDurationS=tr,this.onFragment=sr,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=Lr,this.lastTimestampUs=Lr;const Kr=rr=>{this.boxes.push(rr)};this.output=new fK({format:new aK({fastStart:"fragmented",minimumFragmentDuration:pr,onFtyp:Kr,onMoov:Kr,onMoof:Kr,onMdat:rr=>{Kr(rr),this.fragmentDone()}}),target:new os}),this.source=new RK(rr),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(rr,Lr){const tr=new Uint8Array(rr.byteLength);rr.copyTo(tr),this.addData(tr,rr.type,rr.timestamp,Lr)}addData(rr,Lr,tr,pr){const sr=new LK(rr,Lr,(tr-this.firstTimestampUs)/1e6,this.frameDurationS),Kr=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,tr),this.pending=this.pending.then((()=>(this.addingTimestampUs=tr,this.source.add(sr,Kr?{decoderConfig:pr}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var rr;const Lr=HK(this.boxes);this.boxes=[],this.onFragment({bytes:Lr,endUs:null!==(rr=this.addingTimestampUs)&&void 0!==rr?rr:this.lastTimestampUs+1e6*this.frameDurationS})}}function HK(rr){const Lr=new Uint8Array(rr.reduce(((rr,Lr)=>rr+Lr.byteLength),0));let tr=0;for(const pr of rr)Lr.set(pr,tr),tr+=pr.byteLength;return Lr}class EK{constructor(rr,Lr,tr,pr){this.plan=rr,this.emit=tr,this.onSlotsLow=pr,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=Lr}get partCount(){return this.nextIndex}addFragment(rr){let{bytes:Lr,endUs:tr}=rr;this.pendingBytes>0&&this.pendingBytes+Lr.byteLength>this.plan.maxBytes&&this.emitPending();let pr=0;for(;Lr.byteLength-pr>this.plan.maxBytes-this.pendingBytes;){const rr=this.plan.maxBytes-this.pendingBytes;this.hold(Lr.subarray(pr,pr+rr)),pr+=rr,this.emitPending()}this.hold(Lr.subarray(pr)),this.completeUntilUs=tr,tr-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(rr){this.pending.push(rr),this.pendingBytes+=rr.byteLength}emitPending(){var rr;const Lr=HK(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(rr=this.completeUntilUs)&&void 0!==rr?rr:this.partStartUs,this.emit({index:this.nextIndex++,bytes:Lr,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class YK{constructor(rr,Lr,tr,pr){let sr=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,Kr=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=rr,this.partPlan=Lr,this.post=tr,this.onSegmentEncoded=pr,this.journal=sr,this.onMuxFailed=Kr,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(rr){const Lr=Fr()-rr;(Lr<this.epochOffsetMs||Lr-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=Lr)}recordingMs(rr){return rr/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(rr){const Lr=null===this.segment?0:(rr-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||Lr>=this.segmentDurationMs))&&(this.pendingCutUs=rr);const tr=this.keyFrameMissed||this.pendingCutUs===rr;return this.cutRequested=!1,this.keyFrameMissed=!1,tr}onChunk(rr,Lr,tr){if(null!==Lr&&void 0!==Lr&&Lr.decoderConfig&&(this.decoderConfig=Lr.decoderConfig),null!==this.pendingCutUs&&rr.timestamp>=this.pendingCutUs){if("key"!==rr.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(rr.timestamp,tr),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const pr=this.segment;if(null===pr.journalHeader)return pr.mp4.add(rr,this.decoderConfig),rr.byteLength;const sr=new Uint8Array(rr.byteLength);return rr.copyTo(sr),pr.mp4.addData(sr,rr.type,rr.timestamp,this.decoderConfig),pr.chunkTimestampsUs.push(rr.timestamp),pr.unjournaled.push({recordingId:pr.journalHeader.recordingId,segmentId:pr.journalId,index:pr.chunkCount++,timestampUs:rr.timestamp,key:"key"===rr.type,data:sr}),performance.now()-pr.lastJournalMs>=250&&this.journalChunks(pr),rr.byteLength}openSegment(rr,Lr){const tr=this.nextJournalId++,pr=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:tr,containerCodec:Lr.containerCodec,codec:Lr.codec,width:Lr.width,height:Lr.height,fps:Lr.fps,decoderConfig:this.decoderConfig,firstTimestampUs:rr,epochOffsetMs:this.epochOffsetMs}:null,sr=[],Kr=new EK(this.partPlan,rr,(Kr=>{this.postPart(tr,Lr,rr,Kr,null===pr?null:sr)}),(()=>{var rr;(null===(rr=this.segment)||void 0===rr?void 0:rr.journalId)===tr&&this.requestCut()})),Cr=this.partPlan.keyframeIntervalMs/1e3*.9,br=new uK(Lr.containerCodec,rr,1/Lr.fps,Cr,(rr=>{Kr.addFragment(rr)}));return this.post({type:"videoSegmentOpened",journalId:tr}),{mp4:br,parts:Kr,format:Lr,journalId:tr,journalHeader:pr,unjournaled:[],chunkTimestampsUs:sr,chunkCount:0,lastJournalMs:performance.now()}}postPart(rr,Lr,tr,pr,sr){const{width:Kr,height:Cr,codec:br,fps:kr}=Lr,{startMs:Sr}=function(rr,Lr,tr,pr){const sr=rr/1e3+tr;return{startMs:sr,endMs:sr+Lr/1e3+1e3/pr}}(tr,0,this.epochOffsetMs,kr),{completeUntilUs:Rr}=pr,Nr=null===Rr?Sr:this.recordingMs(Rr),yr=pr.bytes.buffer,qr=null===sr||null===Rr?null:function(rr,Lr){let tr=0,pr=rr.length;for(;tr<pr;){const sr=tr+pr>>1;rr[sr]<Lr?tr=sr+1:pr=sr}return tr}(sr,Rr);this.post({type:"videoPart",journalId:rr,index:pr.index,bytes:yr,meta:{startMs:Sr,endMs:Nr,width:Kr,height:Cr,codec:br},completeUntilUs:Rr,completeUntilIndex:qr},[yr])}journalChunks(rr){const Lr=rr.journalHeader;null!==this.journal&&null!==Lr&&0!==rr.unjournaled.length&&(Lr.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...Lr},rr.unjournaled),rr.unjournaled=[],rr.lastJournalMs=performance.now())}closeSegment(rr){const Lr=this.segment;this.segment=null,this.pendingCutUs=null,null!==Lr&&(rr&&this.onSegmentEncoded(),this.journalChunks(Lr),this.finishing=this.finishing.then((async()=>{let rr=null;try{await Lr.mp4.finish()}catch(tr){rr=tr}Lr.parts.finish(),this.post({type:"videoSegmentClosed",journalId:Lr.journalId,parts:Lr.parts.partCount}),null!==rr&&(console.error("Failed to finish a session replay video segment.",rr),this.onMuxFailed(rr instanceof Error?rr.message:String(rr)))})).catch((rr=>{console.error("Failed to close a session replay video segment.",rr)})))}whenFinished(){return this.finishing}}function FK(rr,Lr){return null!==rr&&Lr>=rr}class iK{constructor(rr,Lr,tr,pr,sr){let Kr=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=rr,this.cssSize=tr,this.post=pr,this.encoderPreference=sr,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new cr,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new qr(function(rr){const Lr=Nr.map((Lr=>yr(rr,Lr)));let tr=Lr.length-1;for(;tr>0&&Lr[tr].maxFps===Lr[tr-1].maxFps&&Lr[tr].maxMacroblocks===Lr[tr-1].maxMacroblocks;)tr--;return tr}(rr)),this.limiter=new vr(rr.maxFps),this.captureFps=rr.maxFps,this.segmenter=new YK(rr.segmentDurationMs,Lr,pr,(()=>{this.encoderFailures=0}),Kr,(rr=>{this.stopVideo(`Muxer failed: ${rr}`)})),this.still=new Hr(pr),this.stats=this.emptyStats()}handleFrame(rr,Lr,tr){const pr=performance.now();try{this.stats.deliveredFrames++;const sr=rr.timestamp/1e3;if(this.segmenter.noteFrameArrival(sr),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(sr))return void this.stats.droppedForFpsCap++;if(this.still.offer(rr,this.segmenter.recordingMs(rr.timestamp)),null===tr)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(Lr),this.noteCaptureFps(tr,pr),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(FK(this.rebuildDueMs,pr)||FK(this.fpsRebuildDueMs,pr)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=FK(this.rebuildDueMs,pr)?null:this.rebuildDueMs,this.fpsRebuildDueMs=FK(this.fpsRebuildDueMs,pr)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,rr)}finally{rr.close();const Lr=performance.now()-pr;this.stats.workerBusyMs+=Lr,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,Lr),this.maybePostStats(pr)}}resize(rr){0!==rr.width&&0!==rr.height&&(this.cssSize=rr,this.scheduleRebuildIfSizeChanged())}updateHealth(rr,Lr){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const tr=this.quality.getLevelIndex(),pr=this.levelLimits().maxMacroblocks,sr=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:rr,pingMs:Lr});if(this.backpressureDropsSinceHealth=0,sr){const{maxFps:rr,maxMacroblocks:Lr}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:rr,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(rr),this.quality.getLevelIndex()<tr?this.rebuildDueMs=performance.now()+2e3:(null===this.active||Lr!==pr||rr<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(rr){return this.hidden=rr,rr?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(rr){this.suspended=!0;const Lr=this.operations.then(rr).catch((rr=>{console.error("Session replay encoder operation failed.",rr)})).finally((()=>{this.operations===Lr&&(this.suspended=!1)}));return this.operations=Lr,Lr}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var rr;null===(rr=this.active)||void 0===rr||rr.encoder.close(),this.active=null}async drainAndCloseSegment(){const rr=this.active;null===rr||await async function(rr,Lr){let tr;const pr=new Promise((rr=>{tr=setTimeout((()=>{rr(!1)}),Lr)}));try{return await Promise.race([rr.then((()=>!0)),pr])}finally{clearTimeout(tr)}}(rr.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(rr,"flush timed out")}encode(rr,Lr){const tr=this.segmenter.needsKeyFrame(Lr.timestamp)||Lr.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;tr&&(this.lastKeyframeUs=Lr.timestamp);const pr=this.scaleToEncoder(rr,Lr);try{rr.encoder.encode(pr,{keyFrame:tr})}catch(sr){return void(sr instanceof DOMException&&("InvalidStateError"===sr.name||"EncodingError"===sr.name)?this.failEncoder(rr,sr.message):++this.refusedFrames>=30?this.failEncoder(rr,`refused 30 frames in a row: ${String(sr)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",sr))}finally{pr!==Lr&&pr.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(rr,Lr){let tr=Lr;if(!this.scalerFailed)try{tr=this.scaler.scale(Lr,rr.size)}catch(pr){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",pr)}return tr.displayWidth===rr.size.width&&tr.displayHeight===rr.size.height||(rr.sentMismatchedFrame=!0),tr}onEncoderOutput(rr,Lr,tr){const pr=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(rr,Lr,{containerCodec:tr.candidate.containerCodec,codec:tr.candidate.config.codec,width:tr.size.width,height:tr.size.height,fps:tr.fps}),this.stats.workerBusyMs+=performance.now()-pr}noteBackingSize(rr){null!==this.backingSize&&Br(this.backingSize,rr)||(this.backingSize=rr,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(rr,Lr){this.captureFps=rr,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=Lr+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(rr){return!Br(rr.size,this.targetSize())||rr.maxMacroblocks!==this.levelLimits().maxMacroblocks||rr.fps!==this.encodeFps()}targetSize(){var rr;return function(rr,Lr,tr){const pr=Lr.width*Lr.height<rr.width*rr.height?Lr:rr;let sr=ar(Math.max(pr.width,64)),Kr=ar(Math.max(pr.height,64));if(er({width:sr,height:Kr})>tr){const rr=sr,Lr=Kr;for(sr=ar(sr*Math.sqrt(16*tr*16/(sr*Kr))),Kr=ar(sr*Lr/rr);er({width:sr,height:Kr})>tr;)sr-=2,Kr=ar(sr*Lr/rr)}return{width:sr,height:Kr}}(this.cssSize,null!==(rr=this.backingSize)&&void 0!==rr?rr:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||Br(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const rr=performance.now(),Lr=this.encodeFps(),tr=this.targetSize(),{maxMacroblocks:pr}=this.levelLimits(),sr=pr/this.config.maxMacroblocks,Kr=function(rr){const Lr={width:rr.width,height:rr.height,bitrate:rr.bitrate,framerate:rr.maxFps},tr=[],pr=[rr.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],sr=rr.preferQualityLatency?gr:jr;for(const Kr of pr)for(const rr of wr)for(const pr of xr)for(const Cr of sr)tr.push({config:{...Lr,codec:rr,hardwareAcceleration:Kr,bitrateMode:pr,latencyMode:Cr,avc:{format:"avc"}},containerCodec:"avc"});return tr.push({config:{...Lr,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),tr}({...tr,bitrate:Math.round(Zr(this.config,tr,sr)*Lr/this.config.maxFps),maxFps:Lr,...this.encoderPreference});let Cr=null,br=0;for(let Nr=this.firstViableCandidate;Nr<Kr.length&&null===Cr;Nr++){const rr=await VideoEncoder.isConfigSupported(Kr[Nr].config).catch((rr=>(console.warn("VideoEncoder.isConfigSupported threw.",Kr[Nr].config,rr),null)));null!==rr&&void 0!==rr&&rr.supported&&(Cr=Kr[Nr],br=Nr,this.firstViableCandidate=Nr)}if(null===Cr)return void this.markUnavailable(`No supported encoder config at ${tr.width}x${tr.height}`);const kr=new VideoEncoder({output:(rr,Lr)=>{this.onEncoderOutput(rr,Lr,Sr)},error:rr=>{this.failEncoder(Sr,rr.message)}}),Sr={encoder:kr,candidates:Kr,candidateIndex:br,candidate:Cr,size:tr,fps:Lr,maxMacroblocks:pr,sentMismatchedFrame:!1};this.active=Sr,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=FK(this.rebuildDueMs,rr)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{kr.configure(Cr.config)}catch(Rr){return void this.failEncoder(Sr,Rr instanceof Error?Rr.message:String(Rr))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return yr(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(rr,Lr){console.error("Session replay encoder failed.",rr.candidate.config,Lr),this.active===rr&&(this.active=null,"closed"!==rr.encoder.state&&rr.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(rr,Lr,tr){var pr;let sr=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const Kr=null===(pr=rr[Lr])||void 0===pr?void 0:pr.config.hardwareAcceleration;if(!("prefer-hardware"===Kr&&tr||"no-preference"!==Kr&&sr))return Lr+1;for(let Cr=Lr+1;Cr<rr.length;Cr++)if(rr[Cr].config.hardwareAcceleration!==Kr)return Cr;return rr.length}(rr.candidates,rr.candidateIndex,rr.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${Lr}`))}stopVideo(rr){if(this.unavailable)return;const Lr=this.active;this.active=null,null!==Lr&&"closed"!==Lr.encoder.state&&Lr.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(rr)}markUnavailable(rr){console.warn(`Session replay video stopped: ${rr}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:rr})}))}maybePostStats(rr){var Lr,tr,pr,sr;const Kr=rr-this.statsWindowStartMs;if(Kr<5e3)return;const Cr=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:Kr,qualityLevel:this.quality.getLevelIndex(),codec:null!==(Lr=null===Cr||void 0===Cr?void 0:Cr.candidate.config.codec)&&void 0!==Lr?Lr:null,hardwareAcceleration:null!==(tr=null===Cr||void 0===Cr?void 0:Cr.candidate.config.hardwareAcceleration)&&void 0!==tr?tr:null,encodeWidth:null!==(pr=null===Cr||void 0===Cr?void 0:Cr.size.width)&&void 0!==pr?pr:0,encodeHeight:null!==(sr=null===Cr||void 0===Cr?void 0:Cr.size.height)&&void 0!==sr?sr:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=rr}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let nK=null,DK=0;function TK(rr){let Lr=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(rr,{transfer:Lr})}self.onmessage=rr=>{const Lr=rr.data;switch(Lr.type){case"init":nK=new iK(Lr.videoConfig,Lr.partPlan,Lr.cssSize,TK,Lr.encoderPreference,Lr.journalRecordingId&&Sr.supported?{recordingId:Lr.journalRecordingId,journal:new Sr}:null);break;case"frame":if(null===nK){console.warn("Session replay video worker got a frame before its pipeline started"),Lr.image.close();break}!function(rr,Lr,tr,pr,sr){if(Lr instanceof VideoFrame)return void rr.handleFrame(Lr,pr,sr);let Kr;try{Kr=new VideoFrame(Lr,{timestamp:tr})}catch(Cr){return 0===DK++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",Cr),void(30===DK&&rr.stopVideo(`Bitmap frames keep failing: ${Cr instanceof Error?Cr.message:String(Cr)}`))}finally{Lr.close()}DK=0,rr.handleFrame(Kr,pr,sr)}(nK,Lr.image,Lr.timestampUs,Lr.OR,Lr.captureFps);break;case"resize":nK.resize(Lr.cssSize);break;case"health":nK.updateHealth(Lr.gameFps,Lr.pingMs);break;case"hidden":nK.setHidden(Lr.hidden);break;case"flush":nK.flushSegment();break;case"cut":nK.cutAtNextFrame();break;case"gameJoined":nK.gameJoined()}}})();', "Worker", void 0, tr.p + "sessionReplayVideo.worker.bd6c518a.worker.js")
    }

    function RL(rr) {
      return Math.max(2, 2 * Math.floor(rr / 2))
    }

    function NL(rr) {
      return Math.ceil(rr.width / 16) * Math.ceil(rr.height / 16)
    }
    class yL {
      constructor(rr) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / rr
      }
      setMaxFps(rr) {
        const Lr = 1e3 / rr;
        this.nextDueMs += Lr - this.intervalMs, this.intervalMs = Lr
      }
      shouldKeep(rr) {
        return !(rr < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = rr - this.nextDueMs > this.intervalMs ? rr + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class qL {
      constructor(rr, Lr, tr) {
        this.budgetMsPerSecond = rr, this.minFps = Lr, this.smoothedCostMs = tr
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(rr) {
        const Lr = this.paused ? .5 : .05;
        this.smoothedCostMs += (rr - this.smoothedCostMs) * Lr
      }
      maxFps(rr) {
        return this.paused ? .1 : Math.min(rr, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class BL {
      static isSupported() {
        const rr = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== rr && "requestFrame" in rr.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(rr, Lr, tr) {
        this.onFrame = Lr, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = rr.captureStream(0);
        const pr = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in pr ? pr : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(tr), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const rr of this.stream.getTracks()) rr.stop();
        this.video.srcObject = null
      }
    }
    class aL {
      constructor(rr, Lr, tr, pr, sr) {
        this.worker = rr, this.grab = pr, this.events = sr, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = tr.msPerSecond, this.frameCostFloorMs = tr.frameCostFloorMs, this.budget = new qL(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = Lr, this.captureFps = this.budgetedFps(), this.frameLimiter = new yL(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(rr) {
        if (this.stop(), this.render = rr, "stream" === this.grab.path) {
          const Lr = new BL(rr.canvas, (rr => {
            this.onStreamFrame(rr)
          }), (rr => {
            this.stream === Lr && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${rr instanceof Error?rr.message:String(rr)}`))
          }));
          this.stream = Lr
        }
      }
      stop() {
        var rr;
        this.render = null, this.pendingGrab = null, null === (rr = this.stream) || void 0 === rr || rr.close(), this.stream = null
      }
      setMaxFps(rr) {
        this.wantedFps = rr, this.applyFps()
      }
      onAfterRender() {
        const rr = performance.timeOrigin + performance.now(),
          Lr = this.render;
        if (null === Lr) return;
        const tr = performance.now();
        if (null !== this.pendingGrab) {
          if (tr - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(rr)) return;
        const pr = {
          startMs: tr,
          timestampUs: Math.round(1e3 * rr),
          OR: {
            width: Lr.canvas.width,
            height: Lr.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, pr) : "bitmap" === this.grab.path ? this.grabBitmap(Lr.canvas, pr) : this.grabVideoFrame(Lr.canvas, pr)
      }
      requestStreamFrame(rr, Lr) {
        this.pendingGrab = Lr;
        try {
          rr.request()
        } catch (tr) {
          return this.pendingGrab = null, void this.grabFailed(tr)
        }
        Lr.syncMs = performance.now() - Lr.startMs
      }
      grabVideoFrame(rr, Lr) {
        let tr;
        try {
          tr = new VideoFrame(rr, {
            timestamp: Lr.timestampUs
          })
        } catch (pr) {
          return void this.grabFailed(pr)
        }
        this.deliver(tr, Lr), this.recordCost(Math.max(2 * (performance.now() - Lr.startMs), this.frameCostFloorMs))
      }
      grabBitmap(rr, Lr) {
        const tr = this.grab.cssSize(),
          pr = function(rr, Lr, tr) {
            const pr = Lr.width * Lr.height < rr.width * rr.height ? Lr : rr;
            let sr = RL(Math.max(pr.width, 64)),
              Kr = RL(Math.max(pr.height, 64));
            if (NL({
                width: sr,
                height: Kr
              }) > tr) {
              const rr = sr,
                Lr = Kr;
              for (sr = RL(sr * Math.sqrt(16 * tr * 16 / (sr * Kr))), Kr = RL(sr * Lr / rr); NL({
                  width: sr,
                  height: Kr
                }) > tr;) sr -= 2, Kr = RL(sr * Lr / rr)
            }
            return {
              width: sr,
              height: Kr
            }
          }(0 === tr.width ? Lr.OR : tr, Lr.OR, this.grab.maxMacroblocks);
        this.pendingGrab = Lr, createImageBitmap(rr, {
          resizeWidth: pr.width,
          resizeHeight: pr.height,
          resizeQuality: "low"
        }).then((rr => {
          this.pendingGrab === Lr ? (this.pendingGrab = null, this.deliverMeasured(rr, Lr)) : rr.close()
        }), (rr => {
          this.pendingGrab === Lr && (this.pendingGrab = null, this.grabFailed(rr))
        })), Lr.syncMs = performance.now() - Lr.startMs
      }
      onStreamFrame(rr) {
        const Lr = this.pendingGrab;
        if (null === Lr) return;
        this.pendingGrab = null;
        const tr = performance.now();
        let pr;
        try {
          pr = new VideoFrame(rr, {
            timestamp: Lr.timestampUs
          })
        } catch (sr) {
          return void this.grabFailed(sr)
        }
        Lr.syncMs += performance.now() - tr, this.deliverMeasured(pr, Lr)
      }
      deliverMeasured(rr, Lr) {
        const tr = performance.now();
        this.deliver(rr, Lr), this.recordCost(Math.max(Lr.syncMs + performance.now() - tr, this.frameCostFloorMs))
      }
      deliver(rr, Lr) {
        const tr = {
          type: "frame",
          image: rr,
          timestampUs: Lr.timestampUs,
          OR: Lr.OR,
          captureFps: Lr.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(tr, [rr])
        } catch (pr) {
          return rr.close(), void this.grabFailed(pr)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(rr) {
        this.budget.record(rr), this.applyFps()
      }
      grabFailed(rr) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", rr);
        !(rr instanceof DOMException && "InvalidStateError" === rr.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${rr instanceof Error?rr.message:String(rr)}`))
      }
      applyFps() {
        const rr = this.budgetedFps();
        if (rr === this.captureFps) return;
        this.captureFps = rr, this.frameLimiter.setMaxFps(rr);
        const Lr = this.budgetMsPerSecond > 0 && this.budget.paused;
        Lr !== this.paused && (this.paused = Lr, this.events.pausedChanged(Lr, this.budget.averageCostMs), Lr && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var eL = tr(1437);
    class ZL {
      constructor(rr) {
        this.events = rr, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var rr;
        const Lr = (0, eL.U)().gameRender();
        if (null === Lr || Lr.canvas === this.canvas) return Lr;
        const tr = null !== this.canvas;
        return this.canvas = Lr.canvas, this.observe(Lr.canvas, null !== (rr = Lr.contextEvents) && void 0 !== rr ? rr : Lr.canvas), tr ? this.events.onCanvasSwapped(Lr) : this.events.onFirstCanvas(Lr), Lr
      }
      stop() {
        var rr, Lr;
        null === (rr = this.resizeObserver) || void 0 === rr || rr.disconnect(), null === (Lr = this.listeners) || void 0 === Lr || Lr.abort()
      }
      observe(rr, Lr) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: tr
        } = this.listeners;
        Lr.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: tr
        }), Lr.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: tr
        });
        const pr = rr.getBoundingClientRect();
        this.size = {
          width: Math.round(pr.width),
          height: Math.round(pr.height)
        }, this.resizeObserver = new ResizeObserver((rr => {
          const Lr = rr[rr.length - 1].contentRect,
            tr = {
              width: Math.round(Lr.width),
              height: Math.round(Lr.height)
            };
          0 !== tr.width && 0 !== tr.height && (this.size = tr, this.events.onResized(tr))
        })), this.resizeObserver.observe(rr)
      }
    }
    const vL = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      wL = 12e4;
    class xL extends Error {
      constructor(rr, Lr) {
        super(Lr), this.reason = rr
      }
    }
    class jL {
      constructor(rr, Lr, tr, pr, sr) {
        this.access = rr, this.uploadToken = Lr, this.transport = tr, this.callbacks = pr, this.options = sr, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(rr) {
        return this.segments.has(rr)
      }
      open(rr, Lr) {
        this.segments.set(rr, {
          journalId: rr,
          sequence: Lr,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(rr, Lr) {
        const tr = this.segments.get(rr);
        if (void 0 !== tr) {
          tr.parts.push(Lr), tr.bytes += Lr.bytes.byteLength, !tr.cut && null === tr.totalParts && tr.bytes > this.options.maxHeldBytes / 2 && (tr.cut = !0, this.callbacks.cut());
          for (const rr of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(rr, "byteCap"), this.downUntilMs = this.options.nowMs() + wL
          }
          this.pump()
        }
      }
      close(rr, Lr) {
        const tr = this.segments.get(rr);
        void 0 !== tr && (tr.totalParts = Lr, this.pump())
      }
      forget(rr) {
        this.segments.delete(rr)
      }
      releaseAll() {
        for (const rr of this.segments.values()) rr.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: rr.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let rr = 0;
        for (const Lr of this.segments.values()) rr += Lr.bytes;
        return rr
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let Lr = this.nextWork(); null !== Lr; Lr = this.nextWork()) try {
            await this.advance(Lr)
          } catch (rr) {
            const tr = rr instanceof xL ? rr.reason : "unreachable",
              pr = "unreachable" === tr || "refused" === tr;
            console.warn(`Session replay part joiner failed on video segment ${Lr.sequence}; uploading ${pr?"every held segment":"it"} straight to storage.`, rr), "unreachable" === tr && (this.downUntilMs = this.options.nowMs() + wL);
            for (const sr of pr ? [...this.segments.values()] : [Lr]) this.handBack(sr, tr)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const rr of this.segments.values())
          if (rr.sentParts < rr.parts.length || rr.totalParts === rr.parts.length) return rr;
        return null
      }
      async advance(rr) {
        if (rr.sentParts < rr.parts.length) return this.expectHeld(await this.sendPart(rr, rr.parts[rr.sentParts])), void rr.sentParts++;
        for (let Lr = 0; this.owns(rr.journalId); Lr++) {
          const tr = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: rr.sequence,
            parts: rr.parts.length
          })));
          if (!this.owns(rr.journalId)) return;
          if ("stored" === tr.outcome && tr.stored.parts === rr.parts.length) return this.segments.delete(rr.journalId), void this.callbacks.stored(rr.journalId, rr.sequence, tr.stored);
          if ("missing" !== tr.outcome || Lr >= 2) throw this.failure(tr);
          for (const Lr of tr.parts) {
            if (!this.owns(rr.journalId)) return;
            const tr = rr.parts[Lr];
            if (void 0 === tr) throw new xL("missing", `the joiner asked for part ${Lr} of ${rr.parts.length}`);
            this.expectHeld(await this.sendPart(rr, tr))
          }
        }
      }
      sendPart(rr, Lr) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: rr.sequence,
          index: Lr.index,
          meta: {
            ...Lr.meta,
            startMs: Math.round(Lr.meta.startMs),
            endMs: Math.round(Lr.meta.endMs)
          },
          completeUntilUs: Lr.completeUntilUs
        }, Lr.bytes)))
      }
      expectHeld(rr) {
        if ("buffered" !== rr.outcome) throw this.failure(rr)
      }
      failure(rr) {
        if ("refused" === rr.outcome) return this.refused = !0, new xL("refused", `refused: ${rr.reason}`);
        const Lr = "stored" === rr.outcome ? "shortStored" : "missing" === rr.outcome ? "missing" : "closed";
        return new xL(Lr, `answered ${rr.outcome}`)
      }
      async request(rr) {
        for (let tr = 1;; tr++) {
          try {
            return await rr()
          } catch (Lr) {
            if (tr >= 3) throw Lr
          }
          await this.options.wait(1e3 * 2 ** (tr - 1))
        }
      }
      handBack(rr, Lr) {
        this.segments.delete(rr.journalId) && (this.stats.handBacks[Lr]++, this.callbacks.handBack(rr.journalId, rr.sequence, rr.parts, rr.totalParts))
      }
    }
    const gL = ir.e;
    class cL {
      constructor(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = rr, this.uploadToken = Lr, this.nextTelemetrySequence = tr, this.queuedDomAfter = pr, this.nowMs = sr, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(rr, Lr, tr, pr, sr) {
        const Kr = this.segment(rr, Lr, tr, pr);
        if (void 0 === sr) return void this.request(Kr, 0);
        const Cr = sr.then((() => {
          this.stopped || this.segments.get(fL(rr, Lr)) !== Kr || Kr.requested || this.request(Kr, 0), this.videoDue === Cr && (this.videoDue = null)
        }));
        this.videoDue = Cr
      }
      async takeDom(rr) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, rr);
        const Lr = this.dom;
        if ((null === Lr || void 0 === Lr ? void 0 : Lr.sequence) !== rr) return;
        this.dom = null;
        const tr = await Lr.upload;
        return void 0 !== tr && lL(tr, this.nowMs()) ? tr.upload : void 0
      }
      async get(rr, Lr, tr, pr, sr) {
        const Kr = this.segment(rr, Lr, tr, sr),
          Cr = Kr.requests.find((rr => pr >= rr.first && pr < rr.end));
        if (void 0 === this.valid(Kr, pr) && void 0 !== Cr) {
          const rr = await Cr.answer.catch((() => null));
          if (null !== rr && "rejected" in rr) return rr
        }
        let br = this.valid(Kr, pr);
        if (void 0 === br) {
          const rr = await this.request(Kr, pr).answer;
          if ("rejected" in rr) return rr;
          br = rr[0]
        }
        return br
      }
      takeTelemetry(rr) {
        const Lr = this.telemetry;
        if ((null === Lr || void 0 === Lr ? void 0 : Lr.sequence) === rr) return this.telemetry = null, lL(Lr.QS, this.nowMs()) ? Lr.QS.target : void 0
      }
      peek(rr, Lr, tr) {
        const pr = this.segments.get(fL(rr, Lr));
        return void 0 === pr ? void 0 : this.valid(pr, tr)
      }
      expire(rr, Lr, tr) {
        const pr = this.segments.get(fL(rr, Lr)),
          sr = null === pr || void 0 === pr ? void 0 : pr.QS.get(tr);
        if (void 0 !== pr && void 0 !== sr)
          for (const [Kr, Cr] of pr.QS) Cr.expiresAtMs <= sr.expiresAtMs && pr.QS.delete(Kr)
      }
      stop() {
        this.stopped = !0
      }
      forget(rr, Lr) {
        this.segments.delete(fL(rr, Lr))
      }
      segment(rr, Lr, tr, pr) {
        const sr = fL(rr, Lr);
        let Kr = this.segments.get(sr);
        return void 0 === Kr && (Kr = {
          kind: rr,
          sequence: Lr,
          contentType: tr,
          slots: pr,
          QS: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(sr, Kr)), Kr
      }
      valid(rr, Lr) {
        const tr = rr.QS.get(Lr);
        return void 0 !== tr && lL(tr, this.nowMs()) ? tr.target : void 0
      }
      telemetryToAskFor() {
        const rr = this.nextTelemetrySequence(),
          Lr = this.telemetry;
        return this.telemetryAsked === rr || null !== Lr && Lr.sequence === rr && lL(Lr.QS, this.nowMs()) ? null : rr
      }
      domToAskFor() {
        var rr;
        const Lr = this.queuedDomAfter(this.domTaken);
        return null === Lr || Lr.sequence === (null === (rr = this.dom) || void 0 === rr ? void 0 : rr.sequence) ? null : Lr
      }
      request(rr, Lr) {
        const tr = Lr < rr.slots.count ? rr.slots.count : Lr + 1,
          pr = this.nowMs();
        rr.requested = !0;
        const sr = "video" === rr.kind ? this.telemetryToAskFor() : null;
        null !== sr && (this.telemetryAsked = sr);
        const Kr = "video" === rr.kind ? this.domToAskFor() : null,
          Cr = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: rr.kind,
            sequence: rr.sequence,
            contentType: rr.contentType,
            parts: {
              first: Lr,
              count: tr - Lr,
              maxBytes: rr.slots.maxBytes
            },
            ...null === sr ? {} : {
              nextTelemetry: {
                sequence: sr,
                maxBytes: gL
              }
            },
            ...null === Kr ? {} : {
              dom: Kr
            }
          });
        if (null !== Kr) {
          const rr = Cr.then((rr => {
            if ("rejected" in rr || void 0 === rr.domUpload) return;
            const {
              expiresInSecs: Lr,
              ...tr
            } = rr.domUpload;
            return {
              upload: tr,
              expiresAtMs: pr + 1e3 * Lr
            }
          }), (() => {
            var rr;
            (null === (rr = this.dom) || void 0 === rr ? void 0 : rr.sequence) === Kr.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: Kr.sequence,
            upload: rr
          }
        }
        const br = Cr.then((tr => {
            var Kr, Cr;
            if ("rejected" in tr) return tr;
            const br = pr + 1e3 * tr.expiresInSecs;
            tr.targets.forEach(((tr, pr) => {
              rr.QS.set(Lr + pr, {
                target: tr,
                expiresAtMs: br
              })
            }));
            return null !== sr && sr >= this.nextTelemetrySequence() && (null !== (Kr = null === (Cr = this.telemetry) || void 0 === Cr ? void 0 : Cr.sequence) && void 0 !== Kr ? Kr : -1) <= sr && void 0 !== tr.telemetryTarget && (this.telemetry = {
              sequence: sr,
              QS: {
                target: tr.telemetryTarget,
                expiresAtMs: br
              }
            }), tr.targets
          })),
          kr = {
            first: Lr,
            end: tr,
            answer: br
          };
        rr.requests.push(kr);
        const Sr = () => {
          rr.requests.splice(rr.requests.indexOf(kr), 1), null !== sr && this.telemetryAsked === sr && (this.telemetryAsked = null)
        };
        return br.then(Sr, Sr), kr
      }
    }

    function lL(rr, Lr) {
      return rr.expiresAtMs - 6e4 > Lr
    }

    function fL(rr, Lr) {
      return `${rr}:${Lr}`
    }
    const uL = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function HL(rr) {
      return new Promise((Lr => {
        const tr = () => {
            clearTimeout(pr), window.removeEventListener("online", tr), Lr()
          },
          pr = setTimeout(tr, rr);
        window.addEventListener("online", tr)
      }))
    }
    const EL = ["video", "dom"],
      YL = "video",
      FL = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      iL = "an earlier part of its segment was dropped",
      nL = new Set([403, 408, 409, 429]),
      DL = new Set(["RequestTimeout", "IncompleteBody"]);
    class TL {
      constructor(rr, Lr, tr, pr) {
        this.transport = rr, this.uploadToken = Lr, this.options = tr, this.callbacks = pr, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new cL(rr, Lr, (() => {
          var rr;
          return null !== (rr = this.nextSequence.get("telemetry")) && void 0 !== rr ? rr : 0
        }), (rr => {
          const Lr = this.queue.find((Lr => "dom" === Lr.kind && Lr.sequence > rr));
          return void 0 === Lr ? null : {
            sequence: Lr.sequence,
            byteLength: Lr.bytes.byteLength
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
        return this.queue.map((rr => {
          let {
            kind: Lr,
            sequence: tr,
            meta: pr
          } = rr;
          return {
            kind: Lr,
            sequence: tr,
            meta: pr
          }
        }))
      }
      openSegment(rr, Lr, tr, pr) {
        const sr = this.takeSequence(rr);
        return this.prefetchTargets(rr, sr, Lr, tr, pr), sr
      }
      prefetchTargets(rr, Lr, tr, pr, sr) {
        this.stopped || this.targets.prefetch(rr, Lr, tr, pr, sr)
      }
      peekTarget(rr, Lr, tr) {
        return this.targets.peek(rr, Lr, tr)
      }
      closeSegment(rr, Lr) {
        this.targets.forget(rr, Lr), rr === YL && this.brokenSegments.delete(Lr)
      }
      enqueue(rr) {
        var Lr, tr, pr;
        const sr = null !== (Lr = null !== (tr = null === (pr = rr.part) || void 0 === pr ? void 0 : pr.sequence) && void 0 !== tr ? tr : rr.sequence) && void 0 !== Lr ? Lr : null;
        if (this.stopped) return this.callbacks.onDropped(rr, "uploader stopped", sr), null;
        if (null !== sr && rr.kind === YL && this.brokenSegments.has(sr)) return this.callbacks.onDropped(rr, iL, sr), null;
        "still" === rr.kind && this.removeQueued(rr.kind);
        const Kr = {
            ...rr,
            sequence: null !== sr && void 0 !== sr ? sr : this.takeSequence(rr.kind)
          },
          Cr = this.queue.findIndex(((Lr, tr) => (tr > 0 || !this.uploadInFlight) && FL[Lr.kind] > FL[rr.kind]));
        return this.queue.splice(-1 === Cr ? this.queue.length : Cr, 0, Kr), this.queuedBytes += rr.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(Kr) ? Kr.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const rr of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= rr.bytes.byteLength, this.callbacks.onDropped(rr, "uploader stopped", rr.sequence)
      }
      takeSequence(rr) {
        var Lr;
        const tr = null !== (Lr = this.nextSequence.get(rr)) && void 0 !== Lr ? Lr : 0;
        return this.nextSequence.set(rr, tr + 1), tr
      }
      removeQueued(rr) {
        for (let Lr = this.queue.length - 1; Lr >= (this.uploadInFlight ? 1 : 0); Lr--)
          if (this.queue[Lr].kind === rr) {
            const [rr] = this.queue.splice(Lr, 1);
            this.queuedBytes -= rr.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const rr of EL)
          for (const Lr of [!1, !0])
            for (let tr = this.uploadInFlight ? 1 : 0; tr < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const pr = this.queue[tr];
              if (pr.kind !== rr || !0 === pr.dropLast && !Lr) {
                tr++;
                continue
              }
              const [sr] = this.queue.splice(tr, 1);
              this.queuedBytes -= sr.bytes.byteLength, this.callbacks.onDropped(sr, "backlog over cap", sr.sequence), this.segmentBroken(sr)
            }
      }
      segmentBroken(rr) {
        if (void 0 !== rr.part && rr.kind === YL) {
          this.brokenSegments.add(rr.sequence);
          for (let Lr = this.queue.length - 1; Lr >= (this.uploadInFlight ? 1 : 0); Lr--) {
            const tr = this.queue[Lr];
            tr.kind === YL && void 0 !== tr.part && tr.sequence === rr.sequence && (this.queue.splice(Lr, 1), this.queuedBytes -= tr.bytes.byteLength, this.callbacks.onDropped(tr, iL, tr.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const rr = this.queue[0];
            this.uploadInFlight = !0;
            const Lr = await this.upload(rr);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= rr.bytes.byteLength, "uploaded" !== Lr.type ? (this.callbacks.onDropped(rr, Lr.reason, rr.sequence), this.segmentBroken(rr), "refused" !== Lr.type || this.stopped || "telemetry" !== rr.kind || (console.warn(`Session replay uploads refused (${Lr.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(Lr.reason))) : this.callbacks.onUploaded(rr, rr.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(rr) {
        let Lr = null,
          tr = 0;
        for (let sr = 1;; sr++) {
          try {
            if (null === Lr) {
              const tr = await this.requestTarget(rr);
              if ("rejected" in tr) {
                if (!tr.retryable) return {
                  type: "refused",
                  reason: tr.reason
                };
                throw new Error(`rejected for now: ${tr.reason}`)
              }
              Lr = tr
            }
            try {
              "put" === Lr.type ? await this.transport.put(Lr.url, rr.bytes, rr.contentType, Lr.ifNoneMatch) : await this.transport.post(Lr.target, rr.bytes, rr.contentType)
            } catch (pr) {
              if (pr instanceof Ur.b && null !== pr.status && pr.status < 500 && !nL.has(pr.status) && (null === pr.storageCode || !DL.has(pr.storageCode))) return console.warn(`Session replay ${rr.kind} segment ${rr.sequence} refused by storage:`, pr), {
                type: "dropped",
                reason: pr.message
              };
              throw pr
            }
            return {
              type: "uploaded"
            }
          } catch (pr) {
            const sr = pr instanceof Error ? pr.message : String(pr),
              Kr = void 0 === rr.part ? "" : ` part ${rr.part.index}`;
            if (console.warn(`Session replay ${rr.kind} segment ${rr.sequence}${Kr} upload failed:`, pr), pr instanceof Ur.b && (403 === pr.status && (Lr = null, void 0 !== rr.part && this.targets.expire(rr.kind, rr.sequence, rr.part.index)), ++tr >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: sr
            }
          }
          const Kr = Math.min(3e4, this.options.baseBackoffMs * 2 ** (sr - 1));
          if (await this.options.wait(Kr * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(rr) {
        const {
          part: Lr
        } = rr;
        if (void 0 !== Lr) {
          const tr = await this.targets.get(rr.kind, rr.sequence, rr.contentType, Lr.index, Lr.slots);
          return "rejected" in tr ? tr : {
            type: "post",
            target: tr
          }
        }
        const tr = "dom" === rr.kind ? await this.targets.takeDom(rr.sequence) : void 0;
        if (void 0 !== tr) return {
          type: "put",
          url: tr.uploadUrl,
          ifNoneMatch: tr.ifNoneMatch
        };
        const pr = "telemetry" === rr.kind && rr.bytes.byteLength <= gL ? this.targets.takeTelemetry(rr.sequence) : void 0;
        if (void 0 !== pr) return {
          type: "post",
          target: pr
        };
        const sr = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: rr.kind,
          sequence: rr.sequence,
          contentType: rr.contentType,
          byteLength: rr.bytes.byteLength
        });
        return "rejected" in sr ? sr : {
          type: "put",
          url: sr.uploadUrl,
          ifNoneMatch: sr.ifNoneMatch
        }
      }
    }
    class JL {
      constructor(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = rr, this.slots = Lr, this.manifest = tr, this.journal = pr, this.cut = sr, this.joiner = Kr, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(rr, Lr) {
        switch (rr.type) {
          case "videoSegmentOpened": {
            var tr, pr;
            if (null !== (tr = this.joiner) && void 0 !== tr && tr.accepting) {
              var sr;
              const Lr = this.uploader.takeSequence("video");
              this.joiner.open(rr.journalId, Lr), this.openJournalId = rr.journalId, null === (sr = this.journal) || void 0 === sr || sr.videoQueued(rr.journalId, Lr);
              break
            }
            const Kr = this.uploader.openSegment("video", "video/mp4", this.slots, Lr);
            this.segments.set(rr.journalId, {
              sequence: Kr,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = rr.journalId, null === (pr = this.journal) || void 0 === pr || pr.videoQueued(rr.journalId, Kr);
            break
          }
          case "videoPart": {
            var Kr;
            if (null !== (Kr = this.joiner) && void 0 !== Kr && Kr.owns(rr.journalId)) {
              const {
                index: Lr,
                bytes: tr,
                meta: pr,
                completeUntilUs: sr,
                completeUntilIndex: Kr
              } = rr;
              this.joiner.addPart(rr.journalId, {
                index: Lr,
                bytes: tr,
                meta: pr,
                completeUntilUs: sr,
                completeUntilIndex: Kr
              });
              break
            }
            const Lr = this.segments.get(rr.journalId);
            void 0 !== Lr && this.enqueuePart(rr.journalId, Lr.sequence, rr);
            break
          }
          case "videoSegmentClosed": {
            var Cr;
            if (null !== (Cr = this.joiner) && void 0 !== Cr && Cr.owns(rr.journalId)) {
              var br;
              if (this.openJournalId === rr.journalId && (this.openJournalId = null), rr.parts > 0) this.joiner.close(rr.journalId, rr.parts);
              else this.joiner.forget(rr.journalId), null === (br = this.journal) || void 0 === br || br.videoSettled(rr.journalId);
              break
            }
            const Lr = this.segments.get(rr.journalId);
            if (void 0 === Lr) break;
            Lr.totalParts = rr.parts, this.openJournalId === rr.journalId && (this.openJournalId = null), this.maybeDone(rr.journalId, Lr);
            break
          }
        }
      }
      joinedStored(rr, Lr, tr) {
        this.manifest.setVideoSegment(Lr, tr.meta, null), this.storedWhole.set(Lr, rr)
      }
      joinedHandedBack(rr, Lr, tr, pr) {
        const sr = {
          sequence: Lr,
          settledParts: 0,
          totalParts: pr,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(rr, sr), this.uploader.prefetchTargets("video", Lr, "video/mp4", this.slots);
        for (const Kr of tr) this.enqueuePart(rr, Lr, Kr)
      }
      enqueuePart(rr, Lr, tr) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: tr.bytes,
          meta: {
            type: "video",
            meta: tr.meta,
            journalId: rr,
            index: tr.index,
            completeUntilUs: tr.completeUntilUs,
            completeUntilIndex: tr.completeUntilIndex
          },
          part: {
            sequence: Lr,
            index: tr.index,
            slots: this.slots
          }
        })
      }
      landed(rr, Lr) {
        if (null !== rr.completeUntilUs && rr.meta.endMs > rr.meta.startMs) {
          var tr, pr;
          const sr = this.segments.get(rr.journalId);
          void 0 !== sr && (sr.landedParts = rr.index + 1), this.manifest.setVideoSegment(Lr, rr.meta, rr.index + 1), null === (tr = this.journal) || void 0 === tr || tr.videoPartLanded(rr.journalId, {
            partsLanded: rr.index + 1,
            completeUntilUs: rr.completeUntilUs,
            meta: rr.meta
          }, null !== (pr = rr.completeUntilIndex) && void 0 !== pr ? pr : 0)
        }
        this.settled(rr)
      }
      dropped(rr) {
        this.settled(rr), rr.journalId === this.openJournalId && rr.journalId !== this.cutJournalId && (this.cutJournalId = rr.journalId, this.cut())
      }
      listed(rr, Lr) {
        if (null !== Lr)
          for (const [pr, sr] of this.segments) sr.sequence === rr && (sr.listedParts = Math.max(sr.listedParts, Lr), this.maybeDone(pr, sr));
        else {
          const Lr = this.storedWhole.get(rr);
          var tr;
          void 0 !== Lr && (this.storedWhole.delete(rr), null === (tr = this.journal) || void 0 === tr || tr.videoSettled(Lr))
        }
      }
      settled(rr) {
        const Lr = this.segments.get(rr.journalId);
        void 0 !== Lr && (Lr.settledParts++, this.maybeDone(rr.journalId, Lr))
      }
      maybeDone(rr, Lr) {
        if (null === Lr.totalParts || Lr.settledParts < Lr.totalParts) return;
        const tr = Lr.listedParts >= Lr.landedParts;
        var pr, sr;
        Lr.uploaded || (Lr.uploaded = !0, this.uploader.closeSegment("video", Lr.sequence), tr || null === (pr = this.journal) || void 0 === pr || pr.videoUploaded(rr));
        tr && (this.segments.delete(rr), null === (sr = this.journal) || void 0 === sr || sr.videoSettled(rr))
      }
    }
    var WL = tr(4418),
      PL = tr(5869);
    class oL {
      constructor(rr, Lr) {
        this.deps = rr, this.videoStatus = Lr, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new ZL({
          onFirstCanvas: rr => {
            void 0 === rr.noVideo ? this.attachToCanvas(rr) : "recorded" === this.videoStatus && (this.deps.debug.videoUnavailableReason = rr.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: rr => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== rr.noVideo ? this.videoUnavailable(rr.noVideo) : null !== this.capture && (this.capture.start(rr), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: rr => {
            this.postToWorker({
              type: "resize",
              cssSize: rr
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
      attachToCanvas(rr) {
        if (null !== this.deps.videoConfig && "recorded" === this.videoStatus) try {
          this.startVideo(rr, this.deps.videoConfig)
        } catch (Lr) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", Lr), this.videoUnavailable(`video couldn't start: ${Lr instanceof Error?Lr.message:String(Lr)}`)
        }
      }
      startVideo(rr, Lr) {
        var tr, pr, sr;
        const Kr = new SL,
          Cr = (0, ur.p)(Lr),
          br = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          kr = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => Sr), br),
          Sr = new JL(this.deps.uploader, Cr, this.deps.manifest, this.deps.journal, br, kr);
        Kr.onmessage = rr => {
          this.onWorkerMessage(rr.data, Sr)
        }, Kr.onerror = rr => {
          console.error("Session replay video worker error.", rr.message), this.worker === Kr && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${rr.message||"it didn't load"}`))
        }, this.worker = Kr, this.uploads = Sr, this.joiner = kr, this.deps.debug.joiner = null !== (tr = null === kr || void 0 === kr ? void 0 : kr.stats) && void 0 !== tr ? tr : null, this.videoStarted = !0, this.deps.stills.start();
        const Rr = (0, Ar.getOperatingSystem)(),
          Nr = (0, Or.c)();
        this.postToWorker({
          type: "init",
          videoConfig: Lr,
          partPlan: {
            ...Cr,
            partDurationMs: Lr.partDurationMs,
            keyframeIntervalMs: Lr.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: Lr.softwareEncoderPlatforms.includes(Rr),
            preferQualityLatency: "ios" === Rr
          },
          journalRecordingId: null !== (pr = null === (sr = this.deps.journal) || void 0 === sr ? void 0 : sr.recordingId) && void 0 !== pr ? pr : null
        });
        const yr = function(rr, Lr, tr, pr) {
          const sr = pr && rr.streamGrabEngines.includes(tr) ? "stream" : rr.videoFrameGrabPlatforms.includes(Lr) ? "videoFrame" : "bitmap";
          return {
            path: sr,
            frameCostFloorMs: Math.max(rr.captureFrameCostFloorMs, "stream" === sr ? 2.5 : 0, "ios" === Lr ? 3.5 : 0)
          }
        }(Lr, Rr, Nr, BL.isSupported() && !rr.renderer.endsWith("webgpu"));
        this.capture = new aL(Kr, Lr.maxFps, {
          msPerSecond: Lr.captureBudgetMsPerSecond,
          frameCostFloorMs: yr.frameCostFloorMs
        }, {
          path: yr.path,
          maxMacroblocks: Lr.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: rr => {
            this.endVideo(), this.videoStopped("stopped_error", rr)
          },
          pausedChanged: PL.k
        }), this.capture.start(rr)
      }
      createJoiner(rr, Lr, tr) {
        return new jL(rr, this.deps.recording.uploadToken, new LL(rr.url), {
          stored: (rr, tr, pr) => {
            Lr().joinedStored(rr, tr, pr), this.deps.pageExit.segmentLanded()
          },
          handBack: (rr, tr, pr, sr) => {
            Lr().joinedHandedBack(rr, tr, pr, sr)
          },
          cut: tr
        }, {
          wait: HL,
          nowMs: Date.now,
          maxHeldBytes: vL[this.deps.platformType]
        })
      }
      onWorkerMessage(rr, Lr) {
        var tr, pr, sr, Kr;
        switch (rr.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            Lr.onWorkerMessage(rr, "videoSegmentOpened" === rr.type ? null === (tr = this.deps.dom()) || void 0 === tr ? void 0 : tr.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(rr, document.hidden);
            break;
          case "stats":
            sr = this.deps.debug, Kr = rr.stats, sr.workerStats.push(Kr), sr.workerStats.length > 120 && sr.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(rr.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = rr.level, null === (pr = this.capture) || void 0 === pr || pr.setMaxFps(rr.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, Er.c)(),
              level: rr.level,
              maxFps: rr.maxFps,
              reason: rr.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${rr.level} (${rr.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(rr.reason)
        }
      }
      videoUnavailable(rr) {
        var Lr, tr;
        null === (Lr = this.capture) || void 0 === Lr || Lr.stop(), this.capture = null, null === (tr = this.worker) || void 0 === tr || tr.terminate(), this.worker = null, this.videoStopped("stopped_error", rr)
      }
      videoStopped(rr, Lr) {
        "recorded" !== this.videoStatus || this.deps.isStopped() || (this.deps.debug.videoUnavailableReason = Lr, "stopped_error" === rr && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(rr, Lr))
      }
      setVideoStatus(rr, Lr) {
        this.videoStatus = rr, (0, WL.j)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, PL.l)(rr, Lr)
      }
      maybeLogStats(rr) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const Lr = Math.round(1e3 * rr.encodedFrames / rr.windowMs);
        console.warn(`Session replay stats: ${Lr} fps encoded, ${rr.encodeWidth}x${rr.encodeHeight} ${rr.hardwareAcceleration}`)
      }
      onCellular() {
        "recorded" === this.videoStatus && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var rr;
        null === (rr = this.capture) || void 0 === rr || rr.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const Lr = this.worker;
        this.worker = null, setTimeout((() => {
          null === Lr || void 0 === Lr || Lr.terminate()
        }), 15e3)
      }
      postToWorker(rr) {
        var Lr;
        null === (Lr = this.worker) || void 0 === Lr || Lr.postMessage(rr)
      }
    }
    const OL = 3 * ir.e / 4,
      AL = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var dL = tr(42297);
    const IL = {
        count: 1,
        maxBytes: ur.k
      },
      XL = "image/jpeg";
    class ML {
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ir.h;
        this.uploader = rr, this.manifest = Lr, this.relay = tr, this.keepalive = pr, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(rr, Lr) {
        let {
          bytes: tr,
          small: pr,
          atMs: sr
        } = rr;
        const Kr = tr.byteLength <= IL.maxBytes ? tr : pr;
        null !== Kr && (this.latest = {
          bytes: Kr,
          small: pr,
          atMs: sr
        }, Lr && this.upload())
      }
      upload() {
        var rr, Lr;
        const tr = this.latest;
        if (this.stopped || null === tr || tr.atMs <= (null !== (rr = null === (Lr = this.queued) || void 0 === Lr ? void 0 : Lr.atMs) && void 0 !== rr ? rr : -1 / 0)) return;
        const pr = this.takeSequence();
        this.queued = {
          atMs: tr.atMs,
          sequence: pr
        }, this.uploader.enqueue({
          kind: "still",
          contentType: XL,
          bytes: tr.bytes,
          meta: {
            type: "still",
            atMs: tr.atMs,
            sequence: pr
          },
          part: {
            sequence: pr,
            index: 0,
            slots: IL
          }
        })
      }
      landed(rr) {
        this.manifest.setStill(rr.atMs, rr.sequence), this.uploader.closeSegment("still", rr.sequence)
      }
      dropped(rr) {
        this.uploader.closeSegment("still", rr.sequence)
      }
      beacon() {
        var rr, Lr, tr, pr;
        const sr = this.latest;
        if (this.stopped || null === sr || sr.atMs <= (null !== (rr = null === (Lr = this.manifest.contents.still) || void 0 === Lr ? void 0 : Lr.atMs) && void 0 !== rr ? rr : -1 / 0)) return;
        const Kr = (null === (tr = this.queued) || void 0 === tr ? void 0 : tr.atMs) === sr.atMs ? this.queued : null;
        if (null !== Kr && this.keepalive.isInFlight(XL)) return void this.manifest.setStill(sr.atMs, Kr.sequence);
        const Cr = null !== (pr = null === Kr || void 0 === Kr ? void 0 : Kr.sequence) && void 0 !== pr ? pr : this.nextSequence,
          br = this.uploader.peekTarget("still", Cr, 0);
        if (void 0 !== br)
          for (const kr of [sr.bytes, sr.small])
            if (null !== kr && this.sendBeacon(br, kr)) return null === Kr && this.takeSequence(), void this.manifest.setStill(sr.atMs, Cr)
      }
      sendBeacon(rr, Lr) {
        var tr, pr;
        const sr = null !== (tr = null === (pr = this.relay) || void 0 === pr ? void 0 : pr.beacon({
          method: "POST",
          url: rr.url,
          fields: rr.fields
        }, Lr, XL, this.keepalive)) && void 0 !== tr ? tr : null;
        if (null !== sr) return sr;
        const {
          form: Kr,
          byteLength: Cr
        } = (0, dL.f)(rr, Lr, XL);
        return this.keepalive.sendUploadBeacon(rr.url, Kr, Cr)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const rr = this.nextSequence++;
        return this.prefetchNext(), rr
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, XL, IL)
      }
    }
    var hL = tr(5884),
      mL = tr(42300),
      GL = tr(42303),
      QL = tr(42307),
      VL = tr(7774),
      zL = tr(7779);

    function UL(rr) {
      return 50 * Math.floor(rr / 50)
    }
    class rt {
      constructor() {
        this.writer = new VL.b((0, Er.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(rr, Lr) {
        null !== rr && (this.setActionBits(rr.getActionBits(), (0, Er.c)()), this.setPointerLocked(rr.isPointerLocked(), (0, Er.c)()), this.unsubscribers.push(rr.onKey(((rr, Lr, tr, pr, sr, Kr) => {
          const Cr = (0, zL.g)(rr);
          sr ? this.writer.writeKey(UL(Kr), Cr, Lr, tr, pr) : 0 !== Cr && null === (0, zL.k)(rr) && this.writer.writeKey(UL(Kr), 0, Lr, tr, pr)
        })), rr.onActions(((rr, Lr) => {
          this.setActionBits(rr, Lr)
        })), rr.onPointerLock(((rr, Lr) => {
          this.setPointerLocked(rr, Lr)
        })))), this.unsubscribers.push((0, eL.L)((() => {
          const rr = (0, eL.h)();
          this.writer.writeFrame((0, Er.c)() - rr, rr), this.framesSinceFpsSample++, Lr()
        })))
      }
      writeState(rr, Lr) {
        this.writer.writeState((0, Er.c)(), {
          backingWidth: rr.canvas.width,
          backingHeight: rr.canvas.height,
          cssWidth: rr.cssWidth,
          cssHeight: rr.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: rr.renderer,
          pingMs: rr.pingMs,
          hidden: Lr,
          qualityLevel: rr.qualityLevel
        })
      }
      writeEvent(rr) {
        this.writer.writeEvent((0, Er.c)(), rr)
      }
      sampleFps() {
        const rr = performance.now(),
          Lr = rr - this.lastFpsSampleMs,
          tr = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = rr, this.framesSinceFpsSample = 0, 0 === tr || Lr <= 0 ? null : 1e3 * tr / Lr
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const rr = this.writer.chunkStartMs,
          Lr = (0, Er.c)(),
          tr = this.writer.takeChunk(Lr);
        return 0 !== this.actionBits && this.writer.writeActions(Lr, this.actionBits), this.pointerLocked && this.writer.writeEvent(Lr, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: tr,
          startMs: rr,
          endMs: Lr
        }
      }
      stop() {
        for (const rr of this.unsubscribers) rr();
        this.unsubscribers = []
      }
      setPointerLocked(rr, Lr) {
        rr !== this.pointerLocked && (this.pointerLocked = rr, this.writer.writeEvent(Lr, rr ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(rr, Lr) {
        rr !== this.actionBits && (this.actionBits = rr, this.writer.writeActions(UL(Lr), rr))
      }
    }
    var Lt = tr(5902),
      tt = tr(42314);
    class pt {
      constructor(rr, Lr) {
        var tr;
        this.recording = rr, this.telemetry = new rt, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const pr = Lr.dryRun ? null : null !== (tr = rr.partJoiner) && void 0 !== tr ? tr : null,
          sr = null === pr ? null : (0, zr.l)(tL(pr)),
          Cr = Lr.dryRun ? new dL.b : new dL.d((0, Fr.c)().segmentUploadUrl, {
            relay: sr
          }),
          kr = Lr.dryRun ? function(rr) {
            var Lr, tr, pr, sr;
            const Cr = Kr[rr],
              br = hr("replayLowMemoryFps");
            return {
              ...Cr,
              maxFps: null !== (Lr = hr("replayMaxFps")) && void 0 !== Lr ? Lr : Cr.maxFps,
              maxMacroblocks: null !== (tr = hr("replayMaxMacroblocks")) && void 0 !== tr ? tr : Cr.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (pr = hr("replayCaptureBudgetMs")) && void 0 !== pr ? pr : Cr.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (sr = hr("replayCaptureCostFloorMs")) && void 0 !== sr ? sr : Cr.captureFrameCostFloorMs,
              softwareEncoderPlatforms: mr("replayEncoder", "software", "hardware", Cr.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: mr("replayGrab", "videoFrame", "bitmap", Cr.videoFrameGrabPlatforms),
              streamGrabEngines: Gr(Cr.streamGrabEngines),
              lowMemoryVideo: null === br ? Cr.lowMemoryVideo : {
                ...Cr.lowMemoryVideo,
                maxFps: br
              }
            }
          }(Lr.platformType) : rr.videoConfig && (Sr = rr.videoConfig, Rr = Lr.platformType, {
            ...Kr[Rr],
            ...Sr
          });
        var Sr, Rr;
        const Nr = (0, Lt.b)(kr);
        this.videoConfig = kr && (0, Lt.h)(kr), (0, WL.j)("recorded" === Nr ? "video" : "dom_only", rr), this.manifest = new Wr(rr.recordingId, rr.uploadToken, !Lr.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: rr.expiresAtMs - 6e4,
          onSend: rr => {
            var Lr;
            null === (Lr = this.journal) || void 0 === Lr || Lr.manifestSent(rr)
          },
          onListed: rr => {
            let {
              list: Lr,
              value: tr
            } = rr;
            var pr, sr;
            if ("videoSegments" === Lr) null === (pr = this.video.uploads) || void 0 === pr || pr.listed(tr.sequence, null !== (sr = tr.parts) && void 0 !== sr ? sr : null);
            else if ("telemetrySegments" === Lr) {
              var Kr;
              null === (Kr = this.journal) || void 0 === Kr || Kr.telemetrySettled(tr.sequence)
            } else {
              var Cr;
              null === (Cr = this.journal) || void 0 === Cr || Cr.domSettled(tr.sequence)
            }
          }
        }), !Lr.dryRun && QL.b.supported && (this.journal = new KL(new QL.b, rr, this.manifest.contents, (0, Fr.c)())), this.debug = function() {
          const rr = {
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
          return window.sessionReplayDebug = rr, rr
        }(), this.uploader = new TL(Cr, rr.uploadToken, {
          ...uL,
          maxBacklogBytes: AL[Lr.platformType],
          wait: HL
        }, {
          onUploaded: (rr, Lr) => {
            var tr;
            this.debug.uploadedBytesByKind[rr.kind] = (null !== (tr = this.debug.uploadedBytesByKind[rr.kind]) && void 0 !== tr ? tr : 0) + rr.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(rr.meta, Lr, rr.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (rr, Lr, tr) => {
            var pr;
            if (console.warn(`Session replay dropped a ${rr.kind} segment: ${Lr}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === rr.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (pr = this.video.uploads) || void 0 === pr || pr.dropped(rr.meta);
            else if ("still" === rr.meta.type) this.stills.dropped(rr.meta);
            else if ("telemetry" === rr.meta.type && null !== tr) {
              var sr;
              null === (sr = this.journal) || void 0 === sr || sr.telemetrySettled(tr)
            } else if ("dom" === rr.meta.type && null !== tr) {
              var Kr;
              null === (Kr = this.journal) || void 0 === Kr || Kr.domSettled(tr)
            }
          },
          onStopped: rr => {
            this.stop(`uploads refused: ${rr}`)
          }
        }), this.stills = new ML(this.uploader, this.manifest, sr), this.pageExit = new CL({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var rr, Lr;
            null === (rr = this.dom) || void 0 === rr || rr.cut(), null === (Lr = this.dom) || void 0 === Lr || Lr.cutAfterNextBatch()
          },
          postToWorker: rr => {
            this.video.postToWorker(rr)
          },
          writeEvent: rr => {
            this.telemetry.writeEvent(rr)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var rr;
            null === (rr = this.video.joiner) || void 0 === rr || rr.releaseAll()
          }
        }), this.video = new oL({
          recording: rr,
          videoConfig: this.videoConfig,
          joinerAccess: pr,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: Lr.dryRun ? {
            logStats: !0 === Ir.h.getItem("replayLogStats")
          } : Mr,
          platformType: Lr.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, Nr);
        const yr = Lr.dryRun ? function() {
          var rr;
          const Lr = null !== (rr = (0, Xr.c)() ? dr.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== rr ? rr : Ir.h.getItem("replayPostHogHost");
          return "string" === typeof Lr && Lr.length > 0 ? {
            apiHost: Lr,
            projectApiKey: "dry-run"
          } : null
        }() : rr.posthog;
        if (this.ownFpsMonitor = null === yr ? new tt.b({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, br.l.subscribe("sessionReplayLowFps", (rr => {
            let {
              low: Lr
            } = rr;
            this.isStopped || this.onLowFps(Lr)
          })), br.l.subscribe("sessionReplayStayProgress", (rr => {
            !this.isStopped && this.manifest.updateCurrentStay(rr) && this.manifest.sendSoon()
          })), br.l.subscribe("sessionReplayGameQuit", (rr => {
            let {
              reasons: Lr,
              gameName: tr
            } = rr;
            Lr.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(tr) && this.pageExit.sendManifest()
          })), null !== Lr.currentGame && (this.listStay(Lr.currentGame), br.l.qN("sessionReplayStayOpened", Lr.currentGame.gameNameWithVariation)), this.start(rr.expiresAtMs), this.dom = null, null !== yr) {
          const tr = new lr(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: rr => this.isStopped || this.pageExit.isHiding || document.hidden && !rr
          }, this.journal, new fr.d, Lr.dryRun ? null : new or(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = tr, (0, PL.e)({
            recording: rr,
            posthog: yr,
            videoStatus: this.video.videoStatus,
            dryRun: Lr.dryRun,
            onDomBatch: rr => {
              tr.add(rr)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var rr, Lr;
        return null !== (rr = null === (Lr = this.videoConfig) || void 0 === Lr ? void 0 : Lr.manifestIntervalMs) && void 0 !== rr ? rr : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(rr) {
        const {
          lobbyName: Lr,
          ...tr
        } = rr;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Lr ? tr : {
          ...tr,
          lobbyName: Lr
        })
      }
      gameJoined(rr) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(rr), br.l.qN("sessionReplayStayOpened", rr.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(rr, Lr) {
        this.isStopped || (this.manifest.addCreatorGrant(rr, Lr), this.manifest.send())
      }
      onLowFps(rr) {
        this.lowFpsOpen = rr, rr && this.manifest.flagCurrentGame("lowFps")
      }
      start(rr) {
        const Lr = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var rr;
          this.flushTelemetry(), null === (rr = this.dom) || void 0 === rr || rr.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, rr - Date.now() - 6e4))), this.pageExit.listen(Lr), this.telemetry.attach((0, GL.e)(), (() => {
          var rr;
          null === (rr = this.video.capture) || void 0 === rr || rr.onAfterRender()
        }));
        for (const tr of ["error", "unhandledrejection"]) window.addEventListener(tr, (rr => {
          (0, mL.d)(rr) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: Lr
        });
        (0, Lt.e)((() => {
          this.video.onCellular()
        }), Lr), null !== this.journal && (0, hL.b)(Lr)
      }
      stop(rr) {
        var Lr, tr;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${rr}`), this.debug.stoppedReason = rr, this.lifetime.abort();
          for (const rr of this.timers) clearTimeout(rr);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, PL.o)(), this.telemetry.stop(), this.flushTelemetry(), null === (Lr = this.dom) || void 0 === Lr || Lr.cut(), null === (tr = this.dom) || void 0 === tr || tr.close(), this.video.endVideo(), this.manifest.send(), (0, WL.j)("events_only", this.recording)
        }
      }
      onStateTick() {
        var rr, Lr;
        const tr = this.video.canvasWatch.check();
        if (null === tr) return;
        const {
          cssSize: pr
        } = this.video.canvasWatch, sr = Cr.d.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (rr = tr.backing) && void 0 !== rr ? rr : tr.canvas,
          cssWidth: pr.width,
          cssHeight: pr.height,
          renderer: tr.renderer,
          pingMs: sr,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= OL && this.flushTelemetry();
        const Kr = this.telemetry.sampleFps(),
          br = document.hidden ? null : Kr;
        if (null === (Lr = this.ownFpsMonitor) || void 0 === Lr || Lr.addSample(br, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: br,
            pingMs: sr
          }), null !== this.video.capture) {
          const {
            averageMs: rr,
            fps: Lr,
            grabPath: tr
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: rr,
            budgetFps: Lr,
            grabPath: tr
          }
        }
      }
      onSegmentUploaded(rr, Lr, tr) {
        var pr;
        if ("video" === rr.type) null === (pr = this.video.uploads) || void 0 === pr || pr.landed(rr, Lr);
        else if ("still" === rr.type) this.stills.landed(rr);
        else if ("dom" === rr.type) {
          var sr;
          null === (sr = this.journal) || void 0 === sr || sr.domLanded(Lr, rr.chunk), this.manifest.addDomSegment({
            sequence: Lr,
            ...rr.chunk
          })
        } else {
          var Kr;
          null === (Kr = this.journal) || void 0 === Kr || Kr.telemetryLanded(Lr, tr, rr.startMs, rr.endMs), this.manifest.addTelemetrySegment(Lr, rr.startMs, rr.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: rr,
          startMs: Lr,
          endMs: tr
        } = this.telemetry.takeChunk(), pr = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: rr,
          meta: {
            type: "telemetry",
            startMs: Lr,
            endMs: tr
          }
        });
        var sr;
        null !== pr && (null === (sr = this.journal) || void 0 === sr || sr.telemetryQueued(pr, rr, Lr, tr));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  35930: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr,
      d: () => sr,
      f: () => br,
      j: () => Kr,
      m: () => Cr
    });
    const pr = 4194304,
      sr = 16777216,
      Kr = 25,
      Cr = 4096,
      br = 8192
  },
  35921: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      d: () => kr,
      f: () => sr,
      h: () => br,
      l: () => Cr,
      o: () => Rr,
      q: () => Sr,
      s: () => Nr
    });
    var pr = tr(35930);
    const sr = "/v1/part",
      Kr = "/v1/finish",
      Cr = "/v1/release",
      br = "/v1/relay",
      kr = pr.b,
      Sr = 6e4,
      Rr = 15e3;

    function Nr(rr) {
      return Math.ceil(rr / 16384 * 1e3)
    }
  },
  7774: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => ur,
      f: () => Hr
    });
    var pr = tr(7779);
    const sr = 827609666,
      Kr = 2,
      Cr = 1,
      br = 13,
      kr = 1,
      Sr = 2,
      Rr = 3,
      Nr = 4,
      yr = 5,
      qr = 7,
      Br = 19,
      ar = 6,
      er = 7,
      Zr = 7,
      vr = 1,
      wr = 2,
      xr = 4,
      jr = 65535,
      gr = 10,
      cr = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      lr = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function fr(rr) {
      return Math.max(0, Math.min(jr, Math.round(rr)))
    }
    class ur {
      constructor(rr) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(rr)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - br
      }
      writeFrame(rr, Lr) {
        this.reserve(qr);
        const tr = this.view,
          pr = this.length;
        tr.setUint8(pr, kr), tr.setUint32(pr + 1, this.timeUnits(rr), !0), tr.setUint16(pr + 5, fr(100 * Lr), !0), this.length += qr
      }
      writeState(rr, Lr) {
        this.reserve(Br);
        const tr = this.view,
          pr = this.length;
        tr.setUint8(pr, Sr), tr.setUint32(pr + 1, this.timeUnits(rr), !0), tr.setUint16(pr + 5, fr(Lr.backingWidth), !0), tr.setUint16(pr + 7, fr(Lr.backingHeight), !0), tr.setUint16(pr + 9, fr(Lr.cssWidth), !0), tr.setUint16(pr + 11, fr(Lr.cssHeight), !0), tr.setUint16(pr + 13, fr(100 * Lr.devicePixelRatio), !0), tr.setUint8(pr + 15, cr.indexOf(Lr.renderer)), tr.setUint16(pr + 16, null === Lr.pingMs ? jr : fr(Math.min(Lr.pingMs, jr - 1)), !0), tr.setUint8(pr + 18, (Lr.hidden ? 1 : 0) | (7 & Lr.qualityLevel) << 1), this.length += Br
      }
      writeEvent(rr, Lr) {
        this.reserve(ar);
        const tr = this.length;
        this.view.setUint8(tr, Rr), this.view.setUint32(tr + 1, this.timeUnits(rr), !0), this.view.setUint8(tr + 5, lr.indexOf(Lr)), this.length += ar
      }
      writeActions(rr, Lr) {
        this.reserve(er);
        const tr = this.length;
        this.view.setUint8(tr, Nr), this.view.setUint32(tr + 1, this.timeUnits(rr), !0), this.view.setUint16(tr + 5, Lr, !0), this.length += er
      }
      writeKey(rr, Lr, tr, pr, sr) {
        this.reserve(Zr);
        const Kr = this.length;
        this.view.setUint8(Kr, yr), this.view.setUint32(Kr + 1, this.timeUnits(rr), !0), this.view.setUint8(Kr + 5, Lr), this.view.setUint8(Kr + 6, (tr ? vr : 0) | (pr ? wr : 0) | (sr ? xr : 0)), this.length += Zr
      }
      takeChunk(rr) {
        const Lr = this.buffer.slice(0, this.length);
        return this.startChunk(rr), Lr
      }
      startChunk(rr) {
        this.baseEpochMs = rr, this.view.setUint32(0, sr, !0), this.view.setUint8(4, Kr), this.view.setFloat64(5, rr, !0), this.length = br
      }
      timeUnits(rr) {
        return Math.max(0, Math.round((rr - this.baseEpochMs) * gr))
      }
      reserve(rr) {
        if (this.length + rr <= this.buffer.byteLength) return;
        const Lr = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(Lr).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = Lr, this.view = new DataView(Lr)
      }
    }

    function Hr(rr) {
      const Lr = new DataView(rr),
        tr = rr.byteLength < br ? 0 : Lr.getUint8(4);
      if (tr < Cr || tr > Kr || Lr.getUint32(0, !0) !== sr) throw new Error(`Not a version ${Cr}-${Kr} replay telemetry chunk`);
      const fr = Lr.getFloat64(5, !0),
        ur = {
          baseEpochMs: fr,
          inputRecorded: tr >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        Hr = rr => fr + Lr.getUint32(rr, !0) / gr;
      let Er = br;
      for (; Er < rr.byteLength;) {
        const rr = Lr.getUint8(Er);
        if (rr === kr) ur.frames.push({
          atMs: Hr(Er + 1),
          cpuFrameMs: Lr.getUint16(Er + 5, !0) / 100
        }), Er += qr;
        else if (rr === Sr) {
          var Yr;
          const rr = Lr.getUint16(Er + 16, !0),
            tr = Lr.getUint8(Er + 18);
          ur.states.push({
            atMs: Hr(Er + 1),
            backingWidth: Lr.getUint16(Er + 5, !0),
            backingHeight: Lr.getUint16(Er + 7, !0),
            cssWidth: Lr.getUint16(Er + 9, !0),
            cssHeight: Lr.getUint16(Er + 11, !0),
            devicePixelRatio: Lr.getUint16(Er + 13, !0) / 100,
            renderer: null !== (Yr = cr[Lr.getUint8(Er + 15)]) && void 0 !== Yr ? Yr : "unknown",
            pingMs: rr === jr ? null : rr,
            hidden: 1 === (1 & tr),
            qualityLevel: tr >> 1 & 7
          }), Er += Br
        } else if (rr === Rr) {
          var Fr;
          ur.events.push({
            atMs: Hr(Er + 1),
            event: null !== (Fr = lr[Lr.getUint8(Er + 5)]) && void 0 !== Fr ? Fr : "none"
          }), Er += ar
        } else if (rr === Nr && ur.inputRecorded) ur.actions.push({
          atMs: Hr(Er + 1),
          bits: Lr.getUint16(Er + 5, !0)
        }), Er += er;
        else {
          if (rr !== yr || !ur.inputRecorded) throw new Error(`Unknown replay telemetry record type ${rr} at byte ${Er}`);
          {
            var ir;
            const rr = Lr.getUint8(Er + 6);
            ur.keys.push({
              atMs: Hr(Er + 1),
              code: null !== (ir = pr.d[Lr.getUint8(Er + 5)]) && void 0 !== ir ? ir : pr.d[0],
              down: 0 !== (rr & vr),
              bound: 0 !== (rr & wr),
              inPlay: 0 !== (rr & xr)
            }), Er += Zr
          }
        }
      }
      return ur
    }
  },
  38044: rr => {
    rr.exports = function(rr, Lr, tr, pr) {
      var sr = self || window;
      try {
        try {
          var Kr;
          try {
            Kr = new sr.Blob([rr])
          } catch (Sr) {
            (Kr = new(sr.BlobBuilder || sr.WebKitBlobBuilder || sr.MozBlobBuilder || sr.MSBlobBuilder)).append(rr), Kr = Kr.getBlob()
          }
          var Cr = sr.URL || sr.webkitURL,
            br = Cr.createObjectURL(Kr),
            kr = new sr[Lr](br, tr);
          return Cr.revokeObjectURL(br), kr
        } catch (Sr) {
          return new sr[Lr]("data:application/javascript,".concat(encodeURIComponent(rr)), tr)
        }
      } catch (Sr) {
        if (!pr) throw Error("Inline worker is not supported");
        return new sr[Lr](pr, tr)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);