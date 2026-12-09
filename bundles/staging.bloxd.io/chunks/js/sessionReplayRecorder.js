export const id = 70;
export const ids = [70];
export const modules = {
  43877: (ee, Qe, je) => {
    function le() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Me(ee) {
      return ee instanceof Uint8Array && (!le() || !Buffer.isBuffer(ee))
    }

    function ae(ee) {
      return ee instanceof ArrayBuffer
    }

    function Re(ee) {
      return !!le() && Buffer.isBuffer(ee)
    }
    var ne = je(43879).d,
      Ye = je(43885).c,
      re = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Qe.c = function(ee) {
      if (!Me(ee) && !ae(ee) && !Re(ee)) throw new TypeError(re);
      var Qe = !1,
        je = !1;
      Me(ee) ? Qe = !0 : ae(ee) && (je = !0, ee = new Uint8Array(ee));
      var le, ne, oe, Ke = new Ye(ee),
        ie = Ke.maxCompressedLength();
      if (Qe ? (le = new Uint8Array(ie), oe = Ke.compressToBuffer(le)) : je ? (le = new ArrayBuffer(ie), ne = new Uint8Array(le), oe = Ke.compressToBuffer(ne)) : (le = Buffer.alloc(ie), oe = Ke.compressToBuffer(le)), !le.slice) {
        var Ae = new Uint8Array(Array.prototype.slice.call(le, 0, oe));
        if (Qe) return Ae;
        if (je) return Ae.buffer;
        throw new Error("Not implemented")
      }
      return le.slice(0, oe)
    }
  },
  43885: (ee, Qe) => {
    var je = new Array(15);

    function le(ee, Qe) {
      return 506832829 * ee >>> Qe
    }

    function Me(ee, Qe) {
      return ee[Qe] + (ee[Qe + 1] << 8) + (ee[Qe + 2] << 16) + (ee[Qe + 3] << 24)
    }

    function ae(ee, Qe, je) {
      return ee[Qe] === ee[je] && ee[Qe + 1] === ee[je + 1] && ee[Qe + 2] === ee[je + 2] && ee[Qe + 3] === ee[je + 3]
    }

    function Re(ee, Qe, je, le, Me) {
      return je <= 60 ? (le[Me] = je - 1 << 2, Me += 1) : je < 256 ? (le[Me] = 240, le[Me + 1] = je - 1, Me += 2) : (le[Me] = 244, le[Me + 1] = je - 1 & 255, le[Me + 2] = je - 1 >>> 8, Me += 3),
        function(ee, Qe, je, le, Me) {
          var ae;
          for (ae = 0; ae < Me; ae++) je[le + ae] = ee[Qe + ae]
        }(ee, Qe, le, Me, je), Me + je
    }

    function ne(ee, Qe, je, le) {
      return le < 12 && je < 2048 ? (ee[Qe] = 1 + (le - 4 << 2) + (je >>> 8 << 5), ee[Qe + 1] = 255 & je, Qe + 2) : (ee[Qe] = 2 + (le - 1 << 2), ee[Qe + 1] = 255 & je, ee[Qe + 2] = je >>> 8, Qe + 3)
    }

    function Ye(ee, Qe, je, le) {
      for (; le >= 68;) Qe = ne(ee, Qe, je, 64), le -= 64;
      return le > 64 && (Qe = ne(ee, Qe, je, 60), le -= 60), ne(ee, Qe, je, le)
    }

    function re(ee, Qe, ne, re, oe) {
      for (var Ke = 1; 1 << Ke <= ne && Ke <= 14;) Ke += 1;
      var ie = 32 - (Ke -= 1);
      "undefined" === typeof je[Ke] && (je[Ke] = new Uint16Array(1 << Ke));
      var Ae, we = je[Ke];
      for (Ae = 0; Ae < we.length; Ae++) we[Ae] = 0;
      var fe, Ne, Pe, me, pe, ce, ve, Se, he, Ge, Fe = Qe + ne,
        ge = Qe,
        te = Qe,
        Be = !0;
      if (ne >= 15)
        for (fe = Fe - 15, Pe = le(Me(ee, Qe += 1), ie); Be;) {
          ce = 32, me = Qe;
          do {
            if (Ne = Pe, ve = ce >>> 5, ce += 1, me = (Qe = me) + ve, Qe > fe) {
              Be = !1;
              break
            }
            Pe = le(Me(ee, me), ie), pe = ge + we[Ne], we[Ne] = Qe - ge
          } while (!ae(ee, Qe, pe));
          if (!Be) break;
          oe = Re(ee, te, Qe - te, re, oe);
          do {
            for (Se = Qe, he = 4; Qe + he < Fe && ee[Qe + he] === ee[pe + he];) he += 1;
            if (Qe += he, oe = Ye(re, oe, Se - pe, he), te = Qe, Qe >= fe) {
              Be = !1;
              break
            }
            we[le(Me(ee, Qe - 1), ie)] = Qe - 1 - ge, pe = ge + we[Ge = le(Me(ee, Qe), ie)], we[Ge] = Qe - ge
          } while (ae(ee, Qe, pe));
          if (!Be) break;
          Pe = le(Me(ee, Qe += 1), ie)
        }
      return te < Fe && (oe = Re(ee, te, Fe - te, re, oe)), oe
    }

    function oe(ee) {
      this.array = ee
    }
    oe.prototype.maxCompressedLength = function() {
      var ee = this.array.length;
      return 32 + ee + Math.floor(ee / 6)
    }, oe.prototype.compressToBuffer = function(ee) {
      var Qe, je = this.array,
        le = je.length,
        Me = 0,
        ae = 0;
      for (ae = function(ee, Qe, je) {
          do {
            Qe[je] = 127 & ee, (ee >>>= 7) > 0 && (Qe[je] += 128), je += 1
          } while (ee > 0);
          return je
        }(le, ee, ae); Me < le;) ae = re(je, Me, Qe = Math.min(le - Me, 65536), ee, ae), Me += Qe;
      return ae
    }, Qe.c = oe
  },
  43879: (ee, Qe) => {
    var je = [0, 255, 65535, 16777215, 4294967295];

    function le(ee, Qe, je, le, Me) {
      var ae;
      for (ae = 0; ae < Me; ae++) je[le + ae] = ee[Qe + ae]
    }

    function Me(ee, Qe, je, le) {
      var Me;
      for (Me = 0; Me < le; Me++) ee[Qe + Me] = ee[Qe - je + Me]
    }

    function ae(ee) {
      this.array = ee, this.pos = 0
    }
    ae.prototype.readUncompressedLength = function() {
      for (var ee, Qe, je = 0, le = 0; le < 32 && this.pos < this.array.length;) {
        if (ee = this.array[this.pos], this.pos += 1, (Qe = 127 & ee) << le >>> le !== Qe) return -1;
        if (je |= Qe << le, ee < 128) return je;
        le += 7
      }
      return -1
    }, ae.prototype.uncompressToBuffer = function(ee) {
      for (var Qe, ae, Re, ne, Ye = this.array, re = Ye.length, oe = this.pos, Ke = 0; oe < Ye.length;)
        if (Qe = Ye[oe], oe += 1, 0 === (3 & Qe)) {
          if ((ae = 1 + (Qe >>> 2)) > 60) {
            if (oe + 3 >= re) return !1;
            Re = ae - 60, ae = 1 + ((ae = Ye[oe] + (Ye[oe + 1] << 8) + (Ye[oe + 2] << 16) + (Ye[oe + 3] << 24)) & je[Re]), oe += Re
          }
          if (oe + ae > re) return !1;
          le(Ye, oe, ee, Ke, ae), oe += ae, Ke += ae
        } else {
          switch (3 & Qe) {
            case 1:
              ae = 4 + (Qe >>> 2 & 7), ne = Ye[oe] + (Qe >>> 5 << 8), oe += 1;
              break;
            case 2:
              if (oe + 1 >= re) return !1;
              ae = 1 + (Qe >>> 2), ne = Ye[oe] + (Ye[oe + 1] << 8), oe += 2;
              break;
            case 3:
              if (oe + 3 >= re) return !1;
              ae = 1 + (Qe >>> 2), ne = Ye[oe] + (Ye[oe + 1] << 8) + (Ye[oe + 2] << 16) + (Ye[oe + 3] << 24), oe += 4
          }
          if (0 === ne || ne > Ke) return !1;
          Me(ee, Ke, ne, ae), Ke += ae
        } return !0
    }, Qe.d = ae
  },
  43869: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      SessionReplayRecorder: () => lj
    });
    const le = {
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
      Me = {
        ...le,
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
      ae = {
        desktop: le,
        mobile: Me,
        tablet: Me
      };
    var Re = je(4930),
      ne = je(4950),
      Ye = je(28),
      re = je(37087);
    const oe = [2, 4, 9, 3],
      Ke = Re.d,
      ie = [Ke.MouseInteraction, Ke.MouseMove, Ke.TouchMove],
      Ae = [Ke.MouseMove, Ke.MouseInteraction, Ke.Scroll, Ke.ViewportResize, Ke.Input, Ke.TouchMove, Ke.MediaInteraction, Ke.Drag],
      we = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function fe(ee) {
      if ("object" !== typeof ee || null === ee || Array.isArray(ee)) return !1;
      const Qe = ee.timestamp;
      return "number" === typeof Qe && Qe > 0 && Qe <= 864e13
    }

    function Ne(ee) {
      var Qe;
      return ee.type === Re.c.IncrementalSnapshot ? null === (Qe = ee.data) || void 0 === Qe ? void 0 : Qe.source : void 0
    }
    class Pe {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(ee) {
        this.eventCount++;
        const Qe = Ne(ee);
        this.timestamps.push(ee.timestamp), this.active.push(function(ee) {
          var Qe;
          return Ae.includes(Ne(ee)) || ee.type === Re.c.Custom && (null === (Qe = ee.data) || void 0 === Qe ? void 0 : Qe.tag) === Re.l.active
        }(ee));
        const je = function(ee) {
          var Qe;
          const je = ee.data;
          if (ee.type === Re.c.Custom && "$json_ld" === (null === je || void 0 === je ? void 0 : je.tag)) return;
          const le = "string" === typeof(null === je || void 0 === je ? void 0 : je.href) ? je.href.trim() : void 0,
            Me = "string" === typeof(null === je || void 0 === je || null === (Qe = je.payload) || void 0 === Qe ? void 0 : Qe.href) ? je.payload.href.trim() : void 0;
          return le || Me || void 0
        }(ee);
        je && this.addUrl(je), Qe === Ke.MouseInteraction && oe.includes(ee.data.type) && this.clickCount++, Qe === Ke.Input && this.keypressCount++, ie.includes(Qe) && this.mouseActivityCount++;
        const le = ee.data;
        if (ee.type === Re.c.Plugin && "rrweb/console@1" === (null === le || void 0 === le ? void 0 : le.plugin)) {
          var Me;
          const ee = we.get(null === (Me = le.payload) || void 0 === Me ? void 0 : Me.level);
          "warn" === ee ? this.consoleWarnCount++ : "error" === ee ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(ee) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: ee,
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
      addUrl(ee) {
        const Qe = ee.slice(0, re.o);
        this.firstUrl ??= Qe, this.urls.size < re.k && !this.urls.has(Qe) && this.urlsLength + Qe.length <= re.g && (this.urls.add(Qe), this.urlsLength += Qe.length)
      }
      activeMs() {
        var ee;
        const Qe = this.timestamps.map(((ee, Qe) => Qe)).sort(((ee, Qe) => this.timestamps[ee] - this.timestamps[Qe]));
        let je = 0,
          le = null,
          Me = 0;
        for (const Re of Qe) {
          const ee = this.timestamps[Re],
            Qe = this.active[Re],
            ne = !le || Qe && !le.isActive || le.isActive && Me + 5e3 < ee;
          var ae;
          if (Me = Qe ? ee : Me, ne) null !== (ae = le) && void 0 !== ae && ae.isActive && (je += Math.max(1, le.end - le.start)), le = {
            start: ee,
            end: ee,
            isActive: Qe
          };
          else le.end = ee
        }
        return null !== (ee = le) && void 0 !== ee && ee.isActive && (je += Math.max(1, le.end - le.start)), Math.floor(je)
      }
    }
    const me = re.c / 3;
    class pe {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = ee, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Pe, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get LK() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(ee) {
        const Qe = ee.events.filter(fe),
          je = Qe.map((Qe => JSON.stringify([ee.windowId, Qe]) + "\n"));
        if (0 === je.length) return [];
        const le = [],
          Me = je.reduce(((ee, Qe) => ee + Qe.length), 0);
        !this.LK && this.chars + Me > this.chunkChars && le.push(this.finish());
        let ae = !1;
        return Qe.forEach(((ee, Qe) => {
          const Me = je[Qe];
          !this.LK && this.chars + Me.length > this.chunkChars && (le.push(this.finish()), ae = !1), ae || (this.counter.addMessage(), ae = !0), this.counter.addEvent(ee), this.lines.push(Me), this.chars += Me.length, this.startMs = Math.min(this.startMs, ee.timestamp), this.endMs = Math.max(this.endMs, ee.timestamp), this.holdsSnapshot ||= ee.type === Re.c.FullSnapshot || ee.type === Re.c.Meta
        })), le.filter((ee => null !== ee))
      }
      finish() {
        if (this.LK) return null;
        const {
          startMs: ee,
          endMs: Qe,
          counter: je,
          holdsSnapshot: le,
          chunkIndex: Me,
          tailedChars: ae
        } = this, Re = {
          text: this.lines.join(""),
          startMs: ee,
          endMs: Qe,
          counter: je,
          holdsSnapshot: le,
          chunkIndex: Me,
          tailedChars: ae
        };
        return this.reset(), Re
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > me) return null;
        const ee = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, ee
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Pe, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function ce(ee) {
      let {
        text: Qe
      } = ee;
      return Qe.length <= me
    }

    function ve(ee) {
      const {
        text: Qe,
        startMs: je,
        endMs: le,
        counter: Me,
        chunkIndex: ae,
        tailedChars: Re
      } = ee;
      return Re !== Qe.length && ce(ee) ? {
        chunkIndex: ae,
        fromChar: Re,
        text: Qe.slice(Re),
        startMs: je,
        endMs: le,
        summary: Me.finish(0)
      } : null
    }

    function Se(ee, Qe) {
      let {
        startMs: je,
        endMs: le,
        counter: Me,
        holdsSnapshot: ae
      } = ee, {
        bytes: Re,
        inflatedBytes: ne
      } = Qe;
      return Re.byteLength > re.b || ne > re.c ? (console.warn(`Session replay: dropped a ${ne}-byte page recording chunk, over the size limits`), null) : {
        bytes: Re,
        startMs: je,
        endMs: le,
        summary: Me.finish(ne),
        holdsSnapshot: ae
      }
    }
    var he = je(43873);
    class Ge {
      constructor(ee, Qe, je, le, Me) {
        this.uploader = ee, this.timing = Qe, this.journal = je, this.packer = le, this.exit = Me, this.writer = new pe, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(ee) {
        this.pack(this.writer.add(ee)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const Qe = this.journal;
        null === Qe || null !== this.tailTimer || this.writer.LK || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const ee = this.writer.takeTail();
          null !== ee && Qe.domTail(ee)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const ee = this.writer.finish();
        this.pack(null === ee ? [] : [ee])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.LK) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const ee = this.packing[this.packing.length - 1];
        return void 0 !== ee ? new Promise((Qe => {
          const je = ee.onQueued;
          ee.onQueued = () => {
            null === je || void 0 === je || je(), Qe()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(ee) {
        const Qe = ee.filter((ee => {
            const Qe = function(ee) {
              let {
                text: Qe
              } = ee;
              return Qe.length <= re.c || (console.warn(`Session replay: dropped a page recording chunk of ${Qe.length} characters, over the size limits`), !1)
            }(ee);
            var je;
            Qe || (null === (je = this.journal) || void 0 === je || je.domTailDropped(ee.chunkIndex));
            return Qe
          })),
          je = this.journalWorks() && Qe.every((ee => ce(ee))) && this.packing.every((ee => ee.journalled));
        if (this.timing.packsNow(je)) {
          for (const ee of Qe) this.packing.push({
            text: ee,
            packed: null,
            journalled: this.tailHolds(ee)
          });
          for (const ee of [...this.packing]) this.packHere(ee);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const le of Qe) {
          const ee = null === this.journal ? null : ve(le);
          null !== ee && this.journal.domTail(ee);
          const Qe = {
            text: le,
            packed: null,
            journalled: this.tailHolds(le)
          };
          this.packing.push(Qe), this.packer.pack(le.text).then((ee => {
            Qe.packed = ee, this.queuePacked()
          }), (() => {
            this.packHere(Qe), this.queuePacked()
          }))
        }
      }
      packHere(ee) {
        const Qe = this.packing.indexOf(ee);
        if (!(Qe < 0)) try {
          ee.packed ??= (0, he.d)(ee.text.text)
        } catch (Me) {
          var je, le;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", Me), this.packing.splice(Qe, 1), null === (je = this.journal) || void 0 === je || je.domTailDropped(ee.text.chunkIndex), null === (le = ee.onQueued) || void 0 === le || le.call(ee)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(ee) {
        return this.journalWorks() && ce(ee)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: ee,
            packed: Qe,
            onQueued: je
          } = this.packing.shift();
          this.enqueue(ee.chunkIndex, Se(ee, Qe)), null === je || void 0 === je || je()
        }
      }
      enqueue(ee, Qe) {
        var je, le;
        if (null === Qe) return void(null === (le = this.journal) || void 0 === le || le.domTailDropped(ee));
        const {
          startMs: Me,
          endMs: ae,
          summary: Re,
          holdsSnapshot: ne
        } = Qe, Ye = Qe.bytes.buffer, re = {
          startMs: Me,
          endMs: ae,
          byteLength: Ye.byteLength,
          summary: Re
        }, oe = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: Ye,
          meta: {
            type: "dom",
            chunk: re
          },
          dropLast: ne
        };
        if (null !== (je = this.exit) && void 0 !== je && je.takes(Ye.byteLength)) return void this.exit.send(oe, ee);
        const Ke = this.uploader.enqueue(oe);
        var ie, Ae;
        null === Ke ? null === (ie = this.journal) || void 0 === ie || ie.domTailDropped(ee) : null === (Ae = this.journal) || void 0 === Ae || Ae.domQueued(Ke, Ye, re, ee)
      }
    }
    var Fe = je(43892),
      ge = je(43911),
      te = je(5354),
      Be = je(43900),
      ze = je(8538),
      Le = je(43907),
      Te = je(43917),
      Ue = je(43923),
      qe = je(43927);

    function Je() {
      return (0, Le.b)().manifestUrl
    }
    const We = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class Ce {
      constructor(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = Qe, this.sendEnabled = je, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...We,
          ...le
        };
        const Me = Math.round((0, Be.c)());
        this.manifest = {
          recordingId: ee,
          startedAtMs: Me,
          endedAtMs: Me,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(ee, Qe, je) {
        const le = {
            sequence: ee,
            ...Qe,
            startMs: Math.round(Qe.startMs),
            endMs: Math.round(Qe.endMs),
            ...null === je ? {} : {
              parts: je
            }
          },
          Me = this.manifest.videoSegments.findIndex((Qe => Qe.sequence === ee)); - 1 === Me ? this.manifest.videoSegments.push(le) : this.manifest.videoSegments[Me] = le, this.sendSoon()
      }
      setStill(ee, Qe) {
        var je, le;
        ee > (null !== (je = null === (le = this.manifest.still) || void 0 === le ? void 0 : le.atMs) && void 0 !== je ? je : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(ee),
          sequence: Qe
        }, this.sendSoon())
      }
      addTelemetrySegment(ee, Qe, je) {
        this.manifest.telemetrySegments.push({
          sequence: ee,
          startMs: Math.round(Qe),
          endMs: Math.round(je)
        }), this.sendSoon()
      }
      addDomSegment(ee) {
        this.pendingDom.add(ee), this.sendSoon(2e3)
      }
      addCreatorGrant(ee, Qe) {
        this.creatorGrants.set(ee, Qe)
      }
      gameJoined(ee) {
        this.gameLeft(), this.manifest.games.push({
          ...ee,
          joinedAtMs: Math.round((0, Be.c)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(ee) {
        const Qe = this.manifest.games.at(-1);
        return !(!Qe || (null === ee ? null !== Qe.leftAtMs : Qe.gameNameWithVariation !== ee)) && (Qe.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(ee) {
        const Qe = this.manifest.games.at(-1);
        Qe && null === Qe.leftAtMs && (Qe[ee] = !0)
      }
      updateCurrentStay(ee) {
        var Qe, je, le;
        const Me = this.manifest.games.at(-1);
        if (!Me || null !== Me.leftAtMs) return !1;
        const ae = (0, ze.m)(Me.furthestStep, ee.furthestStep),
          Re = Math.max(null !== (Qe = Me.unboundKeyPresses) && void 0 !== Qe ? Qe : 0, null !== (je = ee.unboundKeyPresses) && void 0 !== je ? je : 0);
        return (ae !== Me.furthestStep || Re !== (null !== (le = Me.unboundKeyPresses) && void 0 !== le ? le : 0)) && (void 0 !== ae && (Me.furthestStep = ae), Re > 0 && (Me.unboundKeyPresses = Re), !0)
      }
      gameLeft() {
        const ee = this.manifest.games.at(-1);
        ee && null === ee.leftAtMs && (ee.leftAtMs = Math.round((0, Be.c)()))
      }
      sendSoon() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(ee, (() => []))
      }
      sendShortly(ee) {
        this.schedule(1e3, ee)
      }
      send() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var Qe;
        if (this.sending) return void(this.queuedSend = ye(null !== (Qe = this.queuedSend) && void 0 !== Qe ? Qe : [], ee));
        const je = this.prepareSend(ee);
        null !== je && (this.sending = !0, this.postInTurn(je).then((ee => {
          this.sending = !1, this.retries = "retryLater" === ee ? this.retries + 1 : 0;
          const Qe = this.queuedSend;
          null !== Qe ? (this.queuedSend = null, this.send(Qe)) : "retryLater" === ee && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: je
          }
          of null !== (Qe = this.prepareSend(ee)) && void 0 !== Qe ? Qe : []) {
          var Qe;
          Te.i.sendBeacon(Je(), JSON.stringify(je)) || (0, Ue.e)(Je(), je)
        }
      }
      async postInTurn(ee) {
        for (const {
            request: Qe,
            items: je
          }
          of ee) {
          const ee = await (0, Ue.e)(Je(), Qe);
          if ("retryLater" === ee) return ee;
          for (const Qe of je) Qe.ack("uploaded" === ee);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(ee, Qe) {
        const je = Date.now() + ee;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= je) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const le = setTimeout((() => {
          this.send(Qe())
        }), ee);
        this.sendTimer = {
          timer: le,
          dueMs: je
        }
      }
      prepareSend(ee) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, Be.c)());
        const Qe = this.pendingItems(ee);
        return this.options.onSend({
          ...this.manifest,
          games: Qe.flatMap((ee => "games" === ee.list ? [ee.value] : []))
        }), (0, qe.d)(this.requestBase(this.manifest.endedAtMs), Qe)
      }
      requestBase(ee) {
        const {
          recordingId: Qe,
          startedAtMs: je,
          still: le
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: Qe,
            startedAtMs: je,
            endedAtMs: ee,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === le ? {} : {
              still: le
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(ee) {
        const Qe = [];
        for (const le of this.creatorGrants.values()) this.ackedGrants.has(le) || Qe.push({
          list: "creatorGrants",
          value: le,
          ack: () => {
            this.ackedGrants.add(le)
          }
        });
        for (const le of this.manifest.games) {
          const ee = JSON.stringify(le);
          this.ackedGames.get(le) !== ee && Qe.push({
            list: "games",
            value: {
              ...le
            },
            ack: () => {
              this.ackedGames.set(le, ee)
            }
          })
        }
        for (const le of this.manifest.videoSegments) this.ackedVideo.get(le.sequence) !== le && Qe.push({
          list: "videoSegments",
          value: le,
          ack: ee => {
            this.ackedVideo.set(le.sequence, le), ee && this.options.onListed({
              list: "videoSegments",
              value: le
            })
          }
        });
        const je = new Set;
        for (const le of this.manifest.telemetrySegments) je.add(le.sequence), this.ackedTelemetry.has(le) || Qe.push({
          list: "telemetrySegments",
          value: le,
          ack: ee => {
            this.ackedTelemetry.add(le), ee && this.options.onListed({
              list: "telemetrySegments",
              value: le
            })
          }
        });
        for (const le of this.pendingDom) Qe.push({
          list: "domSegments",
          value: le,
          ack: ee => {
            this.pendingDom.delete(le), ee && this.options.onListed({
              list: "domSegments",
              value: le
            })
          }
        });
        for (const le of ye([], ee)) je.has(le.sequence) || Qe.push({
          list: "telemetrySegments",
          value: le,
          ack: () => {}
        });
        return Qe
      }
    }

    function ye(ee, Qe) {
      const je = [...ee];
      for (const le of Qe) je.some((ee => ee.sequence === le.sequence)) || je.push({
        sequence: le.sequence,
        startMs: Math.round(le.startMs),
        endMs: Math.round(le.endMs)
      });
      return je
    }
    class Ie {
      constructor(ee, Qe, je, le) {
        this.manifest = ee, this.uploader = Qe, this.journal = je, this.leaving = le
      }
      takes(ee) {
        return this.leaving() && ee <= ge.c
      }
      send(ee, Qe) {
        var je;
        const le = this.uploader.takeSequence("dom"),
          {
            chunk: Me
          } = ee.meta;
        null === (je = this.journal) || void 0 === je || je.domQueued(le, ee.bytes, Me, Qe);
        const ae = this.manifest.requestBase(Math.max(Math.round((0, Be.c)()), Me.endMs)),
          Re = {
            ...ae,
            manifest: {
              ...ae.manifest,
              domSegments: [{
                sequence: le,
                ...Me
              }]
            },
            domChunks: [(0, te.g)(new Uint8Array(ee.bytes))]
          };
        (0, Ue.e)(Je(), Re).then((Qe => {
          var je;
          "uploaded" === Qe ? null === (je = this.journal) || void 0 === je || je.domSettled(le) : this.uploader.enqueue({
            ...ee,
            sequence: le
          })
        }))
      }
    }
    var He = je(5225),
      se = je(117),
      be = je(127),
      de = je(42),
      ke = je(6369);
    const Oe = {
      logStats: !1
    };

    function Xe(ee) {
      const Qe = de.i.getItem(ee);
      return "number" === typeof Qe && Number.isFinite(Qe) ? Qe : null
    }

    function xe(ee, Qe, je, le) {
      const Me = de.i.getItem(ee);
      return Me === Qe ? [(0, se.getOperatingSystem)()] : Me === je ? [] : le
    }

    function Ee(ee) {
      const Qe = de.i.getItem("replayGrab");
      return "stream" === Qe ? [(0, He.e)()] : "videoFrame" === Qe || "bitmap" === Qe ? [] : ee
    }
    var Ve = je(37079),
      ue = je(1441),
      Ze = je(43932),
      De = je(43941);

    function eQ(ee) {
      return `replayJoiner/${ee}`
    }
    class QQ {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Te.i;
        this.baseUrl = ee, this.keepalive = Qe
      }
      postPart(ee, Qe) {
        const je = (0, Ze.e)(ee, Qe),
          le = Ve.p + (0, Ve.u)(je.size);
        return this.post(Ve.h, je, je.size, le, ee.sequence)
      }
      finish(ee) {
        const Qe = JSON.stringify(ee);
        return this.post(Ve.d, Qe, (0, Te.k)(Qe), 2 * Ve.p, ee.sequence)
      }
      release(ee) {
        return !this.keepalive.isInFlight(eQ(ee.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Ve.o}`, JSON.stringify(ee))
      }
      async post(ee, Qe, je, le, Me) {
        const ae = `${this.baseUrl}${ee}`,
          Re = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Qe,
            signal: (0, ue.A)(le)
          },
          ne = je <= Te.e ? await this.keepalive.fetch(ae, Re, je, eQ(Me)) : await fetch(ae, Re);
        if (!ne.ok) throw new De.c(`Part joiner ${ee} failed with ${ne.status}`, ne.status);
        return await ne.json()
      }
    }

    function jQ(ee) {
      return {
        releaseUrl: `${ee.url}${Ve.o}`,
        token: ee.token,
        relay: {
          url: `${ee.url}${Ve.k}`,
          maxBytes: Ve.g
        }
      }
    }
    var lQ = je(6379);

    function MQ(ee) {
      return {
        ...ee,
        videoSegments: [],
        telemetrySegments: [],
        games: ee.games.map((ee => ({
          ...ee
        })))
      }
    }
    class aQ {
      constructor(ee, Qe, je, le) {
        var Me;
        this.journal = ee, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: Qe.recordingId,
          uploadToken: Qe.uploadToken,
          expiresAtMs: Qe.expiresAtMs,
          nextVideoSequence: 0,
          manifest: MQ(je),
          endpoints: le,
          lateUploadUntilMs: Qe.expiresAtMs + ge.e,
          ...void 0 === Qe.partJoiner ? {} : {
            partJoiner: jQ(Qe.partJoiner)
          }
        }, null === (Me = navigator.locks) || void 0 === Me || Me.request((0, lQ.t)(Qe.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(ee) {
        this.record.manifest = MQ(ee), this.putRecording()
      }
      videoQueued(ee, Qe) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, Qe + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), ee, Qe)
      }
      videoPartLanded(ee, Qe, je) {
        this.landedVideo.set(ee, {
          segmentId: ee,
          ...Qe
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: ee,
          ...Qe
        }, je)
      }
      telemetryQueued(ee, Qe, je, le) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ee,
          startMs: je,
          endMs: le,
          bytes: Qe
        })
      }
      videoUploaded(ee) {
        this.journal.removeVideoChunks(this.record.recordingId, ee)
      }
      videoSettled(ee) {
        this.landedVideo.delete(ee), this.journal.removeVideo(this.record.recordingId, ee)
      }
      telemetryLanded(ee, Qe, je, le) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ee,
          startMs: je,
          endMs: le,
          bytes: Qe,
          landed: !0
        })
      }
      telemetrySettled(ee) {
        this.journal.removeTelemetry(this.record.recordingId, ee)
      }
      domQueued(ee, Qe, je, le) {
        var Me;
        this.record.nextDomSequence = Math.max(null !== (Me = this.record.nextDomSequence) && void 0 !== Me ? Me : 0, ee + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: ee,
          chunk: je,
          bytes: Qe
        }, le)
      }
      domTail(ee) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...ee
        })
      }
      domTailDropped(ee) {
        this.journal.removeDomTail(this.record.recordingId, ee)
      }
      domLanded(ee, Qe) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: ee,
          chunk: Qe,
          bytes: null
        })
      }
      domSettled(ee) {
        this.journal.removeDom(this.record.recordingId, ee)
      }
      timelineQueued(ee) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: ee.uuid,
          event: ee
        })
      }
      timelineSettled(ee) {
        this.journal.removeTimeline(this.record.recordingId, ee)
      }
      setMarker() {
        de.i.setItem(lQ.n, !0)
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
    class RQ {
      constructor(ee) {
        this.deps = ee, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(ee) {
        document.addEventListener("visibilitychange", (() => {
          const ee = document.hidden;
          this.deps.writeEvent(ee ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: ee
          }), ee ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: ee
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: ee
        }), window.addEventListener("pagehide", (ee => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), ee.persisted || this.deps.releaseJoined()
        }), {
          signal: ee
        })
      }
      flushTelemetryOnExit() {
        const ee = performance.now();
        ee - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = ee)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((ee => {
          let {
            sequence: Qe,
            meta: je
          } = ee;
          return "telemetry" === je.type ? [{
            sequence: Qe,
            startMs: je.startMs,
            endMs: je.endMs
          }] : []
        }))
      }
    }
    var nQ = je(39308),
      YQ = je.n(nQ);

    function rQ() {
      return YQ()('/*! For license information please see sessionReplayVideo.worker.1bc5775b.worker.js.LICENSE.txt */\n(()=>{var ee={15:()=>{}},Qe={};function je(le){var Me=Qe[le];if(void 0!==Me)return Me.exports;var ae=Qe[le]={exports:{}};return ee[le](ae,ae.exports,je),ae.exports}(()=>{var ee,Qe=Object.getPrototypeOf?ee=>Object.getPrototypeOf(ee):ee=>ee.__proto__;je.t=function(le,Me){if(1&Me&&(le=this(le)),8&Me)return le;if("object"===typeof le&&le){if(4&Me&&le.__esModule)return le;if(16&Me&&"function"===typeof le.then)return le}var ae=Object.create(null);je.r(ae);var Re={};ee=ee||[null,Qe({}),Qe([]),Qe(Qe)];for(var ne=2&Me&&le;"object"==typeof ne&&!~ee.indexOf(ne);ne=Qe(ne))Object.getOwnPropertyNames(ne).forEach((ee=>Re[ee]=()=>le[ee]));return Re.default=()=>le,je.d(ae,Re),ae}})(),je.d=(ee,Qe)=>{for(var le in Qe)je.o(Qe,le)&&!je.o(ee,le)&&Object.defineProperty(ee,le,{enumerable:!0,get:Qe[le]})},je.o=(ee,Qe)=>Object.prototype.hasOwnProperty.call(ee,Qe),je.r=ee=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ee,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ee,"__esModule",{value:!0})};const le="bloxdSessionReplayTails";const Me=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function ae(ee){return new Promise(((Qe,je)=>{ee.onsuccess=()=>{Qe(ee.result)},ee.onerror=()=>{je(ee.error)}}))}function Re(ee){return new Promise(((Qe,je)=>{ee.oncomplete=()=>{Qe()},ee.onerror=()=>{je(ee.error)},ee.onabort=()=>{var Qe;je(null!==(Qe=ee.error)&&void 0!==Qe?Qe:new Error("IndexedDB transaction aborted"))}}))}function ne(ee){return IDBKeyRange.bound([ee],[ee,[]])}function Ye(ee,Qe){return IDBKeyRange.bound([ee,Qe],[ee,Qe,[]])}class re{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(ee){this.write(["recordings"],(Qe=>{Qe.objectStore("recordings").put(ee)}))}putVideoSequence(ee,Qe,je){this.write(["recordings","videoSequences"],(le=>{le.objectStore("recordings").put(ee),le.objectStore("videoSequences").put({recordingId:ee.recordingId,segmentId:Qe,sequence:je})}))}appendVideo(ee,Qe){this.write(["videoHeaders","videoChunks"],(je=>{je.objectStore("videoHeaders").put(ee);const le=je.objectStore("videoChunks");for(const ee of Qe)le.put(ee)}))}putVideoProgress(ee,Qe){this.write(["videoProgress","videoChunks"],(je=>{if(je.objectStore("videoProgress").put(ee),Qe>0){const{recordingId:le,segmentId:Me}=ee;je.objectStore("videoChunks").delete(IDBKeyRange.bound([le,Me,0],[le,Me,Qe],!1,!0))}}))}removeVideoChunks(ee,Qe){this.write(["videoChunks"],(je=>{je.objectStore("videoChunks").delete(Ye(ee,Qe))}))}removeVideo(ee,Qe){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(je=>{je.objectStore("videoHeaders").delete([ee,Qe]),je.objectStore("videoChunks").delete(Ye(ee,Qe)),je.objectStore("videoSequences").delete([ee,Qe]),je.objectStore("videoProgress").delete([ee,Qe])}))}putTelemetry(ee){this.write(["telemetry"],(Qe=>{Qe.objectStore("telemetry").put(ee)}))}removeTelemetry(ee,Qe){this.write(["telemetry"],(je=>{je.objectStore("telemetry").delete([ee,Qe])}))}putDom(ee){this.write(["dom"],(Qe=>{Qe.objectStore("dom").put(ee)}))}queueDom(ee,Qe,je){this.write(["recordings","dom","domTail"],(le=>{le.objectStore("recordings").put(ee),le.objectStore("dom").put(Qe),le.objectStore("domTail").delete(Ye(Qe.recordingId,je))}),(le=>{console.warn(`Session replay couldn\'t journal page recording chunk ${Qe.sequence}; a closing tab may lose it.`,le),this.write(["recordings","domTail"],(le=>{le.objectStore("recordings").put(ee),le.objectStore("domTail").delete(Ye(Qe.recordingId,je))}))}))}putDomTail(ee){this.tailRecordings.add(ee.recordingId),this.write(["domTail"],(Qe=>{Qe.objectStore("domTail").put(ee)}))}removeDomTail(ee,Qe){this.write(["domTail"],(je=>{je.objectStore("domTail").delete(Ye(ee,Qe))}))}removeDom(ee,Qe){this.write(["dom"],(je=>{je.objectStore("dom").delete([ee,Qe])}))}putTimeline(ee){this.write(["timeline"],(Qe=>{Qe.objectStore("timeline").put(ee)}))}removeTimeline(ee,Qe){0!==Qe.length&&this.write(["timeline"],(je=>{const le=je.objectStore("timeline");for(const Me of Qe)le.delete([ee,Me])}))}async listRecordings(){const ee=await this.open();return await ae(ee.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(ee){const Qe=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),je=ne(ee.recordingId),le=ee=>ae(Qe.objectStore(ee).getAll(je)),[Me,Re,Ye,re,oe,Ke,ie,Ae]=await Promise.all([le("videoHeaders"),le("videoChunks"),le("videoSequences"),le("videoProgress"),le("telemetry"),le("dom"),le("domTail"),le("timeline")]);return{recording:ee,telemetry:oe,dom:Ke,domTails:ie,timeline:Ae,video:Me.map((ee=>{var Qe,je,le;return{header:ee,sequence:null!==(Qe=null===(je=Ye.find((Qe=>Qe.segmentId===ee.segmentId)))||void 0===je?void 0:je.sequence)&&void 0!==Qe?Qe:null,progress:null!==(le=re.find((Qe=>Qe.segmentId===ee.segmentId)))&&void 0!==le?le:null,chunks:Re.filter((Qe=>Qe.segmentId===ee.segmentId))}}))}}async deleteRecording(ee){const Qe=(await this.open()).transaction([...Me],"readwrite");Qe.objectStore("recordings").delete(ee);for(const je of Me.slice(1))Qe.objectStore(je).delete(ne(ee));await Re(Qe)}async forgetSent(ee,Qe){const je=(await this.open()).transaction([...Me],"readwrite"),{recordingId:le}=ee;je.objectStore("recordings").put(ee);for(const Me of Qe.videoSegmentIds)je.objectStore("videoHeaders").delete([le,Me]),je.objectStore("videoChunks").delete(Ye(le,Me)),je.objectStore("videoSequences").delete([le,Me]),je.objectStore("videoProgress").delete([le,Me]);for(const Me of Qe.telemetrySequences)je.objectStore("telemetry").delete([le,Me]);for(const Me of Qe.domSequences)je.objectStore("dom").delete([le,Me]);for(const Me of Qe.domTailChunks)je.objectStore("domTail").delete(Ye(le,Me));for(const Me of Qe.timelineUuids)je.objectStore("timeline").delete([le,Me]);await Re(je)}write(ee,Qe){let je=arguments.length>2&&void 0!==arguments[2]?arguments[2]:ee=>{this.fail(ee)};if(this.failed)return;const le=le=>{try{var Me;const ae=le.transaction(ee,"readwrite");Qe(ae),null===(Me=ae.commit)||void 0===Me||Me.call(ae),Re(ae).catch(je)}catch(ae){je(ae)}};null===this.db?this.open().then(le,(ee=>{this.fail(ee)})):le(this.db)}fail(ee){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",ee),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const ee=ee=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",ee)};try{const Qe=this.db.transaction(["domTail"],"readwrite");for(const ee of this.tailRecordings)Qe.objectStore("domTail").delete(ne(ee));Re(Qe).catch(ee)}catch(Qe){ee(Qe)}}open(){return this.opening??=new Promise(((ee,Qe)=>{const je=indexedDB.open(le,5);je.onupgradeneeded=ee=>{const Qe=je.result;ee.oldVersion<1&&(Qe.createObjectStore("recordings",{keyPath:"recordingId"}),Qe.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),Qe.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),Qe.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),Qe.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),ee.oldVersion<2&&Qe.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),ee.oldVersion<3&&Qe.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),ee.oldVersion<4&&Qe.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),Qe.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let Me=!1;je.onblocked=()=>{Me=!0,Qe(new Error("An older tab holds the upload journal at an earlier version"))},je.onsuccess=()=>{Me?je.result.close():(this.db=je.result,this.db.onversionchange=()=>{var ee;this.dropTails(),null===(ee=this.db)||void 0===ee||ee.close(),this.db=null,this.opening=null},ee(je.result))},je.onerror=()=>{Qe(je.error)}})),this.opening}}const oe=.56,Ke=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:oe},{fpsScale:.5,areaScale:oe},{fpsScale:1/3,areaScale:oe},{fpsScale:1/6,areaScale:oe},{fpsScale:0,areaScale:oe}];function ie(ee,Qe){const{maxFps:je,maxMacroblocks:le}=ee;return{maxFps:Math.max(Math.min(2,je),Math.round(je*Qe.fpsScale)),maxMacroblocks:Math.max(Math.min(510,le),Math.floor(le*Qe.areaScale))}}class Ae{constructor(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Ke.length-1;this.lowestLevel=ee,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return Ke[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(ee){this.firstSampleMs??=ee.nowMs;const Qe=null!==ee.pingMs&&ee.pingMs>300,je=ee.nowMs-this.firstSampleMs>=3e4;je&&(null!==ee.gameFps&&ee.gameFps<24||Qe)?this.gameStrugglingSinceMs??=ee.nowMs:this.gameStrugglingSinceMs=null,je&&ee.encoderBackpressureDrops>0?this.backpressureSinceMs??=ee.nowMs:this.backpressureSinceMs=null;const le=null!==this.backpressureSinceMs&&ee.nowMs-this.backpressureSinceMs>=3e3,Me=le||null!==this.gameStrugglingSinceMs&&ee.nowMs-this.gameStrugglingSinceMs>=1e4,ae=this.steppedDownForGameFps?45:24,Re=0===ee.encoderBackpressureDrops&&!Qe&&(null===ee.gameFps||ee.gameFps>=ae);return Me?(this.healthySinceMs=null,this.level<this.lowestLevel&&ee.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=ee.nowMs,this.lastChangeReason=le?"encoderBackpressure":Qe?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):Re&&0!==this.level?(this.healthySinceMs??=ee.nowMs,ee.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=ee.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function we(ee,Qe){return ee.width===Qe.width&&ee.height===Qe.height}function fe(ee){return Math.max(2,2*Math.floor(ee/2))}function Ne(ee){return Math.ceil(ee.width/16)*Math.ceil(ee.height/16)}function Pe(ee,Qe,je){const le=ee.bitrate*Ne(Qe)/ee.maxMacroblocks;return je*Math.min(ee.bitrate,Math.max(ee.minBitrate,le/je))}class me{constructor(ee){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/ee}setMaxFps(ee){const Qe=1e3/ee;this.nextDueMs+=Qe-this.intervalMs,this.intervalMs=Qe}shouldKeep(ee){return!(ee<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=ee-this.nextDueMs>this.intervalMs?ee+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const pe=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],ce=["variable","constant"],ve=["realtime","quality"],Se=["quality","realtime"];class he{constructor(){this.canvas=null,this.context=null}scale(ee,Qe){if(ee.displayWidth===Qe.width&&ee.displayHeight===Qe.height)return ee;return this.contextFor(Qe).drawImage(ee,0,0,Qe.width,Qe.height),new VideoFrame(this.canvas,{timestamp:ee.timestamp,alpha:"discard"})}contextFor(ee){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(ee.width,ee.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===ee.width&&this.canvas.height===ee.height||(this.canvas.width=ee.width,this.canvas.height=ee.height),this.context}}const Ge=[...[.7,.6,.5,.42,.35].map((ee=>({width:640,quality:ee}))),{width:480,quality:.35},{width:360,quality:.35}],Fe=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class ge{constructor(ee,Qe){this.steps=ee,this.targetBytes=Qe,this.index=0}get step(){return this.steps[this.index]}record(ee){ee>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):ee<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class te{constructor(ee){this.post=ee,this.full=new ge(Ge,28e3),this.small=new ge(Fe,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(ee,Qe){if(!(this.failed||this.encoding||ee.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=ee.timestamp;try{const je=Be(ee,ee.displayWidth,ee.displayHeight,this.full.step.width),le=Be(je,je.width,je.height,this.small.step.width);this.encoding=!0,this.encode(je,le,Qe).finally((()=>{this.encoding=!1}))}catch(je){this.fail(je)}}}async encode(ee,Qe,je){try{const[le,Me]=await Promise.all([ee.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),Qe.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(le.size),this.small.record(Me.size);const ae=await le.arrayBuffer(),Re=Me.size<=8192?await Me.arrayBuffer():null;this.post({type:"still",bytes:ae,small:Re,atMs:je},null===Re?[ae]:[ae,Re])}catch(le){this.fail(le)}}fail(ee){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",ee)}}function Be(ee,Qe,je,le){const Me=Math.min(le,Qe),ae=Math.max(1,Math.round(je*Me/Qe)),Re=new OffscreenCanvas(Me,ae),ne=Re.getContext("2d");if(null===ne)throw new Error("no 2D context");return ne.drawImage(ee,0,0,Me,ae),Re}let ze=Date.now()-performance.now();function Le(){const ee=performance.now(),Qe=Date.now();return Math.abs(Qe-(ee+ze))>20&&(ze=Qe-ee),ee+ze}function Te(ee){if(!ee)throw new Error("Assertion failed.")}const Ue=Math.PI/180,qe=(Math.PI,[1,0,0,0,1,0,0,0,1]),Je=ee=>{const Qe=ee*Ue,je=Math.round(Math.cos(Qe)),le=Math.round(Math.sin(Qe));return[je,le,0,-le,je,0,0,0,1]},We=(ee,Qe)=>[1,0,0,0,1,0,ee,Qe,1],Ce=(ee,Qe)=>{const je=new Array(9);for(let le=0;le<3;le++)for(let Me=0;Me<3;Me++)je[3*le+Me]=ee[3*le]*Qe[Me]+ee[3*le+1]*Qe[3+Me]+ee[3*le+2]*Qe[6+Me];return je},ye=ee=>ee&&ee[ee.length-1],Ie=ee=>ee>=0&&ee<2**32,He=ee=>{let Qe=0;for(;0===ee.readBits(1)&&Qe<32;)Qe++;if(Qe>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<Qe)-1+ee.readBits(Qe)},se=ee=>{const Qe=He(ee);return 0===(1&Qe)?-(Qe>>1):Qe+1>>1},be=ee=>ee.constructor===Uint8Array?ee:ArrayBuffer.isView(ee)?new Uint8Array(ee.buffer,ee.byteOffset,ee.byteLength):new Uint8Array(ee),de=ee=>ee.constructor===DataView?ee:ArrayBuffer.isView(ee)?new DataView(ee.buffer,ee.byteOffset,ee.byteLength):new DataView(ee),ke="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const Qe=new Uint8Array(3*ee.length);let je=0;for(let le=0;le<ee.length;le++){let Me=ee.charCodeAt(le);if(Me<128)Qe[je++]=Me;else if(Me<2048)Qe[je++]=192|Me>>6,Qe[je++]=128|63&Me;else if(Me<55296||Me>57343)Qe[je++]=224|Me>>12,Qe[je++]=128|Me>>6&63,Qe[je++]=128|63&Me;else{const ae=le+1<ee.length?ee.charCodeAt(le+1):0;Me<56320&&ae>=56320&&ae<=57343?(Me=65536+(Me-55296<<10)+(ae-56320),le++,Qe[je++]=240|Me>>18,Qe[je++]=128|Me>>12&63,Qe[je++]=128|Me>>6&63,Qe[je++]=128|63&Me):(Qe[je++]=239,Qe[je++]=191,Qe[je++]=189)}}return Qe.slice(0,je)}},Oe=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new ke),Xe={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},xe={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},Ee={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Ve=ee=>!ee||null==ee.primaries&&null==ee.transfer&&null==ee.matrix&&null==ee.fullRange,ue=ee=>ee instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&ee instanceof SharedArrayBuffer||ArrayBuffer.isView(ee);class Ze{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let ee;const Qe=new Promise((Qe=>{let je=!1;ee=()=>{je||(Qe(),this.pending--,je=!0)}})),je=this.currentPromise;return this.currentPromise=Qe,this.pending++,await je,ee}}const De=()=>{let ee,Qe;return{promise:new Promise(((je,le)=>{ee=je,Qe=le})),resolve:ee,reject:Qe}},eQ=ee=>{throw new Error(`Unexpected value: ${ee}`)},QQ=(ee,Qe,je,le)=>{je>>>=0,je&=16777215,le?(ee.setUint8(Qe,255&je),ee.setUint8(Qe+1,je>>>8&255),ee.setUint8(Qe+2,je>>>16&255)):(ee.setUint8(Qe,je>>>16&255),ee.setUint8(Qe+1,je>>>8&255),ee.setUint8(Qe+2,255&je))},jQ="und",lQ=ee=>{let Qe=0;for(;0!==ee;)ee&=ee-1,Qe++;return Qe},MQ=/^[a-z]{3}$/,aQ=1e6*(1+Number.EPSILON);const RQ=(async()=>{})().constructor,nQ=ee=>ee instanceof RQ||ee instanceof Promise||"function"===typeof ee?.then,YQ=function*(ee){for(const Qe in ee){const je=ee[Qe];void 0!==je&&(yield{key:Qe,value:je})}},rQ=ee=>"number"===typeof ee&&!Number.isNaN(ee),oQ=ee=>{Te(Number.isInteger(ee.num)),Te(Number.isInteger(ee.den)),Te(0!==ee.den);let Qe=Math.abs(ee.num),je=Math.abs(ee.den);for(;0!==je;){const ee=Qe%je;Qe=je,je=ee}const le=Qe||1;return{num:ee.num/le,den:ee.den/le}};new Map,new Map;const KQ=ee=>Array.isArray(ee)?ee:[ee];class iQ{constructor(){this._listeners=new Map}on(ee,Qe,je){this._listeners.has(ee)||this._listeners.set(ee,new Set);const le={pK:Qe,once:je?.once??!1};return this._listeners.get(ee).add(le),()=>{this._listeners.get(ee)?.delete(le)}}_emit(){for(var ee=arguments.length,Qe=new Array(ee),je=0;je<ee;je++)Qe[je]=arguments[je];const[le,Me]=Qe,ae=this._listeners.get(le);if(ae)for(const ne of ae){try{ne.pK(Me)}catch(Re){console.error(Re)}ne.once&&ae.delete(ne)}}}const AQ=ee=>null!==ee&&"object"===typeof ee&&Object.getPrototypeOf(ee)===Object.prototype&&Object.values(ee).every((ee=>"string"===typeof ee));class wQ{constructor(ee,Qe){if(this.data=ee,this.mimeType=Qe,!(ee instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof Qe)throw new TypeError("mimeType must be a string.")}}class fQ{constructor(ee,Qe,je,le){if(this.data=ee,this.mimeType=Qe,this.name=je,this.description=le,!(ee instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==Qe&&"string"!==typeof Qe)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==je&&"string"!==typeof je)throw new TypeError("name, when provided, must be a string.");if(void 0!==le&&"string"!==typeof le)throw new TypeError("description, when provided, must be a string.")}}class NQ{constructor(ee){this.bytes=ee,this.pos=0}seekToByte(ee){this.pos=8*ee}readBit(){const ee=Math.floor(this.pos/8),Qe=this.bytes[ee]??0,je=7-(7&this.pos),le=(Qe&1<<je)>>je;return this.pos++,le}readBits(ee){if(1===ee)return this.readBit();let Qe=0;for(let je=0;je<ee;je++)Qe<<=1,Qe|=this.readBit();return Qe}writeBits(ee,Qe){const je=this.pos+ee;for(let le=this.pos;le<je;le++){const ee=Math.floor(le/8);let Me=this.bytes[ee];const ae=7-(7&le);Me&=~(1<<ae),Me|=(Qe&1<<je-le-1)>>je-le-1<<ae,this.bytes[ee]=Me}this.pos=je}copyBits(ee,Qe){let je=0;for(;je<ee-7;je+=8)this.writeBits(8,Qe.readBits(8));const le=ee-je;le>0&&this.writeBits(le,Qe.readBits(le))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const ee=this.pos/8,Qe=this.bytes[ee]??0;return this.pos+=8,Qe}skipBits(ee){this.pos+=ee}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const ee=new NQ(this.bytes);return ee.pos=this.pos,ee}}const PQ=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],mQ=[-1,1,2,3,4,5,6,8],pQ=ee=>{const Qe=5===ee.objectType||29===ee.objectType,je=29===ee.objectType,le=Qe?ee.outputSampleRate/2:ee.outputSampleRate,Me=je?1:ee.outputNumberOfChannels,ae=mQ.indexOf(Me);if(-1===ae)throw new TypeError(`Unsupported number of channels: ${ee.outputNumberOfChannels}`);let Re=16;ee.objectType>=32&&(Re+=6),15===SQ(le)&&(Re+=24),Qe&&(Re+=9,15===SQ(ee.outputSampleRate)&&(Re+=24));const ne=Math.ceil(Re/8),Ye=new Uint8Array(ne),re=new NQ(Ye);return cQ(re,ee.objectType),vQ(re,le),re.writeBits(4,ae),Qe&&(vQ(re,ee.outputSampleRate),cQ(re,2)),re.writeBits(3,0),Ye},cQ=(ee,Qe)=>{Qe<32?ee.writeBits(5,Qe):(ee.writeBits(5,31),ee.writeBits(6,Qe-32))},vQ=(ee,Qe)=>{const je=SQ(Qe);ee.writeBits(4,je),15===je&&ee.writeBits(24,Qe)},SQ=ee=>{const Qe=PQ.indexOf(ee);return-1===Qe?15:Qe};var hQ;!function(ee){ee[ee.Silent=0]="Silent",ee[ee.Errors=1]="Errors",ee[ee.Warnings=2]="Warnings",ee[ee.Info=3]="Info"}(hQ||(hQ={}));class GQ{constructor(){}static get level(){return GQ._level}static set level(ee){if(ee!==hQ.Silent&&ee!==hQ.Errors&&ee!==hQ.Warnings&&ee!==hQ.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");GQ._level=ee}static get _emitter(){return GQ._emitterInstance??=new iQ}static on(ee,Qe,je){return GQ._emitter.on(ee,Qe,je)}static _error(){for(var ee=arguments.length,Qe=new Array(ee),je=0;je<ee;je++)Qe[je]=arguments[je];GQ._emitter._emit("error",Qe),GQ._level>=hQ.Errors&&console.error(...Qe)}static _warn(){for(var ee=arguments.length,Qe=new Array(ee),je=0;je<ee;je++)Qe[je]=arguments[je];GQ._emitter._emit("warn",Qe),GQ._level>=hQ.Warnings&&console.warn(...Qe)}static _info(){for(var ee=arguments.length,Qe=new Array(ee),je=0;je<ee;je++)Qe[je]=arguments[je];GQ._emitter._emit("info",Qe),GQ._level>=hQ.Info&&console.info(...Qe)}}GQ._level=hQ.Info,GQ._emitterInstance=null;const FQ=[48e3,44100,32e3],gQ=[24e3,22050,16e3],tQ="Mediabunny v1.61.3";var BQ,zQ;!function(ee){ee[ee.NON_IDR_SLICE=1]="NON_IDR_SLICE",ee[ee.SLICE_DPA=2]="SLICE_DPA",ee[ee.SLICE_DPB=3]="SLICE_DPB",ee[ee.SLICE_DPC=4]="SLICE_DPC",ee[ee.IDR=5]="IDR",ee[ee.SEI=6]="SEI",ee[ee.SPS=7]="SPS",ee[ee.PPS=8]="PPS",ee[ee.AUD=9]="AUD",ee[ee.SPS_EXT=13]="SPS_EXT"}(BQ||(BQ={})),function(ee){ee[ee.RASL_N=8]="RASL_N",ee[ee.RASL_R=9]="RASL_R",ee[ee.BLA_W_LP=16]="BLA_W_LP",ee[ee.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",ee[ee.VPS_NUT=32]="VPS_NUT",ee[ee.SPS_NUT=33]="SPS_NUT",ee[ee.PPS_NUT=34]="PPS_NUT",ee[ee.AUD_NUT=35]="AUD_NUT",ee[ee.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",ee[ee.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(zQ||(zQ={}));const LQ=function*(ee){let Qe=0,je=-1;for(;Qe<ee.length-2;){const le=ee.indexOf(0,Qe);if(-1===le||le>=ee.length-2)break;Qe=le;let Me=0;Qe+3<ee.length&&0===ee[Qe+1]&&0===ee[Qe+2]&&1===ee[Qe+3]?Me=4:0===ee[Qe+1]&&1===ee[Qe+2]&&(Me=3),0!==Me?(-1!==je&&Qe>je&&(yield{offset:je,length:Qe-je}),je=Qe+Me,Qe=je):Qe++}-1!==je&&je<ee.length&&(yield{offset:je,length:ee.length-je})},TQ=ee=>31&ee,UQ=ee=>{const Qe=[],je=ee.length;for(let le=0;le<je;le++)le+2<je&&0===ee[le]&&0===ee[le+1]&&3===ee[le+2]?(Qe.push(0,0),le+=2):Qe.push(ee[le]);return new Uint8Array(Qe)},qQ=(new Uint8Array([0,0,0,1]),(ee,Qe)=>{const je=ee.reduce(((ee,je)=>ee+Qe+je.byteLength),0),le=new Uint8Array(je);let Me=0;for(const ae of ee){const ee=new DataView(le.buffer,le.byteOffset,le.byteLength);switch(Qe){case 1:ee.setUint8(Me,ae.byteLength);break;case 2:ee.setUint16(Me,ae.byteLength,!1);break;case 3:QQ(ee,Me,ae.byteLength,!1);break;case 4:ee.setUint32(Me,ae.byteLength,!1)}Me+=Qe,le.set(ae,Me),Me+=ae.byteLength}return le}),JQ=ee=>{try{const Qe=[],je=[],le=[];for(const ne of LQ(ee)){const Me=ee.subarray(ne.offset,ne.offset+ne.length),ae=TQ(Me[0]);ae===BQ.SPS?Qe.push(Me):ae===BQ.PPS?je.push(Me):ae===BQ.SPS_EXT&&le.push(Me)}if(0===Qe.length)return null;if(0===je.length)return null;const Me=Qe[0],ae=CQ(Me);Te(null!==ae);const Re=100===ae.profileIdc||110===ae.profileIdc||122===ae.profileIdc||144===ae.profileIdc;return{configurationVersion:1,avcProfileIndication:ae.profileIdc,profileCompatibility:ae.constraintFlags,avcLevelIndication:ae.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:Qe,pictureParameterSets:je,chromaFormat:Re?ae.chromaFormatIdc:null,bitDepthLumaMinus8:Re?ae.bitDepthLumaMinus8:null,bitDepthChromaMinus8:Re?ae.bitDepthChromaMinus8:null,sequenceParameterSetExt:Re?le:null}}catch(Qe){return GQ._error("Error building AVC Decoder Configuration Record:",Qe),null}},WQ={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},CQ=ee=>{try{const Qe=UQ(ee),je=new NQ(Qe);je.skipBits(1),je.skipBits(2);if(7!==je.readBits(5))return null;const le=je.readAlignedByte(),Me=je.readAlignedByte(),ae=je.readAlignedByte();He(je);let Re=1,ne=0,Ye=0,re=0;if(100===le||110===le||122===le||244===le||44===le||83===le||86===le||118===le||128===le){Re=He(je),3===Re&&(re=je.readBits(1)),ne=He(je),Ye=He(je),je.skipBits(1);if(je.readBits(1))for(let ee=0;ee<(3!==Re?8:12);ee++){if(je.readBits(1)){const Qe=ee<6?16:64;let le=8,Me=8;for(let ee=0;ee<Qe;ee++){if(0!==Me){Me=(le+se(je)+256)%256}le=0===Me?le:Me}}}}He(je);const oe=He(je);if(0===oe)He(je);else if(1===oe){je.skipBits(1),se(je),se(je);const ee=He(je);for(let Qe=0;Qe<ee;Qe++)se(je)}He(je),je.skipBits(1);const Ke=He(je),ie=He(je),Ae=16*(Ke+1),we=16*(ie+1);let fe=Ae,Ne=we;const Pe=je.readBits(1);Pe||je.skipBits(1),je.skipBits(1);if(je.readBits(1)){const ee=He(je),Qe=He(je),le=He(je),Me=He(je);let ae,ne;if(0===(0===re?Re:0))ae=1,ne=2-Pe;else{ae=3===Re?1:2,ne=(1===Re?2:1)*(2-Pe)}fe-=ae*(ee+Qe),Ne-=ne*(le+Me)}let me=2,pe=2,ce=2,ve=0,Se={num:1,den:1},he=null,Ge=null,Fe=null,ge=null;const te=je.pos;if(je.readBits(1)){if(je.readBits(1)){const ee=je.readBits(8);if(255===ee)Se={num:je.readBits(16),den:je.readBits(16)};else{const Qe=WQ[ee];Qe&&(Se=Qe)}}je.readBits(1)&&je.skipBits(1);if(je.readBits(1)){je.skipBits(3),ve=je.readBits(1);je.readBits(1)&&(me=je.readBits(8),pe=je.readBits(8),ce=je.readBits(8))}je.readBits(1)&&(He(je),He(je));je.readBits(1)&&(je.skipBits(32),je.skipBits(32),je.skipBits(1));const ee=je.readBits(1);ee&&yQ(je);const Qe=je.readBits(1);Qe&&yQ(je),(ee||Qe)&&je.skipBits(1),je.skipBits(1),Fe=je.pos,ge=je.readBits(1),ge&&(je.skipBits(1),He(je),He(je),He(je),He(je),he=He(je),Ge=He(je))}if(null===he){Te(null===Ge);if(44!==le&&86!==le&&100!==le&&110!==le&&122!==le&&244!==le||!(16&Me)){const ee=Ke+1,Qe=(2-Pe)*(ie+1),je=Nj.find((ee=>ee.level>=ae))??ye(Nj),le=Math.min(Math.floor(je.maxDpbMbs/(ee*Qe)),16);he=le,Ge=le}else he=0,Ge=0}return Te(null!==Ge),{emulationUnpreventedBytes:Qe,profileIdc:le,constraintFlags:Me,levelIdc:ae,frameMbsOnlyFlag:Pe,chromaFormatIdc:Re,bitDepthLumaMinus8:ne,bitDepthChromaMinus8:Ye,codedWidth:Ae,codedHeight:we,displayWidth:fe,displayHeight:Ne,pixelAspectRatio:Se,colourPrimaries:me,matrixCoefficients:ce,transferCharacteristics:pe,fullRangeFlag:ve,numReorderFrames:he,maxDecFrameBuffering:Ge,vuiParametersFlagBitOffset:te,bitstreamRestrictionFlagBitOffset:Fe,bitstreamRestrictionFlag:ge}}catch(Qe){return GQ._error("Error parsing AVC SPS:",Qe),null}},yQ=ee=>{const Qe=He(ee);ee.skipBits(4),ee.skipBits(4);for(let je=0;je<=Qe;je++)He(ee),He(ee),ee.skipBits(1);ee.skipBits(5),ee.skipBits(5),ee.skipBits(5),ee.skipBits(5)},IQ=ee=>ee>>1&63,HQ=ee=>{try{const Qe=[],je=[],le=[],Me=[];for(const Ye of LQ(ee)){const ae=ee.subarray(Ye.offset,Ye.offset+Ye.length),Re=IQ(ae[0]);Re===zQ.VPS_NUT?Qe.push(ae):Re===zQ.SPS_NUT?je.push(ae):Re===zQ.PPS_NUT?le.push(ae):Re!==zQ.PREFIX_SEI_NUT&&Re!==zQ.SUFFIX_SEI_NUT||Me.push(ae)}if(0===je.length||0===le.length)return null;const ae=(ee=>{try{const Qe=new NQ(UQ(ee));Qe.skipBits(16),Qe.readBits(4);const je=Qe.readBits(3),le=Qe.readBits(1),{general_profile_space:Me,general_tier_flag:ae,general_profile_idc:Re,general_profile_compatibility_flags:ne,general_constraint_indicator_flags:Ye,general_level_idc:re}=sQ(Qe,je);He(Qe);const oe=He(Qe);let Ke=0;3===oe&&(Ke=Qe.readBits(1));const ie=He(Qe),Ae=He(Qe);let we=ie,fe=Ae;if(Qe.readBits(1)){const ee=He(Qe),je=He(Qe),le=He(Qe),Me=He(Qe);let ae=1,Re=1;const ne=0===Ke?oe:0;1===ne?(ae=2,Re=2):2===ne&&(ae=2,Re=1),we-=(ee+je)*ae,fe-=(le+Me)*Re}const Ne=He(Qe),Pe=He(Qe);He(Qe);const me=Qe.readBits(1);let pe=0;for(let ee=me?0:je;ee<=je;ee++)He(Qe),pe=He(Qe),He(Qe);He(Qe),He(Qe),He(Qe),He(Qe),He(Qe),He(Qe),Qe.readBits(1)&&Qe.readBits(1)&&bQ(Qe),Qe.skipBits(1),Qe.skipBits(1),Qe.readBits(1)&&(Qe.skipBits(4),Qe.skipBits(4),He(Qe),He(Qe),Qe.skipBits(1));const ce=He(Qe);if(dQ(Qe,ce),Qe.readBits(1)){const ee=He(Qe);for(let je=0;je<ee;je++)He(Qe),Qe.skipBits(1)}Qe.skipBits(1),Qe.skipBits(1);let ve=2,Se=2,he=2,Ge=0,Fe=0,ge={num:1,den:1};if(Qe.readBits(1)){const ee=OQ(Qe,je);ge=ee.pixelAspectRatio,ve=ee.colourPrimaries,Se=ee.transferCharacteristics,he=ee.matrixCoefficients,Ge=ee.fullRangeFlag,Fe=ee.minSpatialSegmentationIdc}return{displayWidth:we,displayHeight:fe,pixelAspectRatio:ge,colourPrimaries:ve,transferCharacteristics:Se,matrixCoefficients:he,fullRangeFlag:Ge,maxDecFrameBuffering:pe+1,spsMaxSubLayersMinus1:je,spsTemporalIdNestingFlag:le,generalProfileSpace:Me,generalTierFlag:ae,generalProfileIdc:Re,generalProfileCompatibilityFlags:ne,generalConstraintIndicatorFlags:Ye,generalLevelIdc:re,chromaFormatIdc:oe,bitDepthLumaMinus8:Ne,bitDepthChromaMinus8:Pe,minSpatialSegmentationIdc:Fe}}catch(Qe){return GQ._error("Error parsing HEVC SPS:",Qe),null}})(je[0]);if(!ae)return null;let Re=0;if(le.length>0){const ee=le[0],Qe=new NQ(UQ(ee));Qe.skipBits(16),He(Qe),He(Qe),Qe.skipBits(1),Qe.skipBits(1),Qe.skipBits(3),Qe.skipBits(1),Qe.skipBits(1),He(Qe),He(Qe),se(Qe),Qe.skipBits(1),Qe.skipBits(1),Qe.readBits(1)&&He(Qe),se(Qe),se(Qe),Qe.skipBits(1),Qe.skipBits(1),Qe.skipBits(1),Qe.skipBits(1);const je=Qe.readBits(1),Me=Qe.readBits(1);Re=je||Me?je&&!Me?2:!je&&Me?3:0:0}const ne=[...Qe.length?[{arrayCompleteness:1,nalUnitType:zQ.VPS_NUT,nalUnits:Qe}]:[],...je.length?[{arrayCompleteness:1,nalUnitType:zQ.SPS_NUT,nalUnits:je}]:[],...le.length?[{arrayCompleteness:1,nalUnitType:zQ.PPS_NUT,nalUnits:le}]:[],...Me.length?[{arrayCompleteness:1,nalUnitType:IQ(Me[0][0]),nalUnits:Me}]:[]];return{configurationVersion:1,generalProfileSpace:ae.generalProfileSpace,generalTierFlag:ae.generalTierFlag,generalProfileIdc:ae.generalProfileIdc,generalProfileCompatibilityFlags:ae.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:ae.generalConstraintIndicatorFlags,generalLevelIdc:ae.generalLevelIdc,minSpatialSegmentationIdc:ae.minSpatialSegmentationIdc,parallelismType:Re,chromaFormatIdc:ae.chromaFormatIdc,bitDepthLumaMinus8:ae.bitDepthLumaMinus8,bitDepthChromaMinus8:ae.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:ae.spsMaxSubLayersMinus1+1,temporalIdNested:ae.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:ne}}catch(Qe){return GQ._error("Error building HEVC Decoder Configuration Record:",Qe),null}},sQ=(ee,Qe)=>{const je=ee.readBits(2),le=ee.readBits(1),Me=ee.readBits(5);let ae=0;for(let oe=0;oe<32;oe++)ae=ae<<1|ee.readBits(1);const Re=new Uint8Array(6);for(let oe=0;oe<6;oe++)Re[oe]=ee.readBits(8);const ne=ee.readBits(8),Ye=[],re=[];for(let oe=0;oe<Qe;oe++)Ye.push(ee.readBits(1)),re.push(ee.readBits(1));if(Qe>0)for(let oe=Qe;oe<8;oe++)ee.skipBits(2);for(let oe=0;oe<Qe;oe++)Ye[oe]&&ee.skipBits(88),re[oe]&&ee.skipBits(8);return{general_profile_space:je,general_tier_flag:le,general_profile_idc:Me,general_profile_compatibility_flags:ae,general_constraint_indicator_flags:Re,general_level_idc:ne}},bQ=ee=>{for(let Qe=0;Qe<4;Qe++)for(let je=0;je<(3===Qe?2:6);je++){if(ee.readBits(1)){const je=Math.min(64,1<<4+(Qe<<1));Qe>1&&se(ee);for(let Qe=0;Qe<je;Qe++)se(ee)}else He(ee)}},dQ=(ee,Qe)=>{const je=[];for(let le=0;le<Qe;le++)je[le]=kQ(ee,le,Qe,je)},kQ=(ee,Qe,je,le)=>{let Me=0,ae=0,Re=0;if(0!==Qe&&(ae=ee.readBits(1)),ae){if(Qe===je){Re=Qe-(He(ee)+1)}else Re=Qe-1;ee.readBits(1),He(ee);const ae=le[Re]??0;for(let Qe=0;Qe<=ae;Qe++){ee.readBits(1)||ee.readBits(1)}Me=le[Re]}else{const Qe=He(ee),je=He(ee);for(let le=0;le<Qe;le++)He(ee),ee.readBits(1);for(let le=0;le<je;le++)He(ee),ee.readBits(1);Me=Qe+je}return Me},OQ=(ee,Qe)=>{let je=2,le=2,Me=2,ae=0,Re=0,ne={num:1,den:1};if(ee.readBits(1)){const Qe=ee.readBits(8);if(255===Qe)ne={num:ee.readBits(16),den:ee.readBits(16)};else{const ee=WQ[Qe];ee&&(ne=ee)}}return ee.readBits(1)&&ee.readBits(1),ee.readBits(1)&&(ee.readBits(3),ae=ee.readBits(1),ee.readBits(1)&&(je=ee.readBits(8),le=ee.readBits(8),Me=ee.readBits(8))),ee.readBits(1)&&(He(ee),He(ee)),ee.readBits(1),ee.readBits(1),ee.readBits(1),ee.readBits(1)&&(He(ee),He(ee),He(ee),He(ee)),ee.readBits(1)&&(ee.readBits(32),ee.readBits(32),ee.readBits(1)&&He(ee),ee.readBits(1)&&XQ(ee,!0,Qe)),ee.readBits(1)&&(ee.readBits(1),ee.readBits(1),ee.readBits(1),Re=He(ee),He(ee),He(ee),He(ee),He(ee)),{pixelAspectRatio:ne,colourPrimaries:je,transferCharacteristics:le,matrixCoefficients:Me,fullRangeFlag:ae,minSpatialSegmentationIdc:Re}},XQ=(ee,Qe,je)=>{let le=!1,Me=!1,ae=!1;Qe&&(le=1===ee.readBits(1),Me=1===ee.readBits(1),(le||Me)&&(ae=1===ee.readBits(1),ae&&(ee.readBits(8),ee.readBits(5),ee.readBits(1),ee.readBits(5)),ee.readBits(4),ee.readBits(4),ae&&ee.readBits(4),ee.readBits(5),ee.readBits(5),ee.readBits(5)));for(let Re=0;Re<=je;Re++){let Qe=!0;1===ee.readBits(1)||(Qe=1===ee.readBits(1));let je=!1;Qe?He(ee):je=1===ee.readBits(1);let Re=1;if(!je){Re=He(ee)+1}le&&xQ(ee,Re,ae),Me&&xQ(ee,Re,ae)}},xQ=(ee,Qe,je)=>{for(let le=0;le<Qe;le++)He(ee),He(ee),je&&(He(ee),He(ee)),ee.readBits(1)};var EQ;!function(ee){ee[ee.audAllowed=0]="audAllowed",ee[ee.beforeFirstVcl=1]="beforeFirstVcl",ee[ee.afterFirstVcl=2]="afterFirstVcl",ee[ee.eoBitstreamAllowed=3]="eoBitstreamAllowed",ee[ee.noMoreDataAllowed=4]="noMoreDataAllowed"}(EQ||(EQ={}));const VQ=ee=>{const Qe=de(ee),je=Qe.getUint8(9),le=Qe.getUint16(10,!0),Me=Qe.getUint32(12,!0),ae=Qe.getInt16(16,!0),Re=Qe.getUint8(18);let ne=null;return Re&&(ne=ee.subarray(19,21+je)),{outputChannelCount:je,preSkip:le,inputSampleRate:Me,outputGain:ae,channelMappingFamily:Re,channelMappingTable:ne}};var uQ;!function(ee){ee[ee.STREAMINFO=0]="STREAMINFO",ee[ee.VORBIS_COMMENT=4]="VORBIS_COMMENT",ee[ee.PICTURE=6]="PICTURE"}(uQ||(uQ={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const ZQ=[1,2,3,6],DQ=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],ej=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],Qj=[16,16,20,20,0,24,24,0],jj=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],lj=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],Mj=[32e3,44100,48e3,0],aj=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Rj=[512,1024,2048,4096],nj=ee=>{const Qe=Yj(ee),je=de(ee);let le=Qe?4*Math.ceil(Qe.frameSize/4):0,Me=null;for(;le+4<=ee.length&&1683496997===je.getUint32(le);){const Qe=rj(ee.subarray(le));if(!Qe)break;Me??=Qe,le+=Qe.frameSize}if(Qe)return{frameSize:Me?le:Qe.frameSize,sampleRate:Qe.sampleRate,numberOfChannels:Qe.numberOfChannels,sampleCount:Qe.sampleCount,channelLayout:Qe.channelLayout,pcmResolution:Qe.pcmResolution,bitRate:Qe.bitRate,core:Qe,hasExtensions:null!==Me};if(!Me?.asset)return null;const{asset:ae}=Me;return{frameSize:le,sampleRate:ae.sampleRate,numberOfChannels:ae.numberOfChannels,sampleCount:ae.sampleCount,channelLayout:ae.channelLayout,pcmResolution:ae.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},Yj=ee=>{if(ee.length<18)return null;if(127!==ee[0]||254!==ee[1]||128!==ee[2]||1!==ee[3])return null;const Qe=new NQ(ee);if(Qe.skipBits(32),Qe.skipBits(1),31!==Qe.readBits(5))return null;const je=Qe.readBits(1),le=Qe.readBits(7)+1;if(le%8!==0)return null;const Me=Qe.readBits(14)+1;if(Me<96)return null;const ae=Qe.readBits(6);if(ae>=jj.length)return null;const Re=DQ[Qe.readBits(4)];if(0===Re)return null;const ne=ej[Qe.readBits(5)];if(0!==Qe.readBits(1))return null;Qe.skipBits(4),Qe.skipBits(5);const Ye=Qe.readBits(2);if(3===Ye)return null;Qe.skipBits(1),je&&Qe.skipBits(16),Qe.skipBits(7);const re=Qj[Qe.readBits(3)];if(0===re)return null;const oe=0!==Ye;return{frameSize:Me,sampleRate:Re,numberOfChannels:jj[ae]+(oe?1:0),sampleCount:32*le,channelLayout:lj[ae]|(oe?8:0),amode:ae,lfePresent:oe,bitRate:ne,pcmResolution:re}},rj=ee=>{if(ee.length<10)return null;if(100!==ee[0]||88!==ee[1]||32!==ee[2]||37!==ee[3])return null;const Qe=new NQ(ee);Qe.skipBits(32),Qe.skipBits(8);const je=Qe.readBits(2),le=Qe.readBits(1),Me=8+4*le,ae=16+4*le;Qe.skipBits(Me);const Re=Qe.readBits(ae)+1,ne={frameSize:Re,asset:null};if(!Qe.readBits(1))return ne;const Ye=Mj[Qe.readBits(2)],re=512*(Qe.readBits(3)+1);Qe.readBits(1)&&Qe.skipBits(36);const oe=Qe.readBits(3)+1,Ke=Qe.readBits(3)+1,ie=[];for(let Pe=0;Pe<oe;Pe++)ie.push(Qe.readBits(je+1));for(const Pe of ie)Qe.skipBits(8*lQ(Pe));if(Qe.readBits(1)){Qe.skipBits(2);const ee=Qe.readBits(2)+1<<2,je=Qe.readBits(2)+1;Qe.skipBits(je*ee)}for(let Pe=0;Pe<Ke;Pe++)Qe.skipBits(ae);Qe.skipBits(9),Qe.skipBits(3),Qe.readBits(1)&&Qe.skipBits(4),Qe.readBits(1)&&Qe.skipBits(24),Qe.readBits(1)&&Qe.skipBits(8*(Qe.readBits(10)+1));const Ae=Qe.readBits(5)+1,we=aj[Qe.readBits(4)],fe=Qe.readBits(8)+1;let Ne=0;if(Qe.readBits(1)&&(fe>2&&Qe.skipBits(1),fe>6&&Qe.skipBits(1),Qe.readBits(1))){const ee=Qe.readBits(2)+1<<2;Ne=Qe.readBits(ee)}return 0===Ye||Qe.getBitsLeft()<0?ne:{frameSize:Re,asset:{sampleRate:we,numberOfChannels:fe,sampleCount:Math.round(re*we/Ye),channelLayout:Ne,pcmResolution:Ae}}},oj=ee=>{const Qe=new Uint8Array(20),je=de(Qe);je.setUint32(0,ee.sampleRate),je.setUint32(4,ee.bitRate),je.setUint32(8,ee.bitRate),Qe[12]=ee.pcmResolution;const le=ee.core&&!ee.hasExtensions?1:0,Me=new NQ(Qe);return Me.seekToByte(13),Me.writeBits(2,Math.max(Rj.indexOf(ee.sampleCount),0)),Me.writeBits(5,le),Me.writeBits(1,ee.core?.lfePresent?1:0),Me.writeBits(6,ee.core?.amode??0),Me.writeBits(14,ee.core?ee.core.frameSize-1:0),Me.writeBits(1,0),Me.writeBits(3,0),Me.writeBits(16,ee.channelLayout),Me.writeBits(1,0),Me.writeBits(1,0),Me.writeBits(1,0),Me.writeBits(5,0),Qe},Kj=["avc","hevc","vp9","av1","vp8","prores"],ij=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],Aj=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],wj=[...Aj,...ij],fj=["webvtt"],Nj=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],Pj=["ap4x","ap4h","apch","apcn","apcs","apco"],mj=["dtsc","dtsh","dtsl","dtse"],pj=ee=>{const Qe=ee.split("."),je=Number(Qe[1]),le=Qe[2],Me=(je<<5)+Number(le.slice(0,-1)),ae="H"===le.slice(-1)?1:0,Re=Number(Qe[3]);return[129,Me,(ae<<7)+((8===Re?0:1)<<6)+((12===Re?1:0)<<5)+((Qe[4]?Number(Qe[4]):0)<<4)+((Qe[5]?Number(Qe[5][0]):1)<<3)+((Qe[5]?Number(Qe[5][1]):1)<<2)+(Qe[5]?Number(Qe[5][2]):0),0]},cj=/^pcm-([usf])(\\d+)(be)?$/,vj=ee=>{if(Te(ij.includes(ee)),"ulaw"===ee)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===ee)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const Qe=cj.exec(ee);let je;Te(Qe),je="u"===Qe[1]?"unsigned":"s"===Qe[1]?"signed":"float";return{dataType:je,sampleSize:Number(Qe[2])/8,littleEndian:"be"!==Qe[3],silentValue:"pcm-u8"===ee?128:0}},Sj=ee=>ee.startsWith("avc1")||ee.startsWith("avc3")?"avc":ee.startsWith("hev1")||ee.startsWith("hvc1")?"hevc":"vp8"===ee?"vp8":ee.startsWith("vp09")?"vp9":ee.startsWith("av01")?"av1":Pj.includes(ee)?"prores":"mp3"===ee||"mp4a.69"===ee||"mp4a.6B"===ee||"mp4a.6b"===ee||"mp4a.40.34"===ee?"mp3":ee.startsWith("mp4a.40.")||"mp4a.67"===ee?"aac":"opus"===ee||"Opus"===ee?"opus":"vorbis"===ee?"vorbis":"flac"===ee?"flac":"ac-3"===ee||"ac3"===ee?"ac3":"ec-3"===ee||"eac3"===ee?"eac3":mj.includes(ee)?"dts":"ulaw"===ee?"ulaw":"alaw"===ee?"alaw":cj.test(ee)?ee:"webvtt"===ee?"webvtt":null,hj=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...Pj],Gj=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,Fj=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,gj=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,tj=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,Bj=(ee,Qe)=>{if(!ee)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof ee)throw new TypeError("Video chunk metadata must be an object.");if(!ee.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof ee.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof ee.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!hj.some((Qe=>ee.decoderConfig.codec.startsWith(Qe))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ee.decoderConfig.codedWidth)||ee.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(ee.decoderConfig.codedHeight)||ee.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==ee.decoderConfig.displayAspectWidth&&(!Number.isInteger(ee.decoderConfig.displayAspectWidth)||ee.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==ee.decoderConfig.displayAspectHeight&&(!Number.isInteger(ee.decoderConfig.displayAspectHeight)||ee.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==ee.decoderConfig.displayAspectWidth!==(void 0!==ee.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==ee.decoderConfig.description&&!ue(ee.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==ee.decoderConfig.colorSpace){const{colorSpace:Qe}=ee.decoderConfig;if("object"!==typeof Qe)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const je=Object.keys(Xe);if(null!=Qe.primaries&&!je.includes(Qe.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${je.join(", ")}.`);const le=Object.keys(xe);if(null!=Qe.transfer&&!le.includes(Qe.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${le.join(", ")}.`);const Me=Object.keys(Ee);if(null!=Qe.matrix&&!Me.includes(Qe.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Me.join(", ")}.`);if(null!=Qe.fullRange&&"boolean"!==typeof Qe.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(ee.decoderConfig.codec.startsWith("avc1")||ee.decoderConfig.codec.startsWith("avc3")){if(!Gj.test(ee.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(ee.decoderConfig.codec.startsWith("hev1")||ee.decoderConfig.codec.startsWith("hvc1")){if(!Fj.test(ee.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(ee.decoderConfig.codec.startsWith("vp8")){if("vp8"!==ee.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(ee.decoderConfig.codec.startsWith("vp09")){if(!gj.test(ee.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(ee.decoderConfig.codec.startsWith("av01")){if(!tj.test(ee.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(Pj.some((Qe=>ee.decoderConfig.codec.startsWith(Qe)))&&!Pj.some((Qe=>ee.decoderConfig.codec===Qe)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Pj.join(", ")}.`);if(null!==Qe&&Sj(ee.decoderConfig.codec)!==Qe)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${ee.decoderConfig.codec}\' does not fit to the track codec \'${Qe}\'.`)},zj=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],Lj=(ee,Qe)=>{if(!ee)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof ee)throw new TypeError("Audio chunk metadata must be an object.");if(!ee.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof ee.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof ee.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!zj.some((Qe=>ee.decoderConfig.codec.startsWith(Qe))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ee.decoderConfig.sampleRate)||ee.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(ee.decoderConfig.numberOfChannels)||ee.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==ee.decoderConfig.description&&!ue(ee.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(ee.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==ee.decoderConfig.codec&&"mp4a.6B"!==ee.decoderConfig.codec&&"mp4a.6b"!==ee.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(ee.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(ee.decoderConfig.codec.startsWith("mp3")||ee.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==ee.decoderConfig.codec&&"mp4a.69"!==ee.decoderConfig.codec&&"mp4a.6B"!==ee.decoderConfig.codec&&"mp4a.6b"!==ee.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(ee.decoderConfig.codec.startsWith("opus")){if("opus"!==ee.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(ee.decoderConfig.description&&ee.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(ee.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==ee.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!ee.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(ee.decoderConfig.codec.startsWith("flac")){if("flac"!==ee.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const Qe=42;if(!ee.decoderConfig.description||ee.decoderConfig.description.byteLength<Qe)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(ee.decoderConfig.codec.startsWith("ac-3")||ee.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==ee.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(ee.decoderConfig.codec.startsWith("ec-3")||ee.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==ee.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(ee.decoderConfig.codec.startsWith("dts")){if(!mj.includes(ee.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${mj.join(", ")}.`)}else if((ee.decoderConfig.codec.startsWith("pcm")||ee.decoderConfig.codec.startsWith("ulaw")||ee.decoderConfig.codec.startsWith("alaw"))&&!ij.includes(ee.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${ij.join(", ")}).`);if(null!==Qe&&Sj(ee.decoderConfig.codec)!==Qe)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${ee.decoderConfig.codec}\' does not fit to the track codec \'${Qe}\'.`)},Tj=ee=>{if(!ee)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof ee)throw new TypeError("Subtitle metadata must be an object.");if(!ee.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof ee.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof ee.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var Uj;!function(ee){ee[ee.FrameCount=1]="FrameCount",ee[ee.FileSize=2]="FileSize",ee[ee.Toc=4]="Toc"}(Uj||(Uj={}));class qj{constructor(ee,Qe,je,le,Me){this.bytes=ee,this.view=Qe,this.offset=je,this.start=le,this.end=Me,this.bufferPos=le-je}static tempFromBytes(ee){return new qj(ee,de(ee),0,0,ee.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(ee){this.bufferPos=ee-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(ee){this.bufferPos+=ee}slice(ee){let Qe=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-ee;if(ee<this.start||ee+Qe>this.end)throw new RangeError("Slicing outside of original slice.");return new qj(this.bytes,this.view,this.offset,ee,ee+Qe)}}const Jj=(ee,Qe)=>{if(ee.filePos<ee.start||ee.filePos+Qe>ee.end)throw new RangeError(`Tried reading [${ee.filePos}, ${ee.filePos+Qe}), but slice is [${ee.start}, ${ee.end}). This is likely an internal error, please report it alongside the file that caused it.`)},Wj=(ee,Qe)=>{Jj(ee,Qe);const je=ee.bytes.subarray(ee.bufferPos,ee.bufferPos+Qe);return ee.bufferPos+=Qe,je};var Cj,yj;!function(ee){ee[ee.Unsynchronisation=128]="Unsynchronisation",ee[ee.ExtendedHeader=64]="ExtendedHeader",ee[ee.ExperimentalIndicator=32]="ExperimentalIndicator",ee[ee.Footer=16]="Footer"}(Cj||(Cj={})),function(ee){ee[ee.ISO_8859_1=0]="ISO_8859_1",ee[ee.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",ee[ee.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",ee[ee.UTF_8=3]="UTF_8"}(yj||(yj={}));class Ij{constructor(ee){this.mutex=new Ze,this.trackTimestampInfo=new WeakMap,this.output=ee}onTrackClose(ee){}validateTimestamp(ee,Qe,je){let le=this.trackTimestampInfo.get(ee);if(le){if(je&&(le.maxTimestampBeforeLastKeyPacket=le.maxTimestamp),null!==le.maxTimestampBeforeLastKeyPacket&&Qe<le.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Qe}s, but largest timestamp is ${le.maxTimestampBeforeLastKeyPacket}s.`);le.maxTimestamp=Math.max(le.maxTimestamp,Qe)}else{if(!je)throw new Error("First packet must be a key packet.");le={maxTimestamp:Qe,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(ee,le)}}}const Hj=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const sj=ee=>{const Qe=Math.floor(ee/36e5),je=Math.floor(ee%36e5/6e4),le=Math.floor(ee%6e4/1e3),Me=ee%1e3;return Qe.toString().padStart(2,"0")+":"+je.toString().padStart(2,"0")+":"+le.toString().padStart(2,"0")+"."+Me.toString().padStart(3,"0")};class bj{constructor(ee){this.writer=ee,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(ee){this.helperView.setUint32(0,ee,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(ee){this.helperView.setUint32(0,Math.floor(ee/2**32),!1),this.helperView.setUint32(4,ee,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(ee){for(let Qe=0;Qe<ee.length;Qe++)this.helperView.setUint8(Qe%8,ee.charCodeAt(Qe)),Qe%8===7&&this.writer.write(this.helper);ee.length%8!==0&&this.writer.write(this.helper.subarray(0,ee.length%8))}writeBox(ee){if(this.offsets.set(ee,this.writer.getPos()),ee.contents&&!ee.children)this.writeBoxHeader(ee,ee.size??ee.contents.byteLength+8),this.writer.write(ee.contents);else{const Qe=this.writer.getPos();if(this.writeBoxHeader(ee,0),ee.contents&&this.writer.write(ee.contents),ee.children)for(const Me of ee.children)Me&&this.writeBox(Me);const je=this.writer.getPos(),le=ee.size??je-Qe;this.writer.seek(Qe),this.writeBoxHeader(ee,le),this.writer.seek(je)}}writeBoxHeader(ee,Qe){this.writeU32(ee.largeSize?1:Qe),this.writeAscii(ee.type),ee.largeSize&&this.writeU64(Qe)}measureBoxHeader(ee){return 8+(ee.largeSize?8:0)}patchBox(ee){const Qe=this.offsets.get(ee);Te(void 0!==Qe);const je=this.writer.getPos();this.writer.seek(Qe),this.writeBox(ee),this.writer.seek(je)}measureBox(ee){if(ee.contents&&!ee.children){return this.measureBoxHeader(ee)+ee.contents.byteLength}{let Qe=this.measureBoxHeader(ee);if(ee.contents&&(Qe+=ee.contents.byteLength),ee.children)for(const je of ee.children)je&&(Qe+=this.measureBox(je));return Qe}}}const dj=new Uint8Array(8),kj=new DataView(dj.buffer),Oj=ee=>[(ee%256+256)%256],Xj=ee=>(kj.setUint16(0,ee,!1),[dj[0],dj[1]]),xj=ee=>(kj.setInt16(0,ee,!1),[dj[0],dj[1]]),Ej=ee=>(kj.setUint32(0,ee,!1),[dj[1],dj[2],dj[3]]),Vj=ee=>(kj.setUint32(0,ee,!1),[dj[0],dj[1],dj[2],dj[3]]),uj=ee=>(kj.setInt32(0,ee,!1),[dj[0],dj[1],dj[2],dj[3]]),Zj=ee=>(kj.setUint32(0,Math.floor(ee/2**32),!1),kj.setUint32(4,ee,!1),[dj[0],dj[1],dj[2],dj[3],dj[4],dj[5],dj[6],dj[7]]),Dj=ee=>(kj.setInt32(0,Math.floor(ee/2**32),!1),kj.setUint32(4,ee,!1),[dj[0],dj[1],dj[2],dj[3],dj[4],dj[5],dj[6],dj[7]]),el=ee=>(kj.setInt16(0,256*ee,!1),[dj[0],dj[1]]),Ql=ee=>(kj.setInt32(0,65536*ee,!1),[dj[0],dj[1],dj[2],dj[3]]),jl=ee=>(kj.setInt32(0,2**30*ee,!1),[dj[0],dj[1],dj[2],dj[3]]),ll=(ee,Qe)=>{const je=[];let le=ee;do{let ee=127&le;le>>=7,je.length>0&&(ee|=128),je.push(ee),void 0!==Qe&&Qe--}while(le>0||Qe);return je.reverse()},Ml=function(ee){let Qe=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const je=Array(ee.length).fill(null).map(((Qe,je)=>ee.charCodeAt(je)));return Qe&&je.push(0),je},al=ee=>[Ql(ee[0]),Ql(ee[1]),jl(ee[2]),Ql(ee[3]),Ql(ee[4]),jl(ee[5]),Ql(ee[6]),Ql(ee[7]),jl(ee[8])],Rl=(ee,Qe,je)=>({type:ee,contents:Qe&&new Uint8Array(Qe.flat(10)),children:je}),nl=(ee,Qe,je,le,Me)=>Rl(ee,[Oj(Qe),Ej(je),le??[]],Me),Yl=()=>Rl("styp",[Ml("iso5"),Vj(0),Ml("iso5"),Ml("iso6"),Ml("mp41"),Ml("cmfc"),Ml("dash")]),rl=(ee,Qe)=>{const je=Math.max(0,ee.minWrittenTimestamp);let le=Math.max(0,ee.maxWrittenEndTimestamp-je);return Number.isFinite(le)||(le=0),nl("sidx",1,0,[Vj(1),Vj(IM),Zj(sM(je,IM)),Zj(0),Xj(0),Xj(1),Vj(2147483647&Qe),Vj(sM(le,IM)),Vj(0)])},ol=ee=>({type:"mdat",largeSize:ee}),Kl=ee=>Rl("moov",void 0,[il(ee.creationTime,ee.trackDatas),...ee.trackDatas.map((Qe=>Al(Qe,ee.creationTime))),ee.isFragmented?eM(ee.trackDatas):null,wM(ee)]),il=(ee,Qe)=>{const je=Math.max(0,...Qe.map((ee=>Math.max(0,sM(bM(ee),IM)+sM(ee.startTimestampOffset??0,IM))))),le=Math.max(0,...Qe.map((ee=>ee.track.id)))+1,Me=!Ie(ee)||!Ie(je),ae=Me?Zj:Vj;return nl("mvhd",+Me,0,[ae(ee),ae(ee),Vj(IM),ae(je),Ql(1),el(1),Array(10).fill(0),al(qe),Array(24).fill(0),Vj(le)])},Al=(ee,Qe)=>{const je=HM(ee),le=null!==ee.startTimestampOffset&&0!==ee.startTimestampOffset;return Rl("trak",void 0,[wl(ee,Qe),le?fl(ee):null,Nl(ee,Qe),void 0!==je.name?Rl("udta",void 0,[Rl("name",[...Oe.encode(je.name)])]):null])},wl=(ee,Qe)=>{const je=Math.max(0,sM(bM(ee),IM)+sM(ee.startTimestampOffset??0,IM)),le=!Ie(Qe)||!Ie(je),Me=le?Zj:Vj;let ae;if("video"===ee.type&&ee.track.metadata.transformationMatrix)ae=ee.track.metadata.transformationMatrix;else if("video"===ee.type){const{rotation:Qe,flip:je}=ee.track.metadata;ae=((ee,Qe,je)=>{const[le,Me,,ae,Re]=ee,ne=Math.abs(le)*Qe+Math.abs(ae)*je,Ye=Math.abs(Me)*Qe+Math.abs(Re)*je;return Ce(Ce(We(-Qe/2,-je/2),ee),We(ne/2,Ye/2))})(Ce(Je(Qe??0),[je?-1:1,0,0,0,1,0,0,0,1]),ee.info.width,ee.info.height)}else ae=qe;let Re=2;!1!==ee.track.metadata.disposition?.default&&(Re|=1);const ne="video"===ee.type?0:"audio"===ee.type?1:"subtitle"===ee.type?2:eQ(ee);return nl("tkhd",+le,Re,[Me(Qe),Me(Qe),Vj(ee.track.id),Vj(0),Me(je),Array(8).fill(0),Xj(0),Xj(ne),el("audio"===ee.type?1:0),Xj(0),al(ae),Ql("video"===ee.type?ee.info.width:0),Ql("video"===ee.type?ee.info.height:0)])},fl=ee=>{const Qe=ee.startTimestampOffset;if(Te(null!==Qe),Qe>0){const je=sM(Qe,IM),le=sM(bM(ee),IM),Me=!Ie(je)||!Ie(le),ae=Me?Zj:Vj,Re=Me?Dj:uj;return Rl("edts",void 0,[nl("elst",Me?1:0,0,[Vj(2),ae(je),Re(-1),Ql(1),ae(le),Re(0),Ql(1)])])}{const le=sM(-Qe,ee.timescale),Me=Math.max(0,sM(bM(ee),IM)+sM(Qe,IM)),ae=!((je=le)>=-(2**31)&&je<2**31)||!Ie(Me),Re=ae?Zj:Vj,ne=ae?Dj:uj;return Rl("edts",void 0,[nl("elst",ae?1:0,0,[Vj(1),Re(Me),ne(le),Ql(1)])])}var je},Nl=(ee,Qe)=>Rl("mdia",void 0,[Pl(ee,Qe),cl(!0,ml[ee.type],pl[ee.type]),vl(ee)]),Pl=(ee,Qe)=>{const je=sM(bM(ee),ee.timescale),le=!Ie(Qe)||!Ie(je),Me=le?Zj:Vj;return nl("mdhd",+le,0,[Me(Qe),Me(Qe),Vj(ee.timescale),Me(je),Xj(BM(ee.track.metadata.languageCode??jQ)),Xj(0)])},ml={video:"vide",audio:"soun",subtitle:"text"},pl={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},cl=function(ee,Qe,je){let le=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return nl("hdlr",0,0,[ee?Ml("mhlr"):Vj(0),Ml(Qe),Ml(le),Vj(0),Vj(0),Ml(je,!0)])},vl=ee=>Rl("minf",void 0,[Sl[ee.type](),hl(),gl(ee)]),Sl={video:()=>nl("vmhd",0,1,[Xj(0),Xj(0),Xj(0),Xj(0)]),audio:()=>nl("smhd",0,0,[Xj(0),Xj(0)]),subtitle:()=>nl("nmhd",0,0)},hl=()=>Rl("dinf",void 0,[Gl()]),Gl=()=>nl("dref",0,0,[Vj(1)],[Fl()]),Fl=()=>nl("url ",0,1),gl=ee=>{const Qe=ee.compositionTimeOffsetTable.length>1||ee.compositionTimeOffsetTable.some((ee=>0!==ee.sampleCompositionTimeOffset));return Rl("stbl",void 0,[tl(ee),Xl(ee),Qe?Zl(ee):null,Qe?Dl(ee):null,El(ee),Vl(ee),ul(ee),xl(ee)])},tl=ee=>{let Qe;if("video"===ee.type)Qe=Bl(SM(ee.track.source._codec,ee.info.decoderConfig.codec),ee);else if("audio"===ee.type){const je=GM(ee.track.source._codec,ee.info.decoderConfig.codec,ee.muxer.isQuickTime);Te(je),Qe=ql(je,ee)}else"subtitle"===ee.type&&(Qe=Ol(gM[ee.track.source._codec],ee));return Te(Qe),nl("stsd",0,0,[Vj(1)],[Qe])},Bl=(ee,Qe)=>Rl(ee,[Array(6).fill(0),Xj(1),Xj(0),Xj(0),Array(12).fill(0),Xj(Qe.info.width),Xj(Qe.info.height),Vj(4718592),Vj(4718592),Vj(0),Xj(1),Oj(18),Ml(tQ),Array(13).fill(0),Xj(Qe.info.hasAlphaChannel?32:24),xj(65535)],[hM[Qe.track.source._codec]?.(Qe)??null,Ll(Qe),Ve(Qe.info.decoderConfig.colorSpace)?null:Tl(Qe),zl(Qe)]),zl=ee=>0===ee.avgBitrate&&0===ee.maxBitrate?null:Rl("btrt",[Vj(0),Vj(ee.maxBitrate),Vj(ee.avgBitrate)]),Ll=ee=>ee.info.pixelAspectRatio.num===ee.info.pixelAspectRatio.den?null:Rl("pasp",[Vj(ee.info.pixelAspectRatio.num),Vj(ee.info.pixelAspectRatio.den)]),Tl=ee=>{const Qe=ee.info.decoderConfig.colorSpace;return Rl("colr",[Ml(ee.muxer.isQuickTime?"nclc":"nclx"),Xj(null!=Qe?.primaries?Xe[Qe.primaries]:2),Xj(null!=Qe?.transfer?xe[Qe.transfer]:2),Xj(null!=Qe?.matrix?Ee[Qe.matrix]:2),ee.muxer.isQuickTime?[]:Oj((Qe?.fullRange?1:0)<<7)])},Ul=ee=>{if(!ee.info.decoderConfig)return null;const Qe=ee.info.decoderConfig,je=Qe.codec.split("."),le=Number(je[1]),Me=Number(je[2]),ae=(Number(je[3])<<4)+((je[4]?Number(je[4]):1)<<1)+(je[8]?Number(je[8]):Number(Qe.colorSpace?.fullRange??0)),Re=je[5]?Number(je[5]):Qe.colorSpace?.primaries?Xe[Qe.colorSpace.primaries]:1,ne=je[6]?Number(je[6]):Qe.colorSpace?.transfer?xe[Qe.colorSpace.transfer]:1,Ye=je[7]?Number(je[7]):Qe.colorSpace?.matrix?Ee[Qe.colorSpace.matrix]:1;return nl("vpcC",1,0,[Oj(le),Oj(Me),Oj(ae),Oj(Re),Oj(ne),Oj(Ye),Xj(0)])},ql=(ee,Qe)=>{let je,le=0,Me=16;const ae=ij.includes(Qe.track.source._codec);if(ae){const ee=Qe.track.source._codec,{sampleSize:je}=vj(ee);Me=8*je,Me>16&&(le=1)}if(Qe.muxer.isQuickTime&&(le=1),0===le)je=[Array(6).fill(0),Xj(1),Xj(le),Xj(0),Vj(0),Xj(Qe.info.numberOfChannels),Xj(Me),Xj(0),Xj(0),Xj(Qe.info.sampleRate<65536?Qe.info.sampleRate:0),Xj(0)];else{const ee=ae?0:-2;je=[Array(6).fill(0),Xj(1),Xj(le),Xj(0),Vj(0),Xj(Qe.info.numberOfChannels),Xj(Math.min(Me,16)),xj(ee),Xj(0),Xj(Qe.info.sampleRate<65536?Qe.info.sampleRate:0),Xj(0),ae?[Vj(1),Vj(Me/8),Vj(Qe.info.numberOfChannels*Me/8)]:[Vj(0),Vj(0),Vj(0)],Vj(2)]}return Rl(ee,je,[FM(Qe.track.source._codec,Qe.muxer.isQuickTime)?.(Qe)??null,zl(Qe)])},Jl=ee=>{let Qe;switch(ee.track.source._codec){case"aac":Qe=64;break;case"mp3":Qe=107;break;case"vorbis":Qe=221;break;default:throw new Error(`Unhandled audio codec: ${ee.track.source._codec}`)}let je=[...Oj(Qe),...Oj(21),...Ej(0),...Vj(ee.maxBitrate),...Vj(ee.avgBitrate)];if(ee.info.decoderConfig.description){const Qe=be(ee.info.decoderConfig.description);je=[...je,...Oj(5),...ll(Qe.byteLength),...Qe]}return je=[...Xj(1),...Oj(0),...Oj(4),...ll(je.length),...je,...Oj(6),...Oj(1),...Oj(2)],je=[...Oj(3),...ll(je.length),...je],nl("esds",0,0,je)},Wl=ee=>Rl("wave",void 0,[Cl(ee),yl(ee),Rl("\\0\\0\\0\\0")]),Cl=ee=>Rl("frma",[Ml(GM(ee.track.source._codec,ee.info.decoderConfig.codec,ee.muxer.isQuickTime))]),yl=ee=>{const{littleEndian:Qe}=vj(ee.track.source._codec);return Rl("enda",[Xj(+Qe)])},Il=ee=>{let Qe=ee.info.numberOfChannels,je=3840,le=ee.info.sampleRate,Me=0,ae=0,Re=new Uint8Array(0);const ne=ee.info.decoderConfig?.description;if(ne){Te(ne.byteLength>=18);const ee=be(ne),Ye=VQ(ee);Qe=Ye.outputChannelCount,je=Ye.preSkip,le=Ye.inputSampleRate,Me=Ye.outputGain,ae=Ye.channelMappingFamily,Ye.channelMappingTable&&(Re=Ye.channelMappingTable)}return Rl("dOps",[Oj(0),Oj(Qe),Xj(je),Vj(le),xj(Me),Oj(ae),...Re])},Hl=ee=>{const Qe=ee.info.decoderConfig?.description;Te(Qe);const je=be(Qe);return nl("dfLa",0,0,[...je.subarray(4)])},sl=ee=>{const{littleEndian:Qe,sampleSize:je}=vj(ee.track.source._codec);return nl("pcmC",0,0,[Oj(+Qe),Oj(8*je)])},bl=ee=>{Te(ee.info.primingPacket);const Qe=(ee=>{if(ee.length<7)return null;if(11!==ee[0]||119!==ee[1])return null;const Qe=new NQ(ee);Qe.skipBits(16),Qe.skipBits(16);const je=Qe.readBits(2);if(3===je)return null;const le=Qe.readBits(6),Me=Qe.readBits(5);if(Me>8)return null;const ae=Qe.readBits(3),Re=Qe.readBits(3);return 0!==(1&Re)&&1!==Re&&Qe.skipBits(2),0!==(4&Re)&&Qe.skipBits(2),2===Re&&Qe.skipBits(2),{fscod:je,bsid:Me,bsmod:ae,acmod:Re,lfeon:Qe.readBits(1),bitRateCode:Math.floor(le/2)}})(ee.info.primingPacket.data);if(!Qe)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const je=new Uint8Array(3),le=new NQ(je);return le.writeBits(2,Qe.fscod),le.writeBits(5,Qe.bsid),le.writeBits(3,Qe.bsmod),le.writeBits(3,Qe.acmod),le.writeBits(1,Qe.lfeon),le.writeBits(5,Qe.bitRateCode),le.writeBits(5,0),Rl("dac3",[...je])},dl=ee=>{Te(ee.info.primingPacket);const Qe=(ee=>{if(ee.length<6)return null;if(11!==ee[0]||119!==ee[1])return null;const Qe=new NQ(ee);Qe.skipBits(16);const je=Qe.readBits(2);if(Qe.skipBits(3),0!==je&&2!==je)return null;const le=Qe.readBits(11),Me=Qe.readBits(2);let ae,Re=0;3===Me?(Re=Qe.readBits(2),ae=3):ae=Qe.readBits(2);const ne=Qe.readBits(3),Ye=Qe.readBits(1),re=Qe.readBits(5);if(re<11||re>16)return null;const oe=ZQ[ae];let Ke;return Ke=Me<3?FQ[Me]/1e3:gQ[Re]/1e3,{dataRate:Math.round((le+1)*Ke/(16*oe)),substreams:[{fscod:Me,fscod2:Re,bsid:re,bsmod:0,acmod:ne,lfeon:Ye,numDepSub:0,chanLoc:0}]}})(ee.info.primingPacket.data);if(!Qe)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let je=16;for(const Re of Qe.substreams)je+=23,Re.numDepSub>0?je+=9:je+=1;const le=Math.ceil(je/8),Me=new Uint8Array(le),ae=new NQ(Me);ae.writeBits(13,Qe.dataRate),ae.writeBits(3,Qe.substreams.length-1);for(const Re of Qe.substreams)ae.writeBits(2,Re.fscod),ae.writeBits(5,Re.bsid),ae.writeBits(1,0),ae.writeBits(1,0),ae.writeBits(3,Re.bsmod),ae.writeBits(3,Re.acmod),ae.writeBits(1,Re.lfeon),ae.writeBits(3,0),ae.writeBits(4,Re.numDepSub),Re.numDepSub>0?ae.writeBits(9,Re.chanLoc):ae.writeBits(1,0);return Rl("dec3",[...Me])},kl=ee=>{Te(ee.info.primingPacket);const Qe=nj(ee.info.primingPacket.data);if(!Qe)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Rl("ddts",[...oj(Qe)])},Ol=(ee,Qe)=>Rl(ee,[Array(6).fill(0),Xj(1)],[tM[Qe.track.source._codec](Qe),zl(Qe)]),Xl=ee=>nl("stts",0,0,[Vj(ee.timeToSampleTable.length),ee.timeToSampleTable.map((ee=>[Vj(ee.sampleCount),Vj(ee.sampleDelta)]))]),xl=ee=>{if(ee.samples.every((ee=>"key"===ee.type)))return null;const Qe=[...ee.samples.entries()].filter((ee=>{let[,Qe]=ee;return"key"===Qe.type}));return nl("stss",0,0,[Vj(Qe.length),Qe.map((ee=>{let[Qe]=ee;return Vj(Qe+1)}))])},El=ee=>nl("stsc",0,0,[Vj(ee.compactlyCodedChunkTable.length),ee.compactlyCodedChunkTable.map((ee=>[Vj(ee.firstChunk),Vj(ee.samplesPerChunk),Vj(1)]))]),Vl=ee=>{if("audio"===ee.type&&ee.info.requiresPcmTransformation){const{sampleSize:Qe}=vj(ee.track.source._codec);return nl("stsz",0,0,[Vj(Qe*ee.info.numberOfChannels),Vj(ee.samples.reduce(((Qe,je)=>Qe+sM(je.duration,ee.timescale)),0))])}return nl("stsz",0,0,[Vj(0),Vj(ee.samples.length),ee.samples.map((ee=>Vj(ee.size)))])},ul=ee=>ee.finalizedChunks.length>0&&ye(ee.finalizedChunks).offset>=2**32?nl("co64",0,0,[Vj(ee.finalizedChunks.length),ee.finalizedChunks.map((ee=>Zj(ee.offset)))]):nl("stco",0,0,[Vj(ee.finalizedChunks.length),ee.finalizedChunks.map((ee=>Vj(ee.offset)))]),Zl=ee=>nl("ctts",1,0,[Vj(ee.compositionTimeOffsetTable.length),ee.compositionTimeOffsetTable.map((ee=>[Vj(ee.sampleCount),uj(ee.sampleCompositionTimeOffset)]))]),Dl=ee=>{let Qe=1/0,je=-1/0,le=1/0,Me=-1/0;Te(ee.compositionTimeOffsetTable.length>0),Te(ee.samples.length>0);for(let Re=0;Re<ee.compositionTimeOffsetTable.length;Re++){const le=ee.compositionTimeOffsetTable[Re];Qe=Math.min(Qe,le.sampleCompositionTimeOffset),je=Math.max(je,le.sampleCompositionTimeOffset)}for(let Re=0;Re<ee.samples.length;Re++){const Qe=ee.samples[Re];le=Math.min(le,sM(Qe.timestamp,ee.timescale)),Me=Math.max(Me,sM(Qe.timestamp+Qe.duration,ee.timescale))}const ae=Math.max(-Qe,0);return Me>=2**31?null:nl("cslg",0,0,[uj(ae),uj(Qe),uj(je),uj(le),uj(Me)])},eM=ee=>Rl("mvex",void 0,ee.map(QM)),QM=ee=>nl("trex",0,0,[Vj(ee.track.id),Vj(1),Vj(0),Vj(0),Vj(0)]),jM=(ee,Qe)=>Rl("moof",void 0,[lM(ee),...Qe.map(aM)]),lM=ee=>nl("mfhd",0,0,[Vj(ee)]),MM=ee=>{let Qe=0,je=0;const le="delta"===ee.type;return je|=+le,Qe|=le?1:2,Qe<<24|je<<16},aM=ee=>Rl("traf",void 0,[RM(ee),nM(ee),YM(ee)]),RM=ee=>{Te(ee.currentChunk);let Qe=0;Qe|=8,Qe|=16,Qe|=32,Qe|=131072;const je=ee.currentChunk.samples[1]??ee.currentChunk.samples[0],le={duration:je.timescaleUnitsToNextSample,size:je.size,flags:MM(je)};return nl("tfhd",0,131128,[Vj(ee.track.id),Vj(le.duration),Vj(le.size),Vj(le.flags)])},nM=ee=>(Te(ee.currentChunk),nl("tfdt",1,0,[Zj(sM(ee.currentChunk.startTimestamp,ee.timescale))])),YM=ee=>{Te(ee.currentChunk);const Qe=ee.currentChunk.samples.map((ee=>ee.timescaleUnitsToNextSample)),je=ee.currentChunk.samples.map((ee=>ee.size)),le=ee.currentChunk.samples.map(MM),Me=ee.currentChunk.samples.map((Qe=>sM(Qe.timestamp-Qe.decodeTimestamp,ee.timescale))),ae=new Set(Qe),Re=new Set(je),ne=new Set(le),Ye=new Set(Me),re=2===ne.size&&le[0]!==le[1],oe=ae.size>1,Ke=Re.size>1,ie=!re&&ne.size>1,Ae=Ye.size>1||[...Ye].some((ee=>0!==ee));let we=0;return we|=1,we|=4*+re,we|=256*+oe,we|=512*+Ke,we|=1024*+ie,we|=2048*+Ae,nl("trun",1,we,[Vj(ee.currentChunk.samples.length),Vj(ee.currentChunk.offset-ee.currentChunk.moofOffset||0),re?Vj(le[0]):[],ee.currentChunk.samples.map(((ee,ae)=>[oe?Vj(Qe[ae]):[],Ke?Vj(je[ae]):[],ie?Vj(le[ae]):[],Ae?uj(Me[ae]):[]]))])},rM=ee=>nl("tfra",1,0,[Vj(ee.track.id),Vj(63),Vj(ee.finalizedChunks.length),ee.finalizedChunks.map((Qe=>[Zj(sM(Qe.samples[0].timestamp,ee.timescale)),Zj(Qe.moofOffset),Vj(Qe.trafIndex+1),Vj(1),Vj(1)]))]),oM=()=>nl("mfro",0,0,[Vj(0)]),KM=()=>Rl("vtte"),iM=(ee,Qe,je,le,Me)=>Rl("vttc",void 0,[null!==Me?Rl("vsid",[uj(Me)]):null,null!==je?Rl("iden",[...Oe.encode(je)]):null,null!==Qe?Rl("ctim",[...Oe.encode(sj(Qe))]):null,null!==le?Rl("sttg",[...Oe.encode(le)]):null,Rl("payl",[...Oe.encode(ee)])]),AM=ee=>Rl("vtta",[...Oe.encode(ee)]),wM=ee=>{const Qe=[],je=ee.format._options.metadataFormat??"auto",le=ee.output._metadataTags;if("mdir"===je||"auto"===je&&!ee.isQuickTime){const ee=pM(le);ee&&Qe.push(ee)}else if("mdta"===je){const ee=cM(le);ee&&Qe.push(ee)}else("udta"===je||"auto"===je&&ee.isQuickTime)&&fM(Qe,ee.output._metadataTags);return 0===Qe.length?null:Rl("udta",void 0,Qe)},fM=(ee,Qe)=>{for(const{key:je,value:le}of YQ(Qe))switch(je){case"title":ee.push(NM("\\xa9nam",le));break;case"description":ee.push(NM("\\xa9des",le));break;case"artist":ee.push(NM("\\xa9ART",le));break;case"album":ee.push(NM("\\xa9alb",le));break;case"albumArtist":ee.push(NM("albr",le));break;case"genre":ee.push(NM("\\xa9gen",le));break;case"date":ee.push(NM("\\xa9day",le.toISOString().slice(0,10)));break;case"comment":ee.push(NM("\\xa9cmt",le));break;case"lyrics":ee.push(NM("\\xa9lyr",le));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:eQ(je)}if(Qe.raw)for(const je in Qe.raw){const le=Qe.raw[je];null==le||4!==je.length||ee.some((ee=>ee.type===je))||("string"===typeof le?ee.push(NM(je,le)):le instanceof Uint8Array&&ee.push(Rl(je,Array.from(le))))}},NM=(ee,Qe)=>{const je=Oe.encode(Qe);return Rl(ee,[Xj(je.length),Xj(BM("und")),Array.from(je)])},PM={"image/jpeg":13,"image/png":14,"image/bmp":27},mM=(ee,Qe)=>{const je=[];for(const{key:le,value:Me}of YQ(ee))switch(le){case"title":je.push({key:Qe?"title":"\\xa9nam",value:vM(Me)});break;case"description":je.push({key:Qe?"description":"\\xa9des",value:vM(Me)});break;case"artist":je.push({key:Qe?"artist":"\\xa9ART",value:vM(Me)});break;case"album":je.push({key:Qe?"album":"\\xa9alb",value:vM(Me)});break;case"albumArtist":je.push({key:Qe?"album_artist":"aART",value:vM(Me)});break;case"comment":je.push({key:Qe?"comment":"\\xa9cmt",value:vM(Me)});break;case"genre":je.push({key:Qe?"genre":"\\xa9gen",value:vM(Me)});break;case"beatsPerMinute":Qe||je.push({key:"tmpo",value:Rl("data",[Vj(21),Vj(0),Xj(Me)])});break;case"lyrics":je.push({key:Qe?"lyrics":"\\xa9lyr",value:vM(Me)});break;case"date":je.push({key:Qe?"date":"\\xa9day",value:vM(Me.toISOString().slice(0,10))});break;case"images":for(const ee of Me)"coverFront"===ee.kind&&je.push({key:"covr",value:Rl("data",[Vj(PM[ee.mimeType]??0),Vj(0),Array.from(ee.data)])});break;case"trackNumber":if(Qe){const Qe=void 0!==ee.tracksTotal?`${Me}/${ee.tracksTotal}`:Me.toString();je.push({key:"track",value:vM(Qe)})}else je.push({key:"trkn",value:Rl("data",[Vj(0),Vj(0),Xj(0),Xj(Me),Xj(ee.tracksTotal??0),Xj(0)])});break;case"discNumber":Qe||je.push({key:"disc",value:Rl("data",[Vj(0),Vj(0),Xj(0),Xj(Me),Xj(ee.discsTotal??0),Xj(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:eQ(le)}if(ee.raw)for(const le in ee.raw){const Me=ee.raw[le];null==Me||!Qe&&4!==le.length||je.some((ee=>ee.key===le))||("string"===typeof Me?je.push({key:le,value:vM(Me)}):Me instanceof Uint8Array?je.push({key:le,value:Rl("data",[Vj(0),Vj(0),Array.from(Me)])}):Me instanceof wQ&&je.push({key:le,value:Rl("data",[Vj(PM[Me.mimeType]??0),Vj(0),Array.from(Me.data)])}))}return je},pM=ee=>{const Qe=mM(ee,!1);return 0===Qe.length?null:nl("meta",0,0,void 0,[cl(!1,"mdir","","appl"),Rl("ilst",void 0,Qe.map((ee=>Rl(ee.key,void 0,[ee.value]))))])},cM=ee=>{const Qe=mM(ee,!0);return 0===Qe.length?null:Rl("meta",void 0,[cl(!1,"mdta",""),nl("keys",0,0,[Vj(Qe.length)],Qe.map((ee=>Rl("mdta",[...Oe.encode(ee.key)])))),Rl("ilst",void 0,Qe.map(((ee,Qe)=>{const je=String.fromCharCode(...Vj(Qe+1));return Rl(je,void 0,[ee.value])})))])},vM=ee=>Rl("data",[Vj(1),Vj(0),...Oe.encode(ee)]),SM=(ee,Qe)=>{switch(ee){case"avc":return Qe.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return Qe}},hM={avc:ee=>ee.info.decoderConfig&&Rl("avcC",[...be(ee.info.decoderConfig.description)]),hevc:ee=>ee.info.decoderConfig&&Rl("hvcC",[...be(ee.info.decoderConfig.description)]),vp8:Ul,vp9:Ul,av1:ee=>Rl("av1C",pj(ee.info.decoderConfig.codec)),prores:null},GM=(ee,Qe,je)=>{switch(ee){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return Qe}if(je)switch(ee){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(ee){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},FM=(ee,Qe)=>{switch(ee){case"aac":case"mp3":case"vorbis":return Jl;case"opus":return Il;case"flac":return Hl;case"ac3":return bl;case"eac3":return dl;case"dts":return kl}if(Qe)switch(ee){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Wl}else switch(ee){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return sl}return null},gM={webvtt:"wvtt"},tM={webvtt:ee=>Rl("vttC",[...Oe.encode(ee.info.config.description)])},BM=ee=>{Te(3===ee.length);let Qe=0;for(let je=0;je<3;je++)Qe<<=5,Qe+=ee.charCodeAt(je)-96;return Qe};class zM{constructor(ee,Qe){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,ee._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=ee,ee._setMonotonicity(Qe),ee._writerAcquired=!0}start(){Te(!this.started),this.target._start(),this.started=!0}write(ee){Te(this.started&&!this.finalized),this.maybeTrackWrites(ee),this.target._write(ee,this.pos),this.pos+=ee.byteLength}seek(ee){this.pos=ee}getPos(){return this.pos}async flush(){return Te(this.started&&!this.finalized),this.target._flush()}async finalize(){Te(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(ee){if(!this.trackedWrites)return;let Qe=this.getPos();if(Qe<this.trackedStart){if(Qe+ee.byteLength<=this.trackedStart)return;ee=ee.subarray(this.trackedStart-Qe),Qe=0}const je=Qe+ee.byteLength-this.trackedStart;let le=this.trackedWrites.byteLength;for(;le<je;)le*=2;if(le!==this.trackedWrites.byteLength){const ee=new Uint8Array(le);ee.set(this.trackedWrites,0),this.trackedWrites=ee}this.trackedWrites.set(ee,Qe-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,Qe+ee.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const ee={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,ee}}je(15);class LM extends iQ{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(ee){!1!==this._monotonicity&&(this._monotonicity=ee)}_dispatchWrite(ee,Qe){this.onwrite?.(ee,Qe),this._emit("write",{start:ee,end:Qe})}slice(ee){if(!Number.isInteger(ee)||ee<0)throw new TypeError("offset must be a non-negative integer.");return new WM(this,ee)}}const TM=65536,UM=2**32;class qM extends LM{constructor(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!ee||"object"!==typeof ee)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==ee.onFinalize&&"function"!==typeof ee.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=ee,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(TM,{maxByteLength:UM})}catch{this._buffer=new ArrayBuffer(TM),this._supportsResize=!1}else this._buffer=new ArrayBuffer(TM);this._bytes=new Uint8Array(this._buffer)}_ensureSize(ee){let Qe=this._buffer.byteLength;for(;Qe<ee;)Qe*=2;if(Qe!==this._buffer.byteLength){if(Qe>UM)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(Qe);else{const ee=new ArrayBuffer(Qe),je=new Uint8Array(ee);je.set(this._bytes,0),this._buffer=ee,this._bytes=je}}}_start(){}_write(ee,Qe){this._ensureSize(Qe+ee.byteLength),this._bytes.set(ee,Qe),this._maxPos=Math.max(this._maxPos,Qe+ee.byteLength),this._dispatchWrite(Qe,Qe+ee.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(ee,Qe){return this._bytes.slice(ee,Qe)}}class JM extends LM{_start(){}_write(ee,Qe){this._dispatchWrite(Qe,Qe+ee.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class WM extends LM{constructor(ee,Qe){super(),this._baseTarget=ee,this._offset=Qe}_start(){}_write(ee,Qe){this._baseTarget._write(ee,this._offset+Qe),this._dispatchWrite(Qe,Qe+ee.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(ee){super._setMonotonicity(ee),this._baseTarget._setMonotonicity(ee)}}class CM{constructor(ee,Qe){if(this.rootPath=ee,this.getTarget=Qe,"string"!==typeof ee)throw new TypeError("rootPath must be a string.");if("function"!==typeof Qe)throw new TypeError("getTarget must be a function.")}}const yM=ee=>{const Qe=ee.filePos,je=Wj(ee,9),le=new NQ(je);if(4095!==le.readBits(12))return null;le.skipBits(1);if(0!==le.readBits(2))return null;const Me=le.readBits(1),ae=le.readBits(2)+1,Re=le.readBits(4);if(15===Re)return null;le.skipBits(1);const ne=le.readBits(3);if(0===ne)throw new Error("ADTS frames with channel configuration 0 are not supported.");le.skipBits(1),le.skipBits(1),le.skipBits(1),le.skipBits(1);const Ye=le.readBits(13);le.skipBits(11);const re=le.readBits(2)+1;if(1!==re)throw new Error("ADTS frames with more than one AAC frame are not supported.");let oe=null;return 1===Me?ee.filePos-=2:oe=le.readBits(16),{objectType:ae,samplingFrequencyIndex:Re,channelConfiguration:ne,frameLength:Ye,numberOfAacFrames:re,crcCheck:oe,startPos:Qe}},IM=57600,HM=ee=>{const Qe={},je=ee.track;return void 0!==je.metadata.name&&(Qe.name=je.metadata.name),Qe},sM=function(ee,Qe){const je=ee*Qe;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(je):je},bM=ee=>{if(0===ee.samples.length)return 0;let Qe=1/0,je=-1/0;for(let le=0;le<ee.samples.length;le++){const Me=ee.samples[le];Me.timestamp<Qe&&(Qe=Me.timestamp),Me.timestamp+Me.duration>je&&(je=Me.timestamp+Me.duration)}return Qe===1/0?0:je-Qe};class dM extends Ij{constructor(ee,Qe){super(ee),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new qM,this.auxWriter=new zM(this.auxTarget,!1),this.auxBoxWriter=new bj(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=De(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=Qe,this.formatOptions={...Qe._options},this.isQuickTime=Qe instanceof Aa,this.isCmaf=Qe instanceof ia,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(Qe instanceof ia?1/0:1),this.auxWriter.start()}async start(){const ee=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((ee=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:ee instanceof qM)),this.boxWriter=new bj(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof qM&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const ee=await this.output._getInitTarget(),Qe=new zM(ee,!0);Qe.start(),this.initWriter=Qe,this.initBoxWriter=new bj(Qe)}const Qe=this.output.tracks.some((ee=>ee.isVideoTrack()&&"avc"===ee.source._codec));{const ee=this.initBoxWriter??this.boxWriter;if(Te(ee),this.formatOptions.onFtyp&&ee.writer.startTrackingWrites(),ee.writeBox((ee=>{const Qe=512;return ee.isQuickTime?Rl("ftyp",[Ml("qt  "),Vj(Qe),Ml("qt  ")]):ee.fragmented?ee.cmaf?Rl("ftyp",[Ml("iso5"),Vj(Qe),Ml("iso5"),Ml("iso6"),Ml("mp41"),Ml("cmfc"),Ml("dash")]):Rl("ftyp",[Ml("iso5"),Vj(Qe),Ml("iso5"),Ml("iso6"),Ml("mp41")]):Rl("ftyp",[Ml("isom"),Vj(Qe),Ml("isom"),ee.holdsAvc?Ml("avc1"):[],Ml("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:Qe,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:Qe,start:je}=ee.writer.stopTrackingWrites();this.formatOptions.onFtyp(Qe,je)}this.ftypSize=ee.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const je of this.output.tracks)if(void 0===je.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(Te(this.writer),Te(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=ol(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const je of this.output.tracks)je.isVideoTrack()&&je.metadata.decoderConfig?this.getVideoTrackData(je,je.metadata.primingPacket??null,{decoderConfig:je.metadata.decoderConfig}):je.isAudioTrack()&&je.metadata.decoderConfig&&this.getAudioTrackData(je,je.metadata.primingPacket??null,{decoderConfig:je.metadata.decoderConfig});ee()}allTracksAreKnown(){for(const ee of this.output.tracks)if(!ee.source._closed&&!this.trackDatas.some((Qe=>Qe.track===ee)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const ee=this.trackDatas.map((ee=>{if("video"===ee.type)return ee.info.decoderConfig.codec;if("audio"===ee.type)return ee.info.decoderConfig.codec;return{webvtt:"wvtt"}[ee.track.source._codec]}));return(ee=>{let Qe=(ee.hasVideo?"video/":ee.hasAudio?"audio/":"application/")+(ee.isQuickTime?"quicktime":"mp4");ee.codecStrings.length>0&&(Qe+=`; codecs="${[...new Set(ee.codecStrings)].join(", ")}"`);return Qe})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((ee=>"video"===ee.type)),hasAudio:this.trackDatas.some((ee=>"audio"===ee.type)),codecStrings:ee})}getVideoTrackData(ee,Qe,je){const le=this.trackDatas.find((Qe=>Qe.track===ee));if(le)return le;Bj(je,ee.source._codec),Te(je),Te(je.decoderConfig);const Me={...je.decoderConfig};Te(void 0!==Me.codedWidth),Te(void 0!==Me.codedHeight);let ae=!1;if("avc"!==ee.source._codec||Me.description){if("hevc"===ee.source._codec&&!Me.description){if(!Qe)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const ee=HQ(Qe.data);if(!ee)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");Me.description=(ee=>{const Qe=[];Qe.push(ee.configurationVersion),Qe.push((3&ee.generalProfileSpace)<<6|(1&ee.generalTierFlag)<<5|31&ee.generalProfileIdc),Qe.push(ee.generalProfileCompatibilityFlags>>>24&255),Qe.push(ee.generalProfileCompatibilityFlags>>>16&255),Qe.push(ee.generalProfileCompatibilityFlags>>>8&255),Qe.push(255&ee.generalProfileCompatibilityFlags),Qe.push(...ee.generalConstraintIndicatorFlags),Qe.push(255&ee.generalLevelIdc),Qe.push(240|ee.minSpatialSegmentationIdc>>8&15),Qe.push(255&ee.minSpatialSegmentationIdc),Qe.push(252|3&ee.parallelismType),Qe.push(252|3&ee.chromaFormatIdc),Qe.push(248|7&ee.bitDepthLumaMinus8),Qe.push(248|7&ee.bitDepthChromaMinus8),Qe.push(ee.avgFrameRate>>8&255),Qe.push(255&ee.avgFrameRate),Qe.push((3&ee.constantFrameRate)<<6|(7&ee.numTemporalLayers)<<3|(1&ee.temporalIdNested)<<2|3&ee.lengthSizeMinusOne),Qe.push(255&ee.arrays.length);for(const je of ee.arrays){Qe.push((1&je.arrayCompleteness)<<7|63&je.nalUnitType),Qe.push(je.nalUnits.length>>8&255),Qe.push(255&je.nalUnits.length);for(const ee of je.nalUnits){Qe.push(ee.length>>8&255),Qe.push(255&ee.length);for(let je=0;je<ee.length;je++)Qe.push(ee[je])}}return new Uint8Array(Qe)})(ee),ae=!0}}else{if(!Qe)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const ee=JQ(Qe.data);if(!ee)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");Me.description=(ee=>{const Qe=[];Qe.push(ee.configurationVersion),Qe.push(ee.avcProfileIndication),Qe.push(ee.profileCompatibility),Qe.push(ee.avcLevelIndication),Qe.push(252|3&ee.lengthSizeMinusOne),Qe.push(224|31&ee.sequenceParameterSets.length);for(const je of ee.sequenceParameterSets){const ee=je.byteLength;Qe.push(ee>>8),Qe.push(255&ee);for(let le=0;le<ee;le++)Qe.push(je[le])}Qe.push(ee.pictureParameterSets.length);for(const je of ee.pictureParameterSets){const ee=je.byteLength;Qe.push(ee>>8),Qe.push(255&ee);for(let le=0;le<ee;le++)Qe.push(je[le])}if((100===ee.avcProfileIndication||110===ee.avcProfileIndication||122===ee.avcProfileIndication||144===ee.avcProfileIndication)&&null!==ee.chromaFormat){Te(null!==ee.bitDepthLumaMinus8),Te(null!==ee.bitDepthChromaMinus8),Te(null!==ee.sequenceParameterSetExt),Qe.push(252|3&ee.chromaFormat),Qe.push(248|7&ee.bitDepthLumaMinus8),Qe.push(248|7&ee.bitDepthChromaMinus8),Qe.push(ee.sequenceParameterSetExt.length);for(const je of ee.sequenceParameterSetExt){const ee=je.byteLength;Qe.push(ee>>8),Qe.push(255&ee);for(let le=0;le<ee;le++)Qe.push(je[le])}}return new Uint8Array(Qe)})(ee),ae=!0}const Re=((ee,Qe)=>{const je=ee<0?-1:1;let le=0,Me=1,ae=1,Re=0,ne=ee=Math.abs(ee);for(;;){const ee=Math.floor(ne),Ye=ee*ae+le,re=ee*Re+Me;if(re>Qe)return{num:je*ae,den:Re};if(le=ae,Me=Re,ae=Ye,Re=re,ne=1/(ne-ee),!isFinite(ne))break}return{num:je*ae,den:Re}})(1/(ee.metadata.frameRate??IM),1e6).den,ne=Me.displayAspectWidth,Ye=Me.displayAspectHeight,re=void 0===ne||void 0===Ye?{num:1,den:1}:oQ({num:ne*Me.codedHeight,den:Ye*Me.codedWidth}),oe="ap4h"===Me.codec||"ap4x"===Me.codec,Ke={muxer:this,track:ee,type:"video",info:{width:Me.codedWidth,height:Me.codedHeight,pixelAspectRatio:re,decoderConfig:Me,requiresAnnexBTransformation:ae,hasAlphaChannel:oe},timescale:Re,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ee.source._nominalBitrate??ee.metadata.averageBitrate??0,maxBitrate:ee.source._nominalBitrate??ee.metadata.bitrate??0};return this.trackDatas.push(Ke),this.trackDatas.sort(((ee,Qe)=>ee.track.id-Qe.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Ke}getAudioTrackData(ee,Qe,je){const le=this.trackDatas.find((Qe=>Qe.track===ee));if(le)return le;Lj(je,ee.source._codec),Te(je),Te(je.decoderConfig);const Me={...je.decoderConfig};let ae=!1;if("aac"===ee.source._codec&&!Me.description){if(!Qe)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const ee=yM(qj.tempFromBytes(Qe.data));if(!ee)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const je=PQ[ee.samplingFrequencyIndex],le=mQ[ee.channelConfiguration];if(void 0===je||void 0===le)throw new Error("Invalid ADTS frame header.");Me.description=pQ({objectType:ee.objectType,outputSampleRate:je,outputNumberOfChannels:le}),ae=!0}if(!Qe){if("ac3"===ee.source._codec||"eac3"===ee.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===ee.source._codec)throw new Error("DTS requires a priming packet.")}const Re={muxer:this,track:ee,type:"audio",info:{numberOfChannels:je.decoderConfig.numberOfChannels,sampleRate:je.decoderConfig.sampleRate,decoderConfig:Me,requiresPcmTransformation:!this.isFragmented&&ij.includes(ee.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:ae,primingPacket:Qe},timescale:Me.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ee.source._nominalBitrate??ee.metadata.averageBitrate??0,maxBitrate:ee.source._nominalBitrate??ee.metadata.bitrate??0};return this.trackDatas.push(Re),this.trackDatas.sort(((ee,Qe)=>ee.track.id-Qe.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Re}getSubtitleTrackData(ee,Qe){const je=this.trackDatas.find((Qe=>Qe.track===ee));if(je)return je;Tj(Qe),Te(Qe),Te(Qe.config);const le={muxer:this,track:ee,type:"subtitle",info:{config:Qe.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ee.source._nominalBitrate??ee.metadata.averageBitrate??0,maxBitrate:ee.source._nominalBitrate??ee.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(le),this.trackDatas.sort(((ee,Qe)=>ee.track.id-Qe.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),le}async addEncodedVideoPacket(ee,Qe,je){const le=await this.mutex.acquire();try{const le=this.getVideoTrackData(ee,Qe,je);let Me=Qe.data;if(le.info.requiresAnnexBTransformation){const ee=[...LQ(Me)].map((ee=>Me.subarray(ee.offset,ee.offset+ee.length)));if(0===ee.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");Me=qQ(ee,4)}this.validateTimestamp(le.track,Qe.timestamp,"key"===Qe.type);const ae=this.createSampleForTrack(le,Me,Qe.timestamp,Qe.duration,Qe.type);await this.registerSample(le,ae)}finally{le()}}async addEncodedAudioPacket(ee,Qe,je){const le=await this.mutex.acquire();try{const le=this.getAudioTrackData(ee,Qe,je);let Me=Qe.data;if(le.info.requiresAdtsStripping){const ee=yM(qj.tempFromBytes(Me));if(!ee)throw new Error("Expected ADTS frame, didn\'t get one.");const Qe=null===ee.crcCheck?7:9;Me=Me.subarray(Qe)}this.validateTimestamp(le.track,Qe.timestamp,"key"===Qe.type);let ae=Qe.timestamp,Re=Qe.duration;if(le.info.requiresPcmTransformation){const ee=vj(le.info.decoderConfig.codec).sampleSize*le.info.numberOfChannels;if(Re=Me.byteLength/ee/le.info.sampleRate,null!==le.info.expectedNextPcmPacketTimestamp){const ee=ae-le.info.expectedNextPcmPacketTimestamp;if(ee<.01)ae=le.info.expectedNextPcmPacketTimestamp;else{const Qe=await this.padWithSilence(le,le.info.expectedNextPcmPacketTimestamp,ee);ae=le.info.expectedNextPcmPacketTimestamp+Qe}}le.info.expectedNextPcmPacketTimestamp=ae+Re}const ne=this.createSampleForTrack(le,Me,ae,Re,Qe.type);await this.registerSample(le,ne)}finally{le()}}async padWithSilence(ee,Qe,je){const le=sM(je,ee.timescale);if(je=le/ee.timescale,le>0){const{sampleSize:Me,silentValue:ae}=vj(ee.info.decoderConfig.codec),Re=le*ee.info.numberOfChannels,ne=new Uint8Array(Me*Re).fill(ae),Ye=this.createSampleForTrack(ee,new Uint8Array(ne.buffer),Qe,je,"key");await this.registerSample(ee,Ye)}return je}async addSubtitleCue(ee,Qe,je){const le=await this.mutex.acquire();try{const le=this.getSubtitleTrackData(ee,je);this.validateTimestamp(le.track,Qe.timestamp,!0),"webvtt"===ee.source._codec&&(le.cueQueue.push(Qe),await this.processWebVTTCues(le,Qe.timestamp))}finally{le()}}async processWebVTTCues(ee,Qe){for(;ee.cueQueue.length>0;){ee.lastCueEndTimestamp??=Math.min(0,ee.cueQueue[0].timestamp);const je=new Set([]);for(const Ye of ee.cueQueue)Te(Ye.timestamp<=Qe),Te(ee.lastCueEndTimestamp<=Ye.timestamp+Ye.duration),je.add(Math.max(Ye.timestamp,ee.lastCueEndTimestamp)),je.add(Ye.timestamp+Ye.duration);const le=[...je].sort(((ee,Qe)=>ee-Qe)),Me=le[0],ae=le[1]??Me;if(Qe<ae)break;if(ee.lastCueEndTimestamp<Me){this.auxWriter.seek(0);const Qe=KM();this.auxBoxWriter.writeBox(Qe);const je=this.auxTarget._getSlice(0,this.auxWriter.getPos()),le=this.createSampleForTrack(ee,je,ee.lastCueEndTimestamp,Me-ee.lastCueEndTimestamp,"key");await this.registerSample(ee,le),ee.lastCueEndTimestamp=Me}this.auxWriter.seek(0);for(let Qe=0;Qe<ee.cueQueue.length;Qe++){const je=ee.cueQueue[Qe];if(je.timestamp>=ae)break;Hj.lastIndex=0;const le=Hj.test(je.text),Re=je.timestamp+je.duration;let ne=ee.cueToSourceId.get(je);if(void 0===ne&&ae<Re&&(ne=ee.nextSourceId++,ee.cueToSourceId.set(je,ne)),je.notes){const ee=AM(je.notes);this.auxBoxWriter.writeBox(ee)}const Ye=iM(je.text,le?Me:null,je.identifier??null,je.settings??null,ne??null);this.auxBoxWriter.writeBox(Ye),Re===ae&&ee.cueQueue.splice(Qe--,1)}const Re=this.auxTarget._getSlice(0,this.auxWriter.getPos()),ne=this.createSampleForTrack(ee,Re,Me,ae-Me,"key");await this.registerSample(ee,ne),ee.lastCueEndTimestamp=ae}}createSampleForTrack(ee,Qe,je,le,Me){return{timestamp:je,decodeTimestamp:je,duration:le,data:Qe,size:Qe.byteLength,type:Me,timescaleUnitsToNextSample:sM(le,ee.timescale)}}processTimestamps(ee,Qe){if(0===ee.timestampProcessingQueue.length)return;if("audio"===ee.type&&ee.info.requiresPcmTransformation){Te(!this.isFragmented),ee.startTimestampOffset??=ee.timestampProcessingQueue[0].timestamp;let Qe=0;for(let je=0;je<ee.timestampProcessingQueue.length;je++){const le=ee.timestampProcessingQueue[je];Qe+=sM(le.duration,ee.timescale)}if(0===ee.timeToSampleTable.length)ee.timeToSampleTable.push({sampleCount:Qe,sampleDelta:1});else{ye(ee.timeToSampleTable).sampleCount+=Qe}return void(ee.timestampProcessingQueue.length=0)}const je=ee.timestampProcessingQueue.map((ee=>ee.timestamp)).sort(((ee,Qe)=>ee-Qe));this.isFragmented?ee.startTimestampOffset??=Math.min(je[0],0):ee.startTimestampOffset??=je[0];for(let le=0;le<ee.timestampProcessingQueue.length;le++){const Qe=ee.timestampProcessingQueue[le];Qe.decodeTimestamp=je[le];const Me=sM(Qe.timestamp-Qe.decodeTimestamp,ee.timescale),ae=sM(Qe.duration,ee.timescale);if(null!==ee.lastTimescaleUnits){Te(ee.lastSample);const je=sM(Qe.decodeTimestamp,ee.timescale,!1),le=Math.round(je-ee.lastTimescaleUnits);if(Te(le>=0),ee.lastTimescaleUnits+=le,ee.lastSample.timescaleUnitsToNextSample=le,!this.isFragmented){let Qe=ye(ee.timeToSampleTable);if(Te(Qe),1===Qe.sampleCount){Qe.sampleDelta=le;const je=ee.timeToSampleTable[ee.timeToSampleTable.length-2];je&&je.sampleDelta===le&&(je.sampleCount++,ee.timeToSampleTable.pop(),Qe=je)}else Qe.sampleDelta!==le&&(Qe.sampleCount--,ee.timeToSampleTable.push(Qe={sampleCount:1,sampleDelta:le}));Qe.sampleDelta===ae?Qe.sampleCount++:ee.timeToSampleTable.push({sampleCount:1,sampleDelta:ae});const je=ye(ee.compositionTimeOffsetTable);Te(je),je.sampleCompositionTimeOffset===Me?je.sampleCount++:ee.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Me})}}else ee.lastTimescaleUnits=sM(Qe.decodeTimestamp,ee.timescale,!1),this.isFragmented||(ee.timeToSampleTable.push({sampleCount:1,sampleDelta:ae}),ee.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Me}));ee.lastSample=Qe}if(ee.timestampProcessingQueue.length=0,Te(ee.lastSample),Te(null!==ee.lastTimescaleUnits),void 0!==Qe&&0===ee.lastSample.timescaleUnitsToNextSample){Te("key"===Qe.type);const je=sM(Qe.timestamp,ee.timescale,!1),le=Math.round(je-ee.lastTimescaleUnits);ee.lastSample.timescaleUnitsToNextSample=le}}async registerSample(ee,Qe){"key"===Qe.type&&this.processTimestamps(ee,Qe),ee.timestampProcessingQueue.push(Qe),this.isFragmented?(ee.sampleQueue.push(Qe),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(ee,Qe):await this.addSampleToTrack(ee,Qe)}async addSampleToTrack(ee,Qe){if(!this.isFragmented&&(ee.samples.push(Qe),"reserve"===this.fastStart)){const Qe=ee.track.metadata.maximumPacketCount;if(Te(void 0!==Qe),ee.samples.length>Qe)throw new Error(`Track #${ee.track.id} has already reached the maximum packet count (${Qe}). Either add less packets or increase the maximum packet count.`)}let je=!1;if(ee.currentChunk){ee.currentChunk.startTimestamp=Math.min(ee.currentChunk.startTimestamp,Qe.timestamp);const le=Qe.timestamp-ee.currentChunk.startTimestamp;if(this.isFragmented){const Me=this.trackDatas.every((je=>{if(ee===je)return"key"===Qe.type;const le=je.sampleQueue[0];return le?"key"===le.type:je.closed}));le>=this.minimumFragmentDuration&&Me&&Qe.timestamp>this.maxWrittenTimestamp&&(je=!0,await this.finalizeFragment())}else je=le>=.5}else je=!0;je&&(ee.currentChunk&&await this.finalizeCurrentChunk(ee),ee.currentChunk={startTimestamp:Qe.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),Te(ee.currentChunk),ee.currentChunk.samples.push(Qe),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,Qe.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,Qe.timestamp+Qe.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,Qe.timestamp))}async finalizeCurrentChunk(ee){if(Te(!this.isFragmented),Te(this.writer),!ee.currentChunk)return;ee.finalizedChunks.push(ee.currentChunk),this.finalizedChunks.push(ee.currentChunk);let Qe=ee.currentChunk.samples.length;if("audio"===ee.type&&ee.info.requiresPcmTransformation&&(Qe=ee.currentChunk.samples.reduce(((Qe,je)=>Qe+sM(je.duration,ee.timescale)),0)),0!==ee.compactlyCodedChunkTable.length&&ye(ee.compactlyCodedChunkTable).samplesPerChunk===Qe||ee.compactlyCodedChunkTable.push({firstChunk:ee.finalizedChunks.length,samplesPerChunk:Qe}),"in-memory"!==this.fastStart){ee.currentChunk.offset=this.writer.getPos();for(const Qe of ee.currentChunk.samples)Te(Qe.data),this.writer.write(Qe.data),Qe.data=null;await this.writer.flush()}else ee.currentChunk.offset=0}async interleaveSamples(){let ee=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(Te(this.isFragmented),ee||this.allTracksAreKnown())ee:for(;;){let Qe=null,je=1/0;for(const Me of this.trackDatas){if(!ee&&0===Me.sampleQueue.length&&!Me.closed)break ee;Me.sampleQueue.length>0&&Me.sampleQueue[0].timestamp<je&&(Qe=Me,je=Me.sampleQueue[0].timestamp)}if(!Qe)break;const le=Qe.sampleQueue.shift();await this.addSampleToTrack(Qe,le)}}async finalizeFragment(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(Te(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const ee=this.initBoxWriter??this.boxWriter;Te(ee),this.formatOptions.onMoov&&ee.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const Qe=Kl(this);if(ee.writeBox(Qe),this.formatOptions.onMoov){const{data:Qe,start:je}=ee.writer.stopTrackingWrites();this.formatOptions.onMoov(Qe,je)}if(this.isCmaf){Te(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new bj(this.writer);const ee=this.boxWriter.measureBox(Yl()),Qe=this.boxWriter.measureBox(rl(this,0));this.segmentHeaderSize=ee+Qe,this.writer.seek(this.segmentHeaderSize)}}Te(this.writer),Te(this.boxWriter);const Qe=this.trackDatas.filter((ee=>ee.currentChunk));if(0===Qe.length)return void(ee&&await this.writer.flush());const je=this.nextFragmentNumber++,le=jM(je,Qe),Me=this.writer.getPos(),ae=Me+this.boxWriter.measureBox(le);let Re=ae+8,ne=1/0;for(let ie=0;ie<Qe.length;ie++){const ee=Qe[ie];Te(ee.currentChunk),Te(null!==ee.startTimestampOffset),ee.currentChunk.offset=Re,ee.currentChunk.moofOffset=Me,ee.currentChunk.trafIndex=ie,ee.currentChunk.startTimestamp-=ee.startTimestampOffset;for(const Qe of ee.currentChunk.samples)Re+=Qe.size,Qe.timestamp-=ee.startTimestampOffset,Qe.decodeTimestamp-=ee.startTimestampOffset;ne=Math.min(ne,ee.currentChunk.startTimestamp)}const Ye=Re-ae,re=Ye>=2**32;if(re)for(const ie of Qe)ie.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const oe=jM(je,Qe);if(this.boxWriter.writeBox(oe),this.formatOptions.onMoof){const{data:ee,start:Qe}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(ee,Qe,ne)}Te(this.writer.getPos()===ae),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const Ke=ol(re);Ke.size=Ye,this.boxWriter.writeBox(Ke),this.writer.seek(ae+(re?16:8));for(const ie of Qe)for(const ee of ie.currentChunk.samples)this.writer.write(ee.data),ee.data=null;if(this.formatOptions.onMdat){const{data:ee,start:Qe}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ee,Qe)}for(const ie of Qe)ie.finalizedChunks.push(ie.currentChunk),this.finalizedChunks.push(ie.currentChunk),ie.currentChunk=null;ee&&await this.writer.flush()}async registerSampleFastStartReserve(ee,Qe){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(ee,Qe)):ee.sampleQueue.push(Qe)}async createFastStartReserveMdat(){Te(this.writer),Te(this.boxWriter),this.ensureOneEnabledTrack();const ee=Kl(this),Qe=this.boxWriter.measureBox(ee)+this.computeSampleTableSizeUpperBound()+4096;Te(null!==this.ftypSize),this.writer.seek(this.ftypSize+Qe),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=ol(!0),this.boxWriter.writeBox(this.mdat);for(const je of this.trackDatas){for(const ee of je.sampleQueue)await this.addSampleToTrack(je,ee);je.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){Te("reserve"===this.fastStart);let ee=0;for(const Qe of this.trackDatas){const je=Qe.track.metadata.maximumPacketCount;Te(void 0!==je),ee+=8*Math.ceil(2/3*je),ee+=4*je,ee+=8*Math.ceil(2/3*je),ee+=12*Math.ceil(2/3*je),ee+=4*je,ee+=8*je}return ee}async onTrackClose(ee){const Qe=await this.mutex.acquire(),je=this.trackDatas.find((Qe=>Qe.track===ee));je&&(je.closed=!0,"subtitle"===je.type&&"webvtt"===ee.source._codec&&await this.processWebVTTCues(je,1/0),this.processTimestamps(je)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),Qe()}ensureOneEnabledTrack(){for(const ee of["video","audio","subtitle"]){const Qe=this.trackDatas.filter((Qe=>Qe.type===ee));if(0===Qe.length)continue;if(!Qe.some((ee=>!1!==ee.track.metadata.disposition?.default))){const ee=Qe[0];ee.track.metadata.disposition={...ee.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){Te(this.isFragmented);const ee=await this.mutex.acquire();try{for(const ee of this.trackDatas)"subtitle"===ee.type&&"webvtt"===ee.track.source._codec&&await this.processWebVTTCues(ee,1/0),this.processTimestamps(ee);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{ee()}}async finalize(){const ee=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const je of this.trackDatas)je.closed=!0,"subtitle"===je.type&&"webvtt"===je.track.source._codec&&await this.processWebVTTCues(je,1/0),this.processTimestamps(je);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const je of this.trackDatas){await this.finalizeCurrentChunk(je);const ee=bM(je);if(ee>0){let Qe=0;for(const ee of je.samples)Qe+=ee.size;je.avgBitrate=Math.round(8*Qe/ee)}else je.avgBitrate=0;let Qe=0,le=0,Me=0;for(let ae=0;ae<je.samples.length;ae++){const ee=je.samples[ae];for(le+=ee.size;ee.decodeTimestamp-je.samples[Qe].decodeTimestamp>=1;)le-=je.samples[Qe].size,Qe++;Me=Math.max(Me,le)}if(je.maxBitrate=8*Me,null!==je.startTimestampOffset)for(let ae=0;ae<je.samples.length;ae++){const ee=je.samples[ae];ee.timestamp-=je.startTimestampOffset,ee.decodeTimestamp-=je.startTimestampOffset}}if(Te(this.writer),Te(this.boxWriter),"in-memory"===this.fastStart){let ee;this.mdat=ol(!1);for(let je=0;je<2;je++){const Qe=Kl(this),je=this.boxWriter.measureBox(Qe);ee=this.boxWriter.measureBox(this.mdat);let le=this.writer.getPos()+je+ee;for(const Me of this.finalizedChunks){Me.offset=le;for(const{data:Qe}of Me.samples)Te(Qe),le+=Qe.byteLength,ee+=Qe.byteLength}if(le<2**32)break;ee>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const Qe=Kl(this);if(this.boxWriter.writeBox(Qe),this.formatOptions.onMoov){const{data:ee,start:Qe}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ee,Qe)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=ee,this.boxWriter.writeBox(this.mdat);for(const je of this.finalizedChunks)for(const ee of je.samples)Te(ee.data),this.writer.write(ee.data),ee.data=null;if(this.formatOptions.onMdat){const{data:ee,start:Qe}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ee,Qe)}}else if(this.isFragmented)if(this.isCmaf){const ee=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(Yl()),this.boxWriter.writeBox(rl(this,ee))}else{const ee=this.writer.getPos(),je=(Qe=this.trackDatas,Rl("mfra",void 0,[...Qe.map(rM),oM()]));this.boxWriter.writeBox(je);const le=this.writer.getPos()-ee;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(le)}else{Te(this.mdat);const ee=this.boxWriter.offsets.get(this.mdat);Te(void 0!==ee);const Qe=this.writer.getPos()-ee;if(this.mdat.size=Qe,this.mdat.largeSize=Qe>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:ee,start:Qe}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ee,Qe)}const je=Kl(this);if("reserve"===this.fastStart){Te(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(je);const ee=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:ee})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(je);if(this.formatOptions.onMoov){const{data:ee,start:Qe}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ee,Qe)}}var Qe;ee()}}var kM;!function(ee){ee[ee.EBML=440786851]="EBML",ee[ee.EBMLVersion=17030]="EBMLVersion",ee[ee.EBMLReadVersion=17143]="EBMLReadVersion",ee[ee.EBMLMaxIDLength=17138]="EBMLMaxIDLength",ee[ee.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",ee[ee.DocType=17026]="DocType",ee[ee.DocTypeVersion=17031]="DocTypeVersion",ee[ee.DocTypeReadVersion=17029]="DocTypeReadVersion",ee[ee.Void=236]="Void",ee[ee.Segment=408125543]="Segment",ee[ee.SeekHead=290298740]="SeekHead",ee[ee.Seek=19899]="Seek",ee[ee.SeekID=21419]="SeekID",ee[ee.SeekPosition=21420]="SeekPosition",ee[ee.Duration=17545]="Duration",ee[ee.Info=357149030]="Info",ee[ee.TimestampScale=2807729]="TimestampScale",ee[ee.MuxingApp=19840]="MuxingApp",ee[ee.WritingApp=22337]="WritingApp",ee[ee.Tracks=374648427]="Tracks",ee[ee.TrackEntry=174]="TrackEntry",ee[ee.TrackNumber=215]="TrackNumber",ee[ee.TrackUID=29637]="TrackUID",ee[ee.TrackType=131]="TrackType",ee[ee.FlagEnabled=185]="FlagEnabled",ee[ee.FlagDefault=136]="FlagDefault",ee[ee.FlagForced=21930]="FlagForced",ee[ee.FlagOriginal=21934]="FlagOriginal",ee[ee.FlagHearingImpaired=21931]="FlagHearingImpaired",ee[ee.FlagVisualImpaired=21932]="FlagVisualImpaired",ee[ee.FlagCommentary=21935]="FlagCommentary",ee[ee.FlagLacing=156]="FlagLacing",ee[ee.Name=21358]="Name",ee[ee.Language=2274716]="Language",ee[ee.LanguageBCP47=2274717]="LanguageBCP47",ee[ee.CodecID=134]="CodecID",ee[ee.CodecPrivate=25506]="CodecPrivate",ee[ee.CodecDelay=22186]="CodecDelay",ee[ee.SeekPreRoll=22203]="SeekPreRoll",ee[ee.DefaultDuration=2352003]="DefaultDuration",ee[ee.Video=224]="Video",ee[ee.PixelWidth=176]="PixelWidth",ee[ee.PixelHeight=186]="PixelHeight",ee[ee.DisplayWidth=21680]="DisplayWidth",ee[ee.DisplayHeight=21690]="DisplayHeight",ee[ee.DisplayUnit=21682]="DisplayUnit",ee[ee.AlphaMode=21440]="AlphaMode",ee[ee.Audio=225]="Audio",ee[ee.SamplingFrequency=181]="SamplingFrequency",ee[ee.Channels=159]="Channels",ee[ee.BitDepth=25188]="BitDepth",ee[ee.SimpleBlock=163]="SimpleBlock",ee[ee.BlockGroup=160]="BlockGroup",ee[ee.Block=161]="Block",ee[ee.BlockAdditions=30113]="BlockAdditions",ee[ee.BlockMore=166]="BlockMore",ee[ee.BlockAdditional=165]="BlockAdditional",ee[ee.BlockAddID=238]="BlockAddID",ee[ee.BlockDuration=155]="BlockDuration",ee[ee.ReferenceBlock=251]="ReferenceBlock",ee[ee.Cluster=524531317]="Cluster",ee[ee.Timestamp=231]="Timestamp",ee[ee.Cues=475249515]="Cues",ee[ee.CuePoint=187]="CuePoint",ee[ee.CueTime=179]="CueTime",ee[ee.CueTrackPositions=183]="CueTrackPositions",ee[ee.CueTrack=247]="CueTrack",ee[ee.CueClusterPosition=241]="CueClusterPosition",ee[ee.Colour=21936]="Colour",ee[ee.MatrixCoefficients=21937]="MatrixCoefficients",ee[ee.TransferCharacteristics=21946]="TransferCharacteristics",ee[ee.Primaries=21947]="Primaries",ee[ee.Range=21945]="Range",ee[ee.Projection=30320]="Projection",ee[ee.ProjectionType=30321]="ProjectionType",ee[ee.ProjectionPoseYaw=30323]="ProjectionPoseYaw",ee[ee.ProjectionPosePitch=30324]="ProjectionPosePitch",ee[ee.ProjectionPoseRoll=30325]="ProjectionPoseRoll",ee[ee.Attachments=423732329]="Attachments",ee[ee.AttachedFile=24999]="AttachedFile",ee[ee.FileDescription=18046]="FileDescription",ee[ee.FileName=18030]="FileName",ee[ee.FileMediaType=18016]="FileMediaType",ee[ee.FileData=18012]="FileData",ee[ee.FileUID=18094]="FileUID",ee[ee.Chapters=272869232]="Chapters",ee[ee.Tags=307544935]="Tags",ee[ee.Tag=29555]="Tag",ee[ee.Targets=25536]="Targets",ee[ee.TargetTypeValue=26826]="TargetTypeValue",ee[ee.TargetType=25546]="TargetType",ee[ee.TagTrackUID=25541]="TagTrackUID",ee[ee.TagEditionUID=25545]="TagEditionUID",ee[ee.TagChapterUID=25540]="TagChapterUID",ee[ee.TagAttachmentUID=25542]="TagAttachmentUID",ee[ee.SimpleTag=26568]="SimpleTag",ee[ee.TagName=17827]="TagName",ee[ee.TagLanguage=17530]="TagLanguage",ee[ee.TagString=17543]="TagString",ee[ee.TagBinary=17541]="TagBinary",ee[ee.ContentEncodings=28032]="ContentEncodings",ee[ee.ContentEncoding=25152]="ContentEncoding",ee[ee.ContentEncodingOrder=20529]="ContentEncodingOrder",ee[ee.ContentEncodingScope=20530]="ContentEncodingScope",ee[ee.ContentCompression=20532]="ContentCompression",ee[ee.ContentCompAlgo=16980]="ContentCompAlgo",ee[ee.ContentCompSettings=16981]="ContentCompSettings",ee[ee.ContentEncryption=20533]="ContentEncryption"}(kM||(kM={}));kM.EBML,kM.Segment,kM.SeekHead,kM.Info,kM.Cluster,kM.Tracks,kM.Cues,kM.Attachments,kM.Chapters,kM.Tags;const OM=new Uint32Array(256);for(let Ta=0;Ta<256;Ta++){let ee=Ta<<24;for(let Qe=0;Qe<8;Qe++)ee=2147483648&ee?ee<<1^79764919:ee<<1;OM[Ta]=ee>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const XM=new Uint32Array(256);for(let Ta=0;Ta<256;Ta++){let ee=Ta<<24;for(let Qe=0;Qe<8;Qe++)ee=2147483648&ee?ee<<1^79764919:ee<<1;XM[Ta]=ee>>>0&4294967295}const xM=ee=>{let Qe=4294967295;for(let je=0;je<ee.length;je++){const le=ee[je];Qe=(Qe<<8^XM[Qe>>>24^le])>>>0}return Qe},EM=new Uint8Array(16);{const ee=de(EM);EM[0]=0,ee.setUint16(1,45069,!1),ee.setUint16(3,1,!1),EM[5]=193,EM[6]=0,EM[7]=0,ee.setUint16(8,1,!1),ee.setUint16(10,61440,!1),ee.setUint32(12,xM(EM.subarray(0,12)),!1)}const VM=new Uint8Array(0);class uM{constructor(ee,Qe,je,le){let Me=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,ae=arguments.length>5?arguments[5]:void 0,Re=arguments.length>6?arguments[6]:void 0;if(this.data=ee,this.type=Qe,this.timestamp=je,this.duration=le,this.sequenceNumber=Me,ee===VM&&void 0===ae)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===ae&&(ae=ee.byteLength),!(ee instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==Qe&&"delta"!==Qe)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(je))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(le)||le<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(Me))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(ae)||ae<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==Re&&("object"!==typeof Re||!Re))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==Re?.alpha&&!(Re.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==Re?.alphaByteLength&&(!Number.isInteger(Re.alphaByteLength)||Re.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=ae,this.sideData=Re??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===VM}get microsecondTimestamp(){return Math.trunc(aQ*this.timestamp)}get microsecondDuration(){return Math.trunc(aQ*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:ee,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(ee,Qe){if(!(ee instanceof EncodedVideoChunk||ee instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const je=new Uint8Array(ee.byteLength);return ee.copyTo(je),new uM(je,ee.type,ee.timestamp/1e6,(ee.duration??0)/1e6,void 0,void 0,Qe)}clone(ee){if(void 0!==ee&&("object"!==typeof ee||null===ee))throw new TypeError("options, when provided, must be an object.");if(void 0!==ee?.data&&!(ee.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==ee?.type&&"key"!==ee.type&&"delta"!==ee.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==ee?.timestamp&&!Number.isFinite(ee.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==ee?.duration&&!Number.isFinite(ee.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==ee?.sequenceNumber&&!Number.isFinite(ee.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==ee?.sideData&&("object"!==typeof ee.sideData||null===ee.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new uM(ee?.data??this.data,ee?.type??this.type,ee?.timestamp??this.timestamp,ee?.duration??this.duration,ee?.sequenceNumber??this.sequenceNumber,this.byteLength,ee?.sideData??this.sideData)}}var ZM;!function(ee){ee[ee.PCM=1]="PCM",ee[ee.IEEE_FLOAT=3]="IEEE_FLOAT",ee[ee.ALAW=6]="ALAW",ee[ee.MULAW=7]="MULAW",ee[ee.EXTENSIBLE=65534]="EXTENSIBLE"}(ZM||(ZM={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let DM=-1/0,ea=-1/0,Qa=null;"undefined"!==typeof FinalizationRegistry&&(Qa=new FinalizationRegistry((ee=>{const Qe=performance.now();"video"===ee.type?(Qe-DM>=1e3&&(GQ._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),DM=Qe),"undefined"!==typeof VideoFrame&&ee.data instanceof VideoFrame&&ee.data.close()):(Qe-ea>=1e3&&(GQ._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),ea=Qe),"undefined"!==typeof AudioData&&ee.data instanceof AudioData&&ee.data.close())})));const ja=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(ja);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class la{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(ee){}close(){if(this._closingPromise)return;const ee=this._connectedTrack;if(!ee)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===ee.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==ee.output.state&&"finalized"!==ee.output.state&&ee.output._muxer.onTrackClose(ee)})()}async _flushOrWaitForOngoingClose(ee){return this._closingPromise??=(async()=>{await this._flushAndClose(ee),this._closed=!0})()}}class Ma extends la{constructor(ee){if(super(),!Kj.includes(ee))throw new TypeError(`Invalid video codec \'${ee}\'. Must be one of: ${Kj.join(", ")}.`);this._codec=ee}}const aa=(ee,Qe)=>{if(ee.metadata.hasOnlyKeyPackets&&"key"!==Qe.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class Ra extends Ma{constructor(ee){super(ee)}add(ee,Qe){if(!(ee instanceof uM))throw new TypeError("packet must be an EncodedPacket.");if(ee.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==Qe&&(!Qe||"object"!==typeof Qe))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),aa(this._connectedTrack,ee),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,ee,Qe)}}class na extends la{constructor(ee){if(super(),!wj.includes(ee))throw new TypeError(`Invalid audio codec \'${ee}\'. Must be one of: ${wj.join(", ")}.`);this._codec=ee}}class Ya extends la{constructor(ee){if(super(),!fj.includes(ee))throw new TypeError(`Invalid subtitle codec \'${ee}\'. Must be one of: ${fj.join(", ")}.`);this._codec=ee}}class ra{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((ee=>Kj.includes(ee)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((ee=>wj.includes(ee)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((ee=>fj.includes(ee)))}_codecUnsupportedHint(ee){return""}_isFragmentedIsobmff(){return!1}}class oa extends ra{constructor(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!ee||"object"!==typeof ee)throw new TypeError("options must be an object.");if(void 0!==ee.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(ee.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==ee.minimumFragmentDuration&&(!rQ(ee.minimumFragmentDuration)||ee.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==ee.onFtyp&&"function"!==typeof ee.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==ee.onMoov&&"function"!==typeof ee.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==ee.onMdat&&"function"!==typeof ee.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==ee.onMoof&&"function"!==typeof ee.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==ee.metadataFormat&&!["mdir","mdta","udta","auto"].includes(ee.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=ee}getSupportedTrackCounts(){const ee=2**32-1;return{video:{min:0,max:ee},audio:{min:0,max:ee},subtitle:{min:0,max:ee},total:{min:0,max:ee}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(ee){return new dM(ee,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class Ka extends oa{constructor(ee){super(ee)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Kj,...Aj,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...fj]}_codecUnsupportedHint(ee){return(new Aa).getSupportedCodecs().includes(ee)?" Switching to MOV will grant support for this codec.":""}}class ia extends oa{constructor(ee){super(ee)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Kj,...Aj,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...fj]}}class Aa extends oa{constructor(ee){super(ee)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Kj,...wj]}_codecUnsupportedHint(ee){return(new Ka).getSupportedCodecs().includes(ee)?" Switching to MP4 will grant support for this codec.":""}}const wa=["video","audio","subtitle"];class fa{constructor(ee,Qe,je,le,Me){this.id=ee,this.output=Qe,this.type=je,this.source=le,this.metadata=Me}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(ee){if(!(ee instanceof fa))throw new TypeError("other must be an OutputTrack.");if(this===ee)return!1;const Qe=KQ(this.metadata.group),je=KQ(ee.metadata.group);for(const le of Qe){if(this.type!==ee.type&&je.some((ee=>le===ee)))return!0;if(je.some((ee=>le._pairedGroups.has(ee))))return!0}return!1}}class Na extends fa{constructor(ee,Qe,je,le){super(ee,Qe,"video",je,le)}}class Pa extends fa{constructor(ee,Qe,je,le){super(ee,Qe,"audio",je,le)}}class ma extends fa{constructor(ee,Qe,je,le){super(ee,Qe,"subtitle",je,le)}}class pa{constructor(){this._pairedGroups=new Set}pairWith(ee){if(!(ee instanceof pa))throw new TypeError("other must be an OutputTrackGroup.");if(this===ee)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(ee),ee._pairedGroups.add(this)}}const ca=ee=>{if(!ee||"object"!==typeof ee)throw new TypeError("metadata must be an object.");if(void 0!==ee.languageCode&&(Qe=ee.languageCode,!MQ.test(Qe)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var Qe;if(void 0!==ee.name&&"string"!==typeof ee.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==ee.disposition&&(ee=>{if(!ee||"object"!==typeof ee)throw new TypeError("disposition must be an object.");if(void 0!==ee.default&&"boolean"!==typeof ee.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==ee.primary&&"boolean"!==typeof ee.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==ee.forced&&"boolean"!==typeof ee.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==ee.original&&"boolean"!==typeof ee.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==ee.commentary&&"boolean"!==typeof ee.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==ee.hearingImpaired&&"boolean"!==typeof ee.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==ee.visuallyImpaired&&"boolean"!==typeof ee.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(ee.disposition),void 0!==ee.maximumPacketCount&&(!Number.isInteger(ee.maximumPacketCount)||ee.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==ee.bitrate&&(!Number.isFinite(ee.bitrate)||ee.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==ee.averageBitrate&&(!Number.isFinite(ee.averageBitrate)||ee.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==ee.group&&!(ee.group instanceof pa)&&(!Array.isArray(ee.group)||ee.group.some((ee=>!(ee instanceof pa)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class va extends iQ{get target(){const ee="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(ee);const Qe=this._getRootTarget();if(nQ(Qe))throw new TypeError(ee);return Qe}constructor(ee){if(super(),this.state="pending",this.defaultTrackGroup=new pa,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new Ze,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!ee||"object"!==typeof ee)throw new TypeError("options must be an object.");if(!(ee.format instanceof ra))throw new TypeError("options.format must be an OutputFormat.");if(!(ee.target instanceof LM||ee.target instanceof CM))throw new TypeError("options.target must be a Target or a PathedTarget.");if(ee.target instanceof LM&&this._rememberTarget(ee.target),void 0!==ee.initTarget&&!(ee.initTarget instanceof LM)&&"function"!==typeof ee.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==ee.onFinalize&&"function"!==typeof ee.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=ee.format,this.HK=ee.target,this._onFinalize=ee.onFinalize??null,this._initTarget=ee.initTarget??null,this._initTarget instanceof LM&&this._rememberTarget(this._initTarget),this._muxer=ee.format._createMuxer(this)}_getTargetValidated(ee){Te(this.HK instanceof CM);const Qe=this.HK.getTarget(ee),je=ee=>{if(!(ee instanceof LM))throw new TypeError("getTarget must return a Target.");return ee};return nQ(Qe)?Qe.then(je):je(Qe)}async _getTarget(ee){Te(this.HK instanceof CM);const Qe=await this._getTargetValidated(ee);return this._emit("target",{target:Qe,request:ee,isRoot:ee.isRoot}),"canceled"===this.state?await Qe._close():this._rememberTarget(Qe),Qe}_rememberTarget(ee){this._unfinalizedTargets.add(ee),ee.on("finalized",(()=>this._unfinalizedTargets.delete(ee)),{once:!0})}async _getInitTarget(){if(Te(null!==this._initTarget),this._initTarget instanceof LM)return this._initTarget;const ee=await this._initTarget();return"canceled"===this.state?await ee._close():this._rememberTarget(ee),ee}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.HK instanceof LM)return this._emit("target",{target:this.HK,request:null,isRoot:!0}),this._rootTarget=this.HK,this.HK;const ee={path:this.HK.rootPath,isRoot:!0,mimeType:this.format.mimeType},Qe=this._getTargetValidated(ee),je=Qe=>("canceled"===this.state?Qe._close():this._rememberTarget(Qe),this._emit("target",{target:Qe,request:ee,isRoot:!0}),this._rootTarget=Qe,Qe);return nQ(Qe)?this._rootTargetPromise=Qe.then(je):je(Qe)}_getRootWriter(ee){return this._rootWriterPromise??=(async()=>{const Qe=await this._getRootTarget(),je=new zM(Qe,"boolean"===typeof ee?ee:ee(Qe));return je.start(),je})()}addVideoTrack(ee){let Qe=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ee instanceof Ma))throw new TypeError("source must be a VideoSource.");if(ca(Qe),void 0!==Qe.rotation&&![0,90,180,270].includes(Qe.rotation))throw new TypeError(`Invalid video rotation: ${Qe.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==Qe.flip&&"boolean"!==typeof Qe.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==Qe.transformationMatrix&&(!Array.isArray(Qe.transformationMatrix)||9!==Qe.transformationMatrix.length||!Qe.transformationMatrix.every((ee=>Number.isFinite(ee)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==Qe.frameRate&&(!Number.isFinite(Qe.frameRate)||Qe.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${Qe.frameRate}. Must be a positive number.`);if(void 0!==Qe.hasOnlyKeyPackets&&"boolean"!==typeof Qe.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==Qe.canBeTransparent&&"boolean"!==typeof Qe.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==Qe.decoderConfig&&Bj({decoderConfig:Qe.decoderConfig},ee._codec),void 0!==Qe.primingPacket){if(!(Qe.primingPacket instanceof uM))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Qe.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const je={...Qe};return je.group??=this.defaultTrackGroup,this._addTrack(new Na(this.tracks.length+1,this,ee,je))}addAudioTrack(ee){let Qe=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ee instanceof na))throw new TypeError("source must be an AudioSource.");if(ca(Qe),void 0!==Qe.decoderConfig&&Lj({decoderConfig:Qe.decoderConfig},ee._codec),void 0!==Qe.primingPacket){if(!(Qe.primingPacket instanceof uM))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Qe.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const je={...Qe};return je.group??=this.defaultTrackGroup,this._addTrack(new Pa(this.tracks.length+1,this,ee,je))}addSubtitleTrack(ee){let Qe=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ee instanceof Ya))throw new TypeError("source must be a SubtitleSource.");ca(Qe);const je={...Qe};return je.group??=this.defaultTrackGroup,this._addTrack(new ma(this.tracks.length+1,this,ee,je))}setMetadataTags(ee){if((ee=>{if(!ee||"object"!==typeof ee)throw new TypeError("tags must be an object.");if(void 0!==ee.title&&"string"!==typeof ee.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==ee.description&&"string"!==typeof ee.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==ee.artist&&"string"!==typeof ee.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==ee.album&&"string"!==typeof ee.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==ee.albumArtist&&"string"!==typeof ee.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==ee.trackNumber&&(!Number.isInteger(ee.trackNumber)||ee.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==ee.tracksTotal&&(!Number.isInteger(ee.tracksTotal)||ee.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==ee.discNumber&&(!Number.isInteger(ee.discNumber)||ee.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==ee.discsTotal&&(!Number.isInteger(ee.discsTotal)||ee.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==ee.genre&&"string"!==typeof ee.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==ee.date&&(!(ee.date instanceof Date)||Number.isNaN(ee.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==ee.beatsPerMinute&&(!Number.isInteger(ee.beatsPerMinute)||ee.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==ee.lyrics&&"string"!==typeof ee.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==ee.images){if(!Array.isArray(ee.images))throw new TypeError("tags.images, when provided, must be an array.");for(const Qe of ee.images){if(!Qe||"object"!==typeof Qe)throw new TypeError("Each image in tags.images must be an object.");if(!(Qe.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof Qe.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(Qe.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==ee.comment&&"string"!==typeof ee.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==ee.raw){if(!ee.raw||"object"!==typeof ee.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const Qe of Object.values(ee.raw))if(null!==Qe&&"string"!==typeof Qe&&(!Array.isArray(Qe)||!Qe.every((ee=>"string"===typeof ee)))&&!(Qe instanceof Uint8Array)&&!(Qe instanceof wQ)&&!(Qe instanceof fQ)&&!AQ(Qe))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(ee),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=ee}_addTrack(ee){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(ee.source._connectedTrack)throw new Error("Source is already used for a track.");const Qe=this.format.getSupportedTrackCounts(),je=this.tracks.reduce(((Qe,je)=>Qe+(je.type===ee.type?1:0)),0),le=Qe[ee.type].max;if(je===le)throw new Error(0===le?`${this.format._name} does not support ${ee.type} tracks.`:`${this.format._name} does not support more than ${le} ${ee.type} track`+(1===le?"":"s")+".");const Me=Qe.total.max;if(this.tracks.length===Me)throw new Error(`${this.format._name} does not support more than ${Me} tracks`+(1===Me?"":"s")+" in total.");if(ee.isVideoTrack()){const Qe=this.format.getSupportedVideoCodecs();if(0===Qe.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(ee.source._codec));if(!Qe.includes(ee.source._codec))throw new Error(`Codec \'${ee.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${Qe.map((ee=>`\'${ee}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ee.source._codec))}else if(ee.isAudioTrack()){const Qe=this.format.getSupportedAudioCodecs();if(0===Qe.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(ee.source._codec));if(!Qe.includes(ee.source._codec))throw new Error(`Codec \'${ee.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Qe.map((ee=>`\'${ee}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ee.source._codec))}else if(ee.isSubtitleTrack()){const Qe=this.format.getSupportedSubtitleCodecs();if(0===Qe.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(ee.source._codec));if(!Qe.includes(ee.source._codec))throw new Error(`Codec \'${ee.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Qe.map((ee=>`\'${ee}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ee.source._codec))}return this.tracks.push(ee),ee.source._connectedTrack=ee,ee}hasEnoughTracks(){const ee=this.format.getSupportedTrackCounts();for(const je of wa){if(this.tracks.reduce(((ee,Qe)=>ee+(Qe.type===je?1:0)),0)<ee[je].min)return!1}const Qe=ee.total.min;return!(this.tracks.length<Qe)}async start(){const ee=this.format.getSupportedTrackCounts();for(const je of wa){const Qe=this.tracks.reduce(((ee,Qe)=>ee+(Qe.type===je?1:0)),0),le=ee[je].min;if(Qe<le)throw new Error(le===ee[je].max?`${this.format._name} requires exactly ${le} ${je} track${1===le?"":"s"}.`:`${this.format._name} requires at least ${le} ${je} track${1===le?"":"s"}.`)}const Qe=ee.total.min;if(this.tracks.length<Qe)throw new Error(Qe===ee.total.max?`${this.format._name} requires exactly ${Qe} track`+(1===Qe?"":"s")+".":`${this.format._name} requires at least ${Qe} track`+(1===Qe?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(GQ._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const ee=this._mutex.acquire();try{await this._muxer.start();const ee=this.tracks.map((ee=>ee.source._start()));await Promise.all(ee)}finally{(await ee)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const ee=await this._mutex.acquire();try{const ee=this.tracks.map((ee=>ee.source._flushOrWaitForOngoingClose(!0)));await Promise.all(ee),await Promise.all([...this._unfinalizedTargets].map((ee=>ee._close()))),this._unfinalizedTargets.clear()}finally{ee()}})():void("finalized"===this.state&&GQ._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(GQ._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const ee=await this._mutex.acquire();try{const ee=this.tracks.map((ee=>ee.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(ee),await this._muxer.finalize(),this._rootWriterPromise){const ee=await this._rootWriterPromise;ee.finalized||(await ee.flush(),await ee.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(Qe){throw this.state="canceled",Qe}finally{await Promise.all([...this._unfinalizedTargets].map((ee=>ee._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),ee()}})()}}class Sa{constructor(ee,Qe,je,le,Me){this.frameDurationS=je,this.onFragment=Me,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=Qe,this.lastTimestampUs=Qe;const ae=ee=>{this.boxes.push(ee)};this.output=new va({format:new Ka({fastStart:"fragmented",minimumFragmentDuration:le,onFtyp:ae,onMoov:ae,onMoof:ae,onMdat:ee=>{ae(ee),this.fragmentDone()}}),target:new JM}),this.source=new Ra(ee),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(ee,Qe){const je=new Uint8Array(ee.byteLength);ee.copyTo(je),this.addData(je,ee.type,ee.timestamp,Qe)}addData(ee,Qe,je,le){const Me=new uM(ee,Qe,(je-this.firstTimestampUs)/1e6,this.frameDurationS),ae=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,je),this.pending=this.pending.then((()=>(this.addingTimestampUs=je,this.source.add(Me,ae?{decoderConfig:le}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var ee;const Qe=ha(this.boxes);this.boxes=[],this.onFragment({bytes:Qe,endUs:null!==(ee=this.addingTimestampUs)&&void 0!==ee?ee:this.lastTimestampUs+1e6*this.frameDurationS})}}function ha(ee){const Qe=new Uint8Array(ee.reduce(((ee,Qe)=>ee+Qe.byteLength),0));let je=0;for(const le of ee)Qe.set(le,je),je+=le.byteLength;return Qe}class Ga{constructor(ee,Qe,je,le){this.plan=ee,this.emit=je,this.onSlotsLow=le,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=Qe}get partCount(){return this.nextIndex}addFragment(ee){let{bytes:Qe,endUs:je}=ee;this.pendingBytes>0&&this.pendingBytes+Qe.byteLength>this.plan.maxBytes&&this.emitPending();let le=0;for(;Qe.byteLength-le>this.plan.maxBytes-this.pendingBytes;){const ee=this.plan.maxBytes-this.pendingBytes;this.hold(Qe.subarray(le,le+ee)),le+=ee,this.emitPending()}this.hold(Qe.subarray(le)),this.completeUntilUs=je,je-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(ee){this.pending.push(ee),this.pendingBytes+=ee.byteLength}emitPending(){var ee;const Qe=ha(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(ee=this.completeUntilUs)&&void 0!==ee?ee:this.partStartUs,this.emit({index:this.nextIndex++,bytes:Qe,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class Fa{constructor(ee,Qe,je,le){let Me=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,ae=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=ee,this.partPlan=Qe,this.post=je,this.onSegmentEncoded=le,this.journal=Me,this.onMuxFailed=ae,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(ee){const Qe=Le()-ee;(Qe<this.epochOffsetMs||Qe-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=Qe)}recordingMs(ee){return ee/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(ee){const Qe=null===this.segment?0:(ee-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||Qe>=this.segmentDurationMs))&&(this.pendingCutUs=ee);const je=this.keyFrameMissed||this.pendingCutUs===ee;return this.cutRequested=!1,this.keyFrameMissed=!1,je}onChunk(ee,Qe,je){if(null!==Qe&&void 0!==Qe&&Qe.decoderConfig&&(this.decoderConfig=Qe.decoderConfig),null!==this.pendingCutUs&&ee.timestamp>=this.pendingCutUs){if("key"!==ee.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(ee.timestamp,je),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const le=this.segment;if(null===le.journalHeader)return le.mp4.add(ee,this.decoderConfig),ee.byteLength;const Me=new Uint8Array(ee.byteLength);return ee.copyTo(Me),le.mp4.addData(Me,ee.type,ee.timestamp,this.decoderConfig),le.chunkTimestampsUs.push(ee.timestamp),le.unjournaled.push({recordingId:le.journalHeader.recordingId,segmentId:le.journalId,index:le.chunkCount++,timestampUs:ee.timestamp,key:"key"===ee.type,data:Me}),performance.now()-le.lastJournalMs>=250&&this.journalChunks(le),ee.byteLength}openSegment(ee,Qe){const je=this.nextJournalId++,le=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:je,containerCodec:Qe.containerCodec,codec:Qe.codec,width:Qe.width,height:Qe.height,fps:Qe.fps,decoderConfig:this.decoderConfig,firstTimestampUs:ee,epochOffsetMs:this.epochOffsetMs}:null,Me=[],ae=new Ga(this.partPlan,ee,(ae=>{this.postPart(je,Qe,ee,ae,null===le?null:Me)}),(()=>{var ee;(null===(ee=this.segment)||void 0===ee?void 0:ee.journalId)===je&&this.requestCut()})),Re=this.partPlan.keyframeIntervalMs/1e3*.9,ne=new Sa(Qe.containerCodec,ee,1/Qe.fps,Re,(ee=>{ae.addFragment(ee)}));return this.post({type:"videoSegmentOpened",journalId:je}),{mp4:ne,parts:ae,format:Qe,journalId:je,journalHeader:le,unjournaled:[],chunkTimestampsUs:Me,chunkCount:0,lastJournalMs:performance.now()}}postPart(ee,Qe,je,le,Me){const{width:ae,height:Re,codec:ne,fps:Ye}=Qe,{startMs:re}=function(ee,Qe,je,le){const Me=ee/1e3+je;return{startMs:Me,endMs:Me+Qe/1e3+1e3/le}}(je,0,this.epochOffsetMs,Ye),{completeUntilUs:oe}=le,Ke=null===oe?re:this.recordingMs(oe),ie=le.bytes.buffer,Ae=null===Me||null===oe?null:function(ee,Qe){let je=0,le=ee.length;for(;je<le;){const Me=je+le>>1;ee[Me]<Qe?je=Me+1:le=Me}return je}(Me,oe);this.post({type:"videoPart",journalId:ee,index:le.index,bytes:ie,meta:{startMs:re,endMs:Ke,width:ae,height:Re,codec:ne},completeUntilUs:oe,completeUntilIndex:Ae},[ie])}journalChunks(ee){const Qe=ee.journalHeader;null!==this.journal&&null!==Qe&&0!==ee.unjournaled.length&&(Qe.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...Qe},ee.unjournaled),ee.unjournaled=[],ee.lastJournalMs=performance.now())}closeSegment(ee){const Qe=this.segment;this.segment=null,this.pendingCutUs=null,null!==Qe&&(ee&&this.onSegmentEncoded(),this.journalChunks(Qe),this.finishing=this.finishing.then((async()=>{let ee=null;try{await Qe.mp4.finish()}catch(je){ee=je}Qe.parts.finish(),this.post({type:"videoSegmentClosed",journalId:Qe.journalId,parts:Qe.parts.partCount}),null!==ee&&(console.error("Failed to finish a session replay video segment.",ee),this.onMuxFailed(ee instanceof Error?ee.message:String(ee)))})).catch((ee=>{console.error("Failed to close a session replay video segment.",ee)})))}whenFinished(){return this.finishing}}function ga(ee,Qe){return null!==ee&&Qe>=ee}class ta{constructor(ee,Qe,je,le,Me){let ae=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=ee,this.cssSize=je,this.post=le,this.encoderPreference=Me,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new he,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new Ae(function(ee){const Qe=Ke.map((Qe=>ie(ee,Qe)));let je=Qe.length-1;for(;je>0&&Qe[je].maxFps===Qe[je-1].maxFps&&Qe[je].maxMacroblocks===Qe[je-1].maxMacroblocks;)je--;return je}(ee)),this.limiter=new me(ee.maxFps),this.captureFps=ee.maxFps,this.segmenter=new Fa(ee.segmentDurationMs,Qe,le,(()=>{this.encoderFailures=0}),ae,(ee=>{this.stopVideo(`Muxer failed: ${ee}`)})),this.still=new te(le),this.stats=this.emptyStats()}handleFrame(ee,Qe,je){const le=performance.now();try{this.stats.deliveredFrames++;const Me=ee.timestamp/1e3;if(this.segmenter.noteFrameArrival(Me),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(Me))return void this.stats.droppedForFpsCap++;if(this.still.offer(ee,this.segmenter.recordingMs(ee.timestamp)),null===je)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(Qe),this.noteCaptureFps(je,le),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(ga(this.rebuildDueMs,le)||ga(this.fpsRebuildDueMs,le)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=ga(this.rebuildDueMs,le)?null:this.rebuildDueMs,this.fpsRebuildDueMs=ga(this.fpsRebuildDueMs,le)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,ee)}finally{ee.close();const Qe=performance.now()-le;this.stats.workerBusyMs+=Qe,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,Qe),this.maybePostStats(le)}}resize(ee){0!==ee.width&&0!==ee.height&&(this.cssSize=ee,this.scheduleRebuildIfSizeChanged())}updateHealth(ee,Qe){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const je=this.quality.getLevelIndex(),le=this.levelLimits().maxMacroblocks,Me=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:ee,pingMs:Qe});if(this.backpressureDropsSinceHealth=0,Me){const{maxFps:ee,maxMacroblocks:Qe}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:ee,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(ee),this.quality.getLevelIndex()<je?this.rebuildDueMs=performance.now()+2e3:(null===this.active||Qe!==le||ee<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(ee){return this.hidden=ee,ee?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(ee){this.suspended=!0;const Qe=this.operations.then(ee).catch((ee=>{console.error("Session replay encoder operation failed.",ee)})).finally((()=>{this.operations===Qe&&(this.suspended=!1)}));return this.operations=Qe,Qe}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var ee;null===(ee=this.active)||void 0===ee||ee.encoder.close(),this.active=null}async drainAndCloseSegment(){const ee=this.active;null===ee||await async function(ee,Qe){let je;const le=new Promise((ee=>{je=setTimeout((()=>{ee(!1)}),Qe)}));try{return await Promise.race([ee.then((()=>!0)),le])}finally{clearTimeout(je)}}(ee.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(ee,"flush timed out")}encode(ee,Qe){const je=this.segmenter.needsKeyFrame(Qe.timestamp)||Qe.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;je&&(this.lastKeyframeUs=Qe.timestamp);const le=this.scaleToEncoder(ee,Qe);try{ee.encoder.encode(le,{keyFrame:je})}catch(Me){return void(Me instanceof DOMException&&("InvalidStateError"===Me.name||"EncodingError"===Me.name)?this.failEncoder(ee,Me.message):++this.refusedFrames>=30?this.failEncoder(ee,`refused 30 frames in a row: ${String(Me)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",Me))}finally{le!==Qe&&le.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(ee,Qe){let je=Qe;if(!this.scalerFailed)try{je=this.scaler.scale(Qe,ee.size)}catch(le){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",le)}return je.displayWidth===ee.size.width&&je.displayHeight===ee.size.height||(ee.sentMismatchedFrame=!0),je}onEncoderOutput(ee,Qe,je){const le=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(ee,Qe,{containerCodec:je.candidate.containerCodec,codec:je.candidate.config.codec,width:je.size.width,height:je.size.height,fps:je.fps}),this.stats.workerBusyMs+=performance.now()-le}noteBackingSize(ee){null!==this.backingSize&&we(this.backingSize,ee)||(this.backingSize=ee,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(ee,Qe){this.captureFps=ee,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=Qe+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(ee){return!we(ee.size,this.targetSize())||ee.maxMacroblocks!==this.levelLimits().maxMacroblocks||ee.fps!==this.encodeFps()}targetSize(){var ee;return function(ee,Qe,je){const le=Qe.width*Qe.height<ee.width*ee.height?Qe:ee;let Me=fe(Math.max(le.width,64)),ae=fe(Math.max(le.height,64));if(Ne({width:Me,height:ae})>je){const ee=Me,Qe=ae;for(Me=fe(Me*Math.sqrt(16*je*16/(Me*ae))),ae=fe(Me*Qe/ee);Ne({width:Me,height:ae})>je;)Me-=2,ae=fe(Me*Qe/ee)}return{width:Me,height:ae}}(this.cssSize,null!==(ee=this.backingSize)&&void 0!==ee?ee:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||we(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const ee=performance.now(),Qe=this.encodeFps(),je=this.targetSize(),{maxMacroblocks:le}=this.levelLimits(),Me=le/this.config.maxMacroblocks,ae=function(ee){const Qe={width:ee.width,height:ee.height,bitrate:ee.bitrate,framerate:ee.maxFps},je=[],le=[ee.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],Me=ee.preferQualityLatency?Se:ve;for(const ae of le)for(const ee of pe)for(const le of ce)for(const Re of Me)je.push({config:{...Qe,codec:ee,hardwareAcceleration:ae,bitrateMode:le,latencyMode:Re,avc:{format:"avc"}},containerCodec:"avc"});return je.push({config:{...Qe,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),je}({...je,bitrate:Math.round(Pe(this.config,je,Me)*Qe/this.config.maxFps),maxFps:Qe,...this.encoderPreference});let Re=null,ne=0;for(let Ke=this.firstViableCandidate;Ke<ae.length&&null===Re;Ke++){const ee=await VideoEncoder.isConfigSupported(ae[Ke].config).catch((ee=>(console.warn("VideoEncoder.isConfigSupported threw.",ae[Ke].config,ee),null)));null!==ee&&void 0!==ee&&ee.supported&&(Re=ae[Ke],ne=Ke,this.firstViableCandidate=Ke)}if(null===Re)return void this.markUnavailable(`No supported encoder config at ${je.width}x${je.height}`);const Ye=new VideoEncoder({output:(ee,Qe)=>{this.onEncoderOutput(ee,Qe,re)},error:ee=>{this.failEncoder(re,ee.message)}}),re={encoder:Ye,candidates:ae,candidateIndex:ne,candidate:Re,size:je,fps:Qe,maxMacroblocks:le,sentMismatchedFrame:!1};this.active=re,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=ga(this.rebuildDueMs,ee)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{Ye.configure(Re.config)}catch(oe){return void this.failEncoder(re,oe instanceof Error?oe.message:String(oe))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return ie(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(ee,Qe){console.error("Session replay encoder failed.",ee.candidate.config,Qe),this.active===ee&&(this.active=null,"closed"!==ee.encoder.state&&ee.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(ee,Qe,je){var le;let Me=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const ae=null===(le=ee[Qe])||void 0===le?void 0:le.config.hardwareAcceleration;if(!("prefer-hardware"===ae&&je||"no-preference"!==ae&&Me))return Qe+1;for(let Re=Qe+1;Re<ee.length;Re++)if(ee[Re].config.hardwareAcceleration!==ae)return Re;return ee.length}(ee.candidates,ee.candidateIndex,ee.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${Qe}`))}stopVideo(ee){if(this.unavailable)return;const Qe=this.active;this.active=null,null!==Qe&&"closed"!==Qe.encoder.state&&Qe.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(ee)}markUnavailable(ee){console.warn(`Session replay video stopped: ${ee}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:ee})}))}maybePostStats(ee){var Qe,je,le,Me;const ae=ee-this.statsWindowStartMs;if(ae<5e3)return;const Re=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:ae,qualityLevel:this.quality.getLevelIndex(),codec:null!==(Qe=null===Re||void 0===Re?void 0:Re.candidate.config.codec)&&void 0!==Qe?Qe:null,hardwareAcceleration:null!==(je=null===Re||void 0===Re?void 0:Re.candidate.config.hardwareAcceleration)&&void 0!==je?je:null,encodeWidth:null!==(le=null===Re||void 0===Re?void 0:Re.size.width)&&void 0!==le?le:0,encodeHeight:null!==(Me=null===Re||void 0===Re?void 0:Re.size.height)&&void 0!==Me?Me:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=ee}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let Ba=null,za=0;function La(ee){let Qe=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(ee,{transfer:Qe})}self.onmessage=ee=>{const Qe=ee.data;switch(Qe.type){case"init":Ba=new ta(Qe.videoConfig,Qe.partPlan,Qe.cssSize,La,Qe.encoderPreference,Qe.journalRecordingId&&re.supported?{recordingId:Qe.journalRecordingId,journal:new re}:null);break;case"frame":if(null===Ba){console.warn("Session replay video worker got a frame before its pipeline started"),Qe.image.close();break}!function(ee,Qe,je,le,Me){if(Qe instanceof VideoFrame)return void ee.handleFrame(Qe,le,Me);let ae;try{ae=new VideoFrame(Qe,{timestamp:je})}catch(Re){return 0===za++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",Re),void(30===za&&ee.stopVideo(`Bitmap frames keep failing: ${Re instanceof Error?Re.message:String(Re)}`))}finally{Qe.close()}za=0,ee.handleFrame(ae,le,Me)}(Ba,Qe.image,Qe.timestampUs,Qe.OR,Qe.captureFps);break;case"resize":Ba.resize(Qe.cssSize);break;case"health":Ba.updateHealth(Qe.gameFps,Qe.pingMs);break;case"hidden":Ba.setHidden(Qe.hidden);break;case"flush":Ba.flushSegment();break;case"cut":Ba.cutAtNextFrame();break;case"gameJoined":Ba.gameJoined()}}})();', "Worker", void 0, je.p + "sessionReplayVideo.worker.1bc5775b.worker.js")
    }

    function oQ(ee) {
      return Math.max(2, 2 * Math.floor(ee / 2))
    }

    function KQ(ee) {
      return Math.ceil(ee.width / 16) * Math.ceil(ee.height / 16)
    }
    class iQ {
      constructor(ee) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / ee
      }
      setMaxFps(ee) {
        const Qe = 1e3 / ee;
        this.nextDueMs += Qe - this.intervalMs, this.intervalMs = Qe
      }
      shouldKeep(ee) {
        return !(ee < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = ee - this.nextDueMs > this.intervalMs ? ee + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class AQ {
      constructor(ee, Qe, je) {
        this.budgetMsPerSecond = ee, this.minFps = Qe, this.smoothedCostMs = je
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(ee) {
        const Qe = this.paused ? .5 : .05;
        this.smoothedCostMs += (ee - this.smoothedCostMs) * Qe
      }
      maxFps(ee) {
        return this.paused ? .1 : Math.min(ee, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class wQ {
      static isSupported() {
        const ee = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== ee && "requestFrame" in ee.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(ee, Qe, je) {
        this.onFrame = Qe, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = ee.captureStream(0);
        const le = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in le ? le : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(je), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const ee of this.stream.getTracks()) ee.stop();
        this.video.srcObject = null
      }
    }
    class fQ {
      constructor(ee, Qe, je, le, Me) {
        this.worker = ee, this.grab = le, this.events = Me, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = je.msPerSecond, this.frameCostFloorMs = je.frameCostFloorMs, this.budget = new AQ(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = Qe, this.captureFps = this.budgetedFps(), this.frameLimiter = new iQ(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(ee) {
        if (this.stop(), this.render = ee, "stream" === this.grab.path) {
          const Qe = new wQ(ee.canvas, (ee => {
            this.onStreamFrame(ee)
          }), (ee => {
            this.stream === Qe && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${ee instanceof Error?ee.message:String(ee)}`))
          }));
          this.stream = Qe
        }
      }
      stop() {
        var ee;
        this.render = null, this.pendingGrab = null, null === (ee = this.stream) || void 0 === ee || ee.close(), this.stream = null
      }
      setMaxFps(ee) {
        this.wantedFps = ee, this.applyFps()
      }
      onAfterRender() {
        const ee = performance.timeOrigin + performance.now(),
          Qe = this.render;
        if (null === Qe) return;
        const je = performance.now();
        if (null !== this.pendingGrab) {
          if (je - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(ee)) return;
        const le = {
          startMs: je,
          timestampUs: Math.round(1e3 * ee),
          OR: {
            width: Qe.canvas.width,
            height: Qe.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, le) : "bitmap" === this.grab.path ? this.grabBitmap(Qe.canvas, le) : this.grabVideoFrame(Qe.canvas, le)
      }
      requestStreamFrame(ee, Qe) {
        this.pendingGrab = Qe;
        try {
          ee.request()
        } catch (je) {
          return this.pendingGrab = null, void this.grabFailed(je)
        }
        Qe.syncMs = performance.now() - Qe.startMs
      }
      grabVideoFrame(ee, Qe) {
        let je;
        try {
          je = new VideoFrame(ee, {
            timestamp: Qe.timestampUs
          })
        } catch (le) {
          return void this.grabFailed(le)
        }
        this.deliver(je, Qe), this.recordCost(Math.max(2 * (performance.now() - Qe.startMs), this.frameCostFloorMs))
      }
      grabBitmap(ee, Qe) {
        const je = this.grab.cssSize(),
          le = function(ee, Qe, je) {
            const le = Qe.width * Qe.height < ee.width * ee.height ? Qe : ee;
            let Me = oQ(Math.max(le.width, 64)),
              ae = oQ(Math.max(le.height, 64));
            if (KQ({
                width: Me,
                height: ae
              }) > je) {
              const ee = Me,
                Qe = ae;
              for (Me = oQ(Me * Math.sqrt(16 * je * 16 / (Me * ae))), ae = oQ(Me * Qe / ee); KQ({
                  width: Me,
                  height: ae
                }) > je;) Me -= 2, ae = oQ(Me * Qe / ee)
            }
            return {
              width: Me,
              height: ae
            }
          }(0 === je.width ? Qe.OR : je, Qe.OR, this.grab.maxMacroblocks);
        this.pendingGrab = Qe, createImageBitmap(ee, {
          resizeWidth: le.width,
          resizeHeight: le.height,
          resizeQuality: "low"
        }).then((ee => {
          this.pendingGrab === Qe ? (this.pendingGrab = null, this.deliverMeasured(ee, Qe)) : ee.close()
        }), (ee => {
          this.pendingGrab === Qe && (this.pendingGrab = null, this.grabFailed(ee))
        })), Qe.syncMs = performance.now() - Qe.startMs
      }
      onStreamFrame(ee) {
        const Qe = this.pendingGrab;
        if (null === Qe) return;
        this.pendingGrab = null;
        const je = performance.now();
        let le;
        try {
          le = new VideoFrame(ee, {
            timestamp: Qe.timestampUs
          })
        } catch (Me) {
          return void this.grabFailed(Me)
        }
        Qe.syncMs += performance.now() - je, this.deliverMeasured(le, Qe)
      }
      deliverMeasured(ee, Qe) {
        const je = performance.now();
        this.deliver(ee, Qe), this.recordCost(Math.max(Qe.syncMs + performance.now() - je, this.frameCostFloorMs))
      }
      deliver(ee, Qe) {
        const je = {
          type: "frame",
          image: ee,
          timestampUs: Qe.timestampUs,
          OR: Qe.OR,
          captureFps: Qe.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(je, [ee])
        } catch (le) {
          return ee.close(), void this.grabFailed(le)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(ee) {
        this.budget.record(ee), this.applyFps()
      }
      grabFailed(ee) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", ee);
        !(ee instanceof DOMException && "InvalidStateError" === ee.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${ee instanceof Error?ee.message:String(ee)}`))
      }
      applyFps() {
        const ee = this.budgetedFps();
        if (ee === this.captureFps) return;
        this.captureFps = ee, this.frameLimiter.setMaxFps(ee);
        const Qe = this.budgetMsPerSecond > 0 && this.budget.paused;
        Qe !== this.paused && (this.paused = Qe, this.events.pausedChanged(Qe, this.budget.averageCostMs), Qe && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var NQ = je(1532);
    class PQ {
      constructor(ee) {
        this.events = ee, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var ee;
        const Qe = (0, NQ.ab)().gameRender();
        if (null === Qe || Qe.canvas === this.canvas) return Qe;
        const je = null !== this.canvas;
        return this.canvas = Qe.canvas, this.observe(Qe.canvas, null !== (ee = Qe.contextEvents) && void 0 !== ee ? ee : Qe.canvas), je ? this.events.onCanvasSwapped(Qe) : this.events.onFirstCanvas(Qe), Qe
      }
      stop() {
        var ee, Qe;
        null === (ee = this.resizeObserver) || void 0 === ee || ee.disconnect(), null === (Qe = this.listeners) || void 0 === Qe || Qe.abort()
      }
      observe(ee, Qe) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: je
        } = this.listeners;
        Qe.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: je
        }), Qe.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: je
        });
        const le = ee.getBoundingClientRect();
        this.size = {
          width: Math.round(le.width),
          height: Math.round(le.height)
        }, this.resizeObserver = new ResizeObserver((ee => {
          const Qe = ee[ee.length - 1].contentRect,
            je = {
              width: Math.round(Qe.width),
              height: Math.round(Qe.height)
            };
          0 !== je.width && 0 !== je.height && (this.size = je, this.events.onResized(je))
        })), this.resizeObserver.observe(ee)
      }
    }
    const mQ = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      pQ = 12e4;
    class cQ extends Error {
      constructor(ee, Qe) {
        super(Qe), this.reason = ee
      }
    }
    class vQ {
      constructor(ee, Qe, je, le, Me) {
        this.access = ee, this.uploadToken = Qe, this.transport = je, this.callbacks = le, this.options = Me, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(ee) {
        return this.segments.has(ee)
      }
      open(ee, Qe) {
        this.segments.set(ee, {
          journalId: ee,
          sequence: Qe,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(ee, Qe) {
        const je = this.segments.get(ee);
        if (void 0 !== je) {
          je.parts.push(Qe), je.bytes += Qe.bytes.byteLength, !je.cut && null === je.totalParts && je.bytes > this.options.maxHeldBytes / 2 && (je.cut = !0, this.callbacks.cut());
          for (const ee of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(ee, "byteCap"), this.downUntilMs = this.options.nowMs() + pQ
          }
          this.pump()
        }
      }
      close(ee, Qe) {
        const je = this.segments.get(ee);
        void 0 !== je && (je.totalParts = Qe, this.pump())
      }
      forget(ee) {
        this.segments.delete(ee)
      }
      releaseAll() {
        for (const ee of this.segments.values()) ee.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: ee.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let ee = 0;
        for (const Qe of this.segments.values()) ee += Qe.bytes;
        return ee
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let Qe = this.nextWork(); null !== Qe; Qe = this.nextWork()) try {
            await this.advance(Qe)
          } catch (ee) {
            const je = ee instanceof cQ ? ee.reason : "unreachable",
              le = "unreachable" === je || "refused" === je;
            console.warn(`Session replay part joiner failed on video segment ${Qe.sequence}; uploading ${le?"every held segment":"it"} straight to storage.`, ee), "unreachable" === je && (this.downUntilMs = this.options.nowMs() + pQ);
            for (const Me of le ? [...this.segments.values()] : [Qe]) this.handBack(Me, je)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const ee of this.segments.values())
          if (ee.sentParts < ee.parts.length || ee.totalParts === ee.parts.length) return ee;
        return null
      }
      async advance(ee) {
        if (ee.sentParts < ee.parts.length) return this.expectHeld(await this.sendPart(ee, ee.parts[ee.sentParts])), void ee.sentParts++;
        for (let Qe = 0; this.owns(ee.journalId); Qe++) {
          const je = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: ee.sequence,
            parts: ee.parts.length
          })));
          if (!this.owns(ee.journalId)) return;
          if ("stored" === je.outcome && je.stored.parts === ee.parts.length) return this.segments.delete(ee.journalId), void this.callbacks.stored(ee.journalId, ee.sequence, je.stored);
          if ("missing" !== je.outcome || Qe >= 2) throw this.failure(je);
          for (const Qe of je.parts) {
            if (!this.owns(ee.journalId)) return;
            const je = ee.parts[Qe];
            if (void 0 === je) throw new cQ("missing", `the joiner asked for part ${Qe} of ${ee.parts.length}`);
            this.expectHeld(await this.sendPart(ee, je))
          }
        }
      }
      sendPart(ee, Qe) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: ee.sequence,
          index: Qe.index,
          meta: {
            ...Qe.meta,
            startMs: Math.round(Qe.meta.startMs),
            endMs: Math.round(Qe.meta.endMs)
          },
          completeUntilUs: Qe.completeUntilUs
        }, Qe.bytes)))
      }
      expectHeld(ee) {
        if ("buffered" !== ee.outcome) throw this.failure(ee)
      }
      failure(ee) {
        if ("refused" === ee.outcome) return this.refused = !0, new cQ("refused", `refused: ${ee.reason}`);
        const Qe = "stored" === ee.outcome ? "shortStored" : "missing" === ee.outcome ? "missing" : "closed";
        return new cQ(Qe, `answered ${ee.outcome}`)
      }
      async request(ee) {
        for (let je = 1;; je++) {
          try {
            return await ee()
          } catch (Qe) {
            if (je >= 3) throw Qe
          }
          await this.options.wait(1e3 * 2 ** (je - 1))
        }
      }
      handBack(ee, Qe) {
        this.segments.delete(ee.journalId) && (this.stats.handBacks[Qe]++, this.callbacks.handBack(ee.journalId, ee.sequence, ee.parts, ee.totalParts))
      }
    }
    const SQ = Te.e;
    class hQ {
      constructor(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = ee, this.uploadToken = Qe, this.nextTelemetrySequence = je, this.queuedDomAfter = le, this.nowMs = Me, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(ee, Qe, je, le, Me) {
        const ae = this.segment(ee, Qe, je, le);
        if (void 0 === Me) return void this.request(ae, 0);
        const Re = Me.then((() => {
          this.stopped || this.segments.get(FQ(ee, Qe)) !== ae || ae.requested || this.request(ae, 0), this.videoDue === Re && (this.videoDue = null)
        }));
        this.videoDue = Re
      }
      async takeDom(ee) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, ee);
        const Qe = this.dom;
        if ((null === Qe || void 0 === Qe ? void 0 : Qe.sequence) !== ee) return;
        this.dom = null;
        const je = await Qe.upload;
        return void 0 !== je && GQ(je, this.nowMs()) ? je.upload : void 0
      }
      async get(ee, Qe, je, le, Me) {
        const ae = this.segment(ee, Qe, je, Me),
          Re = ae.requests.find((ee => le >= ee.first && le < ee.end));
        if (void 0 === this.valid(ae, le) && void 0 !== Re) {
          const ee = await Re.answer.catch((() => null));
          if (null !== ee && "rejected" in ee) return ee
        }
        let ne = this.valid(ae, le);
        if (void 0 === ne) {
          const ee = await this.request(ae, le).answer;
          if ("rejected" in ee) return ee;
          ne = ee[0]
        }
        return ne
      }
      takeTelemetry(ee) {
        const Qe = this.telemetry;
        if ((null === Qe || void 0 === Qe ? void 0 : Qe.sequence) === ee) return this.telemetry = null, GQ(Qe.held, this.nowMs()) ? Qe.held.target : void 0
      }
      peek(ee, Qe, je) {
        const le = this.segments.get(FQ(ee, Qe));
        return void 0 === le ? void 0 : this.valid(le, je)
      }
      expire(ee, Qe, je) {
        const le = this.segments.get(FQ(ee, Qe)),
          Me = null === le || void 0 === le ? void 0 : le.held.get(je);
        if (void 0 !== le && void 0 !== Me)
          for (const [ae, Re] of le.held) Re.expiresAtMs <= Me.expiresAtMs && le.held.delete(ae)
      }
      stop() {
        this.stopped = !0
      }
      forget(ee, Qe) {
        this.segments.delete(FQ(ee, Qe))
      }
      segment(ee, Qe, je, le) {
        const Me = FQ(ee, Qe);
        let ae = this.segments.get(Me);
        return void 0 === ae && (ae = {
          kind: ee,
          sequence: Qe,
          contentType: je,
          slots: le,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(Me, ae)), ae
      }
      valid(ee, Qe) {
        const je = ee.held.get(Qe);
        return void 0 !== je && GQ(je, this.nowMs()) ? je.target : void 0
      }
      telemetryToAskFor() {
        const ee = this.nextTelemetrySequence(),
          Qe = this.telemetry;
        return this.telemetryAsked === ee || null !== Qe && Qe.sequence === ee && GQ(Qe.held, this.nowMs()) ? null : ee
      }
      domToAskFor() {
        var ee;
        const Qe = this.queuedDomAfter(this.domTaken);
        return null === Qe || Qe.sequence === (null === (ee = this.dom) || void 0 === ee ? void 0 : ee.sequence) ? null : Qe
      }
      request(ee, Qe) {
        const je = Qe < ee.slots.count ? ee.slots.count : Qe + 1,
          le = this.nowMs();
        ee.requested = !0;
        const Me = "video" === ee.kind ? this.telemetryToAskFor() : null;
        null !== Me && (this.telemetryAsked = Me);
        const ae = "video" === ee.kind ? this.domToAskFor() : null,
          Re = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: ee.kind,
            sequence: ee.sequence,
            contentType: ee.contentType,
            parts: {
              first: Qe,
              count: je - Qe,
              maxBytes: ee.slots.maxBytes
            },
            ...null === Me ? {} : {
              nextTelemetry: {
                sequence: Me,
                maxBytes: SQ
              }
            },
            ...null === ae ? {} : {
              dom: ae
            }
          });
        if (null !== ae) {
          const ee = Re.then((ee => {
            if ("rejected" in ee || void 0 === ee.domUpload) return;
            const {
              expiresInSecs: Qe,
              ...je
            } = ee.domUpload;
            return {
              upload: je,
              expiresAtMs: le + 1e3 * Qe
            }
          }), (() => {
            var ee;
            (null === (ee = this.dom) || void 0 === ee ? void 0 : ee.sequence) === ae.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: ae.sequence,
            upload: ee
          }
        }
        const ne = Re.then((je => {
            var ae, Re;
            if ("rejected" in je) return je;
            const ne = le + 1e3 * je.expiresInSecs;
            je.targets.forEach(((je, le) => {
              ee.held.set(Qe + le, {
                target: je,
                expiresAtMs: ne
              })
            }));
            return null !== Me && Me >= this.nextTelemetrySequence() && (null !== (ae = null === (Re = this.telemetry) || void 0 === Re ? void 0 : Re.sequence) && void 0 !== ae ? ae : -1) <= Me && void 0 !== je.telemetryTarget && (this.telemetry = {
              sequence: Me,
              held: {
                target: je.telemetryTarget,
                expiresAtMs: ne
              }
            }), je.targets
          })),
          Ye = {
            first: Qe,
            end: je,
            answer: ne
          };
        ee.requests.push(Ye);
        const re = () => {
          ee.requests.splice(ee.requests.indexOf(Ye), 1), null !== Me && this.telemetryAsked === Me && (this.telemetryAsked = null)
        };
        return ne.then(re, re), Ye
      }
    }

    function GQ(ee, Qe) {
      return ee.expiresAtMs - 6e4 > Qe
    }

    function FQ(ee, Qe) {
      return `${ee}:${Qe}`
    }
    const gQ = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function tQ(ee) {
      return new Promise((Qe => {
        const je = () => {
            clearTimeout(le), window.removeEventListener("online", je), Qe()
          },
          le = setTimeout(je, ee);
        window.addEventListener("online", je)
      }))
    }
    const BQ = ["video", "dom"],
      zQ = "video",
      LQ = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      TQ = "an earlier part of its segment was dropped",
      UQ = new Set([403, 408, 409, 429]),
      qQ = new Set(["RequestTimeout", "IncompleteBody"]);
    class JQ {
      constructor(ee, Qe, je, le) {
        this.transport = ee, this.uploadToken = Qe, this.options = je, this.callbacks = le, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new hQ(ee, Qe, (() => {
          var ee;
          return null !== (ee = this.nextSequence.get("telemetry")) && void 0 !== ee ? ee : 0
        }), (ee => {
          const Qe = this.queue.find((Qe => "dom" === Qe.kind && Qe.sequence > ee));
          return void 0 === Qe ? null : {
            sequence: Qe.sequence,
            byteLength: Qe.bytes.byteLength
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
        return this.queue.map((ee => {
          let {
            kind: Qe,
            sequence: je,
            meta: le
          } = ee;
          return {
            kind: Qe,
            sequence: je,
            meta: le
          }
        }))
      }
      openSegment(ee, Qe, je, le) {
        const Me = this.takeSequence(ee);
        return this.prefetchTargets(ee, Me, Qe, je, le), Me
      }
      prefetchTargets(ee, Qe, je, le, Me) {
        this.stopped || this.targets.prefetch(ee, Qe, je, le, Me)
      }
      peekTarget(ee, Qe, je) {
        return this.targets.peek(ee, Qe, je)
      }
      closeSegment(ee, Qe) {
        this.targets.forget(ee, Qe), ee === zQ && this.brokenSegments.delete(Qe)
      }
      enqueue(ee) {
        var Qe, je, le;
        const Me = null !== (Qe = null !== (je = null === (le = ee.part) || void 0 === le ? void 0 : le.sequence) && void 0 !== je ? je : ee.sequence) && void 0 !== Qe ? Qe : null;
        if (this.stopped) return this.callbacks.onDropped(ee, "uploader stopped", Me), null;
        if (null !== Me && ee.kind === zQ && this.brokenSegments.has(Me)) return this.callbacks.onDropped(ee, TQ, Me), null;
        "still" === ee.kind && this.removeQueued(ee.kind);
        const ae = {
            ...ee,
            sequence: null !== Me && void 0 !== Me ? Me : this.takeSequence(ee.kind)
          },
          Re = this.queue.findIndex(((Qe, je) => (je > 0 || !this.uploadInFlight) && LQ[Qe.kind] > LQ[ee.kind]));
        return this.queue.splice(-1 === Re ? this.queue.length : Re, 0, ae), this.queuedBytes += ee.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(ae) ? ae.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const ee of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= ee.bytes.byteLength, this.callbacks.onDropped(ee, "uploader stopped", ee.sequence)
      }
      takeSequence(ee) {
        var Qe;
        const je = null !== (Qe = this.nextSequence.get(ee)) && void 0 !== Qe ? Qe : 0;
        return this.nextSequence.set(ee, je + 1), je
      }
      removeQueued(ee) {
        for (let Qe = this.queue.length - 1; Qe >= (this.uploadInFlight ? 1 : 0); Qe--)
          if (this.queue[Qe].kind === ee) {
            const [ee] = this.queue.splice(Qe, 1);
            this.queuedBytes -= ee.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const ee of BQ)
          for (const Qe of [!1, !0])
            for (let je = this.uploadInFlight ? 1 : 0; je < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const le = this.queue[je];
              if (le.kind !== ee || !0 === le.dropLast && !Qe) {
                je++;
                continue
              }
              const [Me] = this.queue.splice(je, 1);
              this.queuedBytes -= Me.bytes.byteLength, this.callbacks.onDropped(Me, "backlog over cap", Me.sequence), this.segmentBroken(Me)
            }
      }
      segmentBroken(ee) {
        if (void 0 !== ee.part && ee.kind === zQ) {
          this.brokenSegments.add(ee.sequence);
          for (let Qe = this.queue.length - 1; Qe >= (this.uploadInFlight ? 1 : 0); Qe--) {
            const je = this.queue[Qe];
            je.kind === zQ && void 0 !== je.part && je.sequence === ee.sequence && (this.queue.splice(Qe, 1), this.queuedBytes -= je.bytes.byteLength, this.callbacks.onDropped(je, TQ, je.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const ee = this.queue[0];
            this.uploadInFlight = !0;
            const Qe = await this.upload(ee);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= ee.bytes.byteLength, "uploaded" !== Qe.type ? (this.callbacks.onDropped(ee, Qe.reason, ee.sequence), this.segmentBroken(ee), "refused" !== Qe.type || this.stopped || "telemetry" !== ee.kind || (console.warn(`Session replay uploads refused (${Qe.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(Qe.reason))) : this.callbacks.onUploaded(ee, ee.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(ee) {
        let Qe = null,
          je = 0;
        for (let Me = 1;; Me++) {
          try {
            if (null === Qe) {
              const je = await this.requestTarget(ee);
              if ("rejected" in je) {
                if (!je.retryable) return {
                  type: "refused",
                  reason: je.reason
                };
                throw new Error(`rejected for now: ${je.reason}`)
              }
              Qe = je
            }
            try {
              "put" === Qe.type ? await this.transport.put(Qe.url, ee.bytes, ee.contentType, Qe.ifNoneMatch) : await this.transport.post(Qe.target, ee.bytes, ee.contentType)
            } catch (le) {
              if (le instanceof De.c && null !== le.status && le.status < 500 && !UQ.has(le.status) && (null === le.storageCode || !qQ.has(le.storageCode))) return console.warn(`Session replay ${ee.kind} segment ${ee.sequence} refused by storage:`, le), {
                type: "dropped",
                reason: le.message
              };
              throw le
            }
            return {
              type: "uploaded"
            }
          } catch (le) {
            const Me = le instanceof Error ? le.message : String(le),
              ae = void 0 === ee.part ? "" : ` part ${ee.part.index}`;
            if (console.warn(`Session replay ${ee.kind} segment ${ee.sequence}${ae} upload failed:`, le), le instanceof De.c && (403 === le.status && (Qe = null, void 0 !== ee.part && this.targets.expire(ee.kind, ee.sequence, ee.part.index)), ++je >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: Me
            }
          }
          const ae = Math.min(3e4, this.options.baseBackoffMs * 2 ** (Me - 1));
          if (await this.options.wait(ae * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(ee) {
        const {
          part: Qe
        } = ee;
        if (void 0 !== Qe) {
          const je = await this.targets.get(ee.kind, ee.sequence, ee.contentType, Qe.index, Qe.slots);
          return "rejected" in je ? je : {
            type: "post",
            target: je
          }
        }
        const je = "dom" === ee.kind ? await this.targets.takeDom(ee.sequence) : void 0;
        if (void 0 !== je) return {
          type: "put",
          url: je.uploadUrl,
          ifNoneMatch: je.ifNoneMatch
        };
        const le = "telemetry" === ee.kind && ee.bytes.byteLength <= SQ ? this.targets.takeTelemetry(ee.sequence) : void 0;
        if (void 0 !== le) return {
          type: "post",
          target: le
        };
        const Me = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: ee.kind,
          sequence: ee.sequence,
          contentType: ee.contentType,
          byteLength: ee.bytes.byteLength
        });
        return "rejected" in Me ? Me : {
          type: "put",
          url: Me.uploadUrl,
          ifNoneMatch: Me.ifNoneMatch
        }
      }
    }
    class WQ {
      constructor(ee, Qe, je, le, Me) {
        let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = ee, this.slots = Qe, this.manifest = je, this.journal = le, this.cut = Me, this.joiner = ae, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(ee, Qe) {
        switch (ee.type) {
          case "videoSegmentOpened": {
            var je, le;
            if (null !== (je = this.joiner) && void 0 !== je && je.accepting) {
              var Me;
              const Qe = this.uploader.takeSequence("video");
              this.joiner.open(ee.journalId, Qe), this.openJournalId = ee.journalId, null === (Me = this.journal) || void 0 === Me || Me.videoQueued(ee.journalId, Qe);
              break
            }
            const ae = this.uploader.openSegment("video", "video/mp4", this.slots, Qe);
            this.segments.set(ee.journalId, {
              sequence: ae,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = ee.journalId, null === (le = this.journal) || void 0 === le || le.videoQueued(ee.journalId, ae);
            break
          }
          case "videoPart": {
            var ae;
            if (null !== (ae = this.joiner) && void 0 !== ae && ae.owns(ee.journalId)) {
              const {
                index: Qe,
                bytes: je,
                meta: le,
                completeUntilUs: Me,
                completeUntilIndex: ae
              } = ee;
              this.joiner.addPart(ee.journalId, {
                index: Qe,
                bytes: je,
                meta: le,
                completeUntilUs: Me,
                completeUntilIndex: ae
              });
              break
            }
            const Qe = this.segments.get(ee.journalId);
            void 0 !== Qe && this.enqueuePart(ee.journalId, Qe.sequence, ee);
            break
          }
          case "videoSegmentClosed": {
            var Re;
            if (null !== (Re = this.joiner) && void 0 !== Re && Re.owns(ee.journalId)) {
              var ne;
              if (this.openJournalId === ee.journalId && (this.openJournalId = null), ee.parts > 0) this.joiner.close(ee.journalId, ee.parts);
              else this.joiner.forget(ee.journalId), null === (ne = this.journal) || void 0 === ne || ne.videoSettled(ee.journalId);
              break
            }
            const Qe = this.segments.get(ee.journalId);
            if (void 0 === Qe) break;
            Qe.totalParts = ee.parts, this.openJournalId === ee.journalId && (this.openJournalId = null), this.maybeDone(ee.journalId, Qe);
            break
          }
        }
      }
      joinedStored(ee, Qe, je) {
        this.manifest.setVideoSegment(Qe, je.meta, null), this.storedWhole.set(Qe, ee)
      }
      joinedHandedBack(ee, Qe, je, le) {
        const Me = {
          sequence: Qe,
          settledParts: 0,
          totalParts: le,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(ee, Me), this.uploader.prefetchTargets("video", Qe, "video/mp4", this.slots);
        for (const ae of je) this.enqueuePart(ee, Qe, ae)
      }
      enqueuePart(ee, Qe, je) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: je.bytes,
          meta: {
            type: "video",
            meta: je.meta,
            journalId: ee,
            index: je.index,
            completeUntilUs: je.completeUntilUs,
            completeUntilIndex: je.completeUntilIndex
          },
          part: {
            sequence: Qe,
            index: je.index,
            slots: this.slots
          }
        })
      }
      landed(ee, Qe) {
        if (null !== ee.completeUntilUs && ee.meta.endMs > ee.meta.startMs) {
          var je, le;
          const Me = this.segments.get(ee.journalId);
          void 0 !== Me && (Me.landedParts = ee.index + 1), this.manifest.setVideoSegment(Qe, ee.meta, ee.index + 1), null === (je = this.journal) || void 0 === je || je.videoPartLanded(ee.journalId, {
            partsLanded: ee.index + 1,
            completeUntilUs: ee.completeUntilUs,
            meta: ee.meta
          }, null !== (le = ee.completeUntilIndex) && void 0 !== le ? le : 0)
        }
        this.settled(ee)
      }
      dropped(ee) {
        this.settled(ee), ee.journalId === this.openJournalId && ee.journalId !== this.cutJournalId && (this.cutJournalId = ee.journalId, this.cut())
      }
      listed(ee, Qe) {
        if (null !== Qe)
          for (const [le, Me] of this.segments) Me.sequence === ee && (Me.listedParts = Math.max(Me.listedParts, Qe), this.maybeDone(le, Me));
        else {
          const Qe = this.storedWhole.get(ee);
          var je;
          void 0 !== Qe && (this.storedWhole.delete(ee), null === (je = this.journal) || void 0 === je || je.videoSettled(Qe))
        }
      }
      settled(ee) {
        const Qe = this.segments.get(ee.journalId);
        void 0 !== Qe && (Qe.settledParts++, this.maybeDone(ee.journalId, Qe))
      }
      maybeDone(ee, Qe) {
        if (null === Qe.totalParts || Qe.settledParts < Qe.totalParts) return;
        const je = Qe.listedParts >= Qe.landedParts;
        var le, Me;
        Qe.uploaded || (Qe.uploaded = !0, this.uploader.closeSegment("video", Qe.sequence), je || null === (le = this.journal) || void 0 === le || le.videoUploaded(ee));
        je && (this.segments.delete(ee), null === (Me = this.journal) || void 0 === Me || Me.videoSettled(ee))
      }
    }
    var CQ = je(5222),
      yQ = je(6383),
      IQ = je(6367);
    class HQ {
      constructor(ee, Qe) {
        this.deps = ee, this.videoStatus = Qe, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new PQ({
          onFirstCanvas: ee => {
            void 0 === ee.noVideo ? this.attachToCanvas(ee) : (0, yQ.m)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = ee.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: ee => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== ee.noVideo ? this.videoUnavailable(ee.noVideo) : null !== this.capture && (this.capture.start(ee), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: ee => {
            this.postToWorker({
              type: "resize",
              cssSize: ee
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
      attachToCanvas(ee) {
        if (null !== this.deps.videoConfig && "no_game" === this.videoStatus) try {
          this.startVideo(ee, this.deps.videoConfig), this.setVideoStatus("not_filmed", null)
        } catch (Qe) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", Qe), this.videoUnavailable(`video couldn't start: ${Qe instanceof Error?Qe.message:String(Qe)}`)
        }
      }
      startVideo(ee, Qe) {
        var je, le, Me;
        const ae = new rQ,
          Re = (0, ge.p)(Qe),
          ne = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          Ye = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => re), ne),
          re = new WQ(this.deps.uploader, Re, this.deps.manifest, this.deps.journal, ne, Ye);
        ae.onmessage = ee => {
          this.onWorkerMessage(ee.data, re)
        }, ae.onerror = ee => {
          console.error("Session replay video worker error.", ee.message), this.worker === ae && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${ee.message||"it didn't load"}`))
        }, this.worker = ae, this.uploads = re, this.joiner = Ye, this.deps.debug.joiner = null !== (je = null === Ye || void 0 === Ye ? void 0 : Ye.stats) && void 0 !== je ? je : null, this.videoStarted = !0, this.deps.stills.start();
        const oe = (0, se.getOperatingSystem)(),
          Ke = (0, He.e)();
        this.postToWorker({
          type: "init",
          videoConfig: Qe,
          partPlan: {
            ...Re,
            partDurationMs: Qe.partDurationMs,
            keyframeIntervalMs: Qe.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: Qe.softwareEncoderPlatforms.includes(oe),
            preferQualityLatency: "ios" === oe
          },
          journalRecordingId: null !== (le = null === (Me = this.deps.journal) || void 0 === Me ? void 0 : Me.recordingId) && void 0 !== le ? le : null
        });
        const ie = function(ee, Qe, je, le) {
          const Me = le && ee.streamGrabEngines.includes(je) ? "stream" : ee.videoFrameGrabPlatforms.includes(Qe) ? "videoFrame" : "bitmap";
          return {
            path: Me,
            frameCostFloorMs: Math.max(ee.captureFrameCostFloorMs, "stream" === Me ? 2.5 : 0, "ios" === Qe ? 3.5 : 0)
          }
        }(Qe, oe, Ke, wQ.isSupported() && !ee.renderer.endsWith("webgpu"));
        this.capture = new fQ(ae, Qe.maxFps, {
          msPerSecond: Qe.captureBudgetMsPerSecond,
          frameCostFloorMs: ie.frameCostFloorMs
        }, {
          path: ie.path,
          maxMacroblocks: Qe.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: ee => {
            this.endVideo(), this.videoStopped("stopped_error", ee)
          },
          pausedChanged: IQ.i
        }), this.capture.start(ee)
      }
      createJoiner(ee, Qe, je) {
        return new vQ(ee, this.deps.recording.uploadToken, new QQ(ee.url), {
          stored: (ee, je, le) => {
            Qe().joinedStored(ee, je, le), this.deps.pageExit.segmentLanded()
          },
          handBack: (ee, je, le, Me) => {
            Qe().joinedHandedBack(ee, je, le, Me)
          },
          cut: je
        }, {
          wait: tQ,
          nowMs: Date.now,
          maxHeldBytes: mQ[this.deps.platformType]
        })
      }
      onWorkerMessage(ee, Qe) {
        var je, le, Me, ae;
        switch (ee.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), Qe.onWorkerMessage(ee, "videoSegmentOpened" === ee.type ? null === (je = this.deps.dom()) || void 0 === je ? void 0 : je.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(ee, document.hidden);
            break;
          case "stats":
            Me = this.deps.debug, ae = ee.stats, Me.workerStats.push(ae), Me.workerStats.length > 120 && Me.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(ee.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = ee.level, null === (le = this.capture) || void 0 === le || le.setMaxFps(ee.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, Be.c)(),
              level: ee.level,
              maxFps: ee.maxFps,
              reason: ee.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${ee.level} (${ee.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(ee.reason)
        }
      }
      videoUnavailable(ee) {
        var Qe, je;
        null === (Qe = this.capture) || void 0 === Qe || Qe.stop(), this.capture = null, null === (je = this.worker) || void 0 === je || je.terminate(), this.worker = null, this.videoStopped("stopped_error", ee)
      }
      videoStopped(ee, Qe) {
        (0, yQ.m)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = Qe, "stopped_error" === ee && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(ee, Qe))
      }
      setVideoStatus(ee, Qe) {
        this.videoStatus = ee, (0, yQ.m)(ee) || (0, CQ.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, IQ.j)(ee, Qe)
      }
      maybeLogStats(ee) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const Qe = Math.round(1e3 * ee.encodedFrames / ee.windowMs);
        console.warn(`Session replay stats: ${Qe} fps encoded, ${ee.encodeWidth}x${ee.encodeHeight} ${ee.hardwareAcceleration}`)
      }
      onCellular() {
        (0, yQ.m)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var ee;
        null === (ee = this.capture) || void 0 === ee || ee.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const Qe = this.worker;
        this.worker = null, setTimeout((() => {
          null === Qe || void 0 === Qe || Qe.terminate()
        }), 15e3)
      }
      postToWorker(ee) {
        var Qe;
        null === (Qe = this.worker) || void 0 === Qe || Qe.postMessage(ee)
      }
    }
    const sQ = 3 * Te.e / 4,
      bQ = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var dQ = je(43948);
    const kQ = {
        count: 1,
        maxBytes: ge.k
      },
      OQ = "image/jpeg";
    class XQ {
      constructor(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Te.i;
        this.uploader = ee, this.manifest = Qe, this.relay = je, this.keepalive = le, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(ee, Qe) {
        let {
          bytes: je,
          small: le,
          atMs: Me
        } = ee;
        const ae = je.byteLength <= kQ.maxBytes ? je : le;
        null !== ae && (this.latest = {
          bytes: ae,
          small: le,
          atMs: Me
        }, Qe && this.upload())
      }
      upload() {
        var ee, Qe;
        const je = this.latest;
        if (this.stopped || null === je || je.atMs <= (null !== (ee = null === (Qe = this.queued) || void 0 === Qe ? void 0 : Qe.atMs) && void 0 !== ee ? ee : -1 / 0)) return;
        const le = this.takeSequence();
        this.queued = {
          atMs: je.atMs,
          sequence: le
        }, this.uploader.enqueue({
          kind: "still",
          contentType: OQ,
          bytes: je.bytes,
          meta: {
            type: "still",
            atMs: je.atMs,
            sequence: le
          },
          part: {
            sequence: le,
            index: 0,
            slots: kQ
          }
        })
      }
      landed(ee) {
        this.manifest.setStill(ee.atMs, ee.sequence), this.uploader.closeSegment("still", ee.sequence)
      }
      dropped(ee) {
        this.uploader.closeSegment("still", ee.sequence)
      }
      beacon() {
        var ee, Qe, je, le;
        const Me = this.latest;
        if (this.stopped || null === Me || Me.atMs <= (null !== (ee = null === (Qe = this.manifest.contents.still) || void 0 === Qe ? void 0 : Qe.atMs) && void 0 !== ee ? ee : -1 / 0)) return;
        const ae = (null === (je = this.queued) || void 0 === je ? void 0 : je.atMs) === Me.atMs ? this.queued : null;
        if (null !== ae && this.keepalive.isInFlight(OQ)) return void this.manifest.setStill(Me.atMs, ae.sequence);
        const Re = null !== (le = null === ae || void 0 === ae ? void 0 : ae.sequence) && void 0 !== le ? le : this.nextSequence,
          ne = this.uploader.peekTarget("still", Re, 0);
        if (void 0 !== ne)
          for (const Ye of [Me.bytes, Me.small])
            if (null !== Ye && this.sendBeacon(ne, Ye)) return null === ae && this.takeSequence(), void this.manifest.setStill(Me.atMs, Re)
      }
      sendBeacon(ee, Qe) {
        var je, le;
        const Me = null !== (je = null === (le = this.relay) || void 0 === le ? void 0 : le.beacon({
          method: "POST",
          url: ee.url,
          fields: ee.fields
        }, Qe, OQ, this.keepalive)) && void 0 !== je ? je : null;
        if (null !== Me) return Me;
        const {
          form: ae,
          byteLength: Re
        } = (0, dQ.j)(ee, Qe, OQ);
        return this.keepalive.sendUploadBeacon(ee.url, ae, Re)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const ee = this.nextSequence++;
        return this.prefetchNext(), ee
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, OQ, kQ)
      }
    }
    var xQ = je(6372),
      EQ = je(43955),
      VQ = je(43958),
      uQ = je(43976),
      ZQ = je(8540),
      DQ = je(8543);

    function ej(ee) {
      return 50 * Math.floor(ee / 50)
    }
    class Qj {
      constructor() {
        this.writer = new ZQ.d((0, Be.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(ee, Qe, je) {
        null !== ee && (this.setActionBits(ee.getActionBits(), (0, Be.c)()), this.setPointerLocked(ee.isPointerLocked(), (0, Be.c)()), this.unsubscribers.push(ee.onKey(((ee, Qe, le, Me, ae, Re) => {
          const ne = (0, DQ.d)(ee);
          ae || !je ? this.writer.writeKey(ej(Re), ne, Qe, le, Me) : 0 !== ne && null === (0, DQ.h)(ee) && this.writer.writeKey(ej(Re), 0, Qe, le, Me)
        })), ee.onActions(((ee, Qe) => {
          this.setActionBits(ee, Qe)
        })), ee.onPointerLock(((ee, Qe) => {
          this.setPointerLocked(ee, Qe)
        })))), this.unsubscribers.push((0, NQ.S)((() => {
          const ee = (0, NQ.g)();
          this.writer.writeFrame((0, Be.c)() - ee, ee), this.framesSinceFpsSample++, Qe()
        })))
      }
      writeState(ee, Qe) {
        this.writer.writeState((0, Be.c)(), {
          backingWidth: ee.canvas.width,
          backingHeight: ee.canvas.height,
          cssWidth: ee.cssWidth,
          cssHeight: ee.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: ee.renderer,
          pingMs: ee.pingMs,
          hidden: Qe,
          qualityLevel: ee.qualityLevel
        })
      }
      writeEvent(ee) {
        this.writer.writeEvent((0, Be.c)(), ee)
      }
      sampleFps() {
        const ee = performance.now(),
          Qe = ee - this.lastFpsSampleMs,
          je = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = ee, this.framesSinceFpsSample = 0, 0 === je || Qe <= 0 ? null : 1e3 * je / Qe
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const ee = this.writer.chunkStartMs,
          Qe = (0, Be.c)(),
          je = this.writer.takeChunk(Qe);
        return 0 !== this.actionBits && this.writer.writeActions(Qe, this.actionBits), this.pointerLocked && this.writer.writeEvent(Qe, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: je,
          startMs: ee,
          endMs: Qe
        }
      }
      stop() {
        for (const ee of this.unsubscribers) ee();
        this.unsubscribers = []
      }
      setPointerLocked(ee, Qe) {
        ee !== this.pointerLocked && (this.pointerLocked = ee, this.writer.writeEvent(Qe, ee ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(ee, Qe) {
        ee !== this.actionBits && (this.actionBits = ee, this.writer.writeActions(ej(Qe), ee))
      }
    }
    var jj = je(43984);
    class lj {
      constructor(ee, Qe) {
        var je;
        this.recording = ee, this.telemetry = new Qj, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const le = Qe.dryRun ? null : null !== (je = ee.partJoiner) && void 0 !== je ? je : null,
          Me = null === le ? null : (0, Ze.g)(jQ(le)),
          Re = Qe.dryRun ? new dQ.c : new dQ.f((0, Le.b)().segmentUploadUrl, {
            relay: Me
          }),
          ne = Qe.dryRun ? function(ee) {
            var Qe, je, le, Me;
            const Re = ae[ee],
              ne = Xe("replayLowMemoryFps");
            return {
              ...Re,
              maxFps: null !== (Qe = Xe("replayMaxFps")) && void 0 !== Qe ? Qe : Re.maxFps,
              maxMacroblocks: null !== (je = Xe("replayMaxMacroblocks")) && void 0 !== je ? je : Re.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (le = Xe("replayCaptureBudgetMs")) && void 0 !== le ? le : Re.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (Me = Xe("replayCaptureCostFloorMs")) && void 0 !== Me ? Me : Re.captureFrameCostFloorMs,
              softwareEncoderPlatforms: xe("replayEncoder", "software", "hardware", Re.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: xe("replayGrab", "videoFrame", "bitmap", Re.videoFrameGrabPlatforms),
              streamGrabEngines: Ee(Re.streamGrabEngines),
              lowMemoryVideo: null === ne ? Re.lowMemoryVideo : {
                ...Re.lowMemoryVideo,
                maxFps: ne
              }
            }
          }(Qe.platformType) : ee.videoConfig && (re = ee.videoConfig, oe = Qe.platformType, {
            ...ae[oe],
            ...re
          });
        var re, oe;
        const Ke = (0, yQ.c)(ne);
        this.videoConfig = ne && (0, yQ.g)(ne), (0, CQ.k)((0, yQ.m)(Ke) ? "video" : "dom_only", ee), this.manifest = new Ce(ee.recordingId, ee.uploadToken, !Qe.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: ee.expiresAtMs - 6e4,
          onSend: ee => {
            var Qe;
            null === (Qe = this.journal) || void 0 === Qe || Qe.manifestSent(ee)
          },
          onListed: ee => {
            let {
              list: Qe,
              value: je
            } = ee;
            var le, Me;
            if ("videoSegments" === Qe) null === (le = this.video.uploads) || void 0 === le || le.listed(je.sequence, null !== (Me = je.parts) && void 0 !== Me ? Me : null);
            else if ("telemetrySegments" === Qe) {
              var ae;
              null === (ae = this.journal) || void 0 === ae || ae.telemetrySettled(je.sequence)
            } else {
              var Re;
              null === (Re = this.journal) || void 0 === Re || Re.domSettled(je.sequence)
            }
          }
        }), !Qe.dryRun && uQ.e.supported && (this.journal = new aQ(new uQ.e, ee, this.manifest.contents, (0, Le.b)())), this.debug = function() {
          const ee = {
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
          return window.sessionReplayDebug = ee, ee
        }(), this.uploader = new JQ(Re, ee.uploadToken, {
          ...gQ,
          maxBacklogBytes: bQ[Qe.platformType],
          wait: tQ
        }, {
          onUploaded: (ee, Qe) => {
            var je;
            this.debug.uploadedBytesByKind[ee.kind] = (null !== (je = this.debug.uploadedBytesByKind[ee.kind]) && void 0 !== je ? je : 0) + ee.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ee.meta, Qe, ee.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (ee, Qe, je) => {
            var le;
            if (console.warn(`Session replay dropped a ${ee.kind} segment: ${Qe}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ee.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (le = this.video.uploads) || void 0 === le || le.dropped(ee.meta);
            else if ("still" === ee.meta.type) this.stills.dropped(ee.meta);
            else if ("telemetry" === ee.meta.type && null !== je) {
              var Me;
              null === (Me = this.journal) || void 0 === Me || Me.telemetrySettled(je)
            } else if ("dom" === ee.meta.type && null !== je) {
              var ae;
              null === (ae = this.journal) || void 0 === ae || ae.domSettled(je)
            }
          },
          onStopped: ee => {
            this.stop(`uploads refused: ${ee}`)
          }
        }), this.stills = new XQ(this.uploader, this.manifest, Me), this.pageExit = new RQ({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var ee, Qe;
            null === (ee = this.dom) || void 0 === ee || ee.cut(), null === (Qe = this.dom) || void 0 === Qe || Qe.cutAfterNextBatch()
          },
          postToWorker: ee => {
            this.video.postToWorker(ee)
          },
          writeEvent: ee => {
            this.telemetry.writeEvent(ee)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var ee;
            null === (ee = this.video.joiner) || void 0 === ee || ee.releaseAll()
          }
        }), this.video = new HQ({
          recording: ee,
          videoConfig: this.videoConfig,
          joinerAccess: le,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: Qe.dryRun ? {
            logStats: !0 === de.i.getItem("replayLogStats")
          } : Oe,
          platformType: Qe.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, Ke);
        const ie = Qe.dryRun ? function() {
          var ee;
          const Qe = null !== (ee = (0, ke.d)() ? be.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ee ? ee : de.i.getItem("replayPostHogHost");
          return "string" === typeof Qe && Qe.length > 0 ? {
            apiHost: Qe,
            projectApiKey: "dry-run"
          } : null
        }() : ee.posthog;
        if (this.ownFpsMonitor = null === ie ? new jj.e({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, Ye.i.subscribe("sessionReplayLowFps", (ee => {
            let {
              low: Qe
            } = ee;
            this.isStopped || this.onLowFps(Qe)
          })), Ye.i.subscribe("sessionReplayStayProgress", (ee => {
            !this.isStopped && this.manifest.updateCurrentStay(ee) && this.manifest.sendSoon()
          })), Ye.i.subscribe("sessionReplayGameQuit", (ee => {
            let {
              reasons: Qe,
              gameName: je
            } = ee;
            Qe.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(je) && this.pageExit.sendManifest()
          })), null !== Qe.currentGame && (this.listStay(Qe.currentGame), Ye.i.iK("sessionReplayStayOpened", Qe.currentGame.gameNameWithVariation)), this.start(ee.expiresAtMs), this.dom = null, null !== ie) {
          const je = new Ge(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: ee => this.isStopped || this.pageExit.isHiding || document.hidden && !ee
          }, this.journal, new Fe.d, Qe.dryRun ? null : new Ie(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = je, (0, IQ.b)({
            recording: ee,
            posthog: ie,
            videoStatus: this.video.videoStatus,
            dryRun: Qe.dryRun,
            timelineJournal: this.journal,
            onDomBatch: ee => {
              je.add(ee)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var ee, Qe;
        return null !== (ee = null === (Qe = this.videoConfig) || void 0 === Qe ? void 0 : Qe.manifestIntervalMs) && void 0 !== ee ? ee : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(ee) {
        const {
          lobbyName: Qe,
          ...je
        } = ee;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Qe ? je : {
          ...je,
          lobbyName: Qe
        })
      }
      gameJoined(ee) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(ee), Ye.i.iK("sessionReplayStayOpened", ee.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(ee, Qe) {
        this.isStopped || (this.manifest.addCreatorGrant(ee, Qe), this.manifest.send())
      }
      onLowFps(ee) {
        this.lowFpsOpen = ee, ee && this.manifest.flagCurrentGame("lowFps")
      }
      start(ee) {
        const Qe = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var ee;
          this.flushTelemetry(), null === (ee = this.dom) || void 0 === ee || ee.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, ee - Date.now() - 6e4))), this.pageExit.listen(Qe), this.telemetry.attach((0, VQ.c)(), (() => {
          var ee;
          null === (ee = this.video.capture) || void 0 === ee || ee.onAfterRender()
        }), (0, Re.r)(this.recording));
        for (const je of ["error", "unhandledrejection"]) window.addEventListener(je, (ee => {
          (0, EQ.d)(ee) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: Qe
        });
        (0, yQ.d)((() => {
          this.video.onCellular()
        }), Qe), null !== this.journal && (0, xQ.d)(Qe)
      }
      stop(ee) {
        var Qe, je;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${ee}`), this.debug.stoppedReason = ee, this.lifetime.abort();
          for (const ee of this.timers) clearTimeout(ee);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, IQ.m)(), this.telemetry.stop(), this.flushTelemetry(), null === (Qe = this.dom) || void 0 === Qe || Qe.cut(), null === (je = this.dom) || void 0 === je || je.close(), this.video.endVideo(), this.manifest.send(), (0, CQ.k)("events_only", this.recording)
        }
      }
      onStateTick() {
        var ee, Qe;
        const je = this.video.canvasWatch.check();
        if (null === je) return;
        const {
          cssSize: le
        } = this.video.canvasWatch, Me = ne.d.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (ee = je.backing) && void 0 !== ee ? ee : je.canvas,
          cssWidth: le.width,
          cssHeight: le.height,
          renderer: je.renderer,
          pingMs: Me,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= sQ && this.flushTelemetry();
        const ae = this.telemetry.sampleFps(),
          Re = document.hidden ? null : ae;
        if (null === (Qe = this.ownFpsMonitor) || void 0 === Qe || Qe.addSample(Re, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: Re,
            pingMs: Me
          }), null !== this.video.capture) {
          const {
            averageMs: ee,
            fps: Qe,
            grabPath: je
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: ee,
            budgetFps: Qe,
            grabPath: je
          }
        }
      }
      onSegmentUploaded(ee, Qe, je) {
        var le;
        if ("video" === ee.type) null === (le = this.video.uploads) || void 0 === le || le.landed(ee, Qe);
        else if ("still" === ee.type) this.stills.landed(ee);
        else if ("dom" === ee.type) {
          var Me;
          null === (Me = this.journal) || void 0 === Me || Me.domLanded(Qe, ee.chunk), this.manifest.addDomSegment({
            sequence: Qe,
            ...ee.chunk
          })
        } else {
          var ae;
          null === (ae = this.journal) || void 0 === ae || ae.telemetryLanded(Qe, je, ee.startMs, ee.endMs), this.manifest.addTelemetrySegment(Qe, ee.startMs, ee.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: ee,
          startMs: Qe,
          endMs: je
        } = this.telemetry.takeChunk(), le = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: ee,
          meta: {
            type: "telemetry",
            startMs: Qe,
            endMs: je
          }
        });
        var Me;
        null !== le && (null === (Me = this.journal) || void 0 === Me || Me.telemetryQueued(le, ee, Qe, je));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  37087: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le,
      c: () => Me,
      g: () => ne,
      k: () => ae,
      o: () => Re
    });
    const le = 4194304,
      Me = 16777216,
      ae = 25,
      Re = 4096,
      ne = 8192
  },
  37079: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      g: () => Ye,
      h: () => Me,
      k: () => ne,
      o: () => Re,
      p: () => oe,
      t: () => re,
      u: () => Ke
    });
    var le = je(37087);
    const Me = "/v1/part",
      ae = "/v1/finish",
      Re = "/v1/release",
      ne = "/v1/relay",
      Ye = le.b,
      re = 6e4,
      oe = 15e3;

    function Ke(ee) {
      return Math.ceil(ee / 16384 * 1e3)
    }
  },
  8540: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ge,
      e: () => te
    });
    var le = je(8543);
    const Me = 827609666,
      ae = 2,
      Re = 1,
      ne = 13,
      Ye = 1,
      re = 2,
      oe = 3,
      Ke = 4,
      ie = 5,
      Ae = 7,
      we = 19,
      fe = 6,
      Ne = 7,
      Pe = 7,
      me = 1,
      pe = 2,
      ce = 4,
      ve = 65535,
      Se = 10,
      he = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      Ge = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function Fe(ee) {
      return Math.max(0, Math.min(ve, Math.round(ee)))
    }
    class ge {
      constructor(ee) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(ee)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - ne
      }
      writeFrame(ee, Qe) {
        this.reserve(Ae);
        const je = this.view,
          le = this.length;
        je.setUint8(le, Ye), je.setUint32(le + 1, this.timeUnits(ee), !0), je.setUint16(le + 5, Fe(100 * Qe), !0), this.length += Ae
      }
      writeState(ee, Qe) {
        this.reserve(we);
        const je = this.view,
          le = this.length;
        je.setUint8(le, re), je.setUint32(le + 1, this.timeUnits(ee), !0), je.setUint16(le + 5, Fe(Qe.backingWidth), !0), je.setUint16(le + 7, Fe(Qe.backingHeight), !0), je.setUint16(le + 9, Fe(Qe.cssWidth), !0), je.setUint16(le + 11, Fe(Qe.cssHeight), !0), je.setUint16(le + 13, Fe(100 * Qe.devicePixelRatio), !0), je.setUint8(le + 15, he.indexOf(Qe.renderer)), je.setUint16(le + 16, null === Qe.pingMs ? ve : Fe(Math.min(Qe.pingMs, ve - 1)), !0), je.setUint8(le + 18, (Qe.hidden ? 1 : 0) | (7 & Qe.qualityLevel) << 1), this.length += we
      }
      writeEvent(ee, Qe) {
        this.reserve(fe);
        const je = this.length;
        this.view.setUint8(je, oe), this.view.setUint32(je + 1, this.timeUnits(ee), !0), this.view.setUint8(je + 5, Ge.indexOf(Qe)), this.length += fe
      }
      writeActions(ee, Qe) {
        this.reserve(Ne);
        const je = this.length;
        this.view.setUint8(je, Ke), this.view.setUint32(je + 1, this.timeUnits(ee), !0), this.view.setUint16(je + 5, Qe, !0), this.length += Ne
      }
      writeKey(ee, Qe, je, le, Me) {
        this.reserve(Pe);
        const ae = this.length;
        this.view.setUint8(ae, ie), this.view.setUint32(ae + 1, this.timeUnits(ee), !0), this.view.setUint8(ae + 5, Qe), this.view.setUint8(ae + 6, (je ? me : 0) | (le ? pe : 0) | (Me ? ce : 0)), this.length += Pe
      }
      takeChunk(ee) {
        const Qe = this.buffer.slice(0, this.length);
        return this.startChunk(ee), Qe
      }
      startChunk(ee) {
        this.baseEpochMs = ee, this.view.setUint32(0, Me, !0), this.view.setUint8(4, ae), this.view.setFloat64(5, ee, !0), this.length = ne
      }
      timeUnits(ee) {
        return Math.max(0, Math.round((ee - this.baseEpochMs) * Se))
      }
      reserve(ee) {
        if (this.length + ee <= this.buffer.byteLength) return;
        const Qe = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(Qe).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = Qe, this.view = new DataView(Qe)
      }
    }

    function te(ee) {
      const Qe = new DataView(ee),
        je = ee.byteLength < ne ? 0 : Qe.getUint8(4);
      if (je < Re || je > ae || Qe.getUint32(0, !0) !== Me) throw new Error(`Not a version ${Re}-${ae} replay telemetry chunk`);
      const Fe = Qe.getFloat64(5, !0),
        ge = {
          baseEpochMs: Fe,
          inputRecorded: je >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        te = ee => Fe + Qe.getUint32(ee, !0) / Se;
      let Be = ne;
      for (; Be < ee.byteLength;) {
        const ee = Qe.getUint8(Be);
        if (ee === Ye) ge.frames.push({
          atMs: te(Be + 1),
          cpuFrameMs: Qe.getUint16(Be + 5, !0) / 100
        }), Be += Ae;
        else if (ee === re) {
          var ze;
          const ee = Qe.getUint16(Be + 16, !0),
            je = Qe.getUint8(Be + 18);
          ge.states.push({
            atMs: te(Be + 1),
            backingWidth: Qe.getUint16(Be + 5, !0),
            backingHeight: Qe.getUint16(Be + 7, !0),
            cssWidth: Qe.getUint16(Be + 9, !0),
            cssHeight: Qe.getUint16(Be + 11, !0),
            devicePixelRatio: Qe.getUint16(Be + 13, !0) / 100,
            renderer: null !== (ze = he[Qe.getUint8(Be + 15)]) && void 0 !== ze ? ze : "unknown",
            pingMs: ee === ve ? null : ee,
            hidden: 1 === (1 & je),
            qualityLevel: je >> 1 & 7
          }), Be += we
        } else if (ee === oe) {
          var Le;
          ge.events.push({
            atMs: te(Be + 1),
            event: null !== (Le = Ge[Qe.getUint8(Be + 5)]) && void 0 !== Le ? Le : "none"
          }), Be += fe
        } else if (ee === Ke && ge.inputRecorded) ge.actions.push({
          atMs: te(Be + 1),
          bits: Qe.getUint16(Be + 5, !0)
        }), Be += Ne;
        else {
          if (ee !== ie || !ge.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ee} at byte ${Be}`);
          {
            var Te;
            const ee = Qe.getUint8(Be + 6);
            ge.keys.push({
              atMs: te(Be + 1),
              code: null !== (Te = le.c[Qe.getUint8(Be + 5)]) && void 0 !== Te ? Te : le.c[0],
              down: 0 !== (ee & me),
              bound: 0 !== (ee & pe),
              inPlay: 0 !== (ee & ce)
            }), Be += Pe
          }
        }
      }
      return ge
    }
  },
  39308: ee => {
    ee.exports = function(ee, Qe, je, le) {
      var Me = self || window;
      try {
        try {
          var ae;
          try {
            ae = new Me.Blob([ee])
          } catch (re) {
            (ae = new(Me.BlobBuilder || Me.WebKitBlobBuilder || Me.MozBlobBuilder || Me.MSBlobBuilder)).append(ee), ae = ae.getBlob()
          }
          var Re = Me.URL || Me.webkitURL,
            ne = Re.createObjectURL(ae),
            Ye = new Me[Qe](ne, je);
          return Re.revokeObjectURL(ne), Ye
        } catch (re) {
          return new Me[Qe]("data:application/javascript,".concat(encodeURIComponent(ee)), je)
        }
      } catch (re) {
        if (!le) throw Error("Inline worker is not supported");
        return new Me[Qe](le, je)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);