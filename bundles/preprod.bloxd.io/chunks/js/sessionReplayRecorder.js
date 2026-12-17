export const id = 76;
export const ids = [76];
export const modules = {
  42469: (OO, DO, MO) => {
    function TO() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function SO(OO) {
      return OO instanceof Uint8Array && (!TO() || !Buffer.isBuffer(OO))
    }

    function HO(OO) {
      return OO instanceof ArrayBuffer
    }

    function IO(OO) {
      return !!TO() && Buffer.isBuffer(OO)
    }
    var uO = MO(42473).c,
      kO = MO(42477).c,
      aO = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    DO.e = function(OO) {
      if (!SO(OO) && !HO(OO) && !IO(OO)) throw new TypeError(aO);
      var DO = !1,
        MO = !1;
      SO(OO) ? DO = !0 : HO(OO) && (MO = !0, OO = new Uint8Array(OO));
      var TO, uO, QO, LO = new kO(OO),
        gO = LO.maxCompressedLength();
      if (DO ? (TO = new Uint8Array(gO), QO = LO.compressToBuffer(TO)) : MO ? (TO = new ArrayBuffer(gO), uO = new Uint8Array(TO), QO = LO.compressToBuffer(uO)) : (TO = Buffer.alloc(gO), QO = LO.compressToBuffer(TO)), !TO.slice) {
        var zO = new Uint8Array(Array.prototype.slice.call(TO, 0, QO));
        if (DO) return zO;
        if (MO) return zO.buffer;
        throw new Error("Not implemented")
      }
      return TO.slice(0, QO)
    }
  },
  42477: (OO, DO) => {
    var MO = new Array(15);

    function TO(OO, DO) {
      return 506832829 * OO >>> DO
    }

    function SO(OO, DO) {
      return OO[DO] + (OO[DO + 1] << 8) + (OO[DO + 2] << 16) + (OO[DO + 3] << 24)
    }

    function HO(OO, DO, MO) {
      return OO[DO] === OO[MO] && OO[DO + 1] === OO[MO + 1] && OO[DO + 2] === OO[MO + 2] && OO[DO + 3] === OO[MO + 3]
    }

    function IO(OO, DO, MO, TO, SO) {
      return MO <= 60 ? (TO[SO] = MO - 1 << 2, SO += 1) : MO < 256 ? (TO[SO] = 240, TO[SO + 1] = MO - 1, SO += 2) : (TO[SO] = 244, TO[SO + 1] = MO - 1 & 255, TO[SO + 2] = MO - 1 >>> 8, SO += 3),
        function(OO, DO, MO, TO, SO) {
          var HO;
          for (HO = 0; HO < SO; HO++) MO[TO + HO] = OO[DO + HO]
        }(OO, DO, TO, SO, MO), SO + MO
    }

    function uO(OO, DO, MO, TO) {
      return TO < 12 && MO < 2048 ? (OO[DO] = 1 + (TO - 4 << 2) + (MO >>> 8 << 5), OO[DO + 1] = 255 & MO, DO + 2) : (OO[DO] = 2 + (TO - 1 << 2), OO[DO + 1] = 255 & MO, OO[DO + 2] = MO >>> 8, DO + 3)
    }

    function kO(OO, DO, MO, TO) {
      for (; TO >= 68;) DO = uO(OO, DO, MO, 64), TO -= 64;
      return TO > 64 && (DO = uO(OO, DO, MO, 60), TO -= 60), uO(OO, DO, MO, TO)
    }

    function aO(OO, DO, uO, aO, QO) {
      for (var LO = 1; 1 << LO <= uO && LO <= 14;) LO += 1;
      var gO = 32 - (LO -= 1);
      "undefined" === typeof MO[LO] && (MO[LO] = new Uint16Array(1 << LO));
      var zO, EO = MO[LO];
      for (zO = 0; zO < EO.length; zO++) EO[zO] = 0;
      var PO, xO, XO, pO, wO, CO, ZO, KO, UO, sO, AO = DO + uO,
        RO = DO,
        jO = DO,
        eO = !0;
      if (uO >= 15)
        for (PO = AO - 15, XO = TO(SO(OO, DO += 1), gO); eO;) {
          CO = 32, pO = DO;
          do {
            if (xO = XO, ZO = CO >>> 5, CO += 1, pO = (DO = pO) + ZO, DO > PO) {
              eO = !1;
              break
            }
            XO = TO(SO(OO, pO), gO), wO = RO + EO[xO], EO[xO] = DO - RO
          } while (!HO(OO, DO, wO));
          if (!eO) break;
          QO = IO(OO, jO, DO - jO, aO, QO);
          do {
            for (KO = DO, UO = 4; DO + UO < AO && OO[DO + UO] === OO[wO + UO];) UO += 1;
            if (DO += UO, QO = kO(aO, QO, KO - wO, UO), jO = DO, DO >= PO) {
              eO = !1;
              break
            }
            EO[TO(SO(OO, DO - 1), gO)] = DO - 1 - RO, wO = RO + EO[sO = TO(SO(OO, DO), gO)], EO[sO] = DO - RO
          } while (HO(OO, DO, wO));
          if (!eO) break;
          XO = TO(SO(OO, DO += 1), gO)
        }
      return jO < AO && (QO = IO(OO, jO, AO - jO, aO, QO)), QO
    }

    function QO(OO) {
      this.array = OO
    }
    QO.prototype.maxCompressedLength = function() {
      var OO = this.array.length;
      return 32 + OO + Math.floor(OO / 6)
    }, QO.prototype.compressToBuffer = function(OO) {
      var DO, MO = this.array,
        TO = MO.length,
        SO = 0,
        HO = 0;
      for (HO = function(OO, DO, MO) {
          do {
            DO[MO] = 127 & OO, (OO >>>= 7) > 0 && (DO[MO] += 128), MO += 1
          } while (OO > 0);
          return MO
        }(TO, OO, HO); SO < TO;) HO = aO(MO, SO, DO = Math.min(TO - SO, 65536), OO, HO), SO += DO;
      return HO
    }, DO.c = QO
  },
  42473: (OO, DO) => {
    var MO = [0, 255, 65535, 16777215, 4294967295];

    function TO(OO, DO, MO, TO, SO) {
      var HO;
      for (HO = 0; HO < SO; HO++) MO[TO + HO] = OO[DO + HO]
    }

    function SO(OO, DO, MO, TO) {
      var SO;
      for (SO = 0; SO < TO; SO++) OO[DO + SO] = OO[DO - MO + SO]
    }

    function HO(OO) {
      this.array = OO, this.pos = 0
    }
    HO.prototype.readUncompressedLength = function() {
      for (var OO, DO, MO = 0, TO = 0; TO < 32 && this.pos < this.array.length;) {
        if (OO = this.array[this.pos], this.pos += 1, (DO = 127 & OO) << TO >>> TO !== DO) return -1;
        if (MO |= DO << TO, OO < 128) return MO;
        TO += 7
      }
      return -1
    }, HO.prototype.uncompressToBuffer = function(OO) {
      for (var DO, HO, IO, uO, kO = this.array, aO = kO.length, QO = this.pos, LO = 0; QO < kO.length;)
        if (DO = kO[QO], QO += 1, 0 === (3 & DO)) {
          if ((HO = 1 + (DO >>> 2)) > 60) {
            if (QO + 3 >= aO) return !1;
            IO = HO - 60, HO = 1 + ((HO = kO[QO] + (kO[QO + 1] << 8) + (kO[QO + 2] << 16) + (kO[QO + 3] << 24)) & MO[IO]), QO += IO
          }
          if (QO + HO > aO) return !1;
          TO(kO, QO, OO, LO, HO), QO += HO, LO += HO
        } else {
          switch (3 & DO) {
            case 1:
              HO = 4 + (DO >>> 2 & 7), uO = kO[QO] + (DO >>> 5 << 8), QO += 1;
              break;
            case 2:
              if (QO + 1 >= aO) return !1;
              HO = 1 + (DO >>> 2), uO = kO[QO] + (kO[QO + 1] << 8), QO += 2;
              break;
            case 3:
              if (QO + 3 >= aO) return !1;
              HO = 1 + (DO >>> 2), uO = kO[QO] + (kO[QO + 1] << 8) + (kO[QO + 2] << 16) + (kO[QO + 3] << 24), QO += 4
          }
          if (0 === uO || uO > LO) return !1;
          SO(OO, LO, uO, HO), LO += HO
        } return !0
    }, DO.c = HO
  },
  42463: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      SessionReplayRecorder: () => aM
    });
    const TO = {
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
      SO = {
        ...TO,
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
      HO = {
        desktop: TO,
        mobile: {
          ...SO,
          maxFps: 5
        },
        tablet: SO
      };
    var IO = MO(5573),
      uO = MO(1785),
      kO = MO(18),
      aO = MO(38715);
    const QO = [2, 4, 9, 3],
      LO = IO.f,
      gO = [LO.MouseInteraction, LO.MouseMove, LO.TouchMove],
      zO = [LO.MouseMove, LO.MouseInteraction, LO.Scroll, LO.ViewportResize, LO.Input, LO.TouchMove, LO.MediaInteraction, LO.Drag],
      EO = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function PO(OO) {
      if ("object" !== typeof OO || null === OO || Array.isArray(OO)) return !1;
      const DO = OO.timestamp;
      return "number" === typeof DO && DO > 0 && DO <= 864e13
    }

    function xO(OO) {
      var DO;
      return OO.type === IO.b.IncrementalSnapshot ? null === (DO = OO.data) || void 0 === DO ? void 0 : DO.source : void 0
    }
    class XO {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(OO) {
        this.eventCount++;
        const DO = xO(OO);
        this.timestamps.push(OO.timestamp), this.active.push(function(OO) {
          var DO;
          return zO.includes(xO(OO)) || OO.type === IO.b.Custom && (null === (DO = OO.data) || void 0 === DO ? void 0 : DO.tag) === IO.p.active
        }(OO));
        const MO = function(OO) {
          var DO;
          const MO = OO.data;
          if (OO.type === IO.b.Custom && "$json_ld" === (null === MO || void 0 === MO ? void 0 : MO.tag)) return;
          const TO = "string" === typeof(null === MO || void 0 === MO ? void 0 : MO.href) ? MO.href.trim() : void 0,
            SO = "string" === typeof(null === MO || void 0 === MO || null === (DO = MO.payload) || void 0 === DO ? void 0 : DO.href) ? MO.payload.href.trim() : void 0;
          return TO || SO || void 0
        }(OO);
        MO && this.addUrl(MO), DO === LO.MouseInteraction && QO.includes(OO.data.type) && this.clickCount++, DO === LO.Input && this.keypressCount++, gO.includes(DO) && this.mouseActivityCount++;
        const TO = OO.data;
        if (OO.type === IO.b.Plugin && "rrweb/console@1" === (null === TO || void 0 === TO ? void 0 : TO.plugin)) {
          var SO;
          const OO = EO.get(null === (SO = TO.payload) || void 0 === SO ? void 0 : SO.level);
          "warn" === OO ? this.consoleWarnCount++ : "error" === OO ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(OO) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: OO,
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
      addUrl(OO) {
        const DO = OO.slice(0, aO.l);
        this.firstUrl ??= DO, this.urls.size < aO.j && !this.urls.has(DO) && this.urlsLength + DO.length <= aO.i && (this.urls.add(DO), this.urlsLength += DO.length)
      }
      activeMs() {
        var OO;
        const DO = this.timestamps.map(((OO, DO) => DO)).sort(((OO, DO) => this.timestamps[OO] - this.timestamps[DO]));
        let MO = 0,
          TO = null,
          SO = 0;
        for (const IO of DO) {
          const OO = this.timestamps[IO],
            DO = this.active[IO],
            uO = !TO || DO && !TO.isActive || TO.isActive && SO + 5e3 < OO;
          var HO;
          if (SO = DO ? OO : SO, uO) null !== (HO = TO) && void 0 !== HO && HO.isActive && (MO += Math.max(1, TO.end - TO.start)), TO = {
            start: OO,
            end: OO,
            isActive: DO
          };
          else TO.end = OO
        }
        return null !== (OO = TO) && void 0 !== OO && OO.isActive && (MO += Math.max(1, TO.end - TO.start)), Math.floor(MO)
      }
    }
    const pO = aO.f / 3;
    class wO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = OO, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new XO, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(OO) {
        const DO = OO.events.filter(PO),
          MO = DO.map((DO => JSON.stringify([OO.windowId, DO]) + "\n"));
        if (0 === MO.length) return [];
        const TO = [],
          SO = MO.reduce(((OO, DO) => OO + DO.length), 0);
        !this.isEmpty && this.chars + SO > this.chunkChars && TO.push(this.finish());
        let HO = !1;
        return DO.forEach(((OO, DO) => {
          const SO = MO[DO];
          !this.isEmpty && this.chars + SO.length > this.chunkChars && (TO.push(this.finish()), HO = !1), HO || (this.counter.addMessage(), HO = !0), this.counter.addEvent(OO), this.lines.push(SO), this.chars += SO.length, this.startMs = Math.min(this.startMs, OO.timestamp), this.endMs = Math.max(this.endMs, OO.timestamp), this.holdsSnapshot ||= OO.type === IO.b.FullSnapshot || OO.type === IO.b.Meta
        })), TO.filter((OO => null !== OO))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: OO,
          endMs: DO,
          counter: MO,
          holdsSnapshot: TO,
          chunkIndex: SO,
          tailedChars: HO
        } = this, IO = {
          text: this.lines.join(""),
          startMs: OO,
          endMs: DO,
          counter: MO,
          holdsSnapshot: TO,
          chunkIndex: SO,
          tailedChars: HO
        };
        return this.reset(), IO
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > pO) return null;
        const OO = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, OO
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new XO, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function CO(OO) {
      let {
        text: DO
      } = OO;
      return DO.length <= pO
    }

    function ZO(OO) {
      const {
        text: DO,
        startMs: MO,
        endMs: TO,
        counter: SO,
        chunkIndex: HO,
        tailedChars: IO
      } = OO;
      return IO !== DO.length && CO(OO) ? {
        chunkIndex: HO,
        fromChar: IO,
        text: DO.slice(IO),
        startMs: MO,
        endMs: TO,
        summary: SO.finish(0)
      } : null
    }

    function KO(OO, DO) {
      let {
        startMs: MO,
        endMs: TO,
        counter: SO,
        holdsSnapshot: HO
      } = OO, {
        bytes: IO,
        inflatedBytes: uO
      } = DO;
      return IO.byteLength > aO.b || uO > aO.f ? (console.warn(`Session replay: dropped a ${uO}-byte page recording chunk, over the size limits`), null) : {
        bytes: IO,
        startMs: MO,
        endMs: TO,
        summary: SO.finish(uO),
        holdsSnapshot: HO
      }
    }
    var UO = MO(42465);
    class sO {
      constructor(OO, DO, MO, TO, SO) {
        this.uploader = OO, this.timing = DO, this.journal = MO, this.packer = TO, this.exit = SO, this.writer = new wO, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(OO) {
        this.pack(this.writer.add(OO)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const DO = this.journal;
        null === DO || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const OO = this.writer.takeTail();
          null !== OO && DO.domTail(OO)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const OO = this.writer.finish();
        this.pack(null === OO ? [] : [OO])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const OO = this.packing[this.packing.length - 1];
        return void 0 !== OO ? new Promise((DO => {
          const MO = OO.onQueued;
          OO.onQueued = () => {
            null === MO || void 0 === MO || MO(), DO()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(OO) {
        const DO = OO.filter((OO => {
            const DO = function(OO) {
              let {
                text: DO
              } = OO;
              return DO.length <= aO.f || (console.warn(`Session replay: dropped a page recording chunk of ${DO.length} characters, over the size limits`), !1)
            }(OO);
            var MO;
            DO || (null === (MO = this.journal) || void 0 === MO || MO.domTailDropped(OO.chunkIndex));
            return DO
          })),
          MO = this.journalWorks() && DO.every((OO => CO(OO))) && this.packing.every((OO => OO.journalled));
        if (this.timing.packsNow(MO)) {
          for (const OO of DO) this.packing.push({
            text: OO,
            packed: null,
            journalled: this.tailHolds(OO)
          });
          for (const OO of [...this.packing]) this.packHere(OO);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const TO of DO) {
          const OO = null === this.journal ? null : ZO(TO);
          null !== OO && this.journal.domTail(OO);
          const DO = {
            text: TO,
            packed: null,
            journalled: this.tailHolds(TO)
          };
          this.packing.push(DO), this.packer.pack(TO.text).then((OO => {
            DO.packed = OO, this.queuePacked()
          }), (() => {
            this.packHere(DO), this.queuePacked()
          }))
        }
      }
      packHere(OO) {
        const DO = this.packing.indexOf(OO);
        if (!(DO < 0)) try {
          OO.packed ??= (0, UO.c)(OO.text.text)
        } catch (SO) {
          var MO, TO;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", SO), this.packing.splice(DO, 1), null === (MO = this.journal) || void 0 === MO || MO.domTailDropped(OO.text.chunkIndex), null === (TO = OO.onQueued) || void 0 === TO || TO.call(OO)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(OO) {
        return this.journalWorks() && CO(OO)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: OO,
            packed: DO,
            onQueued: MO
          } = this.packing.shift();
          this.enqueue(OO.chunkIndex, KO(OO, DO)), null === MO || void 0 === MO || MO()
        }
      }
      enqueue(OO, DO) {
        var MO, TO;
        if (null === DO) return void(null === (TO = this.journal) || void 0 === TO || TO.domTailDropped(OO));
        const {
          startMs: SO,
          endMs: HO,
          summary: IO,
          holdsSnapshot: uO
        } = DO, kO = DO.bytes.buffer, aO = {
          startMs: SO,
          endMs: HO,
          byteLength: kO.byteLength,
          summary: IO
        }, QO = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: kO,
          meta: {
            type: "dom",
            chunk: aO
          },
          dropLast: uO
        };
        if (null !== (MO = this.exit) && void 0 !== MO && MO.takes(kO.byteLength)) return void this.exit.send(QO, OO);
        const LO = this.uploader.enqueue(QO);
        var gO, zO;
        null === LO ? null === (gO = this.journal) || void 0 === gO || gO.domTailDropped(OO) : null === (zO = this.journal) || void 0 === zO || zO.domQueued(LO, kO, aO, OO)
      }
    }
    var AO = MO(42483),
      RO = MO(42501),
      jO = MO(6120),
      eO = MO(42485),
      yO = MO(9499),
      iO = MO(42493),
      YO = MO(42509),
      WO = MO(42514),
      fO = MO(42519);

    function NO() {
      return (0, iO.b)().manifestUrl
    }
    const lO = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class dO {
      constructor(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = DO, this.sendEnabled = MO, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...lO,
          ...TO
        };
        const SO = Math.round((0, eO.b)());
        this.manifest = {
          recordingId: OO,
          startedAtMs: SO,
          endedAtMs: SO,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(OO, DO, MO) {
        const TO = {
            sequence: OO,
            ...DO,
            startMs: Math.round(DO.startMs),
            endMs: Math.round(DO.endMs),
            ...null === MO ? {} : {
              parts: MO
            }
          },
          SO = this.manifest.videoSegments.findIndex((DO => DO.sequence === OO)); - 1 === SO ? this.manifest.videoSegments.push(TO) : this.manifest.videoSegments[SO] = TO, this.sendSoon()
      }
      setStill(OO, DO) {
        var MO, TO;
        OO > (null !== (MO = null === (TO = this.manifest.still) || void 0 === TO ? void 0 : TO.atMs) && void 0 !== MO ? MO : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(OO),
          sequence: DO
        }, this.sendSoon())
      }
      addTelemetrySegment(OO, DO, MO) {
        this.manifest.telemetrySegments.push({
          sequence: OO,
          startMs: Math.round(DO),
          endMs: Math.round(MO)
        }), this.sendSoon()
      }
      addDomSegment(OO) {
        this.pendingDom.add(OO), this.sendSoon(2e3)
      }
      addCreatorGrant(OO, DO) {
        this.creatorGrants.set(OO, DO)
      }
      gameJoined(OO) {
        this.gameLeft(), this.manifest.games.push({
          ...OO,
          joinedAtMs: Math.round((0, eO.b)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(OO) {
        const DO = this.manifest.games.at(-1);
        return !(!DO || (null === OO ? null !== DO.leftAtMs : DO.gameNameWithVariation !== OO)) && (DO.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(OO) {
        const DO = this.manifest.games.at(-1);
        DO && null === DO.leftAtMs && (DO[OO] = !0)
      }
      updateCurrentStay(OO) {
        var DO, MO, TO;
        const SO = this.manifest.games.at(-1);
        if (!SO || null !== SO.leftAtMs) return !1;
        const HO = (0, yO.o)(SO.furthestStep, OO.furthestStep),
          IO = Math.max(null !== (DO = SO.unboundKeyPresses) && void 0 !== DO ? DO : 0, null !== (MO = OO.unboundKeyPresses) && void 0 !== MO ? MO : 0);
        return (HO !== SO.furthestStep || IO !== (null !== (TO = SO.unboundKeyPresses) && void 0 !== TO ? TO : 0)) && (void 0 !== HO && (SO.furthestStep = HO), IO > 0 && (SO.unboundKeyPresses = IO), !0)
      }
      gameLeft() {
        const OO = this.manifest.games.at(-1);
        OO && null === OO.leftAtMs && (OO.leftAtMs = Math.round((0, eO.b)()))
      }
      sendSoon() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(OO, (() => []))
      }
      sendShortly(OO) {
        this.schedule(1e3, OO)
      }
      send() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var DO;
        if (this.sending) return void(this.queuedSend = qO(null !== (DO = this.queuedSend) && void 0 !== DO ? DO : [], OO));
        const MO = this.prepareSend(OO);
        null !== MO && (this.sending = !0, this.postInTurn(MO).then((OO => {
          this.sending = !1, this.retries = "retryLater" === OO ? this.retries + 1 : 0;
          const DO = this.queuedSend;
          null !== DO ? (this.queuedSend = null, this.send(DO)) : "retryLater" === OO && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: MO
          }
          of null !== (DO = this.prepareSend(OO)) && void 0 !== DO ? DO : []) {
          var DO;
          YO.f.sendBeacon(NO(), JSON.stringify(MO)) || (0, WO.e)(NO(), MO)
        }
      }
      async postInTurn(OO) {
        for (const {
            request: DO,
            items: MO
          }
          of OO) {
          const OO = await (0, WO.e)(NO(), DO);
          if ("retryLater" === OO) return OO;
          for (const DO of MO) DO.ack("uploaded" === OO);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(OO, DO) {
        const MO = Date.now() + OO;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= MO) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const TO = setTimeout((() => {
          this.send(DO())
        }), OO);
        this.sendTimer = {
          timer: TO,
          dueMs: MO
        }
      }
      prepareSend(OO) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, eO.b)());
        const DO = this.pendingItems(OO);
        return this.options.onSend({
          ...this.manifest,
          games: DO.flatMap((OO => "games" === OO.list ? [OO.value] : []))
        }), (0, fO.b)(this.requestBase(this.manifest.endedAtMs), DO)
      }
      requestBase(OO) {
        const {
          recordingId: DO,
          startedAtMs: MO,
          still: TO
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: DO,
            startedAtMs: MO,
            endedAtMs: OO,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === TO ? {} : {
              still: TO
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(OO) {
        const DO = [];
        for (const TO of this.creatorGrants.values()) this.ackedGrants.has(TO) || DO.push({
          list: "creatorGrants",
          value: TO,
          ack: () => {
            this.ackedGrants.add(TO)
          }
        });
        for (const TO of this.manifest.games) {
          const OO = JSON.stringify(TO);
          this.ackedGames.get(TO) !== OO && DO.push({
            list: "games",
            value: {
              ...TO
            },
            ack: () => {
              this.ackedGames.set(TO, OO)
            }
          })
        }
        for (const TO of this.manifest.videoSegments) this.ackedVideo.get(TO.sequence) !== TO && DO.push({
          list: "videoSegments",
          value: TO,
          ack: OO => {
            this.ackedVideo.set(TO.sequence, TO), OO && this.options.onListed({
              list: "videoSegments",
              value: TO
            })
          }
        });
        const MO = new Set;
        for (const TO of this.manifest.telemetrySegments) MO.add(TO.sequence), this.ackedTelemetry.has(TO) || DO.push({
          list: "telemetrySegments",
          value: TO,
          ack: OO => {
            this.ackedTelemetry.add(TO), OO && this.options.onListed({
              list: "telemetrySegments",
              value: TO
            })
          }
        });
        for (const TO of this.pendingDom) DO.push({
          list: "domSegments",
          value: TO,
          ack: OO => {
            this.pendingDom.delete(TO), OO && this.options.onListed({
              list: "domSegments",
              value: TO
            })
          }
        });
        for (const TO of qO([], OO)) MO.has(TO.sequence) || DO.push({
          list: "telemetrySegments",
          value: TO,
          ack: () => {}
        });
        return DO
      }
    }

    function qO(OO, DO) {
      const MO = [...OO];
      for (const TO of DO) MO.some((OO => OO.sequence === TO.sequence)) || MO.push({
        sequence: TO.sequence,
        startMs: Math.round(TO.startMs),
        endMs: Math.round(TO.endMs)
      });
      return MO
    }
    class hO {
      constructor(OO, DO, MO, TO) {
        this.manifest = OO, this.uploader = DO, this.journal = MO, this.leaving = TO
      }
      takes(OO) {
        return this.leaving() && OO <= RO.b
      }
      send(OO, DO) {
        var MO;
        const TO = this.uploader.takeSequence("dom"),
          {
            chunk: SO
          } = OO.meta;
        null === (MO = this.journal) || void 0 === MO || MO.domQueued(TO, OO.bytes, SO, DO);
        const HO = this.manifest.requestBase(Math.max(Math.round((0, eO.b)()), SO.endMs)),
          IO = {
            ...HO,
            manifest: {
              ...HO.manifest,
              domSegments: [{
                sequence: TO,
                ...SO
              }]
            },
            domChunks: [(0, jO.h)(new Uint8Array(OO.bytes))]
          };
        (0, WO.e)(NO(), IO).then((DO => {
          var MO;
          "uploaded" === DO ? null === (MO = this.journal) || void 0 === MO || MO.domSettled(TO) : this.uploader.enqueue({
            ...OO,
            sequence: TO
          })
        }))
      }
    }
    var rO = MO(5649),
      cO = MO(96),
      JO = MO(102),
      BO = MO(27),
      mO = MO(7260);
    const FO = {
      logStats: !1
    };

    function tO(OO) {
      const DO = BO.g.getItem(OO);
      return "number" === typeof DO && Number.isFinite(DO) ? DO : null
    }

    function oO(OO, DO, MO, TO) {
      const SO = BO.g.getItem(OO);
      return SO === DO ? [(0, cO.getOperatingSystem)()] : SO === MO ? [] : TO
    }

    function vO(OO) {
      const DO = BO.g.getItem("replayGrab");
      return "stream" === DO ? [(0, rO.e)()] : "videoFrame" === DO || "bitmap" === DO ? [] : OO
    }
    var VO = MO(38713),
      bO = MO(1520),
      GO = MO(42522),
      nO = MO(42527);

    function OD(OO) {
      return `replayJoiner/${OO}`
    }
    class DD {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YO.f;
        this.baseUrl = OO, this.keepalive = DO
      }
      postPart(OO, DO) {
        const MO = (0, GO.g)(OO, DO),
          TO = VO.q + (0, VO.v)(MO.size);
        return this.post(VO.h, MO, MO.size, TO, OO.sequence)
      }
      finish(OO) {
        const DO = JSON.stringify(OO);
        return this.post(VO.d, DO, (0, YO.i)(DO), 2 * VO.q, OO.sequence)
      }
      release(OO) {
        return !this.keepalive.isInFlight(OD(OO.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${VO.p}`, JSON.stringify(OO))
      }
      async post(OO, DO, MO, TO, SO) {
        const HO = `${this.baseUrl}${OO}`,
          IO = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: DO,
            signal: (0, bO.A)(TO)
          },
          uO = MO <= YO.c ? await this.keepalive.fetch(HO, IO, MO, OD(SO)) : await fetch(HO, IO);
        if (!uO.ok) throw new nO.d(`Part joiner ${OO} failed with ${uO.status}`, uO.status);
        return await uO.json()
      }
    }

    function MD(OO) {
      return {
        releaseUrl: `${OO.url}${VO.p}`,
        token: OO.token,
        relay: {
          url: `${OO.url}${VO.l}`,
          maxBytes: VO.g
        }
      }
    }
    var TD = MO(7270);

    function SD(OO) {
      return {
        ...OO,
        videoSegments: [],
        telemetrySegments: [],
        games: OO.games.map((OO => ({
          ...OO
        })))
      }
    }
    class HD {
      constructor(OO, DO, MO, TO) {
        var SO;
        this.journal = OO, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: DO.recordingId,
          uploadToken: DO.uploadToken,
          expiresAtMs: DO.expiresAtMs,
          nextVideoSequence: 0,
          manifest: SD(MO),
          endpoints: TO,
          lateUploadUntilMs: DO.expiresAtMs + RO.d,
          ...void 0 === DO.partJoiner ? {} : {
            partJoiner: MD(DO.partJoiner)
          }
        }, null === (SO = navigator.locks) || void 0 === SO || SO.request((0, TD.q)(DO.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(OO) {
        this.record.manifest = SD(OO), this.putRecording()
      }
      videoQueued(OO, DO) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, DO + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), OO, DO)
      }
      videoPartLanded(OO, DO, MO) {
        this.landedVideo.set(OO, {
          segmentId: OO,
          ...DO
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: OO,
          ...DO
        }, MO)
      }
      telemetryQueued(OO, DO, MO, TO) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: OO,
          startMs: MO,
          endMs: TO,
          bytes: DO
        })
      }
      videoUploaded(OO) {
        this.journal.removeVideoChunks(this.record.recordingId, OO)
      }
      videoSettled(OO) {
        this.landedVideo.delete(OO), this.journal.removeVideo(this.record.recordingId, OO)
      }
      telemetryLanded(OO, DO, MO, TO) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: OO,
          startMs: MO,
          endMs: TO,
          bytes: DO,
          landed: !0
        })
      }
      telemetrySettled(OO) {
        this.journal.removeTelemetry(this.record.recordingId, OO)
      }
      domQueued(OO, DO, MO, TO) {
        var SO;
        this.record.nextDomSequence = Math.max(null !== (SO = this.record.nextDomSequence) && void 0 !== SO ? SO : 0, OO + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: OO,
          chunk: MO,
          bytes: DO
        }, TO)
      }
      domTail(OO) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...OO
        })
      }
      domTailDropped(OO) {
        this.journal.removeDomTail(this.record.recordingId, OO)
      }
      domLanded(OO, DO) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: OO,
          chunk: DO,
          bytes: null
        })
      }
      domSettled(OO) {
        this.journal.removeDom(this.record.recordingId, OO)
      }
      timelineQueued(OO) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: OO.uuid,
          event: OO
        })
      }
      timelineSettled(OO) {
        this.journal.removeTimeline(this.record.recordingId, OO)
      }
      setMarker() {
        BO.g.setItem(TD.j, !0)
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
    class ID {
      constructor(OO) {
        this.deps = OO, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(OO) {
        document.addEventListener("visibilitychange", (() => {
          const OO = document.hidden;
          this.deps.writeEvent(OO ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: OO
          }), OO ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: OO
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: OO
        }), window.addEventListener("pagehide", (OO => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), OO.persisted || this.deps.releaseJoined()
        }), {
          signal: OO
        })
      }
      flushTelemetryOnExit() {
        const OO = performance.now();
        OO - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = OO)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((OO => {
          let {
            sequence: DO,
            meta: MO
          } = OO;
          return "telemetry" === MO.type ? [{
            sequence: DO,
            startMs: MO.startMs,
            endMs: MO.endMs
          }] : []
        }))
      }
    }
    var uD = MO(41154),
      kD = MO.n(uD);

    function aD() {
      return kD()('/*! For license information please see sessionReplayVideo.worker.69230040.worker.js.LICENSE.txt */\n(()=>{var OO={14:()=>{}},DO={};function MO(TO){var SO=DO[TO];if(void 0!==SO)return SO.exports;var HO=DO[TO]={exports:{}};return OO[TO](HO,HO.exports,MO),HO.exports}(()=>{var OO,DO=Object.getPrototypeOf?OO=>Object.getPrototypeOf(OO):OO=>OO.__proto__;MO.t=function(TO,SO){if(1&SO&&(TO=this(TO)),8&SO)return TO;if("object"===typeof TO&&TO){if(4&SO&&TO.__esModule)return TO;if(16&SO&&"function"===typeof TO.then)return TO}var HO=Object.create(null);MO.r(HO);var IO={};OO=OO||[null,DO({}),DO([]),DO(DO)];for(var uO=2&SO&&TO;"object"==typeof uO&&!~OO.indexOf(uO);uO=DO(uO))Object.getOwnPropertyNames(uO).forEach((OO=>IO[OO]=()=>TO[OO]));return IO.default=()=>TO,MO.d(HO,IO),HO}})(),MO.d=(OO,DO)=>{for(var TO in DO)MO.o(DO,TO)&&!MO.o(OO,TO)&&Object.defineProperty(OO,TO,{enumerable:!0,get:DO[TO]})},MO.o=(OO,DO)=>Object.prototype.hasOwnProperty.call(OO,DO),MO.r=OO=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(OO,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(OO,"__esModule",{value:!0})};let TO=Date.now()-performance.now();function SO(){const OO=performance.now(),DO=Date.now();return Math.abs(DO-(OO+TO))>20&&(TO=DO-OO),OO+TO}class HO{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(OO){const DO=SO()-OO;(DO<this.offsetMs||DO-this.offsetMs>1e3)&&(this.offsetMs=DO)}recordingMs(OO){return OO/1e3+this.offsetMs}}const IO=[66,88,70,80];function uO(OO){return 8+OO}function kO(OO){const DO=new Uint8Array(function(OO){return OO.reduce(((OO,DO)=>OO+uO(DO.bytes.byteLength)),9)}(OO)),MO=new DataView(DO.buffer);DO.set(IO,0),MO.setUint8(4,1),MO.setUint32(5,OO.length,!0);let TO=9,SO=9+8*OO.length;for(const HO of OO)MO.setUint32(TO,Math.max(0,Math.round(HO.offsetMs)),!0),MO.setUint32(TO+4,HO.bytes.byteLength,!0),DO.set(new Uint8Array(HO.bytes),SO),TO+=8,SO+=HO.bytes.byteLength;return DO.buffer}const aO=[...[.7,.6,.5,.42,.35].map((OO=>({width:640,quality:OO}))),{width:480,quality:.35},{width:360,quality:.35}],QO=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function LO(){return new gO(aO,28e3)}class gO{constructor(OO,DO){this.steps=OO,this.targetBytes=DO,this.index=0}get step(){return this.steps[this.index]}record(OO){OO>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):OO<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class zO{constructor(OO){this.post=OO,this.full=LO(),this.small=new gO(QO,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(OO,DO){if(this.due(OO.timestamp))try{this.start(EO(OO,OO.displayWidth,OO.displayHeight,this.full.step.width),null,DO)}catch(MO){this.fail(MO)}}offerEncoded(OO,DO,MO,TO){if(this.due(MO))try{this.start(OO,DO.slice(0),TO)}catch(SO){this.fail(SO)}}due(OO){return!(this.failed||this.encoding||OO-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=OO,!0)}start(OO,DO,MO){const TO=EO(OO,OO.width,OO.height,this.small.step.width);this.encoding=!0,this.encode(OO,DO,TO,MO).finally((()=>{this.encoding=!1}))}async encode(OO,DO,MO,TO){try{const[SO,HO]=await Promise.all([null!==DO&&void 0!==DO?DO:this.encodeFull(OO),MO.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(HO.size);const IO=HO.size<=8192?await HO.arrayBuffer():null;this.post({type:"still",bytes:SO,small:IO,atMs:TO},null===IO?[SO]:[SO,IO])}catch(SO){this.fail(SO)}}async encodeFull(OO){const DO=await OO.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(DO.size),DO.arrayBuffer()}fail(OO){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",OO)}}function EO(OO,DO,MO,TO){const SO=Math.min(TO,DO),HO=Math.max(1,Math.round(MO*SO/DO)),IO=new OffscreenCanvas(SO,HO),uO=IO.getContext("2d");if(null===uO)throw new Error("no 2D context");return uO.drawImage(OO,0,0,SO,HO),IO}class PO{constructor(OO,DO){this.plan=OO,this.post=DO,this.ladder=LO(),this.clock=new HO,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new zO(DO)}handleFrame(OO,DO,MO){if(this.clock.noteArrival(DO/1e3),this.stopped||this.encoding||this.hidden)return void OO.close();const TO=this.clock.recordingMs(DO),SO=this.pack,HO=null===SO||this.endsPack(SO,TO)?this.ladder.step.width:SO.maxWidth;let IO;try{if(IO=EO(OO,OO.width,OO.height,HO),function(OO){const DO=EO(OO,OO.width,OO.height,16),MO=DO.getContext("2d");if(null===MO)return!1;const{data:TO}=MO.getImageData(0,0,DO.width,DO.height);for(let SO=0;SO<TO.length;SO+=4)if(0!==TO[SO]||0!==TO[SO+1]||0!==TO[SO+2])return!1;return!0}(IO))return void(null!==SO&&this.endsPack(SO,TO)&&this.flush())}catch(uO){return void this.fail(uO)}finally{OO.close()}this.encoding=!0,this.encode(IO,{atMs:TO,timestampUs:DO,maxWidth:HO,generation:this.generation},MO).finally((()=>{this.encoding=!1}))}setHidden(OO){this.hidden=OO,OO&&this.flush()}flush(){this.generation++;const OO=this.pack;if(this.pack=null,null===OO||0===OO.frames.length)return;const DO=this.nextJournalId++,MO=kO(OO.frames);this.post({type:"videoSegmentOpened",journalId:DO}),this.post({type:"videoPart",journalId:DO,index:0,bytes:MO,meta:{startMs:OO.startMs,endMs:OO.lastMs+OO.frameMs,width:OO.width,height:OO.height,codec:"jpeg"},completeUntilUs:OO.lastUs,completeUntilIndex:null},[MO]),this.post({type:"videoSegmentClosed",journalId:DO,parts:1})}endsPack(OO,DO){return DO-OO.startMs>=this.plan.segmentDurationMs||OO.frames.length>=this.plan.maxFrames}async encode(OO,DO,MO){try{const TO=await OO.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});DO.maxWidth===this.ladder.step.width&&this.ladder.record(TO.size);const SO=await TO.arrayBuffer();if(this.stopped)return;null===MO||this.hidden||DO.generation!==this.generation?null===MO&&null!==this.pack&&this.endsPack(this.pack,DO.atMs)&&this.flush():this.add(SO,DO,MO,OO),this.still.offerEncoded(OO,SO,DO.timestampUs,DO.atMs)}catch(TO){this.fail(TO)}}add(OO,DO,MO,TO){var SO;let{atMs:HO,timestampUs:IO,maxWidth:kO}=DO;const aO=uO(OO.byteLength),QO=this.pack;if(null!==QO&&(QO.width!==TO.width||QO.height!==TO.height||this.endsPack(QO,HO)||QO.bytes+aO>this.plan.maxBytes)&&this.flush(),9+aO>this.plan.maxBytes)return;const LO=null!==(SO=this.pack)&&void 0!==SO?SO:{startMs:HO,lastMs:HO,lastUs:IO,frameMs:0,maxWidth:kO,width:TO.width,height:TO.height,bytes:9,frames:[]};LO.frames.push({offsetMs:HO-LO.startMs,bytes:OO}),LO.bytes+=aO,LO.lastMs=HO,LO.lastUs=IO,LO.frameMs=1e3/MO,this.pack=LO}fail(OO){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${OO instanceof Error?OO.message:String(OO)}`}))}}const xO="bloxdSessionReplayTails";const XO=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function pO(OO){return new Promise(((DO,MO)=>{OO.onsuccess=()=>{DO(OO.result)},OO.onerror=()=>{MO(OO.error)}}))}function wO(OO){return new Promise(((DO,MO)=>{OO.oncomplete=()=>{DO()},OO.onerror=()=>{MO(OO.error)},OO.onabort=()=>{var DO;MO(null!==(DO=OO.error)&&void 0!==DO?DO:new Error("IndexedDB transaction aborted"))}}))}function CO(OO){return IDBKeyRange.bound([OO],[OO,[]])}function ZO(OO,DO){return IDBKeyRange.bound([OO,DO],[OO,DO,[]])}class KO{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(OO){this.write(["recordings"],(DO=>{DO.objectStore("recordings").put(OO)}))}putVideoSequence(OO,DO,MO){this.write(["recordings","videoSequences"],(TO=>{TO.objectStore("recordings").put(OO),TO.objectStore("videoSequences").put({recordingId:OO.recordingId,segmentId:DO,sequence:MO})}))}appendVideo(OO,DO){this.write(["videoHeaders","videoChunks"],(MO=>{MO.objectStore("videoHeaders").put(OO);const TO=MO.objectStore("videoChunks");for(const OO of DO)TO.put(OO)}))}putVideoProgress(OO,DO){this.write(["videoProgress","videoChunks"],(MO=>{if(MO.objectStore("videoProgress").put(OO),DO>0){const{recordingId:TO,segmentId:SO}=OO;MO.objectStore("videoChunks").delete(IDBKeyRange.bound([TO,SO,0],[TO,SO,DO],!1,!0))}}))}removeVideoChunks(OO,DO){this.write(["videoChunks"],(MO=>{MO.objectStore("videoChunks").delete(ZO(OO,DO))}))}removeVideo(OO,DO){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(MO=>{MO.objectStore("videoHeaders").delete([OO,DO]),MO.objectStore("videoChunks").delete(ZO(OO,DO)),MO.objectStore("videoSequences").delete([OO,DO]),MO.objectStore("videoProgress").delete([OO,DO])}))}putTelemetry(OO){this.write(["telemetry"],(DO=>{DO.objectStore("telemetry").put(OO)}))}removeTelemetry(OO,DO){this.write(["telemetry"],(MO=>{MO.objectStore("telemetry").delete([OO,DO])}))}putDom(OO){this.write(["dom"],(DO=>{DO.objectStore("dom").put(OO)}))}queueDom(OO,DO,MO){this.write(["recordings","dom","domTail"],(TO=>{TO.objectStore("recordings").put(OO),TO.objectStore("dom").put(DO),TO.objectStore("domTail").delete(ZO(DO.recordingId,MO))}),(TO=>{console.warn(`Session replay couldn\'t journal page recording chunk ${DO.sequence}; a closing tab may lose it.`,TO),this.write(["recordings","domTail"],(TO=>{TO.objectStore("recordings").put(OO),TO.objectStore("domTail").delete(ZO(DO.recordingId,MO))}))}))}putDomTail(OO){this.tailRecordings.add(OO.recordingId),this.write(["domTail"],(DO=>{DO.objectStore("domTail").put(OO)}))}removeDomTail(OO,DO){this.write(["domTail"],(MO=>{MO.objectStore("domTail").delete(ZO(OO,DO))}))}removeDom(OO,DO){this.write(["dom"],(MO=>{MO.objectStore("dom").delete([OO,DO])}))}putTimeline(OO){this.write(["timeline"],(DO=>{DO.objectStore("timeline").put(OO)}))}removeTimeline(OO,DO){0!==DO.length&&this.write(["timeline"],(MO=>{const TO=MO.objectStore("timeline");for(const SO of DO)TO.delete([OO,SO])}))}async listRecordings(){const OO=await this.open();return await pO(OO.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(OO){const DO=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),MO=CO(OO.recordingId),TO=OO=>pO(DO.objectStore(OO).getAll(MO)),[SO,HO,IO,uO,kO,aO,QO,LO]=await Promise.all([TO("videoHeaders"),TO("videoChunks"),TO("videoSequences"),TO("videoProgress"),TO("telemetry"),TO("dom"),TO("domTail"),TO("timeline")]);return{recording:OO,telemetry:kO,dom:aO,domTails:QO,timeline:LO,video:SO.map((OO=>{var DO,MO,TO;return{header:OO,sequence:null!==(DO=null===(MO=IO.find((DO=>DO.segmentId===OO.segmentId)))||void 0===MO?void 0:MO.sequence)&&void 0!==DO?DO:null,progress:null!==(TO=uO.find((DO=>DO.segmentId===OO.segmentId)))&&void 0!==TO?TO:null,chunks:HO.filter((DO=>DO.segmentId===OO.segmentId))}}))}}async deleteRecording(OO){const DO=(await this.open()).transaction([...XO],"readwrite");DO.objectStore("recordings").delete(OO);for(const MO of XO.slice(1))DO.objectStore(MO).delete(CO(OO));await wO(DO)}async forgetSent(OO,DO){const MO=(await this.open()).transaction([...XO],"readwrite"),{recordingId:TO}=OO;MO.objectStore("recordings").put(OO);for(const SO of DO.videoSegmentIds)MO.objectStore("videoHeaders").delete([TO,SO]),MO.objectStore("videoChunks").delete(ZO(TO,SO)),MO.objectStore("videoSequences").delete([TO,SO]),MO.objectStore("videoProgress").delete([TO,SO]);for(const SO of DO.telemetrySequences)MO.objectStore("telemetry").delete([TO,SO]);for(const SO of DO.domSequences)MO.objectStore("dom").delete([TO,SO]);for(const SO of DO.domTailChunks)MO.objectStore("domTail").delete(ZO(TO,SO));for(const SO of DO.timelineUuids)MO.objectStore("timeline").delete([TO,SO]);await wO(MO)}write(OO,DO){let MO=arguments.length>2&&void 0!==arguments[2]?arguments[2]:OO=>{this.fail(OO)};if(this.failed)return;const TO=TO=>{try{var SO;const HO=TO.transaction(OO,"readwrite");DO(HO),null===(SO=HO.commit)||void 0===SO||SO.call(HO),wO(HO).catch(MO)}catch(HO){MO(HO)}};null===this.db?this.open().then(TO,(OO=>{this.fail(OO)})):TO(this.db)}fail(OO){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",OO),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const OO=OO=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",OO)};try{const DO=this.db.transaction(["domTail"],"readwrite");for(const OO of this.tailRecordings)DO.objectStore("domTail").delete(CO(OO));wO(DO).catch(OO)}catch(DO){OO(DO)}}open(){return this.opening??=new Promise(((OO,DO)=>{const MO=indexedDB.open(xO,5);MO.onupgradeneeded=OO=>{const DO=MO.result;OO.oldVersion<1&&(DO.createObjectStore("recordings",{keyPath:"recordingId"}),DO.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),DO.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),DO.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),DO.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),OO.oldVersion<2&&DO.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),OO.oldVersion<3&&DO.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),OO.oldVersion<4&&DO.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),DO.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let TO=!1;MO.onblocked=()=>{TO=!0,DO(new Error("An older tab holds the upload journal at an earlier version"))},MO.onsuccess=()=>{TO?MO.result.close():(this.db=MO.result,this.db.onversionchange=()=>{var OO;this.dropTails(),null===(OO=this.db)||void 0===OO||OO.close(),this.db=null,this.opening=null},OO(MO.result))},MO.onerror=()=>{DO(MO.error)}})),this.opening}}const UO=.56,sO=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:UO},{fpsScale:.5,areaScale:UO},{fpsScale:1/3,areaScale:UO},{fpsScale:1/6,areaScale:UO},{fpsScale:0,areaScale:UO}];function AO(OO,DO){const{maxFps:MO,maxMacroblocks:TO}=OO;return{maxFps:Math.max(Math.min(2,MO),Math.round(MO*DO.fpsScale)),maxMacroblocks:Math.max(Math.min(510,TO),Math.floor(TO*DO.areaScale))}}class RO{constructor(){let OO=arguments.length>0&&void 0!==arguments[0]?arguments[0]:sO.length-1;this.lowestLevel=OO,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return sO[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(OO){this.firstSampleMs??=OO.nowMs;const DO=null!==OO.pingMs&&OO.pingMs>300,MO=OO.nowMs-this.firstSampleMs>=3e4;MO&&(null!==OO.gameFps&&OO.gameFps<24||DO)?this.gameStrugglingSinceMs??=OO.nowMs:this.gameStrugglingSinceMs=null,MO&&OO.encoderBackpressureDrops>0?this.backpressureSinceMs??=OO.nowMs:this.backpressureSinceMs=null;const TO=null!==this.backpressureSinceMs&&OO.nowMs-this.backpressureSinceMs>=3e3,SO=TO||null!==this.gameStrugglingSinceMs&&OO.nowMs-this.gameStrugglingSinceMs>=1e4,HO=this.steppedDownForGameFps?45:24,IO=0===OO.encoderBackpressureDrops&&!DO&&(null===OO.gameFps||OO.gameFps>=HO);return SO?(this.healthySinceMs=null,this.level<this.lowestLevel&&OO.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=OO.nowMs,this.lastChangeReason=TO?"encoderBackpressure":DO?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):IO&&0!==this.level?(this.healthySinceMs??=OO.nowMs,OO.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=OO.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function jO(OO,DO){return OO.width===DO.width&&OO.height===DO.height}function eO(OO){return Math.max(2,2*Math.floor(OO/2))}function yO(OO){return Math.ceil(OO.width/16)*Math.ceil(OO.height/16)}function iO(OO,DO,MO){const TO=OO.bitrate*yO(DO)/OO.maxMacroblocks;return MO*Math.min(OO.bitrate,Math.max(OO.minBitrate,TO/MO))}class YO{constructor(OO){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/OO}setMaxFps(OO){const DO=1e3/OO;this.nextDueMs+=DO-this.intervalMs,this.intervalMs=DO}shouldKeep(OO){return!(OO<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=OO-this.nextDueMs>this.intervalMs?OO+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const WO=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],fO=["variable","constant"],NO=["realtime","quality"],lO=["quality","realtime"];class dO{constructor(){this.canvas=null,this.context=null}scale(OO,DO){if(OO.displayWidth===DO.width&&OO.displayHeight===DO.height)return OO;return this.contextFor(DO).drawImage(OO,0,0,DO.width,DO.height),new VideoFrame(this.canvas,{timestamp:OO.timestamp,alpha:"discard"})}contextFor(OO){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(OO.width,OO.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===OO.width&&this.canvas.height===OO.height||(this.canvas.width=OO.width,this.canvas.height=OO.height),this.context}}function qO(OO){if(!OO)throw new Error("Assertion failed.")}const hO=Math.PI/180,rO=(Math.PI,[1,0,0,0,1,0,0,0,1]),cO=OO=>{const DO=OO*hO,MO=Math.round(Math.cos(DO)),TO=Math.round(Math.sin(DO));return[MO,TO,0,-TO,MO,0,0,0,1]},JO=(OO,DO)=>[1,0,0,0,1,0,OO,DO,1],BO=(OO,DO)=>{const MO=new Array(9);for(let TO=0;TO<3;TO++)for(let SO=0;SO<3;SO++)MO[3*TO+SO]=OO[3*TO]*DO[SO]+OO[3*TO+1]*DO[3+SO]+OO[3*TO+2]*DO[6+SO];return MO},mO=OO=>OO&&OO[OO.length-1],FO=OO=>OO>=0&&OO<2**32,tO=OO=>{let DO=0;for(;0===OO.readBits(1)&&DO<32;)DO++;if(DO>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<DO)-1+OO.readBits(DO)},oO=OO=>{const DO=tO(OO);return 0===(1&DO)?-(DO>>1):DO+1>>1},vO=OO=>OO.constructor===Uint8Array?OO:ArrayBuffer.isView(OO)?new Uint8Array(OO.buffer,OO.byteOffset,OO.byteLength):new Uint8Array(OO),VO=OO=>OO.constructor===DataView?OO:ArrayBuffer.isView(OO)?new DataView(OO.buffer,OO.byteOffset,OO.byteLength):new DataView(OO),bO="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let OO=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const DO=new Uint8Array(3*OO.length);let MO=0;for(let TO=0;TO<OO.length;TO++){let SO=OO.charCodeAt(TO);if(SO<128)DO[MO++]=SO;else if(SO<2048)DO[MO++]=192|SO>>6,DO[MO++]=128|63&SO;else if(SO<55296||SO>57343)DO[MO++]=224|SO>>12,DO[MO++]=128|SO>>6&63,DO[MO++]=128|63&SO;else{const HO=TO+1<OO.length?OO.charCodeAt(TO+1):0;SO<56320&&HO>=56320&&HO<=57343?(SO=65536+(SO-55296<<10)+(HO-56320),TO++,DO[MO++]=240|SO>>18,DO[MO++]=128|SO>>12&63,DO[MO++]=128|SO>>6&63,DO[MO++]=128|63&SO):(DO[MO++]=239,DO[MO++]=191,DO[MO++]=189)}}return DO.slice(0,MO)}},GO=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new bO),nO={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},OD={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},DD={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},MD=OO=>!OO||null==OO.primaries&&null==OO.transfer&&null==OO.matrix&&null==OO.fullRange,TD=OO=>OO instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&OO instanceof SharedArrayBuffer||ArrayBuffer.isView(OO);class SD{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let OO;const DO=new Promise((DO=>{let MO=!1;OO=()=>{MO||(DO(),this.pending--,MO=!0)}})),MO=this.currentPromise;return this.currentPromise=DO,this.pending++,await MO,OO}}const HD=()=>{let OO,DO;return{promise:new Promise(((MO,TO)=>{OO=MO,DO=TO})),resolve:OO,reject:DO}},ID=OO=>{throw new Error(`Unexpected value: ${OO}`)},uD=(OO,DO,MO,TO)=>{MO>>>=0,MO&=16777215,TO?(OO.setUint8(DO,255&MO),OO.setUint8(DO+1,MO>>>8&255),OO.setUint8(DO+2,MO>>>16&255)):(OO.setUint8(DO,MO>>>16&255),OO.setUint8(DO+1,MO>>>8&255),OO.setUint8(DO+2,255&MO))},kD="und",aD=OO=>{let DO=0;for(;0!==OO;)OO&=OO-1,DO++;return DO},QD=/^[a-z]{3}$/,LD=1e6*(1+Number.EPSILON);const gD=(async()=>{})().constructor,zD=OO=>OO instanceof gD||OO instanceof Promise||"function"===typeof OO?.then,ED=function*(OO){for(const DO in OO){const MO=OO[DO];void 0!==MO&&(yield{key:DO,value:MO})}},PD=OO=>"number"===typeof OO&&!Number.isNaN(OO),xD=OO=>{qO(Number.isInteger(OO.num)),qO(Number.isInteger(OO.den)),qO(0!==OO.den);let DO=Math.abs(OO.num),MO=Math.abs(OO.den);for(;0!==MO;){const OO=DO%MO;DO=MO,MO=OO}const TO=DO||1;return{num:OO.num/TO,den:OO.den/TO}};new Map,new Map;const XD=OO=>Array.isArray(OO)?OO:[OO];class pD{constructor(){this._listeners=new Map}on(OO,DO,MO){this._listeners.has(OO)||this._listeners.set(OO,new Set);const TO={PL:DO,once:MO?.once??!1};return this._listeners.get(OO).add(TO),()=>{this._listeners.get(OO)?.delete(TO)}}_emit(){for(var OO=arguments.length,DO=new Array(OO),MO=0;MO<OO;MO++)DO[MO]=arguments[MO];const[TO,SO]=DO,HO=this._listeners.get(TO);if(HO)for(const uO of HO){try{uO.PL(SO)}catch(IO){console.error(IO)}uO.once&&HO.delete(uO)}}}const wD=OO=>null!==OO&&"object"===typeof OO&&Object.getPrototypeOf(OO)===Object.prototype&&Object.values(OO).every((OO=>"string"===typeof OO));class CD{constructor(OO,DO){if(this.data=OO,this.mimeType=DO,!(OO instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof DO)throw new TypeError("mimeType must be a string.")}}class ZD{constructor(OO,DO,MO,TO){if(this.data=OO,this.mimeType=DO,this.name=MO,this.description=TO,!(OO instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==DO&&"string"!==typeof DO)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==MO&&"string"!==typeof MO)throw new TypeError("name, when provided, must be a string.");if(void 0!==TO&&"string"!==typeof TO)throw new TypeError("description, when provided, must be a string.")}}class KD{constructor(OO){this.bytes=OO,this.pos=0}seekToByte(OO){this.pos=8*OO}readBit(){const OO=Math.floor(this.pos/8),DO=this.bytes[OO]??0,MO=7-(7&this.pos),TO=(DO&1<<MO)>>MO;return this.pos++,TO}readBits(OO){if(1===OO)return this.readBit();let DO=0;for(let MO=0;MO<OO;MO++)DO<<=1,DO|=this.readBit();return DO}writeBits(OO,DO){const MO=this.pos+OO;for(let TO=this.pos;TO<MO;TO++){const OO=Math.floor(TO/8);let SO=this.bytes[OO];const HO=7-(7&TO);SO&=~(1<<HO),SO|=(DO&1<<MO-TO-1)>>MO-TO-1<<HO,this.bytes[OO]=SO}this.pos=MO}copyBits(OO,DO){let MO=0;for(;MO<OO-7;MO+=8)this.writeBits(8,DO.readBits(8));const TO=OO-MO;TO>0&&this.writeBits(TO,DO.readBits(TO))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const OO=this.pos/8,DO=this.bytes[OO]??0;return this.pos+=8,DO}skipBits(OO){this.pos+=OO}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const OO=new KD(this.bytes);return OO.pos=this.pos,OO}}const UD=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],sD=[-1,1,2,3,4,5,6,8],AD=OO=>{const DO=5===OO.objectType||29===OO.objectType,MO=29===OO.objectType,TO=DO?OO.outputSampleRate/2:OO.outputSampleRate,SO=MO?1:OO.outputNumberOfChannels,HO=sD.indexOf(SO);if(-1===HO)throw new TypeError(`Unsupported number of channels: ${OO.outputNumberOfChannels}`);let IO=16;OO.objectType>=32&&(IO+=6),15===eD(TO)&&(IO+=24),DO&&(IO+=9,15===eD(OO.outputSampleRate)&&(IO+=24));const uO=Math.ceil(IO/8),kO=new Uint8Array(uO),aO=new KD(kO);return RD(aO,OO.objectType),jD(aO,TO),aO.writeBits(4,HO),DO&&(jD(aO,OO.outputSampleRate),RD(aO,2)),aO.writeBits(3,0),kO},RD=(OO,DO)=>{DO<32?OO.writeBits(5,DO):(OO.writeBits(5,31),OO.writeBits(6,DO-32))},jD=(OO,DO)=>{const MO=eD(DO);OO.writeBits(4,MO),15===MO&&OO.writeBits(24,DO)},eD=OO=>{const DO=UD.indexOf(OO);return-1===DO?15:DO};var yD;!function(OO){OO[OO.Silent=0]="Silent",OO[OO.Errors=1]="Errors",OO[OO.Warnings=2]="Warnings",OO[OO.Info=3]="Info"}(yD||(yD={}));class iD{constructor(){}static get level(){return iD._level}static set level(OO){if(OO!==yD.Silent&&OO!==yD.Errors&&OO!==yD.Warnings&&OO!==yD.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");iD._level=OO}static get _emitter(){return iD._emitterInstance??=new pD}static on(OO,DO,MO){return iD._emitter.on(OO,DO,MO)}static _error(){for(var OO=arguments.length,DO=new Array(OO),MO=0;MO<OO;MO++)DO[MO]=arguments[MO];iD._emitter._emit("error",DO),iD._level>=yD.Errors&&console.error(...DO)}static _warn(){for(var OO=arguments.length,DO=new Array(OO),MO=0;MO<OO;MO++)DO[MO]=arguments[MO];iD._emitter._emit("warn",DO),iD._level>=yD.Warnings&&console.warn(...DO)}static _info(){for(var OO=arguments.length,DO=new Array(OO),MO=0;MO<OO;MO++)DO[MO]=arguments[MO];iD._emitter._emit("info",DO),iD._level>=yD.Info&&console.info(...DO)}}iD._level=yD.Info,iD._emitterInstance=null;const YD=[48e3,44100,32e3],WD=[24e3,22050,16e3],fD="Mediabunny v1.61.3";var ND,lD;!function(OO){OO[OO.NON_IDR_SLICE=1]="NON_IDR_SLICE",OO[OO.SLICE_DPA=2]="SLICE_DPA",OO[OO.SLICE_DPB=3]="SLICE_DPB",OO[OO.SLICE_DPC=4]="SLICE_DPC",OO[OO.IDR=5]="IDR",OO[OO.SEI=6]="SEI",OO[OO.SPS=7]="SPS",OO[OO.PPS=8]="PPS",OO[OO.AUD=9]="AUD",OO[OO.SPS_EXT=13]="SPS_EXT"}(ND||(ND={})),function(OO){OO[OO.RASL_N=8]="RASL_N",OO[OO.RASL_R=9]="RASL_R",OO[OO.BLA_W_LP=16]="BLA_W_LP",OO[OO.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",OO[OO.VPS_NUT=32]="VPS_NUT",OO[OO.SPS_NUT=33]="SPS_NUT",OO[OO.PPS_NUT=34]="PPS_NUT",OO[OO.AUD_NUT=35]="AUD_NUT",OO[OO.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",OO[OO.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(lD||(lD={}));const dD=function*(OO){let DO=0,MO=-1;for(;DO<OO.length-2;){const TO=OO.indexOf(0,DO);if(-1===TO||TO>=OO.length-2)break;DO=TO;let SO=0;DO+3<OO.length&&0===OO[DO+1]&&0===OO[DO+2]&&1===OO[DO+3]?SO=4:0===OO[DO+1]&&1===OO[DO+2]&&(SO=3),0!==SO?(-1!==MO&&DO>MO&&(yield{offset:MO,length:DO-MO}),MO=DO+SO,DO=MO):DO++}-1!==MO&&MO<OO.length&&(yield{offset:MO,length:OO.length-MO})},qD=OO=>31&OO,hD=OO=>{const DO=[],MO=OO.length;for(let TO=0;TO<MO;TO++)TO+2<MO&&0===OO[TO]&&0===OO[TO+1]&&3===OO[TO+2]?(DO.push(0,0),TO+=2):DO.push(OO[TO]);return new Uint8Array(DO)},rD=(new Uint8Array([0,0,0,1]),(OO,DO)=>{const MO=OO.reduce(((OO,MO)=>OO+DO+MO.byteLength),0),TO=new Uint8Array(MO);let SO=0;for(const HO of OO){const OO=new DataView(TO.buffer,TO.byteOffset,TO.byteLength);switch(DO){case 1:OO.setUint8(SO,HO.byteLength);break;case 2:OO.setUint16(SO,HO.byteLength,!1);break;case 3:uD(OO,SO,HO.byteLength,!1);break;case 4:OO.setUint32(SO,HO.byteLength,!1)}SO+=DO,TO.set(HO,SO),SO+=HO.byteLength}return TO}),cD=OO=>{try{const DO=[],MO=[],TO=[];for(const uO of dD(OO)){const SO=OO.subarray(uO.offset,uO.offset+uO.length),HO=qD(SO[0]);HO===ND.SPS?DO.push(SO):HO===ND.PPS?MO.push(SO):HO===ND.SPS_EXT&&TO.push(SO)}if(0===DO.length)return null;if(0===MO.length)return null;const SO=DO[0],HO=BD(SO);qO(null!==HO);const IO=100===HO.profileIdc||110===HO.profileIdc||122===HO.profileIdc||144===HO.profileIdc;return{configurationVersion:1,avcProfileIndication:HO.profileIdc,profileCompatibility:HO.constraintFlags,avcLevelIndication:HO.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:DO,pictureParameterSets:MO,chromaFormat:IO?HO.chromaFormatIdc:null,bitDepthLumaMinus8:IO?HO.bitDepthLumaMinus8:null,bitDepthChromaMinus8:IO?HO.bitDepthChromaMinus8:null,sequenceParameterSetExt:IO?TO:null}}catch(DO){return iD._error("Error building AVC Decoder Configuration Record:",DO),null}},JD={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},BD=OO=>{try{const DO=hD(OO),MO=new KD(DO);MO.skipBits(1),MO.skipBits(2);if(7!==MO.readBits(5))return null;const TO=MO.readAlignedByte(),SO=MO.readAlignedByte(),HO=MO.readAlignedByte();tO(MO);let IO=1,uO=0,kO=0,aO=0;if(100===TO||110===TO||122===TO||244===TO||44===TO||83===TO||86===TO||118===TO||128===TO){IO=tO(MO),3===IO&&(aO=MO.readBits(1)),uO=tO(MO),kO=tO(MO),MO.skipBits(1);if(MO.readBits(1))for(let OO=0;OO<(3!==IO?8:12);OO++){if(MO.readBits(1)){const DO=OO<6?16:64;let TO=8,SO=8;for(let OO=0;OO<DO;OO++){if(0!==SO){SO=(TO+oO(MO)+256)%256}TO=0===SO?TO:SO}}}}tO(MO);const QO=tO(MO);if(0===QO)tO(MO);else if(1===QO){MO.skipBits(1),oO(MO),oO(MO);const OO=tO(MO);for(let DO=0;DO<OO;DO++)oO(MO)}tO(MO),MO.skipBits(1);const LO=tO(MO),gO=tO(MO),zO=16*(LO+1),EO=16*(gO+1);let PO=zO,xO=EO;const XO=MO.readBits(1);XO||MO.skipBits(1),MO.skipBits(1);if(MO.readBits(1)){const OO=tO(MO),DO=tO(MO),TO=tO(MO),SO=tO(MO);let HO,uO;if(0===(0===aO?IO:0))HO=1,uO=2-XO;else{HO=3===IO?1:2,uO=(1===IO?2:1)*(2-XO)}PO-=HO*(OO+DO),xO-=uO*(TO+SO)}let pO=2,wO=2,CO=2,ZO=0,KO={num:1,den:1},UO=null,sO=null,AO=null,RO=null;const jO=MO.pos;if(MO.readBits(1)){if(MO.readBits(1)){const OO=MO.readBits(8);if(255===OO)KO={num:MO.readBits(16),den:MO.readBits(16)};else{const DO=JD[OO];DO&&(KO=DO)}}MO.readBits(1)&&MO.skipBits(1);if(MO.readBits(1)){MO.skipBits(3),ZO=MO.readBits(1);MO.readBits(1)&&(pO=MO.readBits(8),wO=MO.readBits(8),CO=MO.readBits(8))}MO.readBits(1)&&(tO(MO),tO(MO));MO.readBits(1)&&(MO.skipBits(32),MO.skipBits(32),MO.skipBits(1));const OO=MO.readBits(1);OO&&mD(MO);const DO=MO.readBits(1);DO&&mD(MO),(OO||DO)&&MO.skipBits(1),MO.skipBits(1),AO=MO.pos,RO=MO.readBits(1),RO&&(MO.skipBits(1),tO(MO),tO(MO),tO(MO),tO(MO),UO=tO(MO),sO=tO(MO))}if(null===UO){qO(null===sO);if(44!==TO&&86!==TO&&100!==TO&&110!==TO&&122!==TO&&244!==TO||!(16&SO)){const OO=LO+1,DO=(2-XO)*(gO+1),MO=KM.find((OO=>OO.level>=HO))??mO(KM),TO=Math.min(Math.floor(MO.maxDpbMbs/(OO*DO)),16);UO=TO,sO=TO}else UO=0,sO=0}return qO(null!==sO),{emulationUnpreventedBytes:DO,profileIdc:TO,constraintFlags:SO,levelIdc:HO,frameMbsOnlyFlag:XO,chromaFormatIdc:IO,bitDepthLumaMinus8:uO,bitDepthChromaMinus8:kO,codedWidth:zO,codedHeight:EO,displayWidth:PO,displayHeight:xO,pixelAspectRatio:KO,colourPrimaries:pO,matrixCoefficients:CO,transferCharacteristics:wO,fullRangeFlag:ZO,numReorderFrames:UO,maxDecFrameBuffering:sO,vuiParametersFlagBitOffset:jO,bitstreamRestrictionFlagBitOffset:AO,bitstreamRestrictionFlag:RO}}catch(DO){return iD._error("Error parsing AVC SPS:",DO),null}},mD=OO=>{const DO=tO(OO);OO.skipBits(4),OO.skipBits(4);for(let MO=0;MO<=DO;MO++)tO(OO),tO(OO),OO.skipBits(1);OO.skipBits(5),OO.skipBits(5),OO.skipBits(5),OO.skipBits(5)},FD=OO=>OO>>1&63,tD=OO=>{try{const DO=[],MO=[],TO=[],SO=[];for(const kO of dD(OO)){const HO=OO.subarray(kO.offset,kO.offset+kO.length),IO=FD(HO[0]);IO===lD.VPS_NUT?DO.push(HO):IO===lD.SPS_NUT?MO.push(HO):IO===lD.PPS_NUT?TO.push(HO):IO!==lD.PREFIX_SEI_NUT&&IO!==lD.SUFFIX_SEI_NUT||SO.push(HO)}if(0===MO.length||0===TO.length)return null;const HO=(OO=>{try{const DO=new KD(hD(OO));DO.skipBits(16),DO.readBits(4);const MO=DO.readBits(3),TO=DO.readBits(1),{general_profile_space:SO,general_tier_flag:HO,general_profile_idc:IO,general_profile_compatibility_flags:uO,general_constraint_indicator_flags:kO,general_level_idc:aO}=oD(DO,MO);tO(DO);const QO=tO(DO);let LO=0;3===QO&&(LO=DO.readBits(1));const gO=tO(DO),zO=tO(DO);let EO=gO,PO=zO;if(DO.readBits(1)){const OO=tO(DO),MO=tO(DO),TO=tO(DO),SO=tO(DO);let HO=1,IO=1;const uO=0===LO?QO:0;1===uO?(HO=2,IO=2):2===uO&&(HO=2,IO=1),EO-=(OO+MO)*HO,PO-=(TO+SO)*IO}const xO=tO(DO),XO=tO(DO);tO(DO);const pO=DO.readBits(1);let wO=0;for(let OO=pO?0:MO;OO<=MO;OO++)tO(DO),wO=tO(DO),tO(DO);tO(DO),tO(DO),tO(DO),tO(DO),tO(DO),tO(DO),DO.readBits(1)&&DO.readBits(1)&&vD(DO),DO.skipBits(1),DO.skipBits(1),DO.readBits(1)&&(DO.skipBits(4),DO.skipBits(4),tO(DO),tO(DO),DO.skipBits(1));const CO=tO(DO);if(VD(DO,CO),DO.readBits(1)){const OO=tO(DO);for(let MO=0;MO<OO;MO++)tO(DO),DO.skipBits(1)}DO.skipBits(1),DO.skipBits(1);let ZO=2,KO=2,UO=2,sO=0,AO=0,RO={num:1,den:1};if(DO.readBits(1)){const OO=GD(DO,MO);RO=OO.pixelAspectRatio,ZO=OO.colourPrimaries,KO=OO.transferCharacteristics,UO=OO.matrixCoefficients,sO=OO.fullRangeFlag,AO=OO.minSpatialSegmentationIdc}return{displayWidth:EO,displayHeight:PO,pixelAspectRatio:RO,colourPrimaries:ZO,transferCharacteristics:KO,matrixCoefficients:UO,fullRangeFlag:sO,maxDecFrameBuffering:wO+1,spsMaxSubLayersMinus1:MO,spsTemporalIdNestingFlag:TO,generalProfileSpace:SO,generalTierFlag:HO,generalProfileIdc:IO,generalProfileCompatibilityFlags:uO,generalConstraintIndicatorFlags:kO,generalLevelIdc:aO,chromaFormatIdc:QO,bitDepthLumaMinus8:xO,bitDepthChromaMinus8:XO,minSpatialSegmentationIdc:AO}}catch(DO){return iD._error("Error parsing HEVC SPS:",DO),null}})(MO[0]);if(!HO)return null;let IO=0;if(TO.length>0){const OO=TO[0],DO=new KD(hD(OO));DO.skipBits(16),tO(DO),tO(DO),DO.skipBits(1),DO.skipBits(1),DO.skipBits(3),DO.skipBits(1),DO.skipBits(1),tO(DO),tO(DO),oO(DO),DO.skipBits(1),DO.skipBits(1),DO.readBits(1)&&tO(DO),oO(DO),oO(DO),DO.skipBits(1),DO.skipBits(1),DO.skipBits(1),DO.skipBits(1);const MO=DO.readBits(1),SO=DO.readBits(1);IO=MO||SO?MO&&!SO?2:!MO&&SO?3:0:0}const uO=[...DO.length?[{arrayCompleteness:1,nalUnitType:lD.VPS_NUT,nalUnits:DO}]:[],...MO.length?[{arrayCompleteness:1,nalUnitType:lD.SPS_NUT,nalUnits:MO}]:[],...TO.length?[{arrayCompleteness:1,nalUnitType:lD.PPS_NUT,nalUnits:TO}]:[],...SO.length?[{arrayCompleteness:1,nalUnitType:FD(SO[0][0]),nalUnits:SO}]:[]];return{configurationVersion:1,generalProfileSpace:HO.generalProfileSpace,generalTierFlag:HO.generalTierFlag,generalProfileIdc:HO.generalProfileIdc,generalProfileCompatibilityFlags:HO.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:HO.generalConstraintIndicatorFlags,generalLevelIdc:HO.generalLevelIdc,minSpatialSegmentationIdc:HO.minSpatialSegmentationIdc,parallelismType:IO,chromaFormatIdc:HO.chromaFormatIdc,bitDepthLumaMinus8:HO.bitDepthLumaMinus8,bitDepthChromaMinus8:HO.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:HO.spsMaxSubLayersMinus1+1,temporalIdNested:HO.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:uO}}catch(DO){return iD._error("Error building HEVC Decoder Configuration Record:",DO),null}},oD=(OO,DO)=>{const MO=OO.readBits(2),TO=OO.readBits(1),SO=OO.readBits(5);let HO=0;for(let QO=0;QO<32;QO++)HO=HO<<1|OO.readBits(1);const IO=new Uint8Array(6);for(let QO=0;QO<6;QO++)IO[QO]=OO.readBits(8);const uO=OO.readBits(8),kO=[],aO=[];for(let QO=0;QO<DO;QO++)kO.push(OO.readBits(1)),aO.push(OO.readBits(1));if(DO>0)for(let QO=DO;QO<8;QO++)OO.skipBits(2);for(let QO=0;QO<DO;QO++)kO[QO]&&OO.skipBits(88),aO[QO]&&OO.skipBits(8);return{general_profile_space:MO,general_tier_flag:TO,general_profile_idc:SO,general_profile_compatibility_flags:HO,general_constraint_indicator_flags:IO,general_level_idc:uO}},vD=OO=>{for(let DO=0;DO<4;DO++)for(let MO=0;MO<(3===DO?2:6);MO++){if(OO.readBits(1)){const MO=Math.min(64,1<<4+(DO<<1));DO>1&&oO(OO);for(let DO=0;DO<MO;DO++)oO(OO)}else tO(OO)}},VD=(OO,DO)=>{const MO=[];for(let TO=0;TO<DO;TO++)MO[TO]=bD(OO,TO,DO,MO)},bD=(OO,DO,MO,TO)=>{let SO=0,HO=0,IO=0;if(0!==DO&&(HO=OO.readBits(1)),HO){if(DO===MO){IO=DO-(tO(OO)+1)}else IO=DO-1;OO.readBits(1),tO(OO);const HO=TO[IO]??0;for(let DO=0;DO<=HO;DO++){OO.readBits(1)||OO.readBits(1)}SO=TO[IO]}else{const DO=tO(OO),MO=tO(OO);for(let TO=0;TO<DO;TO++)tO(OO),OO.readBits(1);for(let TO=0;TO<MO;TO++)tO(OO),OO.readBits(1);SO=DO+MO}return SO},GD=(OO,DO)=>{let MO=2,TO=2,SO=2,HO=0,IO=0,uO={num:1,den:1};if(OO.readBits(1)){const DO=OO.readBits(8);if(255===DO)uO={num:OO.readBits(16),den:OO.readBits(16)};else{const OO=JD[DO];OO&&(uO=OO)}}return OO.readBits(1)&&OO.readBits(1),OO.readBits(1)&&(OO.readBits(3),HO=OO.readBits(1),OO.readBits(1)&&(MO=OO.readBits(8),TO=OO.readBits(8),SO=OO.readBits(8))),OO.readBits(1)&&(tO(OO),tO(OO)),OO.readBits(1),OO.readBits(1),OO.readBits(1),OO.readBits(1)&&(tO(OO),tO(OO),tO(OO),tO(OO)),OO.readBits(1)&&(OO.readBits(32),OO.readBits(32),OO.readBits(1)&&tO(OO),OO.readBits(1)&&nD(OO,!0,DO)),OO.readBits(1)&&(OO.readBits(1),OO.readBits(1),OO.readBits(1),IO=tO(OO),tO(OO),tO(OO),tO(OO),tO(OO)),{pixelAspectRatio:uO,colourPrimaries:MO,transferCharacteristics:TO,matrixCoefficients:SO,fullRangeFlag:HO,minSpatialSegmentationIdc:IO}},nD=(OO,DO,MO)=>{let TO=!1,SO=!1,HO=!1;DO&&(TO=1===OO.readBits(1),SO=1===OO.readBits(1),(TO||SO)&&(HO=1===OO.readBits(1),HO&&(OO.readBits(8),OO.readBits(5),OO.readBits(1),OO.readBits(5)),OO.readBits(4),OO.readBits(4),HO&&OO.readBits(4),OO.readBits(5),OO.readBits(5),OO.readBits(5)));for(let IO=0;IO<=MO;IO++){let DO=!0;1===OO.readBits(1)||(DO=1===OO.readBits(1));let MO=!1;DO?tO(OO):MO=1===OO.readBits(1);let IO=1;if(!MO){IO=tO(OO)+1}TO&&OM(OO,IO,HO),SO&&OM(OO,IO,HO)}},OM=(OO,DO,MO)=>{for(let TO=0;TO<DO;TO++)tO(OO),tO(OO),MO&&(tO(OO),tO(OO)),OO.readBits(1)};var DM;!function(OO){OO[OO.audAllowed=0]="audAllowed",OO[OO.beforeFirstVcl=1]="beforeFirstVcl",OO[OO.afterFirstVcl=2]="afterFirstVcl",OO[OO.eoBitstreamAllowed=3]="eoBitstreamAllowed",OO[OO.noMoreDataAllowed=4]="noMoreDataAllowed"}(DM||(DM={}));const MM=OO=>{const DO=VO(OO),MO=DO.getUint8(9),TO=DO.getUint16(10,!0),SO=DO.getUint32(12,!0),HO=DO.getInt16(16,!0),IO=DO.getUint8(18);let uO=null;return IO&&(uO=OO.subarray(19,21+MO)),{outputChannelCount:MO,preSkip:TO,inputSampleRate:SO,outputGain:HO,channelMappingFamily:IO,channelMappingTable:uO}};var TM;!function(OO){OO[OO.STREAMINFO=0]="STREAMINFO",OO[OO.VORBIS_COMMENT=4]="VORBIS_COMMENT",OO[OO.PICTURE=6]="PICTURE"}(TM||(TM={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const SM=[1,2,3,6],HM=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],IM=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],uM=[16,16,20,20,0,24,24,0],kM=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],aM=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],QM=[32e3,44100,48e3,0],LM=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],gM=[512,1024,2048,4096],zM=OO=>{const DO=EM(OO),MO=VO(OO);let TO=DO?4*Math.ceil(DO.frameSize/4):0,SO=null;for(;TO+4<=OO.length&&1683496997===MO.getUint32(TO);){const DO=PM(OO.subarray(TO));if(!DO)break;SO??=DO,TO+=DO.frameSize}if(DO)return{frameSize:SO?TO:DO.frameSize,sampleRate:DO.sampleRate,numberOfChannels:DO.numberOfChannels,sampleCount:DO.sampleCount,channelLayout:DO.channelLayout,pcmResolution:DO.pcmResolution,bitRate:DO.bitRate,core:DO,hasExtensions:null!==SO};if(!SO?.asset)return null;const{asset:HO}=SO;return{frameSize:TO,sampleRate:HO.sampleRate,numberOfChannels:HO.numberOfChannels,sampleCount:HO.sampleCount,channelLayout:HO.channelLayout,pcmResolution:HO.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},EM=OO=>{if(OO.length<18)return null;if(127!==OO[0]||254!==OO[1]||128!==OO[2]||1!==OO[3])return null;const DO=new KD(OO);if(DO.skipBits(32),DO.skipBits(1),31!==DO.readBits(5))return null;const MO=DO.readBits(1),TO=DO.readBits(7)+1;if(TO%8!==0)return null;const SO=DO.readBits(14)+1;if(SO<96)return null;const HO=DO.readBits(6);if(HO>=kM.length)return null;const IO=HM[DO.readBits(4)];if(0===IO)return null;const uO=IM[DO.readBits(5)];if(0!==DO.readBits(1))return null;DO.skipBits(4),DO.skipBits(5);const kO=DO.readBits(2);if(3===kO)return null;DO.skipBits(1),MO&&DO.skipBits(16),DO.skipBits(7);const aO=uM[DO.readBits(3)];if(0===aO)return null;const QO=0!==kO;return{frameSize:SO,sampleRate:IO,numberOfChannels:kM[HO]+(QO?1:0),sampleCount:32*TO,channelLayout:aM[HO]|(QO?8:0),amode:HO,lfePresent:QO,bitRate:uO,pcmResolution:aO}},PM=OO=>{if(OO.length<10)return null;if(100!==OO[0]||88!==OO[1]||32!==OO[2]||37!==OO[3])return null;const DO=new KD(OO);DO.skipBits(32),DO.skipBits(8);const MO=DO.readBits(2),TO=DO.readBits(1),SO=8+4*TO,HO=16+4*TO;DO.skipBits(SO);const IO=DO.readBits(HO)+1,uO={frameSize:IO,asset:null};if(!DO.readBits(1))return uO;const kO=QM[DO.readBits(2)],aO=512*(DO.readBits(3)+1);DO.readBits(1)&&DO.skipBits(36);const QO=DO.readBits(3)+1,LO=DO.readBits(3)+1,gO=[];for(let XO=0;XO<QO;XO++)gO.push(DO.readBits(MO+1));for(const XO of gO)DO.skipBits(8*aD(XO));if(DO.readBits(1)){DO.skipBits(2);const OO=DO.readBits(2)+1<<2,MO=DO.readBits(2)+1;DO.skipBits(MO*OO)}for(let XO=0;XO<LO;XO++)DO.skipBits(HO);DO.skipBits(9),DO.skipBits(3),DO.readBits(1)&&DO.skipBits(4),DO.readBits(1)&&DO.skipBits(24),DO.readBits(1)&&DO.skipBits(8*(DO.readBits(10)+1));const zO=DO.readBits(5)+1,EO=LM[DO.readBits(4)],PO=DO.readBits(8)+1;let xO=0;if(DO.readBits(1)&&(PO>2&&DO.skipBits(1),PO>6&&DO.skipBits(1),DO.readBits(1))){const OO=DO.readBits(2)+1<<2;xO=DO.readBits(OO)}return 0===kO||DO.getBitsLeft()<0?uO:{frameSize:IO,asset:{sampleRate:EO,numberOfChannels:PO,sampleCount:Math.round(aO*EO/kO),channelLayout:xO,pcmResolution:zO}}},xM=OO=>{const DO=new Uint8Array(20),MO=VO(DO);MO.setUint32(0,OO.sampleRate),MO.setUint32(4,OO.bitRate),MO.setUint32(8,OO.bitRate),DO[12]=OO.pcmResolution;const TO=OO.core&&!OO.hasExtensions?1:0,SO=new KD(DO);return SO.seekToByte(13),SO.writeBits(2,Math.max(gM.indexOf(OO.sampleCount),0)),SO.writeBits(5,TO),SO.writeBits(1,OO.core?.lfePresent?1:0),SO.writeBits(6,OO.core?.amode??0),SO.writeBits(14,OO.core?OO.core.frameSize-1:0),SO.writeBits(1,0),SO.writeBits(3,0),SO.writeBits(16,OO.channelLayout),SO.writeBits(1,0),SO.writeBits(1,0),SO.writeBits(1,0),SO.writeBits(5,0),DO},XM=["avc","hevc","vp9","av1","vp8","prores"],pM=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],wM=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],CM=[...wM,...pM],ZM=["webvtt"],KM=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],UM=["ap4x","ap4h","apch","apcn","apcs","apco"],sM=["dtsc","dtsh","dtsl","dtse"],AM=OO=>{const DO=OO.split("."),MO=Number(DO[1]),TO=DO[2],SO=(MO<<5)+Number(TO.slice(0,-1)),HO="H"===TO.slice(-1)?1:0,IO=Number(DO[3]);return[129,SO,(HO<<7)+((8===IO?0:1)<<6)+((12===IO?1:0)<<5)+((DO[4]?Number(DO[4]):0)<<4)+((DO[5]?Number(DO[5][0]):1)<<3)+((DO[5]?Number(DO[5][1]):1)<<2)+(DO[5]?Number(DO[5][2]):0),0]},RM=/^pcm-([usf])(\\d+)(be)?$/,jM=OO=>{if(qO(pM.includes(OO)),"ulaw"===OO)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===OO)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const DO=RM.exec(OO);let MO;qO(DO),MO="u"===DO[1]?"unsigned":"s"===DO[1]?"signed":"float";return{dataType:MO,sampleSize:Number(DO[2])/8,littleEndian:"be"!==DO[3],silentValue:"pcm-u8"===OO?128:0}},eM=OO=>OO.startsWith("avc1")||OO.startsWith("avc3")?"avc":OO.startsWith("hev1")||OO.startsWith("hvc1")?"hevc":"vp8"===OO?"vp8":OO.startsWith("vp09")?"vp9":OO.startsWith("av01")?"av1":UM.includes(OO)?"prores":"mp3"===OO||"mp4a.69"===OO||"mp4a.6B"===OO||"mp4a.6b"===OO||"mp4a.40.34"===OO?"mp3":OO.startsWith("mp4a.40.")||"mp4a.67"===OO?"aac":"opus"===OO||"Opus"===OO?"opus":"vorbis"===OO?"vorbis":"flac"===OO?"flac":"ac-3"===OO||"ac3"===OO?"ac3":"ec-3"===OO||"eac3"===OO?"eac3":sM.includes(OO)?"dts":"ulaw"===OO?"ulaw":"alaw"===OO?"alaw":RM.test(OO)?OO:"webvtt"===OO?"webvtt":null,yM=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...UM],iM=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,YM=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,WM=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,fM=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,NM=(OO,DO)=>{if(!OO)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof OO)throw new TypeError("Video chunk metadata must be an object.");if(!OO.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof OO.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof OO.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!yM.some((DO=>OO.decoderConfig.codec.startsWith(DO))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(OO.decoderConfig.codedWidth)||OO.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(OO.decoderConfig.codedHeight)||OO.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==OO.decoderConfig.displayAspectWidth&&(!Number.isInteger(OO.decoderConfig.displayAspectWidth)||OO.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==OO.decoderConfig.displayAspectHeight&&(!Number.isInteger(OO.decoderConfig.displayAspectHeight)||OO.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==OO.decoderConfig.displayAspectWidth!==(void 0!==OO.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==OO.decoderConfig.description&&!TD(OO.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==OO.decoderConfig.colorSpace){const{colorSpace:DO}=OO.decoderConfig;if("object"!==typeof DO)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const MO=Object.keys(nO);if(null!=DO.primaries&&!MO.includes(DO.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${MO.join(", ")}.`);const TO=Object.keys(OD);if(null!=DO.transfer&&!TO.includes(DO.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${TO.join(", ")}.`);const SO=Object.keys(DD);if(null!=DO.matrix&&!SO.includes(DO.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${SO.join(", ")}.`);if(null!=DO.fullRange&&"boolean"!==typeof DO.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(OO.decoderConfig.codec.startsWith("avc1")||OO.decoderConfig.codec.startsWith("avc3")){if(!iM.test(OO.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(OO.decoderConfig.codec.startsWith("hev1")||OO.decoderConfig.codec.startsWith("hvc1")){if(!YM.test(OO.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(OO.decoderConfig.codec.startsWith("vp8")){if("vp8"!==OO.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(OO.decoderConfig.codec.startsWith("vp09")){if(!WM.test(OO.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(OO.decoderConfig.codec.startsWith("av01")){if(!fM.test(OO.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(UM.some((DO=>OO.decoderConfig.codec.startsWith(DO)))&&!UM.some((DO=>OO.decoderConfig.codec===DO)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${UM.join(", ")}.`);if(null!==DO&&eM(OO.decoderConfig.codec)!==DO)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${OO.decoderConfig.codec}\' does not fit to the track codec \'${DO}\'.`)},lM=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],dM=(OO,DO)=>{if(!OO)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof OO)throw new TypeError("Audio chunk metadata must be an object.");if(!OO.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof OO.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof OO.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!lM.some((DO=>OO.decoderConfig.codec.startsWith(DO))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(OO.decoderConfig.sampleRate)||OO.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(OO.decoderConfig.numberOfChannels)||OO.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==OO.decoderConfig.description&&!TD(OO.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(OO.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==OO.decoderConfig.codec&&"mp4a.6B"!==OO.decoderConfig.codec&&"mp4a.6b"!==OO.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(OO.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(OO.decoderConfig.codec.startsWith("mp3")||OO.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==OO.decoderConfig.codec&&"mp4a.69"!==OO.decoderConfig.codec&&"mp4a.6B"!==OO.decoderConfig.codec&&"mp4a.6b"!==OO.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(OO.decoderConfig.codec.startsWith("opus")){if("opus"!==OO.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(OO.decoderConfig.description&&OO.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(OO.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==OO.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!OO.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(OO.decoderConfig.codec.startsWith("flac")){if("flac"!==OO.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const DO=42;if(!OO.decoderConfig.description||OO.decoderConfig.description.byteLength<DO)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(OO.decoderConfig.codec.startsWith("ac-3")||OO.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==OO.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(OO.decoderConfig.codec.startsWith("ec-3")||OO.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==OO.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(OO.decoderConfig.codec.startsWith("dts")){if(!sM.includes(OO.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${sM.join(", ")}.`)}else if((OO.decoderConfig.codec.startsWith("pcm")||OO.decoderConfig.codec.startsWith("ulaw")||OO.decoderConfig.codec.startsWith("alaw"))&&!pM.includes(OO.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${pM.join(", ")}).`);if(null!==DO&&eM(OO.decoderConfig.codec)!==DO)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${OO.decoderConfig.codec}\' does not fit to the track codec \'${DO}\'.`)},qM=OO=>{if(!OO)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof OO)throw new TypeError("Subtitle metadata must be an object.");if(!OO.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof OO.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof OO.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var hM;!function(OO){OO[OO.FrameCount=1]="FrameCount",OO[OO.FileSize=2]="FileSize",OO[OO.Toc=4]="Toc"}(hM||(hM={}));class rM{constructor(OO,DO,MO,TO,SO){this.bytes=OO,this.view=DO,this.offset=MO,this.start=TO,this.end=SO,this.bufferPos=TO-MO}static tempFromBytes(OO){return new rM(OO,VO(OO),0,0,OO.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(OO){this.bufferPos=OO-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(OO){this.bufferPos+=OO}slice(OO){let DO=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-OO;if(OO<this.start||OO+DO>this.end)throw new RangeError("Slicing outside of original slice.");return new rM(this.bytes,this.view,this.offset,OO,OO+DO)}}const cM=(OO,DO)=>{if(OO.filePos<OO.start||OO.filePos+DO>OO.end)throw new RangeError(`Tried reading [${OO.filePos}, ${OO.filePos+DO}), but slice is [${OO.start}, ${OO.end}). This is likely an internal error, please report it alongside the file that caused it.`)},JM=(OO,DO)=>{cM(OO,DO);const MO=OO.bytes.subarray(OO.bufferPos,OO.bufferPos+DO);return OO.bufferPos+=DO,MO};var BM,mM;!function(OO){OO[OO.Unsynchronisation=128]="Unsynchronisation",OO[OO.ExtendedHeader=64]="ExtendedHeader",OO[OO.ExperimentalIndicator=32]="ExperimentalIndicator",OO[OO.Footer=16]="Footer"}(BM||(BM={})),function(OO){OO[OO.ISO_8859_1=0]="ISO_8859_1",OO[OO.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",OO[OO.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",OO[OO.UTF_8=3]="UTF_8"}(mM||(mM={}));class FM{constructor(OO){this.mutex=new SD,this.trackTimestampInfo=new WeakMap,this.output=OO}onTrackClose(OO){}validateTimestamp(OO,DO,MO){let TO=this.trackTimestampInfo.get(OO);if(TO){if(MO&&(TO.maxTimestampBeforeLastKeyPacket=TO.maxTimestamp),null!==TO.maxTimestampBeforeLastKeyPacket&&DO<TO.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${DO}s, but largest timestamp is ${TO.maxTimestampBeforeLastKeyPacket}s.`);TO.maxTimestamp=Math.max(TO.maxTimestamp,DO)}else{if(!MO)throw new Error("First packet must be a key packet.");TO={maxTimestamp:DO,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(OO,TO)}}}const tM=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const oM=OO=>{const DO=Math.floor(OO/36e5),MO=Math.floor(OO%36e5/6e4),TO=Math.floor(OO%6e4/1e3),SO=OO%1e3;return DO.toString().padStart(2,"0")+":"+MO.toString().padStart(2,"0")+":"+TO.toString().padStart(2,"0")+"."+SO.toString().padStart(3,"0")};class vM{constructor(OO){this.writer=OO,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(OO){this.helperView.setUint32(0,OO,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(OO){this.helperView.setUint32(0,Math.floor(OO/2**32),!1),this.helperView.setUint32(4,OO,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(OO){for(let DO=0;DO<OO.length;DO++)this.helperView.setUint8(DO%8,OO.charCodeAt(DO)),DO%8===7&&this.writer.write(this.helper);OO.length%8!==0&&this.writer.write(this.helper.subarray(0,OO.length%8))}writeBox(OO){if(this.offsets.set(OO,this.writer.getPos()),OO.contents&&!OO.children)this.writeBoxHeader(OO,OO.size??OO.contents.byteLength+8),this.writer.write(OO.contents);else{const DO=this.writer.getPos();if(this.writeBoxHeader(OO,0),OO.contents&&this.writer.write(OO.contents),OO.children)for(const SO of OO.children)SO&&this.writeBox(SO);const MO=this.writer.getPos(),TO=OO.size??MO-DO;this.writer.seek(DO),this.writeBoxHeader(OO,TO),this.writer.seek(MO)}}writeBoxHeader(OO,DO){this.writeU32(OO.largeSize?1:DO),this.writeAscii(OO.type),OO.largeSize&&this.writeU64(DO)}measureBoxHeader(OO){return 8+(OO.largeSize?8:0)}patchBox(OO){const DO=this.offsets.get(OO);qO(void 0!==DO);const MO=this.writer.getPos();this.writer.seek(DO),this.writeBox(OO),this.writer.seek(MO)}measureBox(OO){if(OO.contents&&!OO.children){return this.measureBoxHeader(OO)+OO.contents.byteLength}{let DO=this.measureBoxHeader(OO);if(OO.contents&&(DO+=OO.contents.byteLength),OO.children)for(const MO of OO.children)MO&&(DO+=this.measureBox(MO));return DO}}}const VM=new Uint8Array(8),bM=new DataView(VM.buffer),GM=OO=>[(OO%256+256)%256],nM=OO=>(bM.setUint16(0,OO,!1),[VM[0],VM[1]]),OT=OO=>(bM.setInt16(0,OO,!1),[VM[0],VM[1]]),DT=OO=>(bM.setUint32(0,OO,!1),[VM[1],VM[2],VM[3]]),MT=OO=>(bM.setUint32(0,OO,!1),[VM[0],VM[1],VM[2],VM[3]]),TT=OO=>(bM.setInt32(0,OO,!1),[VM[0],VM[1],VM[2],VM[3]]),ST=OO=>(bM.setUint32(0,Math.floor(OO/2**32),!1),bM.setUint32(4,OO,!1),[VM[0],VM[1],VM[2],VM[3],VM[4],VM[5],VM[6],VM[7]]),HT=OO=>(bM.setInt32(0,Math.floor(OO/2**32),!1),bM.setUint32(4,OO,!1),[VM[0],VM[1],VM[2],VM[3],VM[4],VM[5],VM[6],VM[7]]),IT=OO=>(bM.setInt16(0,256*OO,!1),[VM[0],VM[1]]),uT=OO=>(bM.setInt32(0,65536*OO,!1),[VM[0],VM[1],VM[2],VM[3]]),kT=OO=>(bM.setInt32(0,2**30*OO,!1),[VM[0],VM[1],VM[2],VM[3]]),aT=(OO,DO)=>{const MO=[];let TO=OO;do{let OO=127&TO;TO>>=7,MO.length>0&&(OO|=128),MO.push(OO),void 0!==DO&&DO--}while(TO>0||DO);return MO.reverse()},QT=function(OO){let DO=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const MO=Array(OO.length).fill(null).map(((DO,MO)=>OO.charCodeAt(MO)));return DO&&MO.push(0),MO},LT=OO=>[uT(OO[0]),uT(OO[1]),kT(OO[2]),uT(OO[3]),uT(OO[4]),kT(OO[5]),uT(OO[6]),uT(OO[7]),kT(OO[8])],gT=(OO,DO,MO)=>({type:OO,contents:DO&&new Uint8Array(DO.flat(10)),children:MO}),zT=(OO,DO,MO,TO,SO)=>gT(OO,[GM(DO),DT(MO),TO??[]],SO),ET=()=>gT("styp",[QT("iso5"),MT(0),QT("iso5"),QT("iso6"),QT("mp41"),QT("cmfc"),QT("dash")]),PT=(OO,DO)=>{const MO=Math.max(0,OO.minWrittenTimestamp);let TO=Math.max(0,OO.maxWrittenEndTimestamp-MO);return Number.isFinite(TO)||(TO=0),zT("sidx",1,0,[MT(1),MT(FS),ST(oS(MO,FS)),ST(0),nM(0),nM(1),MT(2147483647&DO),MT(oS(TO,FS)),MT(0)])},xT=OO=>({type:"mdat",largeSize:OO}),XT=OO=>gT("moov",void 0,[pT(OO.creationTime,OO.trackDatas),...OO.trackDatas.map((DO=>wT(DO,OO.creationTime))),OO.isFragmented?IS(OO.trackDatas):null,CS(OO)]),pT=(OO,DO)=>{const MO=Math.max(0,...DO.map((OO=>Math.max(0,oS(vS(OO),FS)+oS(OO.startTimestampOffset??0,FS))))),TO=Math.max(0,...DO.map((OO=>OO.track.id)))+1,SO=!FO(OO)||!FO(MO),HO=SO?ST:MT;return zT("mvhd",+SO,0,[HO(OO),HO(OO),MT(FS),HO(MO),uT(1),IT(1),Array(10).fill(0),LT(rO),Array(24).fill(0),MT(TO)])},wT=(OO,DO)=>{const MO=tS(OO),TO=null!==OO.startTimestampOffset&&0!==OO.startTimestampOffset;return gT("trak",void 0,[CT(OO,DO),TO?ZT(OO):null,KT(OO,DO),void 0!==MO.name?gT("udta",void 0,[gT("name",[...GO.encode(MO.name)])]):null])},CT=(OO,DO)=>{const MO=Math.max(0,oS(vS(OO),FS)+oS(OO.startTimestampOffset??0,FS)),TO=!FO(DO)||!FO(MO),SO=TO?ST:MT;let HO;if("video"===OO.type&&OO.track.metadata.transformationMatrix)HO=OO.track.metadata.transformationMatrix;else if("video"===OO.type){const{rotation:DO,flip:MO}=OO.track.metadata;HO=((OO,DO,MO)=>{const[TO,SO,,HO,IO]=OO,uO=Math.abs(TO)*DO+Math.abs(HO)*MO,kO=Math.abs(SO)*DO+Math.abs(IO)*MO;return BO(BO(JO(-DO/2,-MO/2),OO),JO(uO/2,kO/2))})(BO(cO(DO??0),[MO?-1:1,0,0,0,1,0,0,0,1]),OO.info.width,OO.info.height)}else HO=rO;let IO=2;!1!==OO.track.metadata.disposition?.default&&(IO|=1);const uO="video"===OO.type?0:"audio"===OO.type?1:"subtitle"===OO.type?2:ID(OO);return zT("tkhd",+TO,IO,[SO(DO),SO(DO),MT(OO.track.id),MT(0),SO(MO),Array(8).fill(0),nM(0),nM(uO),IT("audio"===OO.type?1:0),nM(0),LT(HO),uT("video"===OO.type?OO.info.width:0),uT("video"===OO.type?OO.info.height:0)])},ZT=OO=>{const DO=OO.startTimestampOffset;if(qO(null!==DO),DO>0){const MO=oS(DO,FS),TO=oS(vS(OO),FS),SO=!FO(MO)||!FO(TO),HO=SO?ST:MT,IO=SO?HT:TT;return gT("edts",void 0,[zT("elst",SO?1:0,0,[MT(2),HO(MO),IO(-1),uT(1),HO(TO),IO(0),uT(1)])])}{const TO=oS(-DO,OO.timescale),SO=Math.max(0,oS(vS(OO),FS)+oS(DO,FS)),HO=!((MO=TO)>=-(2**31)&&MO<2**31)||!FO(SO),IO=HO?ST:MT,uO=HO?HT:TT;return gT("edts",void 0,[zT("elst",HO?1:0,0,[MT(1),IO(SO),uO(TO),uT(1)])])}var MO},KT=(OO,DO)=>gT("mdia",void 0,[UT(OO,DO),RT(!0,sT[OO.type],AT[OO.type]),jT(OO)]),UT=(OO,DO)=>{const MO=oS(vS(OO),OO.timescale),TO=!FO(DO)||!FO(MO),SO=TO?ST:MT;return zT("mdhd",+TO,0,[SO(DO),SO(DO),MT(OO.timescale),SO(MO),nM(NS(OO.track.metadata.languageCode??kD)),nM(0)])},sT={video:"vide",audio:"soun",subtitle:"text"},AT={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},RT=function(OO,DO,MO){let TO=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return zT("hdlr",0,0,[OO?QT("mhlr"):MT(0),QT(DO),QT(TO),MT(0),MT(0),QT(MO,!0)])},jT=OO=>gT("minf",void 0,[eT[OO.type](),yT(),WT(OO)]),eT={video:()=>zT("vmhd",0,1,[nM(0),nM(0),nM(0),nM(0)]),audio:()=>zT("smhd",0,0,[nM(0),nM(0)]),subtitle:()=>zT("nmhd",0,0)},yT=()=>gT("dinf",void 0,[iT()]),iT=()=>zT("dref",0,0,[MT(1)],[YT()]),YT=()=>zT("url ",0,1),WT=OO=>{const DO=OO.compositionTimeOffsetTable.length>1||OO.compositionTimeOffsetTable.some((OO=>0!==OO.sampleCompositionTimeOffset));return gT("stbl",void 0,[fT(OO),nT(OO),DO?SS(OO):null,DO?HS(OO):null,DS(OO),MS(OO),TS(OO),OS(OO)])},fT=OO=>{let DO;if("video"===OO.type)DO=NT(eS(OO.track.source._codec,OO.info.decoderConfig.codec),OO);else if("audio"===OO.type){const MO=iS(OO.track.source._codec,OO.info.decoderConfig.codec,OO.muxer.isQuickTime);qO(MO),DO=rT(MO,OO)}else"subtitle"===OO.type&&(DO=GT(WS[OO.track.source._codec],OO));return qO(DO),zT("stsd",0,0,[MT(1)],[DO])},NT=(OO,DO)=>gT(OO,[Array(6).fill(0),nM(1),nM(0),nM(0),Array(12).fill(0),nM(DO.info.width),nM(DO.info.height),MT(4718592),MT(4718592),MT(0),nM(1),GM(18),QT(fD),Array(13).fill(0),nM(DO.info.hasAlphaChannel?32:24),OT(65535)],[yS[DO.track.source._codec]?.(DO)??null,dT(DO),MD(DO.info.decoderConfig.colorSpace)?null:qT(DO),lT(DO)]),lT=OO=>0===OO.avgBitrate&&0===OO.maxBitrate?null:gT("btrt",[MT(0),MT(OO.maxBitrate),MT(OO.avgBitrate)]),dT=OO=>OO.info.pixelAspectRatio.num===OO.info.pixelAspectRatio.den?null:gT("pasp",[MT(OO.info.pixelAspectRatio.num),MT(OO.info.pixelAspectRatio.den)]),qT=OO=>{const DO=OO.info.decoderConfig.colorSpace;return gT("colr",[QT(OO.muxer.isQuickTime?"nclc":"nclx"),nM(null!=DO?.primaries?nO[DO.primaries]:2),nM(null!=DO?.transfer?OD[DO.transfer]:2),nM(null!=DO?.matrix?DD[DO.matrix]:2),OO.muxer.isQuickTime?[]:GM((DO?.fullRange?1:0)<<7)])},hT=OO=>{if(!OO.info.decoderConfig)return null;const DO=OO.info.decoderConfig,MO=DO.codec.split("."),TO=Number(MO[1]),SO=Number(MO[2]),HO=(Number(MO[3])<<4)+((MO[4]?Number(MO[4]):1)<<1)+(MO[8]?Number(MO[8]):Number(DO.colorSpace?.fullRange??0)),IO=MO[5]?Number(MO[5]):DO.colorSpace?.primaries?nO[DO.colorSpace.primaries]:1,uO=MO[6]?Number(MO[6]):DO.colorSpace?.transfer?OD[DO.colorSpace.transfer]:1,kO=MO[7]?Number(MO[7]):DO.colorSpace?.matrix?DD[DO.colorSpace.matrix]:1;return zT("vpcC",1,0,[GM(TO),GM(SO),GM(HO),GM(IO),GM(uO),GM(kO),nM(0)])},rT=(OO,DO)=>{let MO,TO=0,SO=16;const HO=pM.includes(DO.track.source._codec);if(HO){const OO=DO.track.source._codec,{sampleSize:MO}=jM(OO);SO=8*MO,SO>16&&(TO=1)}if(DO.muxer.isQuickTime&&(TO=1),0===TO)MO=[Array(6).fill(0),nM(1),nM(TO),nM(0),MT(0),nM(DO.info.numberOfChannels),nM(SO),nM(0),nM(0),nM(DO.info.sampleRate<65536?DO.info.sampleRate:0),nM(0)];else{const OO=HO?0:-2;MO=[Array(6).fill(0),nM(1),nM(TO),nM(0),MT(0),nM(DO.info.numberOfChannels),nM(Math.min(SO,16)),OT(OO),nM(0),nM(DO.info.sampleRate<65536?DO.info.sampleRate:0),nM(0),HO?[MT(1),MT(SO/8),MT(DO.info.numberOfChannels*SO/8)]:[MT(0),MT(0),MT(0)],MT(2)]}return gT(OO,MO,[YS(DO.track.source._codec,DO.muxer.isQuickTime)?.(DO)??null,lT(DO)])},cT=OO=>{let DO;switch(OO.track.source._codec){case"aac":DO=64;break;case"mp3":DO=107;break;case"vorbis":DO=221;break;default:throw new Error(`Unhandled audio codec: ${OO.track.source._codec}`)}let MO=[...GM(DO),...GM(21),...DT(0),...MT(OO.maxBitrate),...MT(OO.avgBitrate)];if(OO.info.decoderConfig.description){const DO=vO(OO.info.decoderConfig.description);MO=[...MO,...GM(5),...aT(DO.byteLength),...DO]}return MO=[...nM(1),...GM(0),...GM(4),...aT(MO.length),...MO,...GM(6),...GM(1),...GM(2)],MO=[...GM(3),...aT(MO.length),...MO],zT("esds",0,0,MO)},JT=OO=>gT("wave",void 0,[BT(OO),mT(OO),gT("\\0\\0\\0\\0")]),BT=OO=>gT("frma",[QT(iS(OO.track.source._codec,OO.info.decoderConfig.codec,OO.muxer.isQuickTime))]),mT=OO=>{const{littleEndian:DO}=jM(OO.track.source._codec);return gT("enda",[nM(+DO)])},FT=OO=>{let DO=OO.info.numberOfChannels,MO=3840,TO=OO.info.sampleRate,SO=0,HO=0,IO=new Uint8Array(0);const uO=OO.info.decoderConfig?.description;if(uO){qO(uO.byteLength>=18);const OO=vO(uO),kO=MM(OO);DO=kO.outputChannelCount,MO=kO.preSkip,TO=kO.inputSampleRate,SO=kO.outputGain,HO=kO.channelMappingFamily,kO.channelMappingTable&&(IO=kO.channelMappingTable)}return gT("dOps",[GM(0),GM(DO),nM(MO),MT(TO),OT(SO),GM(HO),...IO])},tT=OO=>{const DO=OO.info.decoderConfig?.description;qO(DO);const MO=vO(DO);return zT("dfLa",0,0,[...MO.subarray(4)])},oT=OO=>{const{littleEndian:DO,sampleSize:MO}=jM(OO.track.source._codec);return zT("pcmC",0,0,[GM(+DO),GM(8*MO)])},vT=OO=>{qO(OO.info.primingPacket);const DO=(OO=>{if(OO.length<7)return null;if(11!==OO[0]||119!==OO[1])return null;const DO=new KD(OO);DO.skipBits(16),DO.skipBits(16);const MO=DO.readBits(2);if(3===MO)return null;const TO=DO.readBits(6),SO=DO.readBits(5);if(SO>8)return null;const HO=DO.readBits(3),IO=DO.readBits(3);return 0!==(1&IO)&&1!==IO&&DO.skipBits(2),0!==(4&IO)&&DO.skipBits(2),2===IO&&DO.skipBits(2),{fscod:MO,bsid:SO,bsmod:HO,acmod:IO,lfeon:DO.readBits(1),bitRateCode:Math.floor(TO/2)}})(OO.info.primingPacket.data);if(!DO)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const MO=new Uint8Array(3),TO=new KD(MO);return TO.writeBits(2,DO.fscod),TO.writeBits(5,DO.bsid),TO.writeBits(3,DO.bsmod),TO.writeBits(3,DO.acmod),TO.writeBits(1,DO.lfeon),TO.writeBits(5,DO.bitRateCode),TO.writeBits(5,0),gT("dac3",[...MO])},VT=OO=>{qO(OO.info.primingPacket);const DO=(OO=>{if(OO.length<6)return null;if(11!==OO[0]||119!==OO[1])return null;const DO=new KD(OO);DO.skipBits(16);const MO=DO.readBits(2);if(DO.skipBits(3),0!==MO&&2!==MO)return null;const TO=DO.readBits(11),SO=DO.readBits(2);let HO,IO=0;3===SO?(IO=DO.readBits(2),HO=3):HO=DO.readBits(2);const uO=DO.readBits(3),kO=DO.readBits(1),aO=DO.readBits(5);if(aO<11||aO>16)return null;const QO=SM[HO];let LO;return LO=SO<3?YD[SO]/1e3:WD[IO]/1e3,{dataRate:Math.round((TO+1)*LO/(16*QO)),substreams:[{fscod:SO,fscod2:IO,bsid:aO,bsmod:0,acmod:uO,lfeon:kO,numDepSub:0,chanLoc:0}]}})(OO.info.primingPacket.data);if(!DO)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let MO=16;for(const IO of DO.substreams)MO+=23,IO.numDepSub>0?MO+=9:MO+=1;const TO=Math.ceil(MO/8),SO=new Uint8Array(TO),HO=new KD(SO);HO.writeBits(13,DO.dataRate),HO.writeBits(3,DO.substreams.length-1);for(const IO of DO.substreams)HO.writeBits(2,IO.fscod),HO.writeBits(5,IO.bsid),HO.writeBits(1,0),HO.writeBits(1,0),HO.writeBits(3,IO.bsmod),HO.writeBits(3,IO.acmod),HO.writeBits(1,IO.lfeon),HO.writeBits(3,0),HO.writeBits(4,IO.numDepSub),IO.numDepSub>0?HO.writeBits(9,IO.chanLoc):HO.writeBits(1,0);return gT("dec3",[...SO])},bT=OO=>{qO(OO.info.primingPacket);const DO=zM(OO.info.primingPacket.data);if(!DO)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return gT("ddts",[...xM(DO)])},GT=(OO,DO)=>gT(OO,[Array(6).fill(0),nM(1)],[fS[DO.track.source._codec](DO),lT(DO)]),nT=OO=>zT("stts",0,0,[MT(OO.timeToSampleTable.length),OO.timeToSampleTable.map((OO=>[MT(OO.sampleCount),MT(OO.sampleDelta)]))]),OS=OO=>{if(OO.samples.every((OO=>"key"===OO.type)))return null;const DO=[...OO.samples.entries()].filter((OO=>{let[,DO]=OO;return"key"===DO.type}));return zT("stss",0,0,[MT(DO.length),DO.map((OO=>{let[DO]=OO;return MT(DO+1)}))])},DS=OO=>zT("stsc",0,0,[MT(OO.compactlyCodedChunkTable.length),OO.compactlyCodedChunkTable.map((OO=>[MT(OO.firstChunk),MT(OO.samplesPerChunk),MT(1)]))]),MS=OO=>{if("audio"===OO.type&&OO.info.requiresPcmTransformation){const{sampleSize:DO}=jM(OO.track.source._codec);return zT("stsz",0,0,[MT(DO*OO.info.numberOfChannels),MT(OO.samples.reduce(((DO,MO)=>DO+oS(MO.duration,OO.timescale)),0))])}return zT("stsz",0,0,[MT(0),MT(OO.samples.length),OO.samples.map((OO=>MT(OO.size)))])},TS=OO=>OO.finalizedChunks.length>0&&mO(OO.finalizedChunks).offset>=2**32?zT("co64",0,0,[MT(OO.finalizedChunks.length),OO.finalizedChunks.map((OO=>ST(OO.offset)))]):zT("stco",0,0,[MT(OO.finalizedChunks.length),OO.finalizedChunks.map((OO=>MT(OO.offset)))]),SS=OO=>zT("ctts",1,0,[MT(OO.compositionTimeOffsetTable.length),OO.compositionTimeOffsetTable.map((OO=>[MT(OO.sampleCount),TT(OO.sampleCompositionTimeOffset)]))]),HS=OO=>{let DO=1/0,MO=-1/0,TO=1/0,SO=-1/0;qO(OO.compositionTimeOffsetTable.length>0),qO(OO.samples.length>0);for(let IO=0;IO<OO.compositionTimeOffsetTable.length;IO++){const TO=OO.compositionTimeOffsetTable[IO];DO=Math.min(DO,TO.sampleCompositionTimeOffset),MO=Math.max(MO,TO.sampleCompositionTimeOffset)}for(let IO=0;IO<OO.samples.length;IO++){const DO=OO.samples[IO];TO=Math.min(TO,oS(DO.timestamp,OO.timescale)),SO=Math.max(SO,oS(DO.timestamp+DO.duration,OO.timescale))}const HO=Math.max(-DO,0);return SO>=2**31?null:zT("cslg",0,0,[TT(HO),TT(DO),TT(MO),TT(TO),TT(SO)])},IS=OO=>gT("mvex",void 0,OO.map(uS)),uS=OO=>zT("trex",0,0,[MT(OO.track.id),MT(1),MT(0),MT(0),MT(0)]),kS=(OO,DO)=>gT("moof",void 0,[aS(OO),...DO.map(LS)]),aS=OO=>zT("mfhd",0,0,[MT(OO)]),QS=OO=>{let DO=0,MO=0;const TO="delta"===OO.type;return MO|=+TO,DO|=TO?1:2,DO<<24|MO<<16},LS=OO=>gT("traf",void 0,[gS(OO),zS(OO),ES(OO)]),gS=OO=>{qO(OO.currentChunk);let DO=0;DO|=8,DO|=16,DO|=32,DO|=131072;const MO=OO.currentChunk.samples[1]??OO.currentChunk.samples[0],TO={duration:MO.timescaleUnitsToNextSample,size:MO.size,flags:QS(MO)};return zT("tfhd",0,131128,[MT(OO.track.id),MT(TO.duration),MT(TO.size),MT(TO.flags)])},zS=OO=>(qO(OO.currentChunk),zT("tfdt",1,0,[ST(oS(OO.currentChunk.startTimestamp,OO.timescale))])),ES=OO=>{qO(OO.currentChunk);const DO=OO.currentChunk.samples.map((OO=>OO.timescaleUnitsToNextSample)),MO=OO.currentChunk.samples.map((OO=>OO.size)),TO=OO.currentChunk.samples.map(QS),SO=OO.currentChunk.samples.map((DO=>oS(DO.timestamp-DO.decodeTimestamp,OO.timescale))),HO=new Set(DO),IO=new Set(MO),uO=new Set(TO),kO=new Set(SO),aO=2===uO.size&&TO[0]!==TO[1],QO=HO.size>1,LO=IO.size>1,gO=!aO&&uO.size>1,zO=kO.size>1||[...kO].some((OO=>0!==OO));let EO=0;return EO|=1,EO|=4*+aO,EO|=256*+QO,EO|=512*+LO,EO|=1024*+gO,EO|=2048*+zO,zT("trun",1,EO,[MT(OO.currentChunk.samples.length),MT(OO.currentChunk.offset-OO.currentChunk.moofOffset||0),aO?MT(TO[0]):[],OO.currentChunk.samples.map(((OO,HO)=>[QO?MT(DO[HO]):[],LO?MT(MO[HO]):[],gO?MT(TO[HO]):[],zO?TT(SO[HO]):[]]))])},PS=OO=>zT("tfra",1,0,[MT(OO.track.id),MT(63),MT(OO.finalizedChunks.length),OO.finalizedChunks.map((DO=>[ST(oS(DO.samples[0].timestamp,OO.timescale)),ST(DO.moofOffset),MT(DO.trafIndex+1),MT(1),MT(1)]))]),xS=()=>zT("mfro",0,0,[MT(0)]),XS=()=>gT("vtte"),pS=(OO,DO,MO,TO,SO)=>gT("vttc",void 0,[null!==SO?gT("vsid",[TT(SO)]):null,null!==MO?gT("iden",[...GO.encode(MO)]):null,null!==DO?gT("ctim",[...GO.encode(oM(DO))]):null,null!==TO?gT("sttg",[...GO.encode(TO)]):null,gT("payl",[...GO.encode(OO)])]),wS=OO=>gT("vtta",[...GO.encode(OO)]),CS=OO=>{const DO=[],MO=OO.format._options.metadataFormat??"auto",TO=OO.output._metadataTags;if("mdir"===MO||"auto"===MO&&!OO.isQuickTime){const OO=AS(TO);OO&&DO.push(OO)}else if("mdta"===MO){const OO=RS(TO);OO&&DO.push(OO)}else("udta"===MO||"auto"===MO&&OO.isQuickTime)&&ZS(DO,OO.output._metadataTags);return 0===DO.length?null:gT("udta",void 0,DO)},ZS=(OO,DO)=>{for(const{key:MO,value:TO}of ED(DO))switch(MO){case"title":OO.push(KS("\\xa9nam",TO));break;case"description":OO.push(KS("\\xa9des",TO));break;case"artist":OO.push(KS("\\xa9ART",TO));break;case"album":OO.push(KS("\\xa9alb",TO));break;case"albumArtist":OO.push(KS("albr",TO));break;case"genre":OO.push(KS("\\xa9gen",TO));break;case"date":OO.push(KS("\\xa9day",TO.toISOString().slice(0,10)));break;case"comment":OO.push(KS("\\xa9cmt",TO));break;case"lyrics":OO.push(KS("\\xa9lyr",TO));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:ID(MO)}if(DO.raw)for(const MO in DO.raw){const TO=DO.raw[MO];null==TO||4!==MO.length||OO.some((OO=>OO.type===MO))||("string"===typeof TO?OO.push(KS(MO,TO)):TO instanceof Uint8Array&&OO.push(gT(MO,Array.from(TO))))}},KS=(OO,DO)=>{const MO=GO.encode(DO);return gT(OO,[nM(MO.length),nM(NS("und")),Array.from(MO)])},US={"image/jpeg":13,"image/png":14,"image/bmp":27},sS=(OO,DO)=>{const MO=[];for(const{key:TO,value:SO}of ED(OO))switch(TO){case"title":MO.push({key:DO?"title":"\\xa9nam",value:jS(SO)});break;case"description":MO.push({key:DO?"description":"\\xa9des",value:jS(SO)});break;case"artist":MO.push({key:DO?"artist":"\\xa9ART",value:jS(SO)});break;case"album":MO.push({key:DO?"album":"\\xa9alb",value:jS(SO)});break;case"albumArtist":MO.push({key:DO?"album_artist":"aART",value:jS(SO)});break;case"comment":MO.push({key:DO?"comment":"\\xa9cmt",value:jS(SO)});break;case"genre":MO.push({key:DO?"genre":"\\xa9gen",value:jS(SO)});break;case"beatsPerMinute":DO||MO.push({key:"tmpo",value:gT("data",[MT(21),MT(0),nM(SO)])});break;case"lyrics":MO.push({key:DO?"lyrics":"\\xa9lyr",value:jS(SO)});break;case"date":MO.push({key:DO?"date":"\\xa9day",value:jS(SO.toISOString().slice(0,10))});break;case"images":for(const OO of SO)"coverFront"===OO.kind&&MO.push({key:"covr",value:gT("data",[MT(US[OO.mimeType]??0),MT(0),Array.from(OO.data)])});break;case"trackNumber":if(DO){const DO=void 0!==OO.tracksTotal?`${SO}/${OO.tracksTotal}`:SO.toString();MO.push({key:"track",value:jS(DO)})}else MO.push({key:"trkn",value:gT("data",[MT(0),MT(0),nM(0),nM(SO),nM(OO.tracksTotal??0),nM(0)])});break;case"discNumber":DO||MO.push({key:"disc",value:gT("data",[MT(0),MT(0),nM(0),nM(SO),nM(OO.discsTotal??0),nM(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:ID(TO)}if(OO.raw)for(const TO in OO.raw){const SO=OO.raw[TO];null==SO||!DO&&4!==TO.length||MO.some((OO=>OO.key===TO))||("string"===typeof SO?MO.push({key:TO,value:jS(SO)}):SO instanceof Uint8Array?MO.push({key:TO,value:gT("data",[MT(0),MT(0),Array.from(SO)])}):SO instanceof CD&&MO.push({key:TO,value:gT("data",[MT(US[SO.mimeType]??0),MT(0),Array.from(SO.data)])}))}return MO},AS=OO=>{const DO=sS(OO,!1);return 0===DO.length?null:zT("meta",0,0,void 0,[RT(!1,"mdir","","appl"),gT("ilst",void 0,DO.map((OO=>gT(OO.key,void 0,[OO.value]))))])},RS=OO=>{const DO=sS(OO,!0);return 0===DO.length?null:gT("meta",void 0,[RT(!1,"mdta",""),zT("keys",0,0,[MT(DO.length)],DO.map((OO=>gT("mdta",[...GO.encode(OO.key)])))),gT("ilst",void 0,DO.map(((OO,DO)=>{const MO=String.fromCharCode(...MT(DO+1));return gT(MO,void 0,[OO.value])})))])},jS=OO=>gT("data",[MT(1),MT(0),...GO.encode(OO)]),eS=(OO,DO)=>{switch(OO){case"avc":return DO.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return DO}},yS={avc:OO=>OO.info.decoderConfig&&gT("avcC",[...vO(OO.info.decoderConfig.description)]),hevc:OO=>OO.info.decoderConfig&&gT("hvcC",[...vO(OO.info.decoderConfig.description)]),vp8:hT,vp9:hT,av1:OO=>gT("av1C",AM(OO.info.decoderConfig.codec)),prores:null},iS=(OO,DO,MO)=>{switch(OO){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return DO}if(MO)switch(OO){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(OO){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},YS=(OO,DO)=>{switch(OO){case"aac":case"mp3":case"vorbis":return cT;case"opus":return FT;case"flac":return tT;case"ac3":return vT;case"eac3":return VT;case"dts":return bT}if(DO)switch(OO){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return JT}else switch(OO){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return oT}return null},WS={webvtt:"wvtt"},fS={webvtt:OO=>gT("vttC",[...GO.encode(OO.info.config.description)])},NS=OO=>{qO(3===OO.length);let DO=0;for(let MO=0;MO<3;MO++)DO<<=5,DO+=OO.charCodeAt(MO)-96;return DO};class lS{constructor(OO,DO){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,OO._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=OO,OO._setMonotonicity(DO),OO._writerAcquired=!0}start(){qO(!this.started),this.target._start(),this.started=!0}write(OO){qO(this.started&&!this.finalized),this.maybeTrackWrites(OO),this.target._write(OO,this.pos),this.pos+=OO.byteLength}seek(OO){this.pos=OO}getPos(){return this.pos}async flush(){return qO(this.started&&!this.finalized),this.target._flush()}async finalize(){qO(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(OO){if(!this.trackedWrites)return;let DO=this.getPos();if(DO<this.trackedStart){if(DO+OO.byteLength<=this.trackedStart)return;OO=OO.subarray(this.trackedStart-DO),DO=0}const MO=DO+OO.byteLength-this.trackedStart;let TO=this.trackedWrites.byteLength;for(;TO<MO;)TO*=2;if(TO!==this.trackedWrites.byteLength){const OO=new Uint8Array(TO);OO.set(this.trackedWrites,0),this.trackedWrites=OO}this.trackedWrites.set(OO,DO-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,DO+OO.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const OO={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,OO}}MO(14);class dS extends pD{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(OO){!1!==this._monotonicity&&(this._monotonicity=OO)}_dispatchWrite(OO,DO){this.onwrite?.(OO,DO),this._emit("write",{start:OO,end:DO})}slice(OO){if(!Number.isInteger(OO)||OO<0)throw new TypeError("offset must be a non-negative integer.");return new JS(this,OO)}}const qS=65536,hS=2**32;class rS extends dS{constructor(){let OO=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!OO||"object"!==typeof OO)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==OO.onFinalize&&"function"!==typeof OO.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=OO,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(qS,{maxByteLength:hS})}catch{this._buffer=new ArrayBuffer(qS),this._supportsResize=!1}else this._buffer=new ArrayBuffer(qS);this._bytes=new Uint8Array(this._buffer)}_ensureSize(OO){let DO=this._buffer.byteLength;for(;DO<OO;)DO*=2;if(DO!==this._buffer.byteLength){if(DO>hS)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(DO);else{const OO=new ArrayBuffer(DO),MO=new Uint8Array(OO);MO.set(this._bytes,0),this._buffer=OO,this._bytes=MO}}}_start(){}_write(OO,DO){this._ensureSize(DO+OO.byteLength),this._bytes.set(OO,DO),this._maxPos=Math.max(this._maxPos,DO+OO.byteLength),this._dispatchWrite(DO,DO+OO.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(OO,DO){return this._bytes.slice(OO,DO)}}class cS extends dS{_start(){}_write(OO,DO){this._dispatchWrite(DO,DO+OO.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class JS extends dS{constructor(OO,DO){super(),this._baseTarget=OO,this._offset=DO}_start(){}_write(OO,DO){this._baseTarget._write(OO,this._offset+DO),this._dispatchWrite(DO,DO+OO.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(OO){super._setMonotonicity(OO),this._baseTarget._setMonotonicity(OO)}}class BS{constructor(OO,DO){if(this.rootPath=OO,this.getTarget=DO,"string"!==typeof OO)throw new TypeError("rootPath must be a string.");if("function"!==typeof DO)throw new TypeError("getTarget must be a function.")}}const mS=OO=>{const DO=OO.filePos,MO=JM(OO,9),TO=new KD(MO);if(4095!==TO.readBits(12))return null;TO.skipBits(1);if(0!==TO.readBits(2))return null;const SO=TO.readBits(1),HO=TO.readBits(2)+1,IO=TO.readBits(4);if(15===IO)return null;TO.skipBits(1);const uO=TO.readBits(3);if(0===uO)throw new Error("ADTS frames with channel configuration 0 are not supported.");TO.skipBits(1),TO.skipBits(1),TO.skipBits(1),TO.skipBits(1);const kO=TO.readBits(13);TO.skipBits(11);const aO=TO.readBits(2)+1;if(1!==aO)throw new Error("ADTS frames with more than one AAC frame are not supported.");let QO=null;return 1===SO?OO.filePos-=2:QO=TO.readBits(16),{objectType:HO,samplingFrequencyIndex:IO,channelConfiguration:uO,frameLength:kO,numberOfAacFrames:aO,crcCheck:QO,startPos:DO}},FS=57600,tS=OO=>{const DO={},MO=OO.track;return void 0!==MO.metadata.name&&(DO.name=MO.metadata.name),DO},oS=function(OO,DO){const MO=OO*DO;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(MO):MO},vS=OO=>{if(0===OO.samples.length)return 0;let DO=1/0,MO=-1/0;for(let TO=0;TO<OO.samples.length;TO++){const SO=OO.samples[TO];SO.timestamp<DO&&(DO=SO.timestamp),SO.timestamp+SO.duration>MO&&(MO=SO.timestamp+SO.duration)}return DO===1/0?0:MO-DO};class VS extends FM{constructor(OO,DO){super(OO),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new rS,this.auxWriter=new lS(this.auxTarget,!1),this.auxBoxWriter=new vM(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=HD(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=DO,this.formatOptions={...DO._options},this.isQuickTime=DO instanceof wH,this.isCmaf=DO instanceof pH,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(DO instanceof pH?1/0:1),this.auxWriter.start()}async start(){const OO=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((OO=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:OO instanceof rS)),this.boxWriter=new vM(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof rS&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const OO=await this.output._getInitTarget(),DO=new lS(OO,!0);DO.start(),this.initWriter=DO,this.initBoxWriter=new vM(DO)}const DO=this.output.tracks.some((OO=>OO.isVideoTrack()&&"avc"===OO.source._codec));{const OO=this.initBoxWriter??this.boxWriter;if(qO(OO),this.formatOptions.onFtyp&&OO.writer.startTrackingWrites(),OO.writeBox((OO=>{const DO=512;return OO.isQuickTime?gT("ftyp",[QT("qt  "),MT(DO),QT("qt  ")]):OO.fragmented?OO.cmaf?gT("ftyp",[QT("iso5"),MT(DO),QT("iso5"),QT("iso6"),QT("mp41"),QT("cmfc"),QT("dash")]):gT("ftyp",[QT("iso5"),MT(DO),QT("iso5"),QT("iso6"),QT("mp41")]):gT("ftyp",[QT("isom"),MT(DO),QT("isom"),OO.holdsAvc?QT("avc1"):[],QT("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:DO,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:DO,start:MO}=OO.writer.stopTrackingWrites();this.formatOptions.onFtyp(DO,MO)}this.ftypSize=OO.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const MO of this.output.tracks)if(void 0===MO.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(qO(this.writer),qO(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=xT(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const MO of this.output.tracks)MO.isVideoTrack()&&MO.metadata.decoderConfig?this.getVideoTrackData(MO,MO.metadata.primingPacket??null,{decoderConfig:MO.metadata.decoderConfig}):MO.isAudioTrack()&&MO.metadata.decoderConfig&&this.getAudioTrackData(MO,MO.metadata.primingPacket??null,{decoderConfig:MO.metadata.decoderConfig});OO()}allTracksAreKnown(){for(const OO of this.output.tracks)if(!OO.source._closed&&!this.trackDatas.some((DO=>DO.track===OO)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const OO=this.trackDatas.map((OO=>{if("video"===OO.type)return OO.info.decoderConfig.codec;if("audio"===OO.type)return OO.info.decoderConfig.codec;return{webvtt:"wvtt"}[OO.track.source._codec]}));return(OO=>{let DO=(OO.hasVideo?"video/":OO.hasAudio?"audio/":"application/")+(OO.isQuickTime?"quicktime":"mp4");OO.codecStrings.length>0&&(DO+=`; codecs="${[...new Set(OO.codecStrings)].join(", ")}"`);return DO})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((OO=>"video"===OO.type)),hasAudio:this.trackDatas.some((OO=>"audio"===OO.type)),codecStrings:OO})}getVideoTrackData(OO,DO,MO){const TO=this.trackDatas.find((DO=>DO.track===OO));if(TO)return TO;NM(MO,OO.source._codec),qO(MO),qO(MO.decoderConfig);const SO={...MO.decoderConfig};qO(void 0!==SO.codedWidth),qO(void 0!==SO.codedHeight);let HO=!1;if("avc"!==OO.source._codec||SO.description){if("hevc"===OO.source._codec&&!SO.description){if(!DO)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const OO=tD(DO.data);if(!OO)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");SO.description=(OO=>{const DO=[];DO.push(OO.configurationVersion),DO.push((3&OO.generalProfileSpace)<<6|(1&OO.generalTierFlag)<<5|31&OO.generalProfileIdc),DO.push(OO.generalProfileCompatibilityFlags>>>24&255),DO.push(OO.generalProfileCompatibilityFlags>>>16&255),DO.push(OO.generalProfileCompatibilityFlags>>>8&255),DO.push(255&OO.generalProfileCompatibilityFlags),DO.push(...OO.generalConstraintIndicatorFlags),DO.push(255&OO.generalLevelIdc),DO.push(240|OO.minSpatialSegmentationIdc>>8&15),DO.push(255&OO.minSpatialSegmentationIdc),DO.push(252|3&OO.parallelismType),DO.push(252|3&OO.chromaFormatIdc),DO.push(248|7&OO.bitDepthLumaMinus8),DO.push(248|7&OO.bitDepthChromaMinus8),DO.push(OO.avgFrameRate>>8&255),DO.push(255&OO.avgFrameRate),DO.push((3&OO.constantFrameRate)<<6|(7&OO.numTemporalLayers)<<3|(1&OO.temporalIdNested)<<2|3&OO.lengthSizeMinusOne),DO.push(255&OO.arrays.length);for(const MO of OO.arrays){DO.push((1&MO.arrayCompleteness)<<7|63&MO.nalUnitType),DO.push(MO.nalUnits.length>>8&255),DO.push(255&MO.nalUnits.length);for(const OO of MO.nalUnits){DO.push(OO.length>>8&255),DO.push(255&OO.length);for(let MO=0;MO<OO.length;MO++)DO.push(OO[MO])}}return new Uint8Array(DO)})(OO),HO=!0}}else{if(!DO)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const OO=cD(DO.data);if(!OO)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");SO.description=(OO=>{const DO=[];DO.push(OO.configurationVersion),DO.push(OO.avcProfileIndication),DO.push(OO.profileCompatibility),DO.push(OO.avcLevelIndication),DO.push(252|3&OO.lengthSizeMinusOne),DO.push(224|31&OO.sequenceParameterSets.length);for(const MO of OO.sequenceParameterSets){const OO=MO.byteLength;DO.push(OO>>8),DO.push(255&OO);for(let TO=0;TO<OO;TO++)DO.push(MO[TO])}DO.push(OO.pictureParameterSets.length);for(const MO of OO.pictureParameterSets){const OO=MO.byteLength;DO.push(OO>>8),DO.push(255&OO);for(let TO=0;TO<OO;TO++)DO.push(MO[TO])}if((100===OO.avcProfileIndication||110===OO.avcProfileIndication||122===OO.avcProfileIndication||144===OO.avcProfileIndication)&&null!==OO.chromaFormat){qO(null!==OO.bitDepthLumaMinus8),qO(null!==OO.bitDepthChromaMinus8),qO(null!==OO.sequenceParameterSetExt),DO.push(252|3&OO.chromaFormat),DO.push(248|7&OO.bitDepthLumaMinus8),DO.push(248|7&OO.bitDepthChromaMinus8),DO.push(OO.sequenceParameterSetExt.length);for(const MO of OO.sequenceParameterSetExt){const OO=MO.byteLength;DO.push(OO>>8),DO.push(255&OO);for(let TO=0;TO<OO;TO++)DO.push(MO[TO])}}return new Uint8Array(DO)})(OO),HO=!0}const IO=((OO,DO)=>{const MO=OO<0?-1:1;let TO=0,SO=1,HO=1,IO=0,uO=OO=Math.abs(OO);for(;;){const OO=Math.floor(uO),kO=OO*HO+TO,aO=OO*IO+SO;if(aO>DO)return{num:MO*HO,den:IO};if(TO=HO,SO=IO,HO=kO,IO=aO,uO=1/(uO-OO),!isFinite(uO))break}return{num:MO*HO,den:IO}})(1/(OO.metadata.frameRate??FS),1e6).den,uO=SO.displayAspectWidth,kO=SO.displayAspectHeight,aO=void 0===uO||void 0===kO?{num:1,den:1}:xD({num:uO*SO.codedHeight,den:kO*SO.codedWidth}),QO="ap4h"===SO.codec||"ap4x"===SO.codec,LO={muxer:this,track:OO,type:"video",info:{width:SO.codedWidth,height:SO.codedHeight,pixelAspectRatio:aO,decoderConfig:SO,requiresAnnexBTransformation:HO,hasAlphaChannel:QO},timescale:IO,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:OO.source._nominalBitrate??OO.metadata.averageBitrate??0,maxBitrate:OO.source._nominalBitrate??OO.metadata.bitrate??0};return this.trackDatas.push(LO),this.trackDatas.sort(((OO,DO)=>OO.track.id-DO.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),LO}getAudioTrackData(OO,DO,MO){const TO=this.trackDatas.find((DO=>DO.track===OO));if(TO)return TO;dM(MO,OO.source._codec),qO(MO),qO(MO.decoderConfig);const SO={...MO.decoderConfig};let HO=!1;if("aac"===OO.source._codec&&!SO.description){if(!DO)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const OO=mS(rM.tempFromBytes(DO.data));if(!OO)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const MO=UD[OO.samplingFrequencyIndex],TO=sD[OO.channelConfiguration];if(void 0===MO||void 0===TO)throw new Error("Invalid ADTS frame header.");SO.description=AD({objectType:OO.objectType,outputSampleRate:MO,outputNumberOfChannels:TO}),HO=!0}if(!DO){if("ac3"===OO.source._codec||"eac3"===OO.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===OO.source._codec)throw new Error("DTS requires a priming packet.")}const IO={muxer:this,track:OO,type:"audio",info:{numberOfChannels:MO.decoderConfig.numberOfChannels,sampleRate:MO.decoderConfig.sampleRate,decoderConfig:SO,requiresPcmTransformation:!this.isFragmented&&pM.includes(OO.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:HO,primingPacket:DO},timescale:SO.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:OO.source._nominalBitrate??OO.metadata.averageBitrate??0,maxBitrate:OO.source._nominalBitrate??OO.metadata.bitrate??0};return this.trackDatas.push(IO),this.trackDatas.sort(((OO,DO)=>OO.track.id-DO.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),IO}getSubtitleTrackData(OO,DO){const MO=this.trackDatas.find((DO=>DO.track===OO));if(MO)return MO;qM(DO),qO(DO),qO(DO.config);const TO={muxer:this,track:OO,type:"subtitle",info:{config:DO.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:OO.source._nominalBitrate??OO.metadata.averageBitrate??0,maxBitrate:OO.source._nominalBitrate??OO.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(TO),this.trackDatas.sort(((OO,DO)=>OO.track.id-DO.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),TO}async addEncodedVideoPacket(OO,DO,MO){const TO=await this.mutex.acquire();try{const TO=this.getVideoTrackData(OO,DO,MO);let SO=DO.data;if(TO.info.requiresAnnexBTransformation){const OO=[...dD(SO)].map((OO=>SO.subarray(OO.offset,OO.offset+OO.length)));if(0===OO.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");SO=rD(OO,4)}this.validateTimestamp(TO.track,DO.timestamp,"key"===DO.type);const HO=this.createSampleForTrack(TO,SO,DO.timestamp,DO.duration,DO.type);await this.registerSample(TO,HO)}finally{TO()}}async addEncodedAudioPacket(OO,DO,MO){const TO=await this.mutex.acquire();try{const TO=this.getAudioTrackData(OO,DO,MO);let SO=DO.data;if(TO.info.requiresAdtsStripping){const OO=mS(rM.tempFromBytes(SO));if(!OO)throw new Error("Expected ADTS frame, didn\'t get one.");const DO=null===OO.crcCheck?7:9;SO=SO.subarray(DO)}this.validateTimestamp(TO.track,DO.timestamp,"key"===DO.type);let HO=DO.timestamp,IO=DO.duration;if(TO.info.requiresPcmTransformation){const OO=jM(TO.info.decoderConfig.codec).sampleSize*TO.info.numberOfChannels;if(IO=SO.byteLength/OO/TO.info.sampleRate,null!==TO.info.expectedNextPcmPacketTimestamp){const OO=HO-TO.info.expectedNextPcmPacketTimestamp;if(OO<.01)HO=TO.info.expectedNextPcmPacketTimestamp;else{const DO=await this.padWithSilence(TO,TO.info.expectedNextPcmPacketTimestamp,OO);HO=TO.info.expectedNextPcmPacketTimestamp+DO}}TO.info.expectedNextPcmPacketTimestamp=HO+IO}const uO=this.createSampleForTrack(TO,SO,HO,IO,DO.type);await this.registerSample(TO,uO)}finally{TO()}}async padWithSilence(OO,DO,MO){const TO=oS(MO,OO.timescale);if(MO=TO/OO.timescale,TO>0){const{sampleSize:SO,silentValue:HO}=jM(OO.info.decoderConfig.codec),IO=TO*OO.info.numberOfChannels,uO=new Uint8Array(SO*IO).fill(HO),kO=this.createSampleForTrack(OO,new Uint8Array(uO.buffer),DO,MO,"key");await this.registerSample(OO,kO)}return MO}async addSubtitleCue(OO,DO,MO){const TO=await this.mutex.acquire();try{const TO=this.getSubtitleTrackData(OO,MO);this.validateTimestamp(TO.track,DO.timestamp,!0),"webvtt"===OO.source._codec&&(TO.cueQueue.push(DO),await this.processWebVTTCues(TO,DO.timestamp))}finally{TO()}}async processWebVTTCues(OO,DO){for(;OO.cueQueue.length>0;){OO.lastCueEndTimestamp??=Math.min(0,OO.cueQueue[0].timestamp);const MO=new Set([]);for(const kO of OO.cueQueue)qO(kO.timestamp<=DO),qO(OO.lastCueEndTimestamp<=kO.timestamp+kO.duration),MO.add(Math.max(kO.timestamp,OO.lastCueEndTimestamp)),MO.add(kO.timestamp+kO.duration);const TO=[...MO].sort(((OO,DO)=>OO-DO)),SO=TO[0],HO=TO[1]??SO;if(DO<HO)break;if(OO.lastCueEndTimestamp<SO){this.auxWriter.seek(0);const DO=XS();this.auxBoxWriter.writeBox(DO);const MO=this.auxTarget._getSlice(0,this.auxWriter.getPos()),TO=this.createSampleForTrack(OO,MO,OO.lastCueEndTimestamp,SO-OO.lastCueEndTimestamp,"key");await this.registerSample(OO,TO),OO.lastCueEndTimestamp=SO}this.auxWriter.seek(0);for(let DO=0;DO<OO.cueQueue.length;DO++){const MO=OO.cueQueue[DO];if(MO.timestamp>=HO)break;tM.lastIndex=0;const TO=tM.test(MO.text),IO=MO.timestamp+MO.duration;let uO=OO.cueToSourceId.get(MO);if(void 0===uO&&HO<IO&&(uO=OO.nextSourceId++,OO.cueToSourceId.set(MO,uO)),MO.notes){const OO=wS(MO.notes);this.auxBoxWriter.writeBox(OO)}const kO=pS(MO.text,TO?SO:null,MO.identifier??null,MO.settings??null,uO??null);this.auxBoxWriter.writeBox(kO),IO===HO&&OO.cueQueue.splice(DO--,1)}const IO=this.auxTarget._getSlice(0,this.auxWriter.getPos()),uO=this.createSampleForTrack(OO,IO,SO,HO-SO,"key");await this.registerSample(OO,uO),OO.lastCueEndTimestamp=HO}}createSampleForTrack(OO,DO,MO,TO,SO){return{timestamp:MO,decodeTimestamp:MO,duration:TO,data:DO,size:DO.byteLength,type:SO,timescaleUnitsToNextSample:oS(TO,OO.timescale)}}processTimestamps(OO,DO){if(0===OO.timestampProcessingQueue.length)return;if("audio"===OO.type&&OO.info.requiresPcmTransformation){qO(!this.isFragmented),OO.startTimestampOffset??=OO.timestampProcessingQueue[0].timestamp;let DO=0;for(let MO=0;MO<OO.timestampProcessingQueue.length;MO++){const TO=OO.timestampProcessingQueue[MO];DO+=oS(TO.duration,OO.timescale)}if(0===OO.timeToSampleTable.length)OO.timeToSampleTable.push({sampleCount:DO,sampleDelta:1});else{mO(OO.timeToSampleTable).sampleCount+=DO}return void(OO.timestampProcessingQueue.length=0)}const MO=OO.timestampProcessingQueue.map((OO=>OO.timestamp)).sort(((OO,DO)=>OO-DO));this.isFragmented?OO.startTimestampOffset??=Math.min(MO[0],0):OO.startTimestampOffset??=MO[0];for(let TO=0;TO<OO.timestampProcessingQueue.length;TO++){const DO=OO.timestampProcessingQueue[TO];DO.decodeTimestamp=MO[TO];const SO=oS(DO.timestamp-DO.decodeTimestamp,OO.timescale),HO=oS(DO.duration,OO.timescale);if(null!==OO.lastTimescaleUnits){qO(OO.lastSample);const MO=oS(DO.decodeTimestamp,OO.timescale,!1),TO=Math.round(MO-OO.lastTimescaleUnits);if(qO(TO>=0),OO.lastTimescaleUnits+=TO,OO.lastSample.timescaleUnitsToNextSample=TO,!this.isFragmented){let DO=mO(OO.timeToSampleTable);if(qO(DO),1===DO.sampleCount){DO.sampleDelta=TO;const MO=OO.timeToSampleTable[OO.timeToSampleTable.length-2];MO&&MO.sampleDelta===TO&&(MO.sampleCount++,OO.timeToSampleTable.pop(),DO=MO)}else DO.sampleDelta!==TO&&(DO.sampleCount--,OO.timeToSampleTable.push(DO={sampleCount:1,sampleDelta:TO}));DO.sampleDelta===HO?DO.sampleCount++:OO.timeToSampleTable.push({sampleCount:1,sampleDelta:HO});const MO=mO(OO.compositionTimeOffsetTable);qO(MO),MO.sampleCompositionTimeOffset===SO?MO.sampleCount++:OO.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:SO})}}else OO.lastTimescaleUnits=oS(DO.decodeTimestamp,OO.timescale,!1),this.isFragmented||(OO.timeToSampleTable.push({sampleCount:1,sampleDelta:HO}),OO.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:SO}));OO.lastSample=DO}if(OO.timestampProcessingQueue.length=0,qO(OO.lastSample),qO(null!==OO.lastTimescaleUnits),void 0!==DO&&0===OO.lastSample.timescaleUnitsToNextSample){qO("key"===DO.type);const MO=oS(DO.timestamp,OO.timescale,!1),TO=Math.round(MO-OO.lastTimescaleUnits);OO.lastSample.timescaleUnitsToNextSample=TO}}async registerSample(OO,DO){"key"===DO.type&&this.processTimestamps(OO,DO),OO.timestampProcessingQueue.push(DO),this.isFragmented?(OO.sampleQueue.push(DO),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(OO,DO):await this.addSampleToTrack(OO,DO)}async addSampleToTrack(OO,DO){if(!this.isFragmented&&(OO.samples.push(DO),"reserve"===this.fastStart)){const DO=OO.track.metadata.maximumPacketCount;if(qO(void 0!==DO),OO.samples.length>DO)throw new Error(`Track #${OO.track.id} has already reached the maximum packet count (${DO}). Either add less packets or increase the maximum packet count.`)}let MO=!1;if(OO.currentChunk){OO.currentChunk.startTimestamp=Math.min(OO.currentChunk.startTimestamp,DO.timestamp);const TO=DO.timestamp-OO.currentChunk.startTimestamp;if(this.isFragmented){const SO=this.trackDatas.every((MO=>{if(OO===MO)return"key"===DO.type;const TO=MO.sampleQueue[0];return TO?"key"===TO.type:MO.closed}));TO>=this.minimumFragmentDuration&&SO&&DO.timestamp>this.maxWrittenTimestamp&&(MO=!0,await this.finalizeFragment())}else MO=TO>=.5}else MO=!0;MO&&(OO.currentChunk&&await this.finalizeCurrentChunk(OO),OO.currentChunk={startTimestamp:DO.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),qO(OO.currentChunk),OO.currentChunk.samples.push(DO),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,DO.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,DO.timestamp+DO.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,DO.timestamp))}async finalizeCurrentChunk(OO){if(qO(!this.isFragmented),qO(this.writer),!OO.currentChunk)return;OO.finalizedChunks.push(OO.currentChunk),this.finalizedChunks.push(OO.currentChunk);let DO=OO.currentChunk.samples.length;if("audio"===OO.type&&OO.info.requiresPcmTransformation&&(DO=OO.currentChunk.samples.reduce(((DO,MO)=>DO+oS(MO.duration,OO.timescale)),0)),0!==OO.compactlyCodedChunkTable.length&&mO(OO.compactlyCodedChunkTable).samplesPerChunk===DO||OO.compactlyCodedChunkTable.push({firstChunk:OO.finalizedChunks.length,samplesPerChunk:DO}),"in-memory"!==this.fastStart){OO.currentChunk.offset=this.writer.getPos();for(const DO of OO.currentChunk.samples)qO(DO.data),this.writer.write(DO.data),DO.data=null;await this.writer.flush()}else OO.currentChunk.offset=0}async interleaveSamples(){let OO=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(qO(this.isFragmented),OO||this.allTracksAreKnown())OO:for(;;){let DO=null,MO=1/0;for(const SO of this.trackDatas){if(!OO&&0===SO.sampleQueue.length&&!SO.closed)break OO;SO.sampleQueue.length>0&&SO.sampleQueue[0].timestamp<MO&&(DO=SO,MO=SO.sampleQueue[0].timestamp)}if(!DO)break;const TO=DO.sampleQueue.shift();await this.addSampleToTrack(DO,TO)}}async finalizeFragment(){let OO=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(qO(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const OO=this.initBoxWriter??this.boxWriter;qO(OO),this.formatOptions.onMoov&&OO.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const DO=XT(this);if(OO.writeBox(DO),this.formatOptions.onMoov){const{data:DO,start:MO}=OO.writer.stopTrackingWrites();this.formatOptions.onMoov(DO,MO)}if(this.isCmaf){qO(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new vM(this.writer);const OO=this.boxWriter.measureBox(ET()),DO=this.boxWriter.measureBox(PT(this,0));this.segmentHeaderSize=OO+DO,this.writer.seek(this.segmentHeaderSize)}}qO(this.writer),qO(this.boxWriter);const DO=this.trackDatas.filter((OO=>OO.currentChunk));if(0===DO.length)return void(OO&&await this.writer.flush());const MO=this.nextFragmentNumber++,TO=kS(MO,DO),SO=this.writer.getPos(),HO=SO+this.boxWriter.measureBox(TO);let IO=HO+8,uO=1/0;for(let gO=0;gO<DO.length;gO++){const OO=DO[gO];qO(OO.currentChunk),qO(null!==OO.startTimestampOffset),OO.currentChunk.offset=IO,OO.currentChunk.moofOffset=SO,OO.currentChunk.trafIndex=gO,OO.currentChunk.startTimestamp-=OO.startTimestampOffset;for(const DO of OO.currentChunk.samples)IO+=DO.size,DO.timestamp-=OO.startTimestampOffset,DO.decodeTimestamp-=OO.startTimestampOffset;uO=Math.min(uO,OO.currentChunk.startTimestamp)}const kO=IO-HO,aO=kO>=2**32;if(aO)for(const gO of DO)gO.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const QO=kS(MO,DO);if(this.boxWriter.writeBox(QO),this.formatOptions.onMoof){const{data:OO,start:DO}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(OO,DO,uO)}qO(this.writer.getPos()===HO),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const LO=xT(aO);LO.size=kO,this.boxWriter.writeBox(LO),this.writer.seek(HO+(aO?16:8));for(const gO of DO)for(const OO of gO.currentChunk.samples)this.writer.write(OO.data),OO.data=null;if(this.formatOptions.onMdat){const{data:OO,start:DO}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(OO,DO)}for(const gO of DO)gO.finalizedChunks.push(gO.currentChunk),this.finalizedChunks.push(gO.currentChunk),gO.currentChunk=null;OO&&await this.writer.flush()}async registerSampleFastStartReserve(OO,DO){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(OO,DO)):OO.sampleQueue.push(DO)}async createFastStartReserveMdat(){qO(this.writer),qO(this.boxWriter),this.ensureOneEnabledTrack();const OO=XT(this),DO=this.boxWriter.measureBox(OO)+this.computeSampleTableSizeUpperBound()+4096;qO(null!==this.ftypSize),this.writer.seek(this.ftypSize+DO),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=xT(!0),this.boxWriter.writeBox(this.mdat);for(const MO of this.trackDatas){for(const OO of MO.sampleQueue)await this.addSampleToTrack(MO,OO);MO.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){qO("reserve"===this.fastStart);let OO=0;for(const DO of this.trackDatas){const MO=DO.track.metadata.maximumPacketCount;qO(void 0!==MO),OO+=8*Math.ceil(2/3*MO),OO+=4*MO,OO+=8*Math.ceil(2/3*MO),OO+=12*Math.ceil(2/3*MO),OO+=4*MO,OO+=8*MO}return OO}async onTrackClose(OO){const DO=await this.mutex.acquire(),MO=this.trackDatas.find((DO=>DO.track===OO));MO&&(MO.closed=!0,"subtitle"===MO.type&&"webvtt"===OO.source._codec&&await this.processWebVTTCues(MO,1/0),this.processTimestamps(MO)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),DO()}ensureOneEnabledTrack(){for(const OO of["video","audio","subtitle"]){const DO=this.trackDatas.filter((DO=>DO.type===OO));if(0===DO.length)continue;if(!DO.some((OO=>!1!==OO.track.metadata.disposition?.default))){const OO=DO[0];OO.track.metadata.disposition={...OO.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){qO(this.isFragmented);const OO=await this.mutex.acquire();try{for(const OO of this.trackDatas)"subtitle"===OO.type&&"webvtt"===OO.track.source._codec&&await this.processWebVTTCues(OO,1/0),this.processTimestamps(OO);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{OO()}}async finalize(){const OO=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const MO of this.trackDatas)MO.closed=!0,"subtitle"===MO.type&&"webvtt"===MO.track.source._codec&&await this.processWebVTTCues(MO,1/0),this.processTimestamps(MO);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const MO of this.trackDatas){await this.finalizeCurrentChunk(MO);const OO=vS(MO);if(OO>0){let DO=0;for(const OO of MO.samples)DO+=OO.size;MO.avgBitrate=Math.round(8*DO/OO)}else MO.avgBitrate=0;let DO=0,TO=0,SO=0;for(let HO=0;HO<MO.samples.length;HO++){const OO=MO.samples[HO];for(TO+=OO.size;OO.decodeTimestamp-MO.samples[DO].decodeTimestamp>=1;)TO-=MO.samples[DO].size,DO++;SO=Math.max(SO,TO)}if(MO.maxBitrate=8*SO,null!==MO.startTimestampOffset)for(let HO=0;HO<MO.samples.length;HO++){const OO=MO.samples[HO];OO.timestamp-=MO.startTimestampOffset,OO.decodeTimestamp-=MO.startTimestampOffset}}if(qO(this.writer),qO(this.boxWriter),"in-memory"===this.fastStart){let OO;this.mdat=xT(!1);for(let MO=0;MO<2;MO++){const DO=XT(this),MO=this.boxWriter.measureBox(DO);OO=this.boxWriter.measureBox(this.mdat);let TO=this.writer.getPos()+MO+OO;for(const SO of this.finalizedChunks){SO.offset=TO;for(const{data:DO}of SO.samples)qO(DO),TO+=DO.byteLength,OO+=DO.byteLength}if(TO<2**32)break;OO>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const DO=XT(this);if(this.boxWriter.writeBox(DO),this.formatOptions.onMoov){const{data:OO,start:DO}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(OO,DO)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=OO,this.boxWriter.writeBox(this.mdat);for(const MO of this.finalizedChunks)for(const OO of MO.samples)qO(OO.data),this.writer.write(OO.data),OO.data=null;if(this.formatOptions.onMdat){const{data:OO,start:DO}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(OO,DO)}}else if(this.isFragmented)if(this.isCmaf){const OO=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(ET()),this.boxWriter.writeBox(PT(this,OO))}else{const OO=this.writer.getPos(),MO=(DO=this.trackDatas,gT("mfra",void 0,[...DO.map(PS),xS()]));this.boxWriter.writeBox(MO);const TO=this.writer.getPos()-OO;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(TO)}else{qO(this.mdat);const OO=this.boxWriter.offsets.get(this.mdat);qO(void 0!==OO);const DO=this.writer.getPos()-OO;if(this.mdat.size=DO,this.mdat.largeSize=DO>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:OO,start:DO}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(OO,DO)}const MO=XT(this);if("reserve"===this.fastStart){qO(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(MO);const OO=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:OO})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(MO);if(this.formatOptions.onMoov){const{data:OO,start:DO}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(OO,DO)}}var DO;OO()}}var bS;!function(OO){OO[OO.EBML=440786851]="EBML",OO[OO.EBMLVersion=17030]="EBMLVersion",OO[OO.EBMLReadVersion=17143]="EBMLReadVersion",OO[OO.EBMLMaxIDLength=17138]="EBMLMaxIDLength",OO[OO.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",OO[OO.DocType=17026]="DocType",OO[OO.DocTypeVersion=17031]="DocTypeVersion",OO[OO.DocTypeReadVersion=17029]="DocTypeReadVersion",OO[OO.Void=236]="Void",OO[OO.Segment=408125543]="Segment",OO[OO.SeekHead=290298740]="SeekHead",OO[OO.Seek=19899]="Seek",OO[OO.SeekID=21419]="SeekID",OO[OO.SeekPosition=21420]="SeekPosition",OO[OO.Duration=17545]="Duration",OO[OO.Info=357149030]="Info",OO[OO.TimestampScale=2807729]="TimestampScale",OO[OO.MuxingApp=19840]="MuxingApp",OO[OO.WritingApp=22337]="WritingApp",OO[OO.Tracks=374648427]="Tracks",OO[OO.TrackEntry=174]="TrackEntry",OO[OO.TrackNumber=215]="TrackNumber",OO[OO.TrackUID=29637]="TrackUID",OO[OO.TrackType=131]="TrackType",OO[OO.FlagEnabled=185]="FlagEnabled",OO[OO.FlagDefault=136]="FlagDefault",OO[OO.FlagForced=21930]="FlagForced",OO[OO.FlagOriginal=21934]="FlagOriginal",OO[OO.FlagHearingImpaired=21931]="FlagHearingImpaired",OO[OO.FlagVisualImpaired=21932]="FlagVisualImpaired",OO[OO.FlagCommentary=21935]="FlagCommentary",OO[OO.FlagLacing=156]="FlagLacing",OO[OO.Name=21358]="Name",OO[OO.Language=2274716]="Language",OO[OO.LanguageBCP47=2274717]="LanguageBCP47",OO[OO.CodecID=134]="CodecID",OO[OO.CodecPrivate=25506]="CodecPrivate",OO[OO.CodecDelay=22186]="CodecDelay",OO[OO.SeekPreRoll=22203]="SeekPreRoll",OO[OO.DefaultDuration=2352003]="DefaultDuration",OO[OO.Video=224]="Video",OO[OO.PixelWidth=176]="PixelWidth",OO[OO.PixelHeight=186]="PixelHeight",OO[OO.DisplayWidth=21680]="DisplayWidth",OO[OO.DisplayHeight=21690]="DisplayHeight",OO[OO.DisplayUnit=21682]="DisplayUnit",OO[OO.AlphaMode=21440]="AlphaMode",OO[OO.Audio=225]="Audio",OO[OO.SamplingFrequency=181]="SamplingFrequency",OO[OO.Channels=159]="Channels",OO[OO.BitDepth=25188]="BitDepth",OO[OO.SimpleBlock=163]="SimpleBlock",OO[OO.BlockGroup=160]="BlockGroup",OO[OO.Block=161]="Block",OO[OO.BlockAdditions=30113]="BlockAdditions",OO[OO.BlockMore=166]="BlockMore",OO[OO.BlockAdditional=165]="BlockAdditional",OO[OO.BlockAddID=238]="BlockAddID",OO[OO.BlockDuration=155]="BlockDuration",OO[OO.ReferenceBlock=251]="ReferenceBlock",OO[OO.Cluster=524531317]="Cluster",OO[OO.Timestamp=231]="Timestamp",OO[OO.Cues=475249515]="Cues",OO[OO.CuePoint=187]="CuePoint",OO[OO.CueTime=179]="CueTime",OO[OO.CueTrackPositions=183]="CueTrackPositions",OO[OO.CueTrack=247]="CueTrack",OO[OO.CueClusterPosition=241]="CueClusterPosition",OO[OO.Colour=21936]="Colour",OO[OO.MatrixCoefficients=21937]="MatrixCoefficients",OO[OO.TransferCharacteristics=21946]="TransferCharacteristics",OO[OO.Primaries=21947]="Primaries",OO[OO.Range=21945]="Range",OO[OO.Projection=30320]="Projection",OO[OO.ProjectionType=30321]="ProjectionType",OO[OO.ProjectionPoseYaw=30323]="ProjectionPoseYaw",OO[OO.ProjectionPosePitch=30324]="ProjectionPosePitch",OO[OO.ProjectionPoseRoll=30325]="ProjectionPoseRoll",OO[OO.Attachments=423732329]="Attachments",OO[OO.AttachedFile=24999]="AttachedFile",OO[OO.FileDescription=18046]="FileDescription",OO[OO.FileName=18030]="FileName",OO[OO.FileMediaType=18016]="FileMediaType",OO[OO.FileData=18012]="FileData",OO[OO.FileUID=18094]="FileUID",OO[OO.Chapters=272869232]="Chapters",OO[OO.Tags=307544935]="Tags",OO[OO.Tag=29555]="Tag",OO[OO.Targets=25536]="Targets",OO[OO.TargetTypeValue=26826]="TargetTypeValue",OO[OO.TargetType=25546]="TargetType",OO[OO.TagTrackUID=25541]="TagTrackUID",OO[OO.TagEditionUID=25545]="TagEditionUID",OO[OO.TagChapterUID=25540]="TagChapterUID",OO[OO.TagAttachmentUID=25542]="TagAttachmentUID",OO[OO.SimpleTag=26568]="SimpleTag",OO[OO.TagName=17827]="TagName",OO[OO.TagLanguage=17530]="TagLanguage",OO[OO.TagString=17543]="TagString",OO[OO.TagBinary=17541]="TagBinary",OO[OO.ContentEncodings=28032]="ContentEncodings",OO[OO.ContentEncoding=25152]="ContentEncoding",OO[OO.ContentEncodingOrder=20529]="ContentEncodingOrder",OO[OO.ContentEncodingScope=20530]="ContentEncodingScope",OO[OO.ContentCompression=20532]="ContentCompression",OO[OO.ContentCompAlgo=16980]="ContentCompAlgo",OO[OO.ContentCompSettings=16981]="ContentCompSettings",OO[OO.ContentEncryption=20533]="ContentEncryption"}(bS||(bS={}));bS.EBML,bS.Segment,bS.SeekHead,bS.Info,bS.Cluster,bS.Tracks,bS.Cues,bS.Attachments,bS.Chapters,bS.Tags;const GS=new Uint32Array(256);for(let hH=0;hH<256;hH++){let OO=hH<<24;for(let DO=0;DO<8;DO++)OO=2147483648&OO?OO<<1^79764919:OO<<1;GS[hH]=OO>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const nS=new Uint32Array(256);for(let hH=0;hH<256;hH++){let OO=hH<<24;for(let DO=0;DO<8;DO++)OO=2147483648&OO?OO<<1^79764919:OO<<1;nS[hH]=OO>>>0&4294967295}const OH=OO=>{let DO=4294967295;for(let MO=0;MO<OO.length;MO++){const TO=OO[MO];DO=(DO<<8^nS[DO>>>24^TO])>>>0}return DO},DH=new Uint8Array(16);{const OO=VO(DH);DH[0]=0,OO.setUint16(1,45069,!1),OO.setUint16(3,1,!1),DH[5]=193,DH[6]=0,DH[7]=0,OO.setUint16(8,1,!1),OO.setUint16(10,61440,!1),OO.setUint32(12,OH(DH.subarray(0,12)),!1)}const MH=new Uint8Array(0);class TH{constructor(OO,DO,MO,TO){let SO=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,HO=arguments.length>5?arguments[5]:void 0,IO=arguments.length>6?arguments[6]:void 0;if(this.data=OO,this.type=DO,this.timestamp=MO,this.duration=TO,this.sequenceNumber=SO,OO===MH&&void 0===HO)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===HO&&(HO=OO.byteLength),!(OO instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==DO&&"delta"!==DO)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(MO))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(TO)||TO<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(SO))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(HO)||HO<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==IO&&("object"!==typeof IO||!IO))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==IO?.alpha&&!(IO.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==IO?.alphaByteLength&&(!Number.isInteger(IO.alphaByteLength)||IO.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=HO,this.sideData=IO??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===MH}get microsecondTimestamp(){return Math.trunc(LD*this.timestamp)}get microsecondDuration(){return Math.trunc(LD*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let OO=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:OO,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(OO,DO){if(!(OO instanceof EncodedVideoChunk||OO instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const MO=new Uint8Array(OO.byteLength);return OO.copyTo(MO),new TH(MO,OO.type,OO.timestamp/1e6,(OO.duration??0)/1e6,void 0,void 0,DO)}clone(OO){if(void 0!==OO&&("object"!==typeof OO||null===OO))throw new TypeError("options, when provided, must be an object.");if(void 0!==OO?.data&&!(OO.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==OO?.type&&"key"!==OO.type&&"delta"!==OO.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==OO?.timestamp&&!Number.isFinite(OO.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==OO?.duration&&!Number.isFinite(OO.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==OO?.sequenceNumber&&!Number.isFinite(OO.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==OO?.sideData&&("object"!==typeof OO.sideData||null===OO.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new TH(OO?.data??this.data,OO?.type??this.type,OO?.timestamp??this.timestamp,OO?.duration??this.duration,OO?.sequenceNumber??this.sequenceNumber,this.byteLength,OO?.sideData??this.sideData)}}var SH;!function(OO){OO[OO.PCM=1]="PCM",OO[OO.IEEE_FLOAT=3]="IEEE_FLOAT",OO[OO.ALAW=6]="ALAW",OO[OO.MULAW=7]="MULAW",OO[OO.EXTENSIBLE=65534]="EXTENSIBLE"}(SH||(SH={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let HH=-1/0,IH=-1/0,uH=null;"undefined"!==typeof FinalizationRegistry&&(uH=new FinalizationRegistry((OO=>{const DO=performance.now();"video"===OO.type?(DO-HH>=1e3&&(iD._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),HH=DO),"undefined"!==typeof VideoFrame&&OO.data instanceof VideoFrame&&OO.data.close()):(DO-IH>=1e3&&(iD._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),IH=DO),"undefined"!==typeof AudioData&&OO.data instanceof AudioData&&OO.data.close())})));const kH=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(kH);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class aH{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(OO){}close(){if(this._closingPromise)return;const OO=this._connectedTrack;if(!OO)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===OO.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==OO.output.state&&"finalized"!==OO.output.state&&OO.output._muxer.onTrackClose(OO)})()}async _flushOrWaitForOngoingClose(OO){return this._closingPromise??=(async()=>{await this._flushAndClose(OO),this._closed=!0})()}}class QH extends aH{constructor(OO){if(super(),!XM.includes(OO))throw new TypeError(`Invalid video codec \'${OO}\'. Must be one of: ${XM.join(", ")}.`);this._codec=OO}}const LH=(OO,DO)=>{if(OO.metadata.hasOnlyKeyPackets&&"key"!==DO.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class gH extends QH{constructor(OO){super(OO)}add(OO,DO){if(!(OO instanceof TH))throw new TypeError("packet must be an EncodedPacket.");if(OO.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==DO&&(!DO||"object"!==typeof DO))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),LH(this._connectedTrack,OO),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,OO,DO)}}class zH extends aH{constructor(OO){if(super(),!CM.includes(OO))throw new TypeError(`Invalid audio codec \'${OO}\'. Must be one of: ${CM.join(", ")}.`);this._codec=OO}}class EH extends aH{constructor(OO){if(super(),!ZM.includes(OO))throw new TypeError(`Invalid subtitle codec \'${OO}\'. Must be one of: ${ZM.join(", ")}.`);this._codec=OO}}class PH{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((OO=>XM.includes(OO)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((OO=>CM.includes(OO)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((OO=>ZM.includes(OO)))}_codecUnsupportedHint(OO){return""}_isFragmentedIsobmff(){return!1}}class xH extends PH{constructor(){let OO=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!OO||"object"!==typeof OO)throw new TypeError("options must be an object.");if(void 0!==OO.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(OO.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==OO.minimumFragmentDuration&&(!PD(OO.minimumFragmentDuration)||OO.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==OO.onFtyp&&"function"!==typeof OO.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==OO.onMoov&&"function"!==typeof OO.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==OO.onMdat&&"function"!==typeof OO.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==OO.onMoof&&"function"!==typeof OO.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==OO.metadataFormat&&!["mdir","mdta","udta","auto"].includes(OO.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=OO}getSupportedTrackCounts(){const OO=2**32-1;return{video:{min:0,max:OO},audio:{min:0,max:OO},subtitle:{min:0,max:OO},total:{min:0,max:OO}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(OO){return new VS(OO,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class XH extends xH{constructor(OO){super(OO)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...XM,...wM,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...ZM]}_codecUnsupportedHint(OO){return(new wH).getSupportedCodecs().includes(OO)?" Switching to MOV will grant support for this codec.":""}}class pH extends xH{constructor(OO){super(OO)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...XM,...wM,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...ZM]}}class wH extends xH{constructor(OO){super(OO)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...XM,...CM]}_codecUnsupportedHint(OO){return(new XH).getSupportedCodecs().includes(OO)?" Switching to MP4 will grant support for this codec.":""}}const CH=["video","audio","subtitle"];class ZH{constructor(OO,DO,MO,TO,SO){this.id=OO,this.output=DO,this.type=MO,this.source=TO,this.metadata=SO}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(OO){if(!(OO instanceof ZH))throw new TypeError("other must be an OutputTrack.");if(this===OO)return!1;const DO=XD(this.metadata.group),MO=XD(OO.metadata.group);for(const TO of DO){if(this.type!==OO.type&&MO.some((OO=>TO===OO)))return!0;if(MO.some((OO=>TO._pairedGroups.has(OO))))return!0}return!1}}class KH extends ZH{constructor(OO,DO,MO,TO){super(OO,DO,"video",MO,TO)}}class UH extends ZH{constructor(OO,DO,MO,TO){super(OO,DO,"audio",MO,TO)}}class sH extends ZH{constructor(OO,DO,MO,TO){super(OO,DO,"subtitle",MO,TO)}}class AH{constructor(){this._pairedGroups=new Set}pairWith(OO){if(!(OO instanceof AH))throw new TypeError("other must be an OutputTrackGroup.");if(this===OO)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(OO),OO._pairedGroups.add(this)}}const RH=OO=>{if(!OO||"object"!==typeof OO)throw new TypeError("metadata must be an object.");if(void 0!==OO.languageCode&&(DO=OO.languageCode,!QD.test(DO)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var DO;if(void 0!==OO.name&&"string"!==typeof OO.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==OO.disposition&&(OO=>{if(!OO||"object"!==typeof OO)throw new TypeError("disposition must be an object.");if(void 0!==OO.default&&"boolean"!==typeof OO.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==OO.primary&&"boolean"!==typeof OO.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==OO.forced&&"boolean"!==typeof OO.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==OO.original&&"boolean"!==typeof OO.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==OO.commentary&&"boolean"!==typeof OO.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==OO.hearingImpaired&&"boolean"!==typeof OO.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==OO.visuallyImpaired&&"boolean"!==typeof OO.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(OO.disposition),void 0!==OO.maximumPacketCount&&(!Number.isInteger(OO.maximumPacketCount)||OO.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==OO.bitrate&&(!Number.isFinite(OO.bitrate)||OO.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==OO.averageBitrate&&(!Number.isFinite(OO.averageBitrate)||OO.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==OO.group&&!(OO.group instanceof AH)&&(!Array.isArray(OO.group)||OO.group.some((OO=>!(OO instanceof AH)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class jH extends pD{get target(){const OO="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(OO);const DO=this._getRootTarget();if(zD(DO))throw new TypeError(OO);return DO}constructor(OO){if(super(),this.state="pending",this.defaultTrackGroup=new AH,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new SD,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!OO||"object"!==typeof OO)throw new TypeError("options must be an object.");if(!(OO.format instanceof PH))throw new TypeError("options.format must be an OutputFormat.");if(!(OO.target instanceof dS||OO.target instanceof BS))throw new TypeError("options.target must be a Target or a PathedTarget.");if(OO.target instanceof dS&&this._rememberTarget(OO.target),void 0!==OO.initTarget&&!(OO.initTarget instanceof dS)&&"function"!==typeof OO.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==OO.onFinalize&&"function"!==typeof OO.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=OO.format,this.NL=OO.target,this._onFinalize=OO.onFinalize??null,this._initTarget=OO.initTarget??null,this._initTarget instanceof dS&&this._rememberTarget(this._initTarget),this._muxer=OO.format._createMuxer(this)}_getTargetValidated(OO){qO(this.NL instanceof BS);const DO=this.NL.getTarget(OO),MO=OO=>{if(!(OO instanceof dS))throw new TypeError("getTarget must return a Target.");return OO};return zD(DO)?DO.then(MO):MO(DO)}async _getTarget(OO){qO(this.NL instanceof BS);const DO=await this._getTargetValidated(OO);return this._emit("target",{target:DO,request:OO,isRoot:OO.isRoot}),"canceled"===this.state?await DO._close():this._rememberTarget(DO),DO}_rememberTarget(OO){this._unfinalizedTargets.add(OO),OO.on("finalized",(()=>this._unfinalizedTargets.delete(OO)),{once:!0})}async _getInitTarget(){if(qO(null!==this._initTarget),this._initTarget instanceof dS)return this._initTarget;const OO=await this._initTarget();return"canceled"===this.state?await OO._close():this._rememberTarget(OO),OO}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.NL instanceof dS)return this._emit("target",{target:this.NL,request:null,isRoot:!0}),this._rootTarget=this.NL,this.NL;const OO={path:this.NL.rootPath,isRoot:!0,mimeType:this.format.mimeType},DO=this._getTargetValidated(OO),MO=DO=>("canceled"===this.state?DO._close():this._rememberTarget(DO),this._emit("target",{target:DO,request:OO,isRoot:!0}),this._rootTarget=DO,DO);return zD(DO)?this._rootTargetPromise=DO.then(MO):MO(DO)}_getRootWriter(OO){return this._rootWriterPromise??=(async()=>{const DO=await this._getRootTarget(),MO=new lS(DO,"boolean"===typeof OO?OO:OO(DO));return MO.start(),MO})()}addVideoTrack(OO){let DO=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(OO instanceof QH))throw new TypeError("source must be a VideoSource.");if(RH(DO),void 0!==DO.rotation&&![0,90,180,270].includes(DO.rotation))throw new TypeError(`Invalid video rotation: ${DO.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==DO.flip&&"boolean"!==typeof DO.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==DO.transformationMatrix&&(!Array.isArray(DO.transformationMatrix)||9!==DO.transformationMatrix.length||!DO.transformationMatrix.every((OO=>Number.isFinite(OO)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==DO.frameRate&&(!Number.isFinite(DO.frameRate)||DO.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${DO.frameRate}. Must be a positive number.`);if(void 0!==DO.hasOnlyKeyPackets&&"boolean"!==typeof DO.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==DO.canBeTransparent&&"boolean"!==typeof DO.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==DO.decoderConfig&&NM({decoderConfig:DO.decoderConfig},OO._codec),void 0!==DO.primingPacket){if(!(DO.primingPacket instanceof TH))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===DO.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const MO={...DO};return MO.group??=this.defaultTrackGroup,this._addTrack(new KH(this.tracks.length+1,this,OO,MO))}addAudioTrack(OO){let DO=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(OO instanceof zH))throw new TypeError("source must be an AudioSource.");if(RH(DO),void 0!==DO.decoderConfig&&dM({decoderConfig:DO.decoderConfig},OO._codec),void 0!==DO.primingPacket){if(!(DO.primingPacket instanceof TH))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===DO.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const MO={...DO};return MO.group??=this.defaultTrackGroup,this._addTrack(new UH(this.tracks.length+1,this,OO,MO))}addSubtitleTrack(OO){let DO=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(OO instanceof EH))throw new TypeError("source must be a SubtitleSource.");RH(DO);const MO={...DO};return MO.group??=this.defaultTrackGroup,this._addTrack(new sH(this.tracks.length+1,this,OO,MO))}setMetadataTags(OO){if((OO=>{if(!OO||"object"!==typeof OO)throw new TypeError("tags must be an object.");if(void 0!==OO.title&&"string"!==typeof OO.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==OO.description&&"string"!==typeof OO.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==OO.artist&&"string"!==typeof OO.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==OO.album&&"string"!==typeof OO.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==OO.albumArtist&&"string"!==typeof OO.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==OO.trackNumber&&(!Number.isInteger(OO.trackNumber)||OO.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==OO.tracksTotal&&(!Number.isInteger(OO.tracksTotal)||OO.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==OO.discNumber&&(!Number.isInteger(OO.discNumber)||OO.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==OO.discsTotal&&(!Number.isInteger(OO.discsTotal)||OO.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==OO.genre&&"string"!==typeof OO.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==OO.date&&(!(OO.date instanceof Date)||Number.isNaN(OO.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==OO.beatsPerMinute&&(!Number.isInteger(OO.beatsPerMinute)||OO.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==OO.lyrics&&"string"!==typeof OO.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==OO.images){if(!Array.isArray(OO.images))throw new TypeError("tags.images, when provided, must be an array.");for(const DO of OO.images){if(!DO||"object"!==typeof DO)throw new TypeError("Each image in tags.images must be an object.");if(!(DO.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof DO.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(DO.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==OO.comment&&"string"!==typeof OO.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==OO.raw){if(!OO.raw||"object"!==typeof OO.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const DO of Object.values(OO.raw))if(null!==DO&&"string"!==typeof DO&&(!Array.isArray(DO)||!DO.every((OO=>"string"===typeof OO)))&&!(DO instanceof Uint8Array)&&!(DO instanceof CD)&&!(DO instanceof ZD)&&!wD(DO))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(OO),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=OO}_addTrack(OO){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(OO.source._connectedTrack)throw new Error("Source is already used for a track.");const DO=this.format.getSupportedTrackCounts(),MO=this.tracks.reduce(((DO,MO)=>DO+(MO.type===OO.type?1:0)),0),TO=DO[OO.type].max;if(MO===TO)throw new Error(0===TO?`${this.format._name} does not support ${OO.type} tracks.`:`${this.format._name} does not support more than ${TO} ${OO.type} track`+(1===TO?"":"s")+".");const SO=DO.total.max;if(this.tracks.length===SO)throw new Error(`${this.format._name} does not support more than ${SO} tracks`+(1===SO?"":"s")+" in total.");if(OO.isVideoTrack()){const DO=this.format.getSupportedVideoCodecs();if(0===DO.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(OO.source._codec));if(!DO.includes(OO.source._codec))throw new Error(`Codec \'${OO.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${DO.map((OO=>`\'${OO}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(OO.source._codec))}else if(OO.isAudioTrack()){const DO=this.format.getSupportedAudioCodecs();if(0===DO.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(OO.source._codec));if(!DO.includes(OO.source._codec))throw new Error(`Codec \'${OO.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${DO.map((OO=>`\'${OO}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(OO.source._codec))}else if(OO.isSubtitleTrack()){const DO=this.format.getSupportedSubtitleCodecs();if(0===DO.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(OO.source._codec));if(!DO.includes(OO.source._codec))throw new Error(`Codec \'${OO.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${DO.map((OO=>`\'${OO}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(OO.source._codec))}return this.tracks.push(OO),OO.source._connectedTrack=OO,OO}hasEnoughTracks(){const OO=this.format.getSupportedTrackCounts();for(const MO of CH){if(this.tracks.reduce(((OO,DO)=>OO+(DO.type===MO?1:0)),0)<OO[MO].min)return!1}const DO=OO.total.min;return!(this.tracks.length<DO)}async start(){const OO=this.format.getSupportedTrackCounts();for(const MO of CH){const DO=this.tracks.reduce(((OO,DO)=>OO+(DO.type===MO?1:0)),0),TO=OO[MO].min;if(DO<TO)throw new Error(TO===OO[MO].max?`${this.format._name} requires exactly ${TO} ${MO} track${1===TO?"":"s"}.`:`${this.format._name} requires at least ${TO} ${MO} track${1===TO?"":"s"}.`)}const DO=OO.total.min;if(this.tracks.length<DO)throw new Error(DO===OO.total.max?`${this.format._name} requires exactly ${DO} track`+(1===DO?"":"s")+".":`${this.format._name} requires at least ${DO} track`+(1===DO?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(iD._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const OO=this._mutex.acquire();try{await this._muxer.start();const OO=this.tracks.map((OO=>OO.source._start()));await Promise.all(OO)}finally{(await OO)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const OO=await this._mutex.acquire();try{const OO=this.tracks.map((OO=>OO.source._flushOrWaitForOngoingClose(!0)));await Promise.all(OO),await Promise.all([...this._unfinalizedTargets].map((OO=>OO._close()))),this._unfinalizedTargets.clear()}finally{OO()}})():void("finalized"===this.state&&iD._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(iD._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const OO=await this._mutex.acquire();try{const OO=this.tracks.map((OO=>OO.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(OO),await this._muxer.finalize(),this._rootWriterPromise){const OO=await this._rootWriterPromise;OO.finalized||(await OO.flush(),await OO.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(DO){throw this.state="canceled",DO}finally{await Promise.all([...this._unfinalizedTargets].map((OO=>OO._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),OO()}})()}}class eH{constructor(OO,DO,MO,TO,SO){this.frameDurationS=MO,this.onFragment=SO,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=DO,this.lastTimestampUs=DO;const HO=OO=>{this.boxes.push(OO)};this.output=new jH({format:new XH({fastStart:"fragmented",minimumFragmentDuration:TO,onFtyp:HO,onMoov:HO,onMoof:HO,onMdat:OO=>{HO(OO),this.fragmentDone()}}),target:new cS}),this.source=new gH(OO),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(OO,DO){const MO=new Uint8Array(OO.byteLength);OO.copyTo(MO),this.addData(MO,OO.type,OO.timestamp,DO)}addData(OO,DO,MO,TO){const SO=new TH(OO,DO,(MO-this.firstTimestampUs)/1e6,this.frameDurationS),HO=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,MO),this.pending=this.pending.then((()=>(this.addingTimestampUs=MO,this.source.add(SO,HO?{decoderConfig:TO}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var OO;const DO=yH(this.boxes);this.boxes=[],this.onFragment({bytes:DO,endUs:null!==(OO=this.addingTimestampUs)&&void 0!==OO?OO:this.lastTimestampUs+1e6*this.frameDurationS})}}function yH(OO){const DO=new Uint8Array(OO.reduce(((OO,DO)=>OO+DO.byteLength),0));let MO=0;for(const TO of OO)DO.set(TO,MO),MO+=TO.byteLength;return DO}class iH{constructor(OO,DO,MO,TO){this.plan=OO,this.emit=MO,this.onSlotsLow=TO,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=DO}get partCount(){return this.nextIndex}addFragment(OO){let{bytes:DO,endUs:MO}=OO;this.pendingBytes>0&&this.pendingBytes+DO.byteLength>this.plan.maxBytes&&this.emitPending();let TO=0;for(;DO.byteLength-TO>this.plan.maxBytes-this.pendingBytes;){const OO=this.plan.maxBytes-this.pendingBytes;this.hold(DO.subarray(TO,TO+OO)),TO+=OO,this.emitPending()}this.hold(DO.subarray(TO)),this.completeUntilUs=MO,MO-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(OO){this.pending.push(OO),this.pendingBytes+=OO.byteLength}emitPending(){var OO;const DO=yH(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(OO=this.completeUntilUs)&&void 0!==OO?OO:this.partStartUs,this.emit({index:this.nextIndex++,bytes:DO,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class YH{constructor(OO,DO,MO,TO){let SO=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,IO=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=OO,this.partPlan=DO,this.post=MO,this.onSegmentEncoded=TO,this.journal=SO,this.onMuxFailed=IO,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new HO,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(OO){this.clock.noteArrival(OO)}recordingMs(OO){return this.clock.recordingMs(OO)}requestCut(){this.cutRequested=!0}needsKeyFrame(OO){const DO=null===this.segment?0:(OO-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||DO>=this.segmentDurationMs))&&(this.pendingCutUs=OO);const MO=this.keyFrameMissed||this.pendingCutUs===OO;return this.cutRequested=!1,this.keyFrameMissed=!1,MO}onChunk(OO,DO,MO){if(null!==DO&&void 0!==DO&&DO.decoderConfig&&(this.decoderConfig=DO.decoderConfig),null!==this.pendingCutUs&&OO.timestamp>=this.pendingCutUs){if("key"!==OO.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(OO.timestamp,MO),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const TO=this.segment;if(null===TO.journalHeader)return TO.mp4.add(OO,this.decoderConfig),OO.byteLength;const SO=new Uint8Array(OO.byteLength);return OO.copyTo(SO),TO.mp4.addData(SO,OO.type,OO.timestamp,this.decoderConfig),TO.chunkTimestampsUs.push(OO.timestamp),TO.unjournaled.push({recordingId:TO.journalHeader.recordingId,segmentId:TO.journalId,index:TO.chunkCount++,timestampUs:OO.timestamp,key:"key"===OO.type,data:SO}),performance.now()-TO.lastJournalMs>=250&&this.journalChunks(TO),OO.byteLength}openSegment(OO,DO){const MO=this.nextJournalId++,TO=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:MO,containerCodec:DO.containerCodec,codec:DO.codec,width:DO.width,height:DO.height,fps:DO.fps,decoderConfig:this.decoderConfig,firstTimestampUs:OO,epochOffsetMs:this.clock.epochOffsetMs}:null,SO=[],HO=new iH(this.partPlan,OO,(HO=>{this.postPart(MO,DO,OO,HO,null===TO?null:SO)}),(()=>{var OO;(null===(OO=this.segment)||void 0===OO?void 0:OO.journalId)===MO&&this.requestCut()})),IO=this.partPlan.keyframeIntervalMs/1e3*.9,uO=new eH(DO.containerCodec,OO,1/DO.fps,IO,(OO=>{HO.addFragment(OO)}));return this.post({type:"videoSegmentOpened",journalId:MO}),{mp4:uO,parts:HO,format:DO,journalId:MO,journalHeader:TO,unjournaled:[],chunkTimestampsUs:SO,chunkCount:0,lastJournalMs:performance.now()}}postPart(OO,DO,MO,TO,SO){const{width:HO,height:IO,codec:uO,fps:kO}=DO,{startMs:aO}=function(OO,DO,MO,TO){const SO=OO/1e3+MO;return{startMs:SO,endMs:SO+DO/1e3+1e3/TO}}(MO,0,this.clock.epochOffsetMs,kO),{completeUntilUs:QO}=TO,LO=null===QO?aO:this.recordingMs(QO),gO=TO.bytes.buffer,zO=null===SO||null===QO?null:function(OO,DO){let MO=0,TO=OO.length;for(;MO<TO;){const SO=MO+TO>>1;OO[SO]<DO?MO=SO+1:TO=SO}return MO}(SO,QO);this.post({type:"videoPart",journalId:OO,index:TO.index,bytes:gO,meta:{startMs:aO,endMs:LO,width:HO,height:IO,codec:uO},completeUntilUs:QO,completeUntilIndex:zO},[gO])}journalChunks(OO){const DO=OO.journalHeader;null!==this.journal&&null!==DO&&0!==OO.unjournaled.length&&(DO.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...DO},OO.unjournaled),OO.unjournaled=[],OO.lastJournalMs=performance.now())}closeSegment(OO){const DO=this.segment;this.segment=null,this.pendingCutUs=null,null!==DO&&(OO&&this.onSegmentEncoded(),this.journalChunks(DO),this.finishing=this.finishing.then((async()=>{let OO=null;try{await DO.mp4.finish()}catch(MO){OO=MO}DO.parts.finish(),this.post({type:"videoSegmentClosed",journalId:DO.journalId,parts:DO.parts.partCount}),null!==OO&&(console.error("Failed to finish a session replay video segment.",OO),this.onMuxFailed(OO instanceof Error?OO.message:String(OO)))})).catch((OO=>{console.error("Failed to close a session replay video segment.",OO)})))}whenFinished(){return this.finishing}}function WH(OO,DO){return null!==OO&&DO>=OO}class fH{constructor(OO,DO,MO,TO,SO){let HO=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=OO,this.cssSize=MO,this.post=TO,this.encoderPreference=SO,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new dO,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new RO(function(OO){const DO=sO.map((DO=>AO(OO,DO)));let MO=DO.length-1;for(;MO>0&&DO[MO].maxFps===DO[MO-1].maxFps&&DO[MO].maxMacroblocks===DO[MO-1].maxMacroblocks;)MO--;return MO}(OO)),this.limiter=new YO(OO.maxFps),this.captureFps=OO.maxFps,this.segmenter=new YH(OO.segmentDurationMs,DO,TO,(()=>{this.encoderFailures=0}),HO,(OO=>{this.stopVideo(`Muxer failed: ${OO}`)})),this.still=new zO(TO),this.stats=this.emptyStats()}handleFrame(OO,DO,MO){const TO=performance.now();try{this.stats.deliveredFrames++;const SO=OO.timestamp/1e3;if(this.segmenter.noteFrameArrival(SO),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(SO))return void this.stats.droppedForFpsCap++;if(this.still.offer(OO,this.segmenter.recordingMs(OO.timestamp)),null===MO)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(DO),this.noteCaptureFps(MO,TO),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(WH(this.rebuildDueMs,TO)||WH(this.fpsRebuildDueMs,TO)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=WH(this.rebuildDueMs,TO)?null:this.rebuildDueMs,this.fpsRebuildDueMs=WH(this.fpsRebuildDueMs,TO)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,OO)}finally{OO.close();const DO=performance.now()-TO;this.stats.workerBusyMs+=DO,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,DO),this.maybePostStats(TO)}}resize(OO){0!==OO.width&&0!==OO.height&&(this.cssSize=OO,this.scheduleRebuildIfSizeChanged())}updateHealth(OO,DO){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const MO=this.quality.getLevelIndex(),TO=this.levelLimits().maxMacroblocks,SO=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:OO,pingMs:DO});if(this.backpressureDropsSinceHealth=0,SO){const{maxFps:OO,maxMacroblocks:DO}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:OO,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(OO),this.quality.getLevelIndex()<MO?this.rebuildDueMs=performance.now()+2e3:(null===this.active||DO!==TO||OO<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(OO){return this.hidden=OO,OO?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(OO){this.suspended=!0;const DO=this.operations.then(OO).catch((OO=>{console.error("Session replay encoder operation failed.",OO)})).finally((()=>{this.operations===DO&&(this.suspended=!1)}));return this.operations=DO,DO}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var OO;null===(OO=this.active)||void 0===OO||OO.encoder.close(),this.active=null}async drainAndCloseSegment(){const OO=this.active;null===OO||await async function(OO,DO){let MO;const TO=new Promise((OO=>{MO=setTimeout((()=>{OO(!1)}),DO)}));try{return await Promise.race([OO.then((()=>!0)),TO])}finally{clearTimeout(MO)}}(OO.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(OO,"flush timed out")}encode(OO,DO){const MO=this.segmenter.needsKeyFrame(DO.timestamp)||DO.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;MO&&(this.lastKeyframeUs=DO.timestamp);const TO=this.scaleToEncoder(OO,DO);try{OO.encoder.encode(TO,{keyFrame:MO})}catch(SO){return void(SO instanceof DOMException&&("InvalidStateError"===SO.name||"EncodingError"===SO.name)?this.failEncoder(OO,SO.message):++this.refusedFrames>=30?this.failEncoder(OO,`refused 30 frames in a row: ${String(SO)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",SO))}finally{TO!==DO&&TO.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(OO,DO){let MO=DO;if(!this.scalerFailed)try{MO=this.scaler.scale(DO,OO.size)}catch(TO){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",TO)}return MO.displayWidth===OO.size.width&&MO.displayHeight===OO.size.height||(OO.sentMismatchedFrame=!0),MO}onEncoderOutput(OO,DO,MO){const TO=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(OO,DO,{containerCodec:MO.candidate.containerCodec,codec:MO.candidate.config.codec,width:MO.size.width,height:MO.size.height,fps:MO.fps}),this.stats.workerBusyMs+=performance.now()-TO}noteBackingSize(OO){null!==this.backingSize&&jO(this.backingSize,OO)||(this.backingSize=OO,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(OO,DO){this.captureFps=OO,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=DO+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(OO){return!jO(OO.size,this.targetSize())||OO.maxMacroblocks!==this.levelLimits().maxMacroblocks||OO.fps!==this.encodeFps()}targetSize(){var OO;return function(OO,DO,MO){const TO=DO.width*DO.height<OO.width*OO.height?DO:OO;let SO=eO(Math.max(TO.width,64)),HO=eO(Math.max(TO.height,64));if(yO({width:SO,height:HO})>MO){const OO=SO,DO=HO;for(SO=eO(SO*Math.sqrt(16*MO*16/(SO*HO))),HO=eO(SO*DO/OO);yO({width:SO,height:HO})>MO;)SO-=2,HO=eO(SO*DO/OO)}return{width:SO,height:HO}}(this.cssSize,null!==(OO=this.backingSize)&&void 0!==OO?OO:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||jO(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const OO=performance.now(),DO=this.encodeFps(),MO=this.targetSize(),{maxMacroblocks:TO}=this.levelLimits(),SO=TO/this.config.maxMacroblocks,HO=function(OO){const DO={width:OO.width,height:OO.height,bitrate:OO.bitrate,framerate:OO.maxFps},MO=[],TO=[OO.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],SO=OO.preferQualityLatency?lO:NO;for(const HO of TO)for(const OO of WO)for(const TO of fO)for(const IO of SO)MO.push({config:{...DO,codec:OO,hardwareAcceleration:HO,bitrateMode:TO,latencyMode:IO,avc:{format:"avc"}},containerCodec:"avc"});return MO.push({config:{...DO,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),MO}({...MO,bitrate:Math.round(iO(this.config,MO,SO)*DO/this.config.maxFps),maxFps:DO,...this.encoderPreference});let IO=null,uO=0;for(let LO=this.firstViableCandidate;LO<HO.length&&null===IO;LO++){const OO=await VideoEncoder.isConfigSupported(HO[LO].config).catch((OO=>(console.warn("VideoEncoder.isConfigSupported threw.",HO[LO].config,OO),null)));null!==OO&&void 0!==OO&&OO.supported&&(IO=HO[LO],uO=LO,this.firstViableCandidate=LO)}if(null===IO)return void this.markUnavailable(`No supported encoder config at ${MO.width}x${MO.height}`);const kO=new VideoEncoder({output:(OO,DO)=>{this.onEncoderOutput(OO,DO,aO)},error:OO=>{this.failEncoder(aO,OO.message)}}),aO={encoder:kO,candidates:HO,candidateIndex:uO,candidate:IO,size:MO,fps:DO,maxMacroblocks:TO,sentMismatchedFrame:!1};this.active=aO,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=WH(this.rebuildDueMs,OO)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{kO.configure(IO.config)}catch(QO){return void this.failEncoder(aO,QO instanceof Error?QO.message:String(QO))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return AO(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(OO,DO){console.error("Session replay encoder failed.",OO.candidate.config,DO),this.active===OO&&(this.active=null,"closed"!==OO.encoder.state&&OO.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(OO,DO,MO){var TO;let SO=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const HO=null===(TO=OO[DO])||void 0===TO?void 0:TO.config.hardwareAcceleration;if(!("prefer-hardware"===HO&&MO||"no-preference"!==HO&&SO))return DO+1;for(let IO=DO+1;IO<OO.length;IO++)if(OO[IO].config.hardwareAcceleration!==HO)return IO;return OO.length}(OO.candidates,OO.candidateIndex,OO.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${DO}`))}stopVideo(OO){if(this.unavailable)return;const DO=this.active;this.active=null,null!==DO&&"closed"!==DO.encoder.state&&DO.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(OO)}markUnavailable(OO){console.warn(`Session replay video stopped: ${OO}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:OO})}))}maybePostStats(OO){var DO,MO,TO,SO;const HO=OO-this.statsWindowStartMs;if(HO<5e3)return;const IO=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:HO,qualityLevel:this.quality.getLevelIndex(),codec:null!==(DO=null===IO||void 0===IO?void 0:IO.candidate.config.codec)&&void 0!==DO?DO:null,hardwareAcceleration:null!==(MO=null===IO||void 0===IO?void 0:IO.candidate.config.hardwareAcceleration)&&void 0!==MO?MO:null,encodeWidth:null!==(TO=null===IO||void 0===IO?void 0:IO.size.width)&&void 0!==TO?TO:0,encodeHeight:null!==(SO=null===IO||void 0===IO?void 0:IO.size.height)&&void 0!==SO?SO:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=OO}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let NH=null,lH=null,dH=0;function qH(OO){let DO=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(OO,{transfer:DO})}self.onmessage=OO=>{const DO=OO.data;if("stillsInit"!==DO.type)if(null===lH)switch(DO.type){case"init":NH=new fH(DO.videoConfig,DO.partPlan,DO.cssSize,qH,DO.encoderPreference,DO.journalRecordingId&&KO.supported?{recordingId:DO.journalRecordingId,journal:new KO}:null);break;case"frame":if(null===NH){console.warn("Session replay video worker got a frame before its pipeline started"),DO.image.close();break}!function(OO,DO,MO,TO,SO){if(DO instanceof VideoFrame)return void OO.handleFrame(DO,TO,SO);let HO;try{HO=new VideoFrame(DO,{timestamp:MO})}catch(IO){return 0===dH++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",IO),void(30===dH&&OO.stopVideo(`Bitmap frames keep failing: ${IO instanceof Error?IO.message:String(IO)}`))}finally{DO.close()}dH=0,OO.handleFrame(HO,TO,SO)}(NH,DO.image,DO.timestampUs,DO.NO,DO.captureFps);break;case"resize":NH.resize(DO.cssSize);break;case"health":NH.updateHealth(DO.gameFps,DO.pingMs);break;case"hidden":NH.setHidden(DO.hidden);break;case"flush":NH.flushSegment();break;case"cut":NH.cutAtNextFrame();break;case"gameJoined":NH.gameJoined()}else!function(OO,DO){switch(DO.type){case"frame":DO.image instanceof ImageBitmap?OO.handleFrame(DO.image,DO.timestampUs,DO.captureFps):DO.image.close();break;case"hidden":OO.setHidden(DO.hidden);break;case"flush":case"cut":case"gameJoined":OO.flush()}}(lH,DO);else lH=new PO(DO.plan,qH)}})();', "Worker", void 0, MO.p + "sessionReplayVideo.worker.69230040.worker.js")
    }

    function QD(OO) {
      return Math.max(2, 2 * Math.floor(OO / 2))
    }

    function LD(OO) {
      return Math.ceil(OO.width / 16) * Math.ceil(OO.height / 16)
    }
    class gD {
      constructor(OO) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / OO
      }
      setMaxFps(OO) {
        const DO = 1e3 / OO;
        this.nextDueMs += DO - this.intervalMs, this.intervalMs = DO
      }
      shouldKeep(OO) {
        return !(OO < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = OO - this.nextDueMs > this.intervalMs ? OO + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class zD {
      constructor(OO, DO, MO) {
        this.budgetMsPerSecond = OO, this.minFps = DO, this.smoothedCostMs = MO
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(OO) {
        const DO = this.paused ? .5 : .05;
        this.smoothedCostMs += (OO - this.smoothedCostMs) * DO
      }
      maxFps(OO) {
        return this.paused ? .1 : Math.min(OO, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class ED {
      static isSupported() {
        const OO = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== OO && "requestFrame" in OO.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(OO, DO, MO) {
        this.onFrame = DO, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = OO.captureStream(0);
        const TO = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in TO ? TO : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(MO), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const OO of this.stream.getTracks()) OO.stop();
        this.video.srcObject = null
      }
    }
    class PD {
      constructor(OO, DO, MO, TO, SO) {
        this.worker = OO, this.grab = TO, this.events = SO, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = MO.msPerSecond, this.frameCostFloorMs = MO.frameCostFloorMs, this.budget = new zD(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = DO, this.captureFps = this.budgetedFps(), this.frameLimiter = new gD(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(OO) {
        if (this.stop(), this.render = OO, "stream" === this.grab.path) {
          const DO = new ED(OO.canvas, (OO => {
            this.onStreamFrame(OO)
          }), (OO => {
            this.stream === DO && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${OO instanceof Error?OO.message:String(OO)}`))
          }));
          this.stream = DO
        }
      }
      stop() {
        var OO;
        this.render = null, this.pendingGrab = null, null === (OO = this.stream) || void 0 === OO || OO.close(), this.stream = null
      }
      setMaxFps(OO) {
        this.wantedFps = OO, this.applyFps()
      }
      onAfterRender() {
        const OO = performance.timeOrigin + performance.now(),
          DO = this.render;
        if (null === DO) return;
        const MO = performance.now();
        if (null !== this.pendingGrab) {
          if (MO - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(OO)) return;
        const TO = {
          startMs: MO,
          timestampUs: Math.round(1e3 * OO),
          NO: {
            width: DO.canvas.width,
            height: DO.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, TO) : "bitmap" === this.grab.path ? this.grabBitmap(DO.canvas, TO) : this.grabVideoFrame(DO.canvas, TO)
      }
      requestStreamFrame(OO, DO) {
        this.pendingGrab = DO;
        try {
          OO.request()
        } catch (MO) {
          return this.pendingGrab = null, void this.grabFailed(MO)
        }
        DO.syncMs = performance.now() - DO.startMs
      }
      grabVideoFrame(OO, DO) {
        let MO;
        try {
          MO = new VideoFrame(OO, {
            timestamp: DO.timestampUs
          })
        } catch (TO) {
          return void this.grabFailed(TO)
        }
        this.deliver(MO, DO), this.recordCost(Math.max(2 * (performance.now() - DO.startMs), this.frameCostFloorMs))
      }
      grabBitmap(OO, DO) {
        const MO = this.grab.cssSize(),
          TO = function(OO, DO, MO) {
            const TO = DO.width * DO.height < OO.width * OO.height ? DO : OO;
            let SO = QD(Math.max(TO.width, 64)),
              HO = QD(Math.max(TO.height, 64));
            if (LD({
                width: SO,
                height: HO
              }) > MO) {
              const OO = SO,
                DO = HO;
              for (SO = QD(SO * Math.sqrt(16 * MO * 16 / (SO * HO))), HO = QD(SO * DO / OO); LD({
                  width: SO,
                  height: HO
                }) > MO;) SO -= 2, HO = QD(SO * DO / OO)
            }
            return {
              width: SO,
              height: HO
            }
          }(0 === MO.width ? DO.NO : MO, DO.NO, this.grab.maxMacroblocks);
        this.pendingGrab = DO, createImageBitmap(OO, {
          resizeWidth: TO.width,
          resizeHeight: TO.height,
          resizeQuality: "low"
        }).then((OO => {
          this.pendingGrab === DO ? (this.pendingGrab = null, this.deliverMeasured(OO, DO)) : OO.close()
        }), (OO => {
          this.pendingGrab === DO && (this.pendingGrab = null, this.grabFailed(OO))
        })), DO.syncMs = performance.now() - DO.startMs
      }
      onStreamFrame(OO) {
        const DO = this.pendingGrab;
        if (null === DO) return;
        this.pendingGrab = null;
        const MO = performance.now();
        let TO;
        try {
          TO = new VideoFrame(OO, {
            timestamp: DO.timestampUs
          })
        } catch (SO) {
          return void this.grabFailed(SO)
        }
        DO.syncMs += performance.now() - MO, this.deliverMeasured(TO, DO)
      }
      deliverMeasured(OO, DO) {
        const MO = performance.now();
        this.deliver(OO, DO), this.recordCost(Math.max(DO.syncMs + performance.now() - MO, this.frameCostFloorMs))
      }
      deliver(OO, DO) {
        const MO = {
          type: "frame",
          image: OO,
          timestampUs: DO.timestampUs,
          NO: DO.NO,
          captureFps: DO.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(MO, [OO])
        } catch (TO) {
          return OO.close(), void this.grabFailed(TO)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(OO) {
        this.budget.record(OO), this.applyFps()
      }
      grabFailed(OO) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", OO);
        !(OO instanceof DOMException && "InvalidStateError" === OO.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${OO instanceof Error?OO.message:String(OO)}`))
      }
      applyFps() {
        const OO = this.budgetedFps();
        if (OO === this.captureFps) return;
        this.captureFps = OO, this.frameLimiter.setMaxFps(OO);
        const DO = this.budgetMsPerSecond > 0 && this.budget.paused;
        DO !== this.paused && (this.paused = DO, this.events.pausedChanged(DO, this.budget.averageCostMs), DO && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var xD = MO(1624);
    class XD {
      constructor(OO) {
        this.events = OO, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var OO;
        const DO = (0, xD.fb)().gameRender();
        if (null === DO || DO.canvas === this.canvas) return DO;
        const MO = null !== this.canvas;
        return this.canvas = DO.canvas, this.observe(DO.canvas, null !== (OO = DO.contextEvents) && void 0 !== OO ? OO : DO.canvas), MO ? this.events.onCanvasSwapped(DO) : this.events.onFirstCanvas(DO), DO
      }
      stop() {
        var OO, DO;
        null === (OO = this.resizeObserver) || void 0 === OO || OO.disconnect(), null === (DO = this.listeners) || void 0 === DO || DO.abort()
      }
      observe(OO, DO) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: MO
        } = this.listeners;
        DO.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: MO
        }), DO.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: MO
        });
        const TO = OO.getBoundingClientRect();
        this.size = {
          width: Math.round(TO.width),
          height: Math.round(TO.height)
        }, this.resizeObserver = new ResizeObserver((OO => {
          const DO = OO[OO.length - 1].contentRect,
            MO = {
              width: Math.round(DO.width),
              height: Math.round(DO.height)
            };
          0 !== MO.width && 0 !== MO.height && (this.size = MO, this.events.onResized(MO))
        })), this.resizeObserver.observe(OO)
      }
    }
    const pD = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      wD = 12e4;
    class CD extends Error {
      constructor(OO, DO) {
        super(DO), this.reason = OO
      }
    }
    class ZD {
      constructor(OO, DO, MO, TO, SO) {
        this.access = OO, this.uploadToken = DO, this.transport = MO, this.callbacks = TO, this.options = SO, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(OO) {
        return this.segments.has(OO)
      }
      open(OO, DO) {
        this.segments.set(OO, {
          journalId: OO,
          sequence: DO,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(OO, DO) {
        const MO = this.segments.get(OO);
        if (void 0 !== MO) {
          MO.parts.push(DO), MO.bytes += DO.bytes.byteLength, !MO.cut && null === MO.totalParts && MO.bytes > this.options.maxHeldBytes / 2 && (MO.cut = !0, this.callbacks.cut());
          for (const OO of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(OO, "byteCap"), this.downUntilMs = this.options.nowMs() + wD
          }
          this.pump()
        }
      }
      close(OO, DO) {
        const MO = this.segments.get(OO);
        void 0 !== MO && (MO.totalParts = DO, this.pump())
      }
      forget(OO) {
        this.segments.delete(OO)
      }
      releaseAll() {
        for (const OO of this.segments.values()) OO.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: OO.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let OO = 0;
        for (const DO of this.segments.values()) OO += DO.bytes;
        return OO
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let DO = this.nextWork(); null !== DO; DO = this.nextWork()) try {
            await this.advance(DO)
          } catch (OO) {
            const MO = OO instanceof CD ? OO.reason : "unreachable",
              TO = "unreachable" === MO || "refused" === MO;
            console.warn(`Session replay part joiner failed on video segment ${DO.sequence}; uploading ${TO?"every held segment":"it"} straight to storage.`, OO), "unreachable" === MO && (this.downUntilMs = this.options.nowMs() + wD);
            for (const SO of TO ? [...this.segments.values()] : [DO]) this.handBack(SO, MO)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const OO of this.segments.values())
          if (OO.sentParts < OO.parts.length || OO.totalParts === OO.parts.length) return OO;
        return null
      }
      async advance(OO) {
        if (OO.sentParts < OO.parts.length) return this.expectHeld(await this.sendPart(OO, OO.parts[OO.sentParts])), void OO.sentParts++;
        for (let DO = 0; this.owns(OO.journalId); DO++) {
          const MO = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: OO.sequence,
            parts: OO.parts.length
          })));
          if (!this.owns(OO.journalId)) return;
          if ("stored" === MO.outcome && MO.stored.parts === OO.parts.length) return this.segments.delete(OO.journalId), void this.callbacks.stored(OO.journalId, OO.sequence, MO.stored);
          if ("missing" !== MO.outcome || DO >= 2) throw this.failure(MO);
          for (const DO of MO.parts) {
            if (!this.owns(OO.journalId)) return;
            const MO = OO.parts[DO];
            if (void 0 === MO) throw new CD("missing", `the joiner asked for part ${DO} of ${OO.parts.length}`);
            this.expectHeld(await this.sendPart(OO, MO))
          }
        }
      }
      sendPart(OO, DO) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: OO.sequence,
          index: DO.index,
          meta: {
            ...DO.meta,
            startMs: Math.round(DO.meta.startMs),
            endMs: Math.round(DO.meta.endMs)
          },
          completeUntilUs: DO.completeUntilUs
        }, DO.bytes)))
      }
      expectHeld(OO) {
        if ("buffered" !== OO.outcome) throw this.failure(OO)
      }
      failure(OO) {
        if ("refused" === OO.outcome) return this.refused = !0, new CD("refused", `refused: ${OO.reason}`);
        const DO = "stored" === OO.outcome ? "shortStored" : "missing" === OO.outcome ? "missing" : "closed";
        return new CD(DO, `answered ${OO.outcome}`)
      }
      async request(OO) {
        for (let MO = 1;; MO++) {
          try {
            return await OO()
          } catch (DO) {
            if (MO >= 3) throw DO
          }
          await this.options.wait(1e3 * 2 ** (MO - 1))
        }
      }
      handBack(OO, DO) {
        this.segments.delete(OO.journalId) && (this.stats.handBacks[DO]++, this.callbacks.handBack(OO.journalId, OO.sequence, OO.parts, OO.totalParts))
      }
    }
    const KD = YO.c;
    class UD {
      constructor(OO, DO, MO, TO) {
        let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = OO, this.uploadToken = DO, this.nextTelemetrySequence = MO, this.queuedDomAfter = TO, this.nowMs = SO, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(OO, DO, MO, TO, SO) {
        const HO = this.segment(OO, DO, MO, TO);
        if (void 0 === SO) return void this.request(HO, 0);
        const IO = SO.then((() => {
          this.stopped || this.segments.get(AD(OO, DO)) !== HO || HO.requested || this.request(HO, 0), this.videoDue === IO && (this.videoDue = null)
        }));
        this.videoDue = IO
      }
      async takeDom(OO) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, OO);
        const DO = this.dom;
        if ((null === DO || void 0 === DO ? void 0 : DO.sequence) !== OO) return;
        this.dom = null;
        const MO = await DO.upload;
        return void 0 !== MO && sD(MO, this.nowMs()) ? MO.upload : void 0
      }
      async get(OO, DO, MO, TO, SO) {
        const HO = this.segment(OO, DO, MO, SO),
          IO = HO.requests.find((OO => TO >= OO.first && TO < OO.end));
        if (void 0 === this.valid(HO, TO) && void 0 !== IO) {
          const OO = await IO.answer.catch((() => null));
          if (null !== OO && "rejected" in OO) return OO
        }
        let uO = this.valid(HO, TO);
        if (void 0 === uO) {
          const OO = await this.request(HO, TO).answer;
          if ("rejected" in OO) return OO;
          uO = OO[0]
        }
        return uO
      }
      takeTelemetry(OO) {
        const DO = this.telemetry;
        if ((null === DO || void 0 === DO ? void 0 : DO.sequence) === OO) return this.telemetry = null, sD(DO.held, this.nowMs()) ? DO.held.target : void 0
      }
      peek(OO, DO, MO) {
        const TO = this.segments.get(AD(OO, DO));
        return void 0 === TO ? void 0 : this.valid(TO, MO)
      }
      expire(OO, DO, MO) {
        const TO = this.segments.get(AD(OO, DO)),
          SO = null === TO || void 0 === TO ? void 0 : TO.held.get(MO);
        if (void 0 !== TO && void 0 !== SO)
          for (const [HO, IO] of TO.held) IO.expiresAtMs <= SO.expiresAtMs && TO.held.delete(HO)
      }
      stop() {
        this.stopped = !0
      }
      forget(OO, DO) {
        this.segments.delete(AD(OO, DO))
      }
      segment(OO, DO, MO, TO) {
        const SO = AD(OO, DO);
        let HO = this.segments.get(SO);
        return void 0 === HO && (HO = {
          kind: OO,
          sequence: DO,
          contentType: MO,
          slots: TO,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(SO, HO)), HO
      }
      valid(OO, DO) {
        const MO = OO.held.get(DO);
        return void 0 !== MO && sD(MO, this.nowMs()) ? MO.target : void 0
      }
      telemetryToAskFor() {
        const OO = this.nextTelemetrySequence(),
          DO = this.telemetry;
        return this.telemetryAsked === OO || null !== DO && DO.sequence === OO && sD(DO.held, this.nowMs()) ? null : OO
      }
      domToAskFor() {
        var OO;
        const DO = this.queuedDomAfter(this.domTaken);
        return null === DO || DO.sequence === (null === (OO = this.dom) || void 0 === OO ? void 0 : OO.sequence) ? null : DO
      }
      request(OO, DO) {
        const MO = DO < OO.slots.count ? OO.slots.count : DO + 1,
          TO = this.nowMs();
        OO.requested = !0;
        const SO = "video" === OO.kind ? this.telemetryToAskFor() : null;
        null !== SO && (this.telemetryAsked = SO);
        const HO = "video" === OO.kind ? this.domToAskFor() : null,
          IO = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: OO.kind,
            sequence: OO.sequence,
            contentType: OO.contentType,
            parts: {
              first: DO,
              count: MO - DO,
              maxBytes: OO.slots.maxBytes
            },
            ...null === SO ? {} : {
              nextTelemetry: {
                sequence: SO,
                maxBytes: KD
              }
            },
            ...null === HO ? {} : {
              dom: HO
            }
          });
        if (null !== HO) {
          const OO = IO.then((OO => {
            if ("rejected" in OO || void 0 === OO.domUpload) return;
            const {
              expiresInSecs: DO,
              ...MO
            } = OO.domUpload;
            return {
              upload: MO,
              expiresAtMs: TO + 1e3 * DO
            }
          }), (() => {
            var OO;
            (null === (OO = this.dom) || void 0 === OO ? void 0 : OO.sequence) === HO.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: HO.sequence,
            upload: OO
          }
        }
        const uO = IO.then((MO => {
            var HO, IO;
            if ("rejected" in MO) return MO;
            const uO = TO + 1e3 * MO.expiresInSecs;
            MO.targets.forEach(((MO, TO) => {
              OO.held.set(DO + TO, {
                target: MO,
                expiresAtMs: uO
              })
            }));
            return null !== SO && SO >= this.nextTelemetrySequence() && (null !== (HO = null === (IO = this.telemetry) || void 0 === IO ? void 0 : IO.sequence) && void 0 !== HO ? HO : -1) <= SO && void 0 !== MO.telemetryTarget && (this.telemetry = {
              sequence: SO,
              held: {
                target: MO.telemetryTarget,
                expiresAtMs: uO
              }
            }), MO.targets
          })),
          kO = {
            first: DO,
            end: MO,
            answer: uO
          };
        OO.requests.push(kO);
        const aO = () => {
          OO.requests.splice(OO.requests.indexOf(kO), 1), null !== SO && this.telemetryAsked === SO && (this.telemetryAsked = null)
        };
        return uO.then(aO, aO), kO
      }
    }

    function sD(OO, DO) {
      return OO.expiresAtMs - 6e4 > DO
    }

    function AD(OO, DO) {
      return `${OO}:${DO}`
    }
    const RD = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function jD(OO) {
      return new Promise((DO => {
        const MO = () => {
            clearTimeout(TO), window.removeEventListener("online", MO), DO()
          },
          TO = setTimeout(MO, OO);
        window.addEventListener("online", MO)
      }))
    }
    const eD = ["video", "dom"],
      yD = "video",
      iD = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      YD = "an earlier part of its segment was dropped",
      WD = new Set([403, 408, 409, 429]),
      fD = new Set(["RequestTimeout", "IncompleteBody"]);
    class ND {
      constructor(OO, DO, MO, TO) {
        this.transport = OO, this.uploadToken = DO, this.options = MO, this.callbacks = TO, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new UD(OO, DO, (() => {
          var OO;
          return null !== (OO = this.nextSequence.get("telemetry")) && void 0 !== OO ? OO : 0
        }), (OO => {
          const DO = this.queue.find((DO => "dom" === DO.kind && DO.sequence > OO));
          return void 0 === DO ? null : {
            sequence: DO.sequence,
            byteLength: DO.bytes.byteLength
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
        return this.queue.map((OO => {
          let {
            kind: DO,
            sequence: MO,
            meta: TO
          } = OO;
          return {
            kind: DO,
            sequence: MO,
            meta: TO
          }
        }))
      }
      openSegment(OO, DO, MO, TO) {
        const SO = this.takeSequence(OO);
        return this.prefetchTargets(OO, SO, DO, MO, TO), SO
      }
      prefetchTargets(OO, DO, MO, TO, SO) {
        this.stopped || this.targets.prefetch(OO, DO, MO, TO, SO)
      }
      peekTarget(OO, DO, MO) {
        return this.targets.peek(OO, DO, MO)
      }
      closeSegment(OO, DO) {
        this.targets.forget(OO, DO), OO === yD && this.brokenSegments.delete(DO)
      }
      enqueue(OO) {
        var DO, MO, TO;
        const SO = null !== (DO = null !== (MO = null === (TO = OO.part) || void 0 === TO ? void 0 : TO.sequence) && void 0 !== MO ? MO : OO.sequence) && void 0 !== DO ? DO : null;
        if (this.stopped) return this.callbacks.onDropped(OO, "uploader stopped", SO), null;
        if (null !== SO && OO.kind === yD && this.brokenSegments.has(SO)) return this.callbacks.onDropped(OO, YD, SO), null;
        "still" === OO.kind && this.removeQueued(OO.kind);
        const HO = {
            ...OO,
            sequence: null !== SO && void 0 !== SO ? SO : this.takeSequence(OO.kind)
          },
          IO = this.queue.findIndex(((DO, MO) => (MO > 0 || !this.uploadInFlight) && iD[DO.kind] > iD[OO.kind]));
        return this.queue.splice(-1 === IO ? this.queue.length : IO, 0, HO), this.queuedBytes += OO.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(HO) ? HO.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const OO of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= OO.bytes.byteLength, this.callbacks.onDropped(OO, "uploader stopped", OO.sequence)
      }
      takeSequence(OO) {
        var DO;
        const MO = null !== (DO = this.nextSequence.get(OO)) && void 0 !== DO ? DO : 0;
        return this.nextSequence.set(OO, MO + 1), MO
      }
      removeQueued(OO) {
        for (let DO = this.queue.length - 1; DO >= (this.uploadInFlight ? 1 : 0); DO--)
          if (this.queue[DO].kind === OO) {
            const [OO] = this.queue.splice(DO, 1);
            this.queuedBytes -= OO.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const OO of eD)
          for (const DO of [!1, !0])
            for (let MO = this.uploadInFlight ? 1 : 0; MO < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const TO = this.queue[MO];
              if (TO.kind !== OO || !0 === TO.dropLast && !DO) {
                MO++;
                continue
              }
              const [SO] = this.queue.splice(MO, 1);
              this.queuedBytes -= SO.bytes.byteLength, this.callbacks.onDropped(SO, "backlog over cap", SO.sequence), this.segmentBroken(SO)
            }
      }
      segmentBroken(OO) {
        if (void 0 !== OO.part && OO.kind === yD) {
          this.brokenSegments.add(OO.sequence);
          for (let DO = this.queue.length - 1; DO >= (this.uploadInFlight ? 1 : 0); DO--) {
            const MO = this.queue[DO];
            MO.kind === yD && void 0 !== MO.part && MO.sequence === OO.sequence && (this.queue.splice(DO, 1), this.queuedBytes -= MO.bytes.byteLength, this.callbacks.onDropped(MO, YD, MO.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const OO = this.queue[0];
            this.uploadInFlight = !0;
            const DO = await this.upload(OO);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= OO.bytes.byteLength, "uploaded" !== DO.type ? (this.callbacks.onDropped(OO, DO.reason, OO.sequence), this.segmentBroken(OO), "refused" !== DO.type || this.stopped || "telemetry" !== OO.kind || (console.warn(`Session replay uploads refused (${DO.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(DO.reason))) : this.callbacks.onUploaded(OO, OO.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(OO) {
        let DO = null,
          MO = 0;
        for (let SO = 1;; SO++) {
          try {
            if (null === DO) {
              const MO = await this.requestTarget(OO);
              if ("rejected" in MO) {
                if (!MO.retryable) return {
                  type: "refused",
                  reason: MO.reason
                };
                throw new Error(`rejected for now: ${MO.reason}`)
              }
              DO = MO
            }
            try {
              "put" === DO.type ? await this.transport.put(DO.url, OO.bytes, OO.contentType, DO.ifNoneMatch) : await this.transport.post(DO.target, OO.bytes, OO.contentType)
            } catch (TO) {
              if (TO instanceof nO.d && null !== TO.status && TO.status < 500 && !WD.has(TO.status) && (null === TO.storageCode || !fD.has(TO.storageCode))) return console.warn(`Session replay ${OO.kind} segment ${OO.sequence} refused by storage:`, TO), {
                type: "dropped",
                reason: TO.message
              };
              throw TO
            }
            return {
              type: "uploaded"
            }
          } catch (TO) {
            const SO = TO instanceof Error ? TO.message : String(TO),
              HO = void 0 === OO.part ? "" : ` part ${OO.part.index}`;
            if (console.warn(`Session replay ${OO.kind} segment ${OO.sequence}${HO} upload failed:`, TO), TO instanceof nO.d && (403 === TO.status && (DO = null, void 0 !== OO.part && this.targets.expire(OO.kind, OO.sequence, OO.part.index)), ++MO >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: SO
            }
          }
          const HO = Math.min(3e4, this.options.baseBackoffMs * 2 ** (SO - 1));
          if (await this.options.wait(HO * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(OO) {
        const {
          part: DO
        } = OO;
        if (void 0 !== DO) {
          const MO = await this.targets.get(OO.kind, OO.sequence, OO.contentType, DO.index, DO.slots);
          return "rejected" in MO ? MO : {
            type: "post",
            target: MO
          }
        }
        const MO = "dom" === OO.kind ? await this.targets.takeDom(OO.sequence) : void 0;
        if (void 0 !== MO) return {
          type: "put",
          url: MO.uploadUrl,
          ifNoneMatch: MO.ifNoneMatch
        };
        const TO = "telemetry" === OO.kind && OO.bytes.byteLength <= KD ? this.targets.takeTelemetry(OO.sequence) : void 0;
        if (void 0 !== TO) return {
          type: "post",
          target: TO
        };
        const SO = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: OO.kind,
          sequence: OO.sequence,
          contentType: OO.contentType,
          byteLength: OO.bytes.byteLength
        });
        return "rejected" in SO ? SO : {
          type: "put",
          url: SO.uploadUrl,
          ifNoneMatch: SO.ifNoneMatch
        }
      }
    }

    function lD(OO) {
      return 8 + OO
    }
    class dD {
      constructor(OO, DO, MO, TO, SO) {
        let HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = OO, this.slots = DO, this.manifest = MO, this.journal = TO, this.cut = SO, this.joiner = HO, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(OO, DO) {
        switch (OO.type) {
          case "videoSegmentOpened": {
            var MO, TO;
            if (null !== (MO = this.joiner) && void 0 !== MO && MO.accepting) {
              var SO;
              const DO = this.uploader.takeSequence("video");
              this.joiner.open(OO.journalId, DO), this.openJournalId = OO.journalId, null === (SO = this.journal) || void 0 === SO || SO.videoQueued(OO.journalId, DO);
              break
            }
            const HO = this.uploader.openSegment("video", "video/mp4", this.slots, DO);
            this.segments.set(OO.journalId, {
              sequence: HO,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = OO.journalId, null === (TO = this.journal) || void 0 === TO || TO.videoQueued(OO.journalId, HO);
            break
          }
          case "videoPart": {
            var HO;
            if (null !== (HO = this.joiner) && void 0 !== HO && HO.owns(OO.journalId)) {
              const {
                index: DO,
                bytes: MO,
                meta: TO,
                completeUntilUs: SO,
                completeUntilIndex: HO
              } = OO;
              this.joiner.addPart(OO.journalId, {
                index: DO,
                bytes: MO,
                meta: TO,
                completeUntilUs: SO,
                completeUntilIndex: HO
              });
              break
            }
            const DO = this.segments.get(OO.journalId);
            void 0 !== DO && this.enqueuePart(OO.journalId, DO.sequence, OO);
            break
          }
          case "videoSegmentClosed": {
            var IO;
            if (null !== (IO = this.joiner) && void 0 !== IO && IO.owns(OO.journalId)) {
              var uO;
              if (this.openJournalId === OO.journalId && (this.openJournalId = null), OO.parts > 0) this.joiner.close(OO.journalId, OO.parts);
              else this.joiner.forget(OO.journalId), null === (uO = this.journal) || void 0 === uO || uO.videoSettled(OO.journalId);
              break
            }
            const DO = this.segments.get(OO.journalId);
            if (void 0 === DO) break;
            DO.totalParts = OO.parts, this.openJournalId === OO.journalId && (this.openJournalId = null), this.maybeDone(OO.journalId, DO);
            break
          }
        }
      }
      joinedStored(OO, DO, MO) {
        this.manifest.setVideoSegment(DO, MO.meta, null), this.storedWhole.set(DO, OO)
      }
      joinedHandedBack(OO, DO, MO, TO) {
        const SO = {
          sequence: DO,
          settledParts: 0,
          totalParts: TO,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(OO, SO), this.uploader.prefetchTargets("video", DO, "video/mp4", this.slots);
        for (const HO of MO) this.enqueuePart(OO, DO, HO)
      }
      enqueuePart(OO, DO, MO) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: MO.bytes,
          meta: {
            type: "video",
            meta: MO.meta,
            journalId: OO,
            index: MO.index,
            completeUntilUs: MO.completeUntilUs,
            completeUntilIndex: MO.completeUntilIndex
          },
          part: {
            sequence: DO,
            index: MO.index,
            slots: this.slots
          }
        })
      }
      landed(OO, DO) {
        if (null !== OO.completeUntilUs && OO.meta.endMs > OO.meta.startMs) {
          var MO, TO;
          const SO = this.segments.get(OO.journalId);
          void 0 !== SO && (SO.landedParts = OO.index + 1), this.manifest.setVideoSegment(DO, OO.meta, OO.index + 1), null === (MO = this.journal) || void 0 === MO || MO.videoPartLanded(OO.journalId, {
            partsLanded: OO.index + 1,
            completeUntilUs: OO.completeUntilUs,
            meta: OO.meta
          }, null !== (TO = OO.completeUntilIndex) && void 0 !== TO ? TO : 0)
        }
        this.settled(OO)
      }
      dropped(OO) {
        this.settled(OO), OO.journalId === this.openJournalId && OO.journalId !== this.cutJournalId && (this.cutJournalId = OO.journalId, this.cut())
      }
      listed(OO, DO) {
        if (null !== DO)
          for (const [TO, SO] of this.segments) SO.sequence === OO && (SO.listedParts = Math.max(SO.listedParts, DO), this.maybeDone(TO, SO));
        else {
          const DO = this.storedWhole.get(OO);
          var MO;
          void 0 !== DO && (this.storedWhole.delete(OO), null === (MO = this.journal) || void 0 === MO || MO.videoSettled(DO))
        }
      }
      settled(OO) {
        const DO = this.segments.get(OO.journalId);
        void 0 !== DO && (DO.settledParts++, this.maybeDone(OO.journalId, DO))
      }
      maybeDone(OO, DO) {
        if (null === DO.totalParts || DO.settledParts < DO.totalParts) return;
        const MO = DO.listedParts >= DO.landedParts;
        var TO, SO;
        DO.uploaded || (DO.uploaded = !0, this.uploader.closeSegment("video", DO.sequence), MO || null === (TO = this.journal) || void 0 === TO || TO.videoUploaded(OO));
        MO && (this.segments.delete(OO), null === (SO = this.journal) || void 0 === SO || SO.videoSettled(OO))
      }
    }
    var qD = MO(5966),
      hD = MO(7273),
      rD = MO(7251);
    const cD = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (JD = 64, BD = RO.j, 9 + JD * lD(BD))
    };
    var JD, BD;
    const mD = {
        msPerSecond: HO.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: HO.desktop.captureFrameCostFloorMs
      },
      FD = {
        count: 1,
        maxBytes: cD.maxBytes
      };
    class tD {
      constructor(OO, DO) {
        this.deps = OO, this.videoStatus = DO, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new XD({
          onFirstCanvas: OO => {
            void 0 === OO.noVideo ? this.attachToCanvas(OO) : (0, hD.n)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = OO.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: OO => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== OO.noVideo ? this.videoUnavailable(OO.noVideo) : null !== this.capture && (this.capture.start(OO), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: OO => {
            this.postToWorker({
              type: "resize",
              cssSize: OO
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
      attachToCanvas(OO) {
        const DO = this.deps.videoConfig;
        let MO = null,
          TO = "video";
        if ("recorded_stills" === this.videoStatus ? (MO = () => {
            this.startStills(OO)
          }, TO = "stills") : "no_game" === this.videoStatus && null !== DO && (MO = () => {
            this.startVideo(OO, DO), this.setVideoStatus("not_filmed", null)
          }), null !== MO) try {
          MO()
        } catch (SO) {
          console.warn(`Session replay couldn't start its ${TO}; recording DOM and events without it.`, SO), this.videoUnavailable(`${TO} couldn't start: ${SO instanceof Error?SO.message:String(SO)}`)
        }
      }
      startVideo(OO, DO) {
        var MO, TO, SO;
        const HO = new aD,
          IO = (0, RO.n)(DO),
          uO = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          kO = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => aO), uO),
          aO = new dD(this.deps.uploader, IO, this.deps.manifest, this.deps.journal, uO, kO);
        this.beginCapture(HO, aO), this.joiner = kO, this.deps.debug.joiner = null !== (MO = null === kO || void 0 === kO ? void 0 : kO.stats) && void 0 !== MO ? MO : null;
        const QO = (0, cO.getOperatingSystem)(),
          LO = (0, rO.e)();
        this.postToWorker({
          type: "init",
          videoConfig: DO,
          partPlan: {
            ...IO,
            partDurationMs: DO.partDurationMs,
            keyframeIntervalMs: DO.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: DO.softwareEncoderPlatforms.includes(QO),
            preferQualityLatency: "ios" === QO
          },
          journalRecordingId: null !== (TO = null === (SO = this.deps.journal) || void 0 === SO ? void 0 : SO.recordingId) && void 0 !== TO ? TO : null
        });
        const gO = function(OO, DO, MO, TO) {
          const SO = TO && OO.streamGrabEngines.includes(MO) ? "stream" : OO.videoFrameGrabPlatforms.includes(DO) ? "videoFrame" : "bitmap";
          return {
            path: SO,
            frameCostFloorMs: Math.max(OO.captureFrameCostFloorMs, "stream" === SO ? 2.5 : 0, "ios" === DO ? 3.5 : 0)
          }
        }(DO, QO, LO, ED.isSupported() && !OO.renderer.endsWith("webgpu"));
        this.capture = new PD(HO, DO.maxFps, {
          msPerSecond: DO.captureBudgetMsPerSecond,
          frameCostFloorMs: gO.frameCostFloorMs
        }, {
          path: gO.path,
          maxMacroblocks: DO.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: OO => {
            this.endVideo(), this.videoStopped("stopped_error", OO)
          },
          pausedChanged: rD.h
        }), this.capture.start(OO)
      }
      startStills(OO) {
        const DO = new aD,
          MO = new dD(this.deps.uploader, FD, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(DO, MO), this.postToWorker({
          type: "stillsInit",
          plan: cD
        }), this.capture = new PD(DO, 2, mD, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: OO => {
            this.endVideo(), this.videoStopped("stopped_error", OO)
          },
          pausedChanged: rD.h
        }), this.capture.start(OO)
      }
      beginCapture(OO, DO) {
        OO.onmessage = OO => {
          this.onWorkerMessage(OO.data, DO)
        }, OO.onerror = DO => {
          console.error("Session replay video worker error.", DO.message), this.worker === OO && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${DO.message||"it didn't load"}`))
        }, this.worker = OO, this.uploads = DO, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(OO, DO, MO) {
        return new ZD(OO, this.deps.recording.uploadToken, new DD(OO.url), {
          stored: (OO, MO, TO) => {
            DO().joinedStored(OO, MO, TO), this.deps.pageExit.segmentLanded()
          },
          handBack: (OO, MO, TO, SO) => {
            DO().joinedHandedBack(OO, MO, TO, SO)
          },
          cut: MO
        }, {
          wait: jD,
          nowMs: Date.now,
          maxHeldBytes: pD[this.deps.platformType]
        })
      }
      onWorkerMessage(OO, DO) {
        var MO, TO, SO, HO;
        switch (OO.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), DO.onWorkerMessage(OO, "videoSegmentOpened" === OO.type ? null === (MO = this.deps.dom()) || void 0 === MO ? void 0 : MO.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(OO, document.hidden);
            break;
          case "stats":
            SO = this.deps.debug, HO = OO.stats, SO.workerStats.push(HO), SO.workerStats.length > 120 && SO.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(OO.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = OO.level, null === (TO = this.capture) || void 0 === TO || TO.setMaxFps(OO.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, eO.b)(),
              level: OO.level,
              maxFps: OO.maxFps,
              reason: OO.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${OO.level} (${OO.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(OO.reason)
        }
      }
      videoUnavailable(OO) {
        var DO, MO;
        null === (DO = this.capture) || void 0 === DO || DO.stop(), this.capture = null, null === (MO = this.worker) || void 0 === MO || MO.terminate(), this.worker = null, this.videoStopped("stopped_error", OO)
      }
      videoStopped(OO, DO) {
        (0, hD.n)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = DO, "stopped_error" === OO && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(OO, DO))
      }
      setVideoStatus(OO, DO) {
        this.videoStatus = OO, (0, hD.n)(OO) || (0, qD.l)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, rD.j)(OO, DO)
      }
      maybeLogStats(OO) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const DO = Math.round(1e3 * OO.encodedFrames / OO.windowMs);
        console.warn(`Session replay stats: ${DO} fps encoded, ${OO.encodeWidth}x${OO.encodeHeight} ${OO.hardwareAcceleration}`)
      }
      onCellular() {
        (0, hD.n)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var OO;
        null === (OO = this.capture) || void 0 === OO || OO.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const DO = this.worker;
        this.worker = null, setTimeout((() => {
          null === DO || void 0 === DO || DO.terminate()
        }), 15e3)
      }
      postToWorker(OO) {
        var DO;
        null === (DO = this.worker) || void 0 === DO || DO.postMessage(OO)
      }
    }
    const oD = 3 * YO.c / 4,
      vD = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var VD = MO(42534);
    const bD = {
        count: 1,
        maxBytes: RO.j
      },
      GD = "image/jpeg";
    class nD {
      constructor(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YO.f;
        this.uploader = OO, this.manifest = DO, this.relay = MO, this.keepalive = TO, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(OO, DO) {
        let {
          bytes: MO,
          small: TO,
          atMs: SO
        } = OO;
        const HO = MO.byteLength <= bD.maxBytes ? MO : TO;
        null !== HO && (this.latest = {
          bytes: HO,
          small: TO,
          atMs: SO
        }, DO && this.upload())
      }
      upload() {
        var OO, DO;
        const MO = this.latest;
        if (this.stopped || null === MO || MO.atMs <= (null !== (OO = null === (DO = this.queued) || void 0 === DO ? void 0 : DO.atMs) && void 0 !== OO ? OO : -1 / 0)) return;
        const TO = this.takeSequence();
        this.queued = {
          atMs: MO.atMs,
          sequence: TO
        }, this.uploader.enqueue({
          kind: "still",
          contentType: GD,
          bytes: MO.bytes,
          meta: {
            type: "still",
            atMs: MO.atMs,
            sequence: TO
          },
          part: {
            sequence: TO,
            index: 0,
            slots: bD
          }
        })
      }
      landed(OO) {
        this.manifest.setStill(OO.atMs, OO.sequence), this.uploader.closeSegment("still", OO.sequence)
      }
      dropped(OO) {
        this.uploader.closeSegment("still", OO.sequence)
      }
      beacon() {
        var OO, DO, MO, TO;
        const SO = this.latest;
        if (this.stopped || null === SO || SO.atMs <= (null !== (OO = null === (DO = this.manifest.contents.still) || void 0 === DO ? void 0 : DO.atMs) && void 0 !== OO ? OO : -1 / 0)) return;
        const HO = (null === (MO = this.queued) || void 0 === MO ? void 0 : MO.atMs) === SO.atMs ? this.queued : null;
        if (null !== HO && this.keepalive.isInFlight(GD)) return void this.manifest.setStill(SO.atMs, HO.sequence);
        const IO = null !== (TO = null === HO || void 0 === HO ? void 0 : HO.sequence) && void 0 !== TO ? TO : this.nextSequence,
          uO = this.uploader.peekTarget("still", IO, 0);
        if (void 0 !== uO)
          for (const kO of [SO.bytes, SO.small])
            if (null !== kO && this.sendBeacon(uO, kO)) return null === HO && this.takeSequence(), void this.manifest.setStill(SO.atMs, IO)
      }
      sendBeacon(OO, DO) {
        var MO, TO;
        const SO = null !== (MO = null === (TO = this.relay) || void 0 === TO ? void 0 : TO.beacon({
          method: "POST",
          url: OO.url,
          fields: OO.fields
        }, DO, GD, this.keepalive)) && void 0 !== MO ? MO : null;
        if (null !== SO) return SO;
        const {
          form: HO,
          byteLength: IO
        } = (0, VD.f)(OO, DO, GD);
        return this.keepalive.sendUploadBeacon(OO.url, HO, IO)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const OO = this.nextSequence++;
        return this.prefetchNext(), OO
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, GD, bD)
      }
    }
    var OM = MO(7264),
      DM = MO(42541),
      MM = MO(42545),
      TM = MO(42559),
      SM = MO(9502),
      HM = MO(9505);

    function IM(OO) {
      return 50 * Math.floor(OO / 50)
    }
    class uM {
      constructor() {
        this.writer = new SM.d((0, eO.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(OO, DO, MO) {
        null !== OO && (this.setActionBits(OO.getActionBits(), (0, eO.b)()), this.setPointerLocked(OO.isPointerLocked(), (0, eO.b)()), this.unsubscribers.push(OO.onKey(((OO, DO, TO, SO, HO, IO) => {
          const uO = (0, HM.f)(OO);
          HO || !MO ? this.writer.writeKey(IM(IO), uO, DO, TO, SO) : 0 !== uO && null === (0, HM.i)(OO) && this.writer.writeKey(IM(IO), 0, DO, TO, SO)
        })), OO.onActions(((OO, DO) => {
          this.setActionBits(OO, DO)
        })), OO.onPointerLock(((OO, DO) => {
          this.setPointerLocked(OO, DO)
        })))), this.unsubscribers.push((0, xD.W)((() => {
          const OO = (0, xD.i)();
          this.writer.writeFrame((0, eO.b)() - OO, OO), this.framesSinceFpsSample++, DO()
        })))
      }
      writeState(OO, DO) {
        this.writer.writeState((0, eO.b)(), {
          backingWidth: OO.canvas.width,
          backingHeight: OO.canvas.height,
          cssWidth: OO.cssWidth,
          cssHeight: OO.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: OO.renderer,
          pingMs: OO.pingMs,
          hidden: DO,
          qualityLevel: OO.qualityLevel
        })
      }
      writeEvent(OO) {
        this.writer.writeEvent((0, eO.b)(), OO)
      }
      sampleFps() {
        const OO = performance.now(),
          DO = OO - this.lastFpsSampleMs,
          MO = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = OO, this.framesSinceFpsSample = 0, 0 === MO || DO <= 0 ? null : 1e3 * MO / DO
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const OO = this.writer.chunkStartMs,
          DO = (0, eO.b)(),
          MO = this.writer.takeChunk(DO);
        return 0 !== this.actionBits && this.writer.writeActions(DO, this.actionBits), this.pointerLocked && this.writer.writeEvent(DO, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: MO,
          startMs: OO,
          endMs: DO
        }
      }
      stop() {
        for (const OO of this.unsubscribers) OO();
        this.unsubscribers = []
      }
      setPointerLocked(OO, DO) {
        OO !== this.pointerLocked && (this.pointerLocked = OO, this.writer.writeEvent(DO, OO ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(OO, DO) {
        OO !== this.actionBits && (this.actionBits = OO, this.writer.writeActions(IM(DO), OO))
      }
    }
    var kM = MO(42568);
    class aM {
      constructor(OO, DO) {
        var MO;
        this.recording = OO, this.telemetry = new uM, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const TO = DO.dryRun ? null : null !== (MO = OO.partJoiner) && void 0 !== MO ? MO : null,
          SO = null === TO ? null : (0, GO.k)(MD(TO)),
          IO = DO.dryRun ? new VD.d : new VD.e((0, iO.b)().segmentUploadUrl, {
            relay: SO
          }),
          uO = DO.dryRun ? function(OO) {
            var DO, MO, TO, SO;
            const IO = HO[OO],
              uO = tO("replayLowMemoryFps");
            return {
              ...IO,
              maxFps: null !== (DO = tO("replayMaxFps")) && void 0 !== DO ? DO : IO.maxFps,
              maxMacroblocks: null !== (MO = tO("replayMaxMacroblocks")) && void 0 !== MO ? MO : IO.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (TO = tO("replayCaptureBudgetMs")) && void 0 !== TO ? TO : IO.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (SO = tO("replayCaptureCostFloorMs")) && void 0 !== SO ? SO : IO.captureFrameCostFloorMs,
              softwareEncoderPlatforms: oO("replayEncoder", "software", "hardware", IO.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: oO("replayGrab", "videoFrame", "bitmap", IO.videoFrameGrabPlatforms),
              streamGrabEngines: vO(IO.streamGrabEngines),
              lowMemoryVideo: null === uO ? IO.lowMemoryVideo : {
                ...IO.lowMemoryVideo,
                maxFps: uO
              }
            }
          }(DO.platformType) : OO.videoConfig && (aO = OO.videoConfig, QO = DO.platformType, {
            ...HO[QO],
            ...aO
          });
        var aO, QO;
        const LO = (0, hD.c)(uO);
        this.videoConfig = uO && (0, hD.i)(uO), (0, qD.l)((0, hD.n)(LO) ? "video" : "dom_only", OO), this.manifest = new dO(OO.recordingId, OO.uploadToken, !DO.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: OO.expiresAtMs - 6e4,
          onSend: OO => {
            var DO;
            null === (DO = this.journal) || void 0 === DO || DO.manifestSent(OO)
          },
          onListed: OO => {
            let {
              list: DO,
              value: MO
            } = OO;
            var TO, SO;
            if ("videoSegments" === DO) null === (TO = this.video.uploads) || void 0 === TO || TO.listed(MO.sequence, null !== (SO = MO.parts) && void 0 !== SO ? SO : null);
            else if ("telemetrySegments" === DO) {
              var HO;
              null === (HO = this.journal) || void 0 === HO || HO.telemetrySettled(MO.sequence)
            } else {
              var IO;
              null === (IO = this.journal) || void 0 === IO || IO.domSettled(MO.sequence)
            }
          }
        }), !DO.dryRun && TM.d.supported && (this.journal = new HD(new TM.d, OO, this.manifest.contents, (0, iO.b)())), this.debug = function() {
          const OO = {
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
          return window.sessionReplayDebug = OO, OO
        }(), this.uploader = new ND(IO, OO.uploadToken, {
          ...RD,
          maxBacklogBytes: vD[DO.platformType],
          wait: jD
        }, {
          onUploaded: (OO, DO) => {
            var MO;
            this.debug.uploadedBytesByKind[OO.kind] = (null !== (MO = this.debug.uploadedBytesByKind[OO.kind]) && void 0 !== MO ? MO : 0) + OO.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(OO.meta, DO, OO.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (OO, DO, MO) => {
            var TO;
            if (console.warn(`Session replay dropped a ${OO.kind} segment: ${DO}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === OO.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (TO = this.video.uploads) || void 0 === TO || TO.dropped(OO.meta);
            else if ("still" === OO.meta.type) this.stills.dropped(OO.meta);
            else if ("telemetry" === OO.meta.type && null !== MO) {
              var SO;
              null === (SO = this.journal) || void 0 === SO || SO.telemetrySettled(MO)
            } else if ("dom" === OO.meta.type && null !== MO) {
              var HO;
              null === (HO = this.journal) || void 0 === HO || HO.domSettled(MO)
            }
          },
          onStopped: OO => {
            this.stop(`uploads refused: ${OO}`)
          }
        }), this.stills = new nD(this.uploader, this.manifest, SO), this.pageExit = new ID({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var OO, DO;
            null === (OO = this.dom) || void 0 === OO || OO.cut(), null === (DO = this.dom) || void 0 === DO || DO.cutAfterNextBatch()
          },
          postToWorker: OO => {
            this.video.postToWorker(OO)
          },
          writeEvent: OO => {
            this.telemetry.writeEvent(OO)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var OO;
            null === (OO = this.video.joiner) || void 0 === OO || OO.releaseAll()
          }
        }), this.video = new tD({
          recording: OO,
          videoConfig: this.videoConfig,
          joinerAccess: TO,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: DO.dryRun ? {
            logStats: !0 === BO.g.getItem("replayLogStats")
          } : FO,
          platformType: DO.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, LO);
        const gO = DO.dryRun ? function() {
          var OO;
          const DO = null !== (OO = (0, mO.e)() ? JO.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== OO ? OO : BO.g.getItem("replayPostHogHost");
          return "string" === typeof DO && DO.length > 0 ? {
            apiHost: DO,
            projectApiKey: "dry-run"
          } : null
        }() : OO.posthog;
        if (this.ownFpsMonitor = null === gO ? new kM.c({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, kO.k.subscribe("sessionReplayLowFps", (OO => {
            let {
              low: DO
            } = OO;
            this.isStopped || this.onLowFps(DO)
          })), kO.k.subscribe("sessionReplayStayProgress", (OO => {
            !this.isStopped && this.manifest.updateCurrentStay(OO) && this.manifest.sendSoon()
          })), kO.k.subscribe("sessionReplayGameQuit", (OO => {
            let {
              reasons: DO,
              gameName: MO
            } = OO;
            DO.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(MO) && this.pageExit.sendManifest()
          })), null !== DO.currentGame && (this.listStay(DO.currentGame), kO.k.kL("sessionReplayStayOpened", DO.currentGame.gameNameWithVariation)), this.start(OO.expiresAtMs), this.dom = null, null !== gO) {
          const MO = new sO(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: OO => this.isStopped || this.pageExit.isHiding || document.hidden && !OO
          }, this.journal, new AO.c, DO.dryRun ? null : new hO(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = MO, (0, rD.c)({
            recording: OO,
            posthog: gO,
            videoStatus: this.video.videoStatus,
            dryRun: DO.dryRun,
            timelineJournal: this.journal,
            onDomBatch: OO => {
              MO.add(OO)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var OO, DO;
        return null !== (OO = null === (DO = this.videoConfig) || void 0 === DO ? void 0 : DO.manifestIntervalMs) && void 0 !== OO ? OO : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(OO) {
        const {
          lobbyName: DO,
          ...MO
        } = OO;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === DO ? MO : {
          ...MO,
          lobbyName: DO
        })
      }
      gameJoined(OO) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(OO), kO.k.kL("sessionReplayStayOpened", OO.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(OO, DO) {
        this.isStopped || (this.manifest.addCreatorGrant(OO, DO), this.manifest.send())
      }
      onLowFps(OO) {
        this.lowFpsOpen = OO, OO && this.manifest.flagCurrentGame("lowFps")
      }
      start(OO) {
        const DO = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var OO;
          this.flushTelemetry(), null === (OO = this.dom) || void 0 === OO || OO.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, OO - Date.now() - 6e4))), this.pageExit.listen(DO), this.telemetry.attach((0, MM.c)(), (() => {
          var OO;
          null === (OO = this.video.capture) || void 0 === OO || OO.onAfterRender()
        }), (0, IO.x)(this.recording));
        for (const MO of ["error", "unhandledrejection"]) window.addEventListener(MO, (OO => {
          (0, DM.c)(OO) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: DO
        });
        (0, hD.e)((() => {
          this.video.onCellular()
        }), DO), null !== this.journal && (0, OM.b)(DO)
      }
      stop(OO) {
        var DO, MO;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${OO}`), this.debug.stoppedReason = OO, this.lifetime.abort();
          for (const OO of this.timers) clearTimeout(OO);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, rD.l)(), this.telemetry.stop(), this.flushTelemetry(), null === (DO = this.dom) || void 0 === DO || DO.cut(), null === (MO = this.dom) || void 0 === MO || MO.close(), this.video.endVideo(), this.manifest.send(), (0, qD.l)("events_only", this.recording)
        }
      }
      onStateTick() {
        var OO, DO;
        const MO = this.video.canvasWatch.check();
        if (null === MO) return;
        const {
          cssSize: TO
        } = this.video.canvasWatch, SO = (0, uO.g)();
        this.telemetry.writeState({
          canvas: null !== (OO = MO.backing) && void 0 !== OO ? OO : MO.canvas,
          cssWidth: TO.width,
          cssHeight: TO.height,
          renderer: MO.renderer,
          pingMs: SO,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= oD && this.flushTelemetry();
        const HO = this.telemetry.sampleFps(),
          IO = document.hidden ? null : HO;
        if (null === (DO = this.ownFpsMonitor) || void 0 === DO || DO.addSample(IO, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: IO,
            pingMs: SO
          }), null !== this.video.capture) {
          const {
            averageMs: OO,
            fps: DO,
            grabPath: MO
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: OO,
            budgetFps: DO,
            grabPath: MO
          }
        }
      }
      onSegmentUploaded(OO, DO, MO) {
        var TO;
        if ("video" === OO.type) null === (TO = this.video.uploads) || void 0 === TO || TO.landed(OO, DO);
        else if ("still" === OO.type) this.stills.landed(OO);
        else if ("dom" === OO.type) {
          var SO;
          null === (SO = this.journal) || void 0 === SO || SO.domLanded(DO, OO.chunk), this.manifest.addDomSegment({
            sequence: DO,
            ...OO.chunk
          })
        } else {
          var HO;
          null === (HO = this.journal) || void 0 === HO || HO.telemetryLanded(DO, MO, OO.startMs, OO.endMs), this.manifest.addTelemetrySegment(DO, OO.startMs, OO.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: OO,
          startMs: DO,
          endMs: MO
        } = this.telemetry.takeChunk(), TO = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: OO,
          meta: {
            type: "telemetry",
            startMs: DO,
            endMs: MO
          }
        });
        var SO;
        null !== TO && (null === (SO = this.journal) || void 0 === SO || SO.telemetryQueued(TO, OO, DO, MO));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  38715: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => TO,
      f: () => SO,
      i: () => uO,
      j: () => HO,
      l: () => IO
    });
    const TO = 4194304,
      SO = 16777216,
      HO = 25,
      IO = 4096,
      uO = 8192
  },
  38713: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO,
      g: () => kO,
      h: () => SO,
      l: () => uO,
      p: () => IO,
      q: () => QO,
      r: () => aO,
      v: () => LO
    });
    var TO = MO(38715);
    const SO = "/v1/part",
      HO = "/v1/finish",
      IO = "/v1/release",
      uO = "/v1/relay",
      kO = TO.b,
      aO = 6e4,
      QO = 15e3;

    function LO(OO) {
      return Math.ceil(OO / 16384 * 1e3)
    }
  },
  9502: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => RO,
      g: () => jO
    });
    var TO = MO(9505);
    const SO = 827609666,
      HO = 2,
      IO = 1,
      uO = 13,
      kO = 1,
      aO = 2,
      QO = 3,
      LO = 4,
      gO = 5,
      zO = 7,
      EO = 19,
      PO = 6,
      xO = 7,
      XO = 7,
      pO = 1,
      wO = 2,
      CO = 4,
      ZO = 65535,
      KO = 10,
      UO = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      sO = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function AO(OO) {
      return Math.max(0, Math.min(ZO, Math.round(OO)))
    }
    class RO {
      constructor(OO) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(OO)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - uO
      }
      writeFrame(OO, DO) {
        this.reserve(zO);
        const MO = this.view,
          TO = this.length;
        MO.setUint8(TO, kO), MO.setUint32(TO + 1, this.timeUnits(OO), !0), MO.setUint16(TO + 5, AO(100 * DO), !0), this.length += zO
      }
      writeState(OO, DO) {
        this.reserve(EO);
        const MO = this.view,
          TO = this.length;
        MO.setUint8(TO, aO), MO.setUint32(TO + 1, this.timeUnits(OO), !0), MO.setUint16(TO + 5, AO(DO.backingWidth), !0), MO.setUint16(TO + 7, AO(DO.backingHeight), !0), MO.setUint16(TO + 9, AO(DO.cssWidth), !0), MO.setUint16(TO + 11, AO(DO.cssHeight), !0), MO.setUint16(TO + 13, AO(100 * DO.devicePixelRatio), !0), MO.setUint8(TO + 15, UO.indexOf(DO.renderer)), MO.setUint16(TO + 16, null === DO.pingMs ? ZO : AO(Math.min(DO.pingMs, ZO - 1)), !0), MO.setUint8(TO + 18, (DO.hidden ? 1 : 0) | (7 & DO.qualityLevel) << 1), this.length += EO
      }
      writeEvent(OO, DO) {
        this.reserve(PO);
        const MO = this.length;
        this.view.setUint8(MO, QO), this.view.setUint32(MO + 1, this.timeUnits(OO), !0), this.view.setUint8(MO + 5, sO.indexOf(DO)), this.length += PO
      }
      writeActions(OO, DO) {
        this.reserve(xO);
        const MO = this.length;
        this.view.setUint8(MO, LO), this.view.setUint32(MO + 1, this.timeUnits(OO), !0), this.view.setUint16(MO + 5, DO, !0), this.length += xO
      }
      writeKey(OO, DO, MO, TO, SO) {
        this.reserve(XO);
        const HO = this.length;
        this.view.setUint8(HO, gO), this.view.setUint32(HO + 1, this.timeUnits(OO), !0), this.view.setUint8(HO + 5, DO), this.view.setUint8(HO + 6, (MO ? pO : 0) | (TO ? wO : 0) | (SO ? CO : 0)), this.length += XO
      }
      takeChunk(OO) {
        const DO = this.buffer.slice(0, this.length);
        return this.startChunk(OO), DO
      }
      startChunk(OO) {
        this.baseEpochMs = OO, this.view.setUint32(0, SO, !0), this.view.setUint8(4, HO), this.view.setFloat64(5, OO, !0), this.length = uO
      }
      timeUnits(OO) {
        return Math.max(0, Math.round((OO - this.baseEpochMs) * KO))
      }
      reserve(OO) {
        if (this.length + OO <= this.buffer.byteLength) return;
        const DO = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(DO).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = DO, this.view = new DataView(DO)
      }
    }

    function jO(OO) {
      const DO = new DataView(OO),
        MO = OO.byteLength < uO ? 0 : DO.getUint8(4);
      if (MO < IO || MO > HO || DO.getUint32(0, !0) !== SO) throw new Error(`Not a version ${IO}-${HO} replay telemetry chunk`);
      const AO = DO.getFloat64(5, !0),
        RO = {
          baseEpochMs: AO,
          inputRecorded: MO >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        jO = OO => AO + DO.getUint32(OO, !0) / KO;
      let eO = uO;
      for (; eO < OO.byteLength;) {
        const OO = DO.getUint8(eO);
        if (OO === kO) RO.frames.push({
          atMs: jO(eO + 1),
          cpuFrameMs: DO.getUint16(eO + 5, !0) / 100
        }), eO += zO;
        else if (OO === aO) {
          var yO;
          const OO = DO.getUint16(eO + 16, !0),
            MO = DO.getUint8(eO + 18);
          RO.states.push({
            atMs: jO(eO + 1),
            backingWidth: DO.getUint16(eO + 5, !0),
            backingHeight: DO.getUint16(eO + 7, !0),
            cssWidth: DO.getUint16(eO + 9, !0),
            cssHeight: DO.getUint16(eO + 11, !0),
            devicePixelRatio: DO.getUint16(eO + 13, !0) / 100,
            renderer: null !== (yO = UO[DO.getUint8(eO + 15)]) && void 0 !== yO ? yO : "unknown",
            pingMs: OO === ZO ? null : OO,
            hidden: 1 === (1 & MO),
            qualityLevel: MO >> 1 & 7
          }), eO += EO
        } else if (OO === QO) {
          var iO;
          RO.events.push({
            atMs: jO(eO + 1),
            event: null !== (iO = sO[DO.getUint8(eO + 5)]) && void 0 !== iO ? iO : "none"
          }), eO += PO
        } else if (OO === LO && RO.inputRecorded) RO.actions.push({
          atMs: jO(eO + 1),
          bits: DO.getUint16(eO + 5, !0)
        }), eO += xO;
        else {
          if (OO !== gO || !RO.inputRecorded) throw new Error(`Unknown replay telemetry record type ${OO} at byte ${eO}`);
          {
            var YO;
            const OO = DO.getUint8(eO + 6);
            RO.keys.push({
              atMs: jO(eO + 1),
              code: null !== (YO = TO.b[DO.getUint8(eO + 5)]) && void 0 !== YO ? YO : TO.b[0],
              down: 0 !== (OO & pO),
              bound: 0 !== (OO & wO),
              inPlay: 0 !== (OO & CO)
            }), eO += XO
          }
        }
      }
      return RO
    }
  },
  41154: OO => {
    OO.exports = function(OO, DO, MO, TO) {
      var SO = self || window;
      try {
        try {
          var HO;
          try {
            HO = new SO.Blob([OO])
          } catch (aO) {
            (HO = new(SO.BlobBuilder || SO.WebKitBlobBuilder || SO.MozBlobBuilder || SO.MSBlobBuilder)).append(OO), HO = HO.getBlob()
          }
          var IO = SO.URL || SO.webkitURL,
            uO = IO.createObjectURL(HO),
            kO = new SO[DO](uO, MO);
          return IO.revokeObjectURL(uO), kO
        } catch (aO) {
          return new SO[DO]("data:application/javascript,".concat(encodeURIComponent(OO)), MO)
        }
      } catch (aO) {
        if (!TO) throw Error("Inline worker is not supported");
        return new SO[DO](TO, MO)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);