export const id = 74;
export const ids = [74];
export const modules = {
  43438: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      SessionReplayRecorder: () => VC
    });
    const Xk = {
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
      Sk = {
        ...Xk,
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
      Tk = {
        desktop: Xk,
        mobile: {
          ...Sk,
          maxFps: 5
        },
        tablet: Sk
      };
    var wk = Ck(6347),
      ik = Ck(1817),
      Gk = Ck(26),
      Vk = Ck(40078);
    const Yk = [2, 4, 9, 3],
      dk = wk.i,
      uk = [dk.MouseInteraction, dk.MouseMove, dk.TouchMove],
      Kk = [dk.MouseMove, dk.MouseInteraction, dk.Scroll, dk.ViewportResize, dk.Input, dk.TouchMove, dk.MediaInteraction, dk.Drag],
      Qk = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function Jk(kk) {
      if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return !1;
      const ek = kk.timestamp;
      return "number" === typeof ek && ek > 0 && ek <= 864e13
    }

    function Pk(kk) {
      var ek;
      return kk.type === wk.e.IncrementalSnapshot ? null === (ek = kk.data) || void 0 === ek ? void 0 : ek.source : void 0
    }
    class xk {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(kk) {
        this.eventCount++;
        const ek = Pk(kk);
        this.timestamps.push(kk.timestamp), this.active.push(function(kk) {
          var ek;
          return Kk.includes(Pk(kk)) || kk.type === wk.e.Custom && (null === (ek = kk.data) || void 0 === ek ? void 0 : ek.tag) === wk.u.active
        }(kk));
        const Ck = function(kk) {
          var ek;
          const Ck = kk.data;
          if (kk.type === wk.e.Custom && "$json_ld" === (null === Ck || void 0 === Ck ? void 0 : Ck.tag)) return;
          const Xk = "string" === typeof(null === Ck || void 0 === Ck ? void 0 : Ck.href) ? Ck.href.trim() : void 0,
            Sk = "string" === typeof(null === Ck || void 0 === Ck || null === (ek = Ck.payload) || void 0 === ek ? void 0 : ek.href) ? Ck.payload.href.trim() : void 0;
          return Xk || Sk || void 0
        }(kk);
        Ck && this.addUrl(Ck), ek === dk.MouseInteraction && Yk.includes(kk.data.type) && this.clickCount++, ek === dk.Input && this.keypressCount++, uk.includes(ek) && this.mouseActivityCount++;
        const Xk = kk.data;
        if (kk.type === wk.e.Plugin && "rrweb/console@1" === (null === Xk || void 0 === Xk ? void 0 : Xk.plugin)) {
          var Sk;
          const kk = Qk.get(null === (Sk = Xk.payload) || void 0 === Sk ? void 0 : Sk.level);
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
        const ek = kk.slice(0, Vk.n);
        this.firstUrl ??= ek, this.urls.size < Vk.k && !this.urls.has(ek) && this.urlsLength + ek.length <= Vk.h && (this.urls.add(ek), this.urlsLength += ek.length)
      }
      activeMs() {
        var kk;
        const ek = this.timestamps.map(((kk, ek) => ek)).sort(((kk, ek) => this.timestamps[kk] - this.timestamps[ek]));
        let Ck = 0,
          Xk = null,
          Sk = 0;
        for (const wk of ek) {
          const kk = this.timestamps[wk],
            ek = this.active[wk],
            ik = !Xk || ek && !Xk.isActive || Xk.isActive && Sk + 5e3 < kk;
          var Tk;
          if (Sk = ek ? kk : Sk, ik) null !== (Tk = Xk) && void 0 !== Tk && Tk.isActive && (Ck += Math.max(1, Xk.end - Xk.start)), Xk = {
            start: kk,
            end: kk,
            isActive: ek
          };
          else Xk.end = kk
        }
        return null !== (kk = Xk) && void 0 !== kk && kk.isActive && (Ck += Math.max(1, Xk.end - Xk.start)), Math.floor(Ck)
      }
    }
    const ck = Vk.f / 3;
    class Ak {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = kk, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new xk, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(kk) {
        const ek = kk.events.filter(Jk),
          Ck = ek.map((ek => JSON.stringify([kk.windowId, ek]) + "\n"));
        if (0 === Ck.length) return [];
        const Xk = [],
          Sk = Ck.reduce(((kk, ek) => kk + ek.length), 0);
        !this.isEmpty && this.chars + Sk > this.chunkChars && Xk.push(this.finish());
        let Tk = !1;
        return ek.forEach(((kk, ek) => {
          const Sk = Ck[ek];
          !this.isEmpty && this.chars + Sk.length > this.chunkChars && (Xk.push(this.finish()), Tk = !1), Tk || (this.counter.addMessage(), Tk = !0), this.counter.addEvent(kk), this.lines.push(Sk), this.chars += Sk.length, this.startMs = Math.min(this.startMs, kk.timestamp), this.endMs = Math.max(this.endMs, kk.timestamp), this.holdsSnapshot ||= kk.type === wk.e.FullSnapshot || kk.type === wk.e.Meta
        })), Xk.filter((kk => null !== kk))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: kk,
          endMs: ek,
          counter: Ck,
          holdsSnapshot: Xk,
          chunkIndex: Sk,
          tailedChars: Tk
        } = this, wk = {
          text: this.lines.join(""),
          startMs: kk,
          endMs: ek,
          counter: Ck,
          holdsSnapshot: Xk,
          chunkIndex: Sk,
          tailedChars: Tk
        };
        return this.reset(), wk
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > ck) return null;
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
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new xk, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function yk(kk) {
      let {
        text: ek
      } = kk;
      return ek.length <= ck
    }

    function Uk(kk) {
      const {
        text: ek,
        startMs: Ck,
        endMs: Xk,
        counter: Sk,
        chunkIndex: Tk,
        tailedChars: wk
      } = kk;
      return wk !== ek.length && yk(kk) ? {
        chunkIndex: Tk,
        fromChar: wk,
        text: ek.slice(wk),
        startMs: Ck,
        endMs: Xk,
        summary: Sk.finish(0)
      } : null
    }

    function Rk(kk, ek) {
      let {
        startMs: Ck,
        endMs: Xk,
        counter: Sk,
        holdsSnapshot: Tk
      } = kk, {
        bytes: wk,
        inflatedBytes: ik
      } = ek;
      return wk.byteLength > Vk.b || ik > Vk.f ? (console.warn(`Session replay: dropped a ${ik}-byte page recording chunk, over the size limits`), null) : {
        bytes: wk,
        startMs: Ck,
        endMs: Xk,
        summary: Sk.finish(ik),
        holdsSnapshot: Tk
      }
    }
    var lk = Ck(43442);
    class pk {
      constructor(kk, ek, Ck, Xk, Sk) {
        this.uploader = kk, this.timing = ek, this.journal = Ck, this.packer = Xk, this.exit = Sk, this.writer = new Ak, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(kk) {
        this.pack(this.writer.add(kk)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const ek = this.journal;
        null === ek || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const kk = this.writer.takeTail();
          null !== kk && ek.domTail(kk)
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
        return void 0 !== kk ? new Promise((ek => {
          const Ck = kk.onQueued;
          kk.onQueued = () => {
            null === Ck || void 0 === Ck || Ck(), ek()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(kk) {
        const ek = kk.filter((kk => {
            const ek = function(kk) {
              let {
                text: ek
              } = kk;
              return ek.length <= Vk.f || (console.warn(`Session replay: dropped a page recording chunk of ${ek.length} characters, over the size limits`), !1)
            }(kk);
            var Ck;
            ek || (null === (Ck = this.journal) || void 0 === Ck || Ck.domTailDropped(kk.chunkIndex));
            return ek
          })),
          Ck = this.journalWorks() && ek.every((kk => yk(kk))) && this.packing.every((kk => kk.journalled));
        if (this.timing.packsNow(Ck)) {
          for (const kk of ek) this.packing.push({
            text: kk,
            packed: null,
            journalled: this.tailHolds(kk)
          });
          for (const kk of [...this.packing]) this.packHere(kk);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const Xk of ek) {
          const kk = null === this.journal ? null : Uk(Xk);
          null !== kk && this.journal.domTail(kk);
          const ek = {
            text: Xk,
            packed: null,
            journalled: this.tailHolds(Xk)
          };
          this.packing.push(ek), this.packer.pack(Xk.text).then((kk => {
            ek.packed = kk, this.queuePacked()
          }), (() => {
            this.packHere(ek), this.queuePacked()
          }))
        }
      }
      packHere(kk) {
        const ek = this.packing.indexOf(kk);
        if (!(ek < 0)) try {
          kk.packed ??= (0, lk.c)(kk.text.text)
        } catch (Sk) {
          var Ck, Xk;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", Sk), this.packing.splice(ek, 1), null === (Ck = this.journal) || void 0 === Ck || Ck.domTailDropped(kk.text.chunkIndex), null === (Xk = kk.onQueued) || void 0 === Xk || Xk.call(kk)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(kk) {
        return this.journalWorks() && yk(kk)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: kk,
            packed: ek,
            onQueued: Ck
          } = this.packing.shift();
          this.enqueue(kk.chunkIndex, Rk(kk, ek)), null === Ck || void 0 === Ck || Ck()
        }
      }
      enqueue(kk, ek) {
        var Ck, Xk;
        if (null === ek) return void(null === (Xk = this.journal) || void 0 === Xk || Xk.domTailDropped(kk));
        const {
          startMs: Sk,
          endMs: Tk,
          summary: wk,
          holdsSnapshot: ik
        } = ek, Gk = ek.bytes.buffer, Vk = {
          startMs: Sk,
          endMs: Tk,
          byteLength: Gk.byteLength,
          summary: wk
        }, Yk = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: Gk,
          meta: {
            type: "dom",
            chunk: Vk
          },
          dropLast: ik
        };
        if (null !== (Ck = this.exit) && void 0 !== Ck && Ck.takes(Gk.byteLength)) return void this.exit.send(Yk, kk);
        const dk = this.uploader.enqueue(Yk);
        var uk, Kk;
        null === dk ? null === (uk = this.journal) || void 0 === uk || uk.domTailDropped(kk) : null === (Kk = this.journal) || void 0 === Kk || Kk.domQueued(dk, Gk, Vk, kk)
      }
    }
    var nk = Ck(43474),
      fk = Ck(43496),
      Zk = Ck(6832),
      ak = Ck(43482),
      qk = Ck(10433),
      bk = Ck(43487),
      rk = Ck(43507),
      Mk = Ck(43513),
      jk = Ck(43520);

    function Lk() {
      return (0, bk.b)().manifestUrl
    }
    const zk = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class hk {
      constructor(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = ek, this.sendEnabled = Ck, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...zk,
          ...Xk
        };
        const Sk = Math.round((0, ak.c)());
        this.manifest = {
          recordingId: kk,
          startedAtMs: Sk,
          endedAtMs: Sk,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(kk, ek, Ck) {
        const Xk = {
            sequence: kk,
            ...ek,
            startMs: Math.round(ek.startMs),
            endMs: Math.round(ek.endMs),
            ...null === Ck ? {} : {
              parts: Ck
            }
          },
          Sk = this.manifest.videoSegments.findIndex((ek => ek.sequence === kk)); - 1 === Sk ? this.manifest.videoSegments.push(Xk) : this.manifest.videoSegments[Sk] = Xk, this.sendSoon()
      }
      setStill(kk, ek) {
        var Ck, Xk;
        kk > (null !== (Ck = null === (Xk = this.manifest.still) || void 0 === Xk ? void 0 : Xk.atMs) && void 0 !== Ck ? Ck : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(kk),
          sequence: ek
        }, this.sendSoon())
      }
      addTelemetrySegment(kk, ek, Ck) {
        this.manifest.telemetrySegments.push({
          sequence: kk,
          startMs: Math.round(ek),
          endMs: Math.round(Ck)
        }), this.sendSoon()
      }
      addDomSegment(kk) {
        this.pendingDom.add(kk), this.sendSoon(2e3)
      }
      addCreatorGrant(kk, ek) {
        this.creatorGrants.set(kk, ek)
      }
      gameJoined(kk) {
        this.gameLeft(), this.manifest.games.push({
          ...kk,
          joinedAtMs: Math.round((0, ak.c)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(kk) {
        const ek = this.manifest.games.at(-1);
        return !(!ek || (null === kk ? null !== ek.leftAtMs : ek.gameNameWithVariation !== kk)) && (ek.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(kk) {
        const ek = this.manifest.games.at(-1);
        ek && null === ek.leftAtMs && (ek[kk] = !0)
      }
      updateCurrentStay(kk) {
        var ek, Ck, Xk;
        const Sk = this.manifest.games.at(-1);
        if (!Sk || null !== Sk.leftAtMs) return !1;
        const Tk = (0, qk.l)(Sk.furthestStep, kk.furthestStep),
          wk = Math.max(null !== (ek = Sk.unboundKeyPresses) && void 0 !== ek ? ek : 0, null !== (Ck = kk.unboundKeyPresses) && void 0 !== Ck ? Ck : 0);
        return (Tk !== Sk.furthestStep || wk !== (null !== (Xk = Sk.unboundKeyPresses) && void 0 !== Xk ? Xk : 0)) && (void 0 !== Tk && (Sk.furthestStep = Tk), wk > 0 && (Sk.unboundKeyPresses = wk), !0)
      }
      gameLeft() {
        const kk = this.manifest.games.at(-1);
        kk && null === kk.leftAtMs && (kk.leftAtMs = Math.round((0, ak.c)()))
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
        var ek;
        if (this.sending) return void(this.queuedSend = Dk(null !== (ek = this.queuedSend) && void 0 !== ek ? ek : [], kk));
        const Ck = this.prepareSend(kk);
        null !== Ck && (this.sending = !0, this.postInTurn(Ck).then((kk => {
          this.sending = !1, this.retries = "retryLater" === kk ? this.retries + 1 : 0;
          const ek = this.queuedSend;
          null !== ek ? (this.queuedSend = null, this.send(ek)) : "retryLater" === kk && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: Ck
          }
          of null !== (ek = this.prepareSend(kk)) && void 0 !== ek ? ek : []) {
          var ek;
          rk.e.sendBeacon(Lk(), JSON.stringify(Ck)) || (0, Mk.c)(Lk(), Ck)
        }
      }
      async postInTurn(kk) {
        for (const {
            request: ek,
            items: Ck
          }
          of kk) {
          const kk = await (0, Mk.c)(Lk(), ek);
          if ("retryLater" === kk) return kk;
          for (const ek of Ck) ek.ack("uploaded" === kk);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(kk, ek) {
        const Ck = Date.now() + kk;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= Ck) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const Xk = setTimeout((() => {
          this.send(ek())
        }), kk);
        this.sendTimer = {
          timer: Xk,
          dueMs: Ck
        }
      }
      prepareSend(kk) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, ak.c)());
        const ek = this.pendingItems(kk);
        return this.options.onSend({
          ...this.manifest,
          games: ek.flatMap((kk => "games" === kk.list ? [kk.value] : []))
        }), (0, jk.d)(this.requestBase(this.manifest.endedAtMs), ek)
      }
      requestBase(kk) {
        const {
          recordingId: ek,
          startedAtMs: Ck,
          still: Xk
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: ek,
            startedAtMs: Ck,
            endedAtMs: kk,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === Xk ? {} : {
              still: Xk
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(kk) {
        const ek = [];
        for (const Xk of this.creatorGrants.values()) this.ackedGrants.has(Xk) || ek.push({
          list: "creatorGrants",
          value: Xk,
          ack: () => {
            this.ackedGrants.add(Xk)
          }
        });
        for (const Xk of this.manifest.games) {
          const kk = JSON.stringify(Xk);
          this.ackedGames.get(Xk) !== kk && ek.push({
            list: "games",
            value: {
              ...Xk
            },
            ack: () => {
              this.ackedGames.set(Xk, kk)
            }
          })
        }
        for (const Xk of this.manifest.videoSegments) this.ackedVideo.get(Xk.sequence) !== Xk && ek.push({
          list: "videoSegments",
          value: Xk,
          ack: kk => {
            this.ackedVideo.set(Xk.sequence, Xk), kk && this.options.onListed({
              list: "videoSegments",
              value: Xk
            })
          }
        });
        const Ck = new Set;
        for (const Xk of this.manifest.telemetrySegments) Ck.add(Xk.sequence), this.ackedTelemetry.has(Xk) || ek.push({
          list: "telemetrySegments",
          value: Xk,
          ack: kk => {
            this.ackedTelemetry.add(Xk), kk && this.options.onListed({
              list: "telemetrySegments",
              value: Xk
            })
          }
        });
        for (const Xk of this.pendingDom) ek.push({
          list: "domSegments",
          value: Xk,
          ack: kk => {
            this.pendingDom.delete(Xk), kk && this.options.onListed({
              list: "domSegments",
              value: Xk
            })
          }
        });
        for (const Xk of Dk([], kk)) Ck.has(Xk.sequence) || ek.push({
          list: "telemetrySegments",
          value: Xk,
          ack: () => {}
        });
        return ek
      }
    }

    function Dk(kk, ek) {
      const Ck = [...kk];
      for (const Xk of ek) Ck.some((kk => kk.sequence === Xk.sequence)) || Ck.push({
        sequence: Xk.sequence,
        startMs: Math.round(Xk.startMs),
        endMs: Math.round(Xk.endMs)
      });
      return Ck
    }
    class Ek {
      constructor(kk, ek, Ck, Xk) {
        this.manifest = kk, this.uploader = ek, this.journal = Ck, this.leaving = Xk
      }
      takes(kk) {
        return this.leaving() && kk <= fk.c
      }
      send(kk, ek) {
        var Ck;
        const Xk = this.uploader.takeSequence("dom"),
          {
            chunk: Sk
          } = kk.meta;
        null === (Ck = this.journal) || void 0 === Ck || Ck.domQueued(Xk, kk.bytes, Sk, ek);
        const Tk = this.manifest.requestBase(Math.max(Math.round((0, ak.c)()), Sk.endMs)),
          wk = {
            ...Tk,
            manifest: {
              ...Tk.manifest,
              domSegments: [{
                sequence: Xk,
                ...Sk
              }]
            },
            domChunks: [(0, Zk.h)(new Uint8Array(kk.bytes))]
          };
        (0, Mk.c)(Lk(), wk).then((ek => {
          var Ck;
          "uploaded" === ek ? null === (Ck = this.journal) || void 0 === Ck || Ck.domSettled(Xk) : this.uploader.enqueue({
            ...kk,
            sequence: Xk
          })
        }))
      }
    }
    var sk = Ck(6475),
      Ik = Ck(116),
      tk = Ck(129),
      Wk = Ck(34),
      Hk = Ck(7987);
    const vk = {
      logStats: !1
    };

    function mk(kk) {
      const ek = Wk.f.getItem(kk);
      return "number" === typeof ek && Number.isFinite(ek) ? ek : null
    }

    function Ok(kk, ek, Ck, Xk) {
      const Sk = Wk.f.getItem(kk);
      return Sk === ek ? [(0, Ik.getOperatingSystem)()] : Sk === Ck ? [] : Xk
    }

    function gk(kk) {
      const ek = Wk.f.getItem("replayGrab");
      return "stream" === ek ? [(0, sk.b)()] : "videoFrame" === ek || "bitmap" === ek ? [] : kk
    }
    var Nk = Ck(40075),
      Bk = Ck(1541),
      Fk = Ck(43525),
      ke = Ck(43533);

    function ee(kk) {
      return `replayJoiner/${kk}`
    }
    class Ce {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rk.e;
        this.baseUrl = kk, this.keepalive = ek
      }
      postPart(kk, ek) {
        const Ck = (0, Fk.i)(kk, ek),
          Xk = Nk.o + (0, Nk.t)(Ck.size);
        return this.post(Nk.h, Ck, Ck.size, Xk, kk.sequence)
      }
      finish(kk) {
        const ek = JSON.stringify(kk);
        return this.post(Nk.c, ek, (0, rk.i)(ek), 2 * Nk.o, kk.sequence)
      }
      release(kk) {
        return !this.keepalive.isInFlight(ee(kk.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Nk.m}`, JSON.stringify(kk))
      }
      async post(kk, ek, Ck, Xk, Sk) {
        const Tk = `${this.baseUrl}${kk}`,
          wk = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: ek,
            signal: (0, Bk.z)(Xk)
          },
          ik = Ck <= rk.d ? await this.keepalive.fetch(Tk, wk, Ck, ee(Sk)) : await fetch(Tk, wk);
        if (!ik.ok) throw new ke.b(`Part joiner ${kk} failed with ${ik.status}`, ik.status);
        return await ik.json()
      }
    }

    function Xe(kk) {
      return {
        releaseUrl: `${kk.url}${Nk.m}`,
        token: kk.token,
        relay: {
          url: `${kk.url}${Nk.i}`,
          maxBytes: Nk.e
        }
      }
    }
    var Se = Ck(8004);

    function oe(kk) {
      return {
        ...kk,
        videoSegments: [],
        telemetrySegments: [],
        games: kk.games.map((kk => ({
          ...kk
        })))
      }
    }
    class Te {
      constructor(kk, ek, Ck, Xk) {
        var Sk;
        this.journal = kk, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: ek.recordingId,
          uploadToken: ek.uploadToken,
          expiresAtMs: ek.expiresAtMs,
          nextVideoSequence: 0,
          manifest: oe(Ck),
          endpoints: Xk,
          lateUploadUntilMs: ek.expiresAtMs + fk.f,
          ...void 0 === ek.partJoiner ? {} : {
            partJoiner: Xe(ek.partJoiner)
          }
        }, null === (Sk = navigator.locks) || void 0 === Sk || Sk.request((0, Se.w)(ek.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(kk) {
        this.record.manifest = oe(kk), this.putRecording()
      }
      videoQueued(kk, ek) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, ek + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), kk, ek)
      }
      videoPartLanded(kk, ek, Ck) {
        this.landedVideo.set(kk, {
          segmentId: kk,
          ...ek
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: kk,
          ...ek
        }, Ck)
      }
      telemetryQueued(kk, ek, Ck, Xk) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: kk,
          startMs: Ck,
          endMs: Xk,
          bytes: ek
        })
      }
      videoUploaded(kk) {
        this.journal.removeVideoChunks(this.record.recordingId, kk)
      }
      videoSettled(kk) {
        this.landedVideo.delete(kk), this.journal.removeVideo(this.record.recordingId, kk)
      }
      telemetryLanded(kk, ek, Ck, Xk) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: kk,
          startMs: Ck,
          endMs: Xk,
          bytes: ek,
          landed: !0
        })
      }
      telemetrySettled(kk) {
        this.journal.removeTelemetry(this.record.recordingId, kk)
      }
      domQueued(kk, ek, Ck, Xk) {
        var Sk;
        this.record.nextDomSequence = Math.max(null !== (Sk = this.record.nextDomSequence) && void 0 !== Sk ? Sk : 0, kk + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: kk,
          chunk: Ck,
          bytes: ek
        }, Xk)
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
      domLanded(kk, ek) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: kk,
          chunk: ek,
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
        Wk.f.setItem(Se.o, !0)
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
    class we {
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
            sequence: ek,
            meta: Ck
          } = kk;
          return "telemetry" === Ck.type ? [{
            sequence: ek,
            startMs: Ck.startMs,
            endMs: Ck.endMs
          }] : []
        }))
      }
    }
    var ie = Ck(42245),
      Ge = Ck.n(ie);

    function Ve() {
      return Ge()('/*! For license information please see sessionReplayVideo.worker.bd73acd4.worker.js.LICENSE.txt */\n(()=>{var kk={13:()=>{}},ek={};function Ck(Xk){var Sk=ek[Xk];if(void 0!==Sk)return Sk.exports;var Tk=ek[Xk]={exports:{}};return kk[Xk](Tk,Tk.exports,Ck),Tk.exports}(()=>{var kk,ek=Object.getPrototypeOf?kk=>Object.getPrototypeOf(kk):kk=>kk.__proto__;Ck.t=function(Xk,Sk){if(1&Sk&&(Xk=this(Xk)),8&Sk)return Xk;if("object"===typeof Xk&&Xk){if(4&Sk&&Xk.__esModule)return Xk;if(16&Sk&&"function"===typeof Xk.then)return Xk}var Tk=Object.create(null);Ck.r(Tk);var wk={};kk=kk||[null,ek({}),ek([]),ek(ek)];for(var ik=2&Sk&&Xk;"object"==typeof ik&&!~kk.indexOf(ik);ik=ek(ik))Object.getOwnPropertyNames(ik).forEach((kk=>wk[kk]=()=>Xk[kk]));return wk.default=()=>Xk,Ck.d(Tk,wk),Tk}})(),Ck.d=(kk,ek)=>{for(var Xk in ek)Ck.o(ek,Xk)&&!Ck.o(kk,Xk)&&Object.defineProperty(kk,Xk,{enumerable:!0,get:ek[Xk]})},Ck.o=(kk,ek)=>Object.prototype.hasOwnProperty.call(kk,ek),Ck.r=kk=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(kk,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(kk,"__esModule",{value:!0})};let Xk=Date.now()-performance.now();function Sk(){const kk=performance.now(),ek=Date.now();return Math.abs(ek-(kk+Xk))>20&&(Xk=ek-kk),kk+Xk}class Tk{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(kk){const ek=Sk()-kk;(ek<this.offsetMs||ek-this.offsetMs>1e3)&&(this.offsetMs=ek)}recordingMs(kk){return kk/1e3+this.offsetMs}}const wk=[66,88,70,80];function ik(kk){return 8+kk}function Gk(kk){const ek=new Uint8Array(function(kk){return kk.reduce(((kk,ek)=>kk+ik(ek.bytes.byteLength)),9)}(kk)),Ck=new DataView(ek.buffer);ek.set(wk,0),Ck.setUint8(4,1),Ck.setUint32(5,kk.length,!0);let Xk=9,Sk=9+8*kk.length;for(const Tk of kk)Ck.setUint32(Xk,Math.max(0,Math.round(Tk.offsetMs)),!0),Ck.setUint32(Xk+4,Tk.bytes.byteLength,!0),ek.set(new Uint8Array(Tk.bytes),Sk),Xk+=8,Sk+=Tk.bytes.byteLength;return ek.buffer}const Vk=[...[.7,.6,.5,.42,.35].map((kk=>({width:640,quality:kk}))),{width:480,quality:.35},{width:360,quality:.35}],Yk=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function dk(){return new uk(Vk,28e3)}class uk{constructor(kk,ek){this.steps=kk,this.targetBytes=ek,this.index=0}get step(){return this.steps[this.index]}record(kk){kk>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):kk<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class Kk{constructor(kk){this.post=kk,this.full=dk(),this.small=new uk(Yk,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(kk,ek){if(this.due(kk.timestamp))try{this.start(Qk(kk,kk.displayWidth,kk.displayHeight,this.full.step.width),null,ek)}catch(Ck){this.fail(Ck)}}offerEncoded(kk,ek,Ck,Xk){if(this.due(Ck))try{this.start(kk,ek.slice(0),Xk)}catch(Sk){this.fail(Sk)}}due(kk){return!(this.failed||this.encoding||kk-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=kk,!0)}start(kk,ek,Ck){const Xk=Qk(kk,kk.width,kk.height,this.small.step.width);this.encoding=!0,this.encode(kk,ek,Xk,Ck).finally((()=>{this.encoding=!1}))}async encode(kk,ek,Ck,Xk){try{const[Sk,Tk]=await Promise.all([null!==ek&&void 0!==ek?ek:this.encodeFull(kk),Ck.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(Tk.size);const wk=Tk.size<=8192?await Tk.arrayBuffer():null;this.post({type:"still",bytes:Sk,small:wk,atMs:Xk},null===wk?[Sk]:[Sk,wk])}catch(Sk){this.fail(Sk)}}async encodeFull(kk){const ek=await kk.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(ek.size),ek.arrayBuffer()}fail(kk){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",kk)}}function Qk(kk,ek,Ck,Xk){const Sk=Math.min(Xk,ek),Tk=Math.max(1,Math.round(Ck*Sk/ek)),wk=new OffscreenCanvas(Sk,Tk),ik=wk.getContext("2d");if(null===ik)throw new Error("no 2D context");return ik.drawImage(kk,0,0,Sk,Tk),wk}class Jk{constructor(kk,ek){this.plan=kk,this.post=ek,this.ladder=dk(),this.clock=new Tk,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new Kk(ek)}handleFrame(kk,ek,Ck){if(this.clock.noteArrival(ek/1e3),this.stopped||this.encoding||this.hidden)return void kk.close();const Xk=this.clock.recordingMs(ek),Sk=this.pack,Tk=null===Sk||this.endsPack(Sk,Xk)?this.ladder.step.width:Sk.maxWidth;let wk;try{if(wk=Qk(kk,kk.width,kk.height,Tk),function(kk){const ek=Qk(kk,kk.width,kk.height,16),Ck=ek.getContext("2d");if(null===Ck)return!1;const{data:Xk}=Ck.getImageData(0,0,ek.width,ek.height);for(let Sk=0;Sk<Xk.length;Sk+=4)if(0!==Xk[Sk]||0!==Xk[Sk+1]||0!==Xk[Sk+2])return!1;return!0}(wk))return void(null!==Sk&&this.endsPack(Sk,Xk)&&this.flush())}catch(ik){return void this.fail(ik)}finally{kk.close()}this.encoding=!0,this.encode(wk,{atMs:Xk,timestampUs:ek,maxWidth:Tk,generation:this.generation},Ck).finally((()=>{this.encoding=!1}))}setHidden(kk){this.hidden=kk,kk&&this.flush()}flush(){this.generation++;const kk=this.pack;if(this.pack=null,null===kk||0===kk.frames.length)return;const ek=this.nextJournalId++,Ck=Gk(kk.frames);this.post({type:"videoSegmentOpened",journalId:ek}),this.post({type:"videoPart",journalId:ek,index:0,bytes:Ck,meta:{startMs:kk.startMs,endMs:kk.lastMs+kk.frameMs,width:kk.width,height:kk.height,codec:"jpeg"},completeUntilUs:kk.lastUs,completeUntilIndex:null},[Ck]),this.post({type:"videoSegmentClosed",journalId:ek,parts:1})}endsPack(kk,ek){return ek-kk.startMs>=this.plan.segmentDurationMs||kk.frames.length>=this.plan.maxFrames}async encode(kk,ek,Ck){try{const Xk=await kk.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});ek.maxWidth===this.ladder.step.width&&this.ladder.record(Xk.size);const Sk=await Xk.arrayBuffer();if(this.stopped)return;null===Ck||this.hidden||ek.generation!==this.generation?null===Ck&&null!==this.pack&&this.endsPack(this.pack,ek.atMs)&&this.flush():this.add(Sk,ek,Ck,kk),this.still.offerEncoded(kk,Sk,ek.timestampUs,ek.atMs)}catch(Xk){this.fail(Xk)}}add(kk,ek,Ck,Xk){var Sk;let{atMs:Tk,timestampUs:wk,maxWidth:Gk}=ek;const Vk=ik(kk.byteLength),Yk=this.pack;if(null!==Yk&&(Yk.width!==Xk.width||Yk.height!==Xk.height||this.endsPack(Yk,Tk)||Yk.bytes+Vk>this.plan.maxBytes)&&this.flush(),9+Vk>this.plan.maxBytes)return;const dk=null!==(Sk=this.pack)&&void 0!==Sk?Sk:{startMs:Tk,lastMs:Tk,lastUs:wk,frameMs:0,maxWidth:Gk,width:Xk.width,height:Xk.height,bytes:9,frames:[]};dk.frames.push({offsetMs:Tk-dk.startMs,bytes:kk}),dk.bytes+=Vk,dk.lastMs=Tk,dk.lastUs=wk,dk.frameMs=1e3/Ck,this.pack=dk}fail(kk){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${kk instanceof Error?kk.message:String(kk)}`}))}}const Pk="bloxdSessionReplayTails";const xk=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function ck(kk){return new Promise(((ek,Ck)=>{kk.onsuccess=()=>{ek(kk.result)},kk.onerror=()=>{Ck(kk.error)}}))}function Ak(kk){return new Promise(((ek,Ck)=>{kk.oncomplete=()=>{ek()},kk.onerror=()=>{Ck(kk.error)},kk.onabort=()=>{var ek;Ck(null!==(ek=kk.error)&&void 0!==ek?ek:new Error("IndexedDB transaction aborted"))}}))}function yk(kk){return IDBKeyRange.bound([kk],[kk,[]])}function Uk(kk,ek){return IDBKeyRange.bound([kk,ek],[kk,ek,[]])}class Rk{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(kk){this.write(["recordings"],(ek=>{ek.objectStore("recordings").put(kk)}))}putVideoSequence(kk,ek,Ck){this.write(["recordings","videoSequences"],(Xk=>{Xk.objectStore("recordings").put(kk),Xk.objectStore("videoSequences").put({recordingId:kk.recordingId,segmentId:ek,sequence:Ck})}))}appendVideo(kk,ek){this.write(["videoHeaders","videoChunks"],(Ck=>{Ck.objectStore("videoHeaders").put(kk);const Xk=Ck.objectStore("videoChunks");for(const kk of ek)Xk.put(kk)}))}putVideoProgress(kk,ek){this.write(["videoProgress","videoChunks"],(Ck=>{if(Ck.objectStore("videoProgress").put(kk),ek>0){const{recordingId:Xk,segmentId:Sk}=kk;Ck.objectStore("videoChunks").delete(IDBKeyRange.bound([Xk,Sk,0],[Xk,Sk,ek],!1,!0))}}))}removeVideoChunks(kk,ek){this.write(["videoChunks"],(Ck=>{Ck.objectStore("videoChunks").delete(Uk(kk,ek))}))}removeVideo(kk,ek){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(Ck=>{Ck.objectStore("videoHeaders").delete([kk,ek]),Ck.objectStore("videoChunks").delete(Uk(kk,ek)),Ck.objectStore("videoSequences").delete([kk,ek]),Ck.objectStore("videoProgress").delete([kk,ek])}))}putTelemetry(kk){this.write(["telemetry"],(ek=>{ek.objectStore("telemetry").put(kk)}))}removeTelemetry(kk,ek){this.write(["telemetry"],(Ck=>{Ck.objectStore("telemetry").delete([kk,ek])}))}putDom(kk){this.write(["dom"],(ek=>{ek.objectStore("dom").put(kk)}))}queueDom(kk,ek,Ck){this.write(["recordings","dom","domTail"],(Xk=>{Xk.objectStore("recordings").put(kk),Xk.objectStore("dom").put(ek),Xk.objectStore("domTail").delete(Uk(ek.recordingId,Ck))}),(Xk=>{console.warn(`Session replay couldn\'t journal page recording chunk ${ek.sequence}; a closing tab may lose it.`,Xk),this.write(["recordings","domTail"],(Xk=>{Xk.objectStore("recordings").put(kk),Xk.objectStore("domTail").delete(Uk(ek.recordingId,Ck))}))}))}putDomTail(kk){this.tailRecordings.add(kk.recordingId),this.write(["domTail"],(ek=>{ek.objectStore("domTail").put(kk)}))}removeDomTail(kk,ek){this.write(["domTail"],(Ck=>{Ck.objectStore("domTail").delete(Uk(kk,ek))}))}removeDom(kk,ek){this.write(["dom"],(Ck=>{Ck.objectStore("dom").delete([kk,ek])}))}putTimeline(kk){this.write(["timeline"],(ek=>{ek.objectStore("timeline").put(kk)}))}removeTimeline(kk,ek){0!==ek.length&&this.write(["timeline"],(Ck=>{const Xk=Ck.objectStore("timeline");for(const Sk of ek)Xk.delete([kk,Sk])}))}async listRecordings(){const kk=await this.open();return await ck(kk.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(kk){const ek=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),Ck=yk(kk.recordingId),Xk=kk=>ck(ek.objectStore(kk).getAll(Ck)),[Sk,Tk,wk,ik,Gk,Vk,Yk,dk]=await Promise.all([Xk("videoHeaders"),Xk("videoChunks"),Xk("videoSequences"),Xk("videoProgress"),Xk("telemetry"),Xk("dom"),Xk("domTail"),Xk("timeline")]);return{recording:kk,telemetry:Gk,dom:Vk,domTails:Yk,timeline:dk,video:Sk.map((kk=>{var ek,Ck,Xk;return{header:kk,sequence:null!==(ek=null===(Ck=wk.find((ek=>ek.segmentId===kk.segmentId)))||void 0===Ck?void 0:Ck.sequence)&&void 0!==ek?ek:null,progress:null!==(Xk=ik.find((ek=>ek.segmentId===kk.segmentId)))&&void 0!==Xk?Xk:null,chunks:Tk.filter((ek=>ek.segmentId===kk.segmentId))}}))}}async deleteRecording(kk){const ek=(await this.open()).transaction([...xk],"readwrite");ek.objectStore("recordings").delete(kk);for(const Ck of xk.slice(1))ek.objectStore(Ck).delete(yk(kk));await Ak(ek)}async forgetSent(kk,ek){const Ck=(await this.open()).transaction([...xk],"readwrite"),{recordingId:Xk}=kk;Ck.objectStore("recordings").put(kk);for(const Sk of ek.videoSegmentIds)Ck.objectStore("videoHeaders").delete([Xk,Sk]),Ck.objectStore("videoChunks").delete(Uk(Xk,Sk)),Ck.objectStore("videoSequences").delete([Xk,Sk]),Ck.objectStore("videoProgress").delete([Xk,Sk]);for(const Sk of ek.telemetrySequences)Ck.objectStore("telemetry").delete([Xk,Sk]);for(const Sk of ek.domSequences)Ck.objectStore("dom").delete([Xk,Sk]);for(const Sk of ek.domTailChunks)Ck.objectStore("domTail").delete(Uk(Xk,Sk));for(const Sk of ek.timelineUuids)Ck.objectStore("timeline").delete([Xk,Sk]);await Ak(Ck)}write(kk,ek){let Ck=arguments.length>2&&void 0!==arguments[2]?arguments[2]:kk=>{this.fail(kk)};if(this.failed)return;const Xk=Xk=>{try{var Sk;const Tk=Xk.transaction(kk,"readwrite");ek(Tk),null===(Sk=Tk.commit)||void 0===Sk||Sk.call(Tk),Ak(Tk).catch(Ck)}catch(Tk){Ck(Tk)}};null===this.db?this.open().then(Xk,(kk=>{this.fail(kk)})):Xk(this.db)}fail(kk){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",kk),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const kk=kk=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",kk)};try{const ek=this.db.transaction(["domTail"],"readwrite");for(const kk of this.tailRecordings)ek.objectStore("domTail").delete(yk(kk));Ak(ek).catch(kk)}catch(ek){kk(ek)}}open(){return this.opening??=new Promise(((kk,ek)=>{const Ck=indexedDB.open(Pk,5);Ck.onupgradeneeded=kk=>{const ek=Ck.result;kk.oldVersion<1&&(ek.createObjectStore("recordings",{keyPath:"recordingId"}),ek.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),ek.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),ek.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),ek.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),kk.oldVersion<2&&ek.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),kk.oldVersion<3&&ek.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),kk.oldVersion<4&&ek.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),ek.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let Xk=!1;Ck.onblocked=()=>{Xk=!0,ek(new Error("An older tab holds the upload journal at an earlier version"))},Ck.onsuccess=()=>{Xk?Ck.result.close():(this.db=Ck.result,this.db.onversionchange=()=>{var kk;this.dropTails(),null===(kk=this.db)||void 0===kk||kk.close(),this.db=null,this.opening=null},kk(Ck.result))},Ck.onerror=()=>{ek(Ck.error)}})),this.opening}}const lk=.56,pk=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:lk},{fpsScale:.5,areaScale:lk},{fpsScale:1/3,areaScale:lk},{fpsScale:1/6,areaScale:lk},{fpsScale:0,areaScale:lk}];function nk(kk,ek){const{maxFps:Ck,maxMacroblocks:Xk}=kk;return{maxFps:Math.max(Math.min(2,Ck),Math.round(Ck*ek.fpsScale)),maxMacroblocks:Math.max(Math.min(510,Xk),Math.floor(Xk*ek.areaScale))}}class fk{constructor(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:pk.length-1;this.lowestLevel=kk,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return pk[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(kk){this.firstSampleMs??=kk.nowMs;const ek=null!==kk.pingMs&&kk.pingMs>300,Ck=kk.nowMs-this.firstSampleMs>=3e4;Ck&&(null!==kk.gameFps&&kk.gameFps<24||ek)?this.gameStrugglingSinceMs??=kk.nowMs:this.gameStrugglingSinceMs=null,Ck&&kk.encoderBackpressureDrops>0?this.backpressureSinceMs??=kk.nowMs:this.backpressureSinceMs=null;const Xk=null!==this.backpressureSinceMs&&kk.nowMs-this.backpressureSinceMs>=3e3,Sk=Xk||null!==this.gameStrugglingSinceMs&&kk.nowMs-this.gameStrugglingSinceMs>=1e4,Tk=this.steppedDownForGameFps?45:24,wk=0===kk.encoderBackpressureDrops&&!ek&&(null===kk.gameFps||kk.gameFps>=Tk);return Sk?(this.healthySinceMs=null,this.level<this.lowestLevel&&kk.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=kk.nowMs,this.lastChangeReason=Xk?"encoderBackpressure":ek?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):wk&&0!==this.level?(this.healthySinceMs??=kk.nowMs,kk.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=kk.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function Zk(kk,ek){return kk.width===ek.width&&kk.height===ek.height}function ak(kk){return Math.max(2,2*Math.floor(kk/2))}function qk(kk){return Math.ceil(kk.width/16)*Math.ceil(kk.height/16)}function bk(kk,ek,Ck){const Xk=kk.bitrate*qk(ek)/kk.maxMacroblocks;return Ck*Math.min(kk.bitrate,Math.max(kk.minBitrate,Xk/Ck))}class rk{constructor(kk){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/kk}setMaxFps(kk){const ek=1e3/kk;this.nextDueMs+=ek-this.intervalMs,this.intervalMs=ek}shouldKeep(kk){return!(kk<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=kk-this.nextDueMs>this.intervalMs?kk+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const Mk=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],jk=["variable","constant"],Lk=["realtime","quality"],zk=["quality","realtime"];class hk{constructor(){this.canvas=null,this.context=null}scale(kk,ek){if(kk.displayWidth===ek.width&&kk.displayHeight===ek.height)return kk;return this.contextFor(ek).drawImage(kk,0,0,ek.width,ek.height),new VideoFrame(this.canvas,{timestamp:kk.timestamp,alpha:"discard"})}contextFor(kk){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(kk.width,kk.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===kk.width&&this.canvas.height===kk.height||(this.canvas.width=kk.width,this.canvas.height=kk.height),this.context}}function Dk(kk){if(!kk)throw new Error("Assertion failed.")}const Ek=Math.PI/180,sk=(Math.PI,[1,0,0,0,1,0,0,0,1]),Ik=kk=>{const ek=kk*Ek,Ck=Math.round(Math.cos(ek)),Xk=Math.round(Math.sin(ek));return[Ck,Xk,0,-Xk,Ck,0,0,0,1]},tk=(kk,ek)=>[1,0,0,0,1,0,kk,ek,1],Wk=(kk,ek)=>{const Ck=new Array(9);for(let Xk=0;Xk<3;Xk++)for(let Sk=0;Sk<3;Sk++)Ck[3*Xk+Sk]=kk[3*Xk]*ek[Sk]+kk[3*Xk+1]*ek[3+Sk]+kk[3*Xk+2]*ek[6+Sk];return Ck},Hk=kk=>kk&&kk[kk.length-1],vk=kk=>kk>=0&&kk<2**32,mk=kk=>{let ek=0;for(;0===kk.readBits(1)&&ek<32;)ek++;if(ek>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<ek)-1+kk.readBits(ek)},Ok=kk=>{const ek=mk(kk);return 0===(1&ek)?-(ek>>1):ek+1>>1},gk=kk=>kk.constructor===Uint8Array?kk:ArrayBuffer.isView(kk)?new Uint8Array(kk.buffer,kk.byteOffset,kk.byteLength):new Uint8Array(kk),Nk=kk=>kk.constructor===DataView?kk:ArrayBuffer.isView(kk)?new DataView(kk.buffer,kk.byteOffset,kk.byteLength):new DataView(kk),Bk="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const ek=new Uint8Array(3*kk.length);let Ck=0;for(let Xk=0;Xk<kk.length;Xk++){let Sk=kk.charCodeAt(Xk);if(Sk<128)ek[Ck++]=Sk;else if(Sk<2048)ek[Ck++]=192|Sk>>6,ek[Ck++]=128|63&Sk;else if(Sk<55296||Sk>57343)ek[Ck++]=224|Sk>>12,ek[Ck++]=128|Sk>>6&63,ek[Ck++]=128|63&Sk;else{const Tk=Xk+1<kk.length?kk.charCodeAt(Xk+1):0;Sk<56320&&Tk>=56320&&Tk<=57343?(Sk=65536+(Sk-55296<<10)+(Tk-56320),Xk++,ek[Ck++]=240|Sk>>18,ek[Ck++]=128|Sk>>12&63,ek[Ck++]=128|Sk>>6&63,ek[Ck++]=128|63&Sk):(ek[Ck++]=239,ek[Ck++]=191,ek[Ck++]=189)}}return ek.slice(0,Ck)}},Fk=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new Bk),ke={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},ee={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},Ce={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Xe=kk=>!kk||null==kk.primaries&&null==kk.transfer&&null==kk.matrix&&null==kk.fullRange,Se=kk=>kk instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&kk instanceof SharedArrayBuffer||ArrayBuffer.isView(kk);class oe{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let kk;const ek=new Promise((ek=>{let Ck=!1;kk=()=>{Ck||(ek(),this.pending--,Ck=!0)}})),Ck=this.currentPromise;return this.currentPromise=ek,this.pending++,await Ck,kk}}const Te=()=>{let kk,ek;return{promise:new Promise(((Ck,Xk)=>{kk=Ck,ek=Xk})),resolve:kk,reject:ek}},we=kk=>{throw new Error(`Unexpected value: ${kk}`)},ie=(kk,ek,Ck,Xk)=>{Ck>>>=0,Ck&=16777215,Xk?(kk.setUint8(ek,255&Ck),kk.setUint8(ek+1,Ck>>>8&255),kk.setUint8(ek+2,Ck>>>16&255)):(kk.setUint8(ek,Ck>>>16&255),kk.setUint8(ek+1,Ck>>>8&255),kk.setUint8(ek+2,255&Ck))},Ge="und",Ve=kk=>{let ek=0;for(;0!==kk;)kk&=kk-1,ek++;return ek},Ye=/^[a-z]{3}$/,de=1e6*(1+Number.EPSILON);const ue=(async()=>{})().constructor,Ke=kk=>kk instanceof ue||kk instanceof Promise||"function"===typeof kk?.then,Qe=function*(kk){for(const ek in kk){const Ck=kk[ek];void 0!==Ck&&(yield{key:ek,value:Ck})}},Je=kk=>"number"===typeof kk&&!Number.isNaN(kk),Pe=kk=>{Dk(Number.isInteger(kk.num)),Dk(Number.isInteger(kk.den)),Dk(0!==kk.den);let ek=Math.abs(kk.num),Ck=Math.abs(kk.den);for(;0!==Ck;){const kk=ek%Ck;ek=Ck,Ck=kk}const Xk=ek||1;return{num:kk.num/Xk,den:kk.den/Xk}};new Map,new Map;const xe=kk=>Array.isArray(kk)?kk:[kk];class ce{constructor(){this._listeners=new Map}on(kk,ek,Ck){this._listeners.has(kk)||this._listeners.set(kk,new Set);const Xk={fn:ek,once:Ck?.once??!1};return this._listeners.get(kk).add(Xk),()=>{this._listeners.get(kk)?.delete(Xk)}}_emit(){for(var kk=arguments.length,ek=new Array(kk),Ck=0;Ck<kk;Ck++)ek[Ck]=arguments[Ck];const[Xk,Sk]=ek,Tk=this._listeners.get(Xk);if(Tk)for(const ik of Tk){try{ik.fn(Sk)}catch(wk){console.error(wk)}ik.once&&Tk.delete(ik)}}}const Ae=kk=>null!==kk&&"object"===typeof kk&&Object.getPrototypeOf(kk)===Object.prototype&&Object.values(kk).every((kk=>"string"===typeof kk));class ye{constructor(kk,ek){if(this.data=kk,this.mimeType=ek,!(kk instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof ek)throw new TypeError("mimeType must be a string.")}}class Ue{constructor(kk,ek,Ck,Xk){if(this.data=kk,this.mimeType=ek,this.name=Ck,this.description=Xk,!(kk instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==ek&&"string"!==typeof ek)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==Ck&&"string"!==typeof Ck)throw new TypeError("name, when provided, must be a string.");if(void 0!==Xk&&"string"!==typeof Xk)throw new TypeError("description, when provided, must be a string.")}}class Re{constructor(kk){this.bytes=kk,this.pos=0}seekToByte(kk){this.pos=8*kk}readBit(){const kk=Math.floor(this.pos/8),ek=this.bytes[kk]??0,Ck=7-(7&this.pos),Xk=(ek&1<<Ck)>>Ck;return this.pos++,Xk}readBits(kk){if(1===kk)return this.readBit();let ek=0;for(let Ck=0;Ck<kk;Ck++)ek<<=1,ek|=this.readBit();return ek}writeBits(kk,ek){const Ck=this.pos+kk;for(let Xk=this.pos;Xk<Ck;Xk++){const kk=Math.floor(Xk/8);let Sk=this.bytes[kk];const Tk=7-(7&Xk);Sk&=~(1<<Tk),Sk|=(ek&1<<Ck-Xk-1)>>Ck-Xk-1<<Tk,this.bytes[kk]=Sk}this.pos=Ck}copyBits(kk,ek){let Ck=0;for(;Ck<kk-7;Ck+=8)this.writeBits(8,ek.readBits(8));const Xk=kk-Ck;Xk>0&&this.writeBits(Xk,ek.readBits(Xk))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const kk=this.pos/8,ek=this.bytes[kk]??0;return this.pos+=8,ek}skipBits(kk){this.pos+=kk}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const kk=new Re(this.bytes);return kk.pos=this.pos,kk}}const le=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],pe=[-1,1,2,3,4,5,6,8],ne=kk=>{const ek=5===kk.objectType||29===kk.objectType,Ck=29===kk.objectType,Xk=ek?kk.outputSampleRate/2:kk.outputSampleRate,Sk=Ck?1:kk.outputNumberOfChannels,Tk=pe.indexOf(Sk);if(-1===Tk)throw new TypeError(`Unsupported number of channels: ${kk.outputNumberOfChannels}`);let wk=16;kk.objectType>=32&&(wk+=6),15===ae(Xk)&&(wk+=24),ek&&(wk+=9,15===ae(kk.outputSampleRate)&&(wk+=24));const ik=Math.ceil(wk/8),Gk=new Uint8Array(ik),Vk=new Re(Gk);return fe(Vk,kk.objectType),Ze(Vk,Xk),Vk.writeBits(4,Tk),ek&&(Ze(Vk,kk.outputSampleRate),fe(Vk,2)),Vk.writeBits(3,0),Gk},fe=(kk,ek)=>{ek<32?kk.writeBits(5,ek):(kk.writeBits(5,31),kk.writeBits(6,ek-32))},Ze=(kk,ek)=>{const Ck=ae(ek);kk.writeBits(4,Ck),15===Ck&&kk.writeBits(24,ek)},ae=kk=>{const ek=le.indexOf(kk);return-1===ek?15:ek};var qe;!function(kk){kk[kk.Silent=0]="Silent",kk[kk.Errors=1]="Errors",kk[kk.Warnings=2]="Warnings",kk[kk.Info=3]="Info"}(qe||(qe={}));class be{constructor(){}static get level(){return be._level}static set level(kk){if(kk!==qe.Silent&&kk!==qe.Errors&&kk!==qe.Warnings&&kk!==qe.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");be._level=kk}static get _emitter(){return be._emitterInstance??=new ce}static on(kk,ek,Ck){return be._emitter.on(kk,ek,Ck)}static _error(){for(var kk=arguments.length,ek=new Array(kk),Ck=0;Ck<kk;Ck++)ek[Ck]=arguments[Ck];be._emitter._emit("error",ek),be._level>=qe.Errors&&console.error(...ek)}static _warn(){for(var kk=arguments.length,ek=new Array(kk),Ck=0;Ck<kk;Ck++)ek[Ck]=arguments[Ck];be._emitter._emit("warn",ek),be._level>=qe.Warnings&&console.warn(...ek)}static _info(){for(var kk=arguments.length,ek=new Array(kk),Ck=0;Ck<kk;Ck++)ek[Ck]=arguments[Ck];be._emitter._emit("info",ek),be._level>=qe.Info&&console.info(...ek)}}be._level=qe.Info,be._emitterInstance=null;const re=[48e3,44100,32e3],Me=[24e3,22050,16e3],je="Mediabunny v1.61.3";var Le,ze;!function(kk){kk[kk.NON_IDR_SLICE=1]="NON_IDR_SLICE",kk[kk.SLICE_DPA=2]="SLICE_DPA",kk[kk.SLICE_DPB=3]="SLICE_DPB",kk[kk.SLICE_DPC=4]="SLICE_DPC",kk[kk.IDR=5]="IDR",kk[kk.SEI=6]="SEI",kk[kk.SPS=7]="SPS",kk[kk.PPS=8]="PPS",kk[kk.AUD=9]="AUD",kk[kk.SPS_EXT=13]="SPS_EXT"}(Le||(Le={})),function(kk){kk[kk.RASL_N=8]="RASL_N",kk[kk.RASL_R=9]="RASL_R",kk[kk.BLA_W_LP=16]="BLA_W_LP",kk[kk.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",kk[kk.VPS_NUT=32]="VPS_NUT",kk[kk.SPS_NUT=33]="SPS_NUT",kk[kk.PPS_NUT=34]="PPS_NUT",kk[kk.AUD_NUT=35]="AUD_NUT",kk[kk.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",kk[kk.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(ze||(ze={}));const he=function*(kk){let ek=0,Ck=-1;for(;ek<kk.length-2;){const Xk=kk.indexOf(0,ek);if(-1===Xk||Xk>=kk.length-2)break;ek=Xk;let Sk=0;ek+3<kk.length&&0===kk[ek+1]&&0===kk[ek+2]&&1===kk[ek+3]?Sk=4:0===kk[ek+1]&&1===kk[ek+2]&&(Sk=3),0!==Sk?(-1!==Ck&&ek>Ck&&(yield{offset:Ck,length:ek-Ck}),Ck=ek+Sk,ek=Ck):ek++}-1!==Ck&&Ck<kk.length&&(yield{offset:Ck,length:kk.length-Ck})},De=kk=>31&kk,Ee=kk=>{const ek=[],Ck=kk.length;for(let Xk=0;Xk<Ck;Xk++)Xk+2<Ck&&0===kk[Xk]&&0===kk[Xk+1]&&3===kk[Xk+2]?(ek.push(0,0),Xk+=2):ek.push(kk[Xk]);return new Uint8Array(ek)},se=(new Uint8Array([0,0,0,1]),(kk,ek)=>{const Ck=kk.reduce(((kk,Ck)=>kk+ek+Ck.byteLength),0),Xk=new Uint8Array(Ck);let Sk=0;for(const Tk of kk){const kk=new DataView(Xk.buffer,Xk.byteOffset,Xk.byteLength);switch(ek){case 1:kk.setUint8(Sk,Tk.byteLength);break;case 2:kk.setUint16(Sk,Tk.byteLength,!1);break;case 3:ie(kk,Sk,Tk.byteLength,!1);break;case 4:kk.setUint32(Sk,Tk.byteLength,!1)}Sk+=ek,Xk.set(Tk,Sk),Sk+=Tk.byteLength}return Xk}),Ie=kk=>{try{const ek=[],Ck=[],Xk=[];for(const ik of he(kk)){const Sk=kk.subarray(ik.offset,ik.offset+ik.length),Tk=De(Sk[0]);Tk===Le.SPS?ek.push(Sk):Tk===Le.PPS?Ck.push(Sk):Tk===Le.SPS_EXT&&Xk.push(Sk)}if(0===ek.length)return null;if(0===Ck.length)return null;const Sk=ek[0],Tk=We(Sk);Dk(null!==Tk);const wk=100===Tk.profileIdc||110===Tk.profileIdc||122===Tk.profileIdc||144===Tk.profileIdc;return{configurationVersion:1,avcProfileIndication:Tk.profileIdc,profileCompatibility:Tk.constraintFlags,avcLevelIndication:Tk.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:ek,pictureParameterSets:Ck,chromaFormat:wk?Tk.chromaFormatIdc:null,bitDepthLumaMinus8:wk?Tk.bitDepthLumaMinus8:null,bitDepthChromaMinus8:wk?Tk.bitDepthChromaMinus8:null,sequenceParameterSetExt:wk?Xk:null}}catch(ek){return be._error("Error building AVC Decoder Configuration Record:",ek),null}},te={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},We=kk=>{try{const ek=Ee(kk),Ck=new Re(ek);Ck.skipBits(1),Ck.skipBits(2);if(7!==Ck.readBits(5))return null;const Xk=Ck.readAlignedByte(),Sk=Ck.readAlignedByte(),Tk=Ck.readAlignedByte();mk(Ck);let wk=1,ik=0,Gk=0,Vk=0;if(100===Xk||110===Xk||122===Xk||244===Xk||44===Xk||83===Xk||86===Xk||118===Xk||128===Xk){wk=mk(Ck),3===wk&&(Vk=Ck.readBits(1)),ik=mk(Ck),Gk=mk(Ck),Ck.skipBits(1);if(Ck.readBits(1))for(let kk=0;kk<(3!==wk?8:12);kk++){if(Ck.readBits(1)){const ek=kk<6?16:64;let Xk=8,Sk=8;for(let kk=0;kk<ek;kk++){if(0!==Sk){Sk=(Xk+Ok(Ck)+256)%256}Xk=0===Sk?Xk:Sk}}}}mk(Ck);const Yk=mk(Ck);if(0===Yk)mk(Ck);else if(1===Yk){Ck.skipBits(1),Ok(Ck),Ok(Ck);const kk=mk(Ck);for(let ek=0;ek<kk;ek++)Ok(Ck)}mk(Ck),Ck.skipBits(1);const dk=mk(Ck),uk=mk(Ck),Kk=16*(dk+1),Qk=16*(uk+1);let Jk=Kk,Pk=Qk;const xk=Ck.readBits(1);xk||Ck.skipBits(1),Ck.skipBits(1);if(Ck.readBits(1)){const kk=mk(Ck),ek=mk(Ck),Xk=mk(Ck),Sk=mk(Ck);let Tk,ik;if(0===(0===Vk?wk:0))Tk=1,ik=2-xk;else{Tk=3===wk?1:2,ik=(1===wk?2:1)*(2-xk)}Jk-=Tk*(kk+ek),Pk-=ik*(Xk+Sk)}let ck=2,Ak=2,yk=2,Uk=0,Rk={num:1,den:1},lk=null,pk=null,nk=null,fk=null;const Zk=Ck.pos;if(Ck.readBits(1)){if(Ck.readBits(1)){const kk=Ck.readBits(8);if(255===kk)Rk={num:Ck.readBits(16),den:Ck.readBits(16)};else{const ek=te[kk];ek&&(Rk=ek)}}Ck.readBits(1)&&Ck.skipBits(1);if(Ck.readBits(1)){Ck.skipBits(3),Uk=Ck.readBits(1);Ck.readBits(1)&&(ck=Ck.readBits(8),Ak=Ck.readBits(8),yk=Ck.readBits(8))}Ck.readBits(1)&&(mk(Ck),mk(Ck));Ck.readBits(1)&&(Ck.skipBits(32),Ck.skipBits(32),Ck.skipBits(1));const kk=Ck.readBits(1);kk&&He(Ck);const ek=Ck.readBits(1);ek&&He(Ck),(kk||ek)&&Ck.skipBits(1),Ck.skipBits(1),nk=Ck.pos,fk=Ck.readBits(1),fk&&(Ck.skipBits(1),mk(Ck),mk(Ck),mk(Ck),mk(Ck),lk=mk(Ck),pk=mk(Ck))}if(null===lk){Dk(null===pk);if(44!==Xk&&86!==Xk&&100!==Xk&&110!==Xk&&122!==Xk&&244!==Xk||!(16&Sk)){const kk=dk+1,ek=(2-xk)*(uk+1),Ck=RC.find((kk=>kk.level>=Tk))??Hk(RC),Xk=Math.min(Math.floor(Ck.maxDpbMbs/(kk*ek)),16);lk=Xk,pk=Xk}else lk=0,pk=0}return Dk(null!==pk),{emulationUnpreventedBytes:ek,profileIdc:Xk,constraintFlags:Sk,levelIdc:Tk,frameMbsOnlyFlag:xk,chromaFormatIdc:wk,bitDepthLumaMinus8:ik,bitDepthChromaMinus8:Gk,codedWidth:Kk,codedHeight:Qk,displayWidth:Jk,displayHeight:Pk,pixelAspectRatio:Rk,colourPrimaries:ck,matrixCoefficients:yk,transferCharacteristics:Ak,fullRangeFlag:Uk,numReorderFrames:lk,maxDecFrameBuffering:pk,vuiParametersFlagBitOffset:Zk,bitstreamRestrictionFlagBitOffset:nk,bitstreamRestrictionFlag:fk}}catch(ek){return be._error("Error parsing AVC SPS:",ek),null}},He=kk=>{const ek=mk(kk);kk.skipBits(4),kk.skipBits(4);for(let Ck=0;Ck<=ek;Ck++)mk(kk),mk(kk),kk.skipBits(1);kk.skipBits(5),kk.skipBits(5),kk.skipBits(5),kk.skipBits(5)},ve=kk=>kk>>1&63,me=kk=>{try{const ek=[],Ck=[],Xk=[],Sk=[];for(const Gk of he(kk)){const Tk=kk.subarray(Gk.offset,Gk.offset+Gk.length),wk=ve(Tk[0]);wk===ze.VPS_NUT?ek.push(Tk):wk===ze.SPS_NUT?Ck.push(Tk):wk===ze.PPS_NUT?Xk.push(Tk):wk!==ze.PREFIX_SEI_NUT&&wk!==ze.SUFFIX_SEI_NUT||Sk.push(Tk)}if(0===Ck.length||0===Xk.length)return null;const Tk=(kk=>{try{const ek=new Re(Ee(kk));ek.skipBits(16),ek.readBits(4);const Ck=ek.readBits(3),Xk=ek.readBits(1),{general_profile_space:Sk,general_tier_flag:Tk,general_profile_idc:wk,general_profile_compatibility_flags:ik,general_constraint_indicator_flags:Gk,general_level_idc:Vk}=Oe(ek,Ck);mk(ek);const Yk=mk(ek);let dk=0;3===Yk&&(dk=ek.readBits(1));const uk=mk(ek),Kk=mk(ek);let Qk=uk,Jk=Kk;if(ek.readBits(1)){const kk=mk(ek),Ck=mk(ek),Xk=mk(ek),Sk=mk(ek);let Tk=1,wk=1;const ik=0===dk?Yk:0;1===ik?(Tk=2,wk=2):2===ik&&(Tk=2,wk=1),Qk-=(kk+Ck)*Tk,Jk-=(Xk+Sk)*wk}const Pk=mk(ek),xk=mk(ek);mk(ek);const ck=ek.readBits(1);let Ak=0;for(let kk=ck?0:Ck;kk<=Ck;kk++)mk(ek),Ak=mk(ek),mk(ek);mk(ek),mk(ek),mk(ek),mk(ek),mk(ek),mk(ek),ek.readBits(1)&&ek.readBits(1)&&ge(ek),ek.skipBits(1),ek.skipBits(1),ek.readBits(1)&&(ek.skipBits(4),ek.skipBits(4),mk(ek),mk(ek),ek.skipBits(1));const yk=mk(ek);if(Ne(ek,yk),ek.readBits(1)){const kk=mk(ek);for(let Ck=0;Ck<kk;Ck++)mk(ek),ek.skipBits(1)}ek.skipBits(1),ek.skipBits(1);let Uk=2,Rk=2,lk=2,pk=0,nk=0,fk={num:1,den:1};if(ek.readBits(1)){const kk=Fe(ek,Ck);fk=kk.pixelAspectRatio,Uk=kk.colourPrimaries,Rk=kk.transferCharacteristics,lk=kk.matrixCoefficients,pk=kk.fullRangeFlag,nk=kk.minSpatialSegmentationIdc}return{displayWidth:Qk,displayHeight:Jk,pixelAspectRatio:fk,colourPrimaries:Uk,transferCharacteristics:Rk,matrixCoefficients:lk,fullRangeFlag:pk,maxDecFrameBuffering:Ak+1,spsMaxSubLayersMinus1:Ck,spsTemporalIdNestingFlag:Xk,generalProfileSpace:Sk,generalTierFlag:Tk,generalProfileIdc:wk,generalProfileCompatibilityFlags:ik,generalConstraintIndicatorFlags:Gk,generalLevelIdc:Vk,chromaFormatIdc:Yk,bitDepthLumaMinus8:Pk,bitDepthChromaMinus8:xk,minSpatialSegmentationIdc:nk}}catch(ek){return be._error("Error parsing HEVC SPS:",ek),null}})(Ck[0]);if(!Tk)return null;let wk=0;if(Xk.length>0){const kk=Xk[0],ek=new Re(Ee(kk));ek.skipBits(16),mk(ek),mk(ek),ek.skipBits(1),ek.skipBits(1),ek.skipBits(3),ek.skipBits(1),ek.skipBits(1),mk(ek),mk(ek),Ok(ek),ek.skipBits(1),ek.skipBits(1),ek.readBits(1)&&mk(ek),Ok(ek),Ok(ek),ek.skipBits(1),ek.skipBits(1),ek.skipBits(1),ek.skipBits(1);const Ck=ek.readBits(1),Sk=ek.readBits(1);wk=Ck||Sk?Ck&&!Sk?2:!Ck&&Sk?3:0:0}const ik=[...ek.length?[{arrayCompleteness:1,nalUnitType:ze.VPS_NUT,nalUnits:ek}]:[],...Ck.length?[{arrayCompleteness:1,nalUnitType:ze.SPS_NUT,nalUnits:Ck}]:[],...Xk.length?[{arrayCompleteness:1,nalUnitType:ze.PPS_NUT,nalUnits:Xk}]:[],...Sk.length?[{arrayCompleteness:1,nalUnitType:ve(Sk[0][0]),nalUnits:Sk}]:[]];return{configurationVersion:1,generalProfileSpace:Tk.generalProfileSpace,generalTierFlag:Tk.generalTierFlag,generalProfileIdc:Tk.generalProfileIdc,generalProfileCompatibilityFlags:Tk.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:Tk.generalConstraintIndicatorFlags,generalLevelIdc:Tk.generalLevelIdc,minSpatialSegmentationIdc:Tk.minSpatialSegmentationIdc,parallelismType:wk,chromaFormatIdc:Tk.chromaFormatIdc,bitDepthLumaMinus8:Tk.bitDepthLumaMinus8,bitDepthChromaMinus8:Tk.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:Tk.spsMaxSubLayersMinus1+1,temporalIdNested:Tk.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:ik}}catch(ek){return be._error("Error building HEVC Decoder Configuration Record:",ek),null}},Oe=(kk,ek)=>{const Ck=kk.readBits(2),Xk=kk.readBits(1),Sk=kk.readBits(5);let Tk=0;for(let Yk=0;Yk<32;Yk++)Tk=Tk<<1|kk.readBits(1);const wk=new Uint8Array(6);for(let Yk=0;Yk<6;Yk++)wk[Yk]=kk.readBits(8);const ik=kk.readBits(8),Gk=[],Vk=[];for(let Yk=0;Yk<ek;Yk++)Gk.push(kk.readBits(1)),Vk.push(kk.readBits(1));if(ek>0)for(let Yk=ek;Yk<8;Yk++)kk.skipBits(2);for(let Yk=0;Yk<ek;Yk++)Gk[Yk]&&kk.skipBits(88),Vk[Yk]&&kk.skipBits(8);return{general_profile_space:Ck,general_tier_flag:Xk,general_profile_idc:Sk,general_profile_compatibility_flags:Tk,general_constraint_indicator_flags:wk,general_level_idc:ik}},ge=kk=>{for(let ek=0;ek<4;ek++)for(let Ck=0;Ck<(3===ek?2:6);Ck++){if(kk.readBits(1)){const Ck=Math.min(64,1<<4+(ek<<1));ek>1&&Ok(kk);for(let ek=0;ek<Ck;ek++)Ok(kk)}else mk(kk)}},Ne=(kk,ek)=>{const Ck=[];for(let Xk=0;Xk<ek;Xk++)Ck[Xk]=Be(kk,Xk,ek,Ck)},Be=(kk,ek,Ck,Xk)=>{let Sk=0,Tk=0,wk=0;if(0!==ek&&(Tk=kk.readBits(1)),Tk){if(ek===Ck){wk=ek-(mk(kk)+1)}else wk=ek-1;kk.readBits(1),mk(kk);const Tk=Xk[wk]??0;for(let ek=0;ek<=Tk;ek++){kk.readBits(1)||kk.readBits(1)}Sk=Xk[wk]}else{const ek=mk(kk),Ck=mk(kk);for(let Xk=0;Xk<ek;Xk++)mk(kk),kk.readBits(1);for(let Xk=0;Xk<Ck;Xk++)mk(kk),kk.readBits(1);Sk=ek+Ck}return Sk},Fe=(kk,ek)=>{let Ck=2,Xk=2,Sk=2,Tk=0,wk=0,ik={num:1,den:1};if(kk.readBits(1)){const ek=kk.readBits(8);if(255===ek)ik={num:kk.readBits(16),den:kk.readBits(16)};else{const kk=te[ek];kk&&(ik=kk)}}return kk.readBits(1)&&kk.readBits(1),kk.readBits(1)&&(kk.readBits(3),Tk=kk.readBits(1),kk.readBits(1)&&(Ck=kk.readBits(8),Xk=kk.readBits(8),Sk=kk.readBits(8))),kk.readBits(1)&&(mk(kk),mk(kk)),kk.readBits(1),kk.readBits(1),kk.readBits(1),kk.readBits(1)&&(mk(kk),mk(kk),mk(kk),mk(kk)),kk.readBits(1)&&(kk.readBits(32),kk.readBits(32),kk.readBits(1)&&mk(kk),kk.readBits(1)&&kC(kk,!0,ek)),kk.readBits(1)&&(kk.readBits(1),kk.readBits(1),kk.readBits(1),wk=mk(kk),mk(kk),mk(kk),mk(kk),mk(kk)),{pixelAspectRatio:ik,colourPrimaries:Ck,transferCharacteristics:Xk,matrixCoefficients:Sk,fullRangeFlag:Tk,minSpatialSegmentationIdc:wk}},kC=(kk,ek,Ck)=>{let Xk=!1,Sk=!1,Tk=!1;ek&&(Xk=1===kk.readBits(1),Sk=1===kk.readBits(1),(Xk||Sk)&&(Tk=1===kk.readBits(1),Tk&&(kk.readBits(8),kk.readBits(5),kk.readBits(1),kk.readBits(5)),kk.readBits(4),kk.readBits(4),Tk&&kk.readBits(4),kk.readBits(5),kk.readBits(5),kk.readBits(5)));for(let wk=0;wk<=Ck;wk++){let ek=!0;1===kk.readBits(1)||(ek=1===kk.readBits(1));let Ck=!1;ek?mk(kk):Ck=1===kk.readBits(1);let wk=1;if(!Ck){wk=mk(kk)+1}Xk&&eC(kk,wk,Tk),Sk&&eC(kk,wk,Tk)}},eC=(kk,ek,Ck)=>{for(let Xk=0;Xk<ek;Xk++)mk(kk),mk(kk),Ck&&(mk(kk),mk(kk)),kk.readBits(1)};var CC;!function(kk){kk[kk.audAllowed=0]="audAllowed",kk[kk.beforeFirstVcl=1]="beforeFirstVcl",kk[kk.afterFirstVcl=2]="afterFirstVcl",kk[kk.eoBitstreamAllowed=3]="eoBitstreamAllowed",kk[kk.noMoreDataAllowed=4]="noMoreDataAllowed"}(CC||(CC={}));const XC=kk=>{const ek=Nk(kk),Ck=ek.getUint8(9),Xk=ek.getUint16(10,!0),Sk=ek.getUint32(12,!0),Tk=ek.getInt16(16,!0),wk=ek.getUint8(18);let ik=null;return wk&&(ik=kk.subarray(19,21+Ck)),{outputChannelCount:Ck,preSkip:Xk,inputSampleRate:Sk,outputGain:Tk,channelMappingFamily:wk,channelMappingTable:ik}};var SC;!function(kk){kk[kk.STREAMINFO=0]="STREAMINFO",kk[kk.VORBIS_COMMENT=4]="VORBIS_COMMENT",kk[kk.PICTURE=6]="PICTURE"}(SC||(SC={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const oC=[1,2,3,6],TC=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],wC=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],iC=[16,16,20,20,0,24,24,0],GC=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],VC=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],YC=[32e3,44100,48e3,0],dC=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],uC=[512,1024,2048,4096],KC=kk=>{const ek=QC(kk),Ck=Nk(kk);let Xk=ek?4*Math.ceil(ek.frameSize/4):0,Sk=null;for(;Xk+4<=kk.length&&1683496997===Ck.getUint32(Xk);){const ek=JC(kk.subarray(Xk));if(!ek)break;Sk??=ek,Xk+=ek.frameSize}if(ek)return{frameSize:Sk?Xk:ek.frameSize,sampleRate:ek.sampleRate,numberOfChannels:ek.numberOfChannels,sampleCount:ek.sampleCount,channelLayout:ek.channelLayout,pcmResolution:ek.pcmResolution,bitRate:ek.bitRate,core:ek,hasExtensions:null!==Sk};if(!Sk?.asset)return null;const{asset:Tk}=Sk;return{frameSize:Xk,sampleRate:Tk.sampleRate,numberOfChannels:Tk.numberOfChannels,sampleCount:Tk.sampleCount,channelLayout:Tk.channelLayout,pcmResolution:Tk.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},QC=kk=>{if(kk.length<18)return null;if(127!==kk[0]||254!==kk[1]||128!==kk[2]||1!==kk[3])return null;const ek=new Re(kk);if(ek.skipBits(32),ek.skipBits(1),31!==ek.readBits(5))return null;const Ck=ek.readBits(1),Xk=ek.readBits(7)+1;if(Xk%8!==0)return null;const Sk=ek.readBits(14)+1;if(Sk<96)return null;const Tk=ek.readBits(6);if(Tk>=GC.length)return null;const wk=TC[ek.readBits(4)];if(0===wk)return null;const ik=wC[ek.readBits(5)];if(0!==ek.readBits(1))return null;ek.skipBits(4),ek.skipBits(5);const Gk=ek.readBits(2);if(3===Gk)return null;ek.skipBits(1),Ck&&ek.skipBits(16),ek.skipBits(7);const Vk=iC[ek.readBits(3)];if(0===Vk)return null;const Yk=0!==Gk;return{frameSize:Sk,sampleRate:wk,numberOfChannels:GC[Tk]+(Yk?1:0),sampleCount:32*Xk,channelLayout:VC[Tk]|(Yk?8:0),amode:Tk,lfePresent:Yk,bitRate:ik,pcmResolution:Vk}},JC=kk=>{if(kk.length<10)return null;if(100!==kk[0]||88!==kk[1]||32!==kk[2]||37!==kk[3])return null;const ek=new Re(kk);ek.skipBits(32),ek.skipBits(8);const Ck=ek.readBits(2),Xk=ek.readBits(1),Sk=8+4*Xk,Tk=16+4*Xk;ek.skipBits(Sk);const wk=ek.readBits(Tk)+1,ik={frameSize:wk,asset:null};if(!ek.readBits(1))return ik;const Gk=YC[ek.readBits(2)],Vk=512*(ek.readBits(3)+1);ek.readBits(1)&&ek.skipBits(36);const Yk=ek.readBits(3)+1,dk=ek.readBits(3)+1,uk=[];for(let xk=0;xk<Yk;xk++)uk.push(ek.readBits(Ck+1));for(const xk of uk)ek.skipBits(8*Ve(xk));if(ek.readBits(1)){ek.skipBits(2);const kk=ek.readBits(2)+1<<2,Ck=ek.readBits(2)+1;ek.skipBits(Ck*kk)}for(let xk=0;xk<dk;xk++)ek.skipBits(Tk);ek.skipBits(9),ek.skipBits(3),ek.readBits(1)&&ek.skipBits(4),ek.readBits(1)&&ek.skipBits(24),ek.readBits(1)&&ek.skipBits(8*(ek.readBits(10)+1));const Kk=ek.readBits(5)+1,Qk=dC[ek.readBits(4)],Jk=ek.readBits(8)+1;let Pk=0;if(ek.readBits(1)&&(Jk>2&&ek.skipBits(1),Jk>6&&ek.skipBits(1),ek.readBits(1))){const kk=ek.readBits(2)+1<<2;Pk=ek.readBits(kk)}return 0===Gk||ek.getBitsLeft()<0?ik:{frameSize:wk,asset:{sampleRate:Qk,numberOfChannels:Jk,sampleCount:Math.round(Vk*Qk/Gk),channelLayout:Pk,pcmResolution:Kk}}},PC=kk=>{const ek=new Uint8Array(20),Ck=Nk(ek);Ck.setUint32(0,kk.sampleRate),Ck.setUint32(4,kk.bitRate),Ck.setUint32(8,kk.bitRate),ek[12]=kk.pcmResolution;const Xk=kk.core&&!kk.hasExtensions?1:0,Sk=new Re(ek);return Sk.seekToByte(13),Sk.writeBits(2,Math.max(uC.indexOf(kk.sampleCount),0)),Sk.writeBits(5,Xk),Sk.writeBits(1,kk.core?.lfePresent?1:0),Sk.writeBits(6,kk.core?.amode??0),Sk.writeBits(14,kk.core?kk.core.frameSize-1:0),Sk.writeBits(1,0),Sk.writeBits(3,0),Sk.writeBits(16,kk.channelLayout),Sk.writeBits(1,0),Sk.writeBits(1,0),Sk.writeBits(1,0),Sk.writeBits(5,0),ek},xC=["avc","hevc","vp9","av1","vp8","prores"],cC=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],AC=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],yC=[...AC,...cC],UC=["webvtt"],RC=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],lC=["ap4x","ap4h","apch","apcn","apcs","apco"],pC=["dtsc","dtsh","dtsl","dtse"],nC=kk=>{const ek=kk.split("."),Ck=Number(ek[1]),Xk=ek[2],Sk=(Ck<<5)+Number(Xk.slice(0,-1)),Tk="H"===Xk.slice(-1)?1:0,wk=Number(ek[3]);return[129,Sk,(Tk<<7)+((8===wk?0:1)<<6)+((12===wk?1:0)<<5)+((ek[4]?Number(ek[4]):0)<<4)+((ek[5]?Number(ek[5][0]):1)<<3)+((ek[5]?Number(ek[5][1]):1)<<2)+(ek[5]?Number(ek[5][2]):0),0]},fC=/^pcm-([usf])(\\d+)(be)?$/,ZC=kk=>{if(Dk(cC.includes(kk)),"ulaw"===kk)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===kk)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const ek=fC.exec(kk);let Ck;Dk(ek),Ck="u"===ek[1]?"unsigned":"s"===ek[1]?"signed":"float";return{dataType:Ck,sampleSize:Number(ek[2])/8,littleEndian:"be"!==ek[3],silentValue:"pcm-u8"===kk?128:0}},aC=kk=>kk.startsWith("avc1")||kk.startsWith("avc3")?"avc":kk.startsWith("hev1")||kk.startsWith("hvc1")?"hevc":"vp8"===kk?"vp8":kk.startsWith("vp09")?"vp9":kk.startsWith("av01")?"av1":lC.includes(kk)?"prores":"mp3"===kk||"mp4a.69"===kk||"mp4a.6B"===kk||"mp4a.6b"===kk||"mp4a.40.34"===kk?"mp3":kk.startsWith("mp4a.40.")||"mp4a.67"===kk?"aac":"opus"===kk||"Opus"===kk?"opus":"vorbis"===kk?"vorbis":"flac"===kk?"flac":"ac-3"===kk||"ac3"===kk?"ac3":"ec-3"===kk||"eac3"===kk?"eac3":pC.includes(kk)?"dts":"ulaw"===kk?"ulaw":"alaw"===kk?"alaw":fC.test(kk)?kk:"webvtt"===kk?"webvtt":null,qC=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...lC],bC=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,rC=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,MC=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,jC=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,LC=(kk,ek)=>{if(!kk)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof kk)throw new TypeError("Video chunk metadata must be an object.");if(!kk.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof kk.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof kk.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!qC.some((ek=>kk.decoderConfig.codec.startsWith(ek))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(kk.decoderConfig.codedWidth)||kk.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(kk.decoderConfig.codedHeight)||kk.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==kk.decoderConfig.displayAspectWidth&&(!Number.isInteger(kk.decoderConfig.displayAspectWidth)||kk.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==kk.decoderConfig.displayAspectHeight&&(!Number.isInteger(kk.decoderConfig.displayAspectHeight)||kk.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==kk.decoderConfig.displayAspectWidth!==(void 0!==kk.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==kk.decoderConfig.description&&!Se(kk.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==kk.decoderConfig.colorSpace){const{colorSpace:ek}=kk.decoderConfig;if("object"!==typeof ek)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const Ck=Object.keys(ke);if(null!=ek.primaries&&!Ck.includes(ek.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Ck.join(", ")}.`);const Xk=Object.keys(ee);if(null!=ek.transfer&&!Xk.includes(ek.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Xk.join(", ")}.`);const Sk=Object.keys(Ce);if(null!=ek.matrix&&!Sk.includes(ek.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Sk.join(", ")}.`);if(null!=ek.fullRange&&"boolean"!==typeof ek.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(kk.decoderConfig.codec.startsWith("avc1")||kk.decoderConfig.codec.startsWith("avc3")){if(!bC.test(kk.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(kk.decoderConfig.codec.startsWith("hev1")||kk.decoderConfig.codec.startsWith("hvc1")){if(!rC.test(kk.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(kk.decoderConfig.codec.startsWith("vp8")){if("vp8"!==kk.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(kk.decoderConfig.codec.startsWith("vp09")){if(!MC.test(kk.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(kk.decoderConfig.codec.startsWith("av01")){if(!jC.test(kk.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(lC.some((ek=>kk.decoderConfig.codec.startsWith(ek)))&&!lC.some((ek=>kk.decoderConfig.codec===ek)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${lC.join(", ")}.`);if(null!==ek&&aC(kk.decoderConfig.codec)!==ek)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${kk.decoderConfig.codec}\' does not fit to the track codec \'${ek}\'.`)},zC=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],hC=(kk,ek)=>{if(!kk)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof kk)throw new TypeError("Audio chunk metadata must be an object.");if(!kk.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof kk.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof kk.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!zC.some((ek=>kk.decoderConfig.codec.startsWith(ek))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(kk.decoderConfig.sampleRate)||kk.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(kk.decoderConfig.numberOfChannels)||kk.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==kk.decoderConfig.description&&!Se(kk.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(kk.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==kk.decoderConfig.codec&&"mp4a.6B"!==kk.decoderConfig.codec&&"mp4a.6b"!==kk.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(kk.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(kk.decoderConfig.codec.startsWith("mp3")||kk.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==kk.decoderConfig.codec&&"mp4a.69"!==kk.decoderConfig.codec&&"mp4a.6B"!==kk.decoderConfig.codec&&"mp4a.6b"!==kk.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(kk.decoderConfig.codec.startsWith("opus")){if("opus"!==kk.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(kk.decoderConfig.description&&kk.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(kk.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==kk.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!kk.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(kk.decoderConfig.codec.startsWith("flac")){if("flac"!==kk.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const ek=42;if(!kk.decoderConfig.description||kk.decoderConfig.description.byteLength<ek)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(kk.decoderConfig.codec.startsWith("ac-3")||kk.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==kk.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(kk.decoderConfig.codec.startsWith("ec-3")||kk.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==kk.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(kk.decoderConfig.codec.startsWith("dts")){if(!pC.includes(kk.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${pC.join(", ")}.`)}else if((kk.decoderConfig.codec.startsWith("pcm")||kk.decoderConfig.codec.startsWith("ulaw")||kk.decoderConfig.codec.startsWith("alaw"))&&!cC.includes(kk.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${cC.join(", ")}).`);if(null!==ek&&aC(kk.decoderConfig.codec)!==ek)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${kk.decoderConfig.codec}\' does not fit to the track codec \'${ek}\'.`)},DC=kk=>{if(!kk)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof kk)throw new TypeError("Subtitle metadata must be an object.");if(!kk.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof kk.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof kk.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var EC;!function(kk){kk[kk.FrameCount=1]="FrameCount",kk[kk.FileSize=2]="FileSize",kk[kk.Toc=4]="Toc"}(EC||(EC={}));class sC{constructor(kk,ek,Ck,Xk,Sk){this.bytes=kk,this.view=ek,this.offset=Ck,this.start=Xk,this.end=Sk,this.bufferPos=Xk-Ck}static tempFromBytes(kk){return new sC(kk,Nk(kk),0,0,kk.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(kk){this.bufferPos=kk-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(kk){this.bufferPos+=kk}slice(kk){let ek=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-kk;if(kk<this.start||kk+ek>this.end)throw new RangeError("Slicing outside of original slice.");return new sC(this.bytes,this.view,this.offset,kk,kk+ek)}}const IC=(kk,ek)=>{if(kk.filePos<kk.start||kk.filePos+ek>kk.end)throw new RangeError(`Tried reading [${kk.filePos}, ${kk.filePos+ek}), but slice is [${kk.start}, ${kk.end}). This is likely an internal error, please report it alongside the file that caused it.`)},tC=(kk,ek)=>{IC(kk,ek);const Ck=kk.bytes.subarray(kk.bufferPos,kk.bufferPos+ek);return kk.bufferPos+=ek,Ck};var WC,HC;!function(kk){kk[kk.Unsynchronisation=128]="Unsynchronisation",kk[kk.ExtendedHeader=64]="ExtendedHeader",kk[kk.ExperimentalIndicator=32]="ExperimentalIndicator",kk[kk.Footer=16]="Footer"}(WC||(WC={})),function(kk){kk[kk.ISO_8859_1=0]="ISO_8859_1",kk[kk.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",kk[kk.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",kk[kk.UTF_8=3]="UTF_8"}(HC||(HC={}));class vC{constructor(kk){this.mutex=new oe,this.trackTimestampInfo=new WeakMap,this.output=kk}onTrackClose(kk){}validateTimestamp(kk,ek,Ck){let Xk=this.trackTimestampInfo.get(kk);if(Xk){if(Ck&&(Xk.maxTimestampBeforeLastKeyPacket=Xk.maxTimestamp),null!==Xk.maxTimestampBeforeLastKeyPacket&&ek<Xk.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${ek}s, but largest timestamp is ${Xk.maxTimestampBeforeLastKeyPacket}s.`);Xk.maxTimestamp=Math.max(Xk.maxTimestamp,ek)}else{if(!Ck)throw new Error("First packet must be a key packet.");Xk={maxTimestamp:ek,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(kk,Xk)}}}const mC=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const OC=kk=>{const ek=Math.floor(kk/36e5),Ck=Math.floor(kk%36e5/6e4),Xk=Math.floor(kk%6e4/1e3),Sk=kk%1e3;return ek.toString().padStart(2,"0")+":"+Ck.toString().padStart(2,"0")+":"+Xk.toString().padStart(2,"0")+"."+Sk.toString().padStart(3,"0")};class gC{constructor(kk){this.writer=kk,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(kk){this.helperView.setUint32(0,kk,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(kk){this.helperView.setUint32(0,Math.floor(kk/2**32),!1),this.helperView.setUint32(4,kk,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(kk){for(let ek=0;ek<kk.length;ek++)this.helperView.setUint8(ek%8,kk.charCodeAt(ek)),ek%8===7&&this.writer.write(this.helper);kk.length%8!==0&&this.writer.write(this.helper.subarray(0,kk.length%8))}writeBox(kk){if(this.offsets.set(kk,this.writer.getPos()),kk.contents&&!kk.children)this.writeBoxHeader(kk,kk.size??kk.contents.byteLength+8),this.writer.write(kk.contents);else{const ek=this.writer.getPos();if(this.writeBoxHeader(kk,0),kk.contents&&this.writer.write(kk.contents),kk.children)for(const Sk of kk.children)Sk&&this.writeBox(Sk);const Ck=this.writer.getPos(),Xk=kk.size??Ck-ek;this.writer.seek(ek),this.writeBoxHeader(kk,Xk),this.writer.seek(Ck)}}writeBoxHeader(kk,ek){this.writeU32(kk.largeSize?1:ek),this.writeAscii(kk.type),kk.largeSize&&this.writeU64(ek)}measureBoxHeader(kk){return 8+(kk.largeSize?8:0)}patchBox(kk){const ek=this.offsets.get(kk);Dk(void 0!==ek);const Ck=this.writer.getPos();this.writer.seek(ek),this.writeBox(kk),this.writer.seek(Ck)}measureBox(kk){if(kk.contents&&!kk.children){return this.measureBoxHeader(kk)+kk.contents.byteLength}{let ek=this.measureBoxHeader(kk);if(kk.contents&&(ek+=kk.contents.byteLength),kk.children)for(const Ck of kk.children)Ck&&(ek+=this.measureBox(Ck));return ek}}}const NC=new Uint8Array(8),BC=new DataView(NC.buffer),FC=kk=>[(kk%256+256)%256],kX=kk=>(BC.setUint16(0,kk,!1),[NC[0],NC[1]]),eX=kk=>(BC.setInt16(0,kk,!1),[NC[0],NC[1]]),CX=kk=>(BC.setUint32(0,kk,!1),[NC[1],NC[2],NC[3]]),XX=kk=>(BC.setUint32(0,kk,!1),[NC[0],NC[1],NC[2],NC[3]]),SX=kk=>(BC.setInt32(0,kk,!1),[NC[0],NC[1],NC[2],NC[3]]),oX=kk=>(BC.setUint32(0,Math.floor(kk/2**32),!1),BC.setUint32(4,kk,!1),[NC[0],NC[1],NC[2],NC[3],NC[4],NC[5],NC[6],NC[7]]),TX=kk=>(BC.setInt32(0,Math.floor(kk/2**32),!1),BC.setUint32(4,kk,!1),[NC[0],NC[1],NC[2],NC[3],NC[4],NC[5],NC[6],NC[7]]),wX=kk=>(BC.setInt16(0,256*kk,!1),[NC[0],NC[1]]),iX=kk=>(BC.setInt32(0,65536*kk,!1),[NC[0],NC[1],NC[2],NC[3]]),GX=kk=>(BC.setInt32(0,2**30*kk,!1),[NC[0],NC[1],NC[2],NC[3]]),VX=(kk,ek)=>{const Ck=[];let Xk=kk;do{let kk=127&Xk;Xk>>=7,Ck.length>0&&(kk|=128),Ck.push(kk),void 0!==ek&&ek--}while(Xk>0||ek);return Ck.reverse()},YX=function(kk){let ek=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const Ck=Array(kk.length).fill(null).map(((ek,Ck)=>kk.charCodeAt(Ck)));return ek&&Ck.push(0),Ck},dX=kk=>[iX(kk[0]),iX(kk[1]),GX(kk[2]),iX(kk[3]),iX(kk[4]),GX(kk[5]),iX(kk[6]),iX(kk[7]),GX(kk[8])],uX=(kk,ek,Ck)=>({type:kk,contents:ek&&new Uint8Array(ek.flat(10)),children:Ck}),KX=(kk,ek,Ck,Xk,Sk)=>uX(kk,[FC(ek),CX(Ck),Xk??[]],Sk),QX=()=>uX("styp",[YX("iso5"),XX(0),YX("iso5"),YX("iso6"),YX("mp41"),YX("cmfc"),YX("dash")]),JX=(kk,ek)=>{const Ck=Math.max(0,kk.minWrittenTimestamp);let Xk=Math.max(0,kk.maxWrittenEndTimestamp-Ck);return Number.isFinite(Xk)||(Xk=0),KX("sidx",1,0,[XX(1),XX(vS),oX(OS(Ck,vS)),oX(0),kX(0),kX(1),XX(2147483647&ek),XX(OS(Xk,vS)),XX(0)])},PX=kk=>({type:"mdat",largeSize:kk}),xX=kk=>uX("moov",void 0,[cX(kk.creationTime,kk.trackDatas),...kk.trackDatas.map((ek=>AX(ek,kk.creationTime))),kk.isFragmented?wS(kk.trackDatas):null,yS(kk)]),cX=(kk,ek)=>{const Ck=Math.max(0,...ek.map((kk=>Math.max(0,OS(gS(kk),vS)+OS(kk.startTimestampOffset??0,vS))))),Xk=Math.max(0,...ek.map((kk=>kk.track.id)))+1,Sk=!vk(kk)||!vk(Ck),Tk=Sk?oX:XX;return KX("mvhd",+Sk,0,[Tk(kk),Tk(kk),XX(vS),Tk(Ck),iX(1),wX(1),Array(10).fill(0),dX(sk),Array(24).fill(0),XX(Xk)])},AX=(kk,ek)=>{const Ck=mS(kk),Xk=null!==kk.startTimestampOffset&&0!==kk.startTimestampOffset;return uX("trak",void 0,[yX(kk,ek),Xk?UX(kk):null,RX(kk,ek),void 0!==Ck.name?uX("udta",void 0,[uX("name",[...Fk.encode(Ck.name)])]):null])},yX=(kk,ek)=>{const Ck=Math.max(0,OS(gS(kk),vS)+OS(kk.startTimestampOffset??0,vS)),Xk=!vk(ek)||!vk(Ck),Sk=Xk?oX:XX;let Tk;if("video"===kk.type&&kk.track.metadata.transformationMatrix)Tk=kk.track.metadata.transformationMatrix;else if("video"===kk.type){const{rotation:ek,flip:Ck}=kk.track.metadata;Tk=((kk,ek,Ck)=>{const[Xk,Sk,,Tk,wk]=kk,ik=Math.abs(Xk)*ek+Math.abs(Tk)*Ck,Gk=Math.abs(Sk)*ek+Math.abs(wk)*Ck;return Wk(Wk(tk(-ek/2,-Ck/2),kk),tk(ik/2,Gk/2))})(Wk(Ik(ek??0),[Ck?-1:1,0,0,0,1,0,0,0,1]),kk.info.width,kk.info.height)}else Tk=sk;let wk=2;!1!==kk.track.metadata.disposition?.default&&(wk|=1);const ik="video"===kk.type?0:"audio"===kk.type?1:"subtitle"===kk.type?2:we(kk);return KX("tkhd",+Xk,wk,[Sk(ek),Sk(ek),XX(kk.track.id),XX(0),Sk(Ck),Array(8).fill(0),kX(0),kX(ik),wX("audio"===kk.type?1:0),kX(0),dX(Tk),iX("video"===kk.type?kk.info.width:0),iX("video"===kk.type?kk.info.height:0)])},UX=kk=>{const ek=kk.startTimestampOffset;if(Dk(null!==ek),ek>0){const Ck=OS(ek,vS),Xk=OS(gS(kk),vS),Sk=!vk(Ck)||!vk(Xk),Tk=Sk?oX:XX,wk=Sk?TX:SX;return uX("edts",void 0,[KX("elst",Sk?1:0,0,[XX(2),Tk(Ck),wk(-1),iX(1),Tk(Xk),wk(0),iX(1)])])}{const Xk=OS(-ek,kk.timescale),Sk=Math.max(0,OS(gS(kk),vS)+OS(ek,vS)),Tk=!((Ck=Xk)>=-(2**31)&&Ck<2**31)||!vk(Sk),wk=Tk?oX:XX,ik=Tk?TX:SX;return uX("edts",void 0,[KX("elst",Tk?1:0,0,[XX(1),wk(Sk),ik(Xk),iX(1)])])}var Ck},RX=(kk,ek)=>uX("mdia",void 0,[lX(kk,ek),fX(!0,pX[kk.type],nX[kk.type]),ZX(kk)]),lX=(kk,ek)=>{const Ck=OS(gS(kk),kk.timescale),Xk=!vk(ek)||!vk(Ck),Sk=Xk?oX:XX;return KX("mdhd",+Xk,0,[Sk(ek),Sk(ek),XX(kk.timescale),Sk(Ck),kX(LS(kk.track.metadata.languageCode??Ge)),kX(0)])},pX={video:"vide",audio:"soun",subtitle:"text"},nX={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},fX=function(kk,ek,Ck){let Xk=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return KX("hdlr",0,0,[kk?YX("mhlr"):XX(0),YX(ek),YX(Xk),XX(0),XX(0),YX(Ck,!0)])},ZX=kk=>uX("minf",void 0,[aX[kk.type](),qX(),MX(kk)]),aX={video:()=>KX("vmhd",0,1,[kX(0),kX(0),kX(0),kX(0)]),audio:()=>KX("smhd",0,0,[kX(0),kX(0)]),subtitle:()=>KX("nmhd",0,0)},qX=()=>uX("dinf",void 0,[bX()]),bX=()=>KX("dref",0,0,[XX(1)],[rX()]),rX=()=>KX("url ",0,1),MX=kk=>{const ek=kk.compositionTimeOffsetTable.length>1||kk.compositionTimeOffsetTable.some((kk=>0!==kk.sampleCompositionTimeOffset));return uX("stbl",void 0,[jX(kk),kS(kk),ek?oS(kk):null,ek?TS(kk):null,CS(kk),XS(kk),SS(kk),eS(kk)])},jX=kk=>{let ek;if("video"===kk.type)ek=LX(aS(kk.track.source._codec,kk.info.decoderConfig.codec),kk);else if("audio"===kk.type){const Ck=bS(kk.track.source._codec,kk.info.decoderConfig.codec,kk.muxer.isQuickTime);Dk(Ck),ek=sX(Ck,kk)}else"subtitle"===kk.type&&(ek=FX(MS[kk.track.source._codec],kk));return Dk(ek),KX("stsd",0,0,[XX(1)],[ek])},LX=(kk,ek)=>uX(kk,[Array(6).fill(0),kX(1),kX(0),kX(0),Array(12).fill(0),kX(ek.info.width),kX(ek.info.height),XX(4718592),XX(4718592),XX(0),kX(1),FC(18),YX(je),Array(13).fill(0),kX(ek.info.hasAlphaChannel?32:24),eX(65535)],[qS[ek.track.source._codec]?.(ek)??null,hX(ek),Xe(ek.info.decoderConfig.colorSpace)?null:DX(ek),zX(ek)]),zX=kk=>0===kk.avgBitrate&&0===kk.maxBitrate?null:uX("btrt",[XX(0),XX(kk.maxBitrate),XX(kk.avgBitrate)]),hX=kk=>kk.info.pixelAspectRatio.num===kk.info.pixelAspectRatio.den?null:uX("pasp",[XX(kk.info.pixelAspectRatio.num),XX(kk.info.pixelAspectRatio.den)]),DX=kk=>{const ek=kk.info.decoderConfig.colorSpace;return uX("colr",[YX(kk.muxer.isQuickTime?"nclc":"nclx"),kX(null!=ek?.primaries?ke[ek.primaries]:2),kX(null!=ek?.transfer?ee[ek.transfer]:2),kX(null!=ek?.matrix?Ce[ek.matrix]:2),kk.muxer.isQuickTime?[]:FC((ek?.fullRange?1:0)<<7)])},EX=kk=>{if(!kk.info.decoderConfig)return null;const ek=kk.info.decoderConfig,Ck=ek.codec.split("."),Xk=Number(Ck[1]),Sk=Number(Ck[2]),Tk=(Number(Ck[3])<<4)+((Ck[4]?Number(Ck[4]):1)<<1)+(Ck[8]?Number(Ck[8]):Number(ek.colorSpace?.fullRange??0)),wk=Ck[5]?Number(Ck[5]):ek.colorSpace?.primaries?ke[ek.colorSpace.primaries]:1,ik=Ck[6]?Number(Ck[6]):ek.colorSpace?.transfer?ee[ek.colorSpace.transfer]:1,Gk=Ck[7]?Number(Ck[7]):ek.colorSpace?.matrix?Ce[ek.colorSpace.matrix]:1;return KX("vpcC",1,0,[FC(Xk),FC(Sk),FC(Tk),FC(wk),FC(ik),FC(Gk),kX(0)])},sX=(kk,ek)=>{let Ck,Xk=0,Sk=16;const Tk=cC.includes(ek.track.source._codec);if(Tk){const kk=ek.track.source._codec,{sampleSize:Ck}=ZC(kk);Sk=8*Ck,Sk>16&&(Xk=1)}if(ek.muxer.isQuickTime&&(Xk=1),0===Xk)Ck=[Array(6).fill(0),kX(1),kX(Xk),kX(0),XX(0),kX(ek.info.numberOfChannels),kX(Sk),kX(0),kX(0),kX(ek.info.sampleRate<65536?ek.info.sampleRate:0),kX(0)];else{const kk=Tk?0:-2;Ck=[Array(6).fill(0),kX(1),kX(Xk),kX(0),XX(0),kX(ek.info.numberOfChannels),kX(Math.min(Sk,16)),eX(kk),kX(0),kX(ek.info.sampleRate<65536?ek.info.sampleRate:0),kX(0),Tk?[XX(1),XX(Sk/8),XX(ek.info.numberOfChannels*Sk/8)]:[XX(0),XX(0),XX(0)],XX(2)]}return uX(kk,Ck,[rS(ek.track.source._codec,ek.muxer.isQuickTime)?.(ek)??null,zX(ek)])},IX=kk=>{let ek;switch(kk.track.source._codec){case"aac":ek=64;break;case"mp3":ek=107;break;case"vorbis":ek=221;break;default:throw new Error(`Unhandled audio codec: ${kk.track.source._codec}`)}let Ck=[...FC(ek),...FC(21),...CX(0),...XX(kk.maxBitrate),...XX(kk.avgBitrate)];if(kk.info.decoderConfig.description){const ek=gk(kk.info.decoderConfig.description);Ck=[...Ck,...FC(5),...VX(ek.byteLength),...ek]}return Ck=[...kX(1),...FC(0),...FC(4),...VX(Ck.length),...Ck,...FC(6),...FC(1),...FC(2)],Ck=[...FC(3),...VX(Ck.length),...Ck],KX("esds",0,0,Ck)},tX=kk=>uX("wave",void 0,[WX(kk),HX(kk),uX("\\0\\0\\0\\0")]),WX=kk=>uX("frma",[YX(bS(kk.track.source._codec,kk.info.decoderConfig.codec,kk.muxer.isQuickTime))]),HX=kk=>{const{littleEndian:ek}=ZC(kk.track.source._codec);return uX("enda",[kX(+ek)])},vX=kk=>{let ek=kk.info.numberOfChannels,Ck=3840,Xk=kk.info.sampleRate,Sk=0,Tk=0,wk=new Uint8Array(0);const ik=kk.info.decoderConfig?.description;if(ik){Dk(ik.byteLength>=18);const kk=gk(ik),Gk=XC(kk);ek=Gk.outputChannelCount,Ck=Gk.preSkip,Xk=Gk.inputSampleRate,Sk=Gk.outputGain,Tk=Gk.channelMappingFamily,Gk.channelMappingTable&&(wk=Gk.channelMappingTable)}return uX("dOps",[FC(0),FC(ek),kX(Ck),XX(Xk),eX(Sk),FC(Tk),...wk])},mX=kk=>{const ek=kk.info.decoderConfig?.description;Dk(ek);const Ck=gk(ek);return KX("dfLa",0,0,[...Ck.subarray(4)])},OX=kk=>{const{littleEndian:ek,sampleSize:Ck}=ZC(kk.track.source._codec);return KX("pcmC",0,0,[FC(+ek),FC(8*Ck)])},gX=kk=>{Dk(kk.info.primingPacket);const ek=(kk=>{if(kk.length<7)return null;if(11!==kk[0]||119!==kk[1])return null;const ek=new Re(kk);ek.skipBits(16),ek.skipBits(16);const Ck=ek.readBits(2);if(3===Ck)return null;const Xk=ek.readBits(6),Sk=ek.readBits(5);if(Sk>8)return null;const Tk=ek.readBits(3),wk=ek.readBits(3);return 0!==(1&wk)&&1!==wk&&ek.skipBits(2),0!==(4&wk)&&ek.skipBits(2),2===wk&&ek.skipBits(2),{fscod:Ck,bsid:Sk,bsmod:Tk,acmod:wk,lfeon:ek.readBits(1),bitRateCode:Math.floor(Xk/2)}})(kk.info.primingPacket.data);if(!ek)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const Ck=new Uint8Array(3),Xk=new Re(Ck);return Xk.writeBits(2,ek.fscod),Xk.writeBits(5,ek.bsid),Xk.writeBits(3,ek.bsmod),Xk.writeBits(3,ek.acmod),Xk.writeBits(1,ek.lfeon),Xk.writeBits(5,ek.bitRateCode),Xk.writeBits(5,0),uX("dac3",[...Ck])},NX=kk=>{Dk(kk.info.primingPacket);const ek=(kk=>{if(kk.length<6)return null;if(11!==kk[0]||119!==kk[1])return null;const ek=new Re(kk);ek.skipBits(16);const Ck=ek.readBits(2);if(ek.skipBits(3),0!==Ck&&2!==Ck)return null;const Xk=ek.readBits(11),Sk=ek.readBits(2);let Tk,wk=0;3===Sk?(wk=ek.readBits(2),Tk=3):Tk=ek.readBits(2);const ik=ek.readBits(3),Gk=ek.readBits(1),Vk=ek.readBits(5);if(Vk<11||Vk>16)return null;const Yk=oC[Tk];let dk;return dk=Sk<3?re[Sk]/1e3:Me[wk]/1e3,{dataRate:Math.round((Xk+1)*dk/(16*Yk)),substreams:[{fscod:Sk,fscod2:wk,bsid:Vk,bsmod:0,acmod:ik,lfeon:Gk,numDepSub:0,chanLoc:0}]}})(kk.info.primingPacket.data);if(!ek)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let Ck=16;for(const wk of ek.substreams)Ck+=23,wk.numDepSub>0?Ck+=9:Ck+=1;const Xk=Math.ceil(Ck/8),Sk=new Uint8Array(Xk),Tk=new Re(Sk);Tk.writeBits(13,ek.dataRate),Tk.writeBits(3,ek.substreams.length-1);for(const wk of ek.substreams)Tk.writeBits(2,wk.fscod),Tk.writeBits(5,wk.bsid),Tk.writeBits(1,0),Tk.writeBits(1,0),Tk.writeBits(3,wk.bsmod),Tk.writeBits(3,wk.acmod),Tk.writeBits(1,wk.lfeon),Tk.writeBits(3,0),Tk.writeBits(4,wk.numDepSub),wk.numDepSub>0?Tk.writeBits(9,wk.chanLoc):Tk.writeBits(1,0);return uX("dec3",[...Sk])},BX=kk=>{Dk(kk.info.primingPacket);const ek=KC(kk.info.primingPacket.data);if(!ek)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return uX("ddts",[...PC(ek)])},FX=(kk,ek)=>uX(kk,[Array(6).fill(0),kX(1)],[jS[ek.track.source._codec](ek),zX(ek)]),kS=kk=>KX("stts",0,0,[XX(kk.timeToSampleTable.length),kk.timeToSampleTable.map((kk=>[XX(kk.sampleCount),XX(kk.sampleDelta)]))]),eS=kk=>{if(kk.samples.every((kk=>"key"===kk.type)))return null;const ek=[...kk.samples.entries()].filter((kk=>{let[,ek]=kk;return"key"===ek.type}));return KX("stss",0,0,[XX(ek.length),ek.map((kk=>{let[ek]=kk;return XX(ek+1)}))])},CS=kk=>KX("stsc",0,0,[XX(kk.compactlyCodedChunkTable.length),kk.compactlyCodedChunkTable.map((kk=>[XX(kk.firstChunk),XX(kk.samplesPerChunk),XX(1)]))]),XS=kk=>{if("audio"===kk.type&&kk.info.requiresPcmTransformation){const{sampleSize:ek}=ZC(kk.track.source._codec);return KX("stsz",0,0,[XX(ek*kk.info.numberOfChannels),XX(kk.samples.reduce(((ek,Ck)=>ek+OS(Ck.duration,kk.timescale)),0))])}return KX("stsz",0,0,[XX(0),XX(kk.samples.length),kk.samples.map((kk=>XX(kk.size)))])},SS=kk=>kk.finalizedChunks.length>0&&Hk(kk.finalizedChunks).offset>=2**32?KX("co64",0,0,[XX(kk.finalizedChunks.length),kk.finalizedChunks.map((kk=>oX(kk.offset)))]):KX("stco",0,0,[XX(kk.finalizedChunks.length),kk.finalizedChunks.map((kk=>XX(kk.offset)))]),oS=kk=>KX("ctts",1,0,[XX(kk.compositionTimeOffsetTable.length),kk.compositionTimeOffsetTable.map((kk=>[XX(kk.sampleCount),SX(kk.sampleCompositionTimeOffset)]))]),TS=kk=>{let ek=1/0,Ck=-1/0,Xk=1/0,Sk=-1/0;Dk(kk.compositionTimeOffsetTable.length>0),Dk(kk.samples.length>0);for(let wk=0;wk<kk.compositionTimeOffsetTable.length;wk++){const Xk=kk.compositionTimeOffsetTable[wk];ek=Math.min(ek,Xk.sampleCompositionTimeOffset),Ck=Math.max(Ck,Xk.sampleCompositionTimeOffset)}for(let wk=0;wk<kk.samples.length;wk++){const ek=kk.samples[wk];Xk=Math.min(Xk,OS(ek.timestamp,kk.timescale)),Sk=Math.max(Sk,OS(ek.timestamp+ek.duration,kk.timescale))}const Tk=Math.max(-ek,0);return Sk>=2**31?null:KX("cslg",0,0,[SX(Tk),SX(ek),SX(Ck),SX(Xk),SX(Sk)])},wS=kk=>uX("mvex",void 0,kk.map(iS)),iS=kk=>KX("trex",0,0,[XX(kk.track.id),XX(1),XX(0),XX(0),XX(0)]),GS=(kk,ek)=>uX("moof",void 0,[VS(kk),...ek.map(dS)]),VS=kk=>KX("mfhd",0,0,[XX(kk)]),YS=kk=>{let ek=0,Ck=0;const Xk="delta"===kk.type;return Ck|=+Xk,ek|=Xk?1:2,ek<<24|Ck<<16},dS=kk=>uX("traf",void 0,[uS(kk),KS(kk),QS(kk)]),uS=kk=>{Dk(kk.currentChunk);let ek=0;ek|=8,ek|=16,ek|=32,ek|=131072;const Ck=kk.currentChunk.samples[1]??kk.currentChunk.samples[0],Xk={duration:Ck.timescaleUnitsToNextSample,size:Ck.size,flags:YS(Ck)};return KX("tfhd",0,131128,[XX(kk.track.id),XX(Xk.duration),XX(Xk.size),XX(Xk.flags)])},KS=kk=>(Dk(kk.currentChunk),KX("tfdt",1,0,[oX(OS(kk.currentChunk.startTimestamp,kk.timescale))])),QS=kk=>{Dk(kk.currentChunk);const ek=kk.currentChunk.samples.map((kk=>kk.timescaleUnitsToNextSample)),Ck=kk.currentChunk.samples.map((kk=>kk.size)),Xk=kk.currentChunk.samples.map(YS),Sk=kk.currentChunk.samples.map((ek=>OS(ek.timestamp-ek.decodeTimestamp,kk.timescale))),Tk=new Set(ek),wk=new Set(Ck),ik=new Set(Xk),Gk=new Set(Sk),Vk=2===ik.size&&Xk[0]!==Xk[1],Yk=Tk.size>1,dk=wk.size>1,uk=!Vk&&ik.size>1,Kk=Gk.size>1||[...Gk].some((kk=>0!==kk));let Qk=0;return Qk|=1,Qk|=4*+Vk,Qk|=256*+Yk,Qk|=512*+dk,Qk|=1024*+uk,Qk|=2048*+Kk,KX("trun",1,Qk,[XX(kk.currentChunk.samples.length),XX(kk.currentChunk.offset-kk.currentChunk.moofOffset||0),Vk?XX(Xk[0]):[],kk.currentChunk.samples.map(((kk,Tk)=>[Yk?XX(ek[Tk]):[],dk?XX(Ck[Tk]):[],uk?XX(Xk[Tk]):[],Kk?SX(Sk[Tk]):[]]))])},JS=kk=>KX("tfra",1,0,[XX(kk.track.id),XX(63),XX(kk.finalizedChunks.length),kk.finalizedChunks.map((ek=>[oX(OS(ek.samples[0].timestamp,kk.timescale)),oX(ek.moofOffset),XX(ek.trafIndex+1),XX(1),XX(1)]))]),PS=()=>KX("mfro",0,0,[XX(0)]),xS=()=>uX("vtte"),cS=(kk,ek,Ck,Xk,Sk)=>uX("vttc",void 0,[null!==Sk?uX("vsid",[SX(Sk)]):null,null!==Ck?uX("iden",[...Fk.encode(Ck)]):null,null!==ek?uX("ctim",[...Fk.encode(OC(ek))]):null,null!==Xk?uX("sttg",[...Fk.encode(Xk)]):null,uX("payl",[...Fk.encode(kk)])]),AS=kk=>uX("vtta",[...Fk.encode(kk)]),yS=kk=>{const ek=[],Ck=kk.format._options.metadataFormat??"auto",Xk=kk.output._metadataTags;if("mdir"===Ck||"auto"===Ck&&!kk.isQuickTime){const kk=nS(Xk);kk&&ek.push(kk)}else if("mdta"===Ck){const kk=fS(Xk);kk&&ek.push(kk)}else("udta"===Ck||"auto"===Ck&&kk.isQuickTime)&&US(ek,kk.output._metadataTags);return 0===ek.length?null:uX("udta",void 0,ek)},US=(kk,ek)=>{for(const{key:Ck,value:Xk}of Qe(ek))switch(Ck){case"title":kk.push(RS("\\xa9nam",Xk));break;case"description":kk.push(RS("\\xa9des",Xk));break;case"artist":kk.push(RS("\\xa9ART",Xk));break;case"album":kk.push(RS("\\xa9alb",Xk));break;case"albumArtist":kk.push(RS("albr",Xk));break;case"genre":kk.push(RS("\\xa9gen",Xk));break;case"date":kk.push(RS("\\xa9day",Xk.toISOString().slice(0,10)));break;case"comment":kk.push(RS("\\xa9cmt",Xk));break;case"lyrics":kk.push(RS("\\xa9lyr",Xk));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:we(Ck)}if(ek.raw)for(const Ck in ek.raw){const Xk=ek.raw[Ck];null==Xk||4!==Ck.length||kk.some((kk=>kk.type===Ck))||("string"===typeof Xk?kk.push(RS(Ck,Xk)):Xk instanceof Uint8Array&&kk.push(uX(Ck,Array.from(Xk))))}},RS=(kk,ek)=>{const Ck=Fk.encode(ek);return uX(kk,[kX(Ck.length),kX(LS("und")),Array.from(Ck)])},lS={"image/jpeg":13,"image/png":14,"image/bmp":27},pS=(kk,ek)=>{const Ck=[];for(const{key:Xk,value:Sk}of Qe(kk))switch(Xk){case"title":Ck.push({key:ek?"title":"\\xa9nam",value:ZS(Sk)});break;case"description":Ck.push({key:ek?"description":"\\xa9des",value:ZS(Sk)});break;case"artist":Ck.push({key:ek?"artist":"\\xa9ART",value:ZS(Sk)});break;case"album":Ck.push({key:ek?"album":"\\xa9alb",value:ZS(Sk)});break;case"albumArtist":Ck.push({key:ek?"album_artist":"aART",value:ZS(Sk)});break;case"comment":Ck.push({key:ek?"comment":"\\xa9cmt",value:ZS(Sk)});break;case"genre":Ck.push({key:ek?"genre":"\\xa9gen",value:ZS(Sk)});break;case"beatsPerMinute":ek||Ck.push({key:"tmpo",value:uX("data",[XX(21),XX(0),kX(Sk)])});break;case"lyrics":Ck.push({key:ek?"lyrics":"\\xa9lyr",value:ZS(Sk)});break;case"date":Ck.push({key:ek?"date":"\\xa9day",value:ZS(Sk.toISOString().slice(0,10))});break;case"images":for(const kk of Sk)"coverFront"===kk.kind&&Ck.push({key:"covr",value:uX("data",[XX(lS[kk.mimeType]??0),XX(0),Array.from(kk.data)])});break;case"trackNumber":if(ek){const ek=void 0!==kk.tracksTotal?`${Sk}/${kk.tracksTotal}`:Sk.toString();Ck.push({key:"track",value:ZS(ek)})}else Ck.push({key:"trkn",value:uX("data",[XX(0),XX(0),kX(0),kX(Sk),kX(kk.tracksTotal??0),kX(0)])});break;case"discNumber":ek||Ck.push({key:"disc",value:uX("data",[XX(0),XX(0),kX(0),kX(Sk),kX(kk.discsTotal??0),kX(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:we(Xk)}if(kk.raw)for(const Xk in kk.raw){const Sk=kk.raw[Xk];null==Sk||!ek&&4!==Xk.length||Ck.some((kk=>kk.key===Xk))||("string"===typeof Sk?Ck.push({key:Xk,value:ZS(Sk)}):Sk instanceof Uint8Array?Ck.push({key:Xk,value:uX("data",[XX(0),XX(0),Array.from(Sk)])}):Sk instanceof ye&&Ck.push({key:Xk,value:uX("data",[XX(lS[Sk.mimeType]??0),XX(0),Array.from(Sk.data)])}))}return Ck},nS=kk=>{const ek=pS(kk,!1);return 0===ek.length?null:KX("meta",0,0,void 0,[fX(!1,"mdir","","appl"),uX("ilst",void 0,ek.map((kk=>uX(kk.key,void 0,[kk.value]))))])},fS=kk=>{const ek=pS(kk,!0);return 0===ek.length?null:uX("meta",void 0,[fX(!1,"mdta",""),KX("keys",0,0,[XX(ek.length)],ek.map((kk=>uX("mdta",[...Fk.encode(kk.key)])))),uX("ilst",void 0,ek.map(((kk,ek)=>{const Ck=String.fromCharCode(...XX(ek+1));return uX(Ck,void 0,[kk.value])})))])},ZS=kk=>uX("data",[XX(1),XX(0),...Fk.encode(kk)]),aS=(kk,ek)=>{switch(kk){case"avc":return ek.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return ek}},qS={avc:kk=>kk.info.decoderConfig&&uX("avcC",[...gk(kk.info.decoderConfig.description)]),hevc:kk=>kk.info.decoderConfig&&uX("hvcC",[...gk(kk.info.decoderConfig.description)]),vp8:EX,vp9:EX,av1:kk=>uX("av1C",nC(kk.info.decoderConfig.codec)),prores:null},bS=(kk,ek,Ck)=>{switch(kk){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return ek}if(Ck)switch(kk){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(kk){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},rS=(kk,ek)=>{switch(kk){case"aac":case"mp3":case"vorbis":return IX;case"opus":return vX;case"flac":return mX;case"ac3":return gX;case"eac3":return NX;case"dts":return BX}if(ek)switch(kk){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return tX}else switch(kk){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return OX}return null},MS={webvtt:"wvtt"},jS={webvtt:kk=>uX("vttC",[...Fk.encode(kk.info.config.description)])},LS=kk=>{Dk(3===kk.length);let ek=0;for(let Ck=0;Ck<3;Ck++)ek<<=5,ek+=kk.charCodeAt(Ck)-96;return ek};class zS{constructor(kk,ek){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,kk._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=kk,kk._setMonotonicity(ek),kk._writerAcquired=!0}start(){Dk(!this.started),this.target._start(),this.started=!0}write(kk){Dk(this.started&&!this.finalized),this.maybeTrackWrites(kk),this.target._write(kk,this.pos),this.pos+=kk.byteLength}seek(kk){this.pos=kk}getPos(){return this.pos}async flush(){return Dk(this.started&&!this.finalized),this.target._flush()}async finalize(){Dk(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(kk){if(!this.trackedWrites)return;let ek=this.getPos();if(ek<this.trackedStart){if(ek+kk.byteLength<=this.trackedStart)return;kk=kk.subarray(this.trackedStart-ek),ek=0}const Ck=ek+kk.byteLength-this.trackedStart;let Xk=this.trackedWrites.byteLength;for(;Xk<Ck;)Xk*=2;if(Xk!==this.trackedWrites.byteLength){const kk=new Uint8Array(Xk);kk.set(this.trackedWrites,0),this.trackedWrites=kk}this.trackedWrites.set(kk,ek-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,ek+kk.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const kk={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,kk}}Ck(13);class hS extends ce{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(kk){!1!==this._monotonicity&&(this._monotonicity=kk)}_dispatchWrite(kk,ek){this.onwrite?.(kk,ek),this._emit("write",{start:kk,end:ek})}slice(kk){if(!Number.isInteger(kk)||kk<0)throw new TypeError("offset must be a non-negative integer.");return new tS(this,kk)}}const DS=65536,ES=2**32;class sS extends hS{constructor(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!kk||"object"!==typeof kk)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==kk.onFinalize&&"function"!==typeof kk.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=kk,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(DS,{maxByteLength:ES})}catch{this._buffer=new ArrayBuffer(DS),this._supportsResize=!1}else this._buffer=new ArrayBuffer(DS);this._bytes=new Uint8Array(this._buffer)}_ensureSize(kk){let ek=this._buffer.byteLength;for(;ek<kk;)ek*=2;if(ek!==this._buffer.byteLength){if(ek>ES)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(ek);else{const kk=new ArrayBuffer(ek),Ck=new Uint8Array(kk);Ck.set(this._bytes,0),this._buffer=kk,this._bytes=Ck}}}_start(){}_write(kk,ek){this._ensureSize(ek+kk.byteLength),this._bytes.set(kk,ek),this._maxPos=Math.max(this._maxPos,ek+kk.byteLength),this._dispatchWrite(ek,ek+kk.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(kk,ek){return this._bytes.slice(kk,ek)}}class IS extends hS{_start(){}_write(kk,ek){this._dispatchWrite(ek,ek+kk.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class tS extends hS{constructor(kk,ek){super(),this._baseTarget=kk,this._offset=ek}_start(){}_write(kk,ek){this._baseTarget._write(kk,this._offset+ek),this._dispatchWrite(ek,ek+kk.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(kk){super._setMonotonicity(kk),this._baseTarget._setMonotonicity(kk)}}class WS{constructor(kk,ek){if(this.rootPath=kk,this.getTarget=ek,"string"!==typeof kk)throw new TypeError("rootPath must be a string.");if("function"!==typeof ek)throw new TypeError("getTarget must be a function.")}}const HS=kk=>{const ek=kk.filePos,Ck=tC(kk,9),Xk=new Re(Ck);if(4095!==Xk.readBits(12))return null;Xk.skipBits(1);if(0!==Xk.readBits(2))return null;const Sk=Xk.readBits(1),Tk=Xk.readBits(2)+1,wk=Xk.readBits(4);if(15===wk)return null;Xk.skipBits(1);const ik=Xk.readBits(3);if(0===ik)throw new Error("ADTS frames with channel configuration 0 are not supported.");Xk.skipBits(1),Xk.skipBits(1),Xk.skipBits(1),Xk.skipBits(1);const Gk=Xk.readBits(13);Xk.skipBits(11);const Vk=Xk.readBits(2)+1;if(1!==Vk)throw new Error("ADTS frames with more than one AAC frame are not supported.");let Yk=null;return 1===Sk?kk.filePos-=2:Yk=Xk.readBits(16),{objectType:Tk,samplingFrequencyIndex:wk,channelConfiguration:ik,frameLength:Gk,numberOfAacFrames:Vk,crcCheck:Yk,startPos:ek}},vS=57600,mS=kk=>{const ek={},Ck=kk.track;return void 0!==Ck.metadata.name&&(ek.name=Ck.metadata.name),ek},OS=function(kk,ek){const Ck=kk*ek;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(Ck):Ck},gS=kk=>{if(0===kk.samples.length)return 0;let ek=1/0,Ck=-1/0;for(let Xk=0;Xk<kk.samples.length;Xk++){const Sk=kk.samples[Xk];Sk.timestamp<ek&&(ek=Sk.timestamp),Sk.timestamp+Sk.duration>Ck&&(Ck=Sk.timestamp+Sk.duration)}return ek===1/0?0:Ck-ek};class NS extends vC{constructor(kk,ek){super(kk),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new sS,this.auxWriter=new zS(this.auxTarget,!1),this.auxBoxWriter=new gC(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=Te(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=ek,this.formatOptions={...ek._options},this.isQuickTime=ek instanceof yo,this.isCmaf=ek instanceof Ao,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(ek instanceof Ao?1/0:1),this.auxWriter.start()}async start(){const kk=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((kk=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:kk instanceof sS)),this.boxWriter=new gC(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof sS&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const kk=await this.output._getInitTarget(),ek=new zS(kk,!0);ek.start(),this.initWriter=ek,this.initBoxWriter=new gC(ek)}const ek=this.output.tracks.some((kk=>kk.isVideoTrack()&&"avc"===kk.source._codec));{const kk=this.initBoxWriter??this.boxWriter;if(Dk(kk),this.formatOptions.onFtyp&&kk.writer.startTrackingWrites(),kk.writeBox((kk=>{const ek=512;return kk.isQuickTime?uX("ftyp",[YX("qt  "),XX(ek),YX("qt  ")]):kk.fragmented?kk.cmaf?uX("ftyp",[YX("iso5"),XX(ek),YX("iso5"),YX("iso6"),YX("mp41"),YX("cmfc"),YX("dash")]):uX("ftyp",[YX("iso5"),XX(ek),YX("iso5"),YX("iso6"),YX("mp41")]):uX("ftyp",[YX("isom"),XX(ek),YX("isom"),kk.holdsAvc?YX("avc1"):[],YX("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:ek,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:ek,start:Ck}=kk.writer.stopTrackingWrites();this.formatOptions.onFtyp(ek,Ck)}this.ftypSize=kk.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const Ck of this.output.tracks)if(void 0===Ck.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(Dk(this.writer),Dk(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=PX(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const Ck of this.output.tracks)Ck.isVideoTrack()&&Ck.metadata.decoderConfig?this.getVideoTrackData(Ck,Ck.metadata.primingPacket??null,{decoderConfig:Ck.metadata.decoderConfig}):Ck.isAudioTrack()&&Ck.metadata.decoderConfig&&this.getAudioTrackData(Ck,Ck.metadata.primingPacket??null,{decoderConfig:Ck.metadata.decoderConfig});kk()}allTracksAreKnown(){for(const kk of this.output.tracks)if(!kk.source._closed&&!this.trackDatas.some((ek=>ek.track===kk)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const kk=this.trackDatas.map((kk=>{if("video"===kk.type)return kk.info.decoderConfig.codec;if("audio"===kk.type)return kk.info.decoderConfig.codec;return{webvtt:"wvtt"}[kk.track.source._codec]}));return(kk=>{let ek=(kk.hasVideo?"video/":kk.hasAudio?"audio/":"application/")+(kk.isQuickTime?"quicktime":"mp4");kk.codecStrings.length>0&&(ek+=`; codecs="${[...new Set(kk.codecStrings)].join(", ")}"`);return ek})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((kk=>"video"===kk.type)),hasAudio:this.trackDatas.some((kk=>"audio"===kk.type)),codecStrings:kk})}getVideoTrackData(kk,ek,Ck){const Xk=this.trackDatas.find((ek=>ek.track===kk));if(Xk)return Xk;LC(Ck,kk.source._codec),Dk(Ck),Dk(Ck.decoderConfig);const Sk={...Ck.decoderConfig};Dk(void 0!==Sk.codedWidth),Dk(void 0!==Sk.codedHeight);let Tk=!1;if("avc"!==kk.source._codec||Sk.description){if("hevc"===kk.source._codec&&!Sk.description){if(!ek)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const kk=me(ek.data);if(!kk)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");Sk.description=(kk=>{const ek=[];ek.push(kk.configurationVersion),ek.push((3&kk.generalProfileSpace)<<6|(1&kk.generalTierFlag)<<5|31&kk.generalProfileIdc),ek.push(kk.generalProfileCompatibilityFlags>>>24&255),ek.push(kk.generalProfileCompatibilityFlags>>>16&255),ek.push(kk.generalProfileCompatibilityFlags>>>8&255),ek.push(255&kk.generalProfileCompatibilityFlags),ek.push(...kk.generalConstraintIndicatorFlags),ek.push(255&kk.generalLevelIdc),ek.push(240|kk.minSpatialSegmentationIdc>>8&15),ek.push(255&kk.minSpatialSegmentationIdc),ek.push(252|3&kk.parallelismType),ek.push(252|3&kk.chromaFormatIdc),ek.push(248|7&kk.bitDepthLumaMinus8),ek.push(248|7&kk.bitDepthChromaMinus8),ek.push(kk.avgFrameRate>>8&255),ek.push(255&kk.avgFrameRate),ek.push((3&kk.constantFrameRate)<<6|(7&kk.numTemporalLayers)<<3|(1&kk.temporalIdNested)<<2|3&kk.lengthSizeMinusOne),ek.push(255&kk.arrays.length);for(const Ck of kk.arrays){ek.push((1&Ck.arrayCompleteness)<<7|63&Ck.nalUnitType),ek.push(Ck.nalUnits.length>>8&255),ek.push(255&Ck.nalUnits.length);for(const kk of Ck.nalUnits){ek.push(kk.length>>8&255),ek.push(255&kk.length);for(let Ck=0;Ck<kk.length;Ck++)ek.push(kk[Ck])}}return new Uint8Array(ek)})(kk),Tk=!0}}else{if(!ek)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const kk=Ie(ek.data);if(!kk)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");Sk.description=(kk=>{const ek=[];ek.push(kk.configurationVersion),ek.push(kk.avcProfileIndication),ek.push(kk.profileCompatibility),ek.push(kk.avcLevelIndication),ek.push(252|3&kk.lengthSizeMinusOne),ek.push(224|31&kk.sequenceParameterSets.length);for(const Ck of kk.sequenceParameterSets){const kk=Ck.byteLength;ek.push(kk>>8),ek.push(255&kk);for(let Xk=0;Xk<kk;Xk++)ek.push(Ck[Xk])}ek.push(kk.pictureParameterSets.length);for(const Ck of kk.pictureParameterSets){const kk=Ck.byteLength;ek.push(kk>>8),ek.push(255&kk);for(let Xk=0;Xk<kk;Xk++)ek.push(Ck[Xk])}if((100===kk.avcProfileIndication||110===kk.avcProfileIndication||122===kk.avcProfileIndication||144===kk.avcProfileIndication)&&null!==kk.chromaFormat){Dk(null!==kk.bitDepthLumaMinus8),Dk(null!==kk.bitDepthChromaMinus8),Dk(null!==kk.sequenceParameterSetExt),ek.push(252|3&kk.chromaFormat),ek.push(248|7&kk.bitDepthLumaMinus8),ek.push(248|7&kk.bitDepthChromaMinus8),ek.push(kk.sequenceParameterSetExt.length);for(const Ck of kk.sequenceParameterSetExt){const kk=Ck.byteLength;ek.push(kk>>8),ek.push(255&kk);for(let Xk=0;Xk<kk;Xk++)ek.push(Ck[Xk])}}return new Uint8Array(ek)})(kk),Tk=!0}const wk=((kk,ek)=>{const Ck=kk<0?-1:1;let Xk=0,Sk=1,Tk=1,wk=0,ik=kk=Math.abs(kk);for(;;){const kk=Math.floor(ik),Gk=kk*Tk+Xk,Vk=kk*wk+Sk;if(Vk>ek)return{num:Ck*Tk,den:wk};if(Xk=Tk,Sk=wk,Tk=Gk,wk=Vk,ik=1/(ik-kk),!isFinite(ik))break}return{num:Ck*Tk,den:wk}})(1/(kk.metadata.frameRate??vS),1e6).den,ik=Sk.displayAspectWidth,Gk=Sk.displayAspectHeight,Vk=void 0===ik||void 0===Gk?{num:1,den:1}:Pe({num:ik*Sk.codedHeight,den:Gk*Sk.codedWidth}),Yk="ap4h"===Sk.codec||"ap4x"===Sk.codec,dk={muxer:this,track:kk,type:"video",info:{width:Sk.codedWidth,height:Sk.codedHeight,pixelAspectRatio:Vk,decoderConfig:Sk,requiresAnnexBTransformation:Tk,hasAlphaChannel:Yk},timescale:wk,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:kk.source._nominalBitrate??kk.metadata.averageBitrate??0,maxBitrate:kk.source._nominalBitrate??kk.metadata.bitrate??0};return this.trackDatas.push(dk),this.trackDatas.sort(((kk,ek)=>kk.track.id-ek.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),dk}getAudioTrackData(kk,ek,Ck){const Xk=this.trackDatas.find((ek=>ek.track===kk));if(Xk)return Xk;hC(Ck,kk.source._codec),Dk(Ck),Dk(Ck.decoderConfig);const Sk={...Ck.decoderConfig};let Tk=!1;if("aac"===kk.source._codec&&!Sk.description){if(!ek)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const kk=HS(sC.tempFromBytes(ek.data));if(!kk)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const Ck=le[kk.samplingFrequencyIndex],Xk=pe[kk.channelConfiguration];if(void 0===Ck||void 0===Xk)throw new Error("Invalid ADTS frame header.");Sk.description=ne({objectType:kk.objectType,outputSampleRate:Ck,outputNumberOfChannels:Xk}),Tk=!0}if(!ek){if("ac3"===kk.source._codec||"eac3"===kk.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===kk.source._codec)throw new Error("DTS requires a priming packet.")}const wk={muxer:this,track:kk,type:"audio",info:{numberOfChannels:Ck.decoderConfig.numberOfChannels,sampleRate:Ck.decoderConfig.sampleRate,decoderConfig:Sk,requiresPcmTransformation:!this.isFragmented&&cC.includes(kk.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:Tk,primingPacket:ek},timescale:Sk.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:kk.source._nominalBitrate??kk.metadata.averageBitrate??0,maxBitrate:kk.source._nominalBitrate??kk.metadata.bitrate??0};return this.trackDatas.push(wk),this.trackDatas.sort(((kk,ek)=>kk.track.id-ek.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),wk}getSubtitleTrackData(kk,ek){const Ck=this.trackDatas.find((ek=>ek.track===kk));if(Ck)return Ck;DC(ek),Dk(ek),Dk(ek.config);const Xk={muxer:this,track:kk,type:"subtitle",info:{config:ek.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:kk.source._nominalBitrate??kk.metadata.averageBitrate??0,maxBitrate:kk.source._nominalBitrate??kk.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(Xk),this.trackDatas.sort(((kk,ek)=>kk.track.id-ek.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Xk}async addEncodedVideoPacket(kk,ek,Ck){const Xk=await this.mutex.acquire();try{const Xk=this.getVideoTrackData(kk,ek,Ck);let Sk=ek.data;if(Xk.info.requiresAnnexBTransformation){const kk=[...he(Sk)].map((kk=>Sk.subarray(kk.offset,kk.offset+kk.length)));if(0===kk.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");Sk=se(kk,4)}this.validateTimestamp(Xk.track,ek.timestamp,"key"===ek.type);const Tk=this.createSampleForTrack(Xk,Sk,ek.timestamp,ek.duration,ek.type);await this.registerSample(Xk,Tk)}finally{Xk()}}async addEncodedAudioPacket(kk,ek,Ck){const Xk=await this.mutex.acquire();try{const Xk=this.getAudioTrackData(kk,ek,Ck);let Sk=ek.data;if(Xk.info.requiresAdtsStripping){const kk=HS(sC.tempFromBytes(Sk));if(!kk)throw new Error("Expected ADTS frame, didn\'t get one.");const ek=null===kk.crcCheck?7:9;Sk=Sk.subarray(ek)}this.validateTimestamp(Xk.track,ek.timestamp,"key"===ek.type);let Tk=ek.timestamp,wk=ek.duration;if(Xk.info.requiresPcmTransformation){const kk=ZC(Xk.info.decoderConfig.codec).sampleSize*Xk.info.numberOfChannels;if(wk=Sk.byteLength/kk/Xk.info.sampleRate,null!==Xk.info.expectedNextPcmPacketTimestamp){const kk=Tk-Xk.info.expectedNextPcmPacketTimestamp;if(kk<.01)Tk=Xk.info.expectedNextPcmPacketTimestamp;else{const ek=await this.padWithSilence(Xk,Xk.info.expectedNextPcmPacketTimestamp,kk);Tk=Xk.info.expectedNextPcmPacketTimestamp+ek}}Xk.info.expectedNextPcmPacketTimestamp=Tk+wk}const ik=this.createSampleForTrack(Xk,Sk,Tk,wk,ek.type);await this.registerSample(Xk,ik)}finally{Xk()}}async padWithSilence(kk,ek,Ck){const Xk=OS(Ck,kk.timescale);if(Ck=Xk/kk.timescale,Xk>0){const{sampleSize:Sk,silentValue:Tk}=ZC(kk.info.decoderConfig.codec),wk=Xk*kk.info.numberOfChannels,ik=new Uint8Array(Sk*wk).fill(Tk),Gk=this.createSampleForTrack(kk,new Uint8Array(ik.buffer),ek,Ck,"key");await this.registerSample(kk,Gk)}return Ck}async addSubtitleCue(kk,ek,Ck){const Xk=await this.mutex.acquire();try{const Xk=this.getSubtitleTrackData(kk,Ck);this.validateTimestamp(Xk.track,ek.timestamp,!0),"webvtt"===kk.source._codec&&(Xk.cueQueue.push(ek),await this.processWebVTTCues(Xk,ek.timestamp))}finally{Xk()}}async processWebVTTCues(kk,ek){for(;kk.cueQueue.length>0;){kk.lastCueEndTimestamp??=Math.min(0,kk.cueQueue[0].timestamp);const Ck=new Set([]);for(const Gk of kk.cueQueue)Dk(Gk.timestamp<=ek),Dk(kk.lastCueEndTimestamp<=Gk.timestamp+Gk.duration),Ck.add(Math.max(Gk.timestamp,kk.lastCueEndTimestamp)),Ck.add(Gk.timestamp+Gk.duration);const Xk=[...Ck].sort(((kk,ek)=>kk-ek)),Sk=Xk[0],Tk=Xk[1]??Sk;if(ek<Tk)break;if(kk.lastCueEndTimestamp<Sk){this.auxWriter.seek(0);const ek=xS();this.auxBoxWriter.writeBox(ek);const Ck=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Xk=this.createSampleForTrack(kk,Ck,kk.lastCueEndTimestamp,Sk-kk.lastCueEndTimestamp,"key");await this.registerSample(kk,Xk),kk.lastCueEndTimestamp=Sk}this.auxWriter.seek(0);for(let ek=0;ek<kk.cueQueue.length;ek++){const Ck=kk.cueQueue[ek];if(Ck.timestamp>=Tk)break;mC.lastIndex=0;const Xk=mC.test(Ck.text),wk=Ck.timestamp+Ck.duration;let ik=kk.cueToSourceId.get(Ck);if(void 0===ik&&Tk<wk&&(ik=kk.nextSourceId++,kk.cueToSourceId.set(Ck,ik)),Ck.notes){const kk=AS(Ck.notes);this.auxBoxWriter.writeBox(kk)}const Gk=cS(Ck.text,Xk?Sk:null,Ck.identifier??null,Ck.settings??null,ik??null);this.auxBoxWriter.writeBox(Gk),wk===Tk&&kk.cueQueue.splice(ek--,1)}const wk=this.auxTarget._getSlice(0,this.auxWriter.getPos()),ik=this.createSampleForTrack(kk,wk,Sk,Tk-Sk,"key");await this.registerSample(kk,ik),kk.lastCueEndTimestamp=Tk}}createSampleForTrack(kk,ek,Ck,Xk,Sk){return{timestamp:Ck,decodeTimestamp:Ck,duration:Xk,data:ek,size:ek.byteLength,type:Sk,timescaleUnitsToNextSample:OS(Xk,kk.timescale)}}processTimestamps(kk,ek){if(0===kk.timestampProcessingQueue.length)return;if("audio"===kk.type&&kk.info.requiresPcmTransformation){Dk(!this.isFragmented),kk.startTimestampOffset??=kk.timestampProcessingQueue[0].timestamp;let ek=0;for(let Ck=0;Ck<kk.timestampProcessingQueue.length;Ck++){const Xk=kk.timestampProcessingQueue[Ck];ek+=OS(Xk.duration,kk.timescale)}if(0===kk.timeToSampleTable.length)kk.timeToSampleTable.push({sampleCount:ek,sampleDelta:1});else{Hk(kk.timeToSampleTable).sampleCount+=ek}return void(kk.timestampProcessingQueue.length=0)}const Ck=kk.timestampProcessingQueue.map((kk=>kk.timestamp)).sort(((kk,ek)=>kk-ek));this.isFragmented?kk.startTimestampOffset??=Math.min(Ck[0],0):kk.startTimestampOffset??=Ck[0];for(let Xk=0;Xk<kk.timestampProcessingQueue.length;Xk++){const ek=kk.timestampProcessingQueue[Xk];ek.decodeTimestamp=Ck[Xk];const Sk=OS(ek.timestamp-ek.decodeTimestamp,kk.timescale),Tk=OS(ek.duration,kk.timescale);if(null!==kk.lastTimescaleUnits){Dk(kk.lastSample);const Ck=OS(ek.decodeTimestamp,kk.timescale,!1),Xk=Math.round(Ck-kk.lastTimescaleUnits);if(Dk(Xk>=0),kk.lastTimescaleUnits+=Xk,kk.lastSample.timescaleUnitsToNextSample=Xk,!this.isFragmented){let ek=Hk(kk.timeToSampleTable);if(Dk(ek),1===ek.sampleCount){ek.sampleDelta=Xk;const Ck=kk.timeToSampleTable[kk.timeToSampleTable.length-2];Ck&&Ck.sampleDelta===Xk&&(Ck.sampleCount++,kk.timeToSampleTable.pop(),ek=Ck)}else ek.sampleDelta!==Xk&&(ek.sampleCount--,kk.timeToSampleTable.push(ek={sampleCount:1,sampleDelta:Xk}));ek.sampleDelta===Tk?ek.sampleCount++:kk.timeToSampleTable.push({sampleCount:1,sampleDelta:Tk});const Ck=Hk(kk.compositionTimeOffsetTable);Dk(Ck),Ck.sampleCompositionTimeOffset===Sk?Ck.sampleCount++:kk.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Sk})}}else kk.lastTimescaleUnits=OS(ek.decodeTimestamp,kk.timescale,!1),this.isFragmented||(kk.timeToSampleTable.push({sampleCount:1,sampleDelta:Tk}),kk.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Sk}));kk.lastSample=ek}if(kk.timestampProcessingQueue.length=0,Dk(kk.lastSample),Dk(null!==kk.lastTimescaleUnits),void 0!==ek&&0===kk.lastSample.timescaleUnitsToNextSample){Dk("key"===ek.type);const Ck=OS(ek.timestamp,kk.timescale,!1),Xk=Math.round(Ck-kk.lastTimescaleUnits);kk.lastSample.timescaleUnitsToNextSample=Xk}}async registerSample(kk,ek){"key"===ek.type&&this.processTimestamps(kk,ek),kk.timestampProcessingQueue.push(ek),this.isFragmented?(kk.sampleQueue.push(ek),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(kk,ek):await this.addSampleToTrack(kk,ek)}async addSampleToTrack(kk,ek){if(!this.isFragmented&&(kk.samples.push(ek),"reserve"===this.fastStart)){const ek=kk.track.metadata.maximumPacketCount;if(Dk(void 0!==ek),kk.samples.length>ek)throw new Error(`Track #${kk.track.id} has already reached the maximum packet count (${ek}). Either add less packets or increase the maximum packet count.`)}let Ck=!1;if(kk.currentChunk){kk.currentChunk.startTimestamp=Math.min(kk.currentChunk.startTimestamp,ek.timestamp);const Xk=ek.timestamp-kk.currentChunk.startTimestamp;if(this.isFragmented){const Sk=this.trackDatas.every((Ck=>{if(kk===Ck)return"key"===ek.type;const Xk=Ck.sampleQueue[0];return Xk?"key"===Xk.type:Ck.closed}));Xk>=this.minimumFragmentDuration&&Sk&&ek.timestamp>this.maxWrittenTimestamp&&(Ck=!0,await this.finalizeFragment())}else Ck=Xk>=.5}else Ck=!0;Ck&&(kk.currentChunk&&await this.finalizeCurrentChunk(kk),kk.currentChunk={startTimestamp:ek.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),Dk(kk.currentChunk),kk.currentChunk.samples.push(ek),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,ek.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,ek.timestamp+ek.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,ek.timestamp))}async finalizeCurrentChunk(kk){if(Dk(!this.isFragmented),Dk(this.writer),!kk.currentChunk)return;kk.finalizedChunks.push(kk.currentChunk),this.finalizedChunks.push(kk.currentChunk);let ek=kk.currentChunk.samples.length;if("audio"===kk.type&&kk.info.requiresPcmTransformation&&(ek=kk.currentChunk.samples.reduce(((ek,Ck)=>ek+OS(Ck.duration,kk.timescale)),0)),0!==kk.compactlyCodedChunkTable.length&&Hk(kk.compactlyCodedChunkTable).samplesPerChunk===ek||kk.compactlyCodedChunkTable.push({firstChunk:kk.finalizedChunks.length,samplesPerChunk:ek}),"in-memory"!==this.fastStart){kk.currentChunk.offset=this.writer.getPos();for(const ek of kk.currentChunk.samples)Dk(ek.data),this.writer.write(ek.data),ek.data=null;await this.writer.flush()}else kk.currentChunk.offset=0}async interleaveSamples(){let kk=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(Dk(this.isFragmented),kk||this.allTracksAreKnown())kk:for(;;){let ek=null,Ck=1/0;for(const Sk of this.trackDatas){if(!kk&&0===Sk.sampleQueue.length&&!Sk.closed)break kk;Sk.sampleQueue.length>0&&Sk.sampleQueue[0].timestamp<Ck&&(ek=Sk,Ck=Sk.sampleQueue[0].timestamp)}if(!ek)break;const Xk=ek.sampleQueue.shift();await this.addSampleToTrack(ek,Xk)}}async finalizeFragment(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(Dk(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const kk=this.initBoxWriter??this.boxWriter;Dk(kk),this.formatOptions.onMoov&&kk.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const ek=xX(this);if(kk.writeBox(ek),this.formatOptions.onMoov){const{data:ek,start:Ck}=kk.writer.stopTrackingWrites();this.formatOptions.onMoov(ek,Ck)}if(this.isCmaf){Dk(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new gC(this.writer);const kk=this.boxWriter.measureBox(QX()),ek=this.boxWriter.measureBox(JX(this,0));this.segmentHeaderSize=kk+ek,this.writer.seek(this.segmentHeaderSize)}}Dk(this.writer),Dk(this.boxWriter);const ek=this.trackDatas.filter((kk=>kk.currentChunk));if(0===ek.length)return void(kk&&await this.writer.flush());const Ck=this.nextFragmentNumber++,Xk=GS(Ck,ek),Sk=this.writer.getPos(),Tk=Sk+this.boxWriter.measureBox(Xk);let wk=Tk+8,ik=1/0;for(let uk=0;uk<ek.length;uk++){const kk=ek[uk];Dk(kk.currentChunk),Dk(null!==kk.startTimestampOffset),kk.currentChunk.offset=wk,kk.currentChunk.moofOffset=Sk,kk.currentChunk.trafIndex=uk,kk.currentChunk.startTimestamp-=kk.startTimestampOffset;for(const ek of kk.currentChunk.samples)wk+=ek.size,ek.timestamp-=kk.startTimestampOffset,ek.decodeTimestamp-=kk.startTimestampOffset;ik=Math.min(ik,kk.currentChunk.startTimestamp)}const Gk=wk-Tk,Vk=Gk>=2**32;if(Vk)for(const uk of ek)uk.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const Yk=GS(Ck,ek);if(this.boxWriter.writeBox(Yk),this.formatOptions.onMoof){const{data:kk,start:ek}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(kk,ek,ik)}Dk(this.writer.getPos()===Tk),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const dk=PX(Vk);dk.size=Gk,this.boxWriter.writeBox(dk),this.writer.seek(Tk+(Vk?16:8));for(const uk of ek)for(const kk of uk.currentChunk.samples)this.writer.write(kk.data),kk.data=null;if(this.formatOptions.onMdat){const{data:kk,start:ek}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(kk,ek)}for(const uk of ek)uk.finalizedChunks.push(uk.currentChunk),this.finalizedChunks.push(uk.currentChunk),uk.currentChunk=null;kk&&await this.writer.flush()}async registerSampleFastStartReserve(kk,ek){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(kk,ek)):kk.sampleQueue.push(ek)}async createFastStartReserveMdat(){Dk(this.writer),Dk(this.boxWriter),this.ensureOneEnabledTrack();const kk=xX(this),ek=this.boxWriter.measureBox(kk)+this.computeSampleTableSizeUpperBound()+4096;Dk(null!==this.ftypSize),this.writer.seek(this.ftypSize+ek),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=PX(!0),this.boxWriter.writeBox(this.mdat);for(const Ck of this.trackDatas){for(const kk of Ck.sampleQueue)await this.addSampleToTrack(Ck,kk);Ck.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){Dk("reserve"===this.fastStart);let kk=0;for(const ek of this.trackDatas){const Ck=ek.track.metadata.maximumPacketCount;Dk(void 0!==Ck),kk+=8*Math.ceil(2/3*Ck),kk+=4*Ck,kk+=8*Math.ceil(2/3*Ck),kk+=12*Math.ceil(2/3*Ck),kk+=4*Ck,kk+=8*Ck}return kk}async onTrackClose(kk){const ek=await this.mutex.acquire(),Ck=this.trackDatas.find((ek=>ek.track===kk));Ck&&(Ck.closed=!0,"subtitle"===Ck.type&&"webvtt"===kk.source._codec&&await this.processWebVTTCues(Ck,1/0),this.processTimestamps(Ck)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),ek()}ensureOneEnabledTrack(){for(const kk of["video","audio","subtitle"]){const ek=this.trackDatas.filter((ek=>ek.type===kk));if(0===ek.length)continue;if(!ek.some((kk=>!1!==kk.track.metadata.disposition?.default))){const kk=ek[0];kk.track.metadata.disposition={...kk.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){Dk(this.isFragmented);const kk=await this.mutex.acquire();try{for(const kk of this.trackDatas)"subtitle"===kk.type&&"webvtt"===kk.track.source._codec&&await this.processWebVTTCues(kk,1/0),this.processTimestamps(kk);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{kk()}}async finalize(){const kk=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const Ck of this.trackDatas)Ck.closed=!0,"subtitle"===Ck.type&&"webvtt"===Ck.track.source._codec&&await this.processWebVTTCues(Ck,1/0),this.processTimestamps(Ck);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const Ck of this.trackDatas){await this.finalizeCurrentChunk(Ck);const kk=gS(Ck);if(kk>0){let ek=0;for(const kk of Ck.samples)ek+=kk.size;Ck.avgBitrate=Math.round(8*ek/kk)}else Ck.avgBitrate=0;let ek=0,Xk=0,Sk=0;for(let Tk=0;Tk<Ck.samples.length;Tk++){const kk=Ck.samples[Tk];for(Xk+=kk.size;kk.decodeTimestamp-Ck.samples[ek].decodeTimestamp>=1;)Xk-=Ck.samples[ek].size,ek++;Sk=Math.max(Sk,Xk)}if(Ck.maxBitrate=8*Sk,null!==Ck.startTimestampOffset)for(let Tk=0;Tk<Ck.samples.length;Tk++){const kk=Ck.samples[Tk];kk.timestamp-=Ck.startTimestampOffset,kk.decodeTimestamp-=Ck.startTimestampOffset}}if(Dk(this.writer),Dk(this.boxWriter),"in-memory"===this.fastStart){let kk;this.mdat=PX(!1);for(let Ck=0;Ck<2;Ck++){const ek=xX(this),Ck=this.boxWriter.measureBox(ek);kk=this.boxWriter.measureBox(this.mdat);let Xk=this.writer.getPos()+Ck+kk;for(const Sk of this.finalizedChunks){Sk.offset=Xk;for(const{data:ek}of Sk.samples)Dk(ek),Xk+=ek.byteLength,kk+=ek.byteLength}if(Xk<2**32)break;kk>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const ek=xX(this);if(this.boxWriter.writeBox(ek),this.formatOptions.onMoov){const{data:kk,start:ek}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(kk,ek)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=kk,this.boxWriter.writeBox(this.mdat);for(const Ck of this.finalizedChunks)for(const kk of Ck.samples)Dk(kk.data),this.writer.write(kk.data),kk.data=null;if(this.formatOptions.onMdat){const{data:kk,start:ek}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(kk,ek)}}else if(this.isFragmented)if(this.isCmaf){const kk=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(QX()),this.boxWriter.writeBox(JX(this,kk))}else{const kk=this.writer.getPos(),Ck=(ek=this.trackDatas,uX("mfra",void 0,[...ek.map(JS),PS()]));this.boxWriter.writeBox(Ck);const Xk=this.writer.getPos()-kk;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(Xk)}else{Dk(this.mdat);const kk=this.boxWriter.offsets.get(this.mdat);Dk(void 0!==kk);const ek=this.writer.getPos()-kk;if(this.mdat.size=ek,this.mdat.largeSize=ek>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:kk,start:ek}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(kk,ek)}const Ck=xX(this);if("reserve"===this.fastStart){Dk(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Ck);const kk=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:kk})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Ck);if(this.formatOptions.onMoov){const{data:kk,start:ek}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(kk,ek)}}var ek;kk()}}var BS;!function(kk){kk[kk.EBML=440786851]="EBML",kk[kk.EBMLVersion=17030]="EBMLVersion",kk[kk.EBMLReadVersion=17143]="EBMLReadVersion",kk[kk.EBMLMaxIDLength=17138]="EBMLMaxIDLength",kk[kk.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",kk[kk.DocType=17026]="DocType",kk[kk.DocTypeVersion=17031]="DocTypeVersion",kk[kk.DocTypeReadVersion=17029]="DocTypeReadVersion",kk[kk.Void=236]="Void",kk[kk.Segment=408125543]="Segment",kk[kk.SeekHead=290298740]="SeekHead",kk[kk.Seek=19899]="Seek",kk[kk.SeekID=21419]="SeekID",kk[kk.SeekPosition=21420]="SeekPosition",kk[kk.Duration=17545]="Duration",kk[kk.Info=357149030]="Info",kk[kk.TimestampScale=2807729]="TimestampScale",kk[kk.MuxingApp=19840]="MuxingApp",kk[kk.WritingApp=22337]="WritingApp",kk[kk.Tracks=374648427]="Tracks",kk[kk.TrackEntry=174]="TrackEntry",kk[kk.TrackNumber=215]="TrackNumber",kk[kk.TrackUID=29637]="TrackUID",kk[kk.TrackType=131]="TrackType",kk[kk.FlagEnabled=185]="FlagEnabled",kk[kk.FlagDefault=136]="FlagDefault",kk[kk.FlagForced=21930]="FlagForced",kk[kk.FlagOriginal=21934]="FlagOriginal",kk[kk.FlagHearingImpaired=21931]="FlagHearingImpaired",kk[kk.FlagVisualImpaired=21932]="FlagVisualImpaired",kk[kk.FlagCommentary=21935]="FlagCommentary",kk[kk.FlagLacing=156]="FlagLacing",kk[kk.Name=21358]="Name",kk[kk.Language=2274716]="Language",kk[kk.LanguageBCP47=2274717]="LanguageBCP47",kk[kk.CodecID=134]="CodecID",kk[kk.CodecPrivate=25506]="CodecPrivate",kk[kk.CodecDelay=22186]="CodecDelay",kk[kk.SeekPreRoll=22203]="SeekPreRoll",kk[kk.DefaultDuration=2352003]="DefaultDuration",kk[kk.Video=224]="Video",kk[kk.PixelWidth=176]="PixelWidth",kk[kk.PixelHeight=186]="PixelHeight",kk[kk.DisplayWidth=21680]="DisplayWidth",kk[kk.DisplayHeight=21690]="DisplayHeight",kk[kk.DisplayUnit=21682]="DisplayUnit",kk[kk.AlphaMode=21440]="AlphaMode",kk[kk.Audio=225]="Audio",kk[kk.SamplingFrequency=181]="SamplingFrequency",kk[kk.Channels=159]="Channels",kk[kk.BitDepth=25188]="BitDepth",kk[kk.SimpleBlock=163]="SimpleBlock",kk[kk.BlockGroup=160]="BlockGroup",kk[kk.Block=161]="Block",kk[kk.BlockAdditions=30113]="BlockAdditions",kk[kk.BlockMore=166]="BlockMore",kk[kk.BlockAdditional=165]="BlockAdditional",kk[kk.BlockAddID=238]="BlockAddID",kk[kk.BlockDuration=155]="BlockDuration",kk[kk.ReferenceBlock=251]="ReferenceBlock",kk[kk.Cluster=524531317]="Cluster",kk[kk.Timestamp=231]="Timestamp",kk[kk.Cues=475249515]="Cues",kk[kk.CuePoint=187]="CuePoint",kk[kk.CueTime=179]="CueTime",kk[kk.CueTrackPositions=183]="CueTrackPositions",kk[kk.CueTrack=247]="CueTrack",kk[kk.CueClusterPosition=241]="CueClusterPosition",kk[kk.Colour=21936]="Colour",kk[kk.MatrixCoefficients=21937]="MatrixCoefficients",kk[kk.TransferCharacteristics=21946]="TransferCharacteristics",kk[kk.Primaries=21947]="Primaries",kk[kk.Range=21945]="Range",kk[kk.Projection=30320]="Projection",kk[kk.ProjectionType=30321]="ProjectionType",kk[kk.ProjectionPoseYaw=30323]="ProjectionPoseYaw",kk[kk.ProjectionPosePitch=30324]="ProjectionPosePitch",kk[kk.ProjectionPoseRoll=30325]="ProjectionPoseRoll",kk[kk.Attachments=423732329]="Attachments",kk[kk.AttachedFile=24999]="AttachedFile",kk[kk.FileDescription=18046]="FileDescription",kk[kk.FileName=18030]="FileName",kk[kk.FileMediaType=18016]="FileMediaType",kk[kk.FileData=18012]="FileData",kk[kk.FileUID=18094]="FileUID",kk[kk.Chapters=272869232]="Chapters",kk[kk.Tags=307544935]="Tags",kk[kk.Tag=29555]="Tag",kk[kk.Targets=25536]="Targets",kk[kk.TargetTypeValue=26826]="TargetTypeValue",kk[kk.TargetType=25546]="TargetType",kk[kk.TagTrackUID=25541]="TagTrackUID",kk[kk.TagEditionUID=25545]="TagEditionUID",kk[kk.TagChapterUID=25540]="TagChapterUID",kk[kk.TagAttachmentUID=25542]="TagAttachmentUID",kk[kk.SimpleTag=26568]="SimpleTag",kk[kk.TagName=17827]="TagName",kk[kk.TagLanguage=17530]="TagLanguage",kk[kk.TagString=17543]="TagString",kk[kk.TagBinary=17541]="TagBinary",kk[kk.ContentEncodings=28032]="ContentEncodings",kk[kk.ContentEncoding=25152]="ContentEncoding",kk[kk.ContentEncodingOrder=20529]="ContentEncodingOrder",kk[kk.ContentEncodingScope=20530]="ContentEncodingScope",kk[kk.ContentCompression=20532]="ContentCompression",kk[kk.ContentCompAlgo=16980]="ContentCompAlgo",kk[kk.ContentCompSettings=16981]="ContentCompSettings",kk[kk.ContentEncryption=20533]="ContentEncryption"}(BS||(BS={}));BS.EBML,BS.Segment,BS.SeekHead,BS.Info,BS.Cluster,BS.Tracks,BS.Cues,BS.Attachments,BS.Chapters,BS.Tags;const FS=new Uint32Array(256);for(let Io=0;Io<256;Io++){let kk=Io<<24;for(let ek=0;ek<8;ek++)kk=2147483648&kk?kk<<1^79764919:kk<<1;FS[Io]=kk>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const ko=new Uint32Array(256);for(let Io=0;Io<256;Io++){let kk=Io<<24;for(let ek=0;ek<8;ek++)kk=2147483648&kk?kk<<1^79764919:kk<<1;ko[Io]=kk>>>0&4294967295}const eo=kk=>{let ek=4294967295;for(let Ck=0;Ck<kk.length;Ck++){const Xk=kk[Ck];ek=(ek<<8^ko[ek>>>24^Xk])>>>0}return ek},Co=new Uint8Array(16);{const kk=Nk(Co);Co[0]=0,kk.setUint16(1,45069,!1),kk.setUint16(3,1,!1),Co[5]=193,Co[6]=0,Co[7]=0,kk.setUint16(8,1,!1),kk.setUint16(10,61440,!1),kk.setUint32(12,eo(Co.subarray(0,12)),!1)}const Xo=new Uint8Array(0);class So{constructor(kk,ek,Ck,Xk){let Sk=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,Tk=arguments.length>5?arguments[5]:void 0,wk=arguments.length>6?arguments[6]:void 0;if(this.data=kk,this.type=ek,this.timestamp=Ck,this.duration=Xk,this.sequenceNumber=Sk,kk===Xo&&void 0===Tk)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===Tk&&(Tk=kk.byteLength),!(kk instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==ek&&"delta"!==ek)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(Ck))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(Xk)||Xk<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(Sk))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(Tk)||Tk<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==wk&&("object"!==typeof wk||!wk))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==wk?.alpha&&!(wk.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==wk?.alphaByteLength&&(!Number.isInteger(wk.alphaByteLength)||wk.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=Tk,this.sideData=wk??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===Xo}get microsecondTimestamp(){return Math.trunc(de*this.timestamp)}get microsecondDuration(){return Math.trunc(de*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:kk,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(kk,ek){if(!(kk instanceof EncodedVideoChunk||kk instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const Ck=new Uint8Array(kk.byteLength);return kk.copyTo(Ck),new So(Ck,kk.type,kk.timestamp/1e6,(kk.duration??0)/1e6,void 0,void 0,ek)}clone(kk){if(void 0!==kk&&("object"!==typeof kk||null===kk))throw new TypeError("options, when provided, must be an object.");if(void 0!==kk?.data&&!(kk.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==kk?.type&&"key"!==kk.type&&"delta"!==kk.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==kk?.timestamp&&!Number.isFinite(kk.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==kk?.duration&&!Number.isFinite(kk.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==kk?.sequenceNumber&&!Number.isFinite(kk.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==kk?.sideData&&("object"!==typeof kk.sideData||null===kk.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new So(kk?.data??this.data,kk?.type??this.type,kk?.timestamp??this.timestamp,kk?.duration??this.duration,kk?.sequenceNumber??this.sequenceNumber,this.byteLength,kk?.sideData??this.sideData)}}var oo;!function(kk){kk[kk.PCM=1]="PCM",kk[kk.IEEE_FLOAT=3]="IEEE_FLOAT",kk[kk.ALAW=6]="ALAW",kk[kk.MULAW=7]="MULAW",kk[kk.EXTENSIBLE=65534]="EXTENSIBLE"}(oo||(oo={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let To=-1/0,wo=-1/0,io=null;"undefined"!==typeof FinalizationRegistry&&(io=new FinalizationRegistry((kk=>{const ek=performance.now();"video"===kk.type?(ek-To>=1e3&&(be._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),To=ek),"undefined"!==typeof VideoFrame&&kk.data instanceof VideoFrame&&kk.data.close()):(ek-wo>=1e3&&(be._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),wo=ek),"undefined"!==typeof AudioData&&kk.data instanceof AudioData&&kk.data.close())})));const Go=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(Go);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class Vo{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(kk){}close(){if(this._closingPromise)return;const kk=this._connectedTrack;if(!kk)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===kk.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==kk.output.state&&"finalized"!==kk.output.state&&kk.output._muxer.onTrackClose(kk)})()}async _flushOrWaitForOngoingClose(kk){return this._closingPromise??=(async()=>{await this._flushAndClose(kk),this._closed=!0})()}}class Yo extends Vo{constructor(kk){if(super(),!xC.includes(kk))throw new TypeError(`Invalid video codec \'${kk}\'. Must be one of: ${xC.join(", ")}.`);this._codec=kk}}const uo=(kk,ek)=>{if(kk.metadata.hasOnlyKeyPackets&&"key"!==ek.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class Ko extends Yo{constructor(kk){super(kk)}add(kk,ek){if(!(kk instanceof So))throw new TypeError("packet must be an EncodedPacket.");if(kk.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==ek&&(!ek||"object"!==typeof ek))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),uo(this._connectedTrack,kk),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,kk,ek)}}class Qo extends Vo{constructor(kk){if(super(),!yC.includes(kk))throw new TypeError(`Invalid audio codec \'${kk}\'. Must be one of: ${yC.join(", ")}.`);this._codec=kk}}class Jo extends Vo{constructor(kk){if(super(),!UC.includes(kk))throw new TypeError(`Invalid subtitle codec \'${kk}\'. Must be one of: ${UC.join(", ")}.`);this._codec=kk}}class Po{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((kk=>xC.includes(kk)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((kk=>yC.includes(kk)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((kk=>UC.includes(kk)))}_codecUnsupportedHint(kk){return""}_isFragmentedIsobmff(){return!1}}class xo extends Po{constructor(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!kk||"object"!==typeof kk)throw new TypeError("options must be an object.");if(void 0!==kk.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(kk.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==kk.minimumFragmentDuration&&(!Je(kk.minimumFragmentDuration)||kk.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==kk.onFtyp&&"function"!==typeof kk.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==kk.onMoov&&"function"!==typeof kk.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==kk.onMdat&&"function"!==typeof kk.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==kk.onMoof&&"function"!==typeof kk.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==kk.metadataFormat&&!["mdir","mdta","udta","auto"].includes(kk.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=kk}getSupportedTrackCounts(){const kk=2**32-1;return{video:{min:0,max:kk},audio:{min:0,max:kk},subtitle:{min:0,max:kk},total:{min:0,max:kk}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(kk){return new NS(kk,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class co extends xo{constructor(kk){super(kk)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...xC,...AC,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...UC]}_codecUnsupportedHint(kk){return(new yo).getSupportedCodecs().includes(kk)?" Switching to MOV will grant support for this codec.":""}}class Ao extends xo{constructor(kk){super(kk)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...xC,...AC,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...UC]}}class yo extends xo{constructor(kk){super(kk)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...xC,...yC]}_codecUnsupportedHint(kk){return(new co).getSupportedCodecs().includes(kk)?" Switching to MP4 will grant support for this codec.":""}}const Uo=["video","audio","subtitle"];class Ro{constructor(kk,ek,Ck,Xk,Sk){this.id=kk,this.output=ek,this.type=Ck,this.source=Xk,this.metadata=Sk}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(kk){if(!(kk instanceof Ro))throw new TypeError("other must be an OutputTrack.");if(this===kk)return!1;const ek=xe(this.metadata.group),Ck=xe(kk.metadata.group);for(const Xk of ek){if(this.type!==kk.type&&Ck.some((kk=>Xk===kk)))return!0;if(Ck.some((kk=>Xk._pairedGroups.has(kk))))return!0}return!1}}class po extends Ro{constructor(kk,ek,Ck,Xk){super(kk,ek,"video",Ck,Xk)}}class no extends Ro{constructor(kk,ek,Ck,Xk){super(kk,ek,"audio",Ck,Xk)}}class fo extends Ro{constructor(kk,ek,Ck,Xk){super(kk,ek,"subtitle",Ck,Xk)}}class Zo{constructor(){this._pairedGroups=new Set}pairWith(kk){if(!(kk instanceof Zo))throw new TypeError("other must be an OutputTrackGroup.");if(this===kk)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(kk),kk._pairedGroups.add(this)}}const ao=kk=>{if(!kk||"object"!==typeof kk)throw new TypeError("metadata must be an object.");if(void 0!==kk.languageCode&&(ek=kk.languageCode,!Ye.test(ek)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var ek;if(void 0!==kk.name&&"string"!==typeof kk.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==kk.disposition&&(kk=>{if(!kk||"object"!==typeof kk)throw new TypeError("disposition must be an object.");if(void 0!==kk.default&&"boolean"!==typeof kk.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==kk.primary&&"boolean"!==typeof kk.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==kk.forced&&"boolean"!==typeof kk.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==kk.original&&"boolean"!==typeof kk.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==kk.commentary&&"boolean"!==typeof kk.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==kk.hearingImpaired&&"boolean"!==typeof kk.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==kk.visuallyImpaired&&"boolean"!==typeof kk.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(kk.disposition),void 0!==kk.maximumPacketCount&&(!Number.isInteger(kk.maximumPacketCount)||kk.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==kk.bitrate&&(!Number.isFinite(kk.bitrate)||kk.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==kk.averageBitrate&&(!Number.isFinite(kk.averageBitrate)||kk.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==kk.group&&!(kk.group instanceof Zo)&&(!Array.isArray(kk.group)||kk.group.some((kk=>!(kk instanceof Zo)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class qo extends ce{get target(){const kk="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(kk);const ek=this._getRootTarget();if(Ke(ek))throw new TypeError(kk);return ek}constructor(kk){if(super(),this.state="pending",this.defaultTrackGroup=new Zo,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new oe,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!kk||"object"!==typeof kk)throw new TypeError("options must be an object.");if(!(kk.format instanceof Po))throw new TypeError("options.format must be an OutputFormat.");if(!(kk.target instanceof hS||kk.target instanceof WS))throw new TypeError("options.target must be a Target or a PathedTarget.");if(kk.target instanceof hS&&this._rememberTarget(kk.target),void 0!==kk.initTarget&&!(kk.initTarget instanceof hS)&&"function"!==typeof kk.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==kk.onFinalize&&"function"!==typeof kk.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=kk.format,this._target=kk.target,this._onFinalize=kk.onFinalize??null,this._initTarget=kk.initTarget??null,this._initTarget instanceof hS&&this._rememberTarget(this._initTarget),this._muxer=kk.format._createMuxer(this)}_getTargetValidated(kk){Dk(this._target instanceof WS);const ek=this._target.getTarget(kk),Ck=kk=>{if(!(kk instanceof hS))throw new TypeError("getTarget must return a Target.");return kk};return Ke(ek)?ek.then(Ck):Ck(ek)}async _getTarget(kk){Dk(this._target instanceof WS);const ek=await this._getTargetValidated(kk);return this._emit("target",{target:ek,request:kk,isRoot:kk.isRoot}),"canceled"===this.state?await ek._close():this._rememberTarget(ek),ek}_rememberTarget(kk){this._unfinalizedTargets.add(kk),kk.on("finalized",(()=>this._unfinalizedTargets.delete(kk)),{once:!0})}async _getInitTarget(){if(Dk(null!==this._initTarget),this._initTarget instanceof hS)return this._initTarget;const kk=await this._initTarget();return"canceled"===this.state?await kk._close():this._rememberTarget(kk),kk}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this._target instanceof hS)return this._emit("target",{target:this._target,request:null,isRoot:!0}),this._rootTarget=this._target,this._target;const kk={path:this._target.rootPath,isRoot:!0,mimeType:this.format.mimeType},ek=this._getTargetValidated(kk),Ck=ek=>("canceled"===this.state?ek._close():this._rememberTarget(ek),this._emit("target",{target:ek,request:kk,isRoot:!0}),this._rootTarget=ek,ek);return Ke(ek)?this._rootTargetPromise=ek.then(Ck):Ck(ek)}_getRootWriter(kk){return this._rootWriterPromise??=(async()=>{const ek=await this._getRootTarget(),Ck=new zS(ek,"boolean"===typeof kk?kk:kk(ek));return Ck.start(),Ck})()}addVideoTrack(kk){let ek=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(kk instanceof Yo))throw new TypeError("source must be a VideoSource.");if(ao(ek),void 0!==ek.rotation&&![0,90,180,270].includes(ek.rotation))throw new TypeError(`Invalid video rotation: ${ek.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==ek.flip&&"boolean"!==typeof ek.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==ek.transformationMatrix&&(!Array.isArray(ek.transformationMatrix)||9!==ek.transformationMatrix.length||!ek.transformationMatrix.every((kk=>Number.isFinite(kk)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==ek.frameRate&&(!Number.isFinite(ek.frameRate)||ek.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${ek.frameRate}. Must be a positive number.`);if(void 0!==ek.hasOnlyKeyPackets&&"boolean"!==typeof ek.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==ek.canBeTransparent&&"boolean"!==typeof ek.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==ek.decoderConfig&&LC({decoderConfig:ek.decoderConfig},kk._codec),void 0!==ek.primingPacket){if(!(ek.primingPacket instanceof So))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===ek.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Ck={...ek};return Ck.group??=this.defaultTrackGroup,this._addTrack(new po(this.tracks.length+1,this,kk,Ck))}addAudioTrack(kk){let ek=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(kk instanceof Qo))throw new TypeError("source must be an AudioSource.");if(ao(ek),void 0!==ek.decoderConfig&&hC({decoderConfig:ek.decoderConfig},kk._codec),void 0!==ek.primingPacket){if(!(ek.primingPacket instanceof So))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===ek.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Ck={...ek};return Ck.group??=this.defaultTrackGroup,this._addTrack(new no(this.tracks.length+1,this,kk,Ck))}addSubtitleTrack(kk){let ek=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(kk instanceof Jo))throw new TypeError("source must be a SubtitleSource.");ao(ek);const Ck={...ek};return Ck.group??=this.defaultTrackGroup,this._addTrack(new fo(this.tracks.length+1,this,kk,Ck))}setMetadataTags(kk){if((kk=>{if(!kk||"object"!==typeof kk)throw new TypeError("tags must be an object.");if(void 0!==kk.title&&"string"!==typeof kk.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==kk.description&&"string"!==typeof kk.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==kk.artist&&"string"!==typeof kk.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==kk.album&&"string"!==typeof kk.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==kk.albumArtist&&"string"!==typeof kk.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==kk.trackNumber&&(!Number.isInteger(kk.trackNumber)||kk.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==kk.tracksTotal&&(!Number.isInteger(kk.tracksTotal)||kk.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==kk.discNumber&&(!Number.isInteger(kk.discNumber)||kk.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==kk.discsTotal&&(!Number.isInteger(kk.discsTotal)||kk.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==kk.genre&&"string"!==typeof kk.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==kk.date&&(!(kk.date instanceof Date)||Number.isNaN(kk.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==kk.beatsPerMinute&&(!Number.isInteger(kk.beatsPerMinute)||kk.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==kk.lyrics&&"string"!==typeof kk.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==kk.images){if(!Array.isArray(kk.images))throw new TypeError("tags.images, when provided, must be an array.");for(const ek of kk.images){if(!ek||"object"!==typeof ek)throw new TypeError("Each image in tags.images must be an object.");if(!(ek.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof ek.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(ek.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==kk.comment&&"string"!==typeof kk.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==kk.raw){if(!kk.raw||"object"!==typeof kk.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const ek of Object.values(kk.raw))if(null!==ek&&"string"!==typeof ek&&(!Array.isArray(ek)||!ek.every((kk=>"string"===typeof kk)))&&!(ek instanceof Uint8Array)&&!(ek instanceof ye)&&!(ek instanceof Ue)&&!Ae(ek))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(kk),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=kk}_addTrack(kk){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(kk.source._connectedTrack)throw new Error("Source is already used for a track.");const ek=this.format.getSupportedTrackCounts(),Ck=this.tracks.reduce(((ek,Ck)=>ek+(Ck.type===kk.type?1:0)),0),Xk=ek[kk.type].max;if(Ck===Xk)throw new Error(0===Xk?`${this.format._name} does not support ${kk.type} tracks.`:`${this.format._name} does not support more than ${Xk} ${kk.type} track`+(1===Xk?"":"s")+".");const Sk=ek.total.max;if(this.tracks.length===Sk)throw new Error(`${this.format._name} does not support more than ${Sk} tracks`+(1===Sk?"":"s")+" in total.");if(kk.isVideoTrack()){const ek=this.format.getSupportedVideoCodecs();if(0===ek.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(kk.source._codec));if(!ek.includes(kk.source._codec))throw new Error(`Codec \'${kk.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${ek.map((kk=>`\'${kk}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(kk.source._codec))}else if(kk.isAudioTrack()){const ek=this.format.getSupportedAudioCodecs();if(0===ek.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(kk.source._codec));if(!ek.includes(kk.source._codec))throw new Error(`Codec \'${kk.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${ek.map((kk=>`\'${kk}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(kk.source._codec))}else if(kk.isSubtitleTrack()){const ek=this.format.getSupportedSubtitleCodecs();if(0===ek.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(kk.source._codec));if(!ek.includes(kk.source._codec))throw new Error(`Codec \'${kk.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${ek.map((kk=>`\'${kk}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(kk.source._codec))}return this.tracks.push(kk),kk.source._connectedTrack=kk,kk}hasEnoughTracks(){const kk=this.format.getSupportedTrackCounts();for(const Ck of Uo){if(this.tracks.reduce(((kk,ek)=>kk+(ek.type===Ck?1:0)),0)<kk[Ck].min)return!1}const ek=kk.total.min;return!(this.tracks.length<ek)}async start(){const kk=this.format.getSupportedTrackCounts();for(const Ck of Uo){const ek=this.tracks.reduce(((kk,ek)=>kk+(ek.type===Ck?1:0)),0),Xk=kk[Ck].min;if(ek<Xk)throw new Error(Xk===kk[Ck].max?`${this.format._name} requires exactly ${Xk} ${Ck} track${1===Xk?"":"s"}.`:`${this.format._name} requires at least ${Xk} ${Ck} track${1===Xk?"":"s"}.`)}const ek=kk.total.min;if(this.tracks.length<ek)throw new Error(ek===kk.total.max?`${this.format._name} requires exactly ${ek} track`+(1===ek?"":"s")+".":`${this.format._name} requires at least ${ek} track`+(1===ek?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(be._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const kk=this._mutex.acquire();try{await this._muxer.start();const kk=this.tracks.map((kk=>kk.source._start()));await Promise.all(kk)}finally{(await kk)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const kk=await this._mutex.acquire();try{const kk=this.tracks.map((kk=>kk.source._flushOrWaitForOngoingClose(!0)));await Promise.all(kk),await Promise.all([...this._unfinalizedTargets].map((kk=>kk._close()))),this._unfinalizedTargets.clear()}finally{kk()}})():void("finalized"===this.state&&be._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(be._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const kk=await this._mutex.acquire();try{const kk=this.tracks.map((kk=>kk.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(kk),await this._muxer.finalize(),this._rootWriterPromise){const kk=await this._rootWriterPromise;kk.finalized||(await kk.flush(),await kk.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(ek){throw this.state="canceled",ek}finally{await Promise.all([...this._unfinalizedTargets].map((kk=>kk._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),kk()}})()}}class bo{constructor(kk,ek,Ck,Xk,Sk){this.frameDurationS=Ck,this.onFragment=Sk,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=ek,this.lastTimestampUs=ek;const Tk=kk=>{this.boxes.push(kk)};this.output=new qo({format:new co({fastStart:"fragmented",minimumFragmentDuration:Xk,onFtyp:Tk,onMoov:Tk,onMoof:Tk,onMdat:kk=>{Tk(kk),this.fragmentDone()}}),target:new IS}),this.source=new Ko(kk),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(kk,ek){const Ck=new Uint8Array(kk.byteLength);kk.copyTo(Ck),this.addData(Ck,kk.type,kk.timestamp,ek)}addData(kk,ek,Ck,Xk){const Sk=new So(kk,ek,(Ck-this.firstTimestampUs)/1e6,this.frameDurationS),Tk=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,Ck),this.pending=this.pending.then((()=>(this.addingTimestampUs=Ck,this.source.add(Sk,Tk?{decoderConfig:Xk}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var kk;const ek=ro(this.boxes);this.boxes=[],this.onFragment({bytes:ek,endUs:null!==(kk=this.addingTimestampUs)&&void 0!==kk?kk:this.lastTimestampUs+1e6*this.frameDurationS})}}function ro(kk){const ek=new Uint8Array(kk.reduce(((kk,ek)=>kk+ek.byteLength),0));let Ck=0;for(const Xk of kk)ek.set(Xk,Ck),Ck+=Xk.byteLength;return ek}class Mo{constructor(kk,ek,Ck,Xk){this.plan=kk,this.emit=Ck,this.onSlotsLow=Xk,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=ek}get partCount(){return this.nextIndex}addFragment(kk){let{bytes:ek,endUs:Ck}=kk;this.pendingBytes>0&&this.pendingBytes+ek.byteLength>this.plan.maxBytes&&this.emitPending();let Xk=0;for(;ek.byteLength-Xk>this.plan.maxBytes-this.pendingBytes;){const kk=this.plan.maxBytes-this.pendingBytes;this.hold(ek.subarray(Xk,Xk+kk)),Xk+=kk,this.emitPending()}this.hold(ek.subarray(Xk)),this.completeUntilUs=Ck,Ck-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(kk){this.pending.push(kk),this.pendingBytes+=kk.byteLength}emitPending(){var kk;const ek=ro(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(kk=this.completeUntilUs)&&void 0!==kk?kk:this.partStartUs,this.emit({index:this.nextIndex++,bytes:ek,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class jo{constructor(kk,ek,Ck,Xk){let Sk=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,wk=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=kk,this.partPlan=ek,this.post=Ck,this.onSegmentEncoded=Xk,this.journal=Sk,this.onMuxFailed=wk,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new Tk,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(kk){this.clock.noteArrival(kk)}recordingMs(kk){return this.clock.recordingMs(kk)}requestCut(){this.cutRequested=!0}needsKeyFrame(kk){const ek=null===this.segment?0:(kk-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||ek>=this.segmentDurationMs))&&(this.pendingCutUs=kk);const Ck=this.keyFrameMissed||this.pendingCutUs===kk;return this.cutRequested=!1,this.keyFrameMissed=!1,Ck}onChunk(kk,ek,Ck){if(null!==ek&&void 0!==ek&&ek.decoderConfig&&(this.decoderConfig=ek.decoderConfig),null!==this.pendingCutUs&&kk.timestamp>=this.pendingCutUs){if("key"!==kk.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(kk.timestamp,Ck),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const Xk=this.segment;if(null===Xk.journalHeader)return Xk.mp4.add(kk,this.decoderConfig),kk.byteLength;const Sk=new Uint8Array(kk.byteLength);return kk.copyTo(Sk),Xk.mp4.addData(Sk,kk.type,kk.timestamp,this.decoderConfig),Xk.chunkTimestampsUs.push(kk.timestamp),Xk.unjournaled.push({recordingId:Xk.journalHeader.recordingId,segmentId:Xk.journalId,index:Xk.chunkCount++,timestampUs:kk.timestamp,key:"key"===kk.type,data:Sk}),performance.now()-Xk.lastJournalMs>=250&&this.journalChunks(Xk),kk.byteLength}openSegment(kk,ek){const Ck=this.nextJournalId++,Xk=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:Ck,containerCodec:ek.containerCodec,codec:ek.codec,width:ek.width,height:ek.height,fps:ek.fps,decoderConfig:this.decoderConfig,firstTimestampUs:kk,epochOffsetMs:this.clock.epochOffsetMs}:null,Sk=[],Tk=new Mo(this.partPlan,kk,(Tk=>{this.postPart(Ck,ek,kk,Tk,null===Xk?null:Sk)}),(()=>{var kk;(null===(kk=this.segment)||void 0===kk?void 0:kk.journalId)===Ck&&this.requestCut()})),wk=this.partPlan.keyframeIntervalMs/1e3*.9,ik=new bo(ek.containerCodec,kk,1/ek.fps,wk,(kk=>{Tk.addFragment(kk)}));return this.post({type:"videoSegmentOpened",journalId:Ck}),{mp4:ik,parts:Tk,format:ek,journalId:Ck,journalHeader:Xk,unjournaled:[],chunkTimestampsUs:Sk,chunkCount:0,lastJournalMs:performance.now()}}postPart(kk,ek,Ck,Xk,Sk){const{width:Tk,height:wk,codec:ik,fps:Gk}=ek,{startMs:Vk}=function(kk,ek,Ck,Xk){const Sk=kk/1e3+Ck;return{startMs:Sk,endMs:Sk+ek/1e3+1e3/Xk}}(Ck,0,this.clock.epochOffsetMs,Gk),{completeUntilUs:Yk}=Xk,dk=null===Yk?Vk:this.recordingMs(Yk),uk=Xk.bytes.buffer,Kk=null===Sk||null===Yk?null:function(kk,ek){let Ck=0,Xk=kk.length;for(;Ck<Xk;){const Sk=Ck+Xk>>1;kk[Sk]<ek?Ck=Sk+1:Xk=Sk}return Ck}(Sk,Yk);this.post({type:"videoPart",journalId:kk,index:Xk.index,bytes:uk,meta:{startMs:Vk,endMs:dk,width:Tk,height:wk,codec:ik},completeUntilUs:Yk,completeUntilIndex:Kk},[uk])}journalChunks(kk){const ek=kk.journalHeader;null!==this.journal&&null!==ek&&0!==kk.unjournaled.length&&(ek.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...ek},kk.unjournaled),kk.unjournaled=[],kk.lastJournalMs=performance.now())}closeSegment(kk){const ek=this.segment;this.segment=null,this.pendingCutUs=null,null!==ek&&(kk&&this.onSegmentEncoded(),this.journalChunks(ek),this.finishing=this.finishing.then((async()=>{let kk=null;try{await ek.mp4.finish()}catch(Ck){kk=Ck}ek.parts.finish(),this.post({type:"videoSegmentClosed",journalId:ek.journalId,parts:ek.parts.partCount}),null!==kk&&(console.error("Failed to finish a session replay video segment.",kk),this.onMuxFailed(kk instanceof Error?kk.message:String(kk)))})).catch((kk=>{console.error("Failed to close a session replay video segment.",kk)})))}whenFinished(){return this.finishing}}function Lo(kk,ek){return null!==kk&&ek>=kk}class zo{constructor(kk,ek,Ck,Xk,Sk){let Tk=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=kk,this.cssSize=Ck,this.post=Xk,this.encoderPreference=Sk,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new hk,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new fk(function(kk){const ek=pk.map((ek=>nk(kk,ek)));let Ck=ek.length-1;for(;Ck>0&&ek[Ck].maxFps===ek[Ck-1].maxFps&&ek[Ck].maxMacroblocks===ek[Ck-1].maxMacroblocks;)Ck--;return Ck}(kk)),this.limiter=new rk(kk.maxFps),this.captureFps=kk.maxFps,this.segmenter=new jo(kk.segmentDurationMs,ek,Xk,(()=>{this.encoderFailures=0}),Tk,(kk=>{this.stopVideo(`Muxer failed: ${kk}`)})),this.still=new Kk(Xk),this.stats=this.emptyStats()}handleFrame(kk,ek,Ck){const Xk=performance.now();try{this.stats.deliveredFrames++;const Sk=kk.timestamp/1e3;if(this.segmenter.noteFrameArrival(Sk),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(Sk))return void this.stats.droppedForFpsCap++;if(this.still.offer(kk,this.segmenter.recordingMs(kk.timestamp)),null===Ck)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(ek),this.noteCaptureFps(Ck,Xk),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(Lo(this.rebuildDueMs,Xk)||Lo(this.fpsRebuildDueMs,Xk)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=Lo(this.rebuildDueMs,Xk)?null:this.rebuildDueMs,this.fpsRebuildDueMs=Lo(this.fpsRebuildDueMs,Xk)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,kk)}finally{kk.close();const ek=performance.now()-Xk;this.stats.workerBusyMs+=ek,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,ek),this.maybePostStats(Xk)}}resize(kk){0!==kk.width&&0!==kk.height&&(this.cssSize=kk,this.scheduleRebuildIfSizeChanged())}updateHealth(kk,ek){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const Ck=this.quality.getLevelIndex(),Xk=this.levelLimits().maxMacroblocks,Sk=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:kk,pingMs:ek});if(this.backpressureDropsSinceHealth=0,Sk){const{maxFps:kk,maxMacroblocks:ek}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:kk,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(kk),this.quality.getLevelIndex()<Ck?this.rebuildDueMs=performance.now()+2e3:(null===this.active||ek!==Xk||kk<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(kk){return this.hidden=kk,kk?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(kk){this.suspended=!0;const ek=this.operations.then(kk).catch((kk=>{console.error("Session replay encoder operation failed.",kk)})).finally((()=>{this.operations===ek&&(this.suspended=!1)}));return this.operations=ek,ek}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var kk;null===(kk=this.active)||void 0===kk||kk.encoder.close(),this.active=null}async drainAndCloseSegment(){const kk=this.active;null===kk||await async function(kk,ek){let Ck;const Xk=new Promise((kk=>{Ck=setTimeout((()=>{kk(!1)}),ek)}));try{return await Promise.race([kk.then((()=>!0)),Xk])}finally{clearTimeout(Ck)}}(kk.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(kk,"flush timed out")}encode(kk,ek){const Ck=this.segmenter.needsKeyFrame(ek.timestamp)||ek.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;Ck&&(this.lastKeyframeUs=ek.timestamp);const Xk=this.scaleToEncoder(kk,ek);try{kk.encoder.encode(Xk,{keyFrame:Ck})}catch(Sk){return void(Sk instanceof DOMException&&("InvalidStateError"===Sk.name||"EncodingError"===Sk.name)?this.failEncoder(kk,Sk.message):++this.refusedFrames>=30?this.failEncoder(kk,`refused 30 frames in a row: ${String(Sk)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",Sk))}finally{Xk!==ek&&Xk.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(kk,ek){let Ck=ek;if(!this.scalerFailed)try{Ck=this.scaler.scale(ek,kk.size)}catch(Xk){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",Xk)}return Ck.displayWidth===kk.size.width&&Ck.displayHeight===kk.size.height||(kk.sentMismatchedFrame=!0),Ck}onEncoderOutput(kk,ek,Ck){const Xk=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(kk,ek,{containerCodec:Ck.candidate.containerCodec,codec:Ck.candidate.config.codec,width:Ck.size.width,height:Ck.size.height,fps:Ck.fps}),this.stats.workerBusyMs+=performance.now()-Xk}noteBackingSize(kk){null!==this.backingSize&&Zk(this.backingSize,kk)||(this.backingSize=kk,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(kk,ek){this.captureFps=kk,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=ek+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(kk){return!Zk(kk.size,this.targetSize())||kk.maxMacroblocks!==this.levelLimits().maxMacroblocks||kk.fps!==this.encodeFps()}targetSize(){var kk;return function(kk,ek,Ck){const Xk=ek.width*ek.height<kk.width*kk.height?ek:kk;let Sk=ak(Math.max(Xk.width,64)),Tk=ak(Math.max(Xk.height,64));if(qk({width:Sk,height:Tk})>Ck){const kk=Sk,ek=Tk;for(Sk=ak(Sk*Math.sqrt(16*Ck*16/(Sk*Tk))),Tk=ak(Sk*ek/kk);qk({width:Sk,height:Tk})>Ck;)Sk-=2,Tk=ak(Sk*ek/kk)}return{width:Sk,height:Tk}}(this.cssSize,null!==(kk=this.backingSize)&&void 0!==kk?kk:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||Zk(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const kk=performance.now(),ek=this.encodeFps(),Ck=this.targetSize(),{maxMacroblocks:Xk}=this.levelLimits(),Sk=Xk/this.config.maxMacroblocks,Tk=function(kk){const ek={width:kk.width,height:kk.height,bitrate:kk.bitrate,framerate:kk.maxFps},Ck=[],Xk=[kk.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],Sk=kk.preferQualityLatency?zk:Lk;for(const Tk of Xk)for(const kk of Mk)for(const Xk of jk)for(const wk of Sk)Ck.push({config:{...ek,codec:kk,hardwareAcceleration:Tk,bitrateMode:Xk,latencyMode:wk,avc:{format:"avc"}},containerCodec:"avc"});return Ck.push({config:{...ek,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),Ck}({...Ck,bitrate:Math.round(bk(this.config,Ck,Sk)*ek/this.config.maxFps),maxFps:ek,...this.encoderPreference});let wk=null,ik=0;for(let dk=this.firstViableCandidate;dk<Tk.length&&null===wk;dk++){const kk=await VideoEncoder.isConfigSupported(Tk[dk].config).catch((kk=>(console.warn("VideoEncoder.isConfigSupported threw.",Tk[dk].config,kk),null)));null!==kk&&void 0!==kk&&kk.supported&&(wk=Tk[dk],ik=dk,this.firstViableCandidate=dk)}if(null===wk)return void this.markUnavailable(`No supported encoder config at ${Ck.width}x${Ck.height}`);const Gk=new VideoEncoder({output:(kk,ek)=>{this.onEncoderOutput(kk,ek,Vk)},error:kk=>{this.failEncoder(Vk,kk.message)}}),Vk={encoder:Gk,candidates:Tk,candidateIndex:ik,candidate:wk,size:Ck,fps:ek,maxMacroblocks:Xk,sentMismatchedFrame:!1};this.active=Vk,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=Lo(this.rebuildDueMs,kk)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{Gk.configure(wk.config)}catch(Yk){return void this.failEncoder(Vk,Yk instanceof Error?Yk.message:String(Yk))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return nk(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(kk,ek){console.error("Session replay encoder failed.",kk.candidate.config,ek),this.active===kk&&(this.active=null,"closed"!==kk.encoder.state&&kk.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(kk,ek,Ck){var Xk;let Sk=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const Tk=null===(Xk=kk[ek])||void 0===Xk?void 0:Xk.config.hardwareAcceleration;if(!("prefer-hardware"===Tk&&Ck||"no-preference"!==Tk&&Sk))return ek+1;for(let wk=ek+1;wk<kk.length;wk++)if(kk[wk].config.hardwareAcceleration!==Tk)return wk;return kk.length}(kk.candidates,kk.candidateIndex,kk.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${ek}`))}stopVideo(kk){if(this.unavailable)return;const ek=this.active;this.active=null,null!==ek&&"closed"!==ek.encoder.state&&ek.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(kk)}markUnavailable(kk){console.warn(`Session replay video stopped: ${kk}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:kk})}))}maybePostStats(kk){var ek,Ck,Xk,Sk;const Tk=kk-this.statsWindowStartMs;if(Tk<5e3)return;const wk=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:Tk,qualityLevel:this.quality.getLevelIndex(),codec:null!==(ek=null===wk||void 0===wk?void 0:wk.candidate.config.codec)&&void 0!==ek?ek:null,hardwareAcceleration:null!==(Ck=null===wk||void 0===wk?void 0:wk.candidate.config.hardwareAcceleration)&&void 0!==Ck?Ck:null,encodeWidth:null!==(Xk=null===wk||void 0===wk?void 0:wk.size.width)&&void 0!==Xk?Xk:0,encodeHeight:null!==(Sk=null===wk||void 0===wk?void 0:wk.size.height)&&void 0!==Sk?Sk:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=kk}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let ho=null,Do=null,Eo=0;function so(kk){let ek=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(kk,{transfer:ek})}self.onmessage=kk=>{const ek=kk.data;if("stillsInit"!==ek.type)if(null===Do)switch(ek.type){case"init":ho=new zo(ek.videoConfig,ek.partPlan,ek.cssSize,so,ek.encoderPreference,ek.journalRecordingId&&Rk.supported?{recordingId:ek.journalRecordingId,journal:new Rk}:null);break;case"frame":if(null===ho){console.warn("Session replay video worker got a frame before its pipeline started"),ek.image.close();break}!function(kk,ek,Ck,Xk,Sk){if(ek instanceof VideoFrame)return void kk.handleFrame(ek,Xk,Sk);let Tk;try{Tk=new VideoFrame(ek,{timestamp:Ck})}catch(wk){return 0===Eo++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",wk),void(30===Eo&&kk.stopVideo(`Bitmap frames keep failing: ${wk instanceof Error?wk.message:String(wk)}`))}finally{ek.close()}Eo=0,kk.handleFrame(Tk,Xk,Sk)}(ho,ek.image,ek.timestampUs,ek.Zd,ek.captureFps);break;case"resize":ho.resize(ek.cssSize);break;case"health":ho.updateHealth(ek.gameFps,ek.pingMs);break;case"hidden":ho.setHidden(ek.hidden);break;case"flush":ho.flushSegment();break;case"cut":ho.cutAtNextFrame();break;case"gameJoined":ho.gameJoined()}else!function(kk,ek){switch(ek.type){case"frame":ek.image instanceof ImageBitmap?kk.handleFrame(ek.image,ek.timestampUs,ek.captureFps):ek.image.close();break;case"hidden":kk.setHidden(ek.hidden);break;case"flush":case"cut":case"gameJoined":kk.flush()}}(Do,ek);else Do=new Jk(ek.plan,so)}})();', "Worker", void 0, Ck.p + "sessionReplayVideo.worker.bd73acd4.worker.js")
    }

    function Ye(kk) {
      return Math.max(2, 2 * Math.floor(kk / 2))
    }

    function de(kk) {
      return Math.ceil(kk.width / 16) * Math.ceil(kk.height / 16)
    }
    class ue {
      constructor(kk) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / kk
      }
      setMaxFps(kk) {
        const ek = 1e3 / kk;
        this.nextDueMs += ek - this.intervalMs, this.intervalMs = ek
      }
      shouldKeep(kk) {
        return !(kk < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = kk - this.nextDueMs > this.intervalMs ? kk + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class Ke {
      constructor(kk, ek, Ck) {
        this.budgetMsPerSecond = kk, this.minFps = ek, this.smoothedCostMs = Ck
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(kk) {
        const ek = this.paused ? .5 : .05;
        this.smoothedCostMs += (kk - this.smoothedCostMs) * ek
      }
      maxFps(kk) {
        return this.paused ? .1 : Math.min(kk, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class Qe {
      static isSupported() {
        const kk = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== kk && "requestFrame" in kk.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(kk, ek, Ck) {
        this.onFrame = ek, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = kk.captureStream(0);
        const Xk = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in Xk ? Xk : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Ck), this.video.requestVideoFrameCallback(this.onVideoFrame)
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
    class Je {
      constructor(kk, ek, Ck, Xk, Sk) {
        this.worker = kk, this.grab = Xk, this.events = Sk, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = Ck.msPerSecond, this.frameCostFloorMs = Ck.frameCostFloorMs, this.budget = new Ke(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = ek, this.captureFps = this.budgetedFps(), this.frameLimiter = new ue(this.captureFps)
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
          const ek = new Qe(kk.canvas, (kk => {
            this.onStreamFrame(kk)
          }), (kk => {
            this.stream === ek && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${kk instanceof Error?kk.message:String(kk)}`))
          }));
          this.stream = ek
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
          ek = this.render;
        if (null === ek) return;
        const Ck = performance.now();
        if (null !== this.pendingGrab) {
          if (Ck - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(kk)) return;
        const Xk = {
          startMs: Ck,
          timestampUs: Math.round(1e3 * kk),
          Zd: {
            width: ek.canvas.width,
            height: ek.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, Xk) : "bitmap" === this.grab.path ? this.grabBitmap(ek.canvas, Xk) : this.grabVideoFrame(ek.canvas, Xk)
      }
      requestStreamFrame(kk, ek) {
        this.pendingGrab = ek;
        try {
          kk.request()
        } catch (Ck) {
          return this.pendingGrab = null, void this.grabFailed(Ck)
        }
        ek.syncMs = performance.now() - ek.startMs
      }
      grabVideoFrame(kk, ek) {
        let Ck;
        try {
          Ck = new VideoFrame(kk, {
            timestamp: ek.timestampUs
          })
        } catch (Xk) {
          return void this.grabFailed(Xk)
        }
        this.deliver(Ck, ek), this.recordCost(Math.max(2 * (performance.now() - ek.startMs), this.frameCostFloorMs))
      }
      grabBitmap(kk, ek) {
        const Ck = this.grab.cssSize(),
          Xk = function(kk, ek, Ck) {
            const Xk = ek.width * ek.height < kk.width * kk.height ? ek : kk;
            let Sk = Ye(Math.max(Xk.width, 64)),
              Tk = Ye(Math.max(Xk.height, 64));
            if (de({
                width: Sk,
                height: Tk
              }) > Ck) {
              const kk = Sk,
                ek = Tk;
              for (Sk = Ye(Sk * Math.sqrt(16 * Ck * 16 / (Sk * Tk))), Tk = Ye(Sk * ek / kk); de({
                  width: Sk,
                  height: Tk
                }) > Ck;) Sk -= 2, Tk = Ye(Sk * ek / kk)
            }
            return {
              width: Sk,
              height: Tk
            }
          }(0 === Ck.width ? ek.Zd : Ck, ek.Zd, this.grab.maxMacroblocks);
        this.pendingGrab = ek, createImageBitmap(kk, {
          resizeWidth: Xk.width,
          resizeHeight: Xk.height,
          resizeQuality: "low"
        }).then((kk => {
          this.pendingGrab === ek ? (this.pendingGrab = null, this.deliverMeasured(kk, ek)) : kk.close()
        }), (kk => {
          this.pendingGrab === ek && (this.pendingGrab = null, this.grabFailed(kk))
        })), ek.syncMs = performance.now() - ek.startMs
      }
      onStreamFrame(kk) {
        const ek = this.pendingGrab;
        if (null === ek) return;
        this.pendingGrab = null;
        const Ck = performance.now();
        let Xk;
        try {
          Xk = new VideoFrame(kk, {
            timestamp: ek.timestampUs
          })
        } catch (Sk) {
          return void this.grabFailed(Sk)
        }
        ek.syncMs += performance.now() - Ck, this.deliverMeasured(Xk, ek)
      }
      deliverMeasured(kk, ek) {
        const Ck = performance.now();
        this.deliver(kk, ek), this.recordCost(Math.max(ek.syncMs + performance.now() - Ck, this.frameCostFloorMs))
      }
      deliver(kk, ek) {
        const Ck = {
          type: "frame",
          image: kk,
          timestampUs: ek.timestampUs,
          Zd: ek.Zd,
          captureFps: ek.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(Ck, [kk])
        } catch (Xk) {
          return kk.close(), void this.grabFailed(Xk)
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
        const ek = this.budgetMsPerSecond > 0 && this.budget.paused;
        ek !== this.paused && (this.paused = ek, this.events.pausedChanged(ek, this.budget.averageCostMs), ek && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var Pe = Ck(1635);
    class xe {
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
        const ek = (0, Pe.sb)().gameRender();
        if (null === ek || ek.canvas === this.canvas) return ek;
        const Ck = null !== this.canvas;
        return this.canvas = ek.canvas, this.observe(ek.canvas, null !== (kk = ek.contextEvents) && void 0 !== kk ? kk : ek.canvas), Ck ? this.events.onCanvasSwapped(ek) : this.events.onFirstCanvas(ek), ek
      }
      stop() {
        var kk, ek;
        null === (kk = this.resizeObserver) || void 0 === kk || kk.disconnect(), null === (ek = this.listeners) || void 0 === ek || ek.abort()
      }
      observe(kk, ek) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: Ck
        } = this.listeners;
        ek.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: Ck
        }), ek.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: Ck
        });
        const Xk = kk.getBoundingClientRect();
        this.size = {
          width: Math.round(Xk.width),
          height: Math.round(Xk.height)
        }, this.resizeObserver = new ResizeObserver((kk => {
          const ek = kk[kk.length - 1].contentRect,
            Ck = {
              width: Math.round(ek.width),
              height: Math.round(ek.height)
            };
          0 !== Ck.width && 0 !== Ck.height && (this.size = Ck, this.events.onResized(Ck))
        })), this.resizeObserver.observe(kk)
      }
    }
    const ce = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      Ae = 12e4;
    class ye extends Error {
      constructor(kk, ek) {
        super(ek), this.reason = kk
      }
    }
    class Ue {
      constructor(kk, ek, Ck, Xk, Sk) {
        this.access = kk, this.uploadToken = ek, this.transport = Ck, this.callbacks = Xk, this.options = Sk, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      open(kk, ek) {
        this.segments.set(kk, {
          journalId: kk,
          sequence: ek,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(kk, ek) {
        const Ck = this.segments.get(kk);
        if (void 0 !== Ck) {
          Ck.parts.push(ek), Ck.bytes += ek.bytes.byteLength, !Ck.cut && null === Ck.totalParts && Ck.bytes > this.options.maxHeldBytes / 2 && (Ck.cut = !0, this.callbacks.cut());
          for (const kk of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(kk, "byteCap"), this.downUntilMs = this.options.nowMs() + Ae
          }
          this.pump()
        }
      }
      close(kk, ek) {
        const Ck = this.segments.get(kk);
        void 0 !== Ck && (Ck.totalParts = ek, this.pump())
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
        for (const ek of this.segments.values()) kk += ek.bytes;
        return kk
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let ek = this.nextWork(); null !== ek; ek = this.nextWork()) try {
            await this.advance(ek)
          } catch (kk) {
            const Ck = kk instanceof ye ? kk.reason : "unreachable",
              Xk = "unreachable" === Ck || "refused" === Ck;
            console.warn(`Session replay part joiner failed on video segment ${ek.sequence}; uploading ${Xk?"every held segment":"it"} straight to storage.`, kk), "unreachable" === Ck && (this.downUntilMs = this.options.nowMs() + Ae);
            for (const Sk of Xk ? [...this.segments.values()] : [ek]) this.handBack(Sk, Ck)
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
        for (let ek = 0; this.owns(kk.journalId); ek++) {
          const Ck = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: kk.sequence,
            parts: kk.parts.length
          })));
          if (!this.owns(kk.journalId)) return;
          if ("stored" === Ck.outcome && Ck.stored.parts === kk.parts.length) return this.segments.delete(kk.journalId), void this.callbacks.stored(kk.journalId, kk.sequence, Ck.stored);
          if ("missing" !== Ck.outcome || ek >= 2) throw this.failure(Ck);
          for (const ek of Ck.parts) {
            if (!this.owns(kk.journalId)) return;
            const Ck = kk.parts[ek];
            if (void 0 === Ck) throw new ye("missing", `the joiner asked for part ${ek} of ${kk.parts.length}`);
            this.expectHeld(await this.sendPart(kk, Ck))
          }
        }
      }
      sendPart(kk, ek) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: kk.sequence,
          index: ek.index,
          meta: {
            ...ek.meta,
            startMs: Math.round(ek.meta.startMs),
            endMs: Math.round(ek.meta.endMs)
          },
          completeUntilUs: ek.completeUntilUs
        }, ek.bytes)))
      }
      expectHeld(kk) {
        if ("buffered" !== kk.outcome) throw this.failure(kk)
      }
      failure(kk) {
        if ("refused" === kk.outcome) return this.refused = !0, new ye("refused", `refused: ${kk.reason}`);
        const ek = "stored" === kk.outcome ? "shortStored" : "missing" === kk.outcome ? "missing" : "closed";
        return new ye(ek, `answered ${kk.outcome}`)
      }
      async request(kk) {
        for (let Ck = 1;; Ck++) {
          try {
            return await kk()
          } catch (ek) {
            if (Ck >= 3) throw ek
          }
          await this.options.wait(1e3 * 2 ** (Ck - 1))
        }
      }
      handBack(kk, ek) {
        this.segments.delete(kk.journalId) && (this.stats.handBacks[ek]++, this.callbacks.handBack(kk.journalId, kk.sequence, kk.parts, kk.totalParts))
      }
    }
    const Re = rk.d;
    class le {
      constructor(kk, ek, Ck, Xk) {
        let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = kk, this.uploadToken = ek, this.nextTelemetrySequence = Ck, this.queuedDomAfter = Xk, this.nowMs = Sk, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(kk, ek, Ck, Xk, Sk) {
        const Tk = this.segment(kk, ek, Ck, Xk);
        if (void 0 === Sk) return void this.request(Tk, 0);
        const wk = Sk.then((() => {
          this.stopped || this.segments.get(ne(kk, ek)) !== Tk || Tk.requested || this.request(Tk, 0), this.videoDue === wk && (this.videoDue = null)
        }));
        this.videoDue = wk
      }
      async takeDom(kk) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, kk);
        const ek = this.dom;
        if ((null === ek || void 0 === ek ? void 0 : ek.sequence) !== kk) return;
        this.dom = null;
        const Ck = await ek.upload;
        return void 0 !== Ck && pe(Ck, this.nowMs()) ? Ck.upload : void 0
      }
      async get(kk, ek, Ck, Xk, Sk) {
        const Tk = this.segment(kk, ek, Ck, Sk),
          wk = Tk.requests.find((kk => Xk >= kk.first && Xk < kk.end));
        if (void 0 === this.valid(Tk, Xk) && void 0 !== wk) {
          const kk = await wk.answer.catch((() => null));
          if (null !== kk && "rejected" in kk) return kk
        }
        let ik = this.valid(Tk, Xk);
        if (void 0 === ik) {
          const kk = await this.request(Tk, Xk).answer;
          if ("rejected" in kk) return kk;
          ik = kk[0]
        }
        return ik
      }
      takeTelemetry(kk) {
        const ek = this.telemetry;
        if ((null === ek || void 0 === ek ? void 0 : ek.sequence) === kk) return this.telemetry = null, pe(ek.held, this.nowMs()) ? ek.held.target : void 0
      }
      peek(kk, ek, Ck) {
        const Xk = this.segments.get(ne(kk, ek));
        return void 0 === Xk ? void 0 : this.valid(Xk, Ck)
      }
      expire(kk, ek, Ck) {
        const Xk = this.segments.get(ne(kk, ek)),
          Sk = null === Xk || void 0 === Xk ? void 0 : Xk.held.get(Ck);
        if (void 0 !== Xk && void 0 !== Sk)
          for (const [Tk, wk] of Xk.held) wk.expiresAtMs <= Sk.expiresAtMs && Xk.held.delete(Tk)
      }
      stop() {
        this.stopped = !0
      }
      forget(kk, ek) {
        this.segments.delete(ne(kk, ek))
      }
      segment(kk, ek, Ck, Xk) {
        const Sk = ne(kk, ek);
        let Tk = this.segments.get(Sk);
        return void 0 === Tk && (Tk = {
          kind: kk,
          sequence: ek,
          contentType: Ck,
          slots: Xk,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(Sk, Tk)), Tk
      }
      valid(kk, ek) {
        const Ck = kk.held.get(ek);
        return void 0 !== Ck && pe(Ck, this.nowMs()) ? Ck.target : void 0
      }
      telemetryToAskFor() {
        const kk = this.nextTelemetrySequence(),
          ek = this.telemetry;
        return this.telemetryAsked === kk || null !== ek && ek.sequence === kk && pe(ek.held, this.nowMs()) ? null : kk
      }
      domToAskFor() {
        var kk;
        const ek = this.queuedDomAfter(this.domTaken);
        return null === ek || ek.sequence === (null === (kk = this.dom) || void 0 === kk ? void 0 : kk.sequence) ? null : ek
      }
      request(kk, ek) {
        const Ck = ek < kk.slots.count ? kk.slots.count : ek + 1,
          Xk = this.nowMs();
        kk.requested = !0;
        const Sk = "video" === kk.kind ? this.telemetryToAskFor() : null;
        null !== Sk && (this.telemetryAsked = Sk);
        const Tk = "video" === kk.kind ? this.domToAskFor() : null,
          wk = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: kk.kind,
            sequence: kk.sequence,
            contentType: kk.contentType,
            parts: {
              first: ek,
              count: Ck - ek,
              maxBytes: kk.slots.maxBytes
            },
            ...null === Sk ? {} : {
              nextTelemetry: {
                sequence: Sk,
                maxBytes: Re
              }
            },
            ...null === Tk ? {} : {
              dom: Tk
            }
          });
        if (null !== Tk) {
          const kk = wk.then((kk => {
            if ("rejected" in kk || void 0 === kk.domUpload) return;
            const {
              expiresInSecs: ek,
              ...Ck
            } = kk.domUpload;
            return {
              upload: Ck,
              expiresAtMs: Xk + 1e3 * ek
            }
          }), (() => {
            var kk;
            (null === (kk = this.dom) || void 0 === kk ? void 0 : kk.sequence) === Tk.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: Tk.sequence,
            upload: kk
          }
        }
        const ik = wk.then((Ck => {
            var Tk, wk;
            if ("rejected" in Ck) return Ck;
            const ik = Xk + 1e3 * Ck.expiresInSecs;
            Ck.targets.forEach(((Ck, Xk) => {
              kk.held.set(ek + Xk, {
                target: Ck,
                expiresAtMs: ik
              })
            }));
            return null !== Sk && Sk >= this.nextTelemetrySequence() && (null !== (Tk = null === (wk = this.telemetry) || void 0 === wk ? void 0 : wk.sequence) && void 0 !== Tk ? Tk : -1) <= Sk && void 0 !== Ck.telemetryTarget && (this.telemetry = {
              sequence: Sk,
              held: {
                target: Ck.telemetryTarget,
                expiresAtMs: ik
              }
            }), Ck.targets
          })),
          Gk = {
            first: ek,
            end: Ck,
            answer: ik
          };
        kk.requests.push(Gk);
        const Vk = () => {
          kk.requests.splice(kk.requests.indexOf(Gk), 1), null !== Sk && this.telemetryAsked === Sk && (this.telemetryAsked = null)
        };
        return ik.then(Vk, Vk), Gk
      }
    }

    function pe(kk, ek) {
      return kk.expiresAtMs - 6e4 > ek
    }

    function ne(kk, ek) {
      return `${kk}:${ek}`
    }
    const fe = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function Ze(kk) {
      return new Promise((ek => {
        const Ck = () => {
            clearTimeout(Xk), window.removeEventListener("online", Ck), ek()
          },
          Xk = setTimeout(Ck, kk);
        window.addEventListener("online", Ck)
      }))
    }
    const ae = ["video", "dom"],
      qe = "video",
      be = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      re = "an earlier part of its segment was dropped",
      Me = new Set([403, 408, 409, 429]),
      je = new Set(["RequestTimeout", "IncompleteBody"]);
    class Le {
      constructor(kk, ek, Ck, Xk) {
        this.transport = kk, this.uploadToken = ek, this.options = Ck, this.callbacks = Xk, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new le(kk, ek, (() => {
          var kk;
          return null !== (kk = this.nextSequence.get("telemetry")) && void 0 !== kk ? kk : 0
        }), (kk => {
          const ek = this.queue.find((ek => "dom" === ek.kind && ek.sequence > kk));
          return void 0 === ek ? null : {
            sequence: ek.sequence,
            byteLength: ek.bytes.byteLength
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
            kind: ek,
            sequence: Ck,
            meta: Xk
          } = kk;
          return {
            kind: ek,
            sequence: Ck,
            meta: Xk
          }
        }))
      }
      openSegment(kk, ek, Ck, Xk) {
        const Sk = this.takeSequence(kk);
        return this.prefetchTargets(kk, Sk, ek, Ck, Xk), Sk
      }
      prefetchTargets(kk, ek, Ck, Xk, Sk) {
        this.stopped || this.targets.prefetch(kk, ek, Ck, Xk, Sk)
      }
      peekTarget(kk, ek, Ck) {
        return this.targets.peek(kk, ek, Ck)
      }
      closeSegment(kk, ek) {
        this.targets.forget(kk, ek), kk === qe && this.brokenSegments.delete(ek)
      }
      enqueue(kk) {
        var ek, Ck, Xk;
        const Sk = null !== (ek = null !== (Ck = null === (Xk = kk.part) || void 0 === Xk ? void 0 : Xk.sequence) && void 0 !== Ck ? Ck : kk.sequence) && void 0 !== ek ? ek : null;
        if (this.stopped) return this.callbacks.onDropped(kk, "uploader stopped", Sk), null;
        if (null !== Sk && kk.kind === qe && this.brokenSegments.has(Sk)) return this.callbacks.onDropped(kk, re, Sk), null;
        "still" === kk.kind && this.removeQueued(kk.kind);
        const Tk = {
            ...kk,
            sequence: null !== Sk && void 0 !== Sk ? Sk : this.takeSequence(kk.kind)
          },
          wk = this.queue.findIndex(((ek, Ck) => (Ck > 0 || !this.uploadInFlight) && be[ek.kind] > be[kk.kind]));
        return this.queue.splice(-1 === wk ? this.queue.length : wk, 0, Tk), this.queuedBytes += kk.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(Tk) ? Tk.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const kk of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= kk.bytes.byteLength, this.callbacks.onDropped(kk, "uploader stopped", kk.sequence)
      }
      takeSequence(kk) {
        var ek;
        const Ck = null !== (ek = this.nextSequence.get(kk)) && void 0 !== ek ? ek : 0;
        return this.nextSequence.set(kk, Ck + 1), Ck
      }
      removeQueued(kk) {
        for (let ek = this.queue.length - 1; ek >= (this.uploadInFlight ? 1 : 0); ek--)
          if (this.queue[ek].kind === kk) {
            const [kk] = this.queue.splice(ek, 1);
            this.queuedBytes -= kk.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const kk of ae)
          for (const ek of [!1, !0])
            for (let Ck = this.uploadInFlight ? 1 : 0; Ck < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const Xk = this.queue[Ck];
              if (Xk.kind !== kk || !0 === Xk.dropLast && !ek) {
                Ck++;
                continue
              }
              const [Sk] = this.queue.splice(Ck, 1);
              this.queuedBytes -= Sk.bytes.byteLength, this.callbacks.onDropped(Sk, "backlog over cap", Sk.sequence), this.segmentBroken(Sk)
            }
      }
      segmentBroken(kk) {
        if (void 0 !== kk.part && kk.kind === qe) {
          this.brokenSegments.add(kk.sequence);
          for (let ek = this.queue.length - 1; ek >= (this.uploadInFlight ? 1 : 0); ek--) {
            const Ck = this.queue[ek];
            Ck.kind === qe && void 0 !== Ck.part && Ck.sequence === kk.sequence && (this.queue.splice(ek, 1), this.queuedBytes -= Ck.bytes.byteLength, this.callbacks.onDropped(Ck, re, Ck.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const kk = this.queue[0];
            this.uploadInFlight = !0;
            const ek = await this.upload(kk);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= kk.bytes.byteLength, "uploaded" !== ek.type ? (this.callbacks.onDropped(kk, ek.reason, kk.sequence), this.segmentBroken(kk), "refused" !== ek.type || this.stopped || "telemetry" !== kk.kind || (console.warn(`Session replay uploads refused (${ek.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(ek.reason))) : this.callbacks.onUploaded(kk, kk.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(kk) {
        let ek = null,
          Ck = 0;
        for (let Sk = 1;; Sk++) {
          try {
            if (null === ek) {
              const Ck = await this.requestTarget(kk);
              if ("rejected" in Ck) {
                if (!Ck.retryable) return {
                  type: "refused",
                  reason: Ck.reason
                };
                throw new Error(`rejected for now: ${Ck.reason}`)
              }
              ek = Ck
            }
            try {
              "put" === ek.type ? await this.transport.put(ek.url, kk.bytes, kk.contentType, ek.ifNoneMatch) : await this.transport.post(ek.target, kk.bytes, kk.contentType)
            } catch (Xk) {
              if (Xk instanceof ke.b && null !== Xk.status && Xk.status < 500 && !Me.has(Xk.status) && (null === Xk.storageCode || !je.has(Xk.storageCode))) return console.warn(`Session replay ${kk.kind} segment ${kk.sequence} refused by storage:`, Xk), {
                type: "dropped",
                reason: Xk.message
              };
              throw Xk
            }
            return {
              type: "uploaded"
            }
          } catch (Xk) {
            const Sk = Xk instanceof Error ? Xk.message : String(Xk),
              Tk = void 0 === kk.part ? "" : ` part ${kk.part.index}`;
            if (console.warn(`Session replay ${kk.kind} segment ${kk.sequence}${Tk} upload failed:`, Xk), Xk instanceof ke.b && (403 === Xk.status && (ek = null, void 0 !== kk.part && this.targets.expire(kk.kind, kk.sequence, kk.part.index)), ++Ck >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: Sk
            }
          }
          const Tk = Math.min(3e4, this.options.baseBackoffMs * 2 ** (Sk - 1));
          if (await this.options.wait(Tk * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(kk) {
        const {
          part: ek
        } = kk;
        if (void 0 !== ek) {
          const Ck = await this.targets.get(kk.kind, kk.sequence, kk.contentType, ek.index, ek.slots);
          return "rejected" in Ck ? Ck : {
            type: "post",
            target: Ck
          }
        }
        const Ck = "dom" === kk.kind ? await this.targets.takeDom(kk.sequence) : void 0;
        if (void 0 !== Ck) return {
          type: "put",
          url: Ck.uploadUrl,
          ifNoneMatch: Ck.ifNoneMatch
        };
        const Xk = "telemetry" === kk.kind && kk.bytes.byteLength <= Re ? this.targets.takeTelemetry(kk.sequence) : void 0;
        if (void 0 !== Xk) return {
          type: "post",
          target: Xk
        };
        const Sk = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: kk.kind,
          sequence: kk.sequence,
          contentType: kk.contentType,
          byteLength: kk.bytes.byteLength
        });
        return "rejected" in Sk ? Sk : {
          type: "put",
          url: Sk.uploadUrl,
          ifNoneMatch: Sk.ifNoneMatch
        }
      }
    }

    function ze(kk) {
      return 8 + kk
    }
    class he {
      constructor(kk, ek, Ck, Xk, Sk) {
        let Tk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = kk, this.slots = ek, this.manifest = Ck, this.journal = Xk, this.cut = Sk, this.joiner = Tk, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(kk, ek) {
        switch (kk.type) {
          case "videoSegmentOpened": {
            var Ck, Xk;
            if (null !== (Ck = this.joiner) && void 0 !== Ck && Ck.accepting) {
              var Sk;
              const ek = this.uploader.takeSequence("video");
              this.joiner.open(kk.journalId, ek), this.openJournalId = kk.journalId, null === (Sk = this.journal) || void 0 === Sk || Sk.videoQueued(kk.journalId, ek);
              break
            }
            const Tk = this.uploader.openSegment("video", "video/mp4", this.slots, ek);
            this.segments.set(kk.journalId, {
              sequence: Tk,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = kk.journalId, null === (Xk = this.journal) || void 0 === Xk || Xk.videoQueued(kk.journalId, Tk);
            break
          }
          case "videoPart": {
            var Tk;
            if (null !== (Tk = this.joiner) && void 0 !== Tk && Tk.owns(kk.journalId)) {
              const {
                index: ek,
                bytes: Ck,
                meta: Xk,
                completeUntilUs: Sk,
                completeUntilIndex: Tk
              } = kk;
              this.joiner.addPart(kk.journalId, {
                index: ek,
                bytes: Ck,
                meta: Xk,
                completeUntilUs: Sk,
                completeUntilIndex: Tk
              });
              break
            }
            const ek = this.segments.get(kk.journalId);
            void 0 !== ek && this.enqueuePart(kk.journalId, ek.sequence, kk);
            break
          }
          case "videoSegmentClosed": {
            var wk;
            if (null !== (wk = this.joiner) && void 0 !== wk && wk.owns(kk.journalId)) {
              var ik;
              if (this.openJournalId === kk.journalId && (this.openJournalId = null), kk.parts > 0) this.joiner.close(kk.journalId, kk.parts);
              else this.joiner.forget(kk.journalId), null === (ik = this.journal) || void 0 === ik || ik.videoSettled(kk.journalId);
              break
            }
            const ek = this.segments.get(kk.journalId);
            if (void 0 === ek) break;
            ek.totalParts = kk.parts, this.openJournalId === kk.journalId && (this.openJournalId = null), this.maybeDone(kk.journalId, ek);
            break
          }
        }
      }
      joinedStored(kk, ek, Ck) {
        this.manifest.setVideoSegment(ek, Ck.meta, null), this.storedWhole.set(ek, kk)
      }
      joinedHandedBack(kk, ek, Ck, Xk) {
        const Sk = {
          sequence: ek,
          settledParts: 0,
          totalParts: Xk,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(kk, Sk), this.uploader.prefetchTargets("video", ek, "video/mp4", this.slots);
        for (const Tk of Ck) this.enqueuePart(kk, ek, Tk)
      }
      enqueuePart(kk, ek, Ck) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: Ck.bytes,
          meta: {
            type: "video",
            meta: Ck.meta,
            journalId: kk,
            index: Ck.index,
            completeUntilUs: Ck.completeUntilUs,
            completeUntilIndex: Ck.completeUntilIndex
          },
          part: {
            sequence: ek,
            index: Ck.index,
            slots: this.slots
          }
        })
      }
      landed(kk, ek) {
        if (null !== kk.completeUntilUs && kk.meta.endMs > kk.meta.startMs) {
          var Ck, Xk;
          const Sk = this.segments.get(kk.journalId);
          void 0 !== Sk && (Sk.landedParts = kk.index + 1), this.manifest.setVideoSegment(ek, kk.meta, kk.index + 1), null === (Ck = this.journal) || void 0 === Ck || Ck.videoPartLanded(kk.journalId, {
            partsLanded: kk.index + 1,
            completeUntilUs: kk.completeUntilUs,
            meta: kk.meta
          }, null !== (Xk = kk.completeUntilIndex) && void 0 !== Xk ? Xk : 0)
        }
        this.settled(kk)
      }
      dropped(kk) {
        this.settled(kk), kk.journalId === this.openJournalId && kk.journalId !== this.cutJournalId && (this.cutJournalId = kk.journalId, this.cut())
      }
      listed(kk, ek) {
        if (null !== ek)
          for (const [Xk, Sk] of this.segments) Sk.sequence === kk && (Sk.listedParts = Math.max(Sk.listedParts, ek), this.maybeDone(Xk, Sk));
        else {
          const ek = this.storedWhole.get(kk);
          var Ck;
          void 0 !== ek && (this.storedWhole.delete(kk), null === (Ck = this.journal) || void 0 === Ck || Ck.videoSettled(ek))
        }
      }
      settled(kk) {
        const ek = this.segments.get(kk.journalId);
        void 0 !== ek && (ek.settledParts++, this.maybeDone(kk.journalId, ek))
      }
      maybeDone(kk, ek) {
        if (null === ek.totalParts || ek.settledParts < ek.totalParts) return;
        const Ck = ek.listedParts >= ek.landedParts;
        var Xk, Sk;
        ek.uploaded || (ek.uploaded = !0, this.uploader.closeSegment("video", ek.sequence), Ck || null === (Xk = this.journal) || void 0 === Xk || Xk.videoUploaded(kk));
        Ck && (this.segments.delete(kk), null === (Sk = this.journal) || void 0 === Sk || Sk.videoSettled(kk))
      }
    }
    var De = Ck(8018),
      Ee = Ck(8006),
      se = Ck(7983);
    const Ie = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (te = 64, We = fk.n, 9 + te * ze(We))
    };
    var te, We;
    const He = {
        msPerSecond: Tk.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: Tk.desktop.captureFrameCostFloorMs
      },
      ve = {
        count: 1,
        maxBytes: Ie.maxBytes
      };
    class me {
      constructor(kk, ek) {
        this.deps = kk, this.videoStatus = ek, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new xe({
          onFirstCanvas: kk => {
            void 0 === kk.noVideo ? this.attachToCanvas(kk) : (0, Ee.q)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = kk.noVideo, this.setVideoStatus("unsupported", null))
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
        const ek = this.deps.videoConfig;
        let Ck = null,
          Xk = "video";
        if ("recorded_stills" === this.videoStatus ? (Ck = () => {
            this.startStills(kk)
          }, Xk = "stills") : "no_game" === this.videoStatus && null !== ek && (Ck = () => {
            this.startVideo(kk, ek), this.setVideoStatus("not_filmed", null)
          }), null !== Ck) try {
          Ck()
        } catch (Sk) {
          console.warn(`Session replay couldn't start its ${Xk}; recording DOM and events without it.`, Sk), this.videoUnavailable(`${Xk} couldn't start: ${Sk instanceof Error?Sk.message:String(Sk)}`)
        }
      }
      startVideo(kk, ek) {
        var Ck, Xk, Sk;
        const Tk = new Ve,
          wk = (0, fk.p)(ek),
          ik = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          Gk = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => Vk), ik),
          Vk = new he(this.deps.uploader, wk, this.deps.manifest, this.deps.journal, ik, Gk);
        this.beginCapture(Tk, Vk), this.joiner = Gk, this.deps.debug.joiner = null !== (Ck = null === Gk || void 0 === Gk ? void 0 : Gk.stats) && void 0 !== Ck ? Ck : null;
        const Yk = (0, Ik.getOperatingSystem)(),
          dk = (0, sk.b)();
        this.postToWorker({
          type: "init",
          videoConfig: ek,
          partPlan: {
            ...wk,
            partDurationMs: ek.partDurationMs,
            keyframeIntervalMs: ek.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: ek.softwareEncoderPlatforms.includes(Yk),
            preferQualityLatency: "ios" === Yk
          },
          journalRecordingId: null !== (Xk = null === (Sk = this.deps.journal) || void 0 === Sk ? void 0 : Sk.recordingId) && void 0 !== Xk ? Xk : null
        });
        const uk = function(kk, ek, Ck, Xk) {
          const Sk = Xk && kk.streamGrabEngines.includes(Ck) ? "stream" : kk.videoFrameGrabPlatforms.includes(ek) ? "videoFrame" : "bitmap";
          return {
            path: Sk,
            frameCostFloorMs: Math.max(kk.captureFrameCostFloorMs, "stream" === Sk ? 2.5 : 0, "ios" === ek ? 3.5 : 0)
          }
        }(ek, Yk, dk, Qe.isSupported() && !kk.renderer.endsWith("webgpu"));
        this.capture = new Je(Tk, ek.maxFps, {
          msPerSecond: ek.captureBudgetMsPerSecond,
          frameCostFloorMs: uk.frameCostFloorMs
        }, {
          path: uk.path,
          maxMacroblocks: ek.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: kk => {
            this.endVideo(), this.videoStopped("stopped_error", kk)
          },
          pausedChanged: se.k
        }), this.capture.start(kk)
      }
      startStills(kk) {
        const ek = new Ve,
          Ck = new he(this.deps.uploader, ve, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(ek, Ck), this.postToWorker({
          type: "stillsInit",
          plan: Ie
        }), this.capture = new Je(ek, 2, He, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: kk => {
            this.endVideo(), this.videoStopped("stopped_error", kk)
          },
          pausedChanged: se.k
        }), this.capture.start(kk)
      }
      beginCapture(kk, ek) {
        kk.onmessage = kk => {
          this.onWorkerMessage(kk.data, ek)
        }, kk.onerror = ek => {
          console.error("Session replay video worker error.", ek.message), this.worker === kk && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${ek.message||"it didn't load"}`))
        }, this.worker = kk, this.uploads = ek, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(kk, ek, Ck) {
        return new Ue(kk, this.deps.recording.uploadToken, new Ce(kk.url), {
          stored: (kk, Ck, Xk) => {
            ek().joinedStored(kk, Ck, Xk), this.deps.pageExit.segmentLanded()
          },
          handBack: (kk, Ck, Xk, Sk) => {
            ek().joinedHandedBack(kk, Ck, Xk, Sk)
          },
          cut: Ck
        }, {
          wait: Ze,
          nowMs: Date.now,
          maxHeldBytes: ce[this.deps.platformType]
        })
      }
      onWorkerMessage(kk, ek) {
        var Ck, Xk, Sk, Tk;
        switch (kk.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), ek.onWorkerMessage(kk, "videoSegmentOpened" === kk.type ? null === (Ck = this.deps.dom()) || void 0 === Ck ? void 0 : Ck.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(kk, document.hidden);
            break;
          case "stats":
            Sk = this.deps.debug, Tk = kk.stats, Sk.workerStats.push(Tk), Sk.workerStats.length > 120 && Sk.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(kk.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = kk.level, null === (Xk = this.capture) || void 0 === Xk || Xk.setMaxFps(kk.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, ak.c)(),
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
        var ek, Ck;
        null === (ek = this.capture) || void 0 === ek || ek.stop(), this.capture = null, null === (Ck = this.worker) || void 0 === Ck || Ck.terminate(), this.worker = null, this.videoStopped("stopped_error", kk)
      }
      videoStopped(kk, ek) {
        (0, Ee.q)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = ek, "stopped_error" === kk && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(kk, ek))
      }
      setVideoStatus(kk, ek) {
        this.videoStatus = kk, (0, Ee.q)(kk) || (0, De.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, se.o)(kk, ek)
      }
      maybeLogStats(kk) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const ek = Math.round(1e3 * kk.encodedFrames / kk.windowMs);
        console.warn(`Session replay stats: ${ek} fps encoded, ${kk.encodeWidth}x${kk.encodeHeight} ${kk.hardwareAcceleration}`)
      }
      onCellular() {
        (0, Ee.q)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var kk;
        null === (kk = this.capture) || void 0 === kk || kk.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const ek = this.worker;
        this.worker = null, setTimeout((() => {
          null === ek || void 0 === ek || ek.terminate()
        }), 15e3)
      }
      postToWorker(kk) {
        var ek;
        null === (ek = this.worker) || void 0 === ek || ek.postMessage(kk)
      }
    }
    const Oe = 3 * rk.d / 4,
      ge = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var Ne = Ck(43536);
    const Be = {
        count: 1,
        maxBytes: fk.n
      },
      Fe = "image/jpeg";
    class kC {
      constructor(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rk.e;
        this.uploader = kk, this.manifest = ek, this.relay = Ck, this.keepalive = Xk, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(kk, ek) {
        let {
          bytes: Ck,
          small: Xk,
          atMs: Sk
        } = kk;
        const Tk = Ck.byteLength <= Be.maxBytes ? Ck : Xk;
        null !== Tk && (this.latest = {
          bytes: Tk,
          small: Xk,
          atMs: Sk
        }, ek && this.upload())
      }
      upload() {
        var kk, ek;
        const Ck = this.latest;
        if (this.stopped || null === Ck || Ck.atMs <= (null !== (kk = null === (ek = this.queued) || void 0 === ek ? void 0 : ek.atMs) && void 0 !== kk ? kk : -1 / 0)) return;
        const Xk = this.takeSequence();
        this.queued = {
          atMs: Ck.atMs,
          sequence: Xk
        }, this.uploader.enqueue({
          kind: "still",
          contentType: Fe,
          bytes: Ck.bytes,
          meta: {
            type: "still",
            atMs: Ck.atMs,
            sequence: Xk
          },
          part: {
            sequence: Xk,
            index: 0,
            slots: Be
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
        var kk, ek, Ck, Xk;
        const Sk = this.latest;
        if (this.stopped || null === Sk || Sk.atMs <= (null !== (kk = null === (ek = this.manifest.contents.still) || void 0 === ek ? void 0 : ek.atMs) && void 0 !== kk ? kk : -1 / 0)) return;
        const Tk = (null === (Ck = this.queued) || void 0 === Ck ? void 0 : Ck.atMs) === Sk.atMs ? this.queued : null;
        if (null !== Tk && this.keepalive.isInFlight(Fe)) return void this.manifest.setStill(Sk.atMs, Tk.sequence);
        const wk = null !== (Xk = null === Tk || void 0 === Tk ? void 0 : Tk.sequence) && void 0 !== Xk ? Xk : this.nextSequence,
          ik = this.uploader.peekTarget("still", wk, 0);
        if (void 0 !== ik)
          for (const Gk of [Sk.bytes, Sk.small])
            if (null !== Gk && this.sendBeacon(ik, Gk)) return null === Tk && this.takeSequence(), void this.manifest.setStill(Sk.atMs, wk)
      }
      sendBeacon(kk, ek) {
        var Ck, Xk;
        const Sk = null !== (Ck = null === (Xk = this.relay) || void 0 === Xk ? void 0 : Xk.beacon({
          method: "POST",
          url: kk.url,
          fields: kk.fields
        }, ek, Fe, this.keepalive)) && void 0 !== Ck ? Ck : null;
        if (null !== Sk) return Sk;
        const {
          form: Tk,
          byteLength: wk
        } = (0, Ne.i)(kk, ek, Fe);
        return this.keepalive.sendUploadBeacon(kk.url, Tk, wk)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const kk = this.nextSequence++;
        return this.prefetchNext(), kk
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, Fe, Be)
      }
    }
    var eC = Ck(7996),
      CC = Ck(43539),
      XC = Ck(43545),
      SC = Ck(43564),
      oC = Ck(10442),
      TC = Ck(10447);

    function wC(kk) {
      return 50 * Math.floor(kk / 50)
    }
    class iC {
      constructor() {
        this.writer = new oC.b((0, ak.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(kk, ek, Ck) {
        null !== kk && (this.setActionBits(kk.getActionBits(), (0, ak.c)()), this.setPointerLocked(kk.isPointerLocked(), (0, ak.c)()), this.unsubscribers.push(kk.onKey(((kk, ek, Xk, Sk, Tk, wk) => {
          const ik = (0, TC.g)(kk);
          Tk || !Ck ? this.writer.writeKey(wC(wk), ik, ek, Xk, Sk) : 0 !== ik && null === (0, TC.j)(kk) && this.writer.writeKey(wC(wk), 0, ek, Xk, Sk)
        })), kk.onActions(((kk, ek) => {
          this.setActionBits(kk, ek)
        })), kk.onPointerLock(((kk, ek) => {
          this.setPointerLocked(kk, ek)
        })))), this.unsubscribers.push((0, Pe.kb)((() => {
          const kk = (0, Pe.i)();
          this.writer.writeFrame((0, ak.c)() - kk, kk), this.framesSinceFpsSample++, ek()
        })))
      }
      writeState(kk, ek) {
        this.writer.writeState((0, ak.c)(), {
          backingWidth: kk.canvas.width,
          backingHeight: kk.canvas.height,
          cssWidth: kk.cssWidth,
          cssHeight: kk.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: kk.renderer,
          pingMs: kk.pingMs,
          hidden: ek,
          qualityLevel: kk.qualityLevel
        })
      }
      writeEvent(kk) {
        this.writer.writeEvent((0, ak.c)(), kk)
      }
      sampleFps() {
        const kk = performance.now(),
          ek = kk - this.lastFpsSampleMs,
          Ck = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = kk, this.framesSinceFpsSample = 0, 0 === Ck || ek <= 0 ? null : 1e3 * Ck / ek
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const kk = this.writer.chunkStartMs,
          ek = (0, ak.c)(),
          Ck = this.writer.takeChunk(ek);
        return 0 !== this.actionBits && this.writer.writeActions(ek, this.actionBits), this.pointerLocked && this.writer.writeEvent(ek, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: Ck,
          startMs: kk,
          endMs: ek
        }
      }
      stop() {
        for (const kk of this.unsubscribers) kk();
        this.unsubscribers = []
      }
      setPointerLocked(kk, ek) {
        kk !== this.pointerLocked && (this.pointerLocked = kk, this.writer.writeEvent(ek, kk ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(kk, ek) {
        kk !== this.actionBits && (this.actionBits = kk, this.writer.writeActions(wC(ek), kk))
      }
    }
    var GC = Ck(43567);
    class VC {
      constructor(kk, ek) {
        var Ck;
        this.recording = kk, this.telemetry = new iC, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const Xk = ek.dryRun ? null : null !== (Ck = kk.partJoiner) && void 0 !== Ck ? Ck : null,
          Sk = null === Xk ? null : (0, Fk.j)(Xe(Xk)),
          wk = ek.dryRun ? new Ne.d : new Ne.f((0, bk.b)().segmentUploadUrl, {
            relay: Sk
          }),
          ik = ek.dryRun ? function(kk) {
            var ek, Ck, Xk, Sk;
            const wk = Tk[kk],
              ik = mk("replayLowMemoryFps");
            return {
              ...wk,
              maxFps: null !== (ek = mk("replayMaxFps")) && void 0 !== ek ? ek : wk.maxFps,
              maxMacroblocks: null !== (Ck = mk("replayMaxMacroblocks")) && void 0 !== Ck ? Ck : wk.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (Xk = mk("replayCaptureBudgetMs")) && void 0 !== Xk ? Xk : wk.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (Sk = mk("replayCaptureCostFloorMs")) && void 0 !== Sk ? Sk : wk.captureFrameCostFloorMs,
              softwareEncoderPlatforms: Ok("replayEncoder", "software", "hardware", wk.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: Ok("replayGrab", "videoFrame", "bitmap", wk.videoFrameGrabPlatforms),
              streamGrabEngines: gk(wk.streamGrabEngines),
              lowMemoryVideo: null === ik ? wk.lowMemoryVideo : {
                ...wk.lowMemoryVideo,
                maxFps: ik
              }
            }
          }(ek.platformType) : kk.videoConfig && (Vk = kk.videoConfig, Yk = ek.platformType, {
            ...Tk[Yk],
            ...Vk
          });
        var Vk, Yk;
        const dk = (0, Ee.e)(ik);
        this.videoConfig = ik && (0, Ee.m)(ik), (0, De.k)((0, Ee.q)(dk) ? "video" : "dom_only", kk), this.manifest = new hk(kk.recordingId, kk.uploadToken, !ek.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: kk.expiresAtMs - 6e4,
          onSend: kk => {
            var ek;
            null === (ek = this.journal) || void 0 === ek || ek.manifestSent(kk)
          },
          onListed: kk => {
            let {
              list: ek,
              value: Ck
            } = kk;
            var Xk, Sk;
            if ("videoSegments" === ek) null === (Xk = this.video.uploads) || void 0 === Xk || Xk.listed(Ck.sequence, null !== (Sk = Ck.parts) && void 0 !== Sk ? Sk : null);
            else if ("telemetrySegments" === ek) {
              var Tk;
              null === (Tk = this.journal) || void 0 === Tk || Tk.telemetrySettled(Ck.sequence)
            } else {
              var wk;
              null === (wk = this.journal) || void 0 === wk || wk.domSettled(Ck.sequence)
            }
          }
        }), !ek.dryRun && SC.e.supported && (this.journal = new Te(new SC.e, kk, this.manifest.contents, (0, bk.b)())), this.debug = function() {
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
        }(), this.uploader = new Le(wk, kk.uploadToken, {
          ...fe,
          maxBacklogBytes: ge[ek.platformType],
          wait: Ze
        }, {
          onUploaded: (kk, ek) => {
            var Ck;
            this.debug.uploadedBytesByKind[kk.kind] = (null !== (Ck = this.debug.uploadedBytesByKind[kk.kind]) && void 0 !== Ck ? Ck : 0) + kk.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(kk.meta, ek, kk.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (kk, ek, Ck) => {
            var Xk;
            if (console.warn(`Session replay dropped a ${kk.kind} segment: ${ek}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === kk.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Xk = this.video.uploads) || void 0 === Xk || Xk.dropped(kk.meta);
            else if ("still" === kk.meta.type) this.stills.dropped(kk.meta);
            else if ("telemetry" === kk.meta.type && null !== Ck) {
              var Sk;
              null === (Sk = this.journal) || void 0 === Sk || Sk.telemetrySettled(Ck)
            } else if ("dom" === kk.meta.type && null !== Ck) {
              var Tk;
              null === (Tk = this.journal) || void 0 === Tk || Tk.domSettled(Ck)
            }
          },
          onStopped: kk => {
            this.stop(`uploads refused: ${kk}`)
          }
        }), this.stills = new kC(this.uploader, this.manifest, Sk), this.pageExit = new we({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var kk, ek;
            null === (kk = this.dom) || void 0 === kk || kk.cut(), null === (ek = this.dom) || void 0 === ek || ek.cutAfterNextBatch()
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
        }), this.video = new me({
          recording: kk,
          videoConfig: this.videoConfig,
          joinerAccess: Xk,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: ek.dryRun ? {
            logStats: !0 === Wk.f.getItem("replayLogStats")
          } : vk,
          platformType: ek.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, dk);
        const uk = ek.dryRun ? function() {
          var kk;
          const ek = null !== (kk = (0, Hk.f)() ? tk.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== kk ? kk : Wk.f.getItem("replayPostHogHost");
          return "string" === typeof ek && ek.length > 0 ? {
            apiHost: ek,
            projectApiKey: "dry-run"
          } : null
        }() : kk.posthog;
        if (this.ownFpsMonitor = null === uk ? new GC.c({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, Gk.k.subscribe("sessionReplayLowFps", (kk => {
            let {
              low: ek
            } = kk;
            this.isStopped || this.onLowFps(ek)
          })), Gk.k.subscribe("sessionReplayStayProgress", (kk => {
            !this.isStopped && this.manifest.updateCurrentStay(kk) && this.manifest.sendSoon()
          })), Gk.k.subscribe("sessionReplayGameQuit", (kk => {
            let {
              reasons: ek,
              gameName: Ck
            } = kk;
            ek.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(Ck) && this.pageExit.sendManifest()
          })), null !== ek.currentGame && (this.listStay(ek.currentGame), Gk.k.Xd("sessionReplayStayOpened", ek.currentGame.gameNameWithVariation)), this.start(kk.expiresAtMs), this.dom = null, null !== uk) {
          const Ck = new pk(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: kk => this.isStopped || this.pageExit.isHiding || document.hidden && !kk
          }, this.journal, new nk.d, ek.dryRun ? null : new Ek(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = Ck, (0, se.c)({
            recording: kk,
            posthog: uk,
            videoStatus: this.video.videoStatus,
            dryRun: ek.dryRun,
            timelineJournal: this.journal,
            onDomBatch: kk => {
              Ck.add(kk)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var kk, ek;
        return null !== (kk = null === (ek = this.videoConfig) || void 0 === ek ? void 0 : ek.manifestIntervalMs) && void 0 !== kk ? kk : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(kk) {
        const {
          lobbyName: ek,
          ...Ck
        } = kk;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === ek ? Ck : {
          ...Ck,
          lobbyName: ek
        })
      }
      gameJoined(kk) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(kk), Gk.k.Xd("sessionReplayStayOpened", kk.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(kk, ek) {
        this.isStopped || (this.manifest.addCreatorGrant(kk, ek), this.manifest.send())
      }
      onLowFps(kk) {
        this.lowFpsOpen = kk, kk && this.manifest.flagCurrentGame("lowFps")
      }
      start(kk) {
        const ek = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var kk;
          this.flushTelemetry(), null === (kk = this.dom) || void 0 === kk || kk.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, kk - Date.now() - 6e4))), this.pageExit.listen(ek), this.telemetry.attach((0, XC.c)(), (() => {
          var kk;
          null === (kk = this.video.capture) || void 0 === kk || kk.onAfterRender()
        }), (0, wk.C)(this.recording));
        for (const Ck of ["error", "unhandledrejection"]) window.addEventListener(Ck, (kk => {
          (0, CC.d)(kk) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: ek
        });
        (0, Ee.i)((() => {
          this.video.onCellular()
        }), ek), null !== this.journal && (0, eC.b)(ek)
      }
      stop(kk) {
        var ek, Ck;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${kk}`), this.debug.stoppedReason = kk, this.lifetime.abort();
          for (const kk of this.timers) clearTimeout(kk);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, se.s)(), this.telemetry.stop(), this.flushTelemetry(), null === (ek = this.dom) || void 0 === ek || ek.cut(), null === (Ck = this.dom) || void 0 === Ck || Ck.close(), this.video.endVideo(), this.manifest.send(), (0, De.k)("events_only", this.recording)
        }
      }
      onStateTick() {
        var kk, ek;
        const Ck = this.video.canvasWatch.check();
        if (null === Ck) return;
        const {
          cssSize: Xk
        } = this.video.canvasWatch, Sk = (0, ik.g)();
        this.telemetry.writeState({
          canvas: null !== (kk = Ck.backing) && void 0 !== kk ? kk : Ck.canvas,
          cssWidth: Xk.width,
          cssHeight: Xk.height,
          renderer: Ck.renderer,
          pingMs: Sk,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= Oe && this.flushTelemetry();
        const Tk = this.telemetry.sampleFps(),
          wk = document.hidden ? null : Tk;
        if (null === (ek = this.ownFpsMonitor) || void 0 === ek || ek.addSample(wk, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: wk,
            pingMs: Sk
          }), null !== this.video.capture) {
          const {
            averageMs: kk,
            fps: ek,
            grabPath: Ck
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: kk,
            budgetFps: ek,
            grabPath: Ck
          }
        }
      }
      onSegmentUploaded(kk, ek, Ck) {
        var Xk;
        if ("video" === kk.type) null === (Xk = this.video.uploads) || void 0 === Xk || Xk.landed(kk, ek);
        else if ("still" === kk.type) this.stills.landed(kk);
        else if ("dom" === kk.type) {
          var Sk;
          null === (Sk = this.journal) || void 0 === Sk || Sk.domLanded(ek, kk.chunk), this.manifest.addDomSegment({
            sequence: ek,
            ...kk.chunk
          })
        } else {
          var Tk;
          null === (Tk = this.journal) || void 0 === Tk || Tk.telemetryLanded(ek, Ck, kk.startMs, kk.endMs), this.manifest.addTelemetrySegment(ek, kk.startMs, kk.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: kk,
          startMs: ek,
          endMs: Ck
        } = this.telemetry.takeChunk(), Xk = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: kk,
          meta: {
            type: "telemetry",
            startMs: ek,
            endMs: Ck
          }
        });
        var Sk;
        null !== Xk && (null === (Sk = this.journal) || void 0 === Sk || Sk.telemetryQueued(Xk, kk, ek, Ck));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  40078: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk,
      f: () => Sk,
      h: () => ik,
      k: () => Tk,
      n: () => wk
    });
    const Xk = 4194304,
      Sk = 16777216,
      Tk = 25,
      wk = 4096,
      ik = 8192
  },
  40075: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk,
      e: () => Gk,
      h: () => Sk,
      i: () => ik,
      m: () => wk,
      o: () => Yk,
      q: () => Vk,
      t: () => dk
    });
    var Xk = Ck(40078);
    const Sk = "/v1/part",
      Tk = "/v1/finish",
      wk = "/v1/release",
      ik = "/v1/relay",
      Gk = Xk.b,
      Vk = 6e4,
      Yk = 15e3;

    function dk(kk) {
      return Math.ceil(kk / 16384 * 1e3)
    }
  },
  10442: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => fk,
      e: () => Zk
    });
    var Xk = Ck(10447);
    const Sk = 827609666,
      Tk = 2,
      wk = 1,
      ik = 13,
      Gk = 1,
      Vk = 2,
      Yk = 3,
      dk = 4,
      uk = 5,
      Kk = 7,
      Qk = 19,
      Jk = 6,
      Pk = 7,
      xk = 7,
      ck = 1,
      Ak = 2,
      yk = 4,
      Uk = 65535,
      Rk = 10,
      lk = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      pk = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function nk(kk) {
      return Math.max(0, Math.min(Uk, Math.round(kk)))
    }
    class fk {
      constructor(kk) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(kk)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - ik
      }
      writeFrame(kk, ek) {
        this.reserve(Kk);
        const Ck = this.view,
          Xk = this.length;
        Ck.setUint8(Xk, Gk), Ck.setUint32(Xk + 1, this.timeUnits(kk), !0), Ck.setUint16(Xk + 5, nk(100 * ek), !0), this.length += Kk
      }
      writeState(kk, ek) {
        this.reserve(Qk);
        const Ck = this.view,
          Xk = this.length;
        Ck.setUint8(Xk, Vk), Ck.setUint32(Xk + 1, this.timeUnits(kk), !0), Ck.setUint16(Xk + 5, nk(ek.backingWidth), !0), Ck.setUint16(Xk + 7, nk(ek.backingHeight), !0), Ck.setUint16(Xk + 9, nk(ek.cssWidth), !0), Ck.setUint16(Xk + 11, nk(ek.cssHeight), !0), Ck.setUint16(Xk + 13, nk(100 * ek.devicePixelRatio), !0), Ck.setUint8(Xk + 15, lk.indexOf(ek.renderer)), Ck.setUint16(Xk + 16, null === ek.pingMs ? Uk : nk(Math.min(ek.pingMs, Uk - 1)), !0), Ck.setUint8(Xk + 18, (ek.hidden ? 1 : 0) | (7 & ek.qualityLevel) << 1), this.length += Qk
      }
      writeEvent(kk, ek) {
        this.reserve(Jk);
        const Ck = this.length;
        this.view.setUint8(Ck, Yk), this.view.setUint32(Ck + 1, this.timeUnits(kk), !0), this.view.setUint8(Ck + 5, pk.indexOf(ek)), this.length += Jk
      }
      writeActions(kk, ek) {
        this.reserve(Pk);
        const Ck = this.length;
        this.view.setUint8(Ck, dk), this.view.setUint32(Ck + 1, this.timeUnits(kk), !0), this.view.setUint16(Ck + 5, ek, !0), this.length += Pk
      }
      writeKey(kk, ek, Ck, Xk, Sk) {
        this.reserve(xk);
        const Tk = this.length;
        this.view.setUint8(Tk, uk), this.view.setUint32(Tk + 1, this.timeUnits(kk), !0), this.view.setUint8(Tk + 5, ek), this.view.setUint8(Tk + 6, (Ck ? ck : 0) | (Xk ? Ak : 0) | (Sk ? yk : 0)), this.length += xk
      }
      takeChunk(kk) {
        const ek = this.buffer.slice(0, this.length);
        return this.startChunk(kk), ek
      }
      startChunk(kk) {
        this.baseEpochMs = kk, this.view.setUint32(0, Sk, !0), this.view.setUint8(4, Tk), this.view.setFloat64(5, kk, !0), this.length = ik
      }
      timeUnits(kk) {
        return Math.max(0, Math.round((kk - this.baseEpochMs) * Rk))
      }
      reserve(kk) {
        if (this.length + kk <= this.buffer.byteLength) return;
        const ek = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(ek).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = ek, this.view = new DataView(ek)
      }
    }

    function Zk(kk) {
      const ek = new DataView(kk),
        Ck = kk.byteLength < ik ? 0 : ek.getUint8(4);
      if (Ck < wk || Ck > Tk || ek.getUint32(0, !0) !== Sk) throw new Error(`Not a version ${wk}-${Tk} replay telemetry chunk`);
      const nk = ek.getFloat64(5, !0),
        fk = {
          baseEpochMs: nk,
          inputRecorded: Ck >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        Zk = kk => nk + ek.getUint32(kk, !0) / Rk;
      let ak = ik;
      for (; ak < kk.byteLength;) {
        const kk = ek.getUint8(ak);
        if (kk === Gk) fk.frames.push({
          atMs: Zk(ak + 1),
          cpuFrameMs: ek.getUint16(ak + 5, !0) / 100
        }), ak += Kk;
        else if (kk === Vk) {
          var qk;
          const kk = ek.getUint16(ak + 16, !0),
            Ck = ek.getUint8(ak + 18);
          fk.states.push({
            atMs: Zk(ak + 1),
            backingWidth: ek.getUint16(ak + 5, !0),
            backingHeight: ek.getUint16(ak + 7, !0),
            cssWidth: ek.getUint16(ak + 9, !0),
            cssHeight: ek.getUint16(ak + 11, !0),
            devicePixelRatio: ek.getUint16(ak + 13, !0) / 100,
            renderer: null !== (qk = lk[ek.getUint8(ak + 15)]) && void 0 !== qk ? qk : "unknown",
            pingMs: kk === Uk ? null : kk,
            hidden: 1 === (1 & Ck),
            qualityLevel: Ck >> 1 & 7
          }), ak += Qk
        } else if (kk === Yk) {
          var bk;
          fk.events.push({
            atMs: Zk(ak + 1),
            event: null !== (bk = pk[ek.getUint8(ak + 5)]) && void 0 !== bk ? bk : "none"
          }), ak += Jk
        } else if (kk === dk && fk.inputRecorded) fk.actions.push({
          atMs: Zk(ak + 1),
          bits: ek.getUint16(ak + 5, !0)
        }), ak += Pk;
        else {
          if (kk !== uk || !fk.inputRecorded) throw new Error(`Unknown replay telemetry record type ${kk} at byte ${ak}`);
          {
            var rk;
            const kk = ek.getUint8(ak + 6);
            fk.keys.push({
              atMs: Zk(ak + 1),
              code: null !== (rk = Xk.c[ek.getUint8(ak + 5)]) && void 0 !== rk ? rk : Xk.c[0],
              down: 0 !== (kk & ck),
              bound: 0 !== (kk & Ak),
              inPlay: 0 !== (kk & yk)
            }), ak += xk
          }
        }
      }
      return fk
    }
  },
  43447: (kk, ek, Ck) => {
    function Xk() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Sk(kk) {
      return kk instanceof Uint8Array && (!Xk() || !Buffer.isBuffer(kk))
    }

    function Tk(kk) {
      return kk instanceof ArrayBuffer
    }

    function wk(kk) {
      return !!Xk() && Buffer.isBuffer(kk)
    }
    var ik = Ck(43456).b,
      Gk = Ck(43465).d,
      Vk = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    ek.d = function(kk) {
      if (!Sk(kk) && !Tk(kk) && !wk(kk)) throw new TypeError(Vk);
      var ek = !1,
        Ck = !1;
      Sk(kk) ? ek = !0 : Tk(kk) && (Ck = !0, kk = new Uint8Array(kk));
      var Xk, ik, Yk, dk = new Gk(kk),
        uk = dk.maxCompressedLength();
      if (ek ? (Xk = new Uint8Array(uk), Yk = dk.compressToBuffer(Xk)) : Ck ? (Xk = new ArrayBuffer(uk), ik = new Uint8Array(Xk), Yk = dk.compressToBuffer(ik)) : (Xk = Buffer.alloc(uk), Yk = dk.compressToBuffer(Xk)), !Xk.slice) {
        var Kk = new Uint8Array(Array.prototype.slice.call(Xk, 0, Yk));
        if (ek) return Kk;
        if (Ck) return Kk.buffer;
        throw new Error("Not implemented")
      }
      return Xk.slice(0, Yk)
    }
  },
  43465: (kk, ek) => {
    var Ck = new Array(15);

    function Xk(kk, ek) {
      return 506832829 * kk >>> ek
    }

    function Sk(kk, ek) {
      return kk[ek] + (kk[ek + 1] << 8) + (kk[ek + 2] << 16) + (kk[ek + 3] << 24)
    }

    function Tk(kk, ek, Ck) {
      return kk[ek] === kk[Ck] && kk[ek + 1] === kk[Ck + 1] && kk[ek + 2] === kk[Ck + 2] && kk[ek + 3] === kk[Ck + 3]
    }

    function wk(kk, ek, Ck, Xk, Sk) {
      return Ck <= 60 ? (Xk[Sk] = Ck - 1 << 2, Sk += 1) : Ck < 256 ? (Xk[Sk] = 240, Xk[Sk + 1] = Ck - 1, Sk += 2) : (Xk[Sk] = 244, Xk[Sk + 1] = Ck - 1 & 255, Xk[Sk + 2] = Ck - 1 >>> 8, Sk += 3),
        function(kk, ek, Ck, Xk, Sk) {
          var Tk;
          for (Tk = 0; Tk < Sk; Tk++) Ck[Xk + Tk] = kk[ek + Tk]
        }(kk, ek, Xk, Sk, Ck), Sk + Ck
    }

    function ik(kk, ek, Ck, Xk) {
      return Xk < 12 && Ck < 2048 ? (kk[ek] = 1 + (Xk - 4 << 2) + (Ck >>> 8 << 5), kk[ek + 1] = 255 & Ck, ek + 2) : (kk[ek] = 2 + (Xk - 1 << 2), kk[ek + 1] = 255 & Ck, kk[ek + 2] = Ck >>> 8, ek + 3)
    }

    function Gk(kk, ek, Ck, Xk) {
      for (; Xk >= 68;) ek = ik(kk, ek, Ck, 64), Xk -= 64;
      return Xk > 64 && (ek = ik(kk, ek, Ck, 60), Xk -= 60), ik(kk, ek, Ck, Xk)
    }

    function Vk(kk, ek, ik, Vk, Yk) {
      for (var dk = 1; 1 << dk <= ik && dk <= 14;) dk += 1;
      var uk = 32 - (dk -= 1);
      "undefined" === typeof Ck[dk] && (Ck[dk] = new Uint16Array(1 << dk));
      var Kk, Qk = Ck[dk];
      for (Kk = 0; Kk < Qk.length; Kk++) Qk[Kk] = 0;
      var Jk, Pk, xk, ck, Ak, yk, Uk, Rk, lk, pk, nk = ek + ik,
        fk = ek,
        Zk = ek,
        ak = !0;
      if (ik >= 15)
        for (Jk = nk - 15, xk = Xk(Sk(kk, ek += 1), uk); ak;) {
          yk = 32, ck = ek;
          do {
            if (Pk = xk, Uk = yk >>> 5, yk += 1, ck = (ek = ck) + Uk, ek > Jk) {
              ak = !1;
              break
            }
            xk = Xk(Sk(kk, ck), uk), Ak = fk + Qk[Pk], Qk[Pk] = ek - fk
          } while (!Tk(kk, ek, Ak));
          if (!ak) break;
          Yk = wk(kk, Zk, ek - Zk, Vk, Yk);
          do {
            for (Rk = ek, lk = 4; ek + lk < nk && kk[ek + lk] === kk[Ak + lk];) lk += 1;
            if (ek += lk, Yk = Gk(Vk, Yk, Rk - Ak, lk), Zk = ek, ek >= Jk) {
              ak = !1;
              break
            }
            Qk[Xk(Sk(kk, ek - 1), uk)] = ek - 1 - fk, Ak = fk + Qk[pk = Xk(Sk(kk, ek), uk)], Qk[pk] = ek - fk
          } while (Tk(kk, ek, Ak));
          if (!ak) break;
          xk = Xk(Sk(kk, ek += 1), uk)
        }
      return Zk < nk && (Yk = wk(kk, Zk, nk - Zk, Vk, Yk)), Yk
    }

    function Yk(kk) {
      this.array = kk
    }
    Yk.prototype.maxCompressedLength = function() {
      var kk = this.array.length;
      return 32 + kk + Math.floor(kk / 6)
    }, Yk.prototype.compressToBuffer = function(kk) {
      var ek, Ck = this.array,
        Xk = Ck.length,
        Sk = 0,
        Tk = 0;
      for (Tk = function(kk, ek, Ck) {
          do {
            ek[Ck] = 127 & kk, (kk >>>= 7) > 0 && (ek[Ck] += 128), Ck += 1
          } while (kk > 0);
          return Ck
        }(Xk, kk, Tk); Sk < Xk;) Tk = Vk(Ck, Sk, ek = Math.min(Xk - Sk, 65536), kk, Tk), Sk += ek;
      return Tk
    }, ek.d = Yk
  },
  43456: (kk, ek) => {
    var Ck = [0, 255, 65535, 16777215, 4294967295];

    function Xk(kk, ek, Ck, Xk, Sk) {
      var Tk;
      for (Tk = 0; Tk < Sk; Tk++) Ck[Xk + Tk] = kk[ek + Tk]
    }

    function Sk(kk, ek, Ck, Xk) {
      var Sk;
      for (Sk = 0; Sk < Xk; Sk++) kk[ek + Sk] = kk[ek - Ck + Sk]
    }

    function Tk(kk) {
      this.array = kk, this.pos = 0
    }
    Tk.prototype.readUncompressedLength = function() {
      for (var kk, ek, Ck = 0, Xk = 0; Xk < 32 && this.pos < this.array.length;) {
        if (kk = this.array[this.pos], this.pos += 1, (ek = 127 & kk) << Xk >>> Xk !== ek) return -1;
        if (Ck |= ek << Xk, kk < 128) return Ck;
        Xk += 7
      }
      return -1
    }, Tk.prototype.uncompressToBuffer = function(kk) {
      for (var ek, Tk, wk, ik, Gk = this.array, Vk = Gk.length, Yk = this.pos, dk = 0; Yk < Gk.length;)
        if (ek = Gk[Yk], Yk += 1, 0 === (3 & ek)) {
          if ((Tk = 1 + (ek >>> 2)) > 60) {
            if (Yk + 3 >= Vk) return !1;
            wk = Tk - 60, Tk = 1 + ((Tk = Gk[Yk] + (Gk[Yk + 1] << 8) + (Gk[Yk + 2] << 16) + (Gk[Yk + 3] << 24)) & Ck[wk]), Yk += wk
          }
          if (Yk + Tk > Vk) return !1;
          Xk(Gk, Yk, kk, dk, Tk), Yk += Tk, dk += Tk
        } else {
          switch (3 & ek) {
            case 1:
              Tk = 4 + (ek >>> 2 & 7), ik = Gk[Yk] + (ek >>> 5 << 8), Yk += 1;
              break;
            case 2:
              if (Yk + 1 >= Vk) return !1;
              Tk = 1 + (ek >>> 2), ik = Gk[Yk] + (Gk[Yk + 1] << 8), Yk += 2;
              break;
            case 3:
              if (Yk + 3 >= Vk) return !1;
              Tk = 1 + (ek >>> 2), ik = Gk[Yk] + (Gk[Yk + 1] << 8) + (Gk[Yk + 2] << 16) + (Gk[Yk + 3] << 24), Yk += 4
          }
          if (0 === ik || ik > dk) return !1;
          Sk(kk, dk, ik, Tk), dk += Tk
        } return !0
    }, ek.b = Tk
  },
  42245: kk => {
    kk.exports = function(kk, ek, Ck, Xk) {
      var Sk = self || window;
      try {
        try {
          var Tk;
          try {
            Tk = new Sk.Blob([kk])
          } catch (Vk) {
            (Tk = new(Sk.BlobBuilder || Sk.WebKitBlobBuilder || Sk.MozBlobBuilder || Sk.MSBlobBuilder)).append(kk), Tk = Tk.getBlob()
          }
          var wk = Sk.URL || Sk.webkitURL,
            ik = wk.createObjectURL(Tk),
            Gk = new Sk[ek](ik, Ck);
          return wk.revokeObjectURL(ik), Gk
        } catch (Vk) {
          return new Sk[ek]("data:application/javascript,".concat(encodeURIComponent(kk)), Ck)
        }
      } catch (Vk) {
        if (!Xk) throw Error("Inline worker is not supported");
        return new Sk[ek](Xk, Ck)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);