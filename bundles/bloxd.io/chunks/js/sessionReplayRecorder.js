export const id = 71;
export const ids = [71];
export const modules = {
  40825: (ff, tf, If) => {
    function bf() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function ef(ff) {
      return ff instanceof Uint8Array && (!bf() || !Buffer.isBuffer(ff))
    }

    function Lf(ff) {
      return ff instanceof ArrayBuffer
    }

    function nf(ff) {
      return !!bf() && Buffer.isBuffer(ff)
    }
    var Ef = If(40831).e,
      af = If(40837).d,
      df = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    tf.b = function(ff) {
      if (!ef(ff) && !Lf(ff) && !nf(ff)) throw new TypeError(df);
      var tf = !1,
        If = !1;
      ef(ff) ? tf = !0 : Lf(ff) && (If = !0, ff = new Uint8Array(ff));
      var bf, Ef, sf, Df = new af(ff),
        zf = Df.maxCompressedLength();
      if (tf ? (bf = new Uint8Array(zf), sf = Df.compressToBuffer(bf)) : If ? (bf = new ArrayBuffer(zf), Ef = new Uint8Array(bf), sf = Df.compressToBuffer(Ef)) : (bf = Buffer.alloc(zf), sf = Df.compressToBuffer(bf)), !bf.slice) {
        var uf = new Uint8Array(Array.prototype.slice.call(bf, 0, sf));
        if (tf) return uf;
        if (If) return uf.buffer;
        throw new Error("Not implemented")
      }
      return bf.slice(0, sf)
    }
  },
  40837: (ff, tf) => {
    var If = new Array(15);

    function bf(ff, tf) {
      return 506832829 * ff >>> tf
    }

    function ef(ff, tf) {
      return ff[tf] + (ff[tf + 1] << 8) + (ff[tf + 2] << 16) + (ff[tf + 3] << 24)
    }

    function Lf(ff, tf, If) {
      return ff[tf] === ff[If] && ff[tf + 1] === ff[If + 1] && ff[tf + 2] === ff[If + 2] && ff[tf + 3] === ff[If + 3]
    }

    function nf(ff, tf, If, bf, ef) {
      return If <= 60 ? (bf[ef] = If - 1 << 2, ef += 1) : If < 256 ? (bf[ef] = 240, bf[ef + 1] = If - 1, ef += 2) : (bf[ef] = 244, bf[ef + 1] = If - 1 & 255, bf[ef + 2] = If - 1 >>> 8, ef += 3),
        function(ff, tf, If, bf, ef) {
          var Lf;
          for (Lf = 0; Lf < ef; Lf++) If[bf + Lf] = ff[tf + Lf]
        }(ff, tf, bf, ef, If), ef + If
    }

    function Ef(ff, tf, If, bf) {
      return bf < 12 && If < 2048 ? (ff[tf] = 1 + (bf - 4 << 2) + (If >>> 8 << 5), ff[tf + 1] = 255 & If, tf + 2) : (ff[tf] = 2 + (bf - 1 << 2), ff[tf + 1] = 255 & If, ff[tf + 2] = If >>> 8, tf + 3)
    }

    function af(ff, tf, If, bf) {
      for (; bf >= 68;) tf = Ef(ff, tf, If, 64), bf -= 64;
      return bf > 64 && (tf = Ef(ff, tf, If, 60), bf -= 60), Ef(ff, tf, If, bf)
    }

    function df(ff, tf, Ef, df, sf) {
      for (var Df = 1; 1 << Df <= Ef && Df <= 14;) Df += 1;
      var zf = 32 - (Df -= 1);
      "undefined" === typeof If[Df] && (If[Df] = new Uint16Array(1 << Df));
      var uf, Xf = If[Df];
      for (uf = 0; uf < Xf.length; uf++) Xf[uf] = 0;
      var of, Cf, wf, Uf, Jf, rf, Tf, Of, kf, Kf, lf = tf + Ef, Bf = tf, Qf = tf, Yf = !0;
      if (Ef >= 15)
        for (of = lf - 15, wf = bf(ef(ff, tf += 1), zf); Yf;) {
          rf = 32, Uf = tf;
          do {
            if (Cf = wf, Tf = rf >>> 5, rf += 1, Uf = (tf = Uf) + Tf, tf > of) {
              Yf = !1;
              break
            }
            wf = bf(ef(ff, Uf), zf), Jf = Bf + Xf[Cf], Xf[Cf] = tf - Bf
          } while (!Lf(ff, tf, Jf));
          if (!Yf) break;
          sf = nf(ff, Qf, tf - Qf, df, sf);
          do {
            for (Of = tf, kf = 4; tf + kf < lf && ff[tf + kf] === ff[Jf + kf];) kf += 1;
            if (tf += kf, sf = af(df, sf, Of - Jf, kf), Qf = tf, tf >= of) {
              Yf = !1;
              break
            }
            Xf[bf(ef(ff, tf - 1), zf)] = tf - 1 - Bf, Jf = Bf + Xf[Kf = bf(ef(ff, tf), zf)], Xf[Kf] = tf - Bf
          } while (Lf(ff, tf, Jf));
          if (!Yf) break;
          wf = bf(ef(ff, tf += 1), zf)
        }
      return Qf < lf && (sf = nf(ff, Qf, lf - Qf, df, sf)), sf
    }

    function sf(ff) {
      this.array = ff
    }
    sf.prototype.maxCompressedLength = function() {
      var ff = this.array.length;
      return 32 + ff + Math.floor(ff / 6)
    }, sf.prototype.compressToBuffer = function(ff) {
      var tf, If = this.array,
        bf = If.length,
        ef = 0,
        Lf = 0;
      for (Lf = function(ff, tf, If) {
          do {
            tf[If] = 127 & ff, (ff >>>= 7) > 0 && (tf[If] += 128), If += 1
          } while (ff > 0);
          return If
        }(bf, ff, Lf); ef < bf;) Lf = df(If, ef, tf = Math.min(bf - ef, 65536), ff, Lf), ef += tf;
      return Lf
    }, tf.d = sf
  },
  40831: (ff, tf) => {
    var If = [0, 255, 65535, 16777215, 4294967295];

    function bf(ff, tf, If, bf, ef) {
      var Lf;
      for (Lf = 0; Lf < ef; Lf++) If[bf + Lf] = ff[tf + Lf]
    }

    function ef(ff, tf, If, bf) {
      var ef;
      for (ef = 0; ef < bf; ef++) ff[tf + ef] = ff[tf - If + ef]
    }

    function Lf(ff) {
      this.array = ff, this.pos = 0
    }
    Lf.prototype.readUncompressedLength = function() {
      for (var ff, tf, If = 0, bf = 0; bf < 32 && this.pos < this.array.length;) {
        if (ff = this.array[this.pos], this.pos += 1, (tf = 127 & ff) << bf >>> bf !== tf) return -1;
        if (If |= tf << bf, ff < 128) return If;
        bf += 7
      }
      return -1
    }, Lf.prototype.uncompressToBuffer = function(ff) {
      for (var tf, Lf, nf, Ef, af = this.array, df = af.length, sf = this.pos, Df = 0; sf < af.length;)
        if (tf = af[sf], sf += 1, 0 === (3 & tf)) {
          if ((Lf = 1 + (tf >>> 2)) > 60) {
            if (sf + 3 >= df) return !1;
            nf = Lf - 60, Lf = 1 + ((Lf = af[sf] + (af[sf + 1] << 8) + (af[sf + 2] << 16) + (af[sf + 3] << 24)) & If[nf]), sf += nf
          }
          if (sf + Lf > df) return !1;
          bf(af, sf, ff, Df, Lf), sf += Lf, Df += Lf
        } else {
          switch (3 & tf) {
            case 1:
              Lf = 4 + (tf >>> 2 & 7), Ef = af[sf] + (tf >>> 5 << 8), sf += 1;
              break;
            case 2:
              if (sf + 1 >= df) return !1;
              Lf = 1 + (tf >>> 2), Ef = af[sf] + (af[sf + 1] << 8), sf += 2;
              break;
            case 3:
              if (sf + 3 >= df) return !1;
              Lf = 1 + (tf >>> 2), Ef = af[sf] + (af[sf + 1] << 8) + (af[sf + 2] << 16) + (af[sf + 3] << 24), sf += 4
          }
          if (0 === Ef || Ef > Df) return !1;
          ef(ff, Df, Ef, Lf), Df += Lf
        } return !0
    }, tf.e = Lf
  },
  40810: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      SessionReplayRecorder: () => DI
    });
    const bf = {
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
      ef = {
        ...bf,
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
      Lf = {
        desktop: bf,
        mobile: {
          ...ef,
          maxFps: 5
        },
        tablet: ef
      };
    var nf = If(5114),
      Ef = If(5143),
      af = If(28),
      df = If(37367);
    const sf = [2, 4, 9, 3],
      Df = nf.f,
      zf = [Df.MouseInteraction, Df.MouseMove, Df.TouchMove],
      uf = [Df.MouseMove, Df.MouseInteraction, Df.Scroll, Df.ViewportResize, Df.Input, Df.TouchMove, Df.MediaInteraction, Df.Drag],
      Xf = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function of(ff) {
      if ("object" !== typeof ff || null === ff || Array.isArray(ff)) return !1;
      const tf = ff.timestamp;
      return "number" === typeof tf && tf > 0 && tf <= 864e13
    }

    function Cf(ff) {
      var tf;
      return ff.type === nf.b.IncrementalSnapshot ? null === (tf = ff.data) || void 0 === tf ? void 0 : tf.source : void 0
    }
    class wf {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(ff) {
        this.eventCount++;
        const tf = Cf(ff);
        this.timestamps.push(ff.timestamp), this.active.push(function(ff) {
          var tf;
          return uf.includes(Cf(ff)) || ff.type === nf.b.Custom && (null === (tf = ff.data) || void 0 === tf ? void 0 : tf.tag) === nf.s.active
        }(ff));
        const If = function(ff) {
          var tf;
          const If = ff.data;
          if (ff.type === nf.b.Custom && "$json_ld" === (null === If || void 0 === If ? void 0 : If.tag)) return;
          const bf = "string" === typeof(null === If || void 0 === If ? void 0 : If.href) ? If.href.trim() : void 0,
            ef = "string" === typeof(null === If || void 0 === If || null === (tf = If.payload) || void 0 === tf ? void 0 : tf.href) ? If.payload.href.trim() : void 0;
          return bf || ef || void 0
        }(ff);
        If && this.addUrl(If), tf === Df.MouseInteraction && sf.includes(ff.data.type) && this.clickCount++, tf === Df.Input && this.keypressCount++, zf.includes(tf) && this.mouseActivityCount++;
        const bf = ff.data;
        if (ff.type === nf.b.Plugin && "rrweb/console@1" === (null === bf || void 0 === bf ? void 0 : bf.plugin)) {
          var ef;
          const ff = Xf.get(null === (ef = bf.payload) || void 0 === ef ? void 0 : ef.level);
          "warn" === ff ? this.consoleWarnCount++ : "error" === ff ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(ff) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: ff,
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
      addUrl(ff) {
        const tf = ff.slice(0, df.l);
        this.firstUrl ??= tf, this.urls.size < df.j && !this.urls.has(tf) && this.urlsLength + tf.length <= df.f && (this.urls.add(tf), this.urlsLength += tf.length)
      }
      activeMs() {
        var ff;
        const tf = this.timestamps.map(((ff, tf) => tf)).sort(((ff, tf) => this.timestamps[ff] - this.timestamps[tf]));
        let If = 0,
          bf = null,
          ef = 0;
        for (const nf of tf) {
          const ff = this.timestamps[nf],
            tf = this.active[nf],
            Ef = !bf || tf && !bf.isActive || bf.isActive && ef + 5e3 < ff;
          var Lf;
          if (ef = tf ? ff : ef, Ef) null !== (Lf = bf) && void 0 !== Lf && Lf.isActive && (If += Math.max(1, bf.end - bf.start)), bf = {
            start: ff,
            end: ff,
            isActive: tf
          };
          else bf.end = ff
        }
        return null !== (ff = bf) && void 0 !== ff && ff.isActive && (If += Math.max(1, bf.end - bf.start)), Math.floor(If)
      }
    }
    const Uf = df.d / 3;
    class Jf {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = ff, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new wf, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get Ms() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(ff) {
        const tf = ff.events.filter(of),
          If = tf.map((tf => JSON.stringify([ff.windowId, tf]) + "\n"));
        if (0 === If.length) return [];
        const bf = [],
          ef = If.reduce(((ff, tf) => ff + tf.length), 0);
        !this.Ms && this.chars + ef > this.chunkChars && bf.push(this.finish());
        let Lf = !1;
        return tf.forEach(((ff, tf) => {
          const ef = If[tf];
          !this.Ms && this.chars + ef.length > this.chunkChars && (bf.push(this.finish()), Lf = !1), Lf || (this.counter.addMessage(), Lf = !0), this.counter.addEvent(ff), this.lines.push(ef), this.chars += ef.length, this.startMs = Math.min(this.startMs, ff.timestamp), this.endMs = Math.max(this.endMs, ff.timestamp), this.holdsSnapshot ||= ff.type === nf.b.FullSnapshot || ff.type === nf.b.Meta
        })), bf.filter((ff => null !== ff))
      }
      finish() {
        if (this.Ms) return null;
        const {
          startMs: ff,
          endMs: tf,
          counter: If,
          holdsSnapshot: bf,
          chunkIndex: ef,
          tailedChars: Lf
        } = this, nf = {
          text: this.lines.join(""),
          startMs: ff,
          endMs: tf,
          counter: If,
          holdsSnapshot: bf,
          chunkIndex: ef,
          tailedChars: Lf
        };
        return this.reset(), nf
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > Uf) return null;
        const ff = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, ff
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new wf, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function rf(ff) {
      let {
        text: tf
      } = ff;
      return tf.length <= Uf
    }

    function Tf(ff) {
      const {
        text: tf,
        startMs: If,
        endMs: bf,
        counter: ef,
        chunkIndex: Lf,
        tailedChars: nf
      } = ff;
      return nf !== tf.length && rf(ff) ? {
        chunkIndex: Lf,
        fromChar: nf,
        text: tf.slice(nf),
        startMs: If,
        endMs: bf,
        summary: ef.finish(0)
      } : null
    }

    function Of(ff, tf) {
      let {
        startMs: If,
        endMs: bf,
        counter: ef,
        holdsSnapshot: Lf
      } = ff, {
        bytes: nf,
        inflatedBytes: Ef
      } = tf;
      return nf.byteLength > df.c || Ef > df.d ? (console.warn(`Session replay: dropped a ${Ef}-byte page recording chunk, over the size limits`), null) : {
        bytes: nf,
        startMs: If,
        endMs: bf,
        summary: ef.finish(Ef),
        holdsSnapshot: Lf
      }
    }
    var kf = If(40818);
    class Kf {
      constructor(ff, tf, If, bf, ef) {
        this.uploader = ff, this.timing = tf, this.journal = If, this.packer = bf, this.exit = ef, this.writer = new Jf, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(ff) {
        this.pack(this.writer.add(ff)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const tf = this.journal;
        null === tf || null !== this.tailTimer || this.writer.Ms || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const ff = this.writer.takeTail();
          null !== ff && tf.domTail(ff)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const ff = this.writer.finish();
        this.pack(null === ff ? [] : [ff])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.Ms) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const ff = this.packing[this.packing.length - 1];
        return void 0 !== ff ? new Promise((tf => {
          const If = ff.onQueued;
          ff.onQueued = () => {
            null === If || void 0 === If || If(), tf()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(ff) {
        const tf = ff.filter((ff => {
            const tf = function(ff) {
              let {
                text: tf
              } = ff;
              return tf.length <= df.d || (console.warn(`Session replay: dropped a page recording chunk of ${tf.length} characters, over the size limits`), !1)
            }(ff);
            var If;
            tf || (null === (If = this.journal) || void 0 === If || If.domTailDropped(ff.chunkIndex));
            return tf
          })),
          If = this.journalWorks() && tf.every((ff => rf(ff))) && this.packing.every((ff => ff.journalled));
        if (this.timing.packsNow(If)) {
          for (const ff of tf) this.packing.push({
            text: ff,
            packed: null,
            journalled: this.tailHolds(ff)
          });
          for (const ff of [...this.packing]) this.packHere(ff);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const bf of tf) {
          const ff = null === this.journal ? null : Tf(bf);
          null !== ff && this.journal.domTail(ff);
          const tf = {
            text: bf,
            packed: null,
            journalled: this.tailHolds(bf)
          };
          this.packing.push(tf), this.packer.pack(bf.text).then((ff => {
            tf.packed = ff, this.queuePacked()
          }), (() => {
            this.packHere(tf), this.queuePacked()
          }))
        }
      }
      packHere(ff) {
        const tf = this.packing.indexOf(ff);
        if (!(tf < 0)) try {
          ff.packed ??= (0, kf.b)(ff.text.text)
        } catch (ef) {
          var If, bf;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", ef), this.packing.splice(tf, 1), null === (If = this.journal) || void 0 === If || If.domTailDropped(ff.text.chunkIndex), null === (bf = ff.onQueued) || void 0 === bf || bf.call(ff)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(ff) {
        return this.journalWorks() && rf(ff)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: ff,
            packed: tf,
            onQueued: If
          } = this.packing.shift();
          this.enqueue(ff.chunkIndex, Of(ff, tf)), null === If || void 0 === If || If()
        }
      }
      enqueue(ff, tf) {
        var If, bf;
        if (null === tf) return void(null === (bf = this.journal) || void 0 === bf || bf.domTailDropped(ff));
        const {
          startMs: ef,
          endMs: Lf,
          summary: nf,
          holdsSnapshot: Ef
        } = tf, af = tf.bytes.buffer, df = {
          startMs: ef,
          endMs: Lf,
          byteLength: af.byteLength,
          summary: nf
        }, sf = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: af,
          meta: {
            type: "dom",
            chunk: df
          },
          dropLast: Ef
        };
        if (null !== (If = this.exit) && void 0 !== If && If.takes(af.byteLength)) return void this.exit.send(sf, ff);
        const Df = this.uploader.enqueue(sf);
        var zf, uf;
        null === Df ? null === (zf = this.journal) || void 0 === zf || zf.domTailDropped(ff) : null === (uf = this.journal) || void 0 === uf || uf.domQueued(Df, af, df, ff)
      }
    }
    var lf = If(40844),
      Bf = If(40855),
      Qf = If(5509),
      Yf = If(40850),
      Af = If(8626),
      Sf = If(40852),
      Vf = If(40868),
      jf = If(40877),
      Rf = If(40886);

    function Pf() {
      return (0, Sf.d)().manifestUrl
    }
    const yf = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class mf {
      constructor(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = tf, this.sendEnabled = If, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...yf,
          ...bf
        };
        const ef = Math.round((0, Yf.d)());
        this.manifest = {
          recordingId: ff,
          startedAtMs: ef,
          endedAtMs: ef,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(ff, tf, If) {
        const bf = {
            sequence: ff,
            ...tf,
            startMs: Math.round(tf.startMs),
            endMs: Math.round(tf.endMs),
            ...null === If ? {} : {
              parts: If
            }
          },
          ef = this.manifest.videoSegments.findIndex((tf => tf.sequence === ff)); - 1 === ef ? this.manifest.videoSegments.push(bf) : this.manifest.videoSegments[ef] = bf, this.sendSoon()
      }
      setStill(ff, tf) {
        var If, bf;
        ff > (null !== (If = null === (bf = this.manifest.still) || void 0 === bf ? void 0 : bf.atMs) && void 0 !== If ? If : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(ff),
          sequence: tf
        }, this.sendSoon())
      }
      addTelemetrySegment(ff, tf, If) {
        this.manifest.telemetrySegments.push({
          sequence: ff,
          startMs: Math.round(tf),
          endMs: Math.round(If)
        }), this.sendSoon()
      }
      addDomSegment(ff) {
        this.pendingDom.add(ff), this.sendSoon(2e3)
      }
      addCreatorGrant(ff, tf) {
        this.creatorGrants.set(ff, tf)
      }
      gameJoined(ff) {
        this.gameLeft(), this.manifest.games.push({
          ...ff,
          joinedAtMs: Math.round((0, Yf.d)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(ff) {
        const tf = this.manifest.games.at(-1);
        return !(!tf || (null === ff ? null !== tf.leftAtMs : tf.gameNameWithVariation !== ff)) && (tf.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(ff) {
        const tf = this.manifest.games.at(-1);
        tf && null === tf.leftAtMs && (tf[ff] = !0)
      }
      updateCurrentStay(ff) {
        var tf, If, bf;
        const ef = this.manifest.games.at(-1);
        if (!ef || null !== ef.leftAtMs) return !1;
        const Lf = (0, Af.o)(ef.furthestStep, ff.furthestStep),
          nf = Math.max(null !== (tf = ef.unboundKeyPresses) && void 0 !== tf ? tf : 0, null !== (If = ff.unboundKeyPresses) && void 0 !== If ? If : 0);
        return (Lf !== ef.furthestStep || nf !== (null !== (bf = ef.unboundKeyPresses) && void 0 !== bf ? bf : 0)) && (void 0 !== Lf && (ef.furthestStep = Lf), nf > 0 && (ef.unboundKeyPresses = nf), !0)
      }
      gameLeft() {
        const ff = this.manifest.games.at(-1);
        ff && null === ff.leftAtMs && (ff.leftAtMs = Math.round((0, Yf.d)()))
      }
      sendSoon() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(ff, (() => []))
      }
      sendShortly(ff) {
        this.schedule(1e3, ff)
      }
      send() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var tf;
        if (this.sending) return void(this.queuedSend = hf(null !== (tf = this.queuedSend) && void 0 !== tf ? tf : [], ff));
        const If = this.prepareSend(ff);
        null !== If && (this.sending = !0, this.postInTurn(If).then((ff => {
          this.sending = !1, this.retries = "retryLater" === ff ? this.retries + 1 : 0;
          const tf = this.queuedSend;
          null !== tf ? (this.queuedSend = null, this.send(tf)) : "retryLater" === ff && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: If
          }
          of null !== (tf = this.prepareSend(ff)) && void 0 !== tf ? tf : []) {
          var tf;
          Vf.i.sendBeacon(Pf(), JSON.stringify(If)) || (0, jf.d)(Pf(), If)
        }
      }
      async postInTurn(ff) {
        for (const {
            request: tf,
            items: If
          }
          of ff) {
          const ff = await (0, jf.d)(Pf(), tf);
          if ("retryLater" === ff) return ff;
          for (const tf of If) tf.ack("uploaded" === ff);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(ff, tf) {
        const If = Date.now() + ff;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= If) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const bf = setTimeout((() => {
          this.send(tf())
        }), ff);
        this.sendTimer = {
          timer: bf,
          dueMs: If
        }
      }
      prepareSend(ff) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, Yf.d)());
        const tf = this.pendingItems(ff);
        return this.options.onSend({
          ...this.manifest,
          games: tf.flatMap((ff => "games" === ff.list ? [ff.value] : []))
        }), (0, Rf.d)(this.requestBase(this.manifest.endedAtMs), tf)
      }
      requestBase(ff) {
        const {
          recordingId: tf,
          startedAtMs: If,
          still: bf
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: tf,
            startedAtMs: If,
            endedAtMs: ff,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === bf ? {} : {
              still: bf
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(ff) {
        const tf = [];
        for (const bf of this.creatorGrants.values()) this.ackedGrants.has(bf) || tf.push({
          list: "creatorGrants",
          value: bf,
          ack: () => {
            this.ackedGrants.add(bf)
          }
        });
        for (const bf of this.manifest.games) {
          const ff = JSON.stringify(bf);
          this.ackedGames.get(bf) !== ff && tf.push({
            list: "games",
            value: {
              ...bf
            },
            ack: () => {
              this.ackedGames.set(bf, ff)
            }
          })
        }
        for (const bf of this.manifest.videoSegments) this.ackedVideo.get(bf.sequence) !== bf && tf.push({
          list: "videoSegments",
          value: bf,
          ack: ff => {
            this.ackedVideo.set(bf.sequence, bf), ff && this.options.onListed({
              list: "videoSegments",
              value: bf
            })
          }
        });
        const If = new Set;
        for (const bf of this.manifest.telemetrySegments) If.add(bf.sequence), this.ackedTelemetry.has(bf) || tf.push({
          list: "telemetrySegments",
          value: bf,
          ack: ff => {
            this.ackedTelemetry.add(bf), ff && this.options.onListed({
              list: "telemetrySegments",
              value: bf
            })
          }
        });
        for (const bf of this.pendingDom) tf.push({
          list: "domSegments",
          value: bf,
          ack: ff => {
            this.pendingDom.delete(bf), ff && this.options.onListed({
              list: "domSegments",
              value: bf
            })
          }
        });
        for (const bf of hf([], ff)) If.has(bf.sequence) || tf.push({
          list: "telemetrySegments",
          value: bf,
          ack: () => {}
        });
        return tf
      }
    }

    function hf(ff, tf) {
      const If = [...ff];
      for (const bf of tf) If.some((ff => ff.sequence === bf.sequence)) || If.push({
        sequence: bf.sequence,
        startMs: Math.round(bf.startMs),
        endMs: Math.round(bf.endMs)
      });
      return If
    }
    class vf {
      constructor(ff, tf, If, bf) {
        this.manifest = ff, this.uploader = tf, this.journal = If, this.leaving = bf
      }
      takes(ff) {
        return this.leaving() && ff <= Bf.d
      }
      send(ff, tf) {
        var If;
        const bf = this.uploader.takeSequence("dom"),
          {
            chunk: ef
          } = ff.meta;
        null === (If = this.journal) || void 0 === If || If.domQueued(bf, ff.bytes, ef, tf);
        const Lf = this.manifest.requestBase(Math.max(Math.round((0, Yf.d)()), ef.endMs)),
          nf = {
            ...Lf,
            manifest: {
              ...Lf.manifest,
              domSegments: [{
                sequence: bf,
                ...ef
              }]
            },
            domChunks: [(0, Qf.j)(new Uint8Array(ff.bytes))]
          };
        (0, jf.d)(Pf(), nf).then((tf => {
          var If;
          "uploaded" === tf ? null === (If = this.journal) || void 0 === If || If.domSettled(bf) : this.uploader.enqueue({
            ...ff,
            sequence: bf
          })
        }))
      }
    }
    var Nf = If(5380),
      Gf = If(99),
      Zf = If(109),
      xf = If(36),
      Mf = If(6513);
    const Wf = {
      logStats: !1
    };

    function qf(ff) {
      const tf = xf.l.getItem(ff);
      return "number" === typeof tf && Number.isFinite(tf) ? tf : null
    }

    function gf(ff, tf, If, bf) {
      const ef = xf.l.getItem(ff);
      return ef === tf ? [(0, Gf.getOperatingSystem)()] : ef === If ? [] : bf
    }

    function pf(ff) {
      const tf = xf.l.getItem("replayGrab");
      return "stream" === tf ? [(0, Nf.d)()] : "videoFrame" === tf || "bitmap" === tf ? [] : ff
    }
    var Ff = If(37358),
      Hf = If(1404),
      ft = If(40892),
      tt = If(40894);

    function It(ff) {
      return `replayJoiner/${ff}`
    }
    class bt {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vf.i;
        this.baseUrl = ff, this.keepalive = tf
      }
      postPart(ff, tf) {
        const If = (0, ft.f)(ff, tf),
          bf = Ff.q + (0, Ff.t)(If.size);
        return this.post(Ff.h, If, If.size, bf, ff.sequence)
      }
      finish(ff) {
        const tf = JSON.stringify(ff);
        return this.post(Ff.c, tf, (0, Vf.m)(tf), 2 * Ff.q, ff.sequence)
      }
      release(ff) {
        return !this.keepalive.isInFlight(It(ff.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Ff.n}`, JSON.stringify(ff))
      }
      async post(ff, tf, If, bf, ef) {
        const Lf = `${this.baseUrl}${ff}`,
          nf = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: tf,
            signal: (0, Hf.t)(bf)
          },
          Ef = If <= Vf.e ? await this.keepalive.fetch(Lf, nf, If, It(ef)) : await fetch(Lf, nf);
        if (!Ef.ok) throw new tt.e(`Part joiner ${ff} failed with ${Ef.status}`, Ef.status);
        return await Ef.json()
      }
    }

    function et(ff) {
      return {
        releaseUrl: `${ff.url}${Ff.n}`,
        token: ff.token,
        relay: {
          url: `${ff.url}${Ff.j}`,
          maxBytes: Ff.f
        }
      }
    }
    var Lt = If(6526);

    function nt(ff) {
      return {
        ...ff,
        videoSegments: [],
        telemetrySegments: [],
        games: ff.games.map((ff => ({
          ...ff
        })))
      }
    }
    class Et {
      constructor(ff, tf, If, bf) {
        var ef;
        this.journal = ff, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: tf.recordingId,
          uploadToken: tf.uploadToken,
          expiresAtMs: tf.expiresAtMs,
          nextVideoSequence: 0,
          manifest: nt(If),
          endpoints: bf,
          lateUploadUntilMs: tf.expiresAtMs + Bf.h,
          ...void 0 === tf.partJoiner ? {} : {
            partJoiner: et(tf.partJoiner)
          }
        }, null === (ef = navigator.locks) || void 0 === ef || ef.request((0, Lt.z)(tf.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(ff) {
        this.record.manifest = nt(ff), this.putRecording()
      }
      videoQueued(ff, tf) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, tf + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), ff, tf)
      }
      videoPartLanded(ff, tf, If) {
        this.landedVideo.set(ff, {
          segmentId: ff,
          ...tf
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: ff,
          ...tf
        }, If)
      }
      telemetryQueued(ff, tf, If, bf) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ff,
          startMs: If,
          endMs: bf,
          bytes: tf
        })
      }
      videoUploaded(ff) {
        this.journal.removeVideoChunks(this.record.recordingId, ff)
      }
      videoSettled(ff) {
        this.landedVideo.delete(ff), this.journal.removeVideo(this.record.recordingId, ff)
      }
      telemetryLanded(ff, tf, If, bf) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ff,
          startMs: If,
          endMs: bf,
          bytes: tf,
          landed: !0
        })
      }
      telemetrySettled(ff) {
        this.journal.removeTelemetry(this.record.recordingId, ff)
      }
      domQueued(ff, tf, If, bf) {
        var ef;
        this.record.nextDomSequence = Math.max(null !== (ef = this.record.nextDomSequence) && void 0 !== ef ? ef : 0, ff + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: ff,
          chunk: If,
          bytes: tf
        }, bf)
      }
      domTail(ff) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...ff
        })
      }
      domTailDropped(ff) {
        this.journal.removeDomTail(this.record.recordingId, ff)
      }
      domLanded(ff, tf) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: ff,
          chunk: tf,
          bytes: null
        })
      }
      domSettled(ff) {
        this.journal.removeDom(this.record.recordingId, ff)
      }
      timelineQueued(ff) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: ff.uuid,
          event: ff
        })
      }
      timelineSettled(ff) {
        this.journal.removeTimeline(this.record.recordingId, ff)
      }
      setMarker() {
        xf.l.setItem(Lt.q, !0)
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
    class dt {
      constructor(ff) {
        this.deps = ff, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(ff) {
        document.addEventListener("visibilitychange", (() => {
          const ff = document.hidden;
          this.deps.writeEvent(ff ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: ff
          }), ff ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: ff
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: ff
        }), window.addEventListener("pagehide", (ff => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), ff.persisted || this.deps.releaseJoined()
        }), {
          signal: ff
        })
      }
      flushTelemetryOnExit() {
        const ff = performance.now();
        ff - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = ff)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((ff => {
          let {
            sequence: tf,
            meta: If
          } = ff;
          return "telemetry" === If.type ? [{
            sequence: tf,
            startMs: If.startMs,
            endMs: If.endMs
          }] : []
        }))
      }
    }
    var ct = If(39537),
      st = If.n(ct);

    function Dt() {
      return st()('/*! For license information please see sessionReplayVideo.worker.a3293319.worker.js.LICENSE.txt */\n(()=>{var ff={8:()=>{}},tf={};function If(bf){var ef=tf[bf];if(void 0!==ef)return ef.exports;var Lf=tf[bf]={exports:{}};return ff[bf](Lf,Lf.exports,If),Lf.exports}(()=>{var ff,tf=Object.getPrototypeOf?ff=>Object.getPrototypeOf(ff):ff=>ff.__proto__;If.t=function(bf,ef){if(1&ef&&(bf=this(bf)),8&ef)return bf;if("object"===typeof bf&&bf){if(4&ef&&bf.__esModule)return bf;if(16&ef&&"function"===typeof bf.then)return bf}var Lf=Object.create(null);If.r(Lf);var nf={};ff=ff||[null,tf({}),tf([]),tf(tf)];for(var Ef=2&ef&&bf;"object"==typeof Ef&&!~ff.indexOf(Ef);Ef=tf(Ef))Object.getOwnPropertyNames(Ef).forEach((ff=>nf[ff]=()=>bf[ff]));return nf.default=()=>bf,If.d(Lf,nf),Lf}})(),If.d=(ff,tf)=>{for(var bf in tf)If.o(tf,bf)&&!If.o(ff,bf)&&Object.defineProperty(ff,bf,{enumerable:!0,get:tf[bf]})},If.o=(ff,tf)=>Object.prototype.hasOwnProperty.call(ff,tf),If.r=ff=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ff,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ff,"__esModule",{value:!0})};let bf=Date.now()-performance.now();function ef(){const ff=performance.now(),tf=Date.now();return Math.abs(tf-(ff+bf))>20&&(bf=tf-ff),ff+bf}class Lf{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(ff){const tf=ef()-ff;(tf<this.offsetMs||tf-this.offsetMs>1e3)&&(this.offsetMs=tf)}recordingMs(ff){return ff/1e3+this.offsetMs}}const nf=[66,88,70,80];function Ef(ff){return 8+ff}function af(ff){const tf=new Uint8Array(function(ff){return ff.reduce(((ff,tf)=>ff+Ef(tf.bytes.byteLength)),9)}(ff)),If=new DataView(tf.buffer);tf.set(nf,0),If.setUint8(4,1),If.setUint32(5,ff.length,!0);let bf=9,ef=9+8*ff.length;for(const Lf of ff)If.setUint32(bf,Math.max(0,Math.round(Lf.offsetMs)),!0),If.setUint32(bf+4,Lf.bytes.byteLength,!0),tf.set(new Uint8Array(Lf.bytes),ef),bf+=8,ef+=Lf.bytes.byteLength;return tf.buffer}const df=[...[.7,.6,.5,.42,.35].map((ff=>({width:640,quality:ff}))),{width:480,quality:.35},{width:360,quality:.35}],sf=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function Df(){return new zf(df,28e3)}class zf{constructor(ff,tf){this.steps=ff,this.targetBytes=tf,this.index=0}get step(){return this.steps[this.index]}record(ff){ff>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):ff<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class uf{constructor(ff){this.post=ff,this.full=Df(),this.small=new zf(sf,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(ff,tf){if(this.due(ff.timestamp))try{this.start(Xf(ff,ff.displayWidth,ff.displayHeight,this.full.step.width),null,tf)}catch(If){this.fail(If)}}offerEncoded(ff,tf,If,bf){if(this.due(If))try{this.start(ff,tf.slice(0),bf)}catch(ef){this.fail(ef)}}due(ff){return!(this.failed||this.encoding||ff-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=ff,!0)}start(ff,tf,If){const bf=Xf(ff,ff.width,ff.height,this.small.step.width);this.encoding=!0,this.encode(ff,tf,bf,If).finally((()=>{this.encoding=!1}))}async encode(ff,tf,If,bf){try{const[ef,Lf]=await Promise.all([null!==tf&&void 0!==tf?tf:this.encodeFull(ff),If.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(Lf.size);const nf=Lf.size<=8192?await Lf.arrayBuffer():null;this.post({type:"still",bytes:ef,small:nf,atMs:bf},null===nf?[ef]:[ef,nf])}catch(ef){this.fail(ef)}}async encodeFull(ff){const tf=await ff.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(tf.size),tf.arrayBuffer()}fail(ff){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",ff)}}function Xf(ff,tf,If,bf){const ef=Math.min(bf,tf),Lf=Math.max(1,Math.round(If*ef/tf)),nf=new OffscreenCanvas(ef,Lf),Ef=nf.getContext("2d");if(null===Ef)throw new Error("no 2D context");return Ef.drawImage(ff,0,0,ef,Lf),nf}class of{constructor(ff,tf){this.plan=ff,this.post=tf,this.ladder=Df(),this.clock=new Lf,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new uf(tf)}handleFrame(ff,tf,If){if(this.clock.noteArrival(tf/1e3),this.stopped||this.encoding||this.hidden)return void ff.close();const bf=this.clock.recordingMs(tf),ef=this.pack,Lf=null===ef||this.endsPack(ef,bf)?this.ladder.step.width:ef.maxWidth;let nf;try{if(nf=Xf(ff,ff.width,ff.height,Lf),function(ff){const tf=Xf(ff,ff.width,ff.height,16),If=tf.getContext("2d");if(null===If)return!1;const{data:bf}=If.getImageData(0,0,tf.width,tf.height);for(let ef=0;ef<bf.length;ef+=4)if(0!==bf[ef]||0!==bf[ef+1]||0!==bf[ef+2])return!1;return!0}(nf))return void(null!==ef&&this.endsPack(ef,bf)&&this.flush())}catch(Ef){return void this.fail(Ef)}finally{ff.close()}this.encoding=!0,this.encode(nf,{atMs:bf,timestampUs:tf,maxWidth:Lf,generation:this.generation},If).finally((()=>{this.encoding=!1}))}setHidden(ff){this.hidden=ff,ff&&this.flush()}flush(){this.generation++;const ff=this.pack;if(this.pack=null,null===ff||0===ff.frames.length)return;const tf=this.nextJournalId++,If=af(ff.frames);this.post({type:"videoSegmentOpened",journalId:tf}),this.post({type:"videoPart",journalId:tf,index:0,bytes:If,meta:{startMs:ff.startMs,endMs:ff.lastMs+ff.frameMs,width:ff.width,height:ff.height,codec:"jpeg"},completeUntilUs:ff.lastUs,completeUntilIndex:null},[If]),this.post({type:"videoSegmentClosed",journalId:tf,parts:1})}endsPack(ff,tf){return tf-ff.startMs>=this.plan.segmentDurationMs||ff.frames.length>=this.plan.maxFrames}async encode(ff,tf,If){try{const bf=await ff.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});tf.maxWidth===this.ladder.step.width&&this.ladder.record(bf.size);const ef=await bf.arrayBuffer();if(this.stopped)return;null===If||this.hidden||tf.generation!==this.generation?null===If&&null!==this.pack&&this.endsPack(this.pack,tf.atMs)&&this.flush():this.add(ef,tf,If,ff),this.still.offerEncoded(ff,ef,tf.timestampUs,tf.atMs)}catch(bf){this.fail(bf)}}add(ff,tf,If,bf){var ef;let{atMs:Lf,timestampUs:nf,maxWidth:af}=tf;const df=Ef(ff.byteLength),sf=this.pack;if(null!==sf&&(sf.width!==bf.width||sf.height!==bf.height||this.endsPack(sf,Lf)||sf.bytes+df>this.plan.maxBytes)&&this.flush(),9+df>this.plan.maxBytes)return;const Df=null!==(ef=this.pack)&&void 0!==ef?ef:{startMs:Lf,lastMs:Lf,lastUs:nf,frameMs:0,maxWidth:af,width:bf.width,height:bf.height,bytes:9,frames:[]};Df.frames.push({offsetMs:Lf-Df.startMs,bytes:ff}),Df.bytes+=df,Df.lastMs=Lf,Df.lastUs=nf,Df.frameMs=1e3/If,this.pack=Df}fail(ff){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${ff instanceof Error?ff.message:String(ff)}`}))}}const Cf="bloxdSessionReplayTails";const wf=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function Uf(ff){return new Promise(((tf,If)=>{ff.onsuccess=()=>{tf(ff.result)},ff.onerror=()=>{If(ff.error)}}))}function Jf(ff){return new Promise(((tf,If)=>{ff.oncomplete=()=>{tf()},ff.onerror=()=>{If(ff.error)},ff.onabort=()=>{var tf;If(null!==(tf=ff.error)&&void 0!==tf?tf:new Error("IndexedDB transaction aborted"))}}))}function rf(ff){return IDBKeyRange.bound([ff],[ff,[]])}function Tf(ff,tf){return IDBKeyRange.bound([ff,tf],[ff,tf,[]])}class Of{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(ff){this.write(["recordings"],(tf=>{tf.objectStore("recordings").put(ff)}))}putVideoSequence(ff,tf,If){this.write(["recordings","videoSequences"],(bf=>{bf.objectStore("recordings").put(ff),bf.objectStore("videoSequences").put({recordingId:ff.recordingId,segmentId:tf,sequence:If})}))}appendVideo(ff,tf){this.write(["videoHeaders","videoChunks"],(If=>{If.objectStore("videoHeaders").put(ff);const bf=If.objectStore("videoChunks");for(const ff of tf)bf.put(ff)}))}putVideoProgress(ff,tf){this.write(["videoProgress","videoChunks"],(If=>{if(If.objectStore("videoProgress").put(ff),tf>0){const{recordingId:bf,segmentId:ef}=ff;If.objectStore("videoChunks").delete(IDBKeyRange.bound([bf,ef,0],[bf,ef,tf],!1,!0))}}))}removeVideoChunks(ff,tf){this.write(["videoChunks"],(If=>{If.objectStore("videoChunks").delete(Tf(ff,tf))}))}removeVideo(ff,tf){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(If=>{If.objectStore("videoHeaders").delete([ff,tf]),If.objectStore("videoChunks").delete(Tf(ff,tf)),If.objectStore("videoSequences").delete([ff,tf]),If.objectStore("videoProgress").delete([ff,tf])}))}putTelemetry(ff){this.write(["telemetry"],(tf=>{tf.objectStore("telemetry").put(ff)}))}removeTelemetry(ff,tf){this.write(["telemetry"],(If=>{If.objectStore("telemetry").delete([ff,tf])}))}putDom(ff){this.write(["dom"],(tf=>{tf.objectStore("dom").put(ff)}))}queueDom(ff,tf,If){this.write(["recordings","dom","domTail"],(bf=>{bf.objectStore("recordings").put(ff),bf.objectStore("dom").put(tf),bf.objectStore("domTail").delete(Tf(tf.recordingId,If))}),(bf=>{console.warn(`Session replay couldn\'t journal page recording chunk ${tf.sequence}; a closing tab may lose it.`,bf),this.write(["recordings","domTail"],(bf=>{bf.objectStore("recordings").put(ff),bf.objectStore("domTail").delete(Tf(tf.recordingId,If))}))}))}putDomTail(ff){this.tailRecordings.add(ff.recordingId),this.write(["domTail"],(tf=>{tf.objectStore("domTail").put(ff)}))}removeDomTail(ff,tf){this.write(["domTail"],(If=>{If.objectStore("domTail").delete(Tf(ff,tf))}))}removeDom(ff,tf){this.write(["dom"],(If=>{If.objectStore("dom").delete([ff,tf])}))}putTimeline(ff){this.write(["timeline"],(tf=>{tf.objectStore("timeline").put(ff)}))}removeTimeline(ff,tf){0!==tf.length&&this.write(["timeline"],(If=>{const bf=If.objectStore("timeline");for(const ef of tf)bf.delete([ff,ef])}))}async listRecordings(){const ff=await this.open();return await Uf(ff.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(ff){const tf=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),If=rf(ff.recordingId),bf=ff=>Uf(tf.objectStore(ff).getAll(If)),[ef,Lf,nf,Ef,af,df,sf,Df]=await Promise.all([bf("videoHeaders"),bf("videoChunks"),bf("videoSequences"),bf("videoProgress"),bf("telemetry"),bf("dom"),bf("domTail"),bf("timeline")]);return{recording:ff,telemetry:af,dom:df,domTails:sf,timeline:Df,video:ef.map((ff=>{var tf,If,bf;return{header:ff,sequence:null!==(tf=null===(If=nf.find((tf=>tf.segmentId===ff.segmentId)))||void 0===If?void 0:If.sequence)&&void 0!==tf?tf:null,progress:null!==(bf=Ef.find((tf=>tf.segmentId===ff.segmentId)))&&void 0!==bf?bf:null,chunks:Lf.filter((tf=>tf.segmentId===ff.segmentId))}}))}}async deleteRecording(ff){const tf=(await this.open()).transaction([...wf],"readwrite");tf.objectStore("recordings").delete(ff);for(const If of wf.slice(1))tf.objectStore(If).delete(rf(ff));await Jf(tf)}async forgetSent(ff,tf){const If=(await this.open()).transaction([...wf],"readwrite"),{recordingId:bf}=ff;If.objectStore("recordings").put(ff);for(const ef of tf.videoSegmentIds)If.objectStore("videoHeaders").delete([bf,ef]),If.objectStore("videoChunks").delete(Tf(bf,ef)),If.objectStore("videoSequences").delete([bf,ef]),If.objectStore("videoProgress").delete([bf,ef]);for(const ef of tf.telemetrySequences)If.objectStore("telemetry").delete([bf,ef]);for(const ef of tf.domSequences)If.objectStore("dom").delete([bf,ef]);for(const ef of tf.domTailChunks)If.objectStore("domTail").delete(Tf(bf,ef));for(const ef of tf.timelineUuids)If.objectStore("timeline").delete([bf,ef]);await Jf(If)}write(ff,tf){let If=arguments.length>2&&void 0!==arguments[2]?arguments[2]:ff=>{this.fail(ff)};if(this.failed)return;const bf=bf=>{try{var ef;const Lf=bf.transaction(ff,"readwrite");tf(Lf),null===(ef=Lf.commit)||void 0===ef||ef.call(Lf),Jf(Lf).catch(If)}catch(Lf){If(Lf)}};null===this.db?this.open().then(bf,(ff=>{this.fail(ff)})):bf(this.db)}fail(ff){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",ff),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const ff=ff=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",ff)};try{const tf=this.db.transaction(["domTail"],"readwrite");for(const ff of this.tailRecordings)tf.objectStore("domTail").delete(rf(ff));Jf(tf).catch(ff)}catch(tf){ff(tf)}}open(){return this.opening??=new Promise(((ff,tf)=>{const If=indexedDB.open(Cf,5);If.onupgradeneeded=ff=>{const tf=If.result;ff.oldVersion<1&&(tf.createObjectStore("recordings",{keyPath:"recordingId"}),tf.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),tf.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),tf.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),tf.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),ff.oldVersion<2&&tf.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),ff.oldVersion<3&&tf.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),ff.oldVersion<4&&tf.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),tf.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let bf=!1;If.onblocked=()=>{bf=!0,tf(new Error("An older tab holds the upload journal at an earlier version"))},If.onsuccess=()=>{bf?If.result.close():(this.db=If.result,this.db.onversionchange=()=>{var ff;this.dropTails(),null===(ff=this.db)||void 0===ff||ff.close(),this.db=null,this.opening=null},ff(If.result))},If.onerror=()=>{tf(If.error)}})),this.opening}}const kf=.56,Kf=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:kf},{fpsScale:.5,areaScale:kf},{fpsScale:1/3,areaScale:kf},{fpsScale:1/6,areaScale:kf},{fpsScale:0,areaScale:kf}];function lf(ff,tf){const{maxFps:If,maxMacroblocks:bf}=ff;return{maxFps:Math.max(Math.min(2,If),Math.round(If*tf.fpsScale)),maxMacroblocks:Math.max(Math.min(510,bf),Math.floor(bf*tf.areaScale))}}class Bf{constructor(){let ff=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Kf.length-1;this.lowestLevel=ff,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return Kf[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(ff){this.firstSampleMs??=ff.nowMs;const tf=null!==ff.pingMs&&ff.pingMs>300,If=ff.nowMs-this.firstSampleMs>=3e4;If&&(null!==ff.gameFps&&ff.gameFps<24||tf)?this.gameStrugglingSinceMs??=ff.nowMs:this.gameStrugglingSinceMs=null,If&&ff.encoderBackpressureDrops>0?this.backpressureSinceMs??=ff.nowMs:this.backpressureSinceMs=null;const bf=null!==this.backpressureSinceMs&&ff.nowMs-this.backpressureSinceMs>=3e3,ef=bf||null!==this.gameStrugglingSinceMs&&ff.nowMs-this.gameStrugglingSinceMs>=1e4,Lf=this.steppedDownForGameFps?45:24,nf=0===ff.encoderBackpressureDrops&&!tf&&(null===ff.gameFps||ff.gameFps>=Lf);return ef?(this.healthySinceMs=null,this.level<this.lowestLevel&&ff.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=ff.nowMs,this.lastChangeReason=bf?"encoderBackpressure":tf?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):nf&&0!==this.level?(this.healthySinceMs??=ff.nowMs,ff.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=ff.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function Qf(ff,tf){return ff.width===tf.width&&ff.height===tf.height}function Yf(ff){return Math.max(2,2*Math.floor(ff/2))}function Af(ff){return Math.ceil(ff.width/16)*Math.ceil(ff.height/16)}function Sf(ff,tf,If){const bf=ff.bitrate*Af(tf)/ff.maxMacroblocks;return If*Math.min(ff.bitrate,Math.max(ff.minBitrate,bf/If))}class Vf{constructor(ff){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/ff}setMaxFps(ff){const tf=1e3/ff;this.nextDueMs+=tf-this.intervalMs,this.intervalMs=tf}shouldKeep(ff){return!(ff<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=ff-this.nextDueMs>this.intervalMs?ff+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const jf=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],Rf=["variable","constant"],Pf=["realtime","quality"],yf=["quality","realtime"];class mf{constructor(){this.canvas=null,this.context=null}scale(ff,tf){if(ff.displayWidth===tf.width&&ff.displayHeight===tf.height)return ff;return this.contextFor(tf).drawImage(ff,0,0,tf.width,tf.height),new VideoFrame(this.canvas,{timestamp:ff.timestamp,alpha:"discard"})}contextFor(ff){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(ff.width,ff.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===ff.width&&this.canvas.height===ff.height||(this.canvas.width=ff.width,this.canvas.height=ff.height),this.context}}function hf(ff){if(!ff)throw new Error("Assertion failed.")}const vf=Math.PI/180,Nf=(Math.PI,[1,0,0,0,1,0,0,0,1]),Gf=ff=>{const tf=ff*vf,If=Math.round(Math.cos(tf)),bf=Math.round(Math.sin(tf));return[If,bf,0,-bf,If,0,0,0,1]},Zf=(ff,tf)=>[1,0,0,0,1,0,ff,tf,1],xf=(ff,tf)=>{const If=new Array(9);for(let bf=0;bf<3;bf++)for(let ef=0;ef<3;ef++)If[3*bf+ef]=ff[3*bf]*tf[ef]+ff[3*bf+1]*tf[3+ef]+ff[3*bf+2]*tf[6+ef];return If},Mf=ff=>ff&&ff[ff.length-1],Wf=ff=>ff>=0&&ff<2**32,qf=ff=>{let tf=0;for(;0===ff.readBits(1)&&tf<32;)tf++;if(tf>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<tf)-1+ff.readBits(tf)},gf=ff=>{const tf=qf(ff);return 0===(1&tf)?-(tf>>1):tf+1>>1},pf=ff=>ff.constructor===Uint8Array?ff:ArrayBuffer.isView(ff)?new Uint8Array(ff.buffer,ff.byteOffset,ff.byteLength):new Uint8Array(ff),Ff=ff=>ff.constructor===DataView?ff:ArrayBuffer.isView(ff)?new DataView(ff.buffer,ff.byteOffset,ff.byteLength):new DataView(ff),Hf="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let ff=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const tf=new Uint8Array(3*ff.length);let If=0;for(let bf=0;bf<ff.length;bf++){let ef=ff.charCodeAt(bf);if(ef<128)tf[If++]=ef;else if(ef<2048)tf[If++]=192|ef>>6,tf[If++]=128|63&ef;else if(ef<55296||ef>57343)tf[If++]=224|ef>>12,tf[If++]=128|ef>>6&63,tf[If++]=128|63&ef;else{const Lf=bf+1<ff.length?ff.charCodeAt(bf+1):0;ef<56320&&Lf>=56320&&Lf<=57343?(ef=65536+(ef-55296<<10)+(Lf-56320),bf++,tf[If++]=240|ef>>18,tf[If++]=128|ef>>12&63,tf[If++]=128|ef>>6&63,tf[If++]=128|63&ef):(tf[If++]=239,tf[If++]=191,tf[If++]=189)}}return tf.slice(0,If)}},ft=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new Hf),tt={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},It={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},bt={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},et=ff=>!ff||null==ff.primaries&&null==ff.transfer&&null==ff.matrix&&null==ff.fullRange,Lt=ff=>ff instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&ff instanceof SharedArrayBuffer||ArrayBuffer.isView(ff);class nt{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let ff;const tf=new Promise((tf=>{let If=!1;ff=()=>{If||(tf(),this.pending--,If=!0)}})),If=this.currentPromise;return this.currentPromise=tf,this.pending++,await If,ff}}const Et=()=>{let ff,tf;return{promise:new Promise(((If,bf)=>{ff=If,tf=bf})),resolve:ff,reject:tf}},dt=ff=>{throw new Error(`Unexpected value: ${ff}`)},ct=(ff,tf,If,bf)=>{If>>>=0,If&=16777215,bf?(ff.setUint8(tf,255&If),ff.setUint8(tf+1,If>>>8&255),ff.setUint8(tf+2,If>>>16&255)):(ff.setUint8(tf,If>>>16&255),ff.setUint8(tf+1,If>>>8&255),ff.setUint8(tf+2,255&If))},st="und",Dt=ff=>{let tf=0;for(;0!==ff;)ff&=ff-1,tf++;return tf},zt=/^[a-z]{3}$/,ut=1e6*(1+Number.EPSILON);const Xt=(async()=>{})().constructor,ot=ff=>ff instanceof Xt||ff instanceof Promise||"function"===typeof ff?.then,Ct=function*(ff){for(const tf in ff){const If=ff[tf];void 0!==If&&(yield{key:tf,value:If})}},wt=ff=>"number"===typeof ff&&!Number.isNaN(ff),Ut=ff=>{hf(Number.isInteger(ff.num)),hf(Number.isInteger(ff.den)),hf(0!==ff.den);let tf=Math.abs(ff.num),If=Math.abs(ff.den);for(;0!==If;){const ff=tf%If;tf=If,If=ff}const bf=tf||1;return{num:ff.num/bf,den:ff.den/bf}};new Map,new Map;const Jt=ff=>Array.isArray(ff)?ff:[ff];class rt{constructor(){this._listeners=new Map}on(ff,tf,If){this._listeners.has(ff)||this._listeners.set(ff,new Set);const bf={Ss:tf,once:If?.once??!1};return this._listeners.get(ff).add(bf),()=>{this._listeners.get(ff)?.delete(bf)}}_emit(){for(var ff=arguments.length,tf=new Array(ff),If=0;If<ff;If++)tf[If]=arguments[If];const[bf,ef]=tf,Lf=this._listeners.get(bf);if(Lf)for(const Ef of Lf){try{Ef.Ss(ef)}catch(nf){console.error(nf)}Ef.once&&Lf.delete(Ef)}}}const Tt=ff=>null!==ff&&"object"===typeof ff&&Object.getPrototypeOf(ff)===Object.prototype&&Object.values(ff).every((ff=>"string"===typeof ff));class Ot{constructor(ff,tf){if(this.data=ff,this.mimeType=tf,!(ff instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof tf)throw new TypeError("mimeType must be a string.")}}class kt{constructor(ff,tf,If,bf){if(this.data=ff,this.mimeType=tf,this.name=If,this.description=bf,!(ff instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==tf&&"string"!==typeof tf)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==If&&"string"!==typeof If)throw new TypeError("name, when provided, must be a string.");if(void 0!==bf&&"string"!==typeof bf)throw new TypeError("description, when provided, must be a string.")}}class Kt{constructor(ff){this.bytes=ff,this.pos=0}seekToByte(ff){this.pos=8*ff}readBit(){const ff=Math.floor(this.pos/8),tf=this.bytes[ff]??0,If=7-(7&this.pos),bf=(tf&1<<If)>>If;return this.pos++,bf}readBits(ff){if(1===ff)return this.readBit();let tf=0;for(let If=0;If<ff;If++)tf<<=1,tf|=this.readBit();return tf}writeBits(ff,tf){const If=this.pos+ff;for(let bf=this.pos;bf<If;bf++){const ff=Math.floor(bf/8);let ef=this.bytes[ff];const Lf=7-(7&bf);ef&=~(1<<Lf),ef|=(tf&1<<If-bf-1)>>If-bf-1<<Lf,this.bytes[ff]=ef}this.pos=If}copyBits(ff,tf){let If=0;for(;If<ff-7;If+=8)this.writeBits(8,tf.readBits(8));const bf=ff-If;bf>0&&this.writeBits(bf,tf.readBits(bf))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const ff=this.pos/8,tf=this.bytes[ff]??0;return this.pos+=8,tf}skipBits(ff){this.pos+=ff}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const ff=new Kt(this.bytes);return ff.pos=this.pos,ff}}const lt=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Bt=[-1,1,2,3,4,5,6,8],Qt=ff=>{const tf=5===ff.objectType||29===ff.objectType,If=29===ff.objectType,bf=tf?ff.outputSampleRate/2:ff.outputSampleRate,ef=If?1:ff.outputNumberOfChannels,Lf=Bt.indexOf(ef);if(-1===Lf)throw new TypeError(`Unsupported number of channels: ${ff.outputNumberOfChannels}`);let nf=16;ff.objectType>=32&&(nf+=6),15===St(bf)&&(nf+=24),tf&&(nf+=9,15===St(ff.outputSampleRate)&&(nf+=24));const Ef=Math.ceil(nf/8),af=new Uint8Array(Ef),df=new Kt(af);return Yt(df,ff.objectType),At(df,bf),df.writeBits(4,Lf),tf&&(At(df,ff.outputSampleRate),Yt(df,2)),df.writeBits(3,0),af},Yt=(ff,tf)=>{tf<32?ff.writeBits(5,tf):(ff.writeBits(5,31),ff.writeBits(6,tf-32))},At=(ff,tf)=>{const If=St(tf);ff.writeBits(4,If),15===If&&ff.writeBits(24,tf)},St=ff=>{const tf=lt.indexOf(ff);return-1===tf?15:tf};var Vt;!function(ff){ff[ff.Silent=0]="Silent",ff[ff.Errors=1]="Errors",ff[ff.Warnings=2]="Warnings",ff[ff.Info=3]="Info"}(Vt||(Vt={}));class jt{constructor(){}static get level(){return jt._level}static set level(ff){if(ff!==Vt.Silent&&ff!==Vt.Errors&&ff!==Vt.Warnings&&ff!==Vt.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");jt._level=ff}static get _emitter(){return jt._emitterInstance??=new rt}static on(ff,tf,If){return jt._emitter.on(ff,tf,If)}static _error(){for(var ff=arguments.length,tf=new Array(ff),If=0;If<ff;If++)tf[If]=arguments[If];jt._emitter._emit("error",tf),jt._level>=Vt.Errors&&console.error(...tf)}static _warn(){for(var ff=arguments.length,tf=new Array(ff),If=0;If<ff;If++)tf[If]=arguments[If];jt._emitter._emit("warn",tf),jt._level>=Vt.Warnings&&console.warn(...tf)}static _info(){for(var ff=arguments.length,tf=new Array(ff),If=0;If<ff;If++)tf[If]=arguments[If];jt._emitter._emit("info",tf),jt._level>=Vt.Info&&console.info(...tf)}}jt._level=Vt.Info,jt._emitterInstance=null;const Rt=[48e3,44100,32e3],Pt=[24e3,22050,16e3],yt="Mediabunny v1.61.3";var mt,ht;!function(ff){ff[ff.NON_IDR_SLICE=1]="NON_IDR_SLICE",ff[ff.SLICE_DPA=2]="SLICE_DPA",ff[ff.SLICE_DPB=3]="SLICE_DPB",ff[ff.SLICE_DPC=4]="SLICE_DPC",ff[ff.IDR=5]="IDR",ff[ff.SEI=6]="SEI",ff[ff.SPS=7]="SPS",ff[ff.PPS=8]="PPS",ff[ff.AUD=9]="AUD",ff[ff.SPS_EXT=13]="SPS_EXT"}(mt||(mt={})),function(ff){ff[ff.RASL_N=8]="RASL_N",ff[ff.RASL_R=9]="RASL_R",ff[ff.BLA_W_LP=16]="BLA_W_LP",ff[ff.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",ff[ff.VPS_NUT=32]="VPS_NUT",ff[ff.SPS_NUT=33]="SPS_NUT",ff[ff.PPS_NUT=34]="PPS_NUT",ff[ff.AUD_NUT=35]="AUD_NUT",ff[ff.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",ff[ff.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(ht||(ht={}));const vt=function*(ff){let tf=0,If=-1;for(;tf<ff.length-2;){const bf=ff.indexOf(0,tf);if(-1===bf||bf>=ff.length-2)break;tf=bf;let ef=0;tf+3<ff.length&&0===ff[tf+1]&&0===ff[tf+2]&&1===ff[tf+3]?ef=4:0===ff[tf+1]&&1===ff[tf+2]&&(ef=3),0!==ef?(-1!==If&&tf>If&&(yield{offset:If,length:tf-If}),If=tf+ef,tf=If):tf++}-1!==If&&If<ff.length&&(yield{offset:If,length:ff.length-If})},Nt=ff=>31&ff,Gt=ff=>{const tf=[],If=ff.length;for(let bf=0;bf<If;bf++)bf+2<If&&0===ff[bf]&&0===ff[bf+1]&&3===ff[bf+2]?(tf.push(0,0),bf+=2):tf.push(ff[bf]);return new Uint8Array(tf)},Zt=(new Uint8Array([0,0,0,1]),(ff,tf)=>{const If=ff.reduce(((ff,If)=>ff+tf+If.byteLength),0),bf=new Uint8Array(If);let ef=0;for(const Lf of ff){const ff=new DataView(bf.buffer,bf.byteOffset,bf.byteLength);switch(tf){case 1:ff.setUint8(ef,Lf.byteLength);break;case 2:ff.setUint16(ef,Lf.byteLength,!1);break;case 3:ct(ff,ef,Lf.byteLength,!1);break;case 4:ff.setUint32(ef,Lf.byteLength,!1)}ef+=tf,bf.set(Lf,ef),ef+=Lf.byteLength}return bf}),xt=ff=>{try{const tf=[],If=[],bf=[];for(const Ef of vt(ff)){const ef=ff.subarray(Ef.offset,Ef.offset+Ef.length),Lf=Nt(ef[0]);Lf===mt.SPS?tf.push(ef):Lf===mt.PPS?If.push(ef):Lf===mt.SPS_EXT&&bf.push(ef)}if(0===tf.length)return null;if(0===If.length)return null;const ef=tf[0],Lf=Mt(ef);hf(null!==Lf);const nf=100===Lf.profileIdc||110===Lf.profileIdc||122===Lf.profileIdc||144===Lf.profileIdc;return{configurationVersion:1,avcProfileIndication:Lf.profileIdc,profileCompatibility:Lf.constraintFlags,avcLevelIndication:Lf.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:tf,pictureParameterSets:If,chromaFormat:nf?Lf.chromaFormatIdc:null,bitDepthLumaMinus8:nf?Lf.bitDepthLumaMinus8:null,bitDepthChromaMinus8:nf?Lf.bitDepthChromaMinus8:null,sequenceParameterSetExt:nf?bf:null}}catch(tf){return jt._error("Error building AVC Decoder Configuration Record:",tf),null}},it={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},Mt=ff=>{try{const tf=Gt(ff),If=new Kt(tf);If.skipBits(1),If.skipBits(2);if(7!==If.readBits(5))return null;const bf=If.readAlignedByte(),ef=If.readAlignedByte(),Lf=If.readAlignedByte();qf(If);let nf=1,Ef=0,af=0,df=0;if(100===bf||110===bf||122===bf||244===bf||44===bf||83===bf||86===bf||118===bf||128===bf){nf=qf(If),3===nf&&(df=If.readBits(1)),Ef=qf(If),af=qf(If),If.skipBits(1);if(If.readBits(1))for(let ff=0;ff<(3!==nf?8:12);ff++){if(If.readBits(1)){const tf=ff<6?16:64;let bf=8,ef=8;for(let ff=0;ff<tf;ff++){if(0!==ef){ef=(bf+gf(If)+256)%256}bf=0===ef?bf:ef}}}}qf(If);const sf=qf(If);if(0===sf)qf(If);else if(1===sf){If.skipBits(1),gf(If),gf(If);const ff=qf(If);for(let tf=0;tf<ff;tf++)gf(If)}qf(If),If.skipBits(1);const Df=qf(If),zf=qf(If),uf=16*(Df+1),Xf=16*(zf+1);let of=uf,Cf=Xf;const wf=If.readBits(1);wf||If.skipBits(1),If.skipBits(1);if(If.readBits(1)){const ff=qf(If),tf=qf(If),bf=qf(If),ef=qf(If);let Lf,Ef;if(0===(0===df?nf:0))Lf=1,Ef=2-wf;else{Lf=3===nf?1:2,Ef=(1===nf?2:1)*(2-wf)}of-=Lf*(ff+tf),Cf-=Ef*(bf+ef)}let Uf=2,Jf=2,rf=2,Tf=0,Of={num:1,den:1},kf=null,Kf=null,lf=null,Bf=null;const Qf=If.pos;if(If.readBits(1)){if(If.readBits(1)){const ff=If.readBits(8);if(255===ff)Of={num:If.readBits(16),den:If.readBits(16)};else{const tf=it[ff];tf&&(Of=tf)}}If.readBits(1)&&If.skipBits(1);if(If.readBits(1)){If.skipBits(3),Tf=If.readBits(1);If.readBits(1)&&(Uf=If.readBits(8),Jf=If.readBits(8),rf=If.readBits(8))}If.readBits(1)&&(qf(If),qf(If));If.readBits(1)&&(If.skipBits(32),If.skipBits(32),If.skipBits(1));const ff=If.readBits(1);ff&&Wt(If);const tf=If.readBits(1);tf&&Wt(If),(ff||tf)&&If.skipBits(1),If.skipBits(1),lf=If.pos,Bf=If.readBits(1),Bf&&(If.skipBits(1),qf(If),qf(If),qf(If),qf(If),kf=qf(If),Kf=qf(If))}if(null===kf){hf(null===Kf);if(44!==bf&&86!==bf&&100!==bf&&110!==bf&&122!==bf&&244!==bf||!(16&ef)){const ff=Df+1,tf=(2-wf)*(zf+1),If=KI.find((ff=>ff.level>=Lf))??Mf(KI),bf=Math.min(Math.floor(If.maxDpbMbs/(ff*tf)),16);kf=bf,Kf=bf}else kf=0,Kf=0}return hf(null!==Kf),{emulationUnpreventedBytes:tf,profileIdc:bf,constraintFlags:ef,levelIdc:Lf,frameMbsOnlyFlag:wf,chromaFormatIdc:nf,bitDepthLumaMinus8:Ef,bitDepthChromaMinus8:af,codedWidth:uf,codedHeight:Xf,displayWidth:of,displayHeight:Cf,pixelAspectRatio:Of,colourPrimaries:Uf,matrixCoefficients:rf,transferCharacteristics:Jf,fullRangeFlag:Tf,numReorderFrames:kf,maxDecFrameBuffering:Kf,vuiParametersFlagBitOffset:Qf,bitstreamRestrictionFlagBitOffset:lf,bitstreamRestrictionFlag:Bf}}catch(tf){return jt._error("Error parsing AVC SPS:",tf),null}},Wt=ff=>{const tf=qf(ff);ff.skipBits(4),ff.skipBits(4);for(let If=0;If<=tf;If++)qf(ff),qf(ff),ff.skipBits(1);ff.skipBits(5),ff.skipBits(5),ff.skipBits(5),ff.skipBits(5)},qt=ff=>ff>>1&63,gt=ff=>{try{const tf=[],If=[],bf=[],ef=[];for(const af of vt(ff)){const Lf=ff.subarray(af.offset,af.offset+af.length),nf=qt(Lf[0]);nf===ht.VPS_NUT?tf.push(Lf):nf===ht.SPS_NUT?If.push(Lf):nf===ht.PPS_NUT?bf.push(Lf):nf!==ht.PREFIX_SEI_NUT&&nf!==ht.SUFFIX_SEI_NUT||ef.push(Lf)}if(0===If.length||0===bf.length)return null;const Lf=(ff=>{try{const tf=new Kt(Gt(ff));tf.skipBits(16),tf.readBits(4);const If=tf.readBits(3),bf=tf.readBits(1),{general_profile_space:ef,general_tier_flag:Lf,general_profile_idc:nf,general_profile_compatibility_flags:Ef,general_constraint_indicator_flags:af,general_level_idc:df}=pt(tf,If);qf(tf);const sf=qf(tf);let Df=0;3===sf&&(Df=tf.readBits(1));const zf=qf(tf),uf=qf(tf);let Xf=zf,of=uf;if(tf.readBits(1)){const ff=qf(tf),If=qf(tf),bf=qf(tf),ef=qf(tf);let Lf=1,nf=1;const Ef=0===Df?sf:0;1===Ef?(Lf=2,nf=2):2===Ef&&(Lf=2,nf=1),Xf-=(ff+If)*Lf,of-=(bf+ef)*nf}const Cf=qf(tf),wf=qf(tf);qf(tf);const Uf=tf.readBits(1);let Jf=0;for(let ff=Uf?0:If;ff<=If;ff++)qf(tf),Jf=qf(tf),qf(tf);qf(tf),qf(tf),qf(tf),qf(tf),qf(tf),qf(tf),tf.readBits(1)&&tf.readBits(1)&&Ft(tf),tf.skipBits(1),tf.skipBits(1),tf.readBits(1)&&(tf.skipBits(4),tf.skipBits(4),qf(tf),qf(tf),tf.skipBits(1));const rf=qf(tf);if(Ht(tf,rf),tf.readBits(1)){const ff=qf(tf);for(let If=0;If<ff;If++)qf(tf),tf.skipBits(1)}tf.skipBits(1),tf.skipBits(1);let Tf=2,Of=2,kf=2,Kf=0,lf=0,Bf={num:1,den:1};if(tf.readBits(1)){const ff=tI(tf,If);Bf=ff.pixelAspectRatio,Tf=ff.colourPrimaries,Of=ff.transferCharacteristics,kf=ff.matrixCoefficients,Kf=ff.fullRangeFlag,lf=ff.minSpatialSegmentationIdc}return{displayWidth:Xf,displayHeight:of,pixelAspectRatio:Bf,colourPrimaries:Tf,transferCharacteristics:Of,matrixCoefficients:kf,fullRangeFlag:Kf,maxDecFrameBuffering:Jf+1,spsMaxSubLayersMinus1:If,spsTemporalIdNestingFlag:bf,generalProfileSpace:ef,generalTierFlag:Lf,generalProfileIdc:nf,generalProfileCompatibilityFlags:Ef,generalConstraintIndicatorFlags:af,generalLevelIdc:df,chromaFormatIdc:sf,bitDepthLumaMinus8:Cf,bitDepthChromaMinus8:wf,minSpatialSegmentationIdc:lf}}catch(tf){return jt._error("Error parsing HEVC SPS:",tf),null}})(If[0]);if(!Lf)return null;let nf=0;if(bf.length>0){const ff=bf[0],tf=new Kt(Gt(ff));tf.skipBits(16),qf(tf),qf(tf),tf.skipBits(1),tf.skipBits(1),tf.skipBits(3),tf.skipBits(1),tf.skipBits(1),qf(tf),qf(tf),gf(tf),tf.skipBits(1),tf.skipBits(1),tf.readBits(1)&&qf(tf),gf(tf),gf(tf),tf.skipBits(1),tf.skipBits(1),tf.skipBits(1),tf.skipBits(1);const If=tf.readBits(1),ef=tf.readBits(1);nf=If||ef?If&&!ef?2:!If&&ef?3:0:0}const Ef=[...tf.length?[{arrayCompleteness:1,nalUnitType:ht.VPS_NUT,nalUnits:tf}]:[],...If.length?[{arrayCompleteness:1,nalUnitType:ht.SPS_NUT,nalUnits:If}]:[],...bf.length?[{arrayCompleteness:1,nalUnitType:ht.PPS_NUT,nalUnits:bf}]:[],...ef.length?[{arrayCompleteness:1,nalUnitType:qt(ef[0][0]),nalUnits:ef}]:[]];return{configurationVersion:1,generalProfileSpace:Lf.generalProfileSpace,generalTierFlag:Lf.generalTierFlag,generalProfileIdc:Lf.generalProfileIdc,generalProfileCompatibilityFlags:Lf.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:Lf.generalConstraintIndicatorFlags,generalLevelIdc:Lf.generalLevelIdc,minSpatialSegmentationIdc:Lf.minSpatialSegmentationIdc,parallelismType:nf,chromaFormatIdc:Lf.chromaFormatIdc,bitDepthLumaMinus8:Lf.bitDepthLumaMinus8,bitDepthChromaMinus8:Lf.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:Lf.spsMaxSubLayersMinus1+1,temporalIdNested:Lf.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:Ef}}catch(tf){return jt._error("Error building HEVC Decoder Configuration Record:",tf),null}},pt=(ff,tf)=>{const If=ff.readBits(2),bf=ff.readBits(1),ef=ff.readBits(5);let Lf=0;for(let sf=0;sf<32;sf++)Lf=Lf<<1|ff.readBits(1);const nf=new Uint8Array(6);for(let sf=0;sf<6;sf++)nf[sf]=ff.readBits(8);const Ef=ff.readBits(8),af=[],df=[];for(let sf=0;sf<tf;sf++)af.push(ff.readBits(1)),df.push(ff.readBits(1));if(tf>0)for(let sf=tf;sf<8;sf++)ff.skipBits(2);for(let sf=0;sf<tf;sf++)af[sf]&&ff.skipBits(88),df[sf]&&ff.skipBits(8);return{general_profile_space:If,general_tier_flag:bf,general_profile_idc:ef,general_profile_compatibility_flags:Lf,general_constraint_indicator_flags:nf,general_level_idc:Ef}},Ft=ff=>{for(let tf=0;tf<4;tf++)for(let If=0;If<(3===tf?2:6);If++){if(ff.readBits(1)){const If=Math.min(64,1<<4+(tf<<1));tf>1&&gf(ff);for(let tf=0;tf<If;tf++)gf(ff)}else qf(ff)}},Ht=(ff,tf)=>{const If=[];for(let bf=0;bf<tf;bf++)If[bf]=fI(ff,bf,tf,If)},fI=(ff,tf,If,bf)=>{let ef=0,Lf=0,nf=0;if(0!==tf&&(Lf=ff.readBits(1)),Lf){if(tf===If){nf=tf-(qf(ff)+1)}else nf=tf-1;ff.readBits(1),qf(ff);const Lf=bf[nf]??0;for(let tf=0;tf<=Lf;tf++){ff.readBits(1)||ff.readBits(1)}ef=bf[nf]}else{const tf=qf(ff),If=qf(ff);for(let bf=0;bf<tf;bf++)qf(ff),ff.readBits(1);for(let bf=0;bf<If;bf++)qf(ff),ff.readBits(1);ef=tf+If}return ef},tI=(ff,tf)=>{let If=2,bf=2,ef=2,Lf=0,nf=0,Ef={num:1,den:1};if(ff.readBits(1)){const tf=ff.readBits(8);if(255===tf)Ef={num:ff.readBits(16),den:ff.readBits(16)};else{const ff=it[tf];ff&&(Ef=ff)}}return ff.readBits(1)&&ff.readBits(1),ff.readBits(1)&&(ff.readBits(3),Lf=ff.readBits(1),ff.readBits(1)&&(If=ff.readBits(8),bf=ff.readBits(8),ef=ff.readBits(8))),ff.readBits(1)&&(qf(ff),qf(ff)),ff.readBits(1),ff.readBits(1),ff.readBits(1),ff.readBits(1)&&(qf(ff),qf(ff),qf(ff),qf(ff)),ff.readBits(1)&&(ff.readBits(32),ff.readBits(32),ff.readBits(1)&&qf(ff),ff.readBits(1)&&II(ff,!0,tf)),ff.readBits(1)&&(ff.readBits(1),ff.readBits(1),ff.readBits(1),nf=qf(ff),qf(ff),qf(ff),qf(ff),qf(ff)),{pixelAspectRatio:Ef,colourPrimaries:If,transferCharacteristics:bf,matrixCoefficients:ef,fullRangeFlag:Lf,minSpatialSegmentationIdc:nf}},II=(ff,tf,If)=>{let bf=!1,ef=!1,Lf=!1;tf&&(bf=1===ff.readBits(1),ef=1===ff.readBits(1),(bf||ef)&&(Lf=1===ff.readBits(1),Lf&&(ff.readBits(8),ff.readBits(5),ff.readBits(1),ff.readBits(5)),ff.readBits(4),ff.readBits(4),Lf&&ff.readBits(4),ff.readBits(5),ff.readBits(5),ff.readBits(5)));for(let nf=0;nf<=If;nf++){let tf=!0;1===ff.readBits(1)||(tf=1===ff.readBits(1));let If=!1;tf?qf(ff):If=1===ff.readBits(1);let nf=1;if(!If){nf=qf(ff)+1}bf&&bI(ff,nf,Lf),ef&&bI(ff,nf,Lf)}},bI=(ff,tf,If)=>{for(let bf=0;bf<tf;bf++)qf(ff),qf(ff),If&&(qf(ff),qf(ff)),ff.readBits(1)};var eI;!function(ff){ff[ff.audAllowed=0]="audAllowed",ff[ff.beforeFirstVcl=1]="beforeFirstVcl",ff[ff.afterFirstVcl=2]="afterFirstVcl",ff[ff.eoBitstreamAllowed=3]="eoBitstreamAllowed",ff[ff.noMoreDataAllowed=4]="noMoreDataAllowed"}(eI||(eI={}));const LI=ff=>{const tf=Ff(ff),If=tf.getUint8(9),bf=tf.getUint16(10,!0),ef=tf.getUint32(12,!0),Lf=tf.getInt16(16,!0),nf=tf.getUint8(18);let Ef=null;return nf&&(Ef=ff.subarray(19,21+If)),{outputChannelCount:If,preSkip:bf,inputSampleRate:ef,outputGain:Lf,channelMappingFamily:nf,channelMappingTable:Ef}};var nI;!function(ff){ff[ff.STREAMINFO=0]="STREAMINFO",ff[ff.VORBIS_COMMENT=4]="VORBIS_COMMENT",ff[ff.PICTURE=6]="PICTURE"}(nI||(nI={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const EI=[1,2,3,6],aI=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],dI=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],cI=[16,16,20,20,0,24,24,0],sI=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],DI=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],zI=[32e3,44100,48e3,0],uI=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],XI=[512,1024,2048,4096],oI=ff=>{const tf=CI(ff),If=Ff(ff);let bf=tf?4*Math.ceil(tf.frameSize/4):0,ef=null;for(;bf+4<=ff.length&&1683496997===If.getUint32(bf);){const tf=wI(ff.subarray(bf));if(!tf)break;ef??=tf,bf+=tf.frameSize}if(tf)return{frameSize:ef?bf:tf.frameSize,sampleRate:tf.sampleRate,numberOfChannels:tf.numberOfChannels,sampleCount:tf.sampleCount,channelLayout:tf.channelLayout,pcmResolution:tf.pcmResolution,bitRate:tf.bitRate,core:tf,hasExtensions:null!==ef};if(!ef?.asset)return null;const{asset:Lf}=ef;return{frameSize:bf,sampleRate:Lf.sampleRate,numberOfChannels:Lf.numberOfChannels,sampleCount:Lf.sampleCount,channelLayout:Lf.channelLayout,pcmResolution:Lf.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},CI=ff=>{if(ff.length<18)return null;if(127!==ff[0]||254!==ff[1]||128!==ff[2]||1!==ff[3])return null;const tf=new Kt(ff);if(tf.skipBits(32),tf.skipBits(1),31!==tf.readBits(5))return null;const If=tf.readBits(1),bf=tf.readBits(7)+1;if(bf%8!==0)return null;const ef=tf.readBits(14)+1;if(ef<96)return null;const Lf=tf.readBits(6);if(Lf>=sI.length)return null;const nf=aI[tf.readBits(4)];if(0===nf)return null;const Ef=dI[tf.readBits(5)];if(0!==tf.readBits(1))return null;tf.skipBits(4),tf.skipBits(5);const af=tf.readBits(2);if(3===af)return null;tf.skipBits(1),If&&tf.skipBits(16),tf.skipBits(7);const df=cI[tf.readBits(3)];if(0===df)return null;const sf=0!==af;return{frameSize:ef,sampleRate:nf,numberOfChannels:sI[Lf]+(sf?1:0),sampleCount:32*bf,channelLayout:DI[Lf]|(sf?8:0),amode:Lf,lfePresent:sf,bitRate:Ef,pcmResolution:df}},wI=ff=>{if(ff.length<10)return null;if(100!==ff[0]||88!==ff[1]||32!==ff[2]||37!==ff[3])return null;const tf=new Kt(ff);tf.skipBits(32),tf.skipBits(8);const If=tf.readBits(2),bf=tf.readBits(1),ef=8+4*bf,Lf=16+4*bf;tf.skipBits(ef);const nf=tf.readBits(Lf)+1,Ef={frameSize:nf,asset:null};if(!tf.readBits(1))return Ef;const af=zI[tf.readBits(2)],df=512*(tf.readBits(3)+1);tf.readBits(1)&&tf.skipBits(36);const sf=tf.readBits(3)+1,Df=tf.readBits(3)+1,zf=[];for(let wf=0;wf<sf;wf++)zf.push(tf.readBits(If+1));for(const wf of zf)tf.skipBits(8*Dt(wf));if(tf.readBits(1)){tf.skipBits(2);const ff=tf.readBits(2)+1<<2,If=tf.readBits(2)+1;tf.skipBits(If*ff)}for(let wf=0;wf<Df;wf++)tf.skipBits(Lf);tf.skipBits(9),tf.skipBits(3),tf.readBits(1)&&tf.skipBits(4),tf.readBits(1)&&tf.skipBits(24),tf.readBits(1)&&tf.skipBits(8*(tf.readBits(10)+1));const uf=tf.readBits(5)+1,Xf=uI[tf.readBits(4)],of=tf.readBits(8)+1;let Cf=0;if(tf.readBits(1)&&(of>2&&tf.skipBits(1),of>6&&tf.skipBits(1),tf.readBits(1))){const ff=tf.readBits(2)+1<<2;Cf=tf.readBits(ff)}return 0===af||tf.getBitsLeft()<0?Ef:{frameSize:nf,asset:{sampleRate:Xf,numberOfChannels:of,sampleCount:Math.round(df*Xf/af),channelLayout:Cf,pcmResolution:uf}}},UI=ff=>{const tf=new Uint8Array(20),If=Ff(tf);If.setUint32(0,ff.sampleRate),If.setUint32(4,ff.bitRate),If.setUint32(8,ff.bitRate),tf[12]=ff.pcmResolution;const bf=ff.core&&!ff.hasExtensions?1:0,ef=new Kt(tf);return ef.seekToByte(13),ef.writeBits(2,Math.max(XI.indexOf(ff.sampleCount),0)),ef.writeBits(5,bf),ef.writeBits(1,ff.core?.lfePresent?1:0),ef.writeBits(6,ff.core?.amode??0),ef.writeBits(14,ff.core?ff.core.frameSize-1:0),ef.writeBits(1,0),ef.writeBits(3,0),ef.writeBits(16,ff.channelLayout),ef.writeBits(1,0),ef.writeBits(1,0),ef.writeBits(1,0),ef.writeBits(5,0),tf},JI=["avc","hevc","vp9","av1","vp8","prores"],rI=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],TI=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],OI=[...TI,...rI],kI=["webvtt"],KI=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],lI=["ap4x","ap4h","apch","apcn","apcs","apco"],BI=["dtsc","dtsh","dtsl","dtse"],QI=ff=>{const tf=ff.split("."),If=Number(tf[1]),bf=tf[2],ef=(If<<5)+Number(bf.slice(0,-1)),Lf="H"===bf.slice(-1)?1:0,nf=Number(tf[3]);return[129,ef,(Lf<<7)+((8===nf?0:1)<<6)+((12===nf?1:0)<<5)+((tf[4]?Number(tf[4]):0)<<4)+((tf[5]?Number(tf[5][0]):1)<<3)+((tf[5]?Number(tf[5][1]):1)<<2)+(tf[5]?Number(tf[5][2]):0),0]},YI=/^pcm-([usf])(\\d+)(be)?$/,AI=ff=>{if(hf(rI.includes(ff)),"ulaw"===ff)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===ff)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const tf=YI.exec(ff);let If;hf(tf),If="u"===tf[1]?"unsigned":"s"===tf[1]?"signed":"float";return{dataType:If,sampleSize:Number(tf[2])/8,littleEndian:"be"!==tf[3],silentValue:"pcm-u8"===ff?128:0}},SI=ff=>ff.startsWith("avc1")||ff.startsWith("avc3")?"avc":ff.startsWith("hev1")||ff.startsWith("hvc1")?"hevc":"vp8"===ff?"vp8":ff.startsWith("vp09")?"vp9":ff.startsWith("av01")?"av1":lI.includes(ff)?"prores":"mp3"===ff||"mp4a.69"===ff||"mp4a.6B"===ff||"mp4a.6b"===ff||"mp4a.40.34"===ff?"mp3":ff.startsWith("mp4a.40.")||"mp4a.67"===ff?"aac":"opus"===ff||"Opus"===ff?"opus":"vorbis"===ff?"vorbis":"flac"===ff?"flac":"ac-3"===ff||"ac3"===ff?"ac3":"ec-3"===ff||"eac3"===ff?"eac3":BI.includes(ff)?"dts":"ulaw"===ff?"ulaw":"alaw"===ff?"alaw":YI.test(ff)?ff:"webvtt"===ff?"webvtt":null,VI=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...lI],jI=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,RI=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,PI=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,yI=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,mI=(ff,tf)=>{if(!ff)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof ff)throw new TypeError("Video chunk metadata must be an object.");if(!ff.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof ff.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof ff.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!VI.some((tf=>ff.decoderConfig.codec.startsWith(tf))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ff.decoderConfig.codedWidth)||ff.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(ff.decoderConfig.codedHeight)||ff.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==ff.decoderConfig.displayAspectWidth&&(!Number.isInteger(ff.decoderConfig.displayAspectWidth)||ff.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==ff.decoderConfig.displayAspectHeight&&(!Number.isInteger(ff.decoderConfig.displayAspectHeight)||ff.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==ff.decoderConfig.displayAspectWidth!==(void 0!==ff.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==ff.decoderConfig.description&&!Lt(ff.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==ff.decoderConfig.colorSpace){const{colorSpace:tf}=ff.decoderConfig;if("object"!==typeof tf)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const If=Object.keys(tt);if(null!=tf.primaries&&!If.includes(tf.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${If.join(", ")}.`);const bf=Object.keys(It);if(null!=tf.transfer&&!bf.includes(tf.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${bf.join(", ")}.`);const ef=Object.keys(bt);if(null!=tf.matrix&&!ef.includes(tf.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${ef.join(", ")}.`);if(null!=tf.fullRange&&"boolean"!==typeof tf.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(ff.decoderConfig.codec.startsWith("avc1")||ff.decoderConfig.codec.startsWith("avc3")){if(!jI.test(ff.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(ff.decoderConfig.codec.startsWith("hev1")||ff.decoderConfig.codec.startsWith("hvc1")){if(!RI.test(ff.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(ff.decoderConfig.codec.startsWith("vp8")){if("vp8"!==ff.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(ff.decoderConfig.codec.startsWith("vp09")){if(!PI.test(ff.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(ff.decoderConfig.codec.startsWith("av01")){if(!yI.test(ff.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(lI.some((tf=>ff.decoderConfig.codec.startsWith(tf)))&&!lI.some((tf=>ff.decoderConfig.codec===tf)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${lI.join(", ")}.`);if(null!==tf&&SI(ff.decoderConfig.codec)!==tf)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${ff.decoderConfig.codec}\' does not fit to the track codec \'${tf}\'.`)},hI=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],vI=(ff,tf)=>{if(!ff)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof ff)throw new TypeError("Audio chunk metadata must be an object.");if(!ff.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof ff.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof ff.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!hI.some((tf=>ff.decoderConfig.codec.startsWith(tf))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ff.decoderConfig.sampleRate)||ff.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(ff.decoderConfig.numberOfChannels)||ff.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==ff.decoderConfig.description&&!Lt(ff.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(ff.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==ff.decoderConfig.codec&&"mp4a.6B"!==ff.decoderConfig.codec&&"mp4a.6b"!==ff.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(ff.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(ff.decoderConfig.codec.startsWith("mp3")||ff.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==ff.decoderConfig.codec&&"mp4a.69"!==ff.decoderConfig.codec&&"mp4a.6B"!==ff.decoderConfig.codec&&"mp4a.6b"!==ff.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(ff.decoderConfig.codec.startsWith("opus")){if("opus"!==ff.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(ff.decoderConfig.description&&ff.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(ff.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==ff.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!ff.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(ff.decoderConfig.codec.startsWith("flac")){if("flac"!==ff.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const tf=42;if(!ff.decoderConfig.description||ff.decoderConfig.description.byteLength<tf)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(ff.decoderConfig.codec.startsWith("ac-3")||ff.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==ff.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(ff.decoderConfig.codec.startsWith("ec-3")||ff.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==ff.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(ff.decoderConfig.codec.startsWith("dts")){if(!BI.includes(ff.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${BI.join(", ")}.`)}else if((ff.decoderConfig.codec.startsWith("pcm")||ff.decoderConfig.codec.startsWith("ulaw")||ff.decoderConfig.codec.startsWith("alaw"))&&!rI.includes(ff.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${rI.join(", ")}).`);if(null!==tf&&SI(ff.decoderConfig.codec)!==tf)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${ff.decoderConfig.codec}\' does not fit to the track codec \'${tf}\'.`)},NI=ff=>{if(!ff)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof ff)throw new TypeError("Subtitle metadata must be an object.");if(!ff.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof ff.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof ff.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var GI;!function(ff){ff[ff.FrameCount=1]="FrameCount",ff[ff.FileSize=2]="FileSize",ff[ff.Toc=4]="Toc"}(GI||(GI={}));class ZI{constructor(ff,tf,If,bf,ef){this.bytes=ff,this.view=tf,this.offset=If,this.start=bf,this.end=ef,this.bufferPos=bf-If}static tempFromBytes(ff){return new ZI(ff,Ff(ff),0,0,ff.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(ff){this.bufferPos=ff-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(ff){this.bufferPos+=ff}slice(ff){let tf=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-ff;if(ff<this.start||ff+tf>this.end)throw new RangeError("Slicing outside of original slice.");return new ZI(this.bytes,this.view,this.offset,ff,ff+tf)}}const xI=(ff,tf)=>{if(ff.filePos<ff.start||ff.filePos+tf>ff.end)throw new RangeError(`Tried reading [${ff.filePos}, ${ff.filePos+tf}), but slice is [${ff.start}, ${ff.end}). This is likely an internal error, please report it alongside the file that caused it.`)},iI=(ff,tf)=>{xI(ff,tf);const If=ff.bytes.subarray(ff.bufferPos,ff.bufferPos+tf);return ff.bufferPos+=tf,If};var MI,WI;!function(ff){ff[ff.Unsynchronisation=128]="Unsynchronisation",ff[ff.ExtendedHeader=64]="ExtendedHeader",ff[ff.ExperimentalIndicator=32]="ExperimentalIndicator",ff[ff.Footer=16]="Footer"}(MI||(MI={})),function(ff){ff[ff.ISO_8859_1=0]="ISO_8859_1",ff[ff.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",ff[ff.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",ff[ff.UTF_8=3]="UTF_8"}(WI||(WI={}));class qI{constructor(ff){this.mutex=new nt,this.trackTimestampInfo=new WeakMap,this.output=ff}onTrackClose(ff){}validateTimestamp(ff,tf,If){let bf=this.trackTimestampInfo.get(ff);if(bf){if(If&&(bf.maxTimestampBeforeLastKeyPacket=bf.maxTimestamp),null!==bf.maxTimestampBeforeLastKeyPacket&&tf<bf.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${tf}s, but largest timestamp is ${bf.maxTimestampBeforeLastKeyPacket}s.`);bf.maxTimestamp=Math.max(bf.maxTimestamp,tf)}else{if(!If)throw new Error("First packet must be a key packet.");bf={maxTimestamp:tf,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(ff,bf)}}}const gI=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const pI=ff=>{const tf=Math.floor(ff/36e5),If=Math.floor(ff%36e5/6e4),bf=Math.floor(ff%6e4/1e3),ef=ff%1e3;return tf.toString().padStart(2,"0")+":"+If.toString().padStart(2,"0")+":"+bf.toString().padStart(2,"0")+"."+ef.toString().padStart(3,"0")};class FI{constructor(ff){this.writer=ff,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(ff){this.helperView.setUint32(0,ff,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(ff){this.helperView.setUint32(0,Math.floor(ff/2**32),!1),this.helperView.setUint32(4,ff,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(ff){for(let tf=0;tf<ff.length;tf++)this.helperView.setUint8(tf%8,ff.charCodeAt(tf)),tf%8===7&&this.writer.write(this.helper);ff.length%8!==0&&this.writer.write(this.helper.subarray(0,ff.length%8))}writeBox(ff){if(this.offsets.set(ff,this.writer.getPos()),ff.contents&&!ff.children)this.writeBoxHeader(ff,ff.size??ff.contents.byteLength+8),this.writer.write(ff.contents);else{const tf=this.writer.getPos();if(this.writeBoxHeader(ff,0),ff.contents&&this.writer.write(ff.contents),ff.children)for(const ef of ff.children)ef&&this.writeBox(ef);const If=this.writer.getPos(),bf=ff.size??If-tf;this.writer.seek(tf),this.writeBoxHeader(ff,bf),this.writer.seek(If)}}writeBoxHeader(ff,tf){this.writeU32(ff.largeSize?1:tf),this.writeAscii(ff.type),ff.largeSize&&this.writeU64(tf)}measureBoxHeader(ff){return 8+(ff.largeSize?8:0)}patchBox(ff){const tf=this.offsets.get(ff);hf(void 0!==tf);const If=this.writer.getPos();this.writer.seek(tf),this.writeBox(ff),this.writer.seek(If)}measureBox(ff){if(ff.contents&&!ff.children){return this.measureBoxHeader(ff)+ff.contents.byteLength}{let tf=this.measureBoxHeader(ff);if(ff.contents&&(tf+=ff.contents.byteLength),ff.children)for(const If of ff.children)If&&(tf+=this.measureBox(If));return tf}}}const HI=new Uint8Array(8),fb=new DataView(HI.buffer),tb=ff=>[(ff%256+256)%256],Ib=ff=>(fb.setUint16(0,ff,!1),[HI[0],HI[1]]),bb=ff=>(fb.setInt16(0,ff,!1),[HI[0],HI[1]]),eb=ff=>(fb.setUint32(0,ff,!1),[HI[1],HI[2],HI[3]]),Lb=ff=>(fb.setUint32(0,ff,!1),[HI[0],HI[1],HI[2],HI[3]]),nb=ff=>(fb.setInt32(0,ff,!1),[HI[0],HI[1],HI[2],HI[3]]),Eb=ff=>(fb.setUint32(0,Math.floor(ff/2**32),!1),fb.setUint32(4,ff,!1),[HI[0],HI[1],HI[2],HI[3],HI[4],HI[5],HI[6],HI[7]]),ab=ff=>(fb.setInt32(0,Math.floor(ff/2**32),!1),fb.setUint32(4,ff,!1),[HI[0],HI[1],HI[2],HI[3],HI[4],HI[5],HI[6],HI[7]]),db=ff=>(fb.setInt16(0,256*ff,!1),[HI[0],HI[1]]),cb=ff=>(fb.setInt32(0,65536*ff,!1),[HI[0],HI[1],HI[2],HI[3]]),sb=ff=>(fb.setInt32(0,2**30*ff,!1),[HI[0],HI[1],HI[2],HI[3]]),Db=(ff,tf)=>{const If=[];let bf=ff;do{let ff=127&bf;bf>>=7,If.length>0&&(ff|=128),If.push(ff),void 0!==tf&&tf--}while(bf>0||tf);return If.reverse()},zb=function(ff){let tf=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const If=Array(ff.length).fill(null).map(((tf,If)=>ff.charCodeAt(If)));return tf&&If.push(0),If},ub=ff=>[cb(ff[0]),cb(ff[1]),sb(ff[2]),cb(ff[3]),cb(ff[4]),sb(ff[5]),cb(ff[6]),cb(ff[7]),sb(ff[8])],Xb=(ff,tf,If)=>({type:ff,contents:tf&&new Uint8Array(tf.flat(10)),children:If}),ob=(ff,tf,If,bf,ef)=>Xb(ff,[tb(tf),eb(If),bf??[]],ef),Cb=()=>Xb("styp",[zb("iso5"),Lb(0),zb("iso5"),zb("iso6"),zb("mp41"),zb("cmfc"),zb("dash")]),wb=(ff,tf)=>{const If=Math.max(0,ff.minWrittenTimestamp);let bf=Math.max(0,ff.maxWrittenEndTimestamp-If);return Number.isFinite(bf)||(bf=0),ob("sidx",1,0,[Lb(1),Lb(qe),Eb(pe(If,qe)),Eb(0),Ib(0),Ib(1),Lb(2147483647&tf),Lb(pe(bf,qe)),Lb(0)])},Ub=ff=>({type:"mdat",largeSize:ff}),Jb=ff=>Xb("moov",void 0,[rb(ff.creationTime,ff.trackDatas),...ff.trackDatas.map((tf=>Tb(tf,ff.creationTime))),ff.isFragmented?de(ff.trackDatas):null,Oe(ff)]),rb=(ff,tf)=>{const If=Math.max(0,...tf.map((ff=>Math.max(0,pe(Fe(ff),qe)+pe(ff.startTimestampOffset??0,qe))))),bf=Math.max(0,...tf.map((ff=>ff.track.id)))+1,ef=!Wf(ff)||!Wf(If),Lf=ef?Eb:Lb;return ob("mvhd",+ef,0,[Lf(ff),Lf(ff),Lb(qe),Lf(If),cb(1),db(1),Array(10).fill(0),ub(Nf),Array(24).fill(0),Lb(bf)])},Tb=(ff,tf)=>{const If=ge(ff),bf=null!==ff.startTimestampOffset&&0!==ff.startTimestampOffset;return Xb("trak",void 0,[Ob(ff,tf),bf?kb(ff):null,Kb(ff,tf),void 0!==If.name?Xb("udta",void 0,[Xb("name",[...ft.encode(If.name)])]):null])},Ob=(ff,tf)=>{const If=Math.max(0,pe(Fe(ff),qe)+pe(ff.startTimestampOffset??0,qe)),bf=!Wf(tf)||!Wf(If),ef=bf?Eb:Lb;let Lf;if("video"===ff.type&&ff.track.metadata.transformationMatrix)Lf=ff.track.metadata.transformationMatrix;else if("video"===ff.type){const{rotation:tf,flip:If}=ff.track.metadata;Lf=((ff,tf,If)=>{const[bf,ef,,Lf,nf]=ff,Ef=Math.abs(bf)*tf+Math.abs(Lf)*If,af=Math.abs(ef)*tf+Math.abs(nf)*If;return xf(xf(Zf(-tf/2,-If/2),ff),Zf(Ef/2,af/2))})(xf(Gf(tf??0),[If?-1:1,0,0,0,1,0,0,0,1]),ff.info.width,ff.info.height)}else Lf=Nf;let nf=2;!1!==ff.track.metadata.disposition?.default&&(nf|=1);const Ef="video"===ff.type?0:"audio"===ff.type?1:"subtitle"===ff.type?2:dt(ff);return ob("tkhd",+bf,nf,[ef(tf),ef(tf),Lb(ff.track.id),Lb(0),ef(If),Array(8).fill(0),Ib(0),Ib(Ef),db("audio"===ff.type?1:0),Ib(0),ub(Lf),cb("video"===ff.type?ff.info.width:0),cb("video"===ff.type?ff.info.height:0)])},kb=ff=>{const tf=ff.startTimestampOffset;if(hf(null!==tf),tf>0){const If=pe(tf,qe),bf=pe(Fe(ff),qe),ef=!Wf(If)||!Wf(bf),Lf=ef?Eb:Lb,nf=ef?ab:nb;return Xb("edts",void 0,[ob("elst",ef?1:0,0,[Lb(2),Lf(If),nf(-1),cb(1),Lf(bf),nf(0),cb(1)])])}{const bf=pe(-tf,ff.timescale),ef=Math.max(0,pe(Fe(ff),qe)+pe(tf,qe)),Lf=!((If=bf)>=-(2**31)&&If<2**31)||!Wf(ef),nf=Lf?Eb:Lb,Ef=Lf?ab:nb;return Xb("edts",void 0,[ob("elst",Lf?1:0,0,[Lb(1),nf(ef),Ef(bf),cb(1)])])}var If},Kb=(ff,tf)=>Xb("mdia",void 0,[lb(ff,tf),Yb(!0,Bb[ff.type],Qb[ff.type]),Ab(ff)]),lb=(ff,tf)=>{const If=pe(Fe(ff),ff.timescale),bf=!Wf(tf)||!Wf(If),ef=bf?Eb:Lb;return ob("mdhd",+bf,0,[ef(tf),ef(tf),Lb(ff.timescale),ef(If),Ib(me(ff.track.metadata.languageCode??st)),Ib(0)])},Bb={video:"vide",audio:"soun",subtitle:"text"},Qb={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},Yb=function(ff,tf,If){let bf=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return ob("hdlr",0,0,[ff?zb("mhlr"):Lb(0),zb(tf),zb(bf),Lb(0),Lb(0),zb(If,!0)])},Ab=ff=>Xb("minf",void 0,[Sb[ff.type](),Vb(),Pb(ff)]),Sb={video:()=>ob("vmhd",0,1,[Ib(0),Ib(0),Ib(0),Ib(0)]),audio:()=>ob("smhd",0,0,[Ib(0),Ib(0)]),subtitle:()=>ob("nmhd",0,0)},Vb=()=>Xb("dinf",void 0,[jb()]),jb=()=>ob("dref",0,0,[Lb(1)],[Rb()]),Rb=()=>ob("url ",0,1),Pb=ff=>{const tf=ff.compositionTimeOffsetTable.length>1||ff.compositionTimeOffsetTable.some((ff=>0!==ff.sampleCompositionTimeOffset));return Xb("stbl",void 0,[yb(ff),Ie(ff),tf?Ee(ff):null,tf?ae(ff):null,ee(ff),Le(ff),ne(ff),be(ff)])},yb=ff=>{let tf;if("video"===ff.type)tf=mb(Se(ff.track.source._codec,ff.info.decoderConfig.codec),ff);else if("audio"===ff.type){const If=je(ff.track.source._codec,ff.info.decoderConfig.codec,ff.muxer.isQuickTime);hf(If),tf=Zb(If,ff)}else"subtitle"===ff.type&&(tf=te(Pe[ff.track.source._codec],ff));return hf(tf),ob("stsd",0,0,[Lb(1)],[tf])},mb=(ff,tf)=>Xb(ff,[Array(6).fill(0),Ib(1),Ib(0),Ib(0),Array(12).fill(0),Ib(tf.info.width),Ib(tf.info.height),Lb(4718592),Lb(4718592),Lb(0),Ib(1),tb(18),zb(yt),Array(13).fill(0),Ib(tf.info.hasAlphaChannel?32:24),bb(65535)],[Ve[tf.track.source._codec]?.(tf)??null,vb(tf),et(tf.info.decoderConfig.colorSpace)?null:Nb(tf),hb(tf)]),hb=ff=>0===ff.avgBitrate&&0===ff.maxBitrate?null:Xb("btrt",[Lb(0),Lb(ff.maxBitrate),Lb(ff.avgBitrate)]),vb=ff=>ff.info.pixelAspectRatio.num===ff.info.pixelAspectRatio.den?null:Xb("pasp",[Lb(ff.info.pixelAspectRatio.num),Lb(ff.info.pixelAspectRatio.den)]),Nb=ff=>{const tf=ff.info.decoderConfig.colorSpace;return Xb("colr",[zb(ff.muxer.isQuickTime?"nclc":"nclx"),Ib(null!=tf?.primaries?tt[tf.primaries]:2),Ib(null!=tf?.transfer?It[tf.transfer]:2),Ib(null!=tf?.matrix?bt[tf.matrix]:2),ff.muxer.isQuickTime?[]:tb((tf?.fullRange?1:0)<<7)])},Gb=ff=>{if(!ff.info.decoderConfig)return null;const tf=ff.info.decoderConfig,If=tf.codec.split("."),bf=Number(If[1]),ef=Number(If[2]),Lf=(Number(If[3])<<4)+((If[4]?Number(If[4]):1)<<1)+(If[8]?Number(If[8]):Number(tf.colorSpace?.fullRange??0)),nf=If[5]?Number(If[5]):tf.colorSpace?.primaries?tt[tf.colorSpace.primaries]:1,Ef=If[6]?Number(If[6]):tf.colorSpace?.transfer?It[tf.colorSpace.transfer]:1,af=If[7]?Number(If[7]):tf.colorSpace?.matrix?bt[tf.colorSpace.matrix]:1;return ob("vpcC",1,0,[tb(bf),tb(ef),tb(Lf),tb(nf),tb(Ef),tb(af),Ib(0)])},Zb=(ff,tf)=>{let If,bf=0,ef=16;const Lf=rI.includes(tf.track.source._codec);if(Lf){const ff=tf.track.source._codec,{sampleSize:If}=AI(ff);ef=8*If,ef>16&&(bf=1)}if(tf.muxer.isQuickTime&&(bf=1),0===bf)If=[Array(6).fill(0),Ib(1),Ib(bf),Ib(0),Lb(0),Ib(tf.info.numberOfChannels),Ib(ef),Ib(0),Ib(0),Ib(tf.info.sampleRate<65536?tf.info.sampleRate:0),Ib(0)];else{const ff=Lf?0:-2;If=[Array(6).fill(0),Ib(1),Ib(bf),Ib(0),Lb(0),Ib(tf.info.numberOfChannels),Ib(Math.min(ef,16)),bb(ff),Ib(0),Ib(tf.info.sampleRate<65536?tf.info.sampleRate:0),Ib(0),Lf?[Lb(1),Lb(ef/8),Lb(tf.info.numberOfChannels*ef/8)]:[Lb(0),Lb(0),Lb(0)],Lb(2)]}return Xb(ff,If,[Re(tf.track.source._codec,tf.muxer.isQuickTime)?.(tf)??null,hb(tf)])},xb=ff=>{let tf;switch(ff.track.source._codec){case"aac":tf=64;break;case"mp3":tf=107;break;case"vorbis":tf=221;break;default:throw new Error(`Unhandled audio codec: ${ff.track.source._codec}`)}let If=[...tb(tf),...tb(21),...eb(0),...Lb(ff.maxBitrate),...Lb(ff.avgBitrate)];if(ff.info.decoderConfig.description){const tf=pf(ff.info.decoderConfig.description);If=[...If,...tb(5),...Db(tf.byteLength),...tf]}return If=[...Ib(1),...tb(0),...tb(4),...Db(If.length),...If,...tb(6),...tb(1),...tb(2)],If=[...tb(3),...Db(If.length),...If],ob("esds",0,0,If)},ib=ff=>Xb("wave",void 0,[Mb(ff),Wb(ff),Xb("\\0\\0\\0\\0")]),Mb=ff=>Xb("frma",[zb(je(ff.track.source._codec,ff.info.decoderConfig.codec,ff.muxer.isQuickTime))]),Wb=ff=>{const{littleEndian:tf}=AI(ff.track.source._codec);return Xb("enda",[Ib(+tf)])},qb=ff=>{let tf=ff.info.numberOfChannels,If=3840,bf=ff.info.sampleRate,ef=0,Lf=0,nf=new Uint8Array(0);const Ef=ff.info.decoderConfig?.description;if(Ef){hf(Ef.byteLength>=18);const ff=pf(Ef),af=LI(ff);tf=af.outputChannelCount,If=af.preSkip,bf=af.inputSampleRate,ef=af.outputGain,Lf=af.channelMappingFamily,af.channelMappingTable&&(nf=af.channelMappingTable)}return Xb("dOps",[tb(0),tb(tf),Ib(If),Lb(bf),bb(ef),tb(Lf),...nf])},gb=ff=>{const tf=ff.info.decoderConfig?.description;hf(tf);const If=pf(tf);return ob("dfLa",0,0,[...If.subarray(4)])},pb=ff=>{const{littleEndian:tf,sampleSize:If}=AI(ff.track.source._codec);return ob("pcmC",0,0,[tb(+tf),tb(8*If)])},Fb=ff=>{hf(ff.info.primingPacket);const tf=(ff=>{if(ff.length<7)return null;if(11!==ff[0]||119!==ff[1])return null;const tf=new Kt(ff);tf.skipBits(16),tf.skipBits(16);const If=tf.readBits(2);if(3===If)return null;const bf=tf.readBits(6),ef=tf.readBits(5);if(ef>8)return null;const Lf=tf.readBits(3),nf=tf.readBits(3);return 0!==(1&nf)&&1!==nf&&tf.skipBits(2),0!==(4&nf)&&tf.skipBits(2),2===nf&&tf.skipBits(2),{fscod:If,bsid:ef,bsmod:Lf,acmod:nf,lfeon:tf.readBits(1),bitRateCode:Math.floor(bf/2)}})(ff.info.primingPacket.data);if(!tf)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const If=new Uint8Array(3),bf=new Kt(If);return bf.writeBits(2,tf.fscod),bf.writeBits(5,tf.bsid),bf.writeBits(3,tf.bsmod),bf.writeBits(3,tf.acmod),bf.writeBits(1,tf.lfeon),bf.writeBits(5,tf.bitRateCode),bf.writeBits(5,0),Xb("dac3",[...If])},Hb=ff=>{hf(ff.info.primingPacket);const tf=(ff=>{if(ff.length<6)return null;if(11!==ff[0]||119!==ff[1])return null;const tf=new Kt(ff);tf.skipBits(16);const If=tf.readBits(2);if(tf.skipBits(3),0!==If&&2!==If)return null;const bf=tf.readBits(11),ef=tf.readBits(2);let Lf,nf=0;3===ef?(nf=tf.readBits(2),Lf=3):Lf=tf.readBits(2);const Ef=tf.readBits(3),af=tf.readBits(1),df=tf.readBits(5);if(df<11||df>16)return null;const sf=EI[Lf];let Df;return Df=ef<3?Rt[ef]/1e3:Pt[nf]/1e3,{dataRate:Math.round((bf+1)*Df/(16*sf)),substreams:[{fscod:ef,fscod2:nf,bsid:df,bsmod:0,acmod:Ef,lfeon:af,numDepSub:0,chanLoc:0}]}})(ff.info.primingPacket.data);if(!tf)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let If=16;for(const nf of tf.substreams)If+=23,nf.numDepSub>0?If+=9:If+=1;const bf=Math.ceil(If/8),ef=new Uint8Array(bf),Lf=new Kt(ef);Lf.writeBits(13,tf.dataRate),Lf.writeBits(3,tf.substreams.length-1);for(const nf of tf.substreams)Lf.writeBits(2,nf.fscod),Lf.writeBits(5,nf.bsid),Lf.writeBits(1,0),Lf.writeBits(1,0),Lf.writeBits(3,nf.bsmod),Lf.writeBits(3,nf.acmod),Lf.writeBits(1,nf.lfeon),Lf.writeBits(3,0),Lf.writeBits(4,nf.numDepSub),nf.numDepSub>0?Lf.writeBits(9,nf.chanLoc):Lf.writeBits(1,0);return Xb("dec3",[...ef])},fe=ff=>{hf(ff.info.primingPacket);const tf=oI(ff.info.primingPacket.data);if(!tf)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Xb("ddts",[...UI(tf)])},te=(ff,tf)=>Xb(ff,[Array(6).fill(0),Ib(1)],[ye[tf.track.source._codec](tf),hb(tf)]),Ie=ff=>ob("stts",0,0,[Lb(ff.timeToSampleTable.length),ff.timeToSampleTable.map((ff=>[Lb(ff.sampleCount),Lb(ff.sampleDelta)]))]),be=ff=>{if(ff.samples.every((ff=>"key"===ff.type)))return null;const tf=[...ff.samples.entries()].filter((ff=>{let[,tf]=ff;return"key"===tf.type}));return ob("stss",0,0,[Lb(tf.length),tf.map((ff=>{let[tf]=ff;return Lb(tf+1)}))])},ee=ff=>ob("stsc",0,0,[Lb(ff.compactlyCodedChunkTable.length),ff.compactlyCodedChunkTable.map((ff=>[Lb(ff.firstChunk),Lb(ff.samplesPerChunk),Lb(1)]))]),Le=ff=>{if("audio"===ff.type&&ff.info.requiresPcmTransformation){const{sampleSize:tf}=AI(ff.track.source._codec);return ob("stsz",0,0,[Lb(tf*ff.info.numberOfChannels),Lb(ff.samples.reduce(((tf,If)=>tf+pe(If.duration,ff.timescale)),0))])}return ob("stsz",0,0,[Lb(0),Lb(ff.samples.length),ff.samples.map((ff=>Lb(ff.size)))])},ne=ff=>ff.finalizedChunks.length>0&&Mf(ff.finalizedChunks).offset>=2**32?ob("co64",0,0,[Lb(ff.finalizedChunks.length),ff.finalizedChunks.map((ff=>Eb(ff.offset)))]):ob("stco",0,0,[Lb(ff.finalizedChunks.length),ff.finalizedChunks.map((ff=>Lb(ff.offset)))]),Ee=ff=>ob("ctts",1,0,[Lb(ff.compositionTimeOffsetTable.length),ff.compositionTimeOffsetTable.map((ff=>[Lb(ff.sampleCount),nb(ff.sampleCompositionTimeOffset)]))]),ae=ff=>{let tf=1/0,If=-1/0,bf=1/0,ef=-1/0;hf(ff.compositionTimeOffsetTable.length>0),hf(ff.samples.length>0);for(let nf=0;nf<ff.compositionTimeOffsetTable.length;nf++){const bf=ff.compositionTimeOffsetTable[nf];tf=Math.min(tf,bf.sampleCompositionTimeOffset),If=Math.max(If,bf.sampleCompositionTimeOffset)}for(let nf=0;nf<ff.samples.length;nf++){const tf=ff.samples[nf];bf=Math.min(bf,pe(tf.timestamp,ff.timescale)),ef=Math.max(ef,pe(tf.timestamp+tf.duration,ff.timescale))}const Lf=Math.max(-tf,0);return ef>=2**31?null:ob("cslg",0,0,[nb(Lf),nb(tf),nb(If),nb(bf),nb(ef)])},de=ff=>Xb("mvex",void 0,ff.map(ce)),ce=ff=>ob("trex",0,0,[Lb(ff.track.id),Lb(1),Lb(0),Lb(0),Lb(0)]),se=(ff,tf)=>Xb("moof",void 0,[De(ff),...tf.map(ue)]),De=ff=>ob("mfhd",0,0,[Lb(ff)]),ze=ff=>{let tf=0,If=0;const bf="delta"===ff.type;return If|=+bf,tf|=bf?1:2,tf<<24|If<<16},ue=ff=>Xb("traf",void 0,[Xe(ff),oe(ff),Ce(ff)]),Xe=ff=>{hf(ff.currentChunk);let tf=0;tf|=8,tf|=16,tf|=32,tf|=131072;const If=ff.currentChunk.samples[1]??ff.currentChunk.samples[0],bf={duration:If.timescaleUnitsToNextSample,size:If.size,flags:ze(If)};return ob("tfhd",0,131128,[Lb(ff.track.id),Lb(bf.duration),Lb(bf.size),Lb(bf.flags)])},oe=ff=>(hf(ff.currentChunk),ob("tfdt",1,0,[Eb(pe(ff.currentChunk.startTimestamp,ff.timescale))])),Ce=ff=>{hf(ff.currentChunk);const tf=ff.currentChunk.samples.map((ff=>ff.timescaleUnitsToNextSample)),If=ff.currentChunk.samples.map((ff=>ff.size)),bf=ff.currentChunk.samples.map(ze),ef=ff.currentChunk.samples.map((tf=>pe(tf.timestamp-tf.decodeTimestamp,ff.timescale))),Lf=new Set(tf),nf=new Set(If),Ef=new Set(bf),af=new Set(ef),df=2===Ef.size&&bf[0]!==bf[1],sf=Lf.size>1,Df=nf.size>1,zf=!df&&Ef.size>1,uf=af.size>1||[...af].some((ff=>0!==ff));let Xf=0;return Xf|=1,Xf|=4*+df,Xf|=256*+sf,Xf|=512*+Df,Xf|=1024*+zf,Xf|=2048*+uf,ob("trun",1,Xf,[Lb(ff.currentChunk.samples.length),Lb(ff.currentChunk.offset-ff.currentChunk.moofOffset||0),df?Lb(bf[0]):[],ff.currentChunk.samples.map(((ff,Lf)=>[sf?Lb(tf[Lf]):[],Df?Lb(If[Lf]):[],zf?Lb(bf[Lf]):[],uf?nb(ef[Lf]):[]]))])},we=ff=>ob("tfra",1,0,[Lb(ff.track.id),Lb(63),Lb(ff.finalizedChunks.length),ff.finalizedChunks.map((tf=>[Eb(pe(tf.samples[0].timestamp,ff.timescale)),Eb(tf.moofOffset),Lb(tf.trafIndex+1),Lb(1),Lb(1)]))]),Ue=()=>ob("mfro",0,0,[Lb(0)]),Je=()=>Xb("vtte"),re=(ff,tf,If,bf,ef)=>Xb("vttc",void 0,[null!==ef?Xb("vsid",[nb(ef)]):null,null!==If?Xb("iden",[...ft.encode(If)]):null,null!==tf?Xb("ctim",[...ft.encode(pI(tf))]):null,null!==bf?Xb("sttg",[...ft.encode(bf)]):null,Xb("payl",[...ft.encode(ff)])]),Te=ff=>Xb("vtta",[...ft.encode(ff)]),Oe=ff=>{const tf=[],If=ff.format._options.metadataFormat??"auto",bf=ff.output._metadataTags;if("mdir"===If||"auto"===If&&!ff.isQuickTime){const ff=Qe(bf);ff&&tf.push(ff)}else if("mdta"===If){const ff=Ye(bf);ff&&tf.push(ff)}else("udta"===If||"auto"===If&&ff.isQuickTime)&&ke(tf,ff.output._metadataTags);return 0===tf.length?null:Xb("udta",void 0,tf)},ke=(ff,tf)=>{for(const{key:If,value:bf}of Ct(tf))switch(If){case"title":ff.push(Ke("\\xa9nam",bf));break;case"description":ff.push(Ke("\\xa9des",bf));break;case"artist":ff.push(Ke("\\xa9ART",bf));break;case"album":ff.push(Ke("\\xa9alb",bf));break;case"albumArtist":ff.push(Ke("albr",bf));break;case"genre":ff.push(Ke("\\xa9gen",bf));break;case"date":ff.push(Ke("\\xa9day",bf.toISOString().slice(0,10)));break;case"comment":ff.push(Ke("\\xa9cmt",bf));break;case"lyrics":ff.push(Ke("\\xa9lyr",bf));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:dt(If)}if(tf.raw)for(const If in tf.raw){const bf=tf.raw[If];null==bf||4!==If.length||ff.some((ff=>ff.type===If))||("string"===typeof bf?ff.push(Ke(If,bf)):bf instanceof Uint8Array&&ff.push(Xb(If,Array.from(bf))))}},Ke=(ff,tf)=>{const If=ft.encode(tf);return Xb(ff,[Ib(If.length),Ib(me("und")),Array.from(If)])},le={"image/jpeg":13,"image/png":14,"image/bmp":27},Be=(ff,tf)=>{const If=[];for(const{key:bf,value:ef}of Ct(ff))switch(bf){case"title":If.push({key:tf?"title":"\\xa9nam",value:Ae(ef)});break;case"description":If.push({key:tf?"description":"\\xa9des",value:Ae(ef)});break;case"artist":If.push({key:tf?"artist":"\\xa9ART",value:Ae(ef)});break;case"album":If.push({key:tf?"album":"\\xa9alb",value:Ae(ef)});break;case"albumArtist":If.push({key:tf?"album_artist":"aART",value:Ae(ef)});break;case"comment":If.push({key:tf?"comment":"\\xa9cmt",value:Ae(ef)});break;case"genre":If.push({key:tf?"genre":"\\xa9gen",value:Ae(ef)});break;case"beatsPerMinute":tf||If.push({key:"tmpo",value:Xb("data",[Lb(21),Lb(0),Ib(ef)])});break;case"lyrics":If.push({key:tf?"lyrics":"\\xa9lyr",value:Ae(ef)});break;case"date":If.push({key:tf?"date":"\\xa9day",value:Ae(ef.toISOString().slice(0,10))});break;case"images":for(const ff of ef)"coverFront"===ff.kind&&If.push({key:"covr",value:Xb("data",[Lb(le[ff.mimeType]??0),Lb(0),Array.from(ff.data)])});break;case"trackNumber":if(tf){const tf=void 0!==ff.tracksTotal?`${ef}/${ff.tracksTotal}`:ef.toString();If.push({key:"track",value:Ae(tf)})}else If.push({key:"trkn",value:Xb("data",[Lb(0),Lb(0),Ib(0),Ib(ef),Ib(ff.tracksTotal??0),Ib(0)])});break;case"discNumber":tf||If.push({key:"disc",value:Xb("data",[Lb(0),Lb(0),Ib(0),Ib(ef),Ib(ff.discsTotal??0),Ib(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:dt(bf)}if(ff.raw)for(const bf in ff.raw){const ef=ff.raw[bf];null==ef||!tf&&4!==bf.length||If.some((ff=>ff.key===bf))||("string"===typeof ef?If.push({key:bf,value:Ae(ef)}):ef instanceof Uint8Array?If.push({key:bf,value:Xb("data",[Lb(0),Lb(0),Array.from(ef)])}):ef instanceof Ot&&If.push({key:bf,value:Xb("data",[Lb(le[ef.mimeType]??0),Lb(0),Array.from(ef.data)])}))}return If},Qe=ff=>{const tf=Be(ff,!1);return 0===tf.length?null:ob("meta",0,0,void 0,[Yb(!1,"mdir","","appl"),Xb("ilst",void 0,tf.map((ff=>Xb(ff.key,void 0,[ff.value]))))])},Ye=ff=>{const tf=Be(ff,!0);return 0===tf.length?null:Xb("meta",void 0,[Yb(!1,"mdta",""),ob("keys",0,0,[Lb(tf.length)],tf.map((ff=>Xb("mdta",[...ft.encode(ff.key)])))),Xb("ilst",void 0,tf.map(((ff,tf)=>{const If=String.fromCharCode(...Lb(tf+1));return Xb(If,void 0,[ff.value])})))])},Ae=ff=>Xb("data",[Lb(1),Lb(0),...ft.encode(ff)]),Se=(ff,tf)=>{switch(ff){case"avc":return tf.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return tf}},Ve={avc:ff=>ff.info.decoderConfig&&Xb("avcC",[...pf(ff.info.decoderConfig.description)]),hevc:ff=>ff.info.decoderConfig&&Xb("hvcC",[...pf(ff.info.decoderConfig.description)]),vp8:Gb,vp9:Gb,av1:ff=>Xb("av1C",QI(ff.info.decoderConfig.codec)),prores:null},je=(ff,tf,If)=>{switch(ff){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return tf}if(If)switch(ff){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(ff){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},Re=(ff,tf)=>{switch(ff){case"aac":case"mp3":case"vorbis":return xb;case"opus":return qb;case"flac":return gb;case"ac3":return Fb;case"eac3":return Hb;case"dts":return fe}if(tf)switch(ff){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return ib}else switch(ff){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return pb}return null},Pe={webvtt:"wvtt"},ye={webvtt:ff=>Xb("vttC",[...ft.encode(ff.info.config.description)])},me=ff=>{hf(3===ff.length);let tf=0;for(let If=0;If<3;If++)tf<<=5,tf+=ff.charCodeAt(If)-96;return tf};class he{constructor(ff,tf){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,ff._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=ff,ff._setMonotonicity(tf),ff._writerAcquired=!0}start(){hf(!this.started),this.target._start(),this.started=!0}write(ff){hf(this.started&&!this.finalized),this.maybeTrackWrites(ff),this.target._write(ff,this.pos),this.pos+=ff.byteLength}seek(ff){this.pos=ff}getPos(){return this.pos}async flush(){return hf(this.started&&!this.finalized),this.target._flush()}async finalize(){hf(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(ff){if(!this.trackedWrites)return;let tf=this.getPos();if(tf<this.trackedStart){if(tf+ff.byteLength<=this.trackedStart)return;ff=ff.subarray(this.trackedStart-tf),tf=0}const If=tf+ff.byteLength-this.trackedStart;let bf=this.trackedWrites.byteLength;for(;bf<If;)bf*=2;if(bf!==this.trackedWrites.byteLength){const ff=new Uint8Array(bf);ff.set(this.trackedWrites,0),this.trackedWrites=ff}this.trackedWrites.set(ff,tf-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,tf+ff.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const ff={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,ff}}If(8);class ve extends rt{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(ff){!1!==this._monotonicity&&(this._monotonicity=ff)}_dispatchWrite(ff,tf){this.onwrite?.(ff,tf),this._emit("write",{start:ff,end:tf})}slice(ff){if(!Number.isInteger(ff)||ff<0)throw new TypeError("offset must be a non-negative integer.");return new ie(this,ff)}}const Ne=65536,Ge=2**32;class Ze extends ve{constructor(){let ff=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!ff||"object"!==typeof ff)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==ff.onFinalize&&"function"!==typeof ff.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=ff,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Ne,{maxByteLength:Ge})}catch{this._buffer=new ArrayBuffer(Ne),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Ne);this._bytes=new Uint8Array(this._buffer)}_ensureSize(ff){let tf=this._buffer.byteLength;for(;tf<ff;)tf*=2;if(tf!==this._buffer.byteLength){if(tf>Ge)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(tf);else{const ff=new ArrayBuffer(tf),If=new Uint8Array(ff);If.set(this._bytes,0),this._buffer=ff,this._bytes=If}}}_start(){}_write(ff,tf){this._ensureSize(tf+ff.byteLength),this._bytes.set(ff,tf),this._maxPos=Math.max(this._maxPos,tf+ff.byteLength),this._dispatchWrite(tf,tf+ff.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(ff,tf){return this._bytes.slice(ff,tf)}}class xe extends ve{_start(){}_write(ff,tf){this._dispatchWrite(tf,tf+ff.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class ie extends ve{constructor(ff,tf){super(),this._baseTarget=ff,this._offset=tf}_start(){}_write(ff,tf){this._baseTarget._write(ff,this._offset+tf),this._dispatchWrite(tf,tf+ff.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(ff){super._setMonotonicity(ff),this._baseTarget._setMonotonicity(ff)}}class Me{constructor(ff,tf){if(this.rootPath=ff,this.getTarget=tf,"string"!==typeof ff)throw new TypeError("rootPath must be a string.");if("function"!==typeof tf)throw new TypeError("getTarget must be a function.")}}const We=ff=>{const tf=ff.filePos,If=iI(ff,9),bf=new Kt(If);if(4095!==bf.readBits(12))return null;bf.skipBits(1);if(0!==bf.readBits(2))return null;const ef=bf.readBits(1),Lf=bf.readBits(2)+1,nf=bf.readBits(4);if(15===nf)return null;bf.skipBits(1);const Ef=bf.readBits(3);if(0===Ef)throw new Error("ADTS frames with channel configuration 0 are not supported.");bf.skipBits(1),bf.skipBits(1),bf.skipBits(1),bf.skipBits(1);const af=bf.readBits(13);bf.skipBits(11);const df=bf.readBits(2)+1;if(1!==df)throw new Error("ADTS frames with more than one AAC frame are not supported.");let sf=null;return 1===ef?ff.filePos-=2:sf=bf.readBits(16),{objectType:Lf,samplingFrequencyIndex:nf,channelConfiguration:Ef,frameLength:af,numberOfAacFrames:df,crcCheck:sf,startPos:tf}},qe=57600,ge=ff=>{const tf={},If=ff.track;return void 0!==If.metadata.name&&(tf.name=If.metadata.name),tf},pe=function(ff,tf){const If=ff*tf;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(If):If},Fe=ff=>{if(0===ff.samples.length)return 0;let tf=1/0,If=-1/0;for(let bf=0;bf<ff.samples.length;bf++){const ef=ff.samples[bf];ef.timestamp<tf&&(tf=ef.timestamp),ef.timestamp+ef.duration>If&&(If=ef.timestamp+ef.duration)}return tf===1/0?0:If-tf};class He extends qI{constructor(ff,tf){super(ff),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new Ze,this.auxWriter=new he(this.auxTarget,!1),this.auxBoxWriter=new FI(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=Et(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=tf,this.formatOptions={...tf._options},this.isQuickTime=tf instanceof TL,this.isCmaf=tf instanceof rL,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(tf instanceof rL?1/0:1),this.auxWriter.start()}async start(){const ff=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((ff=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:ff instanceof Ze)),this.boxWriter=new FI(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof Ze&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const ff=await this.output._getInitTarget(),tf=new he(ff,!0);tf.start(),this.initWriter=tf,this.initBoxWriter=new FI(tf)}const tf=this.output.tracks.some((ff=>ff.isVideoTrack()&&"avc"===ff.source._codec));{const ff=this.initBoxWriter??this.boxWriter;if(hf(ff),this.formatOptions.onFtyp&&ff.writer.startTrackingWrites(),ff.writeBox((ff=>{const tf=512;return ff.isQuickTime?Xb("ftyp",[zb("qt  "),Lb(tf),zb("qt  ")]):ff.fragmented?ff.cmaf?Xb("ftyp",[zb("iso5"),Lb(tf),zb("iso5"),zb("iso6"),zb("mp41"),zb("cmfc"),zb("dash")]):Xb("ftyp",[zb("iso5"),Lb(tf),zb("iso5"),zb("iso6"),zb("mp41")]):Xb("ftyp",[zb("isom"),Lb(tf),zb("isom"),ff.holdsAvc?zb("avc1"):[],zb("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:tf,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:tf,start:If}=ff.writer.stopTrackingWrites();this.formatOptions.onFtyp(tf,If)}this.ftypSize=ff.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const If of this.output.tracks)if(void 0===If.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(hf(this.writer),hf(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Ub(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const If of this.output.tracks)If.isVideoTrack()&&If.metadata.decoderConfig?this.getVideoTrackData(If,If.metadata.primingPacket??null,{decoderConfig:If.metadata.decoderConfig}):If.isAudioTrack()&&If.metadata.decoderConfig&&this.getAudioTrackData(If,If.metadata.primingPacket??null,{decoderConfig:If.metadata.decoderConfig});ff()}allTracksAreKnown(){for(const ff of this.output.tracks)if(!ff.source._closed&&!this.trackDatas.some((tf=>tf.track===ff)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const ff=this.trackDatas.map((ff=>{if("video"===ff.type)return ff.info.decoderConfig.codec;if("audio"===ff.type)return ff.info.decoderConfig.codec;return{webvtt:"wvtt"}[ff.track.source._codec]}));return(ff=>{let tf=(ff.hasVideo?"video/":ff.hasAudio?"audio/":"application/")+(ff.isQuickTime?"quicktime":"mp4");ff.codecStrings.length>0&&(tf+=`; codecs="${[...new Set(ff.codecStrings)].join(", ")}"`);return tf})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((ff=>"video"===ff.type)),hasAudio:this.trackDatas.some((ff=>"audio"===ff.type)),codecStrings:ff})}getVideoTrackData(ff,tf,If){const bf=this.trackDatas.find((tf=>tf.track===ff));if(bf)return bf;mI(If,ff.source._codec),hf(If),hf(If.decoderConfig);const ef={...If.decoderConfig};hf(void 0!==ef.codedWidth),hf(void 0!==ef.codedHeight);let Lf=!1;if("avc"!==ff.source._codec||ef.description){if("hevc"===ff.source._codec&&!ef.description){if(!tf)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const ff=gt(tf.data);if(!ff)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");ef.description=(ff=>{const tf=[];tf.push(ff.configurationVersion),tf.push((3&ff.generalProfileSpace)<<6|(1&ff.generalTierFlag)<<5|31&ff.generalProfileIdc),tf.push(ff.generalProfileCompatibilityFlags>>>24&255),tf.push(ff.generalProfileCompatibilityFlags>>>16&255),tf.push(ff.generalProfileCompatibilityFlags>>>8&255),tf.push(255&ff.generalProfileCompatibilityFlags),tf.push(...ff.generalConstraintIndicatorFlags),tf.push(255&ff.generalLevelIdc),tf.push(240|ff.minSpatialSegmentationIdc>>8&15),tf.push(255&ff.minSpatialSegmentationIdc),tf.push(252|3&ff.parallelismType),tf.push(252|3&ff.chromaFormatIdc),tf.push(248|7&ff.bitDepthLumaMinus8),tf.push(248|7&ff.bitDepthChromaMinus8),tf.push(ff.avgFrameRate>>8&255),tf.push(255&ff.avgFrameRate),tf.push((3&ff.constantFrameRate)<<6|(7&ff.numTemporalLayers)<<3|(1&ff.temporalIdNested)<<2|3&ff.lengthSizeMinusOne),tf.push(255&ff.arrays.length);for(const If of ff.arrays){tf.push((1&If.arrayCompleteness)<<7|63&If.nalUnitType),tf.push(If.nalUnits.length>>8&255),tf.push(255&If.nalUnits.length);for(const ff of If.nalUnits){tf.push(ff.length>>8&255),tf.push(255&ff.length);for(let If=0;If<ff.length;If++)tf.push(ff[If])}}return new Uint8Array(tf)})(ff),Lf=!0}}else{if(!tf)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const ff=xt(tf.data);if(!ff)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");ef.description=(ff=>{const tf=[];tf.push(ff.configurationVersion),tf.push(ff.avcProfileIndication),tf.push(ff.profileCompatibility),tf.push(ff.avcLevelIndication),tf.push(252|3&ff.lengthSizeMinusOne),tf.push(224|31&ff.sequenceParameterSets.length);for(const If of ff.sequenceParameterSets){const ff=If.byteLength;tf.push(ff>>8),tf.push(255&ff);for(let bf=0;bf<ff;bf++)tf.push(If[bf])}tf.push(ff.pictureParameterSets.length);for(const If of ff.pictureParameterSets){const ff=If.byteLength;tf.push(ff>>8),tf.push(255&ff);for(let bf=0;bf<ff;bf++)tf.push(If[bf])}if((100===ff.avcProfileIndication||110===ff.avcProfileIndication||122===ff.avcProfileIndication||144===ff.avcProfileIndication)&&null!==ff.chromaFormat){hf(null!==ff.bitDepthLumaMinus8),hf(null!==ff.bitDepthChromaMinus8),hf(null!==ff.sequenceParameterSetExt),tf.push(252|3&ff.chromaFormat),tf.push(248|7&ff.bitDepthLumaMinus8),tf.push(248|7&ff.bitDepthChromaMinus8),tf.push(ff.sequenceParameterSetExt.length);for(const If of ff.sequenceParameterSetExt){const ff=If.byteLength;tf.push(ff>>8),tf.push(255&ff);for(let bf=0;bf<ff;bf++)tf.push(If[bf])}}return new Uint8Array(tf)})(ff),Lf=!0}const nf=((ff,tf)=>{const If=ff<0?-1:1;let bf=0,ef=1,Lf=1,nf=0,Ef=ff=Math.abs(ff);for(;;){const ff=Math.floor(Ef),af=ff*Lf+bf,df=ff*nf+ef;if(df>tf)return{num:If*Lf,den:nf};if(bf=Lf,ef=nf,Lf=af,nf=df,Ef=1/(Ef-ff),!isFinite(Ef))break}return{num:If*Lf,den:nf}})(1/(ff.metadata.frameRate??qe),1e6).den,Ef=ef.displayAspectWidth,af=ef.displayAspectHeight,df=void 0===Ef||void 0===af?{num:1,den:1}:Ut({num:Ef*ef.codedHeight,den:af*ef.codedWidth}),sf="ap4h"===ef.codec||"ap4x"===ef.codec,Df={muxer:this,track:ff,type:"video",info:{width:ef.codedWidth,height:ef.codedHeight,pixelAspectRatio:df,decoderConfig:ef,requiresAnnexBTransformation:Lf,hasAlphaChannel:sf},timescale:nf,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ff.source._nominalBitrate??ff.metadata.averageBitrate??0,maxBitrate:ff.source._nominalBitrate??ff.metadata.bitrate??0};return this.trackDatas.push(Df),this.trackDatas.sort(((ff,tf)=>ff.track.id-tf.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Df}getAudioTrackData(ff,tf,If){const bf=this.trackDatas.find((tf=>tf.track===ff));if(bf)return bf;vI(If,ff.source._codec),hf(If),hf(If.decoderConfig);const ef={...If.decoderConfig};let Lf=!1;if("aac"===ff.source._codec&&!ef.description){if(!tf)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const ff=We(ZI.tempFromBytes(tf.data));if(!ff)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const If=lt[ff.samplingFrequencyIndex],bf=Bt[ff.channelConfiguration];if(void 0===If||void 0===bf)throw new Error("Invalid ADTS frame header.");ef.description=Qt({objectType:ff.objectType,outputSampleRate:If,outputNumberOfChannels:bf}),Lf=!0}if(!tf){if("ac3"===ff.source._codec||"eac3"===ff.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===ff.source._codec)throw new Error("DTS requires a priming packet.")}const nf={muxer:this,track:ff,type:"audio",info:{numberOfChannels:If.decoderConfig.numberOfChannels,sampleRate:If.decoderConfig.sampleRate,decoderConfig:ef,requiresPcmTransformation:!this.isFragmented&&rI.includes(ff.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:Lf,primingPacket:tf},timescale:ef.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ff.source._nominalBitrate??ff.metadata.averageBitrate??0,maxBitrate:ff.source._nominalBitrate??ff.metadata.bitrate??0};return this.trackDatas.push(nf),this.trackDatas.sort(((ff,tf)=>ff.track.id-tf.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),nf}getSubtitleTrackData(ff,tf){const If=this.trackDatas.find((tf=>tf.track===ff));if(If)return If;NI(tf),hf(tf),hf(tf.config);const bf={muxer:this,track:ff,type:"subtitle",info:{config:tf.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ff.source._nominalBitrate??ff.metadata.averageBitrate??0,maxBitrate:ff.source._nominalBitrate??ff.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(bf),this.trackDatas.sort(((ff,tf)=>ff.track.id-tf.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),bf}async addEncodedVideoPacket(ff,tf,If){const bf=await this.mutex.acquire();try{const bf=this.getVideoTrackData(ff,tf,If);let ef=tf.data;if(bf.info.requiresAnnexBTransformation){const ff=[...vt(ef)].map((ff=>ef.subarray(ff.offset,ff.offset+ff.length)));if(0===ff.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");ef=Zt(ff,4)}this.validateTimestamp(bf.track,tf.timestamp,"key"===tf.type);const Lf=this.createSampleForTrack(bf,ef,tf.timestamp,tf.duration,tf.type);await this.registerSample(bf,Lf)}finally{bf()}}async addEncodedAudioPacket(ff,tf,If){const bf=await this.mutex.acquire();try{const bf=this.getAudioTrackData(ff,tf,If);let ef=tf.data;if(bf.info.requiresAdtsStripping){const ff=We(ZI.tempFromBytes(ef));if(!ff)throw new Error("Expected ADTS frame, didn\'t get one.");const tf=null===ff.crcCheck?7:9;ef=ef.subarray(tf)}this.validateTimestamp(bf.track,tf.timestamp,"key"===tf.type);let Lf=tf.timestamp,nf=tf.duration;if(bf.info.requiresPcmTransformation){const ff=AI(bf.info.decoderConfig.codec).sampleSize*bf.info.numberOfChannels;if(nf=ef.byteLength/ff/bf.info.sampleRate,null!==bf.info.expectedNextPcmPacketTimestamp){const ff=Lf-bf.info.expectedNextPcmPacketTimestamp;if(ff<.01)Lf=bf.info.expectedNextPcmPacketTimestamp;else{const tf=await this.padWithSilence(bf,bf.info.expectedNextPcmPacketTimestamp,ff);Lf=bf.info.expectedNextPcmPacketTimestamp+tf}}bf.info.expectedNextPcmPacketTimestamp=Lf+nf}const Ef=this.createSampleForTrack(bf,ef,Lf,nf,tf.type);await this.registerSample(bf,Ef)}finally{bf()}}async padWithSilence(ff,tf,If){const bf=pe(If,ff.timescale);if(If=bf/ff.timescale,bf>0){const{sampleSize:ef,silentValue:Lf}=AI(ff.info.decoderConfig.codec),nf=bf*ff.info.numberOfChannels,Ef=new Uint8Array(ef*nf).fill(Lf),af=this.createSampleForTrack(ff,new Uint8Array(Ef.buffer),tf,If,"key");await this.registerSample(ff,af)}return If}async addSubtitleCue(ff,tf,If){const bf=await this.mutex.acquire();try{const bf=this.getSubtitleTrackData(ff,If);this.validateTimestamp(bf.track,tf.timestamp,!0),"webvtt"===ff.source._codec&&(bf.cueQueue.push(tf),await this.processWebVTTCues(bf,tf.timestamp))}finally{bf()}}async processWebVTTCues(ff,tf){for(;ff.cueQueue.length>0;){ff.lastCueEndTimestamp??=Math.min(0,ff.cueQueue[0].timestamp);const If=new Set([]);for(const af of ff.cueQueue)hf(af.timestamp<=tf),hf(ff.lastCueEndTimestamp<=af.timestamp+af.duration),If.add(Math.max(af.timestamp,ff.lastCueEndTimestamp)),If.add(af.timestamp+af.duration);const bf=[...If].sort(((ff,tf)=>ff-tf)),ef=bf[0],Lf=bf[1]??ef;if(tf<Lf)break;if(ff.lastCueEndTimestamp<ef){this.auxWriter.seek(0);const tf=Je();this.auxBoxWriter.writeBox(tf);const If=this.auxTarget._getSlice(0,this.auxWriter.getPos()),bf=this.createSampleForTrack(ff,If,ff.lastCueEndTimestamp,ef-ff.lastCueEndTimestamp,"key");await this.registerSample(ff,bf),ff.lastCueEndTimestamp=ef}this.auxWriter.seek(0);for(let tf=0;tf<ff.cueQueue.length;tf++){const If=ff.cueQueue[tf];if(If.timestamp>=Lf)break;gI.lastIndex=0;const bf=gI.test(If.text),nf=If.timestamp+If.duration;let Ef=ff.cueToSourceId.get(If);if(void 0===Ef&&Lf<nf&&(Ef=ff.nextSourceId++,ff.cueToSourceId.set(If,Ef)),If.notes){const ff=Te(If.notes);this.auxBoxWriter.writeBox(ff)}const af=re(If.text,bf?ef:null,If.identifier??null,If.settings??null,Ef??null);this.auxBoxWriter.writeBox(af),nf===Lf&&ff.cueQueue.splice(tf--,1)}const nf=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Ef=this.createSampleForTrack(ff,nf,ef,Lf-ef,"key");await this.registerSample(ff,Ef),ff.lastCueEndTimestamp=Lf}}createSampleForTrack(ff,tf,If,bf,ef){return{timestamp:If,decodeTimestamp:If,duration:bf,data:tf,size:tf.byteLength,type:ef,timescaleUnitsToNextSample:pe(bf,ff.timescale)}}processTimestamps(ff,tf){if(0===ff.timestampProcessingQueue.length)return;if("audio"===ff.type&&ff.info.requiresPcmTransformation){hf(!this.isFragmented),ff.startTimestampOffset??=ff.timestampProcessingQueue[0].timestamp;let tf=0;for(let If=0;If<ff.timestampProcessingQueue.length;If++){const bf=ff.timestampProcessingQueue[If];tf+=pe(bf.duration,ff.timescale)}if(0===ff.timeToSampleTable.length)ff.timeToSampleTable.push({sampleCount:tf,sampleDelta:1});else{Mf(ff.timeToSampleTable).sampleCount+=tf}return void(ff.timestampProcessingQueue.length=0)}const If=ff.timestampProcessingQueue.map((ff=>ff.timestamp)).sort(((ff,tf)=>ff-tf));this.isFragmented?ff.startTimestampOffset??=Math.min(If[0],0):ff.startTimestampOffset??=If[0];for(let bf=0;bf<ff.timestampProcessingQueue.length;bf++){const tf=ff.timestampProcessingQueue[bf];tf.decodeTimestamp=If[bf];const ef=pe(tf.timestamp-tf.decodeTimestamp,ff.timescale),Lf=pe(tf.duration,ff.timescale);if(null!==ff.lastTimescaleUnits){hf(ff.lastSample);const If=pe(tf.decodeTimestamp,ff.timescale,!1),bf=Math.round(If-ff.lastTimescaleUnits);if(hf(bf>=0),ff.lastTimescaleUnits+=bf,ff.lastSample.timescaleUnitsToNextSample=bf,!this.isFragmented){let tf=Mf(ff.timeToSampleTable);if(hf(tf),1===tf.sampleCount){tf.sampleDelta=bf;const If=ff.timeToSampleTable[ff.timeToSampleTable.length-2];If&&If.sampleDelta===bf&&(If.sampleCount++,ff.timeToSampleTable.pop(),tf=If)}else tf.sampleDelta!==bf&&(tf.sampleCount--,ff.timeToSampleTable.push(tf={sampleCount:1,sampleDelta:bf}));tf.sampleDelta===Lf?tf.sampleCount++:ff.timeToSampleTable.push({sampleCount:1,sampleDelta:Lf});const If=Mf(ff.compositionTimeOffsetTable);hf(If),If.sampleCompositionTimeOffset===ef?If.sampleCount++:ff.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:ef})}}else ff.lastTimescaleUnits=pe(tf.decodeTimestamp,ff.timescale,!1),this.isFragmented||(ff.timeToSampleTable.push({sampleCount:1,sampleDelta:Lf}),ff.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:ef}));ff.lastSample=tf}if(ff.timestampProcessingQueue.length=0,hf(ff.lastSample),hf(null!==ff.lastTimescaleUnits),void 0!==tf&&0===ff.lastSample.timescaleUnitsToNextSample){hf("key"===tf.type);const If=pe(tf.timestamp,ff.timescale,!1),bf=Math.round(If-ff.lastTimescaleUnits);ff.lastSample.timescaleUnitsToNextSample=bf}}async registerSample(ff,tf){"key"===tf.type&&this.processTimestamps(ff,tf),ff.timestampProcessingQueue.push(tf),this.isFragmented?(ff.sampleQueue.push(tf),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(ff,tf):await this.addSampleToTrack(ff,tf)}async addSampleToTrack(ff,tf){if(!this.isFragmented&&(ff.samples.push(tf),"reserve"===this.fastStart)){const tf=ff.track.metadata.maximumPacketCount;if(hf(void 0!==tf),ff.samples.length>tf)throw new Error(`Track #${ff.track.id} has already reached the maximum packet count (${tf}). Either add less packets or increase the maximum packet count.`)}let If=!1;if(ff.currentChunk){ff.currentChunk.startTimestamp=Math.min(ff.currentChunk.startTimestamp,tf.timestamp);const bf=tf.timestamp-ff.currentChunk.startTimestamp;if(this.isFragmented){const ef=this.trackDatas.every((If=>{if(ff===If)return"key"===tf.type;const bf=If.sampleQueue[0];return bf?"key"===bf.type:If.closed}));bf>=this.minimumFragmentDuration&&ef&&tf.timestamp>this.maxWrittenTimestamp&&(If=!0,await this.finalizeFragment())}else If=bf>=.5}else If=!0;If&&(ff.currentChunk&&await this.finalizeCurrentChunk(ff),ff.currentChunk={startTimestamp:tf.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),hf(ff.currentChunk),ff.currentChunk.samples.push(tf),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,tf.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,tf.timestamp+tf.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,tf.timestamp))}async finalizeCurrentChunk(ff){if(hf(!this.isFragmented),hf(this.writer),!ff.currentChunk)return;ff.finalizedChunks.push(ff.currentChunk),this.finalizedChunks.push(ff.currentChunk);let tf=ff.currentChunk.samples.length;if("audio"===ff.type&&ff.info.requiresPcmTransformation&&(tf=ff.currentChunk.samples.reduce(((tf,If)=>tf+pe(If.duration,ff.timescale)),0)),0!==ff.compactlyCodedChunkTable.length&&Mf(ff.compactlyCodedChunkTable).samplesPerChunk===tf||ff.compactlyCodedChunkTable.push({firstChunk:ff.finalizedChunks.length,samplesPerChunk:tf}),"in-memory"!==this.fastStart){ff.currentChunk.offset=this.writer.getPos();for(const tf of ff.currentChunk.samples)hf(tf.data),this.writer.write(tf.data),tf.data=null;await this.writer.flush()}else ff.currentChunk.offset=0}async interleaveSamples(){let ff=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(hf(this.isFragmented),ff||this.allTracksAreKnown())ff:for(;;){let tf=null,If=1/0;for(const ef of this.trackDatas){if(!ff&&0===ef.sampleQueue.length&&!ef.closed)break ff;ef.sampleQueue.length>0&&ef.sampleQueue[0].timestamp<If&&(tf=ef,If=ef.sampleQueue[0].timestamp)}if(!tf)break;const bf=tf.sampleQueue.shift();await this.addSampleToTrack(tf,bf)}}async finalizeFragment(){let ff=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(hf(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const ff=this.initBoxWriter??this.boxWriter;hf(ff),this.formatOptions.onMoov&&ff.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const tf=Jb(this);if(ff.writeBox(tf),this.formatOptions.onMoov){const{data:tf,start:If}=ff.writer.stopTrackingWrites();this.formatOptions.onMoov(tf,If)}if(this.isCmaf){hf(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new FI(this.writer);const ff=this.boxWriter.measureBox(Cb()),tf=this.boxWriter.measureBox(wb(this,0));this.segmentHeaderSize=ff+tf,this.writer.seek(this.segmentHeaderSize)}}hf(this.writer),hf(this.boxWriter);const tf=this.trackDatas.filter((ff=>ff.currentChunk));if(0===tf.length)return void(ff&&await this.writer.flush());const If=this.nextFragmentNumber++,bf=se(If,tf),ef=this.writer.getPos(),Lf=ef+this.boxWriter.measureBox(bf);let nf=Lf+8,Ef=1/0;for(let zf=0;zf<tf.length;zf++){const ff=tf[zf];hf(ff.currentChunk),hf(null!==ff.startTimestampOffset),ff.currentChunk.offset=nf,ff.currentChunk.moofOffset=ef,ff.currentChunk.trafIndex=zf,ff.currentChunk.startTimestamp-=ff.startTimestampOffset;for(const tf of ff.currentChunk.samples)nf+=tf.size,tf.timestamp-=ff.startTimestampOffset,tf.decodeTimestamp-=ff.startTimestampOffset;Ef=Math.min(Ef,ff.currentChunk.startTimestamp)}const af=nf-Lf,df=af>=2**32;if(df)for(const zf of tf)zf.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const sf=se(If,tf);if(this.boxWriter.writeBox(sf),this.formatOptions.onMoof){const{data:ff,start:tf}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(ff,tf,Ef)}hf(this.writer.getPos()===Lf),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const Df=Ub(df);Df.size=af,this.boxWriter.writeBox(Df),this.writer.seek(Lf+(df?16:8));for(const zf of tf)for(const ff of zf.currentChunk.samples)this.writer.write(ff.data),ff.data=null;if(this.formatOptions.onMdat){const{data:ff,start:tf}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ff,tf)}for(const zf of tf)zf.finalizedChunks.push(zf.currentChunk),this.finalizedChunks.push(zf.currentChunk),zf.currentChunk=null;ff&&await this.writer.flush()}async registerSampleFastStartReserve(ff,tf){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(ff,tf)):ff.sampleQueue.push(tf)}async createFastStartReserveMdat(){hf(this.writer),hf(this.boxWriter),this.ensureOneEnabledTrack();const ff=Jb(this),tf=this.boxWriter.measureBox(ff)+this.computeSampleTableSizeUpperBound()+4096;hf(null!==this.ftypSize),this.writer.seek(this.ftypSize+tf),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Ub(!0),this.boxWriter.writeBox(this.mdat);for(const If of this.trackDatas){for(const ff of If.sampleQueue)await this.addSampleToTrack(If,ff);If.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){hf("reserve"===this.fastStart);let ff=0;for(const tf of this.trackDatas){const If=tf.track.metadata.maximumPacketCount;hf(void 0!==If),ff+=8*Math.ceil(2/3*If),ff+=4*If,ff+=8*Math.ceil(2/3*If),ff+=12*Math.ceil(2/3*If),ff+=4*If,ff+=8*If}return ff}async onTrackClose(ff){const tf=await this.mutex.acquire(),If=this.trackDatas.find((tf=>tf.track===ff));If&&(If.closed=!0,"subtitle"===If.type&&"webvtt"===ff.source._codec&&await this.processWebVTTCues(If,1/0),this.processTimestamps(If)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),tf()}ensureOneEnabledTrack(){for(const ff of["video","audio","subtitle"]){const tf=this.trackDatas.filter((tf=>tf.type===ff));if(0===tf.length)continue;if(!tf.some((ff=>!1!==ff.track.metadata.disposition?.default))){const ff=tf[0];ff.track.metadata.disposition={...ff.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){hf(this.isFragmented);const ff=await this.mutex.acquire();try{for(const ff of this.trackDatas)"subtitle"===ff.type&&"webvtt"===ff.track.source._codec&&await this.processWebVTTCues(ff,1/0),this.processTimestamps(ff);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{ff()}}async finalize(){const ff=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const If of this.trackDatas)If.closed=!0,"subtitle"===If.type&&"webvtt"===If.track.source._codec&&await this.processWebVTTCues(If,1/0),this.processTimestamps(If);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const If of this.trackDatas){await this.finalizeCurrentChunk(If);const ff=Fe(If);if(ff>0){let tf=0;for(const ff of If.samples)tf+=ff.size;If.avgBitrate=Math.round(8*tf/ff)}else If.avgBitrate=0;let tf=0,bf=0,ef=0;for(let Lf=0;Lf<If.samples.length;Lf++){const ff=If.samples[Lf];for(bf+=ff.size;ff.decodeTimestamp-If.samples[tf].decodeTimestamp>=1;)bf-=If.samples[tf].size,tf++;ef=Math.max(ef,bf)}if(If.maxBitrate=8*ef,null!==If.startTimestampOffset)for(let Lf=0;Lf<If.samples.length;Lf++){const ff=If.samples[Lf];ff.timestamp-=If.startTimestampOffset,ff.decodeTimestamp-=If.startTimestampOffset}}if(hf(this.writer),hf(this.boxWriter),"in-memory"===this.fastStart){let ff;this.mdat=Ub(!1);for(let If=0;If<2;If++){const tf=Jb(this),If=this.boxWriter.measureBox(tf);ff=this.boxWriter.measureBox(this.mdat);let bf=this.writer.getPos()+If+ff;for(const ef of this.finalizedChunks){ef.offset=bf;for(const{data:tf}of ef.samples)hf(tf),bf+=tf.byteLength,ff+=tf.byteLength}if(bf<2**32)break;ff>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const tf=Jb(this);if(this.boxWriter.writeBox(tf),this.formatOptions.onMoov){const{data:ff,start:tf}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ff,tf)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=ff,this.boxWriter.writeBox(this.mdat);for(const If of this.finalizedChunks)for(const ff of If.samples)hf(ff.data),this.writer.write(ff.data),ff.data=null;if(this.formatOptions.onMdat){const{data:ff,start:tf}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ff,tf)}}else if(this.isFragmented)if(this.isCmaf){const ff=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(Cb()),this.boxWriter.writeBox(wb(this,ff))}else{const ff=this.writer.getPos(),If=(tf=this.trackDatas,Xb("mfra",void 0,[...tf.map(we),Ue()]));this.boxWriter.writeBox(If);const bf=this.writer.getPos()-ff;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(bf)}else{hf(this.mdat);const ff=this.boxWriter.offsets.get(this.mdat);hf(void 0!==ff);const tf=this.writer.getPos()-ff;if(this.mdat.size=tf,this.mdat.largeSize=tf>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:ff,start:tf}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ff,tf)}const If=Jb(this);if("reserve"===this.fastStart){hf(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(If);const ff=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:ff})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(If);if(this.formatOptions.onMoov){const{data:ff,start:tf}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ff,tf)}}var tf;ff()}}var fL;!function(ff){ff[ff.EBML=440786851]="EBML",ff[ff.EBMLVersion=17030]="EBMLVersion",ff[ff.EBMLReadVersion=17143]="EBMLReadVersion",ff[ff.EBMLMaxIDLength=17138]="EBMLMaxIDLength",ff[ff.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",ff[ff.DocType=17026]="DocType",ff[ff.DocTypeVersion=17031]="DocTypeVersion",ff[ff.DocTypeReadVersion=17029]="DocTypeReadVersion",ff[ff.Void=236]="Void",ff[ff.Segment=408125543]="Segment",ff[ff.SeekHead=290298740]="SeekHead",ff[ff.Seek=19899]="Seek",ff[ff.SeekID=21419]="SeekID",ff[ff.SeekPosition=21420]="SeekPosition",ff[ff.Duration=17545]="Duration",ff[ff.Info=357149030]="Info",ff[ff.TimestampScale=2807729]="TimestampScale",ff[ff.MuxingApp=19840]="MuxingApp",ff[ff.WritingApp=22337]="WritingApp",ff[ff.Tracks=374648427]="Tracks",ff[ff.TrackEntry=174]="TrackEntry",ff[ff.TrackNumber=215]="TrackNumber",ff[ff.TrackUID=29637]="TrackUID",ff[ff.TrackType=131]="TrackType",ff[ff.FlagEnabled=185]="FlagEnabled",ff[ff.FlagDefault=136]="FlagDefault",ff[ff.FlagForced=21930]="FlagForced",ff[ff.FlagOriginal=21934]="FlagOriginal",ff[ff.FlagHearingImpaired=21931]="FlagHearingImpaired",ff[ff.FlagVisualImpaired=21932]="FlagVisualImpaired",ff[ff.FlagCommentary=21935]="FlagCommentary",ff[ff.FlagLacing=156]="FlagLacing",ff[ff.Name=21358]="Name",ff[ff.Language=2274716]="Language",ff[ff.LanguageBCP47=2274717]="LanguageBCP47",ff[ff.CodecID=134]="CodecID",ff[ff.CodecPrivate=25506]="CodecPrivate",ff[ff.CodecDelay=22186]="CodecDelay",ff[ff.SeekPreRoll=22203]="SeekPreRoll",ff[ff.DefaultDuration=2352003]="DefaultDuration",ff[ff.Video=224]="Video",ff[ff.PixelWidth=176]="PixelWidth",ff[ff.PixelHeight=186]="PixelHeight",ff[ff.DisplayWidth=21680]="DisplayWidth",ff[ff.DisplayHeight=21690]="DisplayHeight",ff[ff.DisplayUnit=21682]="DisplayUnit",ff[ff.AlphaMode=21440]="AlphaMode",ff[ff.Audio=225]="Audio",ff[ff.SamplingFrequency=181]="SamplingFrequency",ff[ff.Channels=159]="Channels",ff[ff.BitDepth=25188]="BitDepth",ff[ff.SimpleBlock=163]="SimpleBlock",ff[ff.BlockGroup=160]="BlockGroup",ff[ff.Block=161]="Block",ff[ff.BlockAdditions=30113]="BlockAdditions",ff[ff.BlockMore=166]="BlockMore",ff[ff.BlockAdditional=165]="BlockAdditional",ff[ff.BlockAddID=238]="BlockAddID",ff[ff.BlockDuration=155]="BlockDuration",ff[ff.ReferenceBlock=251]="ReferenceBlock",ff[ff.Cluster=524531317]="Cluster",ff[ff.Timestamp=231]="Timestamp",ff[ff.Cues=475249515]="Cues",ff[ff.CuePoint=187]="CuePoint",ff[ff.CueTime=179]="CueTime",ff[ff.CueTrackPositions=183]="CueTrackPositions",ff[ff.CueTrack=247]="CueTrack",ff[ff.CueClusterPosition=241]="CueClusterPosition",ff[ff.Colour=21936]="Colour",ff[ff.MatrixCoefficients=21937]="MatrixCoefficients",ff[ff.TransferCharacteristics=21946]="TransferCharacteristics",ff[ff.Primaries=21947]="Primaries",ff[ff.Range=21945]="Range",ff[ff.Projection=30320]="Projection",ff[ff.ProjectionType=30321]="ProjectionType",ff[ff.ProjectionPoseYaw=30323]="ProjectionPoseYaw",ff[ff.ProjectionPosePitch=30324]="ProjectionPosePitch",ff[ff.ProjectionPoseRoll=30325]="ProjectionPoseRoll",ff[ff.Attachments=423732329]="Attachments",ff[ff.AttachedFile=24999]="AttachedFile",ff[ff.FileDescription=18046]="FileDescription",ff[ff.FileName=18030]="FileName",ff[ff.FileMediaType=18016]="FileMediaType",ff[ff.FileData=18012]="FileData",ff[ff.FileUID=18094]="FileUID",ff[ff.Chapters=272869232]="Chapters",ff[ff.Tags=307544935]="Tags",ff[ff.Tag=29555]="Tag",ff[ff.Targets=25536]="Targets",ff[ff.TargetTypeValue=26826]="TargetTypeValue",ff[ff.TargetType=25546]="TargetType",ff[ff.TagTrackUID=25541]="TagTrackUID",ff[ff.TagEditionUID=25545]="TagEditionUID",ff[ff.TagChapterUID=25540]="TagChapterUID",ff[ff.TagAttachmentUID=25542]="TagAttachmentUID",ff[ff.SimpleTag=26568]="SimpleTag",ff[ff.TagName=17827]="TagName",ff[ff.TagLanguage=17530]="TagLanguage",ff[ff.TagString=17543]="TagString",ff[ff.TagBinary=17541]="TagBinary",ff[ff.ContentEncodings=28032]="ContentEncodings",ff[ff.ContentEncoding=25152]="ContentEncoding",ff[ff.ContentEncodingOrder=20529]="ContentEncodingOrder",ff[ff.ContentEncodingScope=20530]="ContentEncodingScope",ff[ff.ContentCompression=20532]="ContentCompression",ff[ff.ContentCompAlgo=16980]="ContentCompAlgo",ff[ff.ContentCompSettings=16981]="ContentCompSettings",ff[ff.ContentEncryption=20533]="ContentEncryption"}(fL||(fL={}));fL.EBML,fL.Segment,fL.SeekHead,fL.Info,fL.Cluster,fL.Tracks,fL.Cues,fL.Attachments,fL.Chapters,fL.Tags;const tL=new Uint32Array(256);for(let GL=0;GL<256;GL++){let ff=GL<<24;for(let tf=0;tf<8;tf++)ff=2147483648&ff?ff<<1^79764919:ff<<1;tL[GL]=ff>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const IL=new Uint32Array(256);for(let GL=0;GL<256;GL++){let ff=GL<<24;for(let tf=0;tf<8;tf++)ff=2147483648&ff?ff<<1^79764919:ff<<1;IL[GL]=ff>>>0&4294967295}const bL=ff=>{let tf=4294967295;for(let If=0;If<ff.length;If++){const bf=ff[If];tf=(tf<<8^IL[tf>>>24^bf])>>>0}return tf},eL=new Uint8Array(16);{const ff=Ff(eL);eL[0]=0,ff.setUint16(1,45069,!1),ff.setUint16(3,1,!1),eL[5]=193,eL[6]=0,eL[7]=0,ff.setUint16(8,1,!1),ff.setUint16(10,61440,!1),ff.setUint32(12,bL(eL.subarray(0,12)),!1)}const LL=new Uint8Array(0);class nL{constructor(ff,tf,If,bf){let ef=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,Lf=arguments.length>5?arguments[5]:void 0,nf=arguments.length>6?arguments[6]:void 0;if(this.data=ff,this.type=tf,this.timestamp=If,this.duration=bf,this.sequenceNumber=ef,ff===LL&&void 0===Lf)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===Lf&&(Lf=ff.byteLength),!(ff instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==tf&&"delta"!==tf)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(If))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(bf)||bf<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(ef))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(Lf)||Lf<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==nf&&("object"!==typeof nf||!nf))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==nf?.alpha&&!(nf.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==nf?.alphaByteLength&&(!Number.isInteger(nf.alphaByteLength)||nf.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=Lf,this.sideData=nf??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===LL}get microsecondTimestamp(){return Math.trunc(ut*this.timestamp)}get microsecondDuration(){return Math.trunc(ut*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let ff=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:ff,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(ff,tf){if(!(ff instanceof EncodedVideoChunk||ff instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const If=new Uint8Array(ff.byteLength);return ff.copyTo(If),new nL(If,ff.type,ff.timestamp/1e6,(ff.duration??0)/1e6,void 0,void 0,tf)}clone(ff){if(void 0!==ff&&("object"!==typeof ff||null===ff))throw new TypeError("options, when provided, must be an object.");if(void 0!==ff?.data&&!(ff.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==ff?.type&&"key"!==ff.type&&"delta"!==ff.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==ff?.timestamp&&!Number.isFinite(ff.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==ff?.duration&&!Number.isFinite(ff.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==ff?.sequenceNumber&&!Number.isFinite(ff.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==ff?.sideData&&("object"!==typeof ff.sideData||null===ff.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new nL(ff?.data??this.data,ff?.type??this.type,ff?.timestamp??this.timestamp,ff?.duration??this.duration,ff?.sequenceNumber??this.sequenceNumber,this.byteLength,ff?.sideData??this.sideData)}}var EL;!function(ff){ff[ff.PCM=1]="PCM",ff[ff.IEEE_FLOAT=3]="IEEE_FLOAT",ff[ff.ALAW=6]="ALAW",ff[ff.MULAW=7]="MULAW",ff[ff.EXTENSIBLE=65534]="EXTENSIBLE"}(EL||(EL={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let aL=-1/0,dL=-1/0,cL=null;"undefined"!==typeof FinalizationRegistry&&(cL=new FinalizationRegistry((ff=>{const tf=performance.now();"video"===ff.type?(tf-aL>=1e3&&(jt._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),aL=tf),"undefined"!==typeof VideoFrame&&ff.data instanceof VideoFrame&&ff.data.close()):(tf-dL>=1e3&&(jt._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),dL=tf),"undefined"!==typeof AudioData&&ff.data instanceof AudioData&&ff.data.close())})));const sL=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(sL);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class DL{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(ff){}close(){if(this._closingPromise)return;const ff=this._connectedTrack;if(!ff)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===ff.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==ff.output.state&&"finalized"!==ff.output.state&&ff.output._muxer.onTrackClose(ff)})()}async _flushOrWaitForOngoingClose(ff){return this._closingPromise??=(async()=>{await this._flushAndClose(ff),this._closed=!0})()}}class zL extends DL{constructor(ff){if(super(),!JI.includes(ff))throw new TypeError(`Invalid video codec \'${ff}\'. Must be one of: ${JI.join(", ")}.`);this._codec=ff}}const uL=(ff,tf)=>{if(ff.metadata.hasOnlyKeyPackets&&"key"!==tf.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class XL extends zL{constructor(ff){super(ff)}add(ff,tf){if(!(ff instanceof nL))throw new TypeError("packet must be an EncodedPacket.");if(ff.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==tf&&(!tf||"object"!==typeof tf))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),uL(this._connectedTrack,ff),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,ff,tf)}}class oL extends DL{constructor(ff){if(super(),!OI.includes(ff))throw new TypeError(`Invalid audio codec \'${ff}\'. Must be one of: ${OI.join(", ")}.`);this._codec=ff}}class CL extends DL{constructor(ff){if(super(),!kI.includes(ff))throw new TypeError(`Invalid subtitle codec \'${ff}\'. Must be one of: ${kI.join(", ")}.`);this._codec=ff}}class wL{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((ff=>JI.includes(ff)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((ff=>OI.includes(ff)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((ff=>kI.includes(ff)))}_codecUnsupportedHint(ff){return""}_isFragmentedIsobmff(){return!1}}class UL extends wL{constructor(){let ff=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!ff||"object"!==typeof ff)throw new TypeError("options must be an object.");if(void 0!==ff.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(ff.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==ff.minimumFragmentDuration&&(!wt(ff.minimumFragmentDuration)||ff.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==ff.onFtyp&&"function"!==typeof ff.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==ff.onMoov&&"function"!==typeof ff.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==ff.onMdat&&"function"!==typeof ff.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==ff.onMoof&&"function"!==typeof ff.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==ff.metadataFormat&&!["mdir","mdta","udta","auto"].includes(ff.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=ff}getSupportedTrackCounts(){const ff=2**32-1;return{video:{min:0,max:ff},audio:{min:0,max:ff},subtitle:{min:0,max:ff},total:{min:0,max:ff}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(ff){return new He(ff,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class JL extends UL{constructor(ff){super(ff)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...JI,...TI,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...kI]}_codecUnsupportedHint(ff){return(new TL).getSupportedCodecs().includes(ff)?" Switching to MOV will grant support for this codec.":""}}class rL extends UL{constructor(ff){super(ff)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...JI,...TI,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...kI]}}class TL extends UL{constructor(ff){super(ff)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...JI,...OI]}_codecUnsupportedHint(ff){return(new JL).getSupportedCodecs().includes(ff)?" Switching to MP4 will grant support for this codec.":""}}const OL=["video","audio","subtitle"];class kL{constructor(ff,tf,If,bf,ef){this.id=ff,this.output=tf,this.type=If,this.source=bf,this.metadata=ef}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(ff){if(!(ff instanceof kL))throw new TypeError("other must be an OutputTrack.");if(this===ff)return!1;const tf=Jt(this.metadata.group),If=Jt(ff.metadata.group);for(const bf of tf){if(this.type!==ff.type&&If.some((ff=>bf===ff)))return!0;if(If.some((ff=>bf._pairedGroups.has(ff))))return!0}return!1}}class KL extends kL{constructor(ff,tf,If,bf){super(ff,tf,"video",If,bf)}}class lL extends kL{constructor(ff,tf,If,bf){super(ff,tf,"audio",If,bf)}}class BL extends kL{constructor(ff,tf,If,bf){super(ff,tf,"subtitle",If,bf)}}class QL{constructor(){this._pairedGroups=new Set}pairWith(ff){if(!(ff instanceof QL))throw new TypeError("other must be an OutputTrackGroup.");if(this===ff)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(ff),ff._pairedGroups.add(this)}}const YL=ff=>{if(!ff||"object"!==typeof ff)throw new TypeError("metadata must be an object.");if(void 0!==ff.languageCode&&(tf=ff.languageCode,!zt.test(tf)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var tf;if(void 0!==ff.name&&"string"!==typeof ff.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==ff.disposition&&(ff=>{if(!ff||"object"!==typeof ff)throw new TypeError("disposition must be an object.");if(void 0!==ff.default&&"boolean"!==typeof ff.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==ff.primary&&"boolean"!==typeof ff.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==ff.forced&&"boolean"!==typeof ff.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==ff.original&&"boolean"!==typeof ff.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==ff.commentary&&"boolean"!==typeof ff.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==ff.hearingImpaired&&"boolean"!==typeof ff.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==ff.visuallyImpaired&&"boolean"!==typeof ff.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(ff.disposition),void 0!==ff.maximumPacketCount&&(!Number.isInteger(ff.maximumPacketCount)||ff.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==ff.bitrate&&(!Number.isFinite(ff.bitrate)||ff.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==ff.averageBitrate&&(!Number.isFinite(ff.averageBitrate)||ff.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==ff.group&&!(ff.group instanceof QL)&&(!Array.isArray(ff.group)||ff.group.some((ff=>!(ff instanceof QL)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class AL extends rt{get target(){const ff="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(ff);const tf=this._getRootTarget();if(ot(tf))throw new TypeError(ff);return tf}constructor(ff){if(super(),this.state="pending",this.defaultTrackGroup=new QL,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new nt,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!ff||"object"!==typeof ff)throw new TypeError("options must be an object.");if(!(ff.format instanceof wL))throw new TypeError("options.format must be an OutputFormat.");if(!(ff.target instanceof ve||ff.target instanceof Me))throw new TypeError("options.target must be a Target or a PathedTarget.");if(ff.target instanceof ve&&this._rememberTarget(ff.target),void 0!==ff.initTarget&&!(ff.initTarget instanceof ve)&&"function"!==typeof ff.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==ff.onFinalize&&"function"!==typeof ff.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=ff.format,this.bD=ff.target,this._onFinalize=ff.onFinalize??null,this._initTarget=ff.initTarget??null,this._initTarget instanceof ve&&this._rememberTarget(this._initTarget),this._muxer=ff.format._createMuxer(this)}_getTargetValidated(ff){hf(this.bD instanceof Me);const tf=this.bD.getTarget(ff),If=ff=>{if(!(ff instanceof ve))throw new TypeError("getTarget must return a Target.");return ff};return ot(tf)?tf.then(If):If(tf)}async _getTarget(ff){hf(this.bD instanceof Me);const tf=await this._getTargetValidated(ff);return this._emit("target",{target:tf,request:ff,isRoot:ff.isRoot}),"canceled"===this.state?await tf._close():this._rememberTarget(tf),tf}_rememberTarget(ff){this._unfinalizedTargets.add(ff),ff.on("finalized",(()=>this._unfinalizedTargets.delete(ff)),{once:!0})}async _getInitTarget(){if(hf(null!==this._initTarget),this._initTarget instanceof ve)return this._initTarget;const ff=await this._initTarget();return"canceled"===this.state?await ff._close():this._rememberTarget(ff),ff}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.bD instanceof ve)return this._emit("target",{target:this.bD,request:null,isRoot:!0}),this._rootTarget=this.bD,this.bD;const ff={path:this.bD.rootPath,isRoot:!0,mimeType:this.format.mimeType},tf=this._getTargetValidated(ff),If=tf=>("canceled"===this.state?tf._close():this._rememberTarget(tf),this._emit("target",{target:tf,request:ff,isRoot:!0}),this._rootTarget=tf,tf);return ot(tf)?this._rootTargetPromise=tf.then(If):If(tf)}_getRootWriter(ff){return this._rootWriterPromise??=(async()=>{const tf=await this._getRootTarget(),If=new he(tf,"boolean"===typeof ff?ff:ff(tf));return If.start(),If})()}addVideoTrack(ff){let tf=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ff instanceof zL))throw new TypeError("source must be a VideoSource.");if(YL(tf),void 0!==tf.rotation&&![0,90,180,270].includes(tf.rotation))throw new TypeError(`Invalid video rotation: ${tf.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==tf.flip&&"boolean"!==typeof tf.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==tf.transformationMatrix&&(!Array.isArray(tf.transformationMatrix)||9!==tf.transformationMatrix.length||!tf.transformationMatrix.every((ff=>Number.isFinite(ff)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==tf.frameRate&&(!Number.isFinite(tf.frameRate)||tf.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${tf.frameRate}. Must be a positive number.`);if(void 0!==tf.hasOnlyKeyPackets&&"boolean"!==typeof tf.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==tf.canBeTransparent&&"boolean"!==typeof tf.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==tf.decoderConfig&&mI({decoderConfig:tf.decoderConfig},ff._codec),void 0!==tf.primingPacket){if(!(tf.primingPacket instanceof nL))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===tf.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const If={...tf};return If.group??=this.defaultTrackGroup,this._addTrack(new KL(this.tracks.length+1,this,ff,If))}addAudioTrack(ff){let tf=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ff instanceof oL))throw new TypeError("source must be an AudioSource.");if(YL(tf),void 0!==tf.decoderConfig&&vI({decoderConfig:tf.decoderConfig},ff._codec),void 0!==tf.primingPacket){if(!(tf.primingPacket instanceof nL))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===tf.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const If={...tf};return If.group??=this.defaultTrackGroup,this._addTrack(new lL(this.tracks.length+1,this,ff,If))}addSubtitleTrack(ff){let tf=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ff instanceof CL))throw new TypeError("source must be a SubtitleSource.");YL(tf);const If={...tf};return If.group??=this.defaultTrackGroup,this._addTrack(new BL(this.tracks.length+1,this,ff,If))}setMetadataTags(ff){if((ff=>{if(!ff||"object"!==typeof ff)throw new TypeError("tags must be an object.");if(void 0!==ff.title&&"string"!==typeof ff.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==ff.description&&"string"!==typeof ff.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==ff.artist&&"string"!==typeof ff.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==ff.album&&"string"!==typeof ff.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==ff.albumArtist&&"string"!==typeof ff.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==ff.trackNumber&&(!Number.isInteger(ff.trackNumber)||ff.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==ff.tracksTotal&&(!Number.isInteger(ff.tracksTotal)||ff.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==ff.discNumber&&(!Number.isInteger(ff.discNumber)||ff.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==ff.discsTotal&&(!Number.isInteger(ff.discsTotal)||ff.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==ff.genre&&"string"!==typeof ff.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==ff.date&&(!(ff.date instanceof Date)||Number.isNaN(ff.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==ff.beatsPerMinute&&(!Number.isInteger(ff.beatsPerMinute)||ff.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==ff.lyrics&&"string"!==typeof ff.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==ff.images){if(!Array.isArray(ff.images))throw new TypeError("tags.images, when provided, must be an array.");for(const tf of ff.images){if(!tf||"object"!==typeof tf)throw new TypeError("Each image in tags.images must be an object.");if(!(tf.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof tf.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(tf.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==ff.comment&&"string"!==typeof ff.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==ff.raw){if(!ff.raw||"object"!==typeof ff.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const tf of Object.values(ff.raw))if(null!==tf&&"string"!==typeof tf&&(!Array.isArray(tf)||!tf.every((ff=>"string"===typeof ff)))&&!(tf instanceof Uint8Array)&&!(tf instanceof Ot)&&!(tf instanceof kt)&&!Tt(tf))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(ff),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=ff}_addTrack(ff){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(ff.source._connectedTrack)throw new Error("Source is already used for a track.");const tf=this.format.getSupportedTrackCounts(),If=this.tracks.reduce(((tf,If)=>tf+(If.type===ff.type?1:0)),0),bf=tf[ff.type].max;if(If===bf)throw new Error(0===bf?`${this.format._name} does not support ${ff.type} tracks.`:`${this.format._name} does not support more than ${bf} ${ff.type} track`+(1===bf?"":"s")+".");const ef=tf.total.max;if(this.tracks.length===ef)throw new Error(`${this.format._name} does not support more than ${ef} tracks`+(1===ef?"":"s")+" in total.");if(ff.isVideoTrack()){const tf=this.format.getSupportedVideoCodecs();if(0===tf.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(ff.source._codec));if(!tf.includes(ff.source._codec))throw new Error(`Codec \'${ff.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${tf.map((ff=>`\'${ff}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ff.source._codec))}else if(ff.isAudioTrack()){const tf=this.format.getSupportedAudioCodecs();if(0===tf.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(ff.source._codec));if(!tf.includes(ff.source._codec))throw new Error(`Codec \'${ff.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${tf.map((ff=>`\'${ff}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ff.source._codec))}else if(ff.isSubtitleTrack()){const tf=this.format.getSupportedSubtitleCodecs();if(0===tf.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(ff.source._codec));if(!tf.includes(ff.source._codec))throw new Error(`Codec \'${ff.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${tf.map((ff=>`\'${ff}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ff.source._codec))}return this.tracks.push(ff),ff.source._connectedTrack=ff,ff}hasEnoughTracks(){const ff=this.format.getSupportedTrackCounts();for(const If of OL){if(this.tracks.reduce(((ff,tf)=>ff+(tf.type===If?1:0)),0)<ff[If].min)return!1}const tf=ff.total.min;return!(this.tracks.length<tf)}async start(){const ff=this.format.getSupportedTrackCounts();for(const If of OL){const tf=this.tracks.reduce(((ff,tf)=>ff+(tf.type===If?1:0)),0),bf=ff[If].min;if(tf<bf)throw new Error(bf===ff[If].max?`${this.format._name} requires exactly ${bf} ${If} track${1===bf?"":"s"}.`:`${this.format._name} requires at least ${bf} ${If} track${1===bf?"":"s"}.`)}const tf=ff.total.min;if(this.tracks.length<tf)throw new Error(tf===ff.total.max?`${this.format._name} requires exactly ${tf} track`+(1===tf?"":"s")+".":`${this.format._name} requires at least ${tf} track`+(1===tf?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(jt._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const ff=this._mutex.acquire();try{await this._muxer.start();const ff=this.tracks.map((ff=>ff.source._start()));await Promise.all(ff)}finally{(await ff)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const ff=await this._mutex.acquire();try{const ff=this.tracks.map((ff=>ff.source._flushOrWaitForOngoingClose(!0)));await Promise.all(ff),await Promise.all([...this._unfinalizedTargets].map((ff=>ff._close()))),this._unfinalizedTargets.clear()}finally{ff()}})():void("finalized"===this.state&&jt._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(jt._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const ff=await this._mutex.acquire();try{const ff=this.tracks.map((ff=>ff.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(ff),await this._muxer.finalize(),this._rootWriterPromise){const ff=await this._rootWriterPromise;ff.finalized||(await ff.flush(),await ff.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(tf){throw this.state="canceled",tf}finally{await Promise.all([...this._unfinalizedTargets].map((ff=>ff._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),ff()}})()}}class SL{constructor(ff,tf,If,bf,ef){this.frameDurationS=If,this.onFragment=ef,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=tf,this.lastTimestampUs=tf;const Lf=ff=>{this.boxes.push(ff)};this.output=new AL({format:new JL({fastStart:"fragmented",minimumFragmentDuration:bf,onFtyp:Lf,onMoov:Lf,onMoof:Lf,onMdat:ff=>{Lf(ff),this.fragmentDone()}}),target:new xe}),this.source=new XL(ff),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(ff,tf){const If=new Uint8Array(ff.byteLength);ff.copyTo(If),this.addData(If,ff.type,ff.timestamp,tf)}addData(ff,tf,If,bf){const ef=new nL(ff,tf,(If-this.firstTimestampUs)/1e6,this.frameDurationS),Lf=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,If),this.pending=this.pending.then((()=>(this.addingTimestampUs=If,this.source.add(ef,Lf?{decoderConfig:bf}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var ff;const tf=VL(this.boxes);this.boxes=[],this.onFragment({bytes:tf,endUs:null!==(ff=this.addingTimestampUs)&&void 0!==ff?ff:this.lastTimestampUs+1e6*this.frameDurationS})}}function VL(ff){const tf=new Uint8Array(ff.reduce(((ff,tf)=>ff+tf.byteLength),0));let If=0;for(const bf of ff)tf.set(bf,If),If+=bf.byteLength;return tf}class jL{constructor(ff,tf,If,bf){this.plan=ff,this.emit=If,this.onSlotsLow=bf,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=tf}get partCount(){return this.nextIndex}addFragment(ff){let{bytes:tf,endUs:If}=ff;this.pendingBytes>0&&this.pendingBytes+tf.byteLength>this.plan.maxBytes&&this.emitPending();let bf=0;for(;tf.byteLength-bf>this.plan.maxBytes-this.pendingBytes;){const ff=this.plan.maxBytes-this.pendingBytes;this.hold(tf.subarray(bf,bf+ff)),bf+=ff,this.emitPending()}this.hold(tf.subarray(bf)),this.completeUntilUs=If,If-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(ff){this.pending.push(ff),this.pendingBytes+=ff.byteLength}emitPending(){var ff;const tf=VL(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(ff=this.completeUntilUs)&&void 0!==ff?ff:this.partStartUs,this.emit({index:this.nextIndex++,bytes:tf,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class RL{constructor(ff,tf,If,bf){let ef=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,nf=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=ff,this.partPlan=tf,this.post=If,this.onSegmentEncoded=bf,this.journal=ef,this.onMuxFailed=nf,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new Lf,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(ff){this.clock.noteArrival(ff)}recordingMs(ff){return this.clock.recordingMs(ff)}requestCut(){this.cutRequested=!0}needsKeyFrame(ff){const tf=null===this.segment?0:(ff-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||tf>=this.segmentDurationMs))&&(this.pendingCutUs=ff);const If=this.keyFrameMissed||this.pendingCutUs===ff;return this.cutRequested=!1,this.keyFrameMissed=!1,If}onChunk(ff,tf,If){if(null!==tf&&void 0!==tf&&tf.decoderConfig&&(this.decoderConfig=tf.decoderConfig),null!==this.pendingCutUs&&ff.timestamp>=this.pendingCutUs){if("key"!==ff.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(ff.timestamp,If),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const bf=this.segment;if(null===bf.journalHeader)return bf.mp4.add(ff,this.decoderConfig),ff.byteLength;const ef=new Uint8Array(ff.byteLength);return ff.copyTo(ef),bf.mp4.addData(ef,ff.type,ff.timestamp,this.decoderConfig),bf.chunkTimestampsUs.push(ff.timestamp),bf.unjournaled.push({recordingId:bf.journalHeader.recordingId,segmentId:bf.journalId,index:bf.chunkCount++,timestampUs:ff.timestamp,key:"key"===ff.type,data:ef}),performance.now()-bf.lastJournalMs>=250&&this.journalChunks(bf),ff.byteLength}openSegment(ff,tf){const If=this.nextJournalId++,bf=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:If,containerCodec:tf.containerCodec,codec:tf.codec,width:tf.width,height:tf.height,fps:tf.fps,decoderConfig:this.decoderConfig,firstTimestampUs:ff,epochOffsetMs:this.clock.epochOffsetMs}:null,ef=[],Lf=new jL(this.partPlan,ff,(Lf=>{this.postPart(If,tf,ff,Lf,null===bf?null:ef)}),(()=>{var ff;(null===(ff=this.segment)||void 0===ff?void 0:ff.journalId)===If&&this.requestCut()})),nf=this.partPlan.keyframeIntervalMs/1e3*.9,Ef=new SL(tf.containerCodec,ff,1/tf.fps,nf,(ff=>{Lf.addFragment(ff)}));return this.post({type:"videoSegmentOpened",journalId:If}),{mp4:Ef,parts:Lf,format:tf,journalId:If,journalHeader:bf,unjournaled:[],chunkTimestampsUs:ef,chunkCount:0,lastJournalMs:performance.now()}}postPart(ff,tf,If,bf,ef){const{width:Lf,height:nf,codec:Ef,fps:af}=tf,{startMs:df}=function(ff,tf,If,bf){const ef=ff/1e3+If;return{startMs:ef,endMs:ef+tf/1e3+1e3/bf}}(If,0,this.clock.epochOffsetMs,af),{completeUntilUs:sf}=bf,Df=null===sf?df:this.recordingMs(sf),zf=bf.bytes.buffer,uf=null===ef||null===sf?null:function(ff,tf){let If=0,bf=ff.length;for(;If<bf;){const ef=If+bf>>1;ff[ef]<tf?If=ef+1:bf=ef}return If}(ef,sf);this.post({type:"videoPart",journalId:ff,index:bf.index,bytes:zf,meta:{startMs:df,endMs:Df,width:Lf,height:nf,codec:Ef},completeUntilUs:sf,completeUntilIndex:uf},[zf])}journalChunks(ff){const tf=ff.journalHeader;null!==this.journal&&null!==tf&&0!==ff.unjournaled.length&&(tf.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...tf},ff.unjournaled),ff.unjournaled=[],ff.lastJournalMs=performance.now())}closeSegment(ff){const tf=this.segment;this.segment=null,this.pendingCutUs=null,null!==tf&&(ff&&this.onSegmentEncoded(),this.journalChunks(tf),this.finishing=this.finishing.then((async()=>{let ff=null;try{await tf.mp4.finish()}catch(If){ff=If}tf.parts.finish(),this.post({type:"videoSegmentClosed",journalId:tf.journalId,parts:tf.parts.partCount}),null!==ff&&(console.error("Failed to finish a session replay video segment.",ff),this.onMuxFailed(ff instanceof Error?ff.message:String(ff)))})).catch((ff=>{console.error("Failed to close a session replay video segment.",ff)})))}whenFinished(){return this.finishing}}function PL(ff,tf){return null!==ff&&tf>=ff}class yL{constructor(ff,tf,If,bf,ef){let Lf=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=ff,this.cssSize=If,this.post=bf,this.encoderPreference=ef,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new mf,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new Bf(function(ff){const tf=Kf.map((tf=>lf(ff,tf)));let If=tf.length-1;for(;If>0&&tf[If].maxFps===tf[If-1].maxFps&&tf[If].maxMacroblocks===tf[If-1].maxMacroblocks;)If--;return If}(ff)),this.limiter=new Vf(ff.maxFps),this.captureFps=ff.maxFps,this.segmenter=new RL(ff.segmentDurationMs,tf,bf,(()=>{this.encoderFailures=0}),Lf,(ff=>{this.stopVideo(`Muxer failed: ${ff}`)})),this.still=new uf(bf),this.stats=this.emptyStats()}handleFrame(ff,tf,If){const bf=performance.now();try{this.stats.deliveredFrames++;const ef=ff.timestamp/1e3;if(this.segmenter.noteFrameArrival(ef),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(ef))return void this.stats.droppedForFpsCap++;if(this.still.offer(ff,this.segmenter.recordingMs(ff.timestamp)),null===If)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(tf),this.noteCaptureFps(If,bf),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(PL(this.rebuildDueMs,bf)||PL(this.fpsRebuildDueMs,bf)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=PL(this.rebuildDueMs,bf)?null:this.rebuildDueMs,this.fpsRebuildDueMs=PL(this.fpsRebuildDueMs,bf)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,ff)}finally{ff.close();const tf=performance.now()-bf;this.stats.workerBusyMs+=tf,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,tf),this.maybePostStats(bf)}}resize(ff){0!==ff.width&&0!==ff.height&&(this.cssSize=ff,this.scheduleRebuildIfSizeChanged())}updateHealth(ff,tf){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const If=this.quality.getLevelIndex(),bf=this.levelLimits().maxMacroblocks,ef=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:ff,pingMs:tf});if(this.backpressureDropsSinceHealth=0,ef){const{maxFps:ff,maxMacroblocks:tf}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:ff,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(ff),this.quality.getLevelIndex()<If?this.rebuildDueMs=performance.now()+2e3:(null===this.active||tf!==bf||ff<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(ff){return this.hidden=ff,ff?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(ff){this.suspended=!0;const tf=this.operations.then(ff).catch((ff=>{console.error("Session replay encoder operation failed.",ff)})).finally((()=>{this.operations===tf&&(this.suspended=!1)}));return this.operations=tf,tf}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var ff;null===(ff=this.active)||void 0===ff||ff.encoder.close(),this.active=null}async drainAndCloseSegment(){const ff=this.active;null===ff||await async function(ff,tf){let If;const bf=new Promise((ff=>{If=setTimeout((()=>{ff(!1)}),tf)}));try{return await Promise.race([ff.then((()=>!0)),bf])}finally{clearTimeout(If)}}(ff.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(ff,"flush timed out")}encode(ff,tf){const If=this.segmenter.needsKeyFrame(tf.timestamp)||tf.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;If&&(this.lastKeyframeUs=tf.timestamp);const bf=this.scaleToEncoder(ff,tf);try{ff.encoder.encode(bf,{keyFrame:If})}catch(ef){return void(ef instanceof DOMException&&("InvalidStateError"===ef.name||"EncodingError"===ef.name)?this.failEncoder(ff,ef.message):++this.refusedFrames>=30?this.failEncoder(ff,`refused 30 frames in a row: ${String(ef)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",ef))}finally{bf!==tf&&bf.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(ff,tf){let If=tf;if(!this.scalerFailed)try{If=this.scaler.scale(tf,ff.size)}catch(bf){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",bf)}return If.displayWidth===ff.size.width&&If.displayHeight===ff.size.height||(ff.sentMismatchedFrame=!0),If}onEncoderOutput(ff,tf,If){const bf=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(ff,tf,{containerCodec:If.candidate.containerCodec,codec:If.candidate.config.codec,width:If.size.width,height:If.size.height,fps:If.fps}),this.stats.workerBusyMs+=performance.now()-bf}noteBackingSize(ff){null!==this.backingSize&&Qf(this.backingSize,ff)||(this.backingSize=ff,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(ff,tf){this.captureFps=ff,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=tf+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(ff){return!Qf(ff.size,this.targetSize())||ff.maxMacroblocks!==this.levelLimits().maxMacroblocks||ff.fps!==this.encodeFps()}targetSize(){var ff;return function(ff,tf,If){const bf=tf.width*tf.height<ff.width*ff.height?tf:ff;let ef=Yf(Math.max(bf.width,64)),Lf=Yf(Math.max(bf.height,64));if(Af({width:ef,height:Lf})>If){const ff=ef,tf=Lf;for(ef=Yf(ef*Math.sqrt(16*If*16/(ef*Lf))),Lf=Yf(ef*tf/ff);Af({width:ef,height:Lf})>If;)ef-=2,Lf=Yf(ef*tf/ff)}return{width:ef,height:Lf}}(this.cssSize,null!==(ff=this.backingSize)&&void 0!==ff?ff:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||Qf(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const ff=performance.now(),tf=this.encodeFps(),If=this.targetSize(),{maxMacroblocks:bf}=this.levelLimits(),ef=bf/this.config.maxMacroblocks,Lf=function(ff){const tf={width:ff.width,height:ff.height,bitrate:ff.bitrate,framerate:ff.maxFps},If=[],bf=[ff.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],ef=ff.preferQualityLatency?yf:Pf;for(const Lf of bf)for(const ff of jf)for(const bf of Rf)for(const nf of ef)If.push({config:{...tf,codec:ff,hardwareAcceleration:Lf,bitrateMode:bf,latencyMode:nf,avc:{format:"avc"}},containerCodec:"avc"});return If.push({config:{...tf,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),If}({...If,bitrate:Math.round(Sf(this.config,If,ef)*tf/this.config.maxFps),maxFps:tf,...this.encoderPreference});let nf=null,Ef=0;for(let Df=this.firstViableCandidate;Df<Lf.length&&null===nf;Df++){const ff=await VideoEncoder.isConfigSupported(Lf[Df].config).catch((ff=>(console.warn("VideoEncoder.isConfigSupported threw.",Lf[Df].config,ff),null)));null!==ff&&void 0!==ff&&ff.supported&&(nf=Lf[Df],Ef=Df,this.firstViableCandidate=Df)}if(null===nf)return void this.markUnavailable(`No supported encoder config at ${If.width}x${If.height}`);const af=new VideoEncoder({output:(ff,tf)=>{this.onEncoderOutput(ff,tf,df)},error:ff=>{this.failEncoder(df,ff.message)}}),df={encoder:af,candidates:Lf,candidateIndex:Ef,candidate:nf,size:If,fps:tf,maxMacroblocks:bf,sentMismatchedFrame:!1};this.active=df,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=PL(this.rebuildDueMs,ff)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{af.configure(nf.config)}catch(sf){return void this.failEncoder(df,sf instanceof Error?sf.message:String(sf))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return lf(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(ff,tf){console.error("Session replay encoder failed.",ff.candidate.config,tf),this.active===ff&&(this.active=null,"closed"!==ff.encoder.state&&ff.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(ff,tf,If){var bf;let ef=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const Lf=null===(bf=ff[tf])||void 0===bf?void 0:bf.config.hardwareAcceleration;if(!("prefer-hardware"===Lf&&If||"no-preference"!==Lf&&ef))return tf+1;for(let nf=tf+1;nf<ff.length;nf++)if(ff[nf].config.hardwareAcceleration!==Lf)return nf;return ff.length}(ff.candidates,ff.candidateIndex,ff.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${tf}`))}stopVideo(ff){if(this.unavailable)return;const tf=this.active;this.active=null,null!==tf&&"closed"!==tf.encoder.state&&tf.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(ff)}markUnavailable(ff){console.warn(`Session replay video stopped: ${ff}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:ff})}))}maybePostStats(ff){var tf,If,bf,ef;const Lf=ff-this.statsWindowStartMs;if(Lf<5e3)return;const nf=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:Lf,qualityLevel:this.quality.getLevelIndex(),codec:null!==(tf=null===nf||void 0===nf?void 0:nf.candidate.config.codec)&&void 0!==tf?tf:null,hardwareAcceleration:null!==(If=null===nf||void 0===nf?void 0:nf.candidate.config.hardwareAcceleration)&&void 0!==If?If:null,encodeWidth:null!==(bf=null===nf||void 0===nf?void 0:nf.size.width)&&void 0!==bf?bf:0,encodeHeight:null!==(ef=null===nf||void 0===nf?void 0:nf.size.height)&&void 0!==ef?ef:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=ff}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let mL=null,hL=null,vL=0;function NL(ff){let tf=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(ff,{transfer:tf})}self.onmessage=ff=>{const tf=ff.data;if("stillsInit"!==tf.type)if(null===hL)switch(tf.type){case"init":mL=new yL(tf.videoConfig,tf.partPlan,tf.cssSize,NL,tf.encoderPreference,tf.journalRecordingId&&Of.supported?{recordingId:tf.journalRecordingId,journal:new Of}:null);break;case"frame":if(null===mL){console.warn("Session replay video worker got a frame before its pipeline started"),tf.image.close();break}!function(ff,tf,If,bf,ef){if(tf instanceof VideoFrame)return void ff.handleFrame(tf,bf,ef);let Lf;try{Lf=new VideoFrame(tf,{timestamp:If})}catch(nf){return 0===vL++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",nf),void(30===vL&&ff.stopVideo(`Bitmap frames keep failing: ${nf instanceof Error?nf.message:String(nf)}`))}finally{tf.close()}vL=0,ff.handleFrame(Lf,bf,ef)}(mL,tf.image,tf.timestampUs,tf.aD,tf.captureFps);break;case"resize":mL.resize(tf.cssSize);break;case"health":mL.updateHealth(tf.gameFps,tf.pingMs);break;case"hidden":mL.setHidden(tf.hidden);break;case"flush":mL.flushSegment();break;case"cut":mL.cutAtNextFrame();break;case"gameJoined":mL.gameJoined()}else!function(ff,tf){switch(tf.type){case"frame":tf.image instanceof ImageBitmap?ff.handleFrame(tf.image,tf.timestampUs,tf.captureFps):tf.image.close();break;case"hidden":ff.setHidden(tf.hidden);break;case"flush":case"cut":case"gameJoined":ff.flush()}}(hL,tf);else hL=new of(tf.plan,NL)}})();', "Worker", void 0, If.p + "sessionReplayVideo.worker.a3293319.worker.js")
    }

    function zt(ff) {
      return Math.max(2, 2 * Math.floor(ff / 2))
    }

    function ut(ff) {
      return Math.ceil(ff.width / 16) * Math.ceil(ff.height / 16)
    }
    class Xt {
      constructor(ff) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / ff
      }
      setMaxFps(ff) {
        const tf = 1e3 / ff;
        this.nextDueMs += tf - this.intervalMs, this.intervalMs = tf
      }
      shouldKeep(ff) {
        return !(ff < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = ff - this.nextDueMs > this.intervalMs ? ff + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class ot {
      constructor(ff, tf, If) {
        this.budgetMsPerSecond = ff, this.minFps = tf, this.smoothedCostMs = If
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(ff) {
        const tf = this.paused ? .5 : .05;
        this.smoothedCostMs += (ff - this.smoothedCostMs) * tf
      }
      maxFps(ff) {
        return this.paused ? .1 : Math.min(ff, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class Ct {
      static isSupported() {
        const ff = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== ff && "requestFrame" in ff.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(ff, tf, If) {
        this.onFrame = tf, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = ff.captureStream(0);
        const bf = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in bf ? bf : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(If), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const ff of this.stream.getTracks()) ff.stop();
        this.video.srcObject = null
      }
    }
    class wt {
      constructor(ff, tf, If, bf, ef) {
        this.worker = ff, this.grab = bf, this.events = ef, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = If.msPerSecond, this.frameCostFloorMs = If.frameCostFloorMs, this.budget = new ot(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = tf, this.captureFps = this.budgetedFps(), this.frameLimiter = new Xt(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(ff) {
        if (this.stop(), this.render = ff, "stream" === this.grab.path) {
          const tf = new Ct(ff.canvas, (ff => {
            this.onStreamFrame(ff)
          }), (ff => {
            this.stream === tf && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${ff instanceof Error?ff.message:String(ff)}`))
          }));
          this.stream = tf
        }
      }
      stop() {
        var ff;
        this.render = null, this.pendingGrab = null, null === (ff = this.stream) || void 0 === ff || ff.close(), this.stream = null
      }
      setMaxFps(ff) {
        this.wantedFps = ff, this.applyFps()
      }
      onAfterRender() {
        const ff = performance.timeOrigin + performance.now(),
          tf = this.render;
        if (null === tf) return;
        const If = performance.now();
        if (null !== this.pendingGrab) {
          if (If - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(ff)) return;
        const bf = {
          startMs: If,
          timestampUs: Math.round(1e3 * ff),
          aD: {
            width: tf.canvas.width,
            height: tf.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, bf) : "bitmap" === this.grab.path ? this.grabBitmap(tf.canvas, bf) : this.grabVideoFrame(tf.canvas, bf)
      }
      requestStreamFrame(ff, tf) {
        this.pendingGrab = tf;
        try {
          ff.request()
        } catch (If) {
          return this.pendingGrab = null, void this.grabFailed(If)
        }
        tf.syncMs = performance.now() - tf.startMs
      }
      grabVideoFrame(ff, tf) {
        let If;
        try {
          If = new VideoFrame(ff, {
            timestamp: tf.timestampUs
          })
        } catch (bf) {
          return void this.grabFailed(bf)
        }
        this.deliver(If, tf), this.recordCost(Math.max(2 * (performance.now() - tf.startMs), this.frameCostFloorMs))
      }
      grabBitmap(ff, tf) {
        const If = this.grab.cssSize(),
          bf = function(ff, tf, If) {
            const bf = tf.width * tf.height < ff.width * ff.height ? tf : ff;
            let ef = zt(Math.max(bf.width, 64)),
              Lf = zt(Math.max(bf.height, 64));
            if (ut({
                width: ef,
                height: Lf
              }) > If) {
              const ff = ef,
                tf = Lf;
              for (ef = zt(ef * Math.sqrt(16 * If * 16 / (ef * Lf))), Lf = zt(ef * tf / ff); ut({
                  width: ef,
                  height: Lf
                }) > If;) ef -= 2, Lf = zt(ef * tf / ff)
            }
            return {
              width: ef,
              height: Lf
            }
          }(0 === If.width ? tf.aD : If, tf.aD, this.grab.maxMacroblocks);
        this.pendingGrab = tf, createImageBitmap(ff, {
          resizeWidth: bf.width,
          resizeHeight: bf.height,
          resizeQuality: "low"
        }).then((ff => {
          this.pendingGrab === tf ? (this.pendingGrab = null, this.deliverMeasured(ff, tf)) : ff.close()
        }), (ff => {
          this.pendingGrab === tf && (this.pendingGrab = null, this.grabFailed(ff))
        })), tf.syncMs = performance.now() - tf.startMs
      }
      onStreamFrame(ff) {
        const tf = this.pendingGrab;
        if (null === tf) return;
        this.pendingGrab = null;
        const If = performance.now();
        let bf;
        try {
          bf = new VideoFrame(ff, {
            timestamp: tf.timestampUs
          })
        } catch (ef) {
          return void this.grabFailed(ef)
        }
        tf.syncMs += performance.now() - If, this.deliverMeasured(bf, tf)
      }
      deliverMeasured(ff, tf) {
        const If = performance.now();
        this.deliver(ff, tf), this.recordCost(Math.max(tf.syncMs + performance.now() - If, this.frameCostFloorMs))
      }
      deliver(ff, tf) {
        const If = {
          type: "frame",
          image: ff,
          timestampUs: tf.timestampUs,
          aD: tf.aD,
          captureFps: tf.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(If, [ff])
        } catch (bf) {
          return ff.close(), void this.grabFailed(bf)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(ff) {
        this.budget.record(ff), this.applyFps()
      }
      grabFailed(ff) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", ff);
        !(ff instanceof DOMException && "InvalidStateError" === ff.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${ff instanceof Error?ff.message:String(ff)}`))
      }
      applyFps() {
        const ff = this.budgetedFps();
        if (ff === this.captureFps) return;
        this.captureFps = ff, this.frameLimiter.setMaxFps(ff);
        const tf = this.budgetMsPerSecond > 0 && this.budget.paused;
        tf !== this.paused && (this.paused = tf, this.events.pausedChanged(tf, this.budget.averageCostMs), tf && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var Ut = If(1490);
    class Jt {
      constructor(ff) {
        this.events = ff, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var ff;
        const tf = (0, Ut.R)().gameRender();
        if (null === tf || tf.canvas === this.canvas) return tf;
        const If = null !== this.canvas;
        return this.canvas = tf.canvas, this.observe(tf.canvas, null !== (ff = tf.contextEvents) && void 0 !== ff ? ff : tf.canvas), If ? this.events.onCanvasSwapped(tf) : this.events.onFirstCanvas(tf), tf
      }
      stop() {
        var ff, tf;
        null === (ff = this.resizeObserver) || void 0 === ff || ff.disconnect(), null === (tf = this.listeners) || void 0 === tf || tf.abort()
      }
      observe(ff, tf) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: If
        } = this.listeners;
        tf.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: If
        }), tf.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: If
        });
        const bf = ff.getBoundingClientRect();
        this.size = {
          width: Math.round(bf.width),
          height: Math.round(bf.height)
        }, this.resizeObserver = new ResizeObserver((ff => {
          const tf = ff[ff.length - 1].contentRect,
            If = {
              width: Math.round(tf.width),
              height: Math.round(tf.height)
            };
          0 !== If.width && 0 !== If.height && (this.size = If, this.events.onResized(If))
        })), this.resizeObserver.observe(ff)
      }
    }
    const rt = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      Tt = 12e4;
    class Ot extends Error {
      constructor(ff, tf) {
        super(tf), this.reason = ff
      }
    }
    class kt {
      constructor(ff, tf, If, bf, ef) {
        this.access = ff, this.uploadToken = tf, this.transport = If, this.callbacks = bf, this.options = ef, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(ff) {
        return this.segments.has(ff)
      }
      open(ff, tf) {
        this.segments.set(ff, {
          journalId: ff,
          sequence: tf,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(ff, tf) {
        const If = this.segments.get(ff);
        if (void 0 !== If) {
          If.parts.push(tf), If.bytes += tf.bytes.byteLength, !If.cut && null === If.totalParts && If.bytes > this.options.maxHeldBytes / 2 && (If.cut = !0, this.callbacks.cut());
          for (const ff of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(ff, "byteCap"), this.downUntilMs = this.options.nowMs() + Tt
          }
          this.pump()
        }
      }
      close(ff, tf) {
        const If = this.segments.get(ff);
        void 0 !== If && (If.totalParts = tf, this.pump())
      }
      forget(ff) {
        this.segments.delete(ff)
      }
      releaseAll() {
        for (const ff of this.segments.values()) ff.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: ff.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let ff = 0;
        for (const tf of this.segments.values()) ff += tf.bytes;
        return ff
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let tf = this.nextWork(); null !== tf; tf = this.nextWork()) try {
            await this.advance(tf)
          } catch (ff) {
            const If = ff instanceof Ot ? ff.reason : "unreachable",
              bf = "unreachable" === If || "refused" === If;
            console.warn(`Session replay part joiner failed on video segment ${tf.sequence}; uploading ${bf?"every held segment":"it"} straight to storage.`, ff), "unreachable" === If && (this.downUntilMs = this.options.nowMs() + Tt);
            for (const ef of bf ? [...this.segments.values()] : [tf]) this.handBack(ef, If)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const ff of this.segments.values())
          if (ff.sentParts < ff.parts.length || ff.totalParts === ff.parts.length) return ff;
        return null
      }
      async advance(ff) {
        if (ff.sentParts < ff.parts.length) return this.expectHeld(await this.sendPart(ff, ff.parts[ff.sentParts])), void ff.sentParts++;
        for (let tf = 0; this.owns(ff.journalId); tf++) {
          const If = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: ff.sequence,
            parts: ff.parts.length
          })));
          if (!this.owns(ff.journalId)) return;
          if ("stored" === If.outcome && If.stored.parts === ff.parts.length) return this.segments.delete(ff.journalId), void this.callbacks.stored(ff.journalId, ff.sequence, If.stored);
          if ("missing" !== If.outcome || tf >= 2) throw this.failure(If);
          for (const tf of If.parts) {
            if (!this.owns(ff.journalId)) return;
            const If = ff.parts[tf];
            if (void 0 === If) throw new Ot("missing", `the joiner asked for part ${tf} of ${ff.parts.length}`);
            this.expectHeld(await this.sendPart(ff, If))
          }
        }
      }
      sendPart(ff, tf) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: ff.sequence,
          index: tf.index,
          meta: {
            ...tf.meta,
            startMs: Math.round(tf.meta.startMs),
            endMs: Math.round(tf.meta.endMs)
          },
          completeUntilUs: tf.completeUntilUs
        }, tf.bytes)))
      }
      expectHeld(ff) {
        if ("buffered" !== ff.outcome) throw this.failure(ff)
      }
      failure(ff) {
        if ("refused" === ff.outcome) return this.refused = !0, new Ot("refused", `refused: ${ff.reason}`);
        const tf = "stored" === ff.outcome ? "shortStored" : "missing" === ff.outcome ? "missing" : "closed";
        return new Ot(tf, `answered ${ff.outcome}`)
      }
      async request(ff) {
        for (let If = 1;; If++) {
          try {
            return await ff()
          } catch (tf) {
            if (If >= 3) throw tf
          }
          await this.options.wait(1e3 * 2 ** (If - 1))
        }
      }
      handBack(ff, tf) {
        this.segments.delete(ff.journalId) && (this.stats.handBacks[tf]++, this.callbacks.handBack(ff.journalId, ff.sequence, ff.parts, ff.totalParts))
      }
    }
    const Kt = Vf.e;
    class lt {
      constructor(ff, tf, If, bf) {
        let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = ff, this.uploadToken = tf, this.nextTelemetrySequence = If, this.queuedDomAfter = bf, this.nowMs = ef, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(ff, tf, If, bf, ef) {
        const Lf = this.segment(ff, tf, If, bf);
        if (void 0 === ef) return void this.request(Lf, 0);
        const nf = ef.then((() => {
          this.stopped || this.segments.get(Qt(ff, tf)) !== Lf || Lf.requested || this.request(Lf, 0), this.videoDue === nf && (this.videoDue = null)
        }));
        this.videoDue = nf
      }
      async takeDom(ff) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, ff);
        const tf = this.dom;
        if ((null === tf || void 0 === tf ? void 0 : tf.sequence) !== ff) return;
        this.dom = null;
        const If = await tf.upload;
        return void 0 !== If && Bt(If, this.nowMs()) ? If.upload : void 0
      }
      async get(ff, tf, If, bf, ef) {
        const Lf = this.segment(ff, tf, If, ef),
          nf = Lf.requests.find((ff => bf >= ff.first && bf < ff.end));
        if (void 0 === this.valid(Lf, bf) && void 0 !== nf) {
          const ff = await nf.answer.catch((() => null));
          if (null !== ff && "rejected" in ff) return ff
        }
        let Ef = this.valid(Lf, bf);
        if (void 0 === Ef) {
          const ff = await this.request(Lf, bf).answer;
          if ("rejected" in ff) return ff;
          Ef = ff[0]
        }
        return Ef
      }
      takeTelemetry(ff) {
        const tf = this.telemetry;
        if ((null === tf || void 0 === tf ? void 0 : tf.sequence) === ff) return this.telemetry = null, Bt(tf.held, this.nowMs()) ? tf.held.target : void 0
      }
      peek(ff, tf, If) {
        const bf = this.segments.get(Qt(ff, tf));
        return void 0 === bf ? void 0 : this.valid(bf, If)
      }
      expire(ff, tf, If) {
        const bf = this.segments.get(Qt(ff, tf)),
          ef = null === bf || void 0 === bf ? void 0 : bf.held.get(If);
        if (void 0 !== bf && void 0 !== ef)
          for (const [Lf, nf] of bf.held) nf.expiresAtMs <= ef.expiresAtMs && bf.held.delete(Lf)
      }
      stop() {
        this.stopped = !0
      }
      forget(ff, tf) {
        this.segments.delete(Qt(ff, tf))
      }
      segment(ff, tf, If, bf) {
        const ef = Qt(ff, tf);
        let Lf = this.segments.get(ef);
        return void 0 === Lf && (Lf = {
          kind: ff,
          sequence: tf,
          contentType: If,
          slots: bf,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(ef, Lf)), Lf
      }
      valid(ff, tf) {
        const If = ff.held.get(tf);
        return void 0 !== If && Bt(If, this.nowMs()) ? If.target : void 0
      }
      telemetryToAskFor() {
        const ff = this.nextTelemetrySequence(),
          tf = this.telemetry;
        return this.telemetryAsked === ff || null !== tf && tf.sequence === ff && Bt(tf.held, this.nowMs()) ? null : ff
      }
      domToAskFor() {
        var ff;
        const tf = this.queuedDomAfter(this.domTaken);
        return null === tf || tf.sequence === (null === (ff = this.dom) || void 0 === ff ? void 0 : ff.sequence) ? null : tf
      }
      request(ff, tf) {
        const If = tf < ff.slots.count ? ff.slots.count : tf + 1,
          bf = this.nowMs();
        ff.requested = !0;
        const ef = "video" === ff.kind ? this.telemetryToAskFor() : null;
        null !== ef && (this.telemetryAsked = ef);
        const Lf = "video" === ff.kind ? this.domToAskFor() : null,
          nf = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: ff.kind,
            sequence: ff.sequence,
            contentType: ff.contentType,
            parts: {
              first: tf,
              count: If - tf,
              maxBytes: ff.slots.maxBytes
            },
            ...null === ef ? {} : {
              nextTelemetry: {
                sequence: ef,
                maxBytes: Kt
              }
            },
            ...null === Lf ? {} : {
              dom: Lf
            }
          });
        if (null !== Lf) {
          const ff = nf.then((ff => {
            if ("rejected" in ff || void 0 === ff.domUpload) return;
            const {
              expiresInSecs: tf,
              ...If
            } = ff.domUpload;
            return {
              upload: If,
              expiresAtMs: bf + 1e3 * tf
            }
          }), (() => {
            var ff;
            (null === (ff = this.dom) || void 0 === ff ? void 0 : ff.sequence) === Lf.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: Lf.sequence,
            upload: ff
          }
        }
        const Ef = nf.then((If => {
            var Lf, nf;
            if ("rejected" in If) return If;
            const Ef = bf + 1e3 * If.expiresInSecs;
            If.targets.forEach(((If, bf) => {
              ff.held.set(tf + bf, {
                target: If,
                expiresAtMs: Ef
              })
            }));
            return null !== ef && ef >= this.nextTelemetrySequence() && (null !== (Lf = null === (nf = this.telemetry) || void 0 === nf ? void 0 : nf.sequence) && void 0 !== Lf ? Lf : -1) <= ef && void 0 !== If.telemetryTarget && (this.telemetry = {
              sequence: ef,
              held: {
                target: If.telemetryTarget,
                expiresAtMs: Ef
              }
            }), If.targets
          })),
          af = {
            first: tf,
            end: If,
            answer: Ef
          };
        ff.requests.push(af);
        const df = () => {
          ff.requests.splice(ff.requests.indexOf(af), 1), null !== ef && this.telemetryAsked === ef && (this.telemetryAsked = null)
        };
        return Ef.then(df, df), af
      }
    }

    function Bt(ff, tf) {
      return ff.expiresAtMs - 6e4 > tf
    }

    function Qt(ff, tf) {
      return `${ff}:${tf}`
    }
    const Yt = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function At(ff) {
      return new Promise((tf => {
        const If = () => {
            clearTimeout(bf), window.removeEventListener("online", If), tf()
          },
          bf = setTimeout(If, ff);
        window.addEventListener("online", If)
      }))
    }
    const St = ["video", "dom"],
      Vt = "video",
      jt = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      Rt = "an earlier part of its segment was dropped",
      Pt = new Set([403, 408, 409, 429]),
      yt = new Set(["RequestTimeout", "IncompleteBody"]);
    class mt {
      constructor(ff, tf, If, bf) {
        this.transport = ff, this.uploadToken = tf, this.options = If, this.callbacks = bf, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new lt(ff, tf, (() => {
          var ff;
          return null !== (ff = this.nextSequence.get("telemetry")) && void 0 !== ff ? ff : 0
        }), (ff => {
          const tf = this.queue.find((tf => "dom" === tf.kind && tf.sequence > ff));
          return void 0 === tf ? null : {
            sequence: tf.sequence,
            byteLength: tf.bytes.byteLength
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
        return this.queue.map((ff => {
          let {
            kind: tf,
            sequence: If,
            meta: bf
          } = ff;
          return {
            kind: tf,
            sequence: If,
            meta: bf
          }
        }))
      }
      openSegment(ff, tf, If, bf) {
        const ef = this.takeSequence(ff);
        return this.prefetchTargets(ff, ef, tf, If, bf), ef
      }
      prefetchTargets(ff, tf, If, bf, ef) {
        this.stopped || this.targets.prefetch(ff, tf, If, bf, ef)
      }
      peekTarget(ff, tf, If) {
        return this.targets.peek(ff, tf, If)
      }
      closeSegment(ff, tf) {
        this.targets.forget(ff, tf), ff === Vt && this.brokenSegments.delete(tf)
      }
      enqueue(ff) {
        var tf, If, bf;
        const ef = null !== (tf = null !== (If = null === (bf = ff.part) || void 0 === bf ? void 0 : bf.sequence) && void 0 !== If ? If : ff.sequence) && void 0 !== tf ? tf : null;
        if (this.stopped) return this.callbacks.onDropped(ff, "uploader stopped", ef), null;
        if (null !== ef && ff.kind === Vt && this.brokenSegments.has(ef)) return this.callbacks.onDropped(ff, Rt, ef), null;
        "still" === ff.kind && this.removeQueued(ff.kind);
        const Lf = {
            ...ff,
            sequence: null !== ef && void 0 !== ef ? ef : this.takeSequence(ff.kind)
          },
          nf = this.queue.findIndex(((tf, If) => (If > 0 || !this.uploadInFlight) && jt[tf.kind] > jt[ff.kind]));
        return this.queue.splice(-1 === nf ? this.queue.length : nf, 0, Lf), this.queuedBytes += ff.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(Lf) ? Lf.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const ff of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= ff.bytes.byteLength, this.callbacks.onDropped(ff, "uploader stopped", ff.sequence)
      }
      takeSequence(ff) {
        var tf;
        const If = null !== (tf = this.nextSequence.get(ff)) && void 0 !== tf ? tf : 0;
        return this.nextSequence.set(ff, If + 1), If
      }
      removeQueued(ff) {
        for (let tf = this.queue.length - 1; tf >= (this.uploadInFlight ? 1 : 0); tf--)
          if (this.queue[tf].kind === ff) {
            const [ff] = this.queue.splice(tf, 1);
            this.queuedBytes -= ff.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const ff of St)
          for (const tf of [!1, !0])
            for (let If = this.uploadInFlight ? 1 : 0; If < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const bf = this.queue[If];
              if (bf.kind !== ff || !0 === bf.dropLast && !tf) {
                If++;
                continue
              }
              const [ef] = this.queue.splice(If, 1);
              this.queuedBytes -= ef.bytes.byteLength, this.callbacks.onDropped(ef, "backlog over cap", ef.sequence), this.segmentBroken(ef)
            }
      }
      segmentBroken(ff) {
        if (void 0 !== ff.part && ff.kind === Vt) {
          this.brokenSegments.add(ff.sequence);
          for (let tf = this.queue.length - 1; tf >= (this.uploadInFlight ? 1 : 0); tf--) {
            const If = this.queue[tf];
            If.kind === Vt && void 0 !== If.part && If.sequence === ff.sequence && (this.queue.splice(tf, 1), this.queuedBytes -= If.bytes.byteLength, this.callbacks.onDropped(If, Rt, If.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const ff = this.queue[0];
            this.uploadInFlight = !0;
            const tf = await this.upload(ff);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= ff.bytes.byteLength, "uploaded" !== tf.type ? (this.callbacks.onDropped(ff, tf.reason, ff.sequence), this.segmentBroken(ff), "refused" !== tf.type || this.stopped || "telemetry" !== ff.kind || (console.warn(`Session replay uploads refused (${tf.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(tf.reason))) : this.callbacks.onUploaded(ff, ff.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(ff) {
        let tf = null,
          If = 0;
        for (let ef = 1;; ef++) {
          try {
            if (null === tf) {
              const If = await this.requestTarget(ff);
              if ("rejected" in If) {
                if (!If.retryable) return {
                  type: "refused",
                  reason: If.reason
                };
                throw new Error(`rejected for now: ${If.reason}`)
              }
              tf = If
            }
            try {
              "put" === tf.type ? await this.transport.put(tf.url, ff.bytes, ff.contentType, tf.ifNoneMatch) : await this.transport.post(tf.target, ff.bytes, ff.contentType)
            } catch (bf) {
              if (bf instanceof tt.e && null !== bf.status && bf.status < 500 && !Pt.has(bf.status) && (null === bf.storageCode || !yt.has(bf.storageCode))) return console.warn(`Session replay ${ff.kind} segment ${ff.sequence} refused by storage:`, bf), {
                type: "dropped",
                reason: bf.message
              };
              throw bf
            }
            return {
              type: "uploaded"
            }
          } catch (bf) {
            const ef = bf instanceof Error ? bf.message : String(bf),
              Lf = void 0 === ff.part ? "" : ` part ${ff.part.index}`;
            if (console.warn(`Session replay ${ff.kind} segment ${ff.sequence}${Lf} upload failed:`, bf), bf instanceof tt.e && (403 === bf.status && (tf = null, void 0 !== ff.part && this.targets.expire(ff.kind, ff.sequence, ff.part.index)), ++If >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: ef
            }
          }
          const Lf = Math.min(3e4, this.options.baseBackoffMs * 2 ** (ef - 1));
          if (await this.options.wait(Lf * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(ff) {
        const {
          part: tf
        } = ff;
        if (void 0 !== tf) {
          const If = await this.targets.get(ff.kind, ff.sequence, ff.contentType, tf.index, tf.slots);
          return "rejected" in If ? If : {
            type: "post",
            target: If
          }
        }
        const If = "dom" === ff.kind ? await this.targets.takeDom(ff.sequence) : void 0;
        if (void 0 !== If) return {
          type: "put",
          url: If.uploadUrl,
          ifNoneMatch: If.ifNoneMatch
        };
        const bf = "telemetry" === ff.kind && ff.bytes.byteLength <= Kt ? this.targets.takeTelemetry(ff.sequence) : void 0;
        if (void 0 !== bf) return {
          type: "post",
          target: bf
        };
        const ef = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: ff.kind,
          sequence: ff.sequence,
          contentType: ff.contentType,
          byteLength: ff.bytes.byteLength
        });
        return "rejected" in ef ? ef : {
          type: "put",
          url: ef.uploadUrl,
          ifNoneMatch: ef.ifNoneMatch
        }
      }
    }

    function ht(ff) {
      return 8 + ff
    }
    class vt {
      constructor(ff, tf, If, bf, ef) {
        let Lf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = ff, this.slots = tf, this.manifest = If, this.journal = bf, this.cut = ef, this.joiner = Lf, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(ff, tf) {
        switch (ff.type) {
          case "videoSegmentOpened": {
            var If, bf;
            if (null !== (If = this.joiner) && void 0 !== If && If.accepting) {
              var ef;
              const tf = this.uploader.takeSequence("video");
              this.joiner.open(ff.journalId, tf), this.openJournalId = ff.journalId, null === (ef = this.journal) || void 0 === ef || ef.videoQueued(ff.journalId, tf);
              break
            }
            const Lf = this.uploader.openSegment("video", "video/mp4", this.slots, tf);
            this.segments.set(ff.journalId, {
              sequence: Lf,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = ff.journalId, null === (bf = this.journal) || void 0 === bf || bf.videoQueued(ff.journalId, Lf);
            break
          }
          case "videoPart": {
            var Lf;
            if (null !== (Lf = this.joiner) && void 0 !== Lf && Lf.owns(ff.journalId)) {
              const {
                index: tf,
                bytes: If,
                meta: bf,
                completeUntilUs: ef,
                completeUntilIndex: Lf
              } = ff;
              this.joiner.addPart(ff.journalId, {
                index: tf,
                bytes: If,
                meta: bf,
                completeUntilUs: ef,
                completeUntilIndex: Lf
              });
              break
            }
            const tf = this.segments.get(ff.journalId);
            void 0 !== tf && this.enqueuePart(ff.journalId, tf.sequence, ff);
            break
          }
          case "videoSegmentClosed": {
            var nf;
            if (null !== (nf = this.joiner) && void 0 !== nf && nf.owns(ff.journalId)) {
              var Ef;
              if (this.openJournalId === ff.journalId && (this.openJournalId = null), ff.parts > 0) this.joiner.close(ff.journalId, ff.parts);
              else this.joiner.forget(ff.journalId), null === (Ef = this.journal) || void 0 === Ef || Ef.videoSettled(ff.journalId);
              break
            }
            const tf = this.segments.get(ff.journalId);
            if (void 0 === tf) break;
            tf.totalParts = ff.parts, this.openJournalId === ff.journalId && (this.openJournalId = null), this.maybeDone(ff.journalId, tf);
            break
          }
        }
      }
      joinedStored(ff, tf, If) {
        this.manifest.setVideoSegment(tf, If.meta, null), this.storedWhole.set(tf, ff)
      }
      joinedHandedBack(ff, tf, If, bf) {
        const ef = {
          sequence: tf,
          settledParts: 0,
          totalParts: bf,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(ff, ef), this.uploader.prefetchTargets("video", tf, "video/mp4", this.slots);
        for (const Lf of If) this.enqueuePart(ff, tf, Lf)
      }
      enqueuePart(ff, tf, If) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: If.bytes,
          meta: {
            type: "video",
            meta: If.meta,
            journalId: ff,
            index: If.index,
            completeUntilUs: If.completeUntilUs,
            completeUntilIndex: If.completeUntilIndex
          },
          part: {
            sequence: tf,
            index: If.index,
            slots: this.slots
          }
        })
      }
      landed(ff, tf) {
        if (null !== ff.completeUntilUs && ff.meta.endMs > ff.meta.startMs) {
          var If, bf;
          const ef = this.segments.get(ff.journalId);
          void 0 !== ef && (ef.landedParts = ff.index + 1), this.manifest.setVideoSegment(tf, ff.meta, ff.index + 1), null === (If = this.journal) || void 0 === If || If.videoPartLanded(ff.journalId, {
            partsLanded: ff.index + 1,
            completeUntilUs: ff.completeUntilUs,
            meta: ff.meta
          }, null !== (bf = ff.completeUntilIndex) && void 0 !== bf ? bf : 0)
        }
        this.settled(ff)
      }
      dropped(ff) {
        this.settled(ff), ff.journalId === this.openJournalId && ff.journalId !== this.cutJournalId && (this.cutJournalId = ff.journalId, this.cut())
      }
      listed(ff, tf) {
        if (null !== tf)
          for (const [bf, ef] of this.segments) ef.sequence === ff && (ef.listedParts = Math.max(ef.listedParts, tf), this.maybeDone(bf, ef));
        else {
          const tf = this.storedWhole.get(ff);
          var If;
          void 0 !== tf && (this.storedWhole.delete(ff), null === (If = this.journal) || void 0 === If || If.videoSettled(tf))
        }
      }
      settled(ff) {
        const tf = this.segments.get(ff.journalId);
        void 0 !== tf && (tf.settledParts++, this.maybeDone(ff.journalId, tf))
      }
      maybeDone(ff, tf) {
        if (null === tf.totalParts || tf.settledParts < tf.totalParts) return;
        const If = tf.listedParts >= tf.landedParts;
        var bf, ef;
        tf.uploaded || (tf.uploaded = !0, this.uploader.closeSegment("video", tf.sequence), If || null === (bf = this.journal) || void 0 === bf || bf.videoUploaded(ff));
        If && (this.segments.delete(ff), null === (ef = this.journal) || void 0 === ef || ef.videoSettled(ff))
      }
    }
    var Nt = If(5371),
      Gt = If(6533),
      Zt = If(6509);
    const xt = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (it = 64, Mt = Bf.j, 9 + it * ht(Mt))
    };
    var it, Mt;
    const Wt = {
        msPerSecond: Lf.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: Lf.desktop.captureFrameCostFloorMs
      },
      qt = {
        count: 1,
        maxBytes: xt.maxBytes
      };
    class gt {
      constructor(ff, tf) {
        this.deps = ff, this.videoStatus = tf, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new Jt({
          onFirstCanvas: ff => {
            void 0 === ff.noVideo ? this.attachToCanvas(ff) : (0, Gt.l)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = ff.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: ff => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== ff.noVideo ? this.videoUnavailable(ff.noVideo) : null !== this.capture && (this.capture.start(ff), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: ff => {
            this.postToWorker({
              type: "resize",
              cssSize: ff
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
      attachToCanvas(ff) {
        const tf = this.deps.videoConfig;
        let If = null,
          bf = "video";
        if ("recorded_stills" === this.videoStatus ? (If = () => {
            this.startStills(ff)
          }, bf = "stills") : "no_game" === this.videoStatus && null !== tf && (If = () => {
            this.startVideo(ff, tf), this.setVideoStatus("not_filmed", null)
          }), null !== If) try {
          If()
        } catch (ef) {
          console.warn(`Session replay couldn't start its ${bf}; recording DOM and events without it.`, ef), this.videoUnavailable(`${bf} couldn't start: ${ef instanceof Error?ef.message:String(ef)}`)
        }
      }
      startVideo(ff, tf) {
        var If, bf, ef;
        const Lf = new Dt,
          nf = (0, Bf.p)(tf),
          Ef = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          af = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => df), Ef),
          df = new vt(this.deps.uploader, nf, this.deps.manifest, this.deps.journal, Ef, af);
        this.beginCapture(Lf, df), this.joiner = af, this.deps.debug.joiner = null !== (If = null === af || void 0 === af ? void 0 : af.stats) && void 0 !== If ? If : null;
        const sf = (0, Gf.getOperatingSystem)(),
          Df = (0, Nf.d)();
        this.postToWorker({
          type: "init",
          videoConfig: tf,
          partPlan: {
            ...nf,
            partDurationMs: tf.partDurationMs,
            keyframeIntervalMs: tf.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: tf.softwareEncoderPlatforms.includes(sf),
            preferQualityLatency: "ios" === sf
          },
          journalRecordingId: null !== (bf = null === (ef = this.deps.journal) || void 0 === ef ? void 0 : ef.recordingId) && void 0 !== bf ? bf : null
        });
        const zf = function(ff, tf, If, bf) {
          const ef = bf && ff.streamGrabEngines.includes(If) ? "stream" : ff.videoFrameGrabPlatforms.includes(tf) ? "videoFrame" : "bitmap";
          return {
            path: ef,
            frameCostFloorMs: Math.max(ff.captureFrameCostFloorMs, "stream" === ef ? 2.5 : 0, "ios" === tf ? 3.5 : 0)
          }
        }(tf, sf, Df, Ct.isSupported() && !ff.renderer.endsWith("webgpu"));
        this.capture = new wt(Lf, tf.maxFps, {
          msPerSecond: tf.captureBudgetMsPerSecond,
          frameCostFloorMs: zf.frameCostFloorMs
        }, {
          path: zf.path,
          maxMacroblocks: tf.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: ff => {
            this.endVideo(), this.videoStopped("stopped_error", ff)
          },
          pausedChanged: Zt.g
        }), this.capture.start(ff)
      }
      startStills(ff) {
        const tf = new Dt,
          If = new vt(this.deps.uploader, qt, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(tf, If), this.postToWorker({
          type: "stillsInit",
          plan: xt
        }), this.capture = new wt(tf, 2, Wt, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: ff => {
            this.endVideo(), this.videoStopped("stopped_error", ff)
          },
          pausedChanged: Zt.g
        }), this.capture.start(ff)
      }
      beginCapture(ff, tf) {
        ff.onmessage = ff => {
          this.onWorkerMessage(ff.data, tf)
        }, ff.onerror = tf => {
          console.error("Session replay video worker error.", tf.message), this.worker === ff && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${tf.message||"it didn't load"}`))
        }, this.worker = ff, this.uploads = tf, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(ff, tf, If) {
        return new kt(ff, this.deps.recording.uploadToken, new bt(ff.url), {
          stored: (ff, If, bf) => {
            tf().joinedStored(ff, If, bf), this.deps.pageExit.segmentLanded()
          },
          handBack: (ff, If, bf, ef) => {
            tf().joinedHandedBack(ff, If, bf, ef)
          },
          cut: If
        }, {
          wait: At,
          nowMs: Date.now,
          maxHeldBytes: rt[this.deps.platformType]
        })
      }
      onWorkerMessage(ff, tf) {
        var If, bf, ef, Lf;
        switch (ff.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), tf.onWorkerMessage(ff, "videoSegmentOpened" === ff.type ? null === (If = this.deps.dom()) || void 0 === If ? void 0 : If.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(ff, document.hidden);
            break;
          case "stats":
            ef = this.deps.debug, Lf = ff.stats, ef.workerStats.push(Lf), ef.workerStats.length > 120 && ef.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(ff.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = ff.level, null === (bf = this.capture) || void 0 === bf || bf.setMaxFps(ff.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, Yf.d)(),
              level: ff.level,
              maxFps: ff.maxFps,
              reason: ff.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${ff.level} (${ff.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(ff.reason)
        }
      }
      videoUnavailable(ff) {
        var tf, If;
        null === (tf = this.capture) || void 0 === tf || tf.stop(), this.capture = null, null === (If = this.worker) || void 0 === If || If.terminate(), this.worker = null, this.videoStopped("stopped_error", ff)
      }
      videoStopped(ff, tf) {
        (0, Gt.l)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = tf, "stopped_error" === ff && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(ff, tf))
      }
      setVideoStatus(ff, tf) {
        this.videoStatus = ff, (0, Gt.l)(ff) || (0, Nt.h)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, Zt.j)(ff, tf)
      }
      maybeLogStats(ff) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const tf = Math.round(1e3 * ff.encodedFrames / ff.windowMs);
        console.warn(`Session replay stats: ${tf} fps encoded, ${ff.encodeWidth}x${ff.encodeHeight} ${ff.hardwareAcceleration}`)
      }
      onCellular() {
        (0, Gt.l)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var ff;
        null === (ff = this.capture) || void 0 === ff || ff.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const tf = this.worker;
        this.worker = null, setTimeout((() => {
          null === tf || void 0 === tf || tf.terminate()
        }), 15e3)
      }
      postToWorker(ff) {
        var tf;
        null === (tf = this.worker) || void 0 === tf || tf.postMessage(ff)
      }
    }
    const pt = 3 * Vf.e / 4,
      Ft = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var Ht = If(40902);
    const fI = {
        count: 1,
        maxBytes: Bf.j
      },
      tI = "image/jpeg";
    class II {
      constructor(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Vf.i;
        this.uploader = ff, this.manifest = tf, this.relay = If, this.keepalive = bf, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(ff, tf) {
        let {
          bytes: If,
          small: bf,
          atMs: ef
        } = ff;
        const Lf = If.byteLength <= fI.maxBytes ? If : bf;
        null !== Lf && (this.latest = {
          bytes: Lf,
          small: bf,
          atMs: ef
        }, tf && this.upload())
      }
      upload() {
        var ff, tf;
        const If = this.latest;
        if (this.stopped || null === If || If.atMs <= (null !== (ff = null === (tf = this.queued) || void 0 === tf ? void 0 : tf.atMs) && void 0 !== ff ? ff : -1 / 0)) return;
        const bf = this.takeSequence();
        this.queued = {
          atMs: If.atMs,
          sequence: bf
        }, this.uploader.enqueue({
          kind: "still",
          contentType: tI,
          bytes: If.bytes,
          meta: {
            type: "still",
            atMs: If.atMs,
            sequence: bf
          },
          part: {
            sequence: bf,
            index: 0,
            slots: fI
          }
        })
      }
      landed(ff) {
        this.manifest.setStill(ff.atMs, ff.sequence), this.uploader.closeSegment("still", ff.sequence)
      }
      dropped(ff) {
        this.uploader.closeSegment("still", ff.sequence)
      }
      beacon() {
        var ff, tf, If, bf;
        const ef = this.latest;
        if (this.stopped || null === ef || ef.atMs <= (null !== (ff = null === (tf = this.manifest.contents.still) || void 0 === tf ? void 0 : tf.atMs) && void 0 !== ff ? ff : -1 / 0)) return;
        const Lf = (null === (If = this.queued) || void 0 === If ? void 0 : If.atMs) === ef.atMs ? this.queued : null;
        if (null !== Lf && this.keepalive.isInFlight(tI)) return void this.manifest.setStill(ef.atMs, Lf.sequence);
        const nf = null !== (bf = null === Lf || void 0 === Lf ? void 0 : Lf.sequence) && void 0 !== bf ? bf : this.nextSequence,
          Ef = this.uploader.peekTarget("still", nf, 0);
        if (void 0 !== Ef)
          for (const af of [ef.bytes, ef.small])
            if (null !== af && this.sendBeacon(Ef, af)) return null === Lf && this.takeSequence(), void this.manifest.setStill(ef.atMs, nf)
      }
      sendBeacon(ff, tf) {
        var If, bf;
        const ef = null !== (If = null === (bf = this.relay) || void 0 === bf ? void 0 : bf.beacon({
          method: "POST",
          url: ff.url,
          fields: ff.fields
        }, tf, tI, this.keepalive)) && void 0 !== If ? If : null;
        if (null !== ef) return ef;
        const {
          form: Lf,
          byteLength: nf
        } = (0, Ht.k)(ff, tf, tI);
        return this.keepalive.sendUploadBeacon(ff.url, Lf, nf)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const ff = this.nextSequence++;
        return this.prefetchNext(), ff
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, tI, fI)
      }
    }
    var bI = If(6521),
      eI = If(40910),
      LI = If(40912),
      nI = If(40927),
      EI = If(8633),
      aI = If(8642);

    function dI(ff) {
      return 50 * Math.floor(ff / 50)
    }
    class cI {
      constructor() {
        this.writer = new EI.c((0, Yf.d)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(ff, tf, If) {
        null !== ff && (this.setActionBits(ff.getActionBits(), (0, Yf.d)()), this.setPointerLocked(ff.isPointerLocked(), (0, Yf.d)()), this.unsubscribers.push(ff.onKey(((ff, tf, bf, ef, Lf, nf) => {
          const Ef = (0, aI.f)(ff);
          Lf || !If ? this.writer.writeKey(dI(nf), Ef, tf, bf, ef) : 0 !== Ef && null === (0, aI.j)(ff) && this.writer.writeKey(dI(nf), 0, tf, bf, ef)
        })), ff.onActions(((ff, tf) => {
          this.setActionBits(ff, tf)
        })), ff.onPointerLock(((ff, tf) => {
          this.setPointerLocked(ff, tf)
        })))), this.unsubscribers.push((0, Ut.I)((() => {
          const ff = (0, Ut.f)();
          this.writer.writeFrame((0, Yf.d)() - ff, ff), this.framesSinceFpsSample++, tf()
        })))
      }
      writeState(ff, tf) {
        this.writer.writeState((0, Yf.d)(), {
          backingWidth: ff.canvas.width,
          backingHeight: ff.canvas.height,
          cssWidth: ff.cssWidth,
          cssHeight: ff.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: ff.renderer,
          pingMs: ff.pingMs,
          hidden: tf,
          qualityLevel: ff.qualityLevel
        })
      }
      writeEvent(ff) {
        this.writer.writeEvent((0, Yf.d)(), ff)
      }
      sampleFps() {
        const ff = performance.now(),
          tf = ff - this.lastFpsSampleMs,
          If = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = ff, this.framesSinceFpsSample = 0, 0 === If || tf <= 0 ? null : 1e3 * If / tf
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const ff = this.writer.chunkStartMs,
          tf = (0, Yf.d)(),
          If = this.writer.takeChunk(tf);
        return 0 !== this.actionBits && this.writer.writeActions(tf, this.actionBits), this.pointerLocked && this.writer.writeEvent(tf, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: If,
          startMs: ff,
          endMs: tf
        }
      }
      stop() {
        for (const ff of this.unsubscribers) ff();
        this.unsubscribers = []
      }
      setPointerLocked(ff, tf) {
        ff !== this.pointerLocked && (this.pointerLocked = ff, this.writer.writeEvent(tf, ff ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(ff, tf) {
        ff !== this.actionBits && (this.actionBits = ff, this.writer.writeActions(dI(tf), ff))
      }
    }
    var sI = If(40933);
    class DI {
      constructor(ff, tf) {
        var If;
        this.recording = ff, this.telemetry = new cI, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const bf = tf.dryRun ? null : null !== (If = ff.partJoiner) && void 0 !== If ? If : null,
          ef = null === bf ? null : (0, ft.h)(et(bf)),
          nf = tf.dryRun ? new Ht.e : new Ht.h((0, Sf.d)().segmentUploadUrl, {
            relay: ef
          }),
          Ef = tf.dryRun ? function(ff) {
            var tf, If, bf, ef;
            const nf = Lf[ff],
              Ef = qf("replayLowMemoryFps");
            return {
              ...nf,
              maxFps: null !== (tf = qf("replayMaxFps")) && void 0 !== tf ? tf : nf.maxFps,
              maxMacroblocks: null !== (If = qf("replayMaxMacroblocks")) && void 0 !== If ? If : nf.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (bf = qf("replayCaptureBudgetMs")) && void 0 !== bf ? bf : nf.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (ef = qf("replayCaptureCostFloorMs")) && void 0 !== ef ? ef : nf.captureFrameCostFloorMs,
              softwareEncoderPlatforms: gf("replayEncoder", "software", "hardware", nf.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: gf("replayGrab", "videoFrame", "bitmap", nf.videoFrameGrabPlatforms),
              streamGrabEngines: pf(nf.streamGrabEngines),
              lowMemoryVideo: null === Ef ? nf.lowMemoryVideo : {
                ...nf.lowMemoryVideo,
                maxFps: Ef
              }
            }
          }(tf.platformType) : ff.videoConfig && (df = ff.videoConfig, sf = tf.platformType, {
            ...Lf[sf],
            ...df
          });
        var df, sf;
        const Df = (0, Gt.e)(Ef);
        this.videoConfig = Ef && (0, Gt.g)(Ef), (0, Nt.h)((0, Gt.l)(Df) ? "video" : "dom_only", ff), this.manifest = new mf(ff.recordingId, ff.uploadToken, !tf.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: ff.expiresAtMs - 6e4,
          onSend: ff => {
            var tf;
            null === (tf = this.journal) || void 0 === tf || tf.manifestSent(ff)
          },
          onListed: ff => {
            let {
              list: tf,
              value: If
            } = ff;
            var bf, ef;
            if ("videoSegments" === tf) null === (bf = this.video.uploads) || void 0 === bf || bf.listed(If.sequence, null !== (ef = If.parts) && void 0 !== ef ? ef : null);
            else if ("telemetrySegments" === tf) {
              var Lf;
              null === (Lf = this.journal) || void 0 === Lf || Lf.telemetrySettled(If.sequence)
            } else {
              var nf;
              null === (nf = this.journal) || void 0 === nf || nf.domSettled(If.sequence)
            }
          }
        }), !tf.dryRun && nI.c.supported && (this.journal = new Et(new nI.c, ff, this.manifest.contents, (0, Sf.d)())), this.debug = function() {
          const ff = {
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
          return window.sessionReplayDebug = ff, ff
        }(), this.uploader = new mt(nf, ff.uploadToken, {
          ...Yt,
          maxBacklogBytes: Ft[tf.platformType],
          wait: At
        }, {
          onUploaded: (ff, tf) => {
            var If;
            this.debug.uploadedBytesByKind[ff.kind] = (null !== (If = this.debug.uploadedBytesByKind[ff.kind]) && void 0 !== If ? If : 0) + ff.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ff.meta, tf, ff.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (ff, tf, If) => {
            var bf;
            if (console.warn(`Session replay dropped a ${ff.kind} segment: ${tf}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ff.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (bf = this.video.uploads) || void 0 === bf || bf.dropped(ff.meta);
            else if ("still" === ff.meta.type) this.stills.dropped(ff.meta);
            else if ("telemetry" === ff.meta.type && null !== If) {
              var ef;
              null === (ef = this.journal) || void 0 === ef || ef.telemetrySettled(If)
            } else if ("dom" === ff.meta.type && null !== If) {
              var Lf;
              null === (Lf = this.journal) || void 0 === Lf || Lf.domSettled(If)
            }
          },
          onStopped: ff => {
            this.stop(`uploads refused: ${ff}`)
          }
        }), this.stills = new II(this.uploader, this.manifest, ef), this.pageExit = new dt({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var ff, tf;
            null === (ff = this.dom) || void 0 === ff || ff.cut(), null === (tf = this.dom) || void 0 === tf || tf.cutAfterNextBatch()
          },
          postToWorker: ff => {
            this.video.postToWorker(ff)
          },
          writeEvent: ff => {
            this.telemetry.writeEvent(ff)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var ff;
            null === (ff = this.video.joiner) || void 0 === ff || ff.releaseAll()
          }
        }), this.video = new gt({
          recording: ff,
          videoConfig: this.videoConfig,
          joinerAccess: bf,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: tf.dryRun ? {
            logStats: !0 === xf.l.getItem("replayLogStats")
          } : Wf,
          platformType: tf.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, Df);
        const zf = tf.dryRun ? function() {
          var ff;
          const tf = null !== (ff = (0, Mf.i)() ? Zf.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ff ? ff : xf.l.getItem("replayPostHogHost");
          return "string" === typeof tf && tf.length > 0 ? {
            apiHost: tf,
            projectApiKey: "dry-run"
          } : null
        }() : ff.posthog;
        if (this.ownFpsMonitor = null === zf ? new sI.d({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, af.f.subscribe("sessionReplayLowFps", (ff => {
            let {
              low: tf
            } = ff;
            this.isStopped || this.onLowFps(tf)
          })), af.f.subscribe("sessionReplayStayProgress", (ff => {
            !this.isStopped && this.manifest.updateCurrentStay(ff) && this.manifest.sendSoon()
          })), af.f.subscribe("sessionReplayGameQuit", (ff => {
            let {
              reasons: tf,
              gameName: If
            } = ff;
            tf.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(If) && this.pageExit.sendManifest()
          })), null !== tf.currentGame && (this.listStay(tf.currentGame), af.f.Os("sessionReplayStayOpened", tf.currentGame.gameNameWithVariation)), this.start(ff.expiresAtMs), this.dom = null, null !== zf) {
          const If = new Kf(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: ff => this.isStopped || this.pageExit.isHiding || document.hidden && !ff
          }, this.journal, new lf.c, tf.dryRun ? null : new vf(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = If, (0, Zt.c)({
            recording: ff,
            posthog: zf,
            videoStatus: this.video.videoStatus,
            dryRun: tf.dryRun,
            timelineJournal: this.journal,
            onDomBatch: ff => {
              If.add(ff)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var ff, tf;
        return null !== (ff = null === (tf = this.videoConfig) || void 0 === tf ? void 0 : tf.manifestIntervalMs) && void 0 !== ff ? ff : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(ff) {
        const {
          lobbyName: tf,
          ...If
        } = ff;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === tf ? If : {
          ...If,
          lobbyName: tf
        })
      }
      gameJoined(ff) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(ff), af.f.Os("sessionReplayStayOpened", ff.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(ff, tf) {
        this.isStopped || (this.manifest.addCreatorGrant(ff, tf), this.manifest.send())
      }
      onLowFps(ff) {
        this.lowFpsOpen = ff, ff && this.manifest.flagCurrentGame("lowFps")
      }
      start(ff) {
        const tf = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var ff;
          this.flushTelemetry(), null === (ff = this.dom) || void 0 === ff || ff.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, ff - Date.now() - 6e4))), this.pageExit.listen(tf), this.telemetry.attach((0, LI.c)(), (() => {
          var ff;
          null === (ff = this.video.capture) || void 0 === ff || ff.onAfterRender()
        }), (0, nf.y)(this.recording));
        for (const If of ["error", "unhandledrejection"]) window.addEventListener(If, (ff => {
          (0, eI.c)(ff) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: tf
        });
        (0, Gt.f)((() => {
          this.video.onCellular()
        }), tf), null !== this.journal && (0, bI.d)(tf)
      }
      stop(ff) {
        var tf, If;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${ff}`), this.debug.stoppedReason = ff, this.lifetime.abort();
          for (const ff of this.timers) clearTimeout(ff);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, Zt.n)(), this.telemetry.stop(), this.flushTelemetry(), null === (tf = this.dom) || void 0 === tf || tf.cut(), null === (If = this.dom) || void 0 === If || If.close(), this.video.endVideo(), this.manifest.send(), (0, Nt.h)("events_only", this.recording)
        }
      }
      onStateTick() {
        var ff, tf;
        const If = this.video.canvasWatch.check();
        if (null === If) return;
        const {
          cssSize: bf
        } = this.video.canvasWatch, ef = Ef.b.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (ff = If.backing) && void 0 !== ff ? ff : If.canvas,
          cssWidth: bf.width,
          cssHeight: bf.height,
          renderer: If.renderer,
          pingMs: ef,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= pt && this.flushTelemetry();
        const Lf = this.telemetry.sampleFps(),
          nf = document.hidden ? null : Lf;
        if (null === (tf = this.ownFpsMonitor) || void 0 === tf || tf.addSample(nf, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: nf,
            pingMs: ef
          }), null !== this.video.capture) {
          const {
            averageMs: ff,
            fps: tf,
            grabPath: If
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: ff,
            budgetFps: tf,
            grabPath: If
          }
        }
      }
      onSegmentUploaded(ff, tf, If) {
        var bf;
        if ("video" === ff.type) null === (bf = this.video.uploads) || void 0 === bf || bf.landed(ff, tf);
        else if ("still" === ff.type) this.stills.landed(ff);
        else if ("dom" === ff.type) {
          var ef;
          null === (ef = this.journal) || void 0 === ef || ef.domLanded(tf, ff.chunk), this.manifest.addDomSegment({
            sequence: tf,
            ...ff.chunk
          })
        } else {
          var Lf;
          null === (Lf = this.journal) || void 0 === Lf || Lf.telemetryLanded(tf, If, ff.startMs, ff.endMs), this.manifest.addTelemetrySegment(tf, ff.startMs, ff.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: ff,
          startMs: tf,
          endMs: If
        } = this.telemetry.takeChunk(), bf = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: ff,
          meta: {
            type: "telemetry",
            startMs: tf,
            endMs: If
          }
        });
        var ef;
        null !== bf && (null === (ef = this.journal) || void 0 === ef || ef.telemetryQueued(bf, ff, tf, If));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  37367: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      d: () => ef,
      f: () => Ef,
      j: () => Lf,
      l: () => nf
    });
    const bf = 4194304,
      ef = 16777216,
      Lf = 25,
      nf = 4096,
      Ef = 8192
  },
  37358: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      f: () => af,
      h: () => ef,
      j: () => Ef,
      n: () => nf,
      q: () => sf,
      s: () => df,
      t: () => Df
    });
    var bf = If(37367);
    const ef = "/v1/part",
      Lf = "/v1/finish",
      nf = "/v1/release",
      Ef = "/v1/relay",
      af = bf.c,
      df = 6e4,
      sf = 15e3;

    function Df(ff) {
      return Math.ceil(ff / 16384 * 1e3)
    }
  },
  8633: (ff, tf, If) => {
    If.d(tf, {
      c: () => Bf,
      g: () => Qf
    });
    var bf = If(8642);
    const ef = 827609666,
      Lf = 2,
      nf = 1,
      Ef = 13,
      af = 1,
      df = 2,
      sf = 3,
      Df = 4,
      zf = 5,
      uf = 7,
      Xf = 19,
      of = 6,
      Cf = 7,
      wf = 7,
      Uf = 1,
      Jf = 2,
      rf = 4,
      Tf = 65535,
      Of = 10,
      kf = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      Kf = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function lf(ff) {
      return Math.max(0, Math.min(Tf, Math.round(ff)))
    }
    class Bf {
      constructor(ff) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(ff)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - Ef
      }
      writeFrame(ff, tf) {
        this.reserve(uf);
        const If = this.view,
          bf = this.length;
        If.setUint8(bf, af), If.setUint32(bf + 1, this.timeUnits(ff), !0), If.setUint16(bf + 5, lf(100 * tf), !0), this.length += uf
      }
      writeState(ff, tf) {
        this.reserve(Xf);
        const If = this.view,
          bf = this.length;
        If.setUint8(bf, df), If.setUint32(bf + 1, this.timeUnits(ff), !0), If.setUint16(bf + 5, lf(tf.backingWidth), !0), If.setUint16(bf + 7, lf(tf.backingHeight), !0), If.setUint16(bf + 9, lf(tf.cssWidth), !0), If.setUint16(bf + 11, lf(tf.cssHeight), !0), If.setUint16(bf + 13, lf(100 * tf.devicePixelRatio), !0), If.setUint8(bf + 15, kf.indexOf(tf.renderer)), If.setUint16(bf + 16, null === tf.pingMs ? Tf : lf(Math.min(tf.pingMs, Tf - 1)), !0), If.setUint8(bf + 18, (tf.hidden ? 1 : 0) | (7 & tf.qualityLevel) << 1), this.length += Xf
      }
      writeEvent(ff, tf) {
        this.reserve(of);
        const If = this.length;
        this.view.setUint8(If, sf), this.view.setUint32(If + 1, this.timeUnits(ff), !0), this.view.setUint8(If + 5, Kf.indexOf(tf)), this.length += of
      }
      writeActions(ff, tf) {
        this.reserve(Cf);
        const If = this.length;
        this.view.setUint8(If, Df), this.view.setUint32(If + 1, this.timeUnits(ff), !0), this.view.setUint16(If + 5, tf, !0), this.length += Cf
      }
      writeKey(ff, tf, If, bf, ef) {
        this.reserve(wf);
        const Lf = this.length;
        this.view.setUint8(Lf, zf), this.view.setUint32(Lf + 1, this.timeUnits(ff), !0), this.view.setUint8(Lf + 5, tf), this.view.setUint8(Lf + 6, (If ? Uf : 0) | (bf ? Jf : 0) | (ef ? rf : 0)), this.length += wf
      }
      takeChunk(ff) {
        const tf = this.buffer.slice(0, this.length);
        return this.startChunk(ff), tf
      }
      startChunk(ff) {
        this.baseEpochMs = ff, this.view.setUint32(0, ef, !0), this.view.setUint8(4, Lf), this.view.setFloat64(5, ff, !0), this.length = Ef
      }
      timeUnits(ff) {
        return Math.max(0, Math.round((ff - this.baseEpochMs) * Of))
      }
      reserve(ff) {
        if (this.length + ff <= this.buffer.byteLength) return;
        const tf = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(tf).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = tf, this.view = new DataView(tf)
      }
    }

    function Qf(ff) {
      const tf = new DataView(ff),
        If = ff.byteLength < Ef ? 0 : tf.getUint8(4);
      if (If < nf || If > Lf || tf.getUint32(0, !0) !== ef) throw new Error(`Not a version ${nf}-${Lf} replay telemetry chunk`);
      const lf = tf.getFloat64(5, !0),
        Bf = {
          baseEpochMs: lf,
          inputRecorded: If >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        Qf = ff => lf + tf.getUint32(ff, !0) / Of;
      let Yf = Ef;
      for (; Yf < ff.byteLength;) {
        const ff = tf.getUint8(Yf);
        if (ff === af) Bf.frames.push({
          atMs: Qf(Yf + 1),
          cpuFrameMs: tf.getUint16(Yf + 5, !0) / 100
        }), Yf += uf;
        else if (ff === df) {
          var Af;
          const ff = tf.getUint16(Yf + 16, !0),
            If = tf.getUint8(Yf + 18);
          Bf.states.push({
            atMs: Qf(Yf + 1),
            backingWidth: tf.getUint16(Yf + 5, !0),
            backingHeight: tf.getUint16(Yf + 7, !0),
            cssWidth: tf.getUint16(Yf + 9, !0),
            cssHeight: tf.getUint16(Yf + 11, !0),
            devicePixelRatio: tf.getUint16(Yf + 13, !0) / 100,
            renderer: null !== (Af = kf[tf.getUint8(Yf + 15)]) && void 0 !== Af ? Af : "unknown",
            pingMs: ff === Tf ? null : ff,
            hidden: 1 === (1 & If),
            qualityLevel: If >> 1 & 7
          }), Yf += Xf
        } else if (ff === sf) {
          var Sf;
          Bf.events.push({
            atMs: Qf(Yf + 1),
            event: null !== (Sf = Kf[tf.getUint8(Yf + 5)]) && void 0 !== Sf ? Sf : "none"
          }), Yf += of
        } else if (ff === Df && Bf.inputRecorded) Bf.actions.push({
          atMs: Qf(Yf + 1),
          bits: tf.getUint16(Yf + 5, !0)
        }), Yf += Cf;
        else {
          if (ff !== zf || !Bf.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ff} at byte ${Yf}`);
          {
            var Vf;
            const ff = tf.getUint8(Yf + 6);
            Bf.keys.push({
              atMs: Qf(Yf + 1),
              code: null !== (Vf = bf.b[tf.getUint8(Yf + 5)]) && void 0 !== Vf ? Vf : bf.b[0],
              down: 0 !== (ff & Uf),
              bound: 0 !== (ff & Jf),
              inPlay: 0 !== (ff & rf)
            }), Yf += wf
          }
        }
      }
      return Bf
    }
  },
  39537: ff => {
    ff.exports = function(ff, tf, If, bf) {
      var ef = self || window;
      try {
        try {
          var Lf;
          try {
            Lf = new ef.Blob([ff])
          } catch (df) {
            (Lf = new(ef.BlobBuilder || ef.WebKitBlobBuilder || ef.MozBlobBuilder || ef.MSBlobBuilder)).append(ff), Lf = Lf.getBlob()
          }
          var nf = ef.URL || ef.webkitURL,
            Ef = nf.createObjectURL(Lf),
            af = new ef[tf](Ef, If);
          return nf.revokeObjectURL(Ef), af
        } catch (df) {
          return new ef[tf]("data:application/javascript,".concat(encodeURIComponent(ff)), If)
        }
      } catch (df) {
        if (!bf) throw Error("Inline worker is not supported");
        return new ef[tf](bf, If)
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);