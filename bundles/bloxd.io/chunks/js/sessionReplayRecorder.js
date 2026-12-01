export const id = 67;
export const ids = [67];
export const modules = {
  42444: (ee, Me, Pe) => {
    function Be() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function fe(ee) {
      return ee instanceof Uint8Array && (!Be() || !Buffer.isBuffer(ee))
    }

    function Ee(ee) {
      return ee instanceof ArrayBuffer
    }

    function Ne(ee) {
      return !!Be() && Buffer.isBuffer(ee)
    }
    var Qe = Pe(42453).e,
      Fe = Pe(42457).d,
      ge = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Me.c = function(ee) {
      if (!fe(ee) && !Ee(ee) && !Ne(ee)) throw new TypeError(ge);
      var Me = !1,
        Pe = !1;
      fe(ee) ? Me = !0 : Ee(ee) && (Pe = !0, ee = new Uint8Array(ee));
      var Be, Qe, Ue, Ke = new Fe(ee),
        ke = Ke.maxCompressedLength();
      if (Me ? (Be = new Uint8Array(ke), Ue = Ke.compressToBuffer(Be)) : Pe ? (Be = new ArrayBuffer(ke), Qe = new Uint8Array(Be), Ue = Ke.compressToBuffer(Qe)) : (Be = Buffer.alloc(ke), Ue = Ke.compressToBuffer(Be)), !Be.slice) {
        var ie = new Uint8Array(Array.prototype.slice.call(Be, 0, Ue));
        if (Me) return ie;
        if (Pe) return ie.buffer;
        throw new Error("Not implemented")
      }
      return Be.slice(0, Ue)
    }
  },
  42457: (ee, Me) => {
    var Pe = new Array(15);

    function Be(ee, Me) {
      return 506832829 * ee >>> Me
    }

    function fe(ee, Me) {
      return ee[Me] + (ee[Me + 1] << 8) + (ee[Me + 2] << 16) + (ee[Me + 3] << 24)
    }

    function Ee(ee, Me, Pe) {
      return ee[Me] === ee[Pe] && ee[Me + 1] === ee[Pe + 1] && ee[Me + 2] === ee[Pe + 2] && ee[Me + 3] === ee[Pe + 3]
    }

    function Ne(ee, Me, Pe, Be, fe) {
      return Pe <= 60 ? (Be[fe] = Pe - 1 << 2, fe += 1) : Pe < 256 ? (Be[fe] = 240, Be[fe + 1] = Pe - 1, fe += 2) : (Be[fe] = 244, Be[fe + 1] = Pe - 1 & 255, Be[fe + 2] = Pe - 1 >>> 8, fe += 3),
        function(ee, Me, Pe, Be, fe) {
          var Ee;
          for (Ee = 0; Ee < fe; Ee++) Pe[Be + Ee] = ee[Me + Ee]
        }(ee, Me, Be, fe, Pe), fe + Pe
    }

    function Qe(ee, Me, Pe, Be) {
      return Be < 12 && Pe < 2048 ? (ee[Me] = 1 + (Be - 4 << 2) + (Pe >>> 8 << 5), ee[Me + 1] = 255 & Pe, Me + 2) : (ee[Me] = 2 + (Be - 1 << 2), ee[Me + 1] = 255 & Pe, ee[Me + 2] = Pe >>> 8, Me + 3)
    }

    function Fe(ee, Me, Pe, Be) {
      for (; Be >= 68;) Me = Qe(ee, Me, Pe, 64), Be -= 64;
      return Be > 64 && (Me = Qe(ee, Me, Pe, 60), Be -= 60), Qe(ee, Me, Pe, Be)
    }

    function ge(ee, Me, Qe, ge, Ue) {
      for (var Ke = 1; 1 << Ke <= Qe && Ke <= 14;) Ke += 1;
      var ke = 32 - (Ke -= 1);
      "undefined" === typeof Pe[Ke] && (Pe[Ke] = new Uint16Array(1 << Ke));
      var ie, de = Pe[Ke];
      for (ie = 0; ie < de.length; ie++) de[ie] = 0;
      var me, Oe, Re, ue, Ze, Se, re, Ie, De, be, ve = Me + Qe,
        ne = Me,
        Ae = Me,
        ae = !0;
      if (Qe >= 15)
        for (me = ve - 15, Re = Be(fe(ee, Me += 1), ke); ae;) {
          Se = 32, ue = Me;
          do {
            if (Oe = Re, re = Se >>> 5, Se += 1, ue = (Me = ue) + re, Me > me) {
              ae = !1;
              break
            }
            Re = Be(fe(ee, ue), ke), Ze = ne + de[Oe], de[Oe] = Me - ne
          } while (!Ee(ee, Me, Ze));
          if (!ae) break;
          Ue = Ne(ee, Ae, Me - Ae, ge, Ue);
          do {
            for (Ie = Me, De = 4; Me + De < ve && ee[Me + De] === ee[Ze + De];) De += 1;
            if (Me += De, Ue = Fe(ge, Ue, Ie - Ze, De), Ae = Me, Me >= me) {
              ae = !1;
              break
            }
            de[Be(fe(ee, Me - 1), ke)] = Me - 1 - ne, Ze = ne + de[be = Be(fe(ee, Me), ke)], de[be] = Me - ne
          } while (Ee(ee, Me, Ze));
          if (!ae) break;
          Re = Be(fe(ee, Me += 1), ke)
        }
      return Ae < ve && (Ue = Ne(ee, Ae, ve - Ae, ge, Ue)), Ue
    }

    function Ue(ee) {
      this.array = ee
    }
    Ue.prototype.maxCompressedLength = function() {
      var ee = this.array.length;
      return 32 + ee + Math.floor(ee / 6)
    }, Ue.prototype.compressToBuffer = function(ee) {
      var Me, Pe = this.array,
        Be = Pe.length,
        fe = 0,
        Ee = 0;
      for (Ee = function(ee, Me, Pe) {
          do {
            Me[Pe] = 127 & ee, (ee >>>= 7) > 0 && (Me[Pe] += 128), Pe += 1
          } while (ee > 0);
          return Pe
        }(Be, ee, Ee); fe < Be;) Ee = ge(Pe, fe, Me = Math.min(Be - fe, 65536), ee, Ee), fe += Me;
      return Ee
    }, Me.d = Ue
  },
  42453: (ee, Me) => {
    var Pe = [0, 255, 65535, 16777215, 4294967295];

    function Be(ee, Me, Pe, Be, fe) {
      var Ee;
      for (Ee = 0; Ee < fe; Ee++) Pe[Be + Ee] = ee[Me + Ee]
    }

    function fe(ee, Me, Pe, Be) {
      var fe;
      for (fe = 0; fe < Be; fe++) ee[Me + fe] = ee[Me - Pe + fe]
    }

    function Ee(ee) {
      this.array = ee, this.pos = 0
    }
    Ee.prototype.readUncompressedLength = function() {
      for (var ee, Me, Pe = 0, Be = 0; Be < 32 && this.pos < this.array.length;) {
        if (ee = this.array[this.pos], this.pos += 1, (Me = 127 & ee) << Be >>> Be !== Me) return -1;
        if (Pe |= Me << Be, ee < 128) return Pe;
        Be += 7
      }
      return -1
    }, Ee.prototype.uncompressToBuffer = function(ee) {
      for (var Me, Ee, Ne, Qe, Fe = this.array, ge = Fe.length, Ue = this.pos, Ke = 0; Ue < Fe.length;)
        if (Me = Fe[Ue], Ue += 1, 0 === (3 & Me)) {
          if ((Ee = 1 + (Me >>> 2)) > 60) {
            if (Ue + 3 >= ge) return !1;
            Ne = Ee - 60, Ee = 1 + ((Ee = Fe[Ue] + (Fe[Ue + 1] << 8) + (Fe[Ue + 2] << 16) + (Fe[Ue + 3] << 24)) & Pe[Ne]), Ue += Ne
          }
          if (Ue + Ee > ge) return !1;
          Be(Fe, Ue, ee, Ke, Ee), Ue += Ee, Ke += Ee
        } else {
          switch (3 & Me) {
            case 1:
              Ee = 4 + (Me >>> 2 & 7), Qe = Fe[Ue] + (Me >>> 5 << 8), Ue += 1;
              break;
            case 2:
              if (Ue + 1 >= ge) return !1;
              Ee = 1 + (Me >>> 2), Qe = Fe[Ue] + (Fe[Ue + 1] << 8), Ue += 2;
              break;
            case 3:
              if (Ue + 3 >= ge) return !1;
              Ee = 1 + (Me >>> 2), Qe = Fe[Ue] + (Fe[Ue + 1] << 8) + (Fe[Ue + 2] << 16) + (Fe[Ue + 3] << 24), Ue += 4
          }
          if (0 === Qe || Qe > Ke) return !1;
          fe(ee, Ke, Qe, Ee), Ke += Ee
        } return !0
    }, Me.e = Ee
  },
  42434: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      SessionReplayRecorder: () => BP
    });
    const Be = {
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
      fe = {
        ...Be,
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
      Ee = {
        desktop: Be,
        mobile: fe,
        tablet: fe
      };
    var Ne = Pe(4020),
      Qe = Pe(26),
      Fe = Pe(36104),
      ge = Pe(4850);
    const Ue = [2, 4, 9, 3],
      Ke = ge.e,
      ke = [Ke.MouseInteraction, Ke.MouseMove, Ke.TouchMove],
      ie = [Ke.MouseMove, Ke.MouseInteraction, Ke.Scroll, Ke.ViewportResize, Ke.Input, Ke.TouchMove, Ke.MediaInteraction, Ke.Drag],
      de = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function me(ee) {
      if ("object" !== typeof ee || null === ee || Array.isArray(ee)) return !1;
      const Me = ee.timestamp;
      return "number" === typeof Me && Me > 0 && Me <= 864e13
    }

    function Oe(ee) {
      var Me;
      return ee.type === ge.b.IncrementalSnapshot ? null === (Me = ee.data) || void 0 === Me ? void 0 : Me.source : void 0
    }
    class Re {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(ee) {
        this.eventCount++;
        const Me = Oe(ee);
        this.timestamps.push(ee.timestamp), this.active.push(function(ee) {
          var Me;
          return ie.includes(Oe(ee)) || ee.type === ge.b.Custom && (null === (Me = ee.data) || void 0 === Me ? void 0 : Me.tag) === ge.n.active
        }(ee));
        const Pe = function(ee) {
          var Me;
          const Pe = ee.data;
          if (ee.type === ge.b.Custom && "$json_ld" === (null === Pe || void 0 === Pe ? void 0 : Pe.tag)) return;
          const Be = "string" === typeof(null === Pe || void 0 === Pe ? void 0 : Pe.href) ? Pe.href.trim() : void 0,
            fe = "string" === typeof(null === Pe || void 0 === Pe || null === (Me = Pe.payload) || void 0 === Me ? void 0 : Me.href) ? Pe.payload.href.trim() : void 0;
          return Be || fe || void 0
        }(ee);
        Pe && this.addUrl(Pe), Me === Ke.MouseInteraction && Ue.includes(ee.data.type) && this.clickCount++, Me === Ke.Input && this.keypressCount++, ke.includes(Me) && this.mouseActivityCount++;
        const Be = ee.data;
        if (ee.type === ge.b.Plugin && "rrweb/console@1" === (null === Be || void 0 === Be ? void 0 : Be.plugin)) {
          var fe;
          const ee = de.get(null === (fe = Be.payload) || void 0 === fe ? void 0 : fe.level);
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
        const Me = ee.slice(0, Fe.t);
        this.firstUrl ??= Me, this.urls.size < Fe.p && !this.urls.has(Me) && this.urlsLength + Me.length <= Fe.l && (this.urls.add(Me), this.urlsLength += Me.length)
      }
      activeMs() {
        var ee;
        const Me = this.timestamps.map(((ee, Me) => Me)).sort(((ee, Me) => this.timestamps[ee] - this.timestamps[Me]));
        let Pe = 0,
          Be = null,
          fe = 0;
        for (const Ne of Me) {
          const ee = this.timestamps[Ne],
            Me = this.active[Ne],
            Qe = !Be || Me && !Be.isActive || Be.isActive && fe + 5e3 < ee;
          var Ee;
          if (fe = Me ? ee : fe, Qe) null !== (Ee = Be) && void 0 !== Ee && Ee.isActive && (Pe += Math.max(1, Be.end - Be.start)), Be = {
            start: ee,
            end: ee,
            isActive: Me
          };
          else Be.end = ee
        }
        return null !== (ee = Be) && void 0 !== ee && ee.isActive && (Pe += Math.max(1, Be.end - Be.start)), Math.floor(Pe)
      }
    }
    const ue = Fe.i / 3;
    class Ze {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = ee, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Re, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get iK() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(ee) {
        const Me = ee.events.filter(me),
          Pe = Me.map((Me => JSON.stringify([ee.windowId, Me]) + "\n"));
        if (0 === Pe.length) return [];
        const Be = [],
          fe = Pe.reduce(((ee, Me) => ee + Me.length), 0);
        !this.iK && this.chars + fe > this.chunkChars && Be.push(this.finish());
        let Ee = !1;
        return Me.forEach(((ee, Me) => {
          const fe = Pe[Me];
          !this.iK && this.chars + fe.length > this.chunkChars && (Be.push(this.finish()), Ee = !1), Ee || (this.counter.addMessage(), Ee = !0), this.counter.addEvent(ee), this.lines.push(fe), this.chars += fe.length, this.startMs = Math.min(this.startMs, ee.timestamp), this.endMs = Math.max(this.endMs, ee.timestamp), this.holdsSnapshot ||= ee.type === ge.b.FullSnapshot || ee.type === ge.b.Meta
        })), Be.filter((ee => null !== ee))
      }
      finish() {
        if (this.iK) return null;
        const {
          startMs: ee,
          endMs: Me,
          counter: Pe,
          holdsSnapshot: Be,
          chunkIndex: fe,
          tailedChars: Ee
        } = this, Ne = {
          text: this.lines.join(""),
          startMs: ee,
          endMs: Me,
          counter: Pe,
          holdsSnapshot: Be,
          chunkIndex: fe,
          tailedChars: Ee
        };
        return this.reset(), Ne
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > ue) return null;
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
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Re, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function Se(ee) {
      let {
        text: Me
      } = ee;
      return Me.length <= ue
    }

    function re(ee) {
      const {
        text: Me,
        startMs: Pe,
        endMs: Be,
        counter: fe,
        chunkIndex: Ee,
        tailedChars: Ne
      } = ee;
      return Ne !== Me.length && Se(ee) ? {
        chunkIndex: Ee,
        fromChar: Ne,
        text: Me.slice(Ne),
        startMs: Pe,
        endMs: Be,
        summary: fe.finish(0)
      } : null
    }

    function Ie(ee, Me) {
      let {
        startMs: Pe,
        endMs: Be,
        counter: fe,
        holdsSnapshot: Ee
      } = ee, {
        bytes: Ne,
        inflatedBytes: Qe
      } = Me;
      return Ne.byteLength > Fe.e || Qe > Fe.i ? (console.warn(`Session replay: dropped a ${Qe}-byte page recording chunk, over the size limits`), null) : {
        bytes: Ne,
        startMs: Pe,
        endMs: Be,
        summary: fe.finish(Qe),
        holdsSnapshot: Ee
      }
    }
    var De = Pe(42436);
    class be {
      constructor(ee, Me, Pe, Be, fe) {
        this.uploader = ee, this.timing = Me, this.journal = Pe, this.packer = Be, this.exit = fe, this.writer = new Ze, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(ee) {
        this.pack(this.writer.add(ee)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const Me = this.journal;
        null === Me || null !== this.tailTimer || this.writer.iK || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const ee = this.writer.takeTail();
          null !== ee && Me.domTail(ee)
        }), 3e3))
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
        if (!this.tickedSinceVideoCut || this.writer.iK) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const ee = this.packing[this.packing.length - 1];
        return void 0 !== ee ? new Promise((Me => {
          const Pe = ee.onQueued;
          ee.onQueued = () => {
            null === Pe || void 0 === Pe || Pe(), Me()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(ee) {
        const Me = ee.filter((ee => {
            const Me = function(ee) {
              let {
                text: Me
              } = ee;
              return Me.length <= Fe.i || (console.warn(`Session replay: dropped a page recording chunk of ${Me.length} characters, over the size limits`), !1)
            }(ee);
            var Pe;
            Me || (null === (Pe = this.journal) || void 0 === Pe || Pe.domTailDropped(ee.chunkIndex));
            return Me
          })),
          Pe = this.journalWorks() && Me.every((ee => Se(ee))) && this.packing.every((ee => ee.journalled));
        if (this.timing.packsNow(Pe)) {
          for (const ee of Me) this.packing.push({
            text: ee,
            packed: null,
            journalled: this.tailHolds(ee)
          });
          for (const ee of [...this.packing]) this.packHere(ee);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const Be of Me) {
          const ee = null === this.journal ? null : re(Be);
          null !== ee && this.journal.domTail(ee);
          const Me = {
            text: Be,
            packed: null,
            journalled: this.tailHolds(Be)
          };
          this.packing.push(Me), this.packer.pack(Be.text).then((ee => {
            Me.packed = ee, this.queuePacked()
          }), (() => {
            this.packHere(Me), this.queuePacked()
          }))
        }
      }
      packHere(ee) {
        const Me = this.packing.indexOf(ee);
        if (!(Me < 0)) try {
          ee.packed ??= (0, De.e)(ee.text.text)
        } catch (fe) {
          var Pe, Be;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", fe), this.packing.splice(Me, 1), null === (Pe = this.journal) || void 0 === Pe || Pe.domTailDropped(ee.text.chunkIndex), null === (Be = ee.onQueued) || void 0 === Be || Be.call(ee)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(ee) {
        return this.journalWorks() && Se(ee)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: ee,
            packed: Me,
            onQueued: Pe
          } = this.packing.shift();
          this.enqueue(ee.chunkIndex, Ie(ee, Me)), null === Pe || void 0 === Pe || Pe()
        }
      }
      enqueue(ee, Me) {
        var Pe, Be;
        if (null === Me) return void(null === (Be = this.journal) || void 0 === Be || Be.domTailDropped(ee));
        const {
          startMs: fe,
          endMs: Ee,
          summary: Ne,
          holdsSnapshot: Qe
        } = Me, Fe = Me.bytes.buffer, ge = {
          startMs: fe,
          endMs: Ee,
          byteLength: Fe.byteLength,
          summary: Ne
        }, Ue = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: Fe,
          meta: {
            type: "dom",
            chunk: ge
          },
          dropLast: Qe
        };
        if (null !== (Pe = this.exit) && void 0 !== Pe && Pe.takes(Fe.byteLength)) return void this.exit.send(Ue, ee);
        const Ke = this.uploader.enqueue(Ue);
        var ke, ie;
        null === Ke ? null === (ke = this.journal) || void 0 === ke || ke.domTailDropped(ee) : null === (ie = this.journal) || void 0 === ie || ie.domQueued(Ke, Fe, ge, ee)
      }
    }
    var ve = Pe(42461),
      ne = Pe(42479),
      Ae = Pe(4656),
      ae = Pe(42466),
      oe = Pe(7688),
      we = Pe(42473),
      Je = Pe(42482),
      Xe = Pe(42489),
      le = Pe(42494);

    function Ge() {
      return (0, we.c)().manifestUrl
    }
    const Ve = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class ye {
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = Me, this.sendEnabled = Pe, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...Ve,
          ...Be
        };
        const fe = Math.round((0, ae.b)());
        this.manifest = {
          recordingId: ee,
          startedAtMs: fe,
          endedAtMs: fe,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(ee, Me, Pe) {
        const Be = {
            sequence: ee,
            ...Me,
            startMs: Math.round(Me.startMs),
            endMs: Math.round(Me.endMs),
            ...null === Pe ? {} : {
              parts: Pe
            }
          },
          fe = this.manifest.videoSegments.findIndex((Me => Me.sequence === ee)); - 1 === fe ? this.manifest.videoSegments.push(Be) : this.manifest.videoSegments[fe] = Be, this.sendSoon()
      }
      setStill(ee, Me) {
        var Pe, Be;
        ee > (null !== (Pe = null === (Be = this.manifest.still) || void 0 === Be ? void 0 : Be.atMs) && void 0 !== Pe ? Pe : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(ee),
          sequence: Me
        }, this.sendSoon())
      }
      addTelemetrySegment(ee, Me, Pe) {
        this.manifest.telemetrySegments.push({
          sequence: ee,
          startMs: Math.round(Me),
          endMs: Math.round(Pe)
        }), this.sendSoon()
      }
      addDomSegment(ee) {
        this.pendingDom.add(ee), this.sendSoon(2e3)
      }
      addCreatorGrant(ee, Me) {
        this.creatorGrants.set(ee, Me)
      }
      gameJoined(ee) {
        this.gameLeft(), this.manifest.games.push({
          ...ee,
          joinedAtMs: Math.round((0, ae.b)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(ee) {
        const Me = this.manifest.games.at(-1);
        return !(!Me || (null === ee ? null !== Me.leftAtMs : Me.gameNameWithVariation !== ee)) && (Me.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(ee) {
        const Me = this.manifest.games.at(-1);
        Me && null === Me.leftAtMs && (Me[ee] = !0)
      }
      updateCurrentStay(ee) {
        var Me, Pe, Be;
        const fe = this.manifest.games.at(-1);
        if (!fe || null !== fe.leftAtMs) return !1;
        const Ee = (0, oe.m)(fe.furthestStep, ee.furthestStep),
          Ne = Math.max(null !== (Me = fe.unboundKeyPresses) && void 0 !== Me ? Me : 0, null !== (Pe = ee.unboundKeyPresses) && void 0 !== Pe ? Pe : 0);
        return (Ee !== fe.furthestStep || Ne !== (null !== (Be = fe.unboundKeyPresses) && void 0 !== Be ? Be : 0)) && (void 0 !== Ee && (fe.furthestStep = Ee), Ne > 0 && (fe.unboundKeyPresses = Ne), !0)
      }
      gameLeft() {
        const ee = this.manifest.games.at(-1);
        ee && null === ee.leftAtMs && (ee.leftAtMs = Math.round((0, ae.b)()))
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
        var Me;
        if (this.sending) return void(this.queuedSend = Le(null !== (Me = this.queuedSend) && void 0 !== Me ? Me : [], ee));
        const Pe = this.prepareSend(ee);
        null !== Pe && (this.sending = !0, this.postInTurn(Pe).then((ee => {
          this.sending = !1, this.retries = "retryLater" === ee ? this.retries + 1 : 0;
          const Me = this.queuedSend;
          null !== Me ? (this.queuedSend = null, this.send(Me)) : "retryLater" === ee && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: Pe
          }
          of null !== (Me = this.prepareSend(ee)) && void 0 !== Me ? Me : []) {
          var Me;
          Je.f.sendBeacon(Ge(), JSON.stringify(Pe)) || (0, Xe.c)(Ge(), Pe)
        }
      }
      async postInTurn(ee) {
        for (const {
            request: Me,
            items: Pe
          }
          of ee) {
          const ee = await (0, Xe.c)(Ge(), Me);
          if ("retryLater" === ee) return ee;
          for (const Me of Pe) Me.ack("uploaded" === ee);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(ee, Me) {
        const Pe = Date.now() + ee;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= Pe) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const Be = setTimeout((() => {
          this.send(Me())
        }), ee);
        this.sendTimer = {
          timer: Be,
          dueMs: Pe
        }
      }
      prepareSend(ee) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, ae.b)());
        const Me = this.pendingItems(ee);
        return this.options.onSend({
          ...this.manifest,
          games: Me.flatMap((ee => "games" === ee.list ? [ee.value] : []))
        }), (0, le.c)(this.requestBase(this.manifest.endedAtMs), Me)
      }
      requestBase(ee) {
        const {
          recordingId: Me,
          startedAtMs: Pe,
          still: Be
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: Me,
            startedAtMs: Pe,
            endedAtMs: ee,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === Be ? {} : {
              still: Be
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(ee) {
        const Me = [];
        for (const Be of this.creatorGrants.values()) this.ackedGrants.has(Be) || Me.push({
          list: "creatorGrants",
          value: Be,
          ack: () => {
            this.ackedGrants.add(Be)
          }
        });
        for (const Be of this.manifest.games) {
          const ee = JSON.stringify(Be);
          this.ackedGames.get(Be) !== ee && Me.push({
            list: "games",
            value: {
              ...Be
            },
            ack: () => {
              this.ackedGames.set(Be, ee)
            }
          })
        }
        for (const Be of this.manifest.videoSegments) this.ackedVideo.get(Be.sequence) !== Be && Me.push({
          list: "videoSegments",
          value: Be,
          ack: ee => {
            this.ackedVideo.set(Be.sequence, Be), ee && this.options.onListed({
              list: "videoSegments",
              value: Be
            })
          }
        });
        const Pe = new Set;
        for (const Be of this.manifest.telemetrySegments) Pe.add(Be.sequence), this.ackedTelemetry.has(Be) || Me.push({
          list: "telemetrySegments",
          value: Be,
          ack: ee => {
            this.ackedTelemetry.add(Be), ee && this.options.onListed({
              list: "telemetrySegments",
              value: Be
            })
          }
        });
        for (const Be of this.pendingDom) Me.push({
          list: "domSegments",
          value: Be,
          ack: ee => {
            this.pendingDom.delete(Be), ee && this.options.onListed({
              list: "domSegments",
              value: Be
            })
          }
        });
        for (const Be of Le([], ee)) Pe.has(Be.sequence) || Me.push({
          list: "telemetrySegments",
          value: Be,
          ack: () => {}
        });
        return Me
      }
    }

    function Le(ee, Me) {
      const Pe = [...ee];
      for (const Be of Me) Pe.some((ee => ee.sequence === Be.sequence)) || Pe.push({
        sequence: Be.sequence,
        startMs: Math.round(Be.startMs),
        endMs: Math.round(Be.endMs)
      });
      return Pe
    }
    class Ce {
      constructor(ee, Me, Pe, Be) {
        this.manifest = ee, this.uploader = Me, this.journal = Pe, this.leaving = Be
      }
      takes(ee) {
        return this.leaving() && ee <= ne.b
      }
      send(ee, Me) {
        var Pe;
        const Be = this.uploader.takeSequence("dom"),
          {
            chunk: fe
          } = ee.meta;
        null === (Pe = this.journal) || void 0 === Pe || Pe.domQueued(Be, ee.bytes, fe, Me);
        const Ee = this.manifest.requestBase(Math.max(Math.round((0, ae.b)()), fe.endMs)),
          Ne = {
            ...Ee,
            manifest: {
              ...Ee.manifest,
              domSegments: [{
                sequence: Be,
                ...fe
              }]
            },
            domChunks: [(0, Ae.g)(new Uint8Array(ee.bytes))]
          };
        (0, Xe.c)(Ge(), Ne).then((Me => {
          var Pe;
          "uploaded" === Me ? null === (Pe = this.journal) || void 0 === Pe || Pe.domSettled(Be) : this.uploader.enqueue({
            ...ee,
            sequence: Be
          })
        }))
      }
    }
    var We = Pe(4274),
      Ye = Pe(105),
      Te = Pe(121),
      xe = Pe(36),
      He = Pe(5718);
    const qe = {
      logStats: !1
    };

    function ze(ee) {
      const Me = xe.k.getItem(ee);
      return "number" === typeof Me && Number.isFinite(Me) ? Me : null
    }

    function pe(ee, Me, Pe, Be) {
      const fe = xe.k.getItem(ee);
      return fe === Me ? [(0, Ye.getOperatingSystem)()] : fe === Pe ? [] : Be
    }

    function ce(ee) {
      const Me = xe.k.getItem("replayGrab");
      return "stream" === Me ? [(0, We.e)()] : "videoFrame" === Me || "bitmap" === Me ? [] : ee
    }
    var je = Pe(36096),
      se = Pe(1378),
      he = Pe(42498),
      te = Pe(42502);

    function eM(ee) {
      return `replayJoiner/${ee}`
    }
    class MM {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Je.f;
        this.baseUrl = ee, this.keepalive = Me
      }
      postPart(ee, Me) {
        const Pe = (0, he.e)(ee, Me),
          Be = je.v + (0, je.z)(Pe.size);
        return this.post(je.j, Pe, Pe.size, Be, ee.sequence)
      }
      finish(ee) {
        const Me = JSON.stringify(ee);
        return this.post(je.b, Me, (0, Je.g)(Me), 2 * je.v, ee.sequence)
      }
      release(ee) {
        return !this.keepalive.isInFlight(eM(ee.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${je.r}`, JSON.stringify(ee))
      }
      async post(ee, Me, Pe, Be, fe) {
        const Ee = `${this.baseUrl}${ee}`,
          Ne = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Me,
            signal: (0, se.w)(Be)
          },
          Qe = Pe <= Je.e ? await this.keepalive.fetch(Ee, Ne, Pe, eM(fe)) : await fetch(Ee, Ne);
        if (!Qe.ok) throw new te.e(`Part joiner ${ee} failed with ${Qe.status}`, Qe.status);
        return await Qe.json()
      }
    }

    function PM(ee) {
      return {
        releaseUrl: `${ee.url}${je.r}`,
        token: ee.token,
        relay: {
          url: `${ee.url}${je.n}`,
          maxBytes: je.f
        }
      }
    }
    var BM = Pe(5732);

    function fM(ee) {
      return {
        ...ee,
        videoSegments: [],
        telemetrySegments: [],
        games: ee.games.map((ee => ({
          ...ee
        })))
      }
    }
    class EM {
      constructor(ee, Me, Pe, Be) {
        var fe;
        this.journal = ee, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: Me.recordingId,
          uploadToken: Me.uploadToken,
          expiresAtMs: Me.expiresAtMs,
          nextVideoSequence: 0,
          manifest: fM(Pe),
          endpoints: Be,
          lateUploadUntilMs: Me.expiresAtMs + ne.e,
          ...void 0 === Me.partJoiner ? {} : {
            partJoiner: PM(Me.partJoiner)
          }
        }, null === (fe = navigator.locks) || void 0 === fe || fe.request((0, BM.u)(Me.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(ee) {
        this.record.manifest = fM(ee), this.putRecording()
      }
      videoQueued(ee, Me) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, Me + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), ee, Me)
      }
      videoPartLanded(ee, Me, Pe) {
        this.landedVideo.set(ee, {
          segmentId: ee,
          ...Me
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: ee,
          ...Me
        }, Pe)
      }
      telemetryQueued(ee, Me, Pe, Be) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ee,
          startMs: Pe,
          endMs: Be,
          bytes: Me
        })
      }
      videoUploaded(ee) {
        this.journal.removeVideoChunks(this.record.recordingId, ee)
      }
      videoSettled(ee) {
        this.landedVideo.delete(ee), this.journal.removeVideo(this.record.recordingId, ee)
      }
      telemetryLanded(ee, Me, Pe, Be) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ee,
          startMs: Pe,
          endMs: Be,
          bytes: Me,
          landed: !0
        })
      }
      telemetrySettled(ee) {
        this.journal.removeTelemetry(this.record.recordingId, ee)
      }
      domQueued(ee, Me, Pe, Be) {
        var fe;
        this.record.nextDomSequence = Math.max(null !== (fe = this.record.nextDomSequence) && void 0 !== fe ? fe : 0, ee + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: ee,
          chunk: Pe,
          bytes: Me
        }, Be)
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
      domLanded(ee, Me) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: ee,
          chunk: Me,
          bytes: null
        })
      }
      domSettled(ee) {
        this.journal.removeDom(this.record.recordingId, ee)
      }
      setMarker() {
        xe.k.setItem(BM.l, !0)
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
    class NM {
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
            sequence: Me,
            meta: Pe
          } = ee;
          return "telemetry" === Pe.type ? [{
            sequence: Me,
            startMs: Pe.startMs,
            endMs: Pe.endMs
          }] : []
        }))
      }
    }
    var QM = Pe(38338),
      FM = Pe.n(QM);

    function gM() {
      return FM()('/*! For license information please see sessionReplayVideo.worker.80d8d3da.worker.js.LICENSE.txt */\n(()=>{var ee={10:()=>{}},Me={};function Pe(Be){var fe=Me[Be];if(void 0!==fe)return fe.exports;var Ee=Me[Be]={exports:{}};return ee[Be](Ee,Ee.exports,Pe),Ee.exports}(()=>{var ee,Me=Object.getPrototypeOf?ee=>Object.getPrototypeOf(ee):ee=>ee.__proto__;Pe.t=function(Be,fe){if(1&fe&&(Be=this(Be)),8&fe)return Be;if("object"===typeof Be&&Be){if(4&fe&&Be.__esModule)return Be;if(16&fe&&"function"===typeof Be.then)return Be}var Ee=Object.create(null);Pe.r(Ee);var Ne={};ee=ee||[null,Me({}),Me([]),Me(Me)];for(var Qe=2&fe&&Be;"object"==typeof Qe&&!~ee.indexOf(Qe);Qe=Me(Qe))Object.getOwnPropertyNames(Qe).forEach((ee=>Ne[ee]=()=>Be[ee]));return Ne.default=()=>Be,Pe.d(Ee,Ne),Ee}})(),Pe.d=(ee,Me)=>{for(var Be in Me)Pe.o(Me,Be)&&!Pe.o(ee,Be)&&Object.defineProperty(ee,Be,{enumerable:!0,get:Me[Be]})},Pe.o=(ee,Me)=>Object.prototype.hasOwnProperty.call(ee,Me),Pe.r=ee=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ee,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ee,"__esModule",{value:!0})};const Be="bloxdSessionReplayTails";const fe=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"];function Ee(ee){return new Promise(((Me,Pe)=>{ee.onsuccess=()=>{Me(ee.result)},ee.onerror=()=>{Pe(ee.error)}}))}function Ne(ee){return new Promise(((Me,Pe)=>{ee.oncomplete=()=>{Me()},ee.onerror=()=>{Pe(ee.error)},ee.onabort=()=>{var Me;Pe(null!==(Me=ee.error)&&void 0!==Me?Me:new Error("IndexedDB transaction aborted"))}}))}function Qe(ee){return IDBKeyRange.bound([ee],[ee,[]])}function Fe(ee,Me){return IDBKeyRange.bound([ee,Me],[ee,Me,[]])}class ge{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(ee){this.write(["recordings"],(Me=>{Me.objectStore("recordings").put(ee)}))}putVideoSequence(ee,Me,Pe){this.write(["recordings","videoSequences"],(Be=>{Be.objectStore("recordings").put(ee),Be.objectStore("videoSequences").put({recordingId:ee.recordingId,segmentId:Me,sequence:Pe})}))}appendVideo(ee,Me){this.write(["videoHeaders","videoChunks"],(Pe=>{Pe.objectStore("videoHeaders").put(ee);const Be=Pe.objectStore("videoChunks");for(const ee of Me)Be.put(ee)}))}putVideoProgress(ee,Me){this.write(["videoProgress","videoChunks"],(Pe=>{if(Pe.objectStore("videoProgress").put(ee),Me>0){const{recordingId:Be,segmentId:fe}=ee;Pe.objectStore("videoChunks").delete(IDBKeyRange.bound([Be,fe,0],[Be,fe,Me],!1,!0))}}))}removeVideoChunks(ee,Me){this.write(["videoChunks"],(Pe=>{Pe.objectStore("videoChunks").delete(Fe(ee,Me))}))}removeVideo(ee,Me){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(Pe=>{Pe.objectStore("videoHeaders").delete([ee,Me]),Pe.objectStore("videoChunks").delete(Fe(ee,Me)),Pe.objectStore("videoSequences").delete([ee,Me]),Pe.objectStore("videoProgress").delete([ee,Me])}))}putTelemetry(ee){this.write(["telemetry"],(Me=>{Me.objectStore("telemetry").put(ee)}))}removeTelemetry(ee,Me){this.write(["telemetry"],(Pe=>{Pe.objectStore("telemetry").delete([ee,Me])}))}putDom(ee){this.write(["dom"],(Me=>{Me.objectStore("dom").put(ee)}))}queueDom(ee,Me,Pe){this.write(["recordings","dom","domTail"],(Be=>{Be.objectStore("recordings").put(ee),Be.objectStore("dom").put(Me),Be.objectStore("domTail").delete(Fe(Me.recordingId,Pe))}),(Be=>{console.warn(`Session replay couldn\'t journal page recording chunk ${Me.sequence}; a closing tab may lose it.`,Be),this.write(["recordings","domTail"],(Be=>{Be.objectStore("recordings").put(ee),Be.objectStore("domTail").delete(Fe(Me.recordingId,Pe))}))}))}putDomTail(ee){this.tailRecordings.add(ee.recordingId),this.write(["domTail"],(Me=>{Me.objectStore("domTail").put(ee)}))}removeDomTail(ee,Me){this.write(["domTail"],(Pe=>{Pe.objectStore("domTail").delete(Fe(ee,Me))}))}removeDom(ee,Me){this.write(["dom"],(Pe=>{Pe.objectStore("dom").delete([ee,Me])}))}async listRecordings(){const ee=await this.open();return await Ee(ee.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(ee){const Me=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"],"readonly"),Pe=Qe(ee.recordingId),Be=ee=>Ee(Me.objectStore(ee).getAll(Pe)),[fe,Ne,Fe,ge,Ue,Ke,ke]=await Promise.all([Be("videoHeaders"),Be("videoChunks"),Be("videoSequences"),Be("videoProgress"),Be("telemetry"),Be("dom"),Be("domTail")]);return{recording:ee,telemetry:Ue,dom:Ke,domTails:ke,video:fe.map((ee=>{var Me,Pe,Be;return{header:ee,sequence:null!==(Me=null===(Pe=Fe.find((Me=>Me.segmentId===ee.segmentId)))||void 0===Pe?void 0:Pe.sequence)&&void 0!==Me?Me:null,progress:null!==(Be=ge.find((Me=>Me.segmentId===ee.segmentId)))&&void 0!==Be?Be:null,chunks:Ne.filter((Me=>Me.segmentId===ee.segmentId))}}))}}async deleteRecording(ee){const Me=(await this.open()).transaction([...fe],"readwrite");Me.objectStore("recordings").delete(ee);for(const Pe of fe.slice(1))Me.objectStore(Pe).delete(Qe(ee));await Ne(Me)}async forgetSent(ee,Me){const Pe=(await this.open()).transaction([...fe],"readwrite"),{recordingId:Be}=ee;Pe.objectStore("recordings").put(ee);for(const fe of Me.videoSegmentIds)Pe.objectStore("videoHeaders").delete([Be,fe]),Pe.objectStore("videoChunks").delete(Fe(Be,fe)),Pe.objectStore("videoSequences").delete([Be,fe]),Pe.objectStore("videoProgress").delete([Be,fe]);for(const fe of Me.telemetrySequences)Pe.objectStore("telemetry").delete([Be,fe]);for(const fe of Me.domSequences)Pe.objectStore("dom").delete([Be,fe]);for(const fe of Me.domTailChunks)Pe.objectStore("domTail").delete(Fe(Be,fe));await Ne(Pe)}write(ee,Me){let Pe=arguments.length>2&&void 0!==arguments[2]?arguments[2]:ee=>{this.fail(ee)};if(this.failed)return;const Be=Be=>{try{var fe;const Ee=Be.transaction(ee,"readwrite");Me(Ee),null===(fe=Ee.commit)||void 0===fe||fe.call(Ee),Ne(Ee).catch(Pe)}catch(Ee){Pe(Ee)}};null===this.db?this.open().then(Be,(ee=>{this.fail(ee)})):Be(this.db)}fail(ee){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",ee),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const ee=ee=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",ee)};try{const Me=this.db.transaction(["domTail"],"readwrite");for(const ee of this.tailRecordings)Me.objectStore("domTail").delete(Qe(ee));Ne(Me).catch(ee)}catch(Me){ee(Me)}}open(){return this.opening??=new Promise(((ee,Me)=>{const Pe=indexedDB.open(Be,4);Pe.onupgradeneeded=ee=>{const Me=Pe.result;ee.oldVersion<1&&(Me.createObjectStore("recordings",{keyPath:"recordingId"}),Me.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),Me.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),Me.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),Me.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),ee.oldVersion<2&&Me.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),ee.oldVersion<3&&Me.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),Me.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]})};let fe=!1;Pe.onblocked=()=>{fe=!0,Me(new Error("An older tab holds the upload journal at an earlier version"))},Pe.onsuccess=()=>{fe?Pe.result.close():(this.db=Pe.result,this.db.onversionchange=()=>{var ee;this.dropTails(),null===(ee=this.db)||void 0===ee||ee.close(),this.db=null,this.opening=null},ee(Pe.result))},Pe.onerror=()=>{Me(Pe.error)}})),this.opening}}const Ue=.56,Ke=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:Ue},{fpsScale:.5,areaScale:Ue},{fpsScale:1/3,areaScale:Ue},{fpsScale:1/6,areaScale:Ue},{fpsScale:0,areaScale:Ue}];function ke(ee,Me){const{maxFps:Pe,maxMacroblocks:Be}=ee;return{maxFps:Math.max(Math.min(2,Pe),Math.round(Pe*Me.fpsScale)),maxMacroblocks:Math.max(Math.min(510,Be),Math.floor(Be*Me.areaScale))}}class ie{constructor(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Ke.length-1;this.lowestLevel=ee,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return Ke[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(ee){this.firstSampleMs??=ee.nowMs;const Me=null!==ee.pingMs&&ee.pingMs>300,Pe=ee.nowMs-this.firstSampleMs>=3e4;Pe&&(null!==ee.gameFps&&ee.gameFps<24||Me)?this.gameStrugglingSinceMs??=ee.nowMs:this.gameStrugglingSinceMs=null,Pe&&ee.encoderBackpressureDrops>0?this.backpressureSinceMs??=ee.nowMs:this.backpressureSinceMs=null;const Be=null!==this.backpressureSinceMs&&ee.nowMs-this.backpressureSinceMs>=3e3,fe=Be||null!==this.gameStrugglingSinceMs&&ee.nowMs-this.gameStrugglingSinceMs>=1e4,Ee=this.steppedDownForGameFps?45:24,Ne=0===ee.encoderBackpressureDrops&&!Me&&(null===ee.gameFps||ee.gameFps>=Ee);return fe?(this.healthySinceMs=null,this.level<this.lowestLevel&&ee.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=ee.nowMs,this.lastChangeReason=Be?"encoderBackpressure":Me?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):Ne&&0!==this.level?(this.healthySinceMs??=ee.nowMs,ee.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=ee.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function de(ee,Me){return ee.width===Me.width&&ee.height===Me.height}function me(ee){return Math.max(2,2*Math.floor(ee/2))}function Oe(ee){return Math.ceil(ee.width/16)*Math.ceil(ee.height/16)}function Re(ee,Me,Pe){const Be=ee.bitrate*Oe(Me)/ee.maxMacroblocks;return Pe*Math.min(ee.bitrate,Math.max(ee.minBitrate,Be/Pe))}class ue{constructor(ee){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/ee}setMaxFps(ee){const Me=1e3/ee;this.nextDueMs+=Me-this.intervalMs,this.intervalMs=Me}shouldKeep(ee){return!(ee<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=ee-this.nextDueMs>this.intervalMs?ee+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const Ze=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],Se=["variable","constant"],re=["realtime","quality"],Ie=["quality","realtime"];class De{constructor(){this.canvas=null,this.context=null}scale(ee,Me){if(ee.displayWidth===Me.width&&ee.displayHeight===Me.height)return ee;return this.contextFor(Me).drawImage(ee,0,0,Me.width,Me.height),new VideoFrame(this.canvas,{timestamp:ee.timestamp,alpha:"discard"})}contextFor(ee){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(ee.width,ee.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===ee.width&&this.canvas.height===ee.height||(this.canvas.width=ee.width,this.canvas.height=ee.height),this.context}}const be=[...[.7,.6,.5,.42,.35].map((ee=>({width:640,quality:ee}))),{width:480,quality:.35},{width:360,quality:.35}],ve=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class ne{constructor(ee,Me){this.steps=ee,this.targetBytes=Me,this.index=0}get step(){return this.steps[this.index]}record(ee){ee>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):ee<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class Ae{constructor(ee){this.post=ee,this.full=new ne(be,28e3),this.small=new ne(ve,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(ee,Me){if(!(this.failed||this.encoding||ee.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=ee.timestamp;try{const Pe=ae(ee,ee.displayWidth,ee.displayHeight,this.full.step.width),Be=ae(Pe,Pe.width,Pe.height,this.small.step.width);this.encoding=!0,this.encode(Pe,Be,Me).finally((()=>{this.encoding=!1}))}catch(Pe){this.fail(Pe)}}}async encode(ee,Me,Pe){try{const[Be,fe]=await Promise.all([ee.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),Me.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(Be.size),this.small.record(fe.size);const Ee=await Be.arrayBuffer(),Ne=fe.size<=8192?await fe.arrayBuffer():null;this.post({type:"still",bytes:Ee,small:Ne,atMs:Pe},null===Ne?[Ee]:[Ee,Ne])}catch(Be){this.fail(Be)}}fail(ee){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",ee)}}function ae(ee,Me,Pe,Be){const fe=Math.min(Be,Me),Ee=Math.max(1,Math.round(Pe*fe/Me)),Ne=new OffscreenCanvas(fe,Ee),Qe=Ne.getContext("2d");if(null===Qe)throw new Error("no 2D context");return Qe.drawImage(ee,0,0,fe,Ee),Ne}let oe=Date.now()-performance.now();function we(){const ee=performance.now(),Me=Date.now();return Math.abs(Me-(ee+oe))>20&&(oe=Me-ee),ee+oe}function Je(ee){if(!ee)throw new Error("Assertion failed.")}const Xe=Math.PI/180,le=(Math.PI,[1,0,0,0,1,0,0,0,1]),Ge=ee=>{const Me=ee*Xe,Pe=Math.round(Math.cos(Me)),Be=Math.round(Math.sin(Me));return[Pe,Be,0,-Be,Pe,0,0,0,1]},Ve=(ee,Me)=>[1,0,0,0,1,0,ee,Me,1],ye=(ee,Me)=>{const Pe=new Array(9);for(let Be=0;Be<3;Be++)for(let fe=0;fe<3;fe++)Pe[3*Be+fe]=ee[3*Be]*Me[fe]+ee[3*Be+1]*Me[3+fe]+ee[3*Be+2]*Me[6+fe];return Pe},Le=ee=>ee&&ee[ee.length-1],Ce=ee=>ee>=0&&ee<2**32,We=ee=>{let Me=0;for(;0===ee.readBits(1)&&Me<32;)Me++;if(Me>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<Me)-1+ee.readBits(Me)},Ye=ee=>{const Me=We(ee);return 0===(1&Me)?-(Me>>1):Me+1>>1},Te=ee=>ee.constructor===Uint8Array?ee:ArrayBuffer.isView(ee)?new Uint8Array(ee.buffer,ee.byteOffset,ee.byteLength):new Uint8Array(ee),xe=ee=>ee.constructor===DataView?ee:ArrayBuffer.isView(ee)?new DataView(ee.buffer,ee.byteOffset,ee.byteLength):new DataView(ee),He="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const Me=new Uint8Array(3*ee.length);let Pe=0;for(let Be=0;Be<ee.length;Be++){let fe=ee.charCodeAt(Be);if(fe<128)Me[Pe++]=fe;else if(fe<2048)Me[Pe++]=192|fe>>6,Me[Pe++]=128|63&fe;else if(fe<55296||fe>57343)Me[Pe++]=224|fe>>12,Me[Pe++]=128|fe>>6&63,Me[Pe++]=128|63&fe;else{const Ee=Be+1<ee.length?ee.charCodeAt(Be+1):0;fe<56320&&Ee>=56320&&Ee<=57343?(fe=65536+(fe-55296<<10)+(Ee-56320),Be++,Me[Pe++]=240|fe>>18,Me[Pe++]=128|fe>>12&63,Me[Pe++]=128|fe>>6&63,Me[Pe++]=128|63&fe):(Me[Pe++]=239,Me[Pe++]=191,Me[Pe++]=189)}}return Me.slice(0,Pe)}},qe=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new He),ze={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},pe={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},ce={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},je=ee=>!ee||null==ee.primaries&&null==ee.transfer&&null==ee.matrix&&null==ee.fullRange,se=ee=>ee instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&ee instanceof SharedArrayBuffer||ArrayBuffer.isView(ee);class he{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let ee;const Me=new Promise((Me=>{let Pe=!1;ee=()=>{Pe||(Me(),this.pending--,Pe=!0)}})),Pe=this.currentPromise;return this.currentPromise=Me,this.pending++,await Pe,ee}}const te=()=>{let ee,Me;return{promise:new Promise(((Pe,Be)=>{ee=Pe,Me=Be})),resolve:ee,reject:Me}},eM=ee=>{throw new Error(`Unexpected value: ${ee}`)},MM=(ee,Me,Pe,Be)=>{Pe>>>=0,Pe&=16777215,Be?(ee.setUint8(Me,255&Pe),ee.setUint8(Me+1,Pe>>>8&255),ee.setUint8(Me+2,Pe>>>16&255)):(ee.setUint8(Me,Pe>>>16&255),ee.setUint8(Me+1,Pe>>>8&255),ee.setUint8(Me+2,255&Pe))},PM="und",BM=ee=>{let Me=0;for(;0!==ee;)ee&=ee-1,Me++;return Me},fM=/^[a-z]{3}$/,EM=1e6*(1+Number.EPSILON);const NM=(async()=>{})().constructor,QM=ee=>ee instanceof NM||ee instanceof Promise||"function"===typeof ee?.then,FM=function*(ee){for(const Me in ee){const Pe=ee[Me];void 0!==Pe&&(yield{key:Me,value:Pe})}},gM=ee=>"number"===typeof ee&&!Number.isNaN(ee),UM=ee=>{Je(Number.isInteger(ee.num)),Je(Number.isInteger(ee.den)),Je(0!==ee.den);let Me=Math.abs(ee.num),Pe=Math.abs(ee.den);for(;0!==Pe;){const ee=Me%Pe;Me=Pe,Pe=ee}const Be=Me||1;return{num:ee.num/Be,den:ee.den/Be}};new Map,new Map;const KM=ee=>Array.isArray(ee)?ee:[ee];class kM{constructor(){this._listeners=new Map}on(ee,Me,Pe){this._listeners.has(ee)||this._listeners.set(ee,new Set);const Be={PK:Me,once:Pe?.once??!1};return this._listeners.get(ee).add(Be),()=>{this._listeners.get(ee)?.delete(Be)}}_emit(){for(var ee=arguments.length,Me=new Array(ee),Pe=0;Pe<ee;Pe++)Me[Pe]=arguments[Pe];const[Be,fe]=Me,Ee=this._listeners.get(Be);if(Ee)for(const Qe of Ee){try{Qe.PK(fe)}catch(Ne){console.error(Ne)}Qe.once&&Ee.delete(Qe)}}}const iM=ee=>null!==ee&&"object"===typeof ee&&Object.getPrototypeOf(ee)===Object.prototype&&Object.values(ee).every((ee=>"string"===typeof ee));class dM{constructor(ee,Me){if(this.data=ee,this.mimeType=Me,!(ee instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof Me)throw new TypeError("mimeType must be a string.")}}class mM{constructor(ee,Me,Pe,Be){if(this.data=ee,this.mimeType=Me,this.name=Pe,this.description=Be,!(ee instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==Me&&"string"!==typeof Me)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==Pe&&"string"!==typeof Pe)throw new TypeError("name, when provided, must be a string.");if(void 0!==Be&&"string"!==typeof Be)throw new TypeError("description, when provided, must be a string.")}}class OM{constructor(ee){this.bytes=ee,this.pos=0}seekToByte(ee){this.pos=8*ee}readBit(){const ee=Math.floor(this.pos/8),Me=this.bytes[ee]??0,Pe=7-(7&this.pos),Be=(Me&1<<Pe)>>Pe;return this.pos++,Be}readBits(ee){if(1===ee)return this.readBit();let Me=0;for(let Pe=0;Pe<ee;Pe++)Me<<=1,Me|=this.readBit();return Me}writeBits(ee,Me){const Pe=this.pos+ee;for(let Be=this.pos;Be<Pe;Be++){const ee=Math.floor(Be/8);let fe=this.bytes[ee];const Ee=7-(7&Be);fe&=~(1<<Ee),fe|=(Me&1<<Pe-Be-1)>>Pe-Be-1<<Ee,this.bytes[ee]=fe}this.pos=Pe}copyBits(ee,Me){let Pe=0;for(;Pe<ee-7;Pe+=8)this.writeBits(8,Me.readBits(8));const Be=ee-Pe;Be>0&&this.writeBits(Be,Me.readBits(Be))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const ee=this.pos/8,Me=this.bytes[ee]??0;return this.pos+=8,Me}skipBits(ee){this.pos+=ee}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const ee=new OM(this.bytes);return ee.pos=this.pos,ee}}const RM=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],uM=[-1,1,2,3,4,5,6,8],ZM=ee=>{const Me=5===ee.objectType||29===ee.objectType,Pe=29===ee.objectType,Be=Me?ee.outputSampleRate/2:ee.outputSampleRate,fe=Pe?1:ee.outputNumberOfChannels,Ee=uM.indexOf(fe);if(-1===Ee)throw new TypeError(`Unsupported number of channels: ${ee.outputNumberOfChannels}`);let Ne=16;ee.objectType>=32&&(Ne+=6),15===IM(Be)&&(Ne+=24),Me&&(Ne+=9,15===IM(ee.outputSampleRate)&&(Ne+=24));const Qe=Math.ceil(Ne/8),Fe=new Uint8Array(Qe),ge=new OM(Fe);return SM(ge,ee.objectType),rM(ge,Be),ge.writeBits(4,Ee),Me&&(rM(ge,ee.outputSampleRate),SM(ge,2)),ge.writeBits(3,0),Fe},SM=(ee,Me)=>{Me<32?ee.writeBits(5,Me):(ee.writeBits(5,31),ee.writeBits(6,Me-32))},rM=(ee,Me)=>{const Pe=IM(Me);ee.writeBits(4,Pe),15===Pe&&ee.writeBits(24,Me)},IM=ee=>{const Me=RM.indexOf(ee);return-1===Me?15:Me};var DM;!function(ee){ee[ee.Silent=0]="Silent",ee[ee.Errors=1]="Errors",ee[ee.Warnings=2]="Warnings",ee[ee.Info=3]="Info"}(DM||(DM={}));class bM{constructor(){}static get level(){return bM._level}static set level(ee){if(ee!==DM.Silent&&ee!==DM.Errors&&ee!==DM.Warnings&&ee!==DM.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");bM._level=ee}static get _emitter(){return bM._emitterInstance??=new kM}static on(ee,Me,Pe){return bM._emitter.on(ee,Me,Pe)}static _error(){for(var ee=arguments.length,Me=new Array(ee),Pe=0;Pe<ee;Pe++)Me[Pe]=arguments[Pe];bM._emitter._emit("error",Me),bM._level>=DM.Errors&&console.error(...Me)}static _warn(){for(var ee=arguments.length,Me=new Array(ee),Pe=0;Pe<ee;Pe++)Me[Pe]=arguments[Pe];bM._emitter._emit("warn",Me),bM._level>=DM.Warnings&&console.warn(...Me)}static _info(){for(var ee=arguments.length,Me=new Array(ee),Pe=0;Pe<ee;Pe++)Me[Pe]=arguments[Pe];bM._emitter._emit("info",Me),bM._level>=DM.Info&&console.info(...Me)}}bM._level=DM.Info,bM._emitterInstance=null;const vM=[48e3,44100,32e3],nM=[24e3,22050,16e3],AM="Mediabunny v1.61.3";var aM,oM;!function(ee){ee[ee.NON_IDR_SLICE=1]="NON_IDR_SLICE",ee[ee.SLICE_DPA=2]="SLICE_DPA",ee[ee.SLICE_DPB=3]="SLICE_DPB",ee[ee.SLICE_DPC=4]="SLICE_DPC",ee[ee.IDR=5]="IDR",ee[ee.SEI=6]="SEI",ee[ee.SPS=7]="SPS",ee[ee.PPS=8]="PPS",ee[ee.AUD=9]="AUD",ee[ee.SPS_EXT=13]="SPS_EXT"}(aM||(aM={})),function(ee){ee[ee.RASL_N=8]="RASL_N",ee[ee.RASL_R=9]="RASL_R",ee[ee.BLA_W_LP=16]="BLA_W_LP",ee[ee.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",ee[ee.VPS_NUT=32]="VPS_NUT",ee[ee.SPS_NUT=33]="SPS_NUT",ee[ee.PPS_NUT=34]="PPS_NUT",ee[ee.AUD_NUT=35]="AUD_NUT",ee[ee.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",ee[ee.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(oM||(oM={}));const wM=function*(ee){let Me=0,Pe=-1;for(;Me<ee.length-2;){const Be=ee.indexOf(0,Me);if(-1===Be||Be>=ee.length-2)break;Me=Be;let fe=0;Me+3<ee.length&&0===ee[Me+1]&&0===ee[Me+2]&&1===ee[Me+3]?fe=4:0===ee[Me+1]&&1===ee[Me+2]&&(fe=3),0!==fe?(-1!==Pe&&Me>Pe&&(yield{offset:Pe,length:Me-Pe}),Pe=Me+fe,Me=Pe):Me++}-1!==Pe&&Pe<ee.length&&(yield{offset:Pe,length:ee.length-Pe})},JM=ee=>31&ee,XM=ee=>{const Me=[],Pe=ee.length;for(let Be=0;Be<Pe;Be++)Be+2<Pe&&0===ee[Be]&&0===ee[Be+1]&&3===ee[Be+2]?(Me.push(0,0),Be+=2):Me.push(ee[Be]);return new Uint8Array(Me)},lM=(new Uint8Array([0,0,0,1]),(ee,Me)=>{const Pe=ee.reduce(((ee,Pe)=>ee+Me+Pe.byteLength),0),Be=new Uint8Array(Pe);let fe=0;for(const Ee of ee){const ee=new DataView(Be.buffer,Be.byteOffset,Be.byteLength);switch(Me){case 1:ee.setUint8(fe,Ee.byteLength);break;case 2:ee.setUint16(fe,Ee.byteLength,!1);break;case 3:MM(ee,fe,Ee.byteLength,!1);break;case 4:ee.setUint32(fe,Ee.byteLength,!1)}fe+=Me,Be.set(Ee,fe),fe+=Ee.byteLength}return Be}),GM=ee=>{try{const Me=[],Pe=[],Be=[];for(const Qe of wM(ee)){const fe=ee.subarray(Qe.offset,Qe.offset+Qe.length),Ee=JM(fe[0]);Ee===aM.SPS?Me.push(fe):Ee===aM.PPS?Pe.push(fe):Ee===aM.SPS_EXT&&Be.push(fe)}if(0===Me.length)return null;if(0===Pe.length)return null;const fe=Me[0],Ee=yM(fe);Je(null!==Ee);const Ne=100===Ee.profileIdc||110===Ee.profileIdc||122===Ee.profileIdc||144===Ee.profileIdc;return{configurationVersion:1,avcProfileIndication:Ee.profileIdc,profileCompatibility:Ee.constraintFlags,avcLevelIndication:Ee.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:Me,pictureParameterSets:Pe,chromaFormat:Ne?Ee.chromaFormatIdc:null,bitDepthLumaMinus8:Ne?Ee.bitDepthLumaMinus8:null,bitDepthChromaMinus8:Ne?Ee.bitDepthChromaMinus8:null,sequenceParameterSetExt:Ne?Be:null}}catch(Me){return bM._error("Error building AVC Decoder Configuration Record:",Me),null}},VM={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},yM=ee=>{try{const Me=XM(ee),Pe=new OM(Me);Pe.skipBits(1),Pe.skipBits(2);if(7!==Pe.readBits(5))return null;const Be=Pe.readAlignedByte(),fe=Pe.readAlignedByte(),Ee=Pe.readAlignedByte();We(Pe);let Ne=1,Qe=0,Fe=0,ge=0;if(100===Be||110===Be||122===Be||244===Be||44===Be||83===Be||86===Be||118===Be||128===Be){Ne=We(Pe),3===Ne&&(ge=Pe.readBits(1)),Qe=We(Pe),Fe=We(Pe),Pe.skipBits(1);if(Pe.readBits(1))for(let ee=0;ee<(3!==Ne?8:12);ee++){if(Pe.readBits(1)){const Me=ee<6?16:64;let Be=8,fe=8;for(let ee=0;ee<Me;ee++){if(0!==fe){fe=(Be+Ye(Pe)+256)%256}Be=0===fe?Be:fe}}}}We(Pe);const Ue=We(Pe);if(0===Ue)We(Pe);else if(1===Ue){Pe.skipBits(1),Ye(Pe),Ye(Pe);const ee=We(Pe);for(let Me=0;Me<ee;Me++)Ye(Pe)}We(Pe),Pe.skipBits(1);const Ke=We(Pe),ke=We(Pe),ie=16*(Ke+1),de=16*(ke+1);let me=ie,Oe=de;const Re=Pe.readBits(1);Re||Pe.skipBits(1),Pe.skipBits(1);if(Pe.readBits(1)){const ee=We(Pe),Me=We(Pe),Be=We(Pe),fe=We(Pe);let Ee,Qe;if(0===(0===ge?Ne:0))Ee=1,Qe=2-Re;else{Ee=3===Ne?1:2,Qe=(1===Ne?2:1)*(2-Re)}me-=Ee*(ee+Me),Oe-=Qe*(Be+fe)}let ue=2,Ze=2,Se=2,re=0,Ie={num:1,den:1},De=null,be=null,ve=null,ne=null;const Ae=Pe.pos;if(Pe.readBits(1)){if(Pe.readBits(1)){const ee=Pe.readBits(8);if(255===ee)Ie={num:Pe.readBits(16),den:Pe.readBits(16)};else{const Me=VM[ee];Me&&(Ie=Me)}}Pe.readBits(1)&&Pe.skipBits(1);if(Pe.readBits(1)){Pe.skipBits(3),re=Pe.readBits(1);Pe.readBits(1)&&(ue=Pe.readBits(8),Ze=Pe.readBits(8),Se=Pe.readBits(8))}Pe.readBits(1)&&(We(Pe),We(Pe));Pe.readBits(1)&&(Pe.skipBits(32),Pe.skipBits(32),Pe.skipBits(1));const ee=Pe.readBits(1);ee&&LM(Pe);const Me=Pe.readBits(1);Me&&LM(Pe),(ee||Me)&&Pe.skipBits(1),Pe.skipBits(1),ve=Pe.pos,ne=Pe.readBits(1),ne&&(Pe.skipBits(1),We(Pe),We(Pe),We(Pe),We(Pe),De=We(Pe),be=We(Pe))}if(null===De){Je(null===be);if(44!==Be&&86!==Be&&100!==Be&&110!==Be&&122!==Be&&244!==Be||!(16&fe)){const ee=Ke+1,Me=(2-Re)*(ke+1),Pe=OP.find((ee=>ee.level>=Ee))??Le(OP),Be=Math.min(Math.floor(Pe.maxDpbMbs/(ee*Me)),16);De=Be,be=Be}else De=0,be=0}return Je(null!==be),{emulationUnpreventedBytes:Me,profileIdc:Be,constraintFlags:fe,levelIdc:Ee,frameMbsOnlyFlag:Re,chromaFormatIdc:Ne,bitDepthLumaMinus8:Qe,bitDepthChromaMinus8:Fe,codedWidth:ie,codedHeight:de,displayWidth:me,displayHeight:Oe,pixelAspectRatio:Ie,colourPrimaries:ue,matrixCoefficients:Se,transferCharacteristics:Ze,fullRangeFlag:re,numReorderFrames:De,maxDecFrameBuffering:be,vuiParametersFlagBitOffset:Ae,bitstreamRestrictionFlagBitOffset:ve,bitstreamRestrictionFlag:ne}}catch(Me){return bM._error("Error parsing AVC SPS:",Me),null}},LM=ee=>{const Me=We(ee);ee.skipBits(4),ee.skipBits(4);for(let Pe=0;Pe<=Me;Pe++)We(ee),We(ee),ee.skipBits(1);ee.skipBits(5),ee.skipBits(5),ee.skipBits(5),ee.skipBits(5)},CM=ee=>ee>>1&63,WM=ee=>{try{const Me=[],Pe=[],Be=[],fe=[];for(const Fe of wM(ee)){const Ee=ee.subarray(Fe.offset,Fe.offset+Fe.length),Ne=CM(Ee[0]);Ne===oM.VPS_NUT?Me.push(Ee):Ne===oM.SPS_NUT?Pe.push(Ee):Ne===oM.PPS_NUT?Be.push(Ee):Ne!==oM.PREFIX_SEI_NUT&&Ne!==oM.SUFFIX_SEI_NUT||fe.push(Ee)}if(0===Pe.length||0===Be.length)return null;const Ee=(ee=>{try{const Me=new OM(XM(ee));Me.skipBits(16),Me.readBits(4);const Pe=Me.readBits(3),Be=Me.readBits(1),{general_profile_space:fe,general_tier_flag:Ee,general_profile_idc:Ne,general_profile_compatibility_flags:Qe,general_constraint_indicator_flags:Fe,general_level_idc:ge}=YM(Me,Pe);We(Me);const Ue=We(Me);let Ke=0;3===Ue&&(Ke=Me.readBits(1));const ke=We(Me),ie=We(Me);let de=ke,me=ie;if(Me.readBits(1)){const ee=We(Me),Pe=We(Me),Be=We(Me),fe=We(Me);let Ee=1,Ne=1;const Qe=0===Ke?Ue:0;1===Qe?(Ee=2,Ne=2):2===Qe&&(Ee=2,Ne=1),de-=(ee+Pe)*Ee,me-=(Be+fe)*Ne}const Oe=We(Me),Re=We(Me);We(Me);const ue=Me.readBits(1);let Ze=0;for(let ee=ue?0:Pe;ee<=Pe;ee++)We(Me),Ze=We(Me),We(Me);We(Me),We(Me),We(Me),We(Me),We(Me),We(Me),Me.readBits(1)&&Me.readBits(1)&&TM(Me),Me.skipBits(1),Me.skipBits(1),Me.readBits(1)&&(Me.skipBits(4),Me.skipBits(4),We(Me),We(Me),Me.skipBits(1));const Se=We(Me);if(xM(Me,Se),Me.readBits(1)){const ee=We(Me);for(let Pe=0;Pe<ee;Pe++)We(Me),Me.skipBits(1)}Me.skipBits(1),Me.skipBits(1);let re=2,Ie=2,De=2,be=0,ve=0,ne={num:1,den:1};if(Me.readBits(1)){const ee=qM(Me,Pe);ne=ee.pixelAspectRatio,re=ee.colourPrimaries,Ie=ee.transferCharacteristics,De=ee.matrixCoefficients,be=ee.fullRangeFlag,ve=ee.minSpatialSegmentationIdc}return{displayWidth:de,displayHeight:me,pixelAspectRatio:ne,colourPrimaries:re,transferCharacteristics:Ie,matrixCoefficients:De,fullRangeFlag:be,maxDecFrameBuffering:Ze+1,spsMaxSubLayersMinus1:Pe,spsTemporalIdNestingFlag:Be,generalProfileSpace:fe,generalTierFlag:Ee,generalProfileIdc:Ne,generalProfileCompatibilityFlags:Qe,generalConstraintIndicatorFlags:Fe,generalLevelIdc:ge,chromaFormatIdc:Ue,bitDepthLumaMinus8:Oe,bitDepthChromaMinus8:Re,minSpatialSegmentationIdc:ve}}catch(Me){return bM._error("Error parsing HEVC SPS:",Me),null}})(Pe[0]);if(!Ee)return null;let Ne=0;if(Be.length>0){const ee=Be[0],Me=new OM(XM(ee));Me.skipBits(16),We(Me),We(Me),Me.skipBits(1),Me.skipBits(1),Me.skipBits(3),Me.skipBits(1),Me.skipBits(1),We(Me),We(Me),Ye(Me),Me.skipBits(1),Me.skipBits(1),Me.readBits(1)&&We(Me),Ye(Me),Ye(Me),Me.skipBits(1),Me.skipBits(1),Me.skipBits(1),Me.skipBits(1);const Pe=Me.readBits(1),fe=Me.readBits(1);Ne=Pe||fe?Pe&&!fe?2:!Pe&&fe?3:0:0}const Qe=[...Me.length?[{arrayCompleteness:1,nalUnitType:oM.VPS_NUT,nalUnits:Me}]:[],...Pe.length?[{arrayCompleteness:1,nalUnitType:oM.SPS_NUT,nalUnits:Pe}]:[],...Be.length?[{arrayCompleteness:1,nalUnitType:oM.PPS_NUT,nalUnits:Be}]:[],...fe.length?[{arrayCompleteness:1,nalUnitType:CM(fe[0][0]),nalUnits:fe}]:[]];return{configurationVersion:1,generalProfileSpace:Ee.generalProfileSpace,generalTierFlag:Ee.generalTierFlag,generalProfileIdc:Ee.generalProfileIdc,generalProfileCompatibilityFlags:Ee.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:Ee.generalConstraintIndicatorFlags,generalLevelIdc:Ee.generalLevelIdc,minSpatialSegmentationIdc:Ee.minSpatialSegmentationIdc,parallelismType:Ne,chromaFormatIdc:Ee.chromaFormatIdc,bitDepthLumaMinus8:Ee.bitDepthLumaMinus8,bitDepthChromaMinus8:Ee.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:Ee.spsMaxSubLayersMinus1+1,temporalIdNested:Ee.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:Qe}}catch(Me){return bM._error("Error building HEVC Decoder Configuration Record:",Me),null}},YM=(ee,Me)=>{const Pe=ee.readBits(2),Be=ee.readBits(1),fe=ee.readBits(5);let Ee=0;for(let Ue=0;Ue<32;Ue++)Ee=Ee<<1|ee.readBits(1);const Ne=new Uint8Array(6);for(let Ue=0;Ue<6;Ue++)Ne[Ue]=ee.readBits(8);const Qe=ee.readBits(8),Fe=[],ge=[];for(let Ue=0;Ue<Me;Ue++)Fe.push(ee.readBits(1)),ge.push(ee.readBits(1));if(Me>0)for(let Ue=Me;Ue<8;Ue++)ee.skipBits(2);for(let Ue=0;Ue<Me;Ue++)Fe[Ue]&&ee.skipBits(88),ge[Ue]&&ee.skipBits(8);return{general_profile_space:Pe,general_tier_flag:Be,general_profile_idc:fe,general_profile_compatibility_flags:Ee,general_constraint_indicator_flags:Ne,general_level_idc:Qe}},TM=ee=>{for(let Me=0;Me<4;Me++)for(let Pe=0;Pe<(3===Me?2:6);Pe++){if(ee.readBits(1)){const Pe=Math.min(64,1<<4+(Me<<1));Me>1&&Ye(ee);for(let Me=0;Me<Pe;Me++)Ye(ee)}else We(ee)}},xM=(ee,Me)=>{const Pe=[];for(let Be=0;Be<Me;Be++)Pe[Be]=HM(ee,Be,Me,Pe)},HM=(ee,Me,Pe,Be)=>{let fe=0,Ee=0,Ne=0;if(0!==Me&&(Ee=ee.readBits(1)),Ee){if(Me===Pe){Ne=Me-(We(ee)+1)}else Ne=Me-1;ee.readBits(1),We(ee);const Ee=Be[Ne]??0;for(let Me=0;Me<=Ee;Me++){ee.readBits(1)||ee.readBits(1)}fe=Be[Ne]}else{const Me=We(ee),Pe=We(ee);for(let Be=0;Be<Me;Be++)We(ee),ee.readBits(1);for(let Be=0;Be<Pe;Be++)We(ee),ee.readBits(1);fe=Me+Pe}return fe},qM=(ee,Me)=>{let Pe=2,Be=2,fe=2,Ee=0,Ne=0,Qe={num:1,den:1};if(ee.readBits(1)){const Me=ee.readBits(8);if(255===Me)Qe={num:ee.readBits(16),den:ee.readBits(16)};else{const ee=VM[Me];ee&&(Qe=ee)}}return ee.readBits(1)&&ee.readBits(1),ee.readBits(1)&&(ee.readBits(3),Ee=ee.readBits(1),ee.readBits(1)&&(Pe=ee.readBits(8),Be=ee.readBits(8),fe=ee.readBits(8))),ee.readBits(1)&&(We(ee),We(ee)),ee.readBits(1),ee.readBits(1),ee.readBits(1),ee.readBits(1)&&(We(ee),We(ee),We(ee),We(ee)),ee.readBits(1)&&(ee.readBits(32),ee.readBits(32),ee.readBits(1)&&We(ee),ee.readBits(1)&&zM(ee,!0,Me)),ee.readBits(1)&&(ee.readBits(1),ee.readBits(1),ee.readBits(1),Ne=We(ee),We(ee),We(ee),We(ee),We(ee)),{pixelAspectRatio:Qe,colourPrimaries:Pe,transferCharacteristics:Be,matrixCoefficients:fe,fullRangeFlag:Ee,minSpatialSegmentationIdc:Ne}},zM=(ee,Me,Pe)=>{let Be=!1,fe=!1,Ee=!1;Me&&(Be=1===ee.readBits(1),fe=1===ee.readBits(1),(Be||fe)&&(Ee=1===ee.readBits(1),Ee&&(ee.readBits(8),ee.readBits(5),ee.readBits(1),ee.readBits(5)),ee.readBits(4),ee.readBits(4),Ee&&ee.readBits(4),ee.readBits(5),ee.readBits(5),ee.readBits(5)));for(let Ne=0;Ne<=Pe;Ne++){let Me=!0;1===ee.readBits(1)||(Me=1===ee.readBits(1));let Pe=!1;Me?We(ee):Pe=1===ee.readBits(1);let Ne=1;if(!Pe){Ne=We(ee)+1}Be&&pM(ee,Ne,Ee),fe&&pM(ee,Ne,Ee)}},pM=(ee,Me,Pe)=>{for(let Be=0;Be<Me;Be++)We(ee),We(ee),Pe&&(We(ee),We(ee)),ee.readBits(1)};var cM;!function(ee){ee[ee.audAllowed=0]="audAllowed",ee[ee.beforeFirstVcl=1]="beforeFirstVcl",ee[ee.afterFirstVcl=2]="afterFirstVcl",ee[ee.eoBitstreamAllowed=3]="eoBitstreamAllowed",ee[ee.noMoreDataAllowed=4]="noMoreDataAllowed"}(cM||(cM={}));const jM=ee=>{const Me=xe(ee),Pe=Me.getUint8(9),Be=Me.getUint16(10,!0),fe=Me.getUint32(12,!0),Ee=Me.getInt16(16,!0),Ne=Me.getUint8(18);let Qe=null;return Ne&&(Qe=ee.subarray(19,21+Pe)),{outputChannelCount:Pe,preSkip:Be,inputSampleRate:fe,outputGain:Ee,channelMappingFamily:Ne,channelMappingTable:Qe}};var sM;!function(ee){ee[ee.STREAMINFO=0]="STREAMINFO",ee[ee.VORBIS_COMMENT=4]="VORBIS_COMMENT",ee[ee.PICTURE=6]="PICTURE"}(sM||(sM={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const hM=[1,2,3,6],tM=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],eP=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],MP=[16,16,20,20,0,24,24,0],PP=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],BP=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],fP=[32e3,44100,48e3,0],EP=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],NP=[512,1024,2048,4096],QP=ee=>{const Me=FP(ee),Pe=xe(ee);let Be=Me?4*Math.ceil(Me.frameSize/4):0,fe=null;for(;Be+4<=ee.length&&1683496997===Pe.getUint32(Be);){const Me=gP(ee.subarray(Be));if(!Me)break;fe??=Me,Be+=Me.frameSize}if(Me)return{frameSize:fe?Be:Me.frameSize,sampleRate:Me.sampleRate,numberOfChannels:Me.numberOfChannels,sampleCount:Me.sampleCount,channelLayout:Me.channelLayout,pcmResolution:Me.pcmResolution,bitRate:Me.bitRate,core:Me,hasExtensions:null!==fe};if(!fe?.asset)return null;const{asset:Ee}=fe;return{frameSize:Be,sampleRate:Ee.sampleRate,numberOfChannels:Ee.numberOfChannels,sampleCount:Ee.sampleCount,channelLayout:Ee.channelLayout,pcmResolution:Ee.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},FP=ee=>{if(ee.length<18)return null;if(127!==ee[0]||254!==ee[1]||128!==ee[2]||1!==ee[3])return null;const Me=new OM(ee);if(Me.skipBits(32),Me.skipBits(1),31!==Me.readBits(5))return null;const Pe=Me.readBits(1),Be=Me.readBits(7)+1;if(Be%8!==0)return null;const fe=Me.readBits(14)+1;if(fe<96)return null;const Ee=Me.readBits(6);if(Ee>=PP.length)return null;const Ne=tM[Me.readBits(4)];if(0===Ne)return null;const Qe=eP[Me.readBits(5)];if(0!==Me.readBits(1))return null;Me.skipBits(4),Me.skipBits(5);const Fe=Me.readBits(2);if(3===Fe)return null;Me.skipBits(1),Pe&&Me.skipBits(16),Me.skipBits(7);const ge=MP[Me.readBits(3)];if(0===ge)return null;const Ue=0!==Fe;return{frameSize:fe,sampleRate:Ne,numberOfChannels:PP[Ee]+(Ue?1:0),sampleCount:32*Be,channelLayout:BP[Ee]|(Ue?8:0),amode:Ee,lfePresent:Ue,bitRate:Qe,pcmResolution:ge}},gP=ee=>{if(ee.length<10)return null;if(100!==ee[0]||88!==ee[1]||32!==ee[2]||37!==ee[3])return null;const Me=new OM(ee);Me.skipBits(32),Me.skipBits(8);const Pe=Me.readBits(2),Be=Me.readBits(1),fe=8+4*Be,Ee=16+4*Be;Me.skipBits(fe);const Ne=Me.readBits(Ee)+1,Qe={frameSize:Ne,asset:null};if(!Me.readBits(1))return Qe;const Fe=fP[Me.readBits(2)],ge=512*(Me.readBits(3)+1);Me.readBits(1)&&Me.skipBits(36);const Ue=Me.readBits(3)+1,Ke=Me.readBits(3)+1,ke=[];for(let Re=0;Re<Ue;Re++)ke.push(Me.readBits(Pe+1));for(const Re of ke)Me.skipBits(8*BM(Re));if(Me.readBits(1)){Me.skipBits(2);const ee=Me.readBits(2)+1<<2,Pe=Me.readBits(2)+1;Me.skipBits(Pe*ee)}for(let Re=0;Re<Ke;Re++)Me.skipBits(Ee);Me.skipBits(9),Me.skipBits(3),Me.readBits(1)&&Me.skipBits(4),Me.readBits(1)&&Me.skipBits(24),Me.readBits(1)&&Me.skipBits(8*(Me.readBits(10)+1));const ie=Me.readBits(5)+1,de=EP[Me.readBits(4)],me=Me.readBits(8)+1;let Oe=0;if(Me.readBits(1)&&(me>2&&Me.skipBits(1),me>6&&Me.skipBits(1),Me.readBits(1))){const ee=Me.readBits(2)+1<<2;Oe=Me.readBits(ee)}return 0===Fe||Me.getBitsLeft()<0?Qe:{frameSize:Ne,asset:{sampleRate:de,numberOfChannels:me,sampleCount:Math.round(ge*de/Fe),channelLayout:Oe,pcmResolution:ie}}},UP=ee=>{const Me=new Uint8Array(20),Pe=xe(Me);Pe.setUint32(0,ee.sampleRate),Pe.setUint32(4,ee.bitRate),Pe.setUint32(8,ee.bitRate),Me[12]=ee.pcmResolution;const Be=ee.core&&!ee.hasExtensions?1:0,fe=new OM(Me);return fe.seekToByte(13),fe.writeBits(2,Math.max(NP.indexOf(ee.sampleCount),0)),fe.writeBits(5,Be),fe.writeBits(1,ee.core?.lfePresent?1:0),fe.writeBits(6,ee.core?.amode??0),fe.writeBits(14,ee.core?ee.core.frameSize-1:0),fe.writeBits(1,0),fe.writeBits(3,0),fe.writeBits(16,ee.channelLayout),fe.writeBits(1,0),fe.writeBits(1,0),fe.writeBits(1,0),fe.writeBits(5,0),Me},KP=["avc","hevc","vp9","av1","vp8","prores"],kP=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],iP=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],dP=[...iP,...kP],mP=["webvtt"],OP=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],RP=["ap4x","ap4h","apch","apcn","apcs","apco"],uP=["dtsc","dtsh","dtsl","dtse"],ZP=ee=>{const Me=ee.split("."),Pe=Number(Me[1]),Be=Me[2],fe=(Pe<<5)+Number(Be.slice(0,-1)),Ee="H"===Be.slice(-1)?1:0,Ne=Number(Me[3]);return[129,fe,(Ee<<7)+((8===Ne?0:1)<<6)+((12===Ne?1:0)<<5)+((Me[4]?Number(Me[4]):0)<<4)+((Me[5]?Number(Me[5][0]):1)<<3)+((Me[5]?Number(Me[5][1]):1)<<2)+(Me[5]?Number(Me[5][2]):0),0]},SP=/^pcm-([usf])(\\d+)(be)?$/,rP=ee=>{if(Je(kP.includes(ee)),"ulaw"===ee)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===ee)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const Me=SP.exec(ee);let Pe;Je(Me),Pe="u"===Me[1]?"unsigned":"s"===Me[1]?"signed":"float";return{dataType:Pe,sampleSize:Number(Me[2])/8,littleEndian:"be"!==Me[3],silentValue:"pcm-u8"===ee?128:0}},IP=ee=>ee.startsWith("avc1")||ee.startsWith("avc3")?"avc":ee.startsWith("hev1")||ee.startsWith("hvc1")?"hevc":"vp8"===ee?"vp8":ee.startsWith("vp09")?"vp9":ee.startsWith("av01")?"av1":RP.includes(ee)?"prores":"mp3"===ee||"mp4a.69"===ee||"mp4a.6B"===ee||"mp4a.6b"===ee||"mp4a.40.34"===ee?"mp3":ee.startsWith("mp4a.40.")||"mp4a.67"===ee?"aac":"opus"===ee||"Opus"===ee?"opus":"vorbis"===ee?"vorbis":"flac"===ee?"flac":"ac-3"===ee||"ac3"===ee?"ac3":"ec-3"===ee||"eac3"===ee?"eac3":uP.includes(ee)?"dts":"ulaw"===ee?"ulaw":"alaw"===ee?"alaw":SP.test(ee)?ee:"webvtt"===ee?"webvtt":null,DP=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...RP],bP=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,vP=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,nP=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,AP=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,aP=(ee,Me)=>{if(!ee)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof ee)throw new TypeError("Video chunk metadata must be an object.");if(!ee.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof ee.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof ee.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!DP.some((Me=>ee.decoderConfig.codec.startsWith(Me))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ee.decoderConfig.codedWidth)||ee.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(ee.decoderConfig.codedHeight)||ee.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==ee.decoderConfig.displayAspectWidth&&(!Number.isInteger(ee.decoderConfig.displayAspectWidth)||ee.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==ee.decoderConfig.displayAspectHeight&&(!Number.isInteger(ee.decoderConfig.displayAspectHeight)||ee.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==ee.decoderConfig.displayAspectWidth!==(void 0!==ee.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==ee.decoderConfig.description&&!se(ee.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==ee.decoderConfig.colorSpace){const{colorSpace:Me}=ee.decoderConfig;if("object"!==typeof Me)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const Pe=Object.keys(ze);if(null!=Me.primaries&&!Pe.includes(Me.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Pe.join(", ")}.`);const Be=Object.keys(pe);if(null!=Me.transfer&&!Be.includes(Me.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Be.join(", ")}.`);const fe=Object.keys(ce);if(null!=Me.matrix&&!fe.includes(Me.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${fe.join(", ")}.`);if(null!=Me.fullRange&&"boolean"!==typeof Me.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(ee.decoderConfig.codec.startsWith("avc1")||ee.decoderConfig.codec.startsWith("avc3")){if(!bP.test(ee.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(ee.decoderConfig.codec.startsWith("hev1")||ee.decoderConfig.codec.startsWith("hvc1")){if(!vP.test(ee.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(ee.decoderConfig.codec.startsWith("vp8")){if("vp8"!==ee.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(ee.decoderConfig.codec.startsWith("vp09")){if(!nP.test(ee.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(ee.decoderConfig.codec.startsWith("av01")){if(!AP.test(ee.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(RP.some((Me=>ee.decoderConfig.codec.startsWith(Me)))&&!RP.some((Me=>ee.decoderConfig.codec===Me)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${RP.join(", ")}.`);if(null!==Me&&IP(ee.decoderConfig.codec)!==Me)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${ee.decoderConfig.codec}\' does not fit to the track codec \'${Me}\'.`)},oP=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],wP=(ee,Me)=>{if(!ee)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof ee)throw new TypeError("Audio chunk metadata must be an object.");if(!ee.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof ee.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof ee.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!oP.some((Me=>ee.decoderConfig.codec.startsWith(Me))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ee.decoderConfig.sampleRate)||ee.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(ee.decoderConfig.numberOfChannels)||ee.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==ee.decoderConfig.description&&!se(ee.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(ee.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==ee.decoderConfig.codec&&"mp4a.6B"!==ee.decoderConfig.codec&&"mp4a.6b"!==ee.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(ee.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(ee.decoderConfig.codec.startsWith("mp3")||ee.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==ee.decoderConfig.codec&&"mp4a.69"!==ee.decoderConfig.codec&&"mp4a.6B"!==ee.decoderConfig.codec&&"mp4a.6b"!==ee.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(ee.decoderConfig.codec.startsWith("opus")){if("opus"!==ee.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(ee.decoderConfig.description&&ee.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(ee.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==ee.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!ee.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(ee.decoderConfig.codec.startsWith("flac")){if("flac"!==ee.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const Me=42;if(!ee.decoderConfig.description||ee.decoderConfig.description.byteLength<Me)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(ee.decoderConfig.codec.startsWith("ac-3")||ee.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==ee.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(ee.decoderConfig.codec.startsWith("ec-3")||ee.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==ee.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(ee.decoderConfig.codec.startsWith("dts")){if(!uP.includes(ee.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${uP.join(", ")}.`)}else if((ee.decoderConfig.codec.startsWith("pcm")||ee.decoderConfig.codec.startsWith("ulaw")||ee.decoderConfig.codec.startsWith("alaw"))&&!kP.includes(ee.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${kP.join(", ")}).`);if(null!==Me&&IP(ee.decoderConfig.codec)!==Me)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${ee.decoderConfig.codec}\' does not fit to the track codec \'${Me}\'.`)},JP=ee=>{if(!ee)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof ee)throw new TypeError("Subtitle metadata must be an object.");if(!ee.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof ee.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof ee.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var XP;!function(ee){ee[ee.FrameCount=1]="FrameCount",ee[ee.FileSize=2]="FileSize",ee[ee.Toc=4]="Toc"}(XP||(XP={}));class lP{constructor(ee,Me,Pe,Be,fe){this.bytes=ee,this.view=Me,this.offset=Pe,this.start=Be,this.end=fe,this.bufferPos=Be-Pe}static tempFromBytes(ee){return new lP(ee,xe(ee),0,0,ee.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(ee){this.bufferPos=ee-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(ee){this.bufferPos+=ee}slice(ee){let Me=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-ee;if(ee<this.start||ee+Me>this.end)throw new RangeError("Slicing outside of original slice.");return new lP(this.bytes,this.view,this.offset,ee,ee+Me)}}const GP=(ee,Me)=>{if(ee.filePos<ee.start||ee.filePos+Me>ee.end)throw new RangeError(`Tried reading [${ee.filePos}, ${ee.filePos+Me}), but slice is [${ee.start}, ${ee.end}). This is likely an internal error, please report it alongside the file that caused it.`)},VP=(ee,Me)=>{GP(ee,Me);const Pe=ee.bytes.subarray(ee.bufferPos,ee.bufferPos+Me);return ee.bufferPos+=Me,Pe};var yP,LP;!function(ee){ee[ee.Unsynchronisation=128]="Unsynchronisation",ee[ee.ExtendedHeader=64]="ExtendedHeader",ee[ee.ExperimentalIndicator=32]="ExperimentalIndicator",ee[ee.Footer=16]="Footer"}(yP||(yP={})),function(ee){ee[ee.ISO_8859_1=0]="ISO_8859_1",ee[ee.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",ee[ee.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",ee[ee.UTF_8=3]="UTF_8"}(LP||(LP={}));class CP{constructor(ee){this.mutex=new he,this.trackTimestampInfo=new WeakMap,this.output=ee}onTrackClose(ee){}validateTimestamp(ee,Me,Pe){let Be=this.trackTimestampInfo.get(ee);if(Be){if(Pe&&(Be.maxTimestampBeforeLastKeyPacket=Be.maxTimestamp),null!==Be.maxTimestampBeforeLastKeyPacket&&Me<Be.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Me}s, but largest timestamp is ${Be.maxTimestampBeforeLastKeyPacket}s.`);Be.maxTimestamp=Math.max(Be.maxTimestamp,Me)}else{if(!Pe)throw new Error("First packet must be a key packet.");Be={maxTimestamp:Me,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(ee,Be)}}}const WP=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const YP=ee=>{const Me=Math.floor(ee/36e5),Pe=Math.floor(ee%36e5/6e4),Be=Math.floor(ee%6e4/1e3),fe=ee%1e3;return Me.toString().padStart(2,"0")+":"+Pe.toString().padStart(2,"0")+":"+Be.toString().padStart(2,"0")+"."+fe.toString().padStart(3,"0")};class TP{constructor(ee){this.writer=ee,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(ee){this.helperView.setUint32(0,ee,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(ee){this.helperView.setUint32(0,Math.floor(ee/2**32),!1),this.helperView.setUint32(4,ee,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(ee){for(let Me=0;Me<ee.length;Me++)this.helperView.setUint8(Me%8,ee.charCodeAt(Me)),Me%8===7&&this.writer.write(this.helper);ee.length%8!==0&&this.writer.write(this.helper.subarray(0,ee.length%8))}writeBox(ee){if(this.offsets.set(ee,this.writer.getPos()),ee.contents&&!ee.children)this.writeBoxHeader(ee,ee.size??ee.contents.byteLength+8),this.writer.write(ee.contents);else{const Me=this.writer.getPos();if(this.writeBoxHeader(ee,0),ee.contents&&this.writer.write(ee.contents),ee.children)for(const fe of ee.children)fe&&this.writeBox(fe);const Pe=this.writer.getPos(),Be=ee.size??Pe-Me;this.writer.seek(Me),this.writeBoxHeader(ee,Be),this.writer.seek(Pe)}}writeBoxHeader(ee,Me){this.writeU32(ee.largeSize?1:Me),this.writeAscii(ee.type),ee.largeSize&&this.writeU64(Me)}measureBoxHeader(ee){return 8+(ee.largeSize?8:0)}patchBox(ee){const Me=this.offsets.get(ee);Je(void 0!==Me);const Pe=this.writer.getPos();this.writer.seek(Me),this.writeBox(ee),this.writer.seek(Pe)}measureBox(ee){if(ee.contents&&!ee.children){return this.measureBoxHeader(ee)+ee.contents.byteLength}{let Me=this.measureBoxHeader(ee);if(ee.contents&&(Me+=ee.contents.byteLength),ee.children)for(const Pe of ee.children)Pe&&(Me+=this.measureBox(Pe));return Me}}}const xP=new Uint8Array(8),HP=new DataView(xP.buffer),qP=ee=>[(ee%256+256)%256],zP=ee=>(HP.setUint16(0,ee,!1),[xP[0],xP[1]]),pP=ee=>(HP.setInt16(0,ee,!1),[xP[0],xP[1]]),cP=ee=>(HP.setUint32(0,ee,!1),[xP[1],xP[2],xP[3]]),jP=ee=>(HP.setUint32(0,ee,!1),[xP[0],xP[1],xP[2],xP[3]]),sP=ee=>(HP.setInt32(0,ee,!1),[xP[0],xP[1],xP[2],xP[3]]),hP=ee=>(HP.setUint32(0,Math.floor(ee/2**32),!1),HP.setUint32(4,ee,!1),[xP[0],xP[1],xP[2],xP[3],xP[4],xP[5],xP[6],xP[7]]),tP=ee=>(HP.setInt32(0,Math.floor(ee/2**32),!1),HP.setUint32(4,ee,!1),[xP[0],xP[1],xP[2],xP[3],xP[4],xP[5],xP[6],xP[7]]),eB=ee=>(HP.setInt16(0,256*ee,!1),[xP[0],xP[1]]),MB=ee=>(HP.setInt32(0,65536*ee,!1),[xP[0],xP[1],xP[2],xP[3]]),PB=ee=>(HP.setInt32(0,2**30*ee,!1),[xP[0],xP[1],xP[2],xP[3]]),BB=(ee,Me)=>{const Pe=[];let Be=ee;do{let ee=127&Be;Be>>=7,Pe.length>0&&(ee|=128),Pe.push(ee),void 0!==Me&&Me--}while(Be>0||Me);return Pe.reverse()},fB=function(ee){let Me=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const Pe=Array(ee.length).fill(null).map(((Me,Pe)=>ee.charCodeAt(Pe)));return Me&&Pe.push(0),Pe},EB=ee=>[MB(ee[0]),MB(ee[1]),PB(ee[2]),MB(ee[3]),MB(ee[4]),PB(ee[5]),MB(ee[6]),MB(ee[7]),PB(ee[8])],NB=(ee,Me,Pe)=>({type:ee,contents:Me&&new Uint8Array(Me.flat(10)),children:Pe}),QB=(ee,Me,Pe,Be,fe)=>NB(ee,[qP(Me),cP(Pe),Be??[]],fe),FB=()=>NB("styp",[fB("iso5"),jP(0),fB("iso5"),fB("iso6"),fB("mp41"),fB("cmfc"),fB("dash")]),gB=(ee,Me)=>{const Pe=Math.max(0,ee.minWrittenTimestamp);let Be=Math.max(0,ee.maxWrittenEndTimestamp-Pe);return Number.isFinite(Be)||(Be=0),QB("sidx",1,0,[jP(1),jP(Wf),hP(Tf(Pe,Wf)),hP(0),zP(0),zP(1),jP(2147483647&Me),jP(Tf(Be,Wf)),jP(0)])},UB=ee=>({type:"mdat",largeSize:ee}),KB=ee=>NB("moov",void 0,[kB(ee.creationTime,ee.trackDatas),...ee.trackDatas.map((Me=>iB(Me,ee.creationTime))),ee.isFragmented?ef(ee.trackDatas):null,mf(ee)]),kB=(ee,Me)=>{const Pe=Math.max(0,...Me.map((ee=>Math.max(0,Tf(xf(ee),Wf)+Tf(ee.startTimestampOffset??0,Wf))))),Be=Math.max(0,...Me.map((ee=>ee.track.id)))+1,fe=!Ce(ee)||!Ce(Pe),Ee=fe?hP:jP;return QB("mvhd",+fe,0,[Ee(ee),Ee(ee),jP(Wf),Ee(Pe),MB(1),eB(1),Array(10).fill(0),EB(le),Array(24).fill(0),jP(Be)])},iB=(ee,Me)=>{const Pe=Yf(ee),Be=null!==ee.startTimestampOffset&&0!==ee.startTimestampOffset;return NB("trak",void 0,[dB(ee,Me),Be?mB(ee):null,OB(ee,Me),void 0!==Pe.name?NB("udta",void 0,[NB("name",[...qe.encode(Pe.name)])]):null])},dB=(ee,Me)=>{const Pe=Math.max(0,Tf(xf(ee),Wf)+Tf(ee.startTimestampOffset??0,Wf)),Be=!Ce(Me)||!Ce(Pe),fe=Be?hP:jP;let Ee;if("video"===ee.type&&ee.track.metadata.transformationMatrix)Ee=ee.track.metadata.transformationMatrix;else if("video"===ee.type){const{rotation:Me,flip:Pe}=ee.track.metadata;Ee=((ee,Me,Pe)=>{const[Be,fe,,Ee,Ne]=ee,Qe=Math.abs(Be)*Me+Math.abs(Ee)*Pe,Fe=Math.abs(fe)*Me+Math.abs(Ne)*Pe;return ye(ye(Ve(-Me/2,-Pe/2),ee),Ve(Qe/2,Fe/2))})(ye(Ge(Me??0),[Pe?-1:1,0,0,0,1,0,0,0,1]),ee.info.width,ee.info.height)}else Ee=le;let Ne=2;!1!==ee.track.metadata.disposition?.default&&(Ne|=1);const Qe="video"===ee.type?0:"audio"===ee.type?1:"subtitle"===ee.type?2:eM(ee);return QB("tkhd",+Be,Ne,[fe(Me),fe(Me),jP(ee.track.id),jP(0),fe(Pe),Array(8).fill(0),zP(0),zP(Qe),eB("audio"===ee.type?1:0),zP(0),EB(Ee),MB("video"===ee.type?ee.info.width:0),MB("video"===ee.type?ee.info.height:0)])},mB=ee=>{const Me=ee.startTimestampOffset;if(Je(null!==Me),Me>0){const Pe=Tf(Me,Wf),Be=Tf(xf(ee),Wf),fe=!Ce(Pe)||!Ce(Be),Ee=fe?hP:jP,Ne=fe?tP:sP;return NB("edts",void 0,[QB("elst",fe?1:0,0,[jP(2),Ee(Pe),Ne(-1),MB(1),Ee(Be),Ne(0),MB(1)])])}{const Be=Tf(-Me,ee.timescale),fe=Math.max(0,Tf(xf(ee),Wf)+Tf(Me,Wf)),Ee=!((Pe=Be)>=-(2**31)&&Pe<2**31)||!Ce(fe),Ne=Ee?hP:jP,Qe=Ee?tP:sP;return NB("edts",void 0,[QB("elst",Ee?1:0,0,[jP(1),Ne(fe),Qe(Be),MB(1)])])}var Pe},OB=(ee,Me)=>NB("mdia",void 0,[RB(ee,Me),SB(!0,uB[ee.type],ZB[ee.type]),rB(ee)]),RB=(ee,Me)=>{const Pe=Tf(xf(ee),ee.timescale),Be=!Ce(Me)||!Ce(Pe),fe=Be?hP:jP;return QB("mdhd",+Be,0,[fe(Me),fe(Me),jP(ee.timescale),fe(Pe),zP(of(ee.track.metadata.languageCode??PM)),zP(0)])},uB={video:"vide",audio:"soun",subtitle:"text"},ZB={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},SB=function(ee,Me,Pe){let Be=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return QB("hdlr",0,0,[ee?fB("mhlr"):jP(0),fB(Me),fB(Be),jP(0),jP(0),fB(Pe,!0)])},rB=ee=>NB("minf",void 0,[IB[ee.type](),DB(),nB(ee)]),IB={video:()=>QB("vmhd",0,1,[zP(0),zP(0),zP(0),zP(0)]),audio:()=>QB("smhd",0,0,[zP(0),zP(0)]),subtitle:()=>QB("nmhd",0,0)},DB=()=>NB("dinf",void 0,[bB()]),bB=()=>QB("dref",0,0,[jP(1)],[vB()]),vB=()=>QB("url ",0,1),nB=ee=>{const Me=ee.compositionTimeOffsetTable.length>1||ee.compositionTimeOffsetTable.some((ee=>0!==ee.sampleCompositionTimeOffset));return NB("stbl",void 0,[AB(ee),zB(ee),Me?hB(ee):null,Me?tB(ee):null,cB(ee),jB(ee),sB(ee),pB(ee)])},AB=ee=>{let Me;if("video"===ee.type)Me=aB(Df(ee.track.source._codec,ee.info.decoderConfig.codec),ee);else if("audio"===ee.type){const Pe=vf(ee.track.source._codec,ee.info.decoderConfig.codec,ee.muxer.isQuickTime);Je(Pe),Me=lB(Pe,ee)}else"subtitle"===ee.type&&(Me=qB(Af[ee.track.source._codec],ee));return Je(Me),QB("stsd",0,0,[jP(1)],[Me])},aB=(ee,Me)=>NB(ee,[Array(6).fill(0),zP(1),zP(0),zP(0),Array(12).fill(0),zP(Me.info.width),zP(Me.info.height),jP(4718592),jP(4718592),jP(0),zP(1),qP(18),fB(AM),Array(13).fill(0),zP(Me.info.hasAlphaChannel?32:24),pP(65535)],[bf[Me.track.source._codec]?.(Me)??null,wB(Me),je(Me.info.decoderConfig.colorSpace)?null:JB(Me),oB(Me)]),oB=ee=>0===ee.avgBitrate&&0===ee.maxBitrate?null:NB("btrt",[jP(0),jP(ee.maxBitrate),jP(ee.avgBitrate)]),wB=ee=>ee.info.pixelAspectRatio.num===ee.info.pixelAspectRatio.den?null:NB("pasp",[jP(ee.info.pixelAspectRatio.num),jP(ee.info.pixelAspectRatio.den)]),JB=ee=>{const Me=ee.info.decoderConfig.colorSpace;return NB("colr",[fB(ee.muxer.isQuickTime?"nclc":"nclx"),zP(null!=Me?.primaries?ze[Me.primaries]:2),zP(null!=Me?.transfer?pe[Me.transfer]:2),zP(null!=Me?.matrix?ce[Me.matrix]:2),ee.muxer.isQuickTime?[]:qP((Me?.fullRange?1:0)<<7)])},XB=ee=>{if(!ee.info.decoderConfig)return null;const Me=ee.info.decoderConfig,Pe=Me.codec.split("."),Be=Number(Pe[1]),fe=Number(Pe[2]),Ee=(Number(Pe[3])<<4)+((Pe[4]?Number(Pe[4]):1)<<1)+(Pe[8]?Number(Pe[8]):Number(Me.colorSpace?.fullRange??0)),Ne=Pe[5]?Number(Pe[5]):Me.colorSpace?.primaries?ze[Me.colorSpace.primaries]:1,Qe=Pe[6]?Number(Pe[6]):Me.colorSpace?.transfer?pe[Me.colorSpace.transfer]:1,Fe=Pe[7]?Number(Pe[7]):Me.colorSpace?.matrix?ce[Me.colorSpace.matrix]:1;return QB("vpcC",1,0,[qP(Be),qP(fe),qP(Ee),qP(Ne),qP(Qe),qP(Fe),zP(0)])},lB=(ee,Me)=>{let Pe,Be=0,fe=16;const Ee=kP.includes(Me.track.source._codec);if(Ee){const ee=Me.track.source._codec,{sampleSize:Pe}=rP(ee);fe=8*Pe,fe>16&&(Be=1)}if(Me.muxer.isQuickTime&&(Be=1),0===Be)Pe=[Array(6).fill(0),zP(1),zP(Be),zP(0),jP(0),zP(Me.info.numberOfChannels),zP(fe),zP(0),zP(0),zP(Me.info.sampleRate<65536?Me.info.sampleRate:0),zP(0)];else{const ee=Ee?0:-2;Pe=[Array(6).fill(0),zP(1),zP(Be),zP(0),jP(0),zP(Me.info.numberOfChannels),zP(Math.min(fe,16)),pP(ee),zP(0),zP(Me.info.sampleRate<65536?Me.info.sampleRate:0),zP(0),Ee?[jP(1),jP(fe/8),jP(Me.info.numberOfChannels*fe/8)]:[jP(0),jP(0),jP(0)],jP(2)]}return NB(ee,Pe,[nf(Me.track.source._codec,Me.muxer.isQuickTime)?.(Me)??null,oB(Me)])},GB=ee=>{let Me;switch(ee.track.source._codec){case"aac":Me=64;break;case"mp3":Me=107;break;case"vorbis":Me=221;break;default:throw new Error(`Unhandled audio codec: ${ee.track.source._codec}`)}let Pe=[...qP(Me),...qP(21),...cP(0),...jP(ee.maxBitrate),...jP(ee.avgBitrate)];if(ee.info.decoderConfig.description){const Me=Te(ee.info.decoderConfig.description);Pe=[...Pe,...qP(5),...BB(Me.byteLength),...Me]}return Pe=[...zP(1),...qP(0),...qP(4),...BB(Pe.length),...Pe,...qP(6),...qP(1),...qP(2)],Pe=[...qP(3),...BB(Pe.length),...Pe],QB("esds",0,0,Pe)},VB=ee=>NB("wave",void 0,[yB(ee),LB(ee),NB("\\0\\0\\0\\0")]),yB=ee=>NB("frma",[fB(vf(ee.track.source._codec,ee.info.decoderConfig.codec,ee.muxer.isQuickTime))]),LB=ee=>{const{littleEndian:Me}=rP(ee.track.source._codec);return NB("enda",[zP(+Me)])},CB=ee=>{let Me=ee.info.numberOfChannels,Pe=3840,Be=ee.info.sampleRate,fe=0,Ee=0,Ne=new Uint8Array(0);const Qe=ee.info.decoderConfig?.description;if(Qe){Je(Qe.byteLength>=18);const ee=Te(Qe),Fe=jM(ee);Me=Fe.outputChannelCount,Pe=Fe.preSkip,Be=Fe.inputSampleRate,fe=Fe.outputGain,Ee=Fe.channelMappingFamily,Fe.channelMappingTable&&(Ne=Fe.channelMappingTable)}return NB("dOps",[qP(0),qP(Me),zP(Pe),jP(Be),pP(fe),qP(Ee),...Ne])},WB=ee=>{const Me=ee.info.decoderConfig?.description;Je(Me);const Pe=Te(Me);return QB("dfLa",0,0,[...Pe.subarray(4)])},YB=ee=>{const{littleEndian:Me,sampleSize:Pe}=rP(ee.track.source._codec);return QB("pcmC",0,0,[qP(+Me),qP(8*Pe)])},TB=ee=>{Je(ee.info.primingPacket);const Me=(ee=>{if(ee.length<7)return null;if(11!==ee[0]||119!==ee[1])return null;const Me=new OM(ee);Me.skipBits(16),Me.skipBits(16);const Pe=Me.readBits(2);if(3===Pe)return null;const Be=Me.readBits(6),fe=Me.readBits(5);if(fe>8)return null;const Ee=Me.readBits(3),Ne=Me.readBits(3);return 0!==(1&Ne)&&1!==Ne&&Me.skipBits(2),0!==(4&Ne)&&Me.skipBits(2),2===Ne&&Me.skipBits(2),{fscod:Pe,bsid:fe,bsmod:Ee,acmod:Ne,lfeon:Me.readBits(1),bitRateCode:Math.floor(Be/2)}})(ee.info.primingPacket.data);if(!Me)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const Pe=new Uint8Array(3),Be=new OM(Pe);return Be.writeBits(2,Me.fscod),Be.writeBits(5,Me.bsid),Be.writeBits(3,Me.bsmod),Be.writeBits(3,Me.acmod),Be.writeBits(1,Me.lfeon),Be.writeBits(5,Me.bitRateCode),Be.writeBits(5,0),NB("dac3",[...Pe])},xB=ee=>{Je(ee.info.primingPacket);const Me=(ee=>{if(ee.length<6)return null;if(11!==ee[0]||119!==ee[1])return null;const Me=new OM(ee);Me.skipBits(16);const Pe=Me.readBits(2);if(Me.skipBits(3),0!==Pe&&2!==Pe)return null;const Be=Me.readBits(11),fe=Me.readBits(2);let Ee,Ne=0;3===fe?(Ne=Me.readBits(2),Ee=3):Ee=Me.readBits(2);const Qe=Me.readBits(3),Fe=Me.readBits(1),ge=Me.readBits(5);if(ge<11||ge>16)return null;const Ue=hM[Ee];let Ke;return Ke=fe<3?vM[fe]/1e3:nM[Ne]/1e3,{dataRate:Math.round((Be+1)*Ke/(16*Ue)),substreams:[{fscod:fe,fscod2:Ne,bsid:ge,bsmod:0,acmod:Qe,lfeon:Fe,numDepSub:0,chanLoc:0}]}})(ee.info.primingPacket.data);if(!Me)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let Pe=16;for(const Ne of Me.substreams)Pe+=23,Ne.numDepSub>0?Pe+=9:Pe+=1;const Be=Math.ceil(Pe/8),fe=new Uint8Array(Be),Ee=new OM(fe);Ee.writeBits(13,Me.dataRate),Ee.writeBits(3,Me.substreams.length-1);for(const Ne of Me.substreams)Ee.writeBits(2,Ne.fscod),Ee.writeBits(5,Ne.bsid),Ee.writeBits(1,0),Ee.writeBits(1,0),Ee.writeBits(3,Ne.bsmod),Ee.writeBits(3,Ne.acmod),Ee.writeBits(1,Ne.lfeon),Ee.writeBits(3,0),Ee.writeBits(4,Ne.numDepSub),Ne.numDepSub>0?Ee.writeBits(9,Ne.chanLoc):Ee.writeBits(1,0);return NB("dec3",[...fe])},HB=ee=>{Je(ee.info.primingPacket);const Me=QP(ee.info.primingPacket.data);if(!Me)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return NB("ddts",[...UP(Me)])},qB=(ee,Me)=>NB(ee,[Array(6).fill(0),zP(1)],[af[Me.track.source._codec](Me),oB(Me)]),zB=ee=>QB("stts",0,0,[jP(ee.timeToSampleTable.length),ee.timeToSampleTable.map((ee=>[jP(ee.sampleCount),jP(ee.sampleDelta)]))]),pB=ee=>{if(ee.samples.every((ee=>"key"===ee.type)))return null;const Me=[...ee.samples.entries()].filter((ee=>{let[,Me]=ee;return"key"===Me.type}));return QB("stss",0,0,[jP(Me.length),Me.map((ee=>{let[Me]=ee;return jP(Me+1)}))])},cB=ee=>QB("stsc",0,0,[jP(ee.compactlyCodedChunkTable.length),ee.compactlyCodedChunkTable.map((ee=>[jP(ee.firstChunk),jP(ee.samplesPerChunk),jP(1)]))]),jB=ee=>{if("audio"===ee.type&&ee.info.requiresPcmTransformation){const{sampleSize:Me}=rP(ee.track.source._codec);return QB("stsz",0,0,[jP(Me*ee.info.numberOfChannels),jP(ee.samples.reduce(((Me,Pe)=>Me+Tf(Pe.duration,ee.timescale)),0))])}return QB("stsz",0,0,[jP(0),jP(ee.samples.length),ee.samples.map((ee=>jP(ee.size)))])},sB=ee=>ee.finalizedChunks.length>0&&Le(ee.finalizedChunks).offset>=2**32?QB("co64",0,0,[jP(ee.finalizedChunks.length),ee.finalizedChunks.map((ee=>hP(ee.offset)))]):QB("stco",0,0,[jP(ee.finalizedChunks.length),ee.finalizedChunks.map((ee=>jP(ee.offset)))]),hB=ee=>QB("ctts",1,0,[jP(ee.compositionTimeOffsetTable.length),ee.compositionTimeOffsetTable.map((ee=>[jP(ee.sampleCount),sP(ee.sampleCompositionTimeOffset)]))]),tB=ee=>{let Me=1/0,Pe=-1/0,Be=1/0,fe=-1/0;Je(ee.compositionTimeOffsetTable.length>0),Je(ee.samples.length>0);for(let Ne=0;Ne<ee.compositionTimeOffsetTable.length;Ne++){const Be=ee.compositionTimeOffsetTable[Ne];Me=Math.min(Me,Be.sampleCompositionTimeOffset),Pe=Math.max(Pe,Be.sampleCompositionTimeOffset)}for(let Ne=0;Ne<ee.samples.length;Ne++){const Me=ee.samples[Ne];Be=Math.min(Be,Tf(Me.timestamp,ee.timescale)),fe=Math.max(fe,Tf(Me.timestamp+Me.duration,ee.timescale))}const Ee=Math.max(-Me,0);return fe>=2**31?null:QB("cslg",0,0,[sP(Ee),sP(Me),sP(Pe),sP(Be),sP(fe)])},ef=ee=>NB("mvex",void 0,ee.map(Mf)),Mf=ee=>QB("trex",0,0,[jP(ee.track.id),jP(1),jP(0),jP(0),jP(0)]),Pf=(ee,Me)=>NB("moof",void 0,[Bf(ee),...Me.map(Ef)]),Bf=ee=>QB("mfhd",0,0,[jP(ee)]),ff=ee=>{let Me=0,Pe=0;const Be="delta"===ee.type;return Pe|=+Be,Me|=Be?1:2,Me<<24|Pe<<16},Ef=ee=>NB("traf",void 0,[Nf(ee),Qf(ee),Ff(ee)]),Nf=ee=>{Je(ee.currentChunk);let Me=0;Me|=8,Me|=16,Me|=32,Me|=131072;const Pe=ee.currentChunk.samples[1]??ee.currentChunk.samples[0],Be={duration:Pe.timescaleUnitsToNextSample,size:Pe.size,flags:ff(Pe)};return QB("tfhd",0,131128,[jP(ee.track.id),jP(Be.duration),jP(Be.size),jP(Be.flags)])},Qf=ee=>(Je(ee.currentChunk),QB("tfdt",1,0,[hP(Tf(ee.currentChunk.startTimestamp,ee.timescale))])),Ff=ee=>{Je(ee.currentChunk);const Me=ee.currentChunk.samples.map((ee=>ee.timescaleUnitsToNextSample)),Pe=ee.currentChunk.samples.map((ee=>ee.size)),Be=ee.currentChunk.samples.map(ff),fe=ee.currentChunk.samples.map((Me=>Tf(Me.timestamp-Me.decodeTimestamp,ee.timescale))),Ee=new Set(Me),Ne=new Set(Pe),Qe=new Set(Be),Fe=new Set(fe),ge=2===Qe.size&&Be[0]!==Be[1],Ue=Ee.size>1,Ke=Ne.size>1,ke=!ge&&Qe.size>1,ie=Fe.size>1||[...Fe].some((ee=>0!==ee));let de=0;return de|=1,de|=4*+ge,de|=256*+Ue,de|=512*+Ke,de|=1024*+ke,de|=2048*+ie,QB("trun",1,de,[jP(ee.currentChunk.samples.length),jP(ee.currentChunk.offset-ee.currentChunk.moofOffset||0),ge?jP(Be[0]):[],ee.currentChunk.samples.map(((ee,Ee)=>[Ue?jP(Me[Ee]):[],Ke?jP(Pe[Ee]):[],ke?jP(Be[Ee]):[],ie?sP(fe[Ee]):[]]))])},gf=ee=>QB("tfra",1,0,[jP(ee.track.id),jP(63),jP(ee.finalizedChunks.length),ee.finalizedChunks.map((Me=>[hP(Tf(Me.samples[0].timestamp,ee.timescale)),hP(Me.moofOffset),jP(Me.trafIndex+1),jP(1),jP(1)]))]),Uf=()=>QB("mfro",0,0,[jP(0)]),Kf=()=>NB("vtte"),kf=(ee,Me,Pe,Be,fe)=>NB("vttc",void 0,[null!==fe?NB("vsid",[sP(fe)]):null,null!==Pe?NB("iden",[...qe.encode(Pe)]):null,null!==Me?NB("ctim",[...qe.encode(YP(Me))]):null,null!==Be?NB("sttg",[...qe.encode(Be)]):null,NB("payl",[...qe.encode(ee)])]),df=ee=>NB("vtta",[...qe.encode(ee)]),mf=ee=>{const Me=[],Pe=ee.format._options.metadataFormat??"auto",Be=ee.output._metadataTags;if("mdir"===Pe||"auto"===Pe&&!ee.isQuickTime){const ee=Sf(Be);ee&&Me.push(ee)}else if("mdta"===Pe){const ee=rf(Be);ee&&Me.push(ee)}else("udta"===Pe||"auto"===Pe&&ee.isQuickTime)&&Of(Me,ee.output._metadataTags);return 0===Me.length?null:NB("udta",void 0,Me)},Of=(ee,Me)=>{for(const{key:Pe,value:Be}of FM(Me))switch(Pe){case"title":ee.push(Rf("\\xa9nam",Be));break;case"description":ee.push(Rf("\\xa9des",Be));break;case"artist":ee.push(Rf("\\xa9ART",Be));break;case"album":ee.push(Rf("\\xa9alb",Be));break;case"albumArtist":ee.push(Rf("albr",Be));break;case"genre":ee.push(Rf("\\xa9gen",Be));break;case"date":ee.push(Rf("\\xa9day",Be.toISOString().slice(0,10)));break;case"comment":ee.push(Rf("\\xa9cmt",Be));break;case"lyrics":ee.push(Rf("\\xa9lyr",Be));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:eM(Pe)}if(Me.raw)for(const Pe in Me.raw){const Be=Me.raw[Pe];null==Be||4!==Pe.length||ee.some((ee=>ee.type===Pe))||("string"===typeof Be?ee.push(Rf(Pe,Be)):Be instanceof Uint8Array&&ee.push(NB(Pe,Array.from(Be))))}},Rf=(ee,Me)=>{const Pe=qe.encode(Me);return NB(ee,[zP(Pe.length),zP(of("und")),Array.from(Pe)])},uf={"image/jpeg":13,"image/png":14,"image/bmp":27},Zf=(ee,Me)=>{const Pe=[];for(const{key:Be,value:fe}of FM(ee))switch(Be){case"title":Pe.push({key:Me?"title":"\\xa9nam",value:If(fe)});break;case"description":Pe.push({key:Me?"description":"\\xa9des",value:If(fe)});break;case"artist":Pe.push({key:Me?"artist":"\\xa9ART",value:If(fe)});break;case"album":Pe.push({key:Me?"album":"\\xa9alb",value:If(fe)});break;case"albumArtist":Pe.push({key:Me?"album_artist":"aART",value:If(fe)});break;case"comment":Pe.push({key:Me?"comment":"\\xa9cmt",value:If(fe)});break;case"genre":Pe.push({key:Me?"genre":"\\xa9gen",value:If(fe)});break;case"beatsPerMinute":Me||Pe.push({key:"tmpo",value:NB("data",[jP(21),jP(0),zP(fe)])});break;case"lyrics":Pe.push({key:Me?"lyrics":"\\xa9lyr",value:If(fe)});break;case"date":Pe.push({key:Me?"date":"\\xa9day",value:If(fe.toISOString().slice(0,10))});break;case"images":for(const ee of fe)"coverFront"===ee.kind&&Pe.push({key:"covr",value:NB("data",[jP(uf[ee.mimeType]??0),jP(0),Array.from(ee.data)])});break;case"trackNumber":if(Me){const Me=void 0!==ee.tracksTotal?`${fe}/${ee.tracksTotal}`:fe.toString();Pe.push({key:"track",value:If(Me)})}else Pe.push({key:"trkn",value:NB("data",[jP(0),jP(0),zP(0),zP(fe),zP(ee.tracksTotal??0),zP(0)])});break;case"discNumber":Me||Pe.push({key:"disc",value:NB("data",[jP(0),jP(0),zP(0),zP(fe),zP(ee.discsTotal??0),zP(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:eM(Be)}if(ee.raw)for(const Be in ee.raw){const fe=ee.raw[Be];null==fe||!Me&&4!==Be.length||Pe.some((ee=>ee.key===Be))||("string"===typeof fe?Pe.push({key:Be,value:If(fe)}):fe instanceof Uint8Array?Pe.push({key:Be,value:NB("data",[jP(0),jP(0),Array.from(fe)])}):fe instanceof dM&&Pe.push({key:Be,value:NB("data",[jP(uf[fe.mimeType]??0),jP(0),Array.from(fe.data)])}))}return Pe},Sf=ee=>{const Me=Zf(ee,!1);return 0===Me.length?null:QB("meta",0,0,void 0,[SB(!1,"mdir","","appl"),NB("ilst",void 0,Me.map((ee=>NB(ee.key,void 0,[ee.value]))))])},rf=ee=>{const Me=Zf(ee,!0);return 0===Me.length?null:NB("meta",void 0,[SB(!1,"mdta",""),QB("keys",0,0,[jP(Me.length)],Me.map((ee=>NB("mdta",[...qe.encode(ee.key)])))),NB("ilst",void 0,Me.map(((ee,Me)=>{const Pe=String.fromCharCode(...jP(Me+1));return NB(Pe,void 0,[ee.value])})))])},If=ee=>NB("data",[jP(1),jP(0),...qe.encode(ee)]),Df=(ee,Me)=>{switch(ee){case"avc":return Me.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return Me}},bf={avc:ee=>ee.info.decoderConfig&&NB("avcC",[...Te(ee.info.decoderConfig.description)]),hevc:ee=>ee.info.decoderConfig&&NB("hvcC",[...Te(ee.info.decoderConfig.description)]),vp8:XB,vp9:XB,av1:ee=>NB("av1C",ZP(ee.info.decoderConfig.codec)),prores:null},vf=(ee,Me,Pe)=>{switch(ee){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return Me}if(Pe)switch(ee){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(ee){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},nf=(ee,Me)=>{switch(ee){case"aac":case"mp3":case"vorbis":return GB;case"opus":return CB;case"flac":return WB;case"ac3":return TB;case"eac3":return xB;case"dts":return HB}if(Me)switch(ee){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return VB}else switch(ee){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return YB}return null},Af={webvtt:"wvtt"},af={webvtt:ee=>NB("vttC",[...qe.encode(ee.info.config.description)])},of=ee=>{Je(3===ee.length);let Me=0;for(let Pe=0;Pe<3;Pe++)Me<<=5,Me+=ee.charCodeAt(Pe)-96;return Me};class wf{constructor(ee,Me){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,ee._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=ee,ee._setMonotonicity(Me),ee._writerAcquired=!0}start(){Je(!this.started),this.target._start(),this.started=!0}write(ee){Je(this.started&&!this.finalized),this.maybeTrackWrites(ee),this.target._write(ee,this.pos),this.pos+=ee.byteLength}seek(ee){this.pos=ee}getPos(){return this.pos}async flush(){return Je(this.started&&!this.finalized),this.target._flush()}async finalize(){Je(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(ee){if(!this.trackedWrites)return;let Me=this.getPos();if(Me<this.trackedStart){if(Me+ee.byteLength<=this.trackedStart)return;ee=ee.subarray(this.trackedStart-Me),Me=0}const Pe=Me+ee.byteLength-this.trackedStart;let Be=this.trackedWrites.byteLength;for(;Be<Pe;)Be*=2;if(Be!==this.trackedWrites.byteLength){const ee=new Uint8Array(Be);ee.set(this.trackedWrites,0),this.trackedWrites=ee}this.trackedWrites.set(ee,Me-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,Me+ee.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const ee={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,ee}}Pe(10);class Jf extends kM{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(ee){!1!==this._monotonicity&&(this._monotonicity=ee)}_dispatchWrite(ee,Me){this.onwrite?.(ee,Me),this._emit("write",{start:ee,end:Me})}slice(ee){if(!Number.isInteger(ee)||ee<0)throw new TypeError("offset must be a non-negative integer.");return new yf(this,ee)}}const Xf=65536,lf=2**32;class Gf extends Jf{constructor(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!ee||"object"!==typeof ee)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==ee.onFinalize&&"function"!==typeof ee.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=ee,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Xf,{maxByteLength:lf})}catch{this._buffer=new ArrayBuffer(Xf),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Xf);this._bytes=new Uint8Array(this._buffer)}_ensureSize(ee){let Me=this._buffer.byteLength;for(;Me<ee;)Me*=2;if(Me!==this._buffer.byteLength){if(Me>lf)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(Me);else{const ee=new ArrayBuffer(Me),Pe=new Uint8Array(ee);Pe.set(this._bytes,0),this._buffer=ee,this._bytes=Pe}}}_start(){}_write(ee,Me){this._ensureSize(Me+ee.byteLength),this._bytes.set(ee,Me),this._maxPos=Math.max(this._maxPos,Me+ee.byteLength),this._dispatchWrite(Me,Me+ee.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(ee,Me){return this._bytes.slice(ee,Me)}}class Vf extends Jf{_start(){}_write(ee,Me){this._dispatchWrite(Me,Me+ee.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class yf extends Jf{constructor(ee,Me){super(),this._baseTarget=ee,this._offset=Me}_start(){}_write(ee,Me){this._baseTarget._write(ee,this._offset+Me),this._dispatchWrite(Me,Me+ee.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(ee){super._setMonotonicity(ee),this._baseTarget._setMonotonicity(ee)}}class Lf{constructor(ee,Me){if(this.rootPath=ee,this.getTarget=Me,"string"!==typeof ee)throw new TypeError("rootPath must be a string.");if("function"!==typeof Me)throw new TypeError("getTarget must be a function.")}}const Cf=ee=>{const Me=ee.filePos,Pe=VP(ee,9),Be=new OM(Pe);if(4095!==Be.readBits(12))return null;Be.skipBits(1);if(0!==Be.readBits(2))return null;const fe=Be.readBits(1),Ee=Be.readBits(2)+1,Ne=Be.readBits(4);if(15===Ne)return null;Be.skipBits(1);const Qe=Be.readBits(3);if(0===Qe)throw new Error("ADTS frames with channel configuration 0 are not supported.");Be.skipBits(1),Be.skipBits(1),Be.skipBits(1),Be.skipBits(1);const Fe=Be.readBits(13);Be.skipBits(11);const ge=Be.readBits(2)+1;if(1!==ge)throw new Error("ADTS frames with more than one AAC frame are not supported.");let Ue=null;return 1===fe?ee.filePos-=2:Ue=Be.readBits(16),{objectType:Ee,samplingFrequencyIndex:Ne,channelConfiguration:Qe,frameLength:Fe,numberOfAacFrames:ge,crcCheck:Ue,startPos:Me}},Wf=57600,Yf=ee=>{const Me={},Pe=ee.track;return void 0!==Pe.metadata.name&&(Me.name=Pe.metadata.name),Me},Tf=function(ee,Me){const Pe=ee*Me;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(Pe):Pe},xf=ee=>{if(0===ee.samples.length)return 0;let Me=1/0,Pe=-1/0;for(let Be=0;Be<ee.samples.length;Be++){const fe=ee.samples[Be];fe.timestamp<Me&&(Me=fe.timestamp),fe.timestamp+fe.duration>Pe&&(Pe=fe.timestamp+fe.duration)}return Me===1/0?0:Pe-Me};class Hf extends CP{constructor(ee,Me){super(ee),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new Gf,this.auxWriter=new wf(this.auxTarget,!1),this.auxBoxWriter=new TP(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=te(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=Me,this.formatOptions={...Me._options},this.isQuickTime=Me instanceof mE,this.isCmaf=Me instanceof dE,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(Me instanceof dE?1/0:1),this.auxWriter.start()}async start(){const ee=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((ee=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:ee instanceof Gf)),this.boxWriter=new TP(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof Gf&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const ee=await this.output._getInitTarget(),Me=new wf(ee,!0);Me.start(),this.initWriter=Me,this.initBoxWriter=new TP(Me)}const Me=this.output.tracks.some((ee=>ee.isVideoTrack()&&"avc"===ee.source._codec));{const ee=this.initBoxWriter??this.boxWriter;if(Je(ee),this.formatOptions.onFtyp&&ee.writer.startTrackingWrites(),ee.writeBox((ee=>{const Me=512;return ee.isQuickTime?NB("ftyp",[fB("qt  "),jP(Me),fB("qt  ")]):ee.fragmented?ee.cmaf?NB("ftyp",[fB("iso5"),jP(Me),fB("iso5"),fB("iso6"),fB("mp41"),fB("cmfc"),fB("dash")]):NB("ftyp",[fB("iso5"),jP(Me),fB("iso5"),fB("iso6"),fB("mp41")]):NB("ftyp",[fB("isom"),jP(Me),fB("isom"),ee.holdsAvc?fB("avc1"):[],fB("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:Me,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:Me,start:Pe}=ee.writer.stopTrackingWrites();this.formatOptions.onFtyp(Me,Pe)}this.ftypSize=ee.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const Pe of this.output.tracks)if(void 0===Pe.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(Je(this.writer),Je(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=UB(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const Pe of this.output.tracks)Pe.isVideoTrack()&&Pe.metadata.decoderConfig?this.getVideoTrackData(Pe,Pe.metadata.primingPacket??null,{decoderConfig:Pe.metadata.decoderConfig}):Pe.isAudioTrack()&&Pe.metadata.decoderConfig&&this.getAudioTrackData(Pe,Pe.metadata.primingPacket??null,{decoderConfig:Pe.metadata.decoderConfig});ee()}allTracksAreKnown(){for(const ee of this.output.tracks)if(!ee.source._closed&&!this.trackDatas.some((Me=>Me.track===ee)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const ee=this.trackDatas.map((ee=>{if("video"===ee.type)return ee.info.decoderConfig.codec;if("audio"===ee.type)return ee.info.decoderConfig.codec;return{webvtt:"wvtt"}[ee.track.source._codec]}));return(ee=>{let Me=(ee.hasVideo?"video/":ee.hasAudio?"audio/":"application/")+(ee.isQuickTime?"quicktime":"mp4");ee.codecStrings.length>0&&(Me+=`; codecs="${[...new Set(ee.codecStrings)].join(", ")}"`);return Me})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((ee=>"video"===ee.type)),hasAudio:this.trackDatas.some((ee=>"audio"===ee.type)),codecStrings:ee})}getVideoTrackData(ee,Me,Pe){const Be=this.trackDatas.find((Me=>Me.track===ee));if(Be)return Be;aP(Pe,ee.source._codec),Je(Pe),Je(Pe.decoderConfig);const fe={...Pe.decoderConfig};Je(void 0!==fe.codedWidth),Je(void 0!==fe.codedHeight);let Ee=!1;if("avc"!==ee.source._codec||fe.description){if("hevc"===ee.source._codec&&!fe.description){if(!Me)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const ee=WM(Me.data);if(!ee)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");fe.description=(ee=>{const Me=[];Me.push(ee.configurationVersion),Me.push((3&ee.generalProfileSpace)<<6|(1&ee.generalTierFlag)<<5|31&ee.generalProfileIdc),Me.push(ee.generalProfileCompatibilityFlags>>>24&255),Me.push(ee.generalProfileCompatibilityFlags>>>16&255),Me.push(ee.generalProfileCompatibilityFlags>>>8&255),Me.push(255&ee.generalProfileCompatibilityFlags),Me.push(...ee.generalConstraintIndicatorFlags),Me.push(255&ee.generalLevelIdc),Me.push(240|ee.minSpatialSegmentationIdc>>8&15),Me.push(255&ee.minSpatialSegmentationIdc),Me.push(252|3&ee.parallelismType),Me.push(252|3&ee.chromaFormatIdc),Me.push(248|7&ee.bitDepthLumaMinus8),Me.push(248|7&ee.bitDepthChromaMinus8),Me.push(ee.avgFrameRate>>8&255),Me.push(255&ee.avgFrameRate),Me.push((3&ee.constantFrameRate)<<6|(7&ee.numTemporalLayers)<<3|(1&ee.temporalIdNested)<<2|3&ee.lengthSizeMinusOne),Me.push(255&ee.arrays.length);for(const Pe of ee.arrays){Me.push((1&Pe.arrayCompleteness)<<7|63&Pe.nalUnitType),Me.push(Pe.nalUnits.length>>8&255),Me.push(255&Pe.nalUnits.length);for(const ee of Pe.nalUnits){Me.push(ee.length>>8&255),Me.push(255&ee.length);for(let Pe=0;Pe<ee.length;Pe++)Me.push(ee[Pe])}}return new Uint8Array(Me)})(ee),Ee=!0}}else{if(!Me)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const ee=GM(Me.data);if(!ee)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");fe.description=(ee=>{const Me=[];Me.push(ee.configurationVersion),Me.push(ee.avcProfileIndication),Me.push(ee.profileCompatibility),Me.push(ee.avcLevelIndication),Me.push(252|3&ee.lengthSizeMinusOne),Me.push(224|31&ee.sequenceParameterSets.length);for(const Pe of ee.sequenceParameterSets){const ee=Pe.byteLength;Me.push(ee>>8),Me.push(255&ee);for(let Be=0;Be<ee;Be++)Me.push(Pe[Be])}Me.push(ee.pictureParameterSets.length);for(const Pe of ee.pictureParameterSets){const ee=Pe.byteLength;Me.push(ee>>8),Me.push(255&ee);for(let Be=0;Be<ee;Be++)Me.push(Pe[Be])}if((100===ee.avcProfileIndication||110===ee.avcProfileIndication||122===ee.avcProfileIndication||144===ee.avcProfileIndication)&&null!==ee.chromaFormat){Je(null!==ee.bitDepthLumaMinus8),Je(null!==ee.bitDepthChromaMinus8),Je(null!==ee.sequenceParameterSetExt),Me.push(252|3&ee.chromaFormat),Me.push(248|7&ee.bitDepthLumaMinus8),Me.push(248|7&ee.bitDepthChromaMinus8),Me.push(ee.sequenceParameterSetExt.length);for(const Pe of ee.sequenceParameterSetExt){const ee=Pe.byteLength;Me.push(ee>>8),Me.push(255&ee);for(let Be=0;Be<ee;Be++)Me.push(Pe[Be])}}return new Uint8Array(Me)})(ee),Ee=!0}const Ne=((ee,Me)=>{const Pe=ee<0?-1:1;let Be=0,fe=1,Ee=1,Ne=0,Qe=ee=Math.abs(ee);for(;;){const ee=Math.floor(Qe),Fe=ee*Ee+Be,ge=ee*Ne+fe;if(ge>Me)return{num:Pe*Ee,den:Ne};if(Be=Ee,fe=Ne,Ee=Fe,Ne=ge,Qe=1/(Qe-ee),!isFinite(Qe))break}return{num:Pe*Ee,den:Ne}})(1/(ee.metadata.frameRate??Wf),1e6).den,Qe=fe.displayAspectWidth,Fe=fe.displayAspectHeight,ge=void 0===Qe||void 0===Fe?{num:1,den:1}:UM({num:Qe*fe.codedHeight,den:Fe*fe.codedWidth}),Ue="ap4h"===fe.codec||"ap4x"===fe.codec,Ke={muxer:this,track:ee,type:"video",info:{width:fe.codedWidth,height:fe.codedHeight,pixelAspectRatio:ge,decoderConfig:fe,requiresAnnexBTransformation:Ee,hasAlphaChannel:Ue},timescale:Ne,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ee.source._nominalBitrate??ee.metadata.averageBitrate??0,maxBitrate:ee.source._nominalBitrate??ee.metadata.bitrate??0};return this.trackDatas.push(Ke),this.trackDatas.sort(((ee,Me)=>ee.track.id-Me.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Ke}getAudioTrackData(ee,Me,Pe){const Be=this.trackDatas.find((Me=>Me.track===ee));if(Be)return Be;wP(Pe,ee.source._codec),Je(Pe),Je(Pe.decoderConfig);const fe={...Pe.decoderConfig};let Ee=!1;if("aac"===ee.source._codec&&!fe.description){if(!Me)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const ee=Cf(lP.tempFromBytes(Me.data));if(!ee)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const Pe=RM[ee.samplingFrequencyIndex],Be=uM[ee.channelConfiguration];if(void 0===Pe||void 0===Be)throw new Error("Invalid ADTS frame header.");fe.description=ZM({objectType:ee.objectType,outputSampleRate:Pe,outputNumberOfChannels:Be}),Ee=!0}if(!Me){if("ac3"===ee.source._codec||"eac3"===ee.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===ee.source._codec)throw new Error("DTS requires a priming packet.")}const Ne={muxer:this,track:ee,type:"audio",info:{numberOfChannels:Pe.decoderConfig.numberOfChannels,sampleRate:Pe.decoderConfig.sampleRate,decoderConfig:fe,requiresPcmTransformation:!this.isFragmented&&kP.includes(ee.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:Ee,primingPacket:Me},timescale:fe.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ee.source._nominalBitrate??ee.metadata.averageBitrate??0,maxBitrate:ee.source._nominalBitrate??ee.metadata.bitrate??0};return this.trackDatas.push(Ne),this.trackDatas.sort(((ee,Me)=>ee.track.id-Me.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Ne}getSubtitleTrackData(ee,Me){const Pe=this.trackDatas.find((Me=>Me.track===ee));if(Pe)return Pe;JP(Me),Je(Me),Je(Me.config);const Be={muxer:this,track:ee,type:"subtitle",info:{config:Me.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ee.source._nominalBitrate??ee.metadata.averageBitrate??0,maxBitrate:ee.source._nominalBitrate??ee.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(Be),this.trackDatas.sort(((ee,Me)=>ee.track.id-Me.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Be}async addEncodedVideoPacket(ee,Me,Pe){const Be=await this.mutex.acquire();try{const Be=this.getVideoTrackData(ee,Me,Pe);let fe=Me.data;if(Be.info.requiresAnnexBTransformation){const ee=[...wM(fe)].map((ee=>fe.subarray(ee.offset,ee.offset+ee.length)));if(0===ee.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");fe=lM(ee,4)}this.validateTimestamp(Be.track,Me.timestamp,"key"===Me.type);const Ee=this.createSampleForTrack(Be,fe,Me.timestamp,Me.duration,Me.type);await this.registerSample(Be,Ee)}finally{Be()}}async addEncodedAudioPacket(ee,Me,Pe){const Be=await this.mutex.acquire();try{const Be=this.getAudioTrackData(ee,Me,Pe);let fe=Me.data;if(Be.info.requiresAdtsStripping){const ee=Cf(lP.tempFromBytes(fe));if(!ee)throw new Error("Expected ADTS frame, didn\'t get one.");const Me=null===ee.crcCheck?7:9;fe=fe.subarray(Me)}this.validateTimestamp(Be.track,Me.timestamp,"key"===Me.type);let Ee=Me.timestamp,Ne=Me.duration;if(Be.info.requiresPcmTransformation){const ee=rP(Be.info.decoderConfig.codec).sampleSize*Be.info.numberOfChannels;if(Ne=fe.byteLength/ee/Be.info.sampleRate,null!==Be.info.expectedNextPcmPacketTimestamp){const ee=Ee-Be.info.expectedNextPcmPacketTimestamp;if(ee<.01)Ee=Be.info.expectedNextPcmPacketTimestamp;else{const Me=await this.padWithSilence(Be,Be.info.expectedNextPcmPacketTimestamp,ee);Ee=Be.info.expectedNextPcmPacketTimestamp+Me}}Be.info.expectedNextPcmPacketTimestamp=Ee+Ne}const Qe=this.createSampleForTrack(Be,fe,Ee,Ne,Me.type);await this.registerSample(Be,Qe)}finally{Be()}}async padWithSilence(ee,Me,Pe){const Be=Tf(Pe,ee.timescale);if(Pe=Be/ee.timescale,Be>0){const{sampleSize:fe,silentValue:Ee}=rP(ee.info.decoderConfig.codec),Ne=Be*ee.info.numberOfChannels,Qe=new Uint8Array(fe*Ne).fill(Ee),Fe=this.createSampleForTrack(ee,new Uint8Array(Qe.buffer),Me,Pe,"key");await this.registerSample(ee,Fe)}return Pe}async addSubtitleCue(ee,Me,Pe){const Be=await this.mutex.acquire();try{const Be=this.getSubtitleTrackData(ee,Pe);this.validateTimestamp(Be.track,Me.timestamp,!0),"webvtt"===ee.source._codec&&(Be.cueQueue.push(Me),await this.processWebVTTCues(Be,Me.timestamp))}finally{Be()}}async processWebVTTCues(ee,Me){for(;ee.cueQueue.length>0;){ee.lastCueEndTimestamp??=Math.min(0,ee.cueQueue[0].timestamp);const Pe=new Set([]);for(const Fe of ee.cueQueue)Je(Fe.timestamp<=Me),Je(ee.lastCueEndTimestamp<=Fe.timestamp+Fe.duration),Pe.add(Math.max(Fe.timestamp,ee.lastCueEndTimestamp)),Pe.add(Fe.timestamp+Fe.duration);const Be=[...Pe].sort(((ee,Me)=>ee-Me)),fe=Be[0],Ee=Be[1]??fe;if(Me<Ee)break;if(ee.lastCueEndTimestamp<fe){this.auxWriter.seek(0);const Me=Kf();this.auxBoxWriter.writeBox(Me);const Pe=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Be=this.createSampleForTrack(ee,Pe,ee.lastCueEndTimestamp,fe-ee.lastCueEndTimestamp,"key");await this.registerSample(ee,Be),ee.lastCueEndTimestamp=fe}this.auxWriter.seek(0);for(let Me=0;Me<ee.cueQueue.length;Me++){const Pe=ee.cueQueue[Me];if(Pe.timestamp>=Ee)break;WP.lastIndex=0;const Be=WP.test(Pe.text),Ne=Pe.timestamp+Pe.duration;let Qe=ee.cueToSourceId.get(Pe);if(void 0===Qe&&Ee<Ne&&(Qe=ee.nextSourceId++,ee.cueToSourceId.set(Pe,Qe)),Pe.notes){const ee=df(Pe.notes);this.auxBoxWriter.writeBox(ee)}const Fe=kf(Pe.text,Be?fe:null,Pe.identifier??null,Pe.settings??null,Qe??null);this.auxBoxWriter.writeBox(Fe),Ne===Ee&&ee.cueQueue.splice(Me--,1)}const Ne=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Qe=this.createSampleForTrack(ee,Ne,fe,Ee-fe,"key");await this.registerSample(ee,Qe),ee.lastCueEndTimestamp=Ee}}createSampleForTrack(ee,Me,Pe,Be,fe){return{timestamp:Pe,decodeTimestamp:Pe,duration:Be,data:Me,size:Me.byteLength,type:fe,timescaleUnitsToNextSample:Tf(Be,ee.timescale)}}processTimestamps(ee,Me){if(0===ee.timestampProcessingQueue.length)return;if("audio"===ee.type&&ee.info.requiresPcmTransformation){Je(!this.isFragmented),ee.startTimestampOffset??=ee.timestampProcessingQueue[0].timestamp;let Me=0;for(let Pe=0;Pe<ee.timestampProcessingQueue.length;Pe++){const Be=ee.timestampProcessingQueue[Pe];Me+=Tf(Be.duration,ee.timescale)}if(0===ee.timeToSampleTable.length)ee.timeToSampleTable.push({sampleCount:Me,sampleDelta:1});else{Le(ee.timeToSampleTable).sampleCount+=Me}return void(ee.timestampProcessingQueue.length=0)}const Pe=ee.timestampProcessingQueue.map((ee=>ee.timestamp)).sort(((ee,Me)=>ee-Me));this.isFragmented?ee.startTimestampOffset??=Math.min(Pe[0],0):ee.startTimestampOffset??=Pe[0];for(let Be=0;Be<ee.timestampProcessingQueue.length;Be++){const Me=ee.timestampProcessingQueue[Be];Me.decodeTimestamp=Pe[Be];const fe=Tf(Me.timestamp-Me.decodeTimestamp,ee.timescale),Ee=Tf(Me.duration,ee.timescale);if(null!==ee.lastTimescaleUnits){Je(ee.lastSample);const Pe=Tf(Me.decodeTimestamp,ee.timescale,!1),Be=Math.round(Pe-ee.lastTimescaleUnits);if(Je(Be>=0),ee.lastTimescaleUnits+=Be,ee.lastSample.timescaleUnitsToNextSample=Be,!this.isFragmented){let Me=Le(ee.timeToSampleTable);if(Je(Me),1===Me.sampleCount){Me.sampleDelta=Be;const Pe=ee.timeToSampleTable[ee.timeToSampleTable.length-2];Pe&&Pe.sampleDelta===Be&&(Pe.sampleCount++,ee.timeToSampleTable.pop(),Me=Pe)}else Me.sampleDelta!==Be&&(Me.sampleCount--,ee.timeToSampleTable.push(Me={sampleCount:1,sampleDelta:Be}));Me.sampleDelta===Ee?Me.sampleCount++:ee.timeToSampleTable.push({sampleCount:1,sampleDelta:Ee});const Pe=Le(ee.compositionTimeOffsetTable);Je(Pe),Pe.sampleCompositionTimeOffset===fe?Pe.sampleCount++:ee.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:fe})}}else ee.lastTimescaleUnits=Tf(Me.decodeTimestamp,ee.timescale,!1),this.isFragmented||(ee.timeToSampleTable.push({sampleCount:1,sampleDelta:Ee}),ee.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:fe}));ee.lastSample=Me}if(ee.timestampProcessingQueue.length=0,Je(ee.lastSample),Je(null!==ee.lastTimescaleUnits),void 0!==Me&&0===ee.lastSample.timescaleUnitsToNextSample){Je("key"===Me.type);const Pe=Tf(Me.timestamp,ee.timescale,!1),Be=Math.round(Pe-ee.lastTimescaleUnits);ee.lastSample.timescaleUnitsToNextSample=Be}}async registerSample(ee,Me){"key"===Me.type&&this.processTimestamps(ee,Me),ee.timestampProcessingQueue.push(Me),this.isFragmented?(ee.sampleQueue.push(Me),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(ee,Me):await this.addSampleToTrack(ee,Me)}async addSampleToTrack(ee,Me){if(!this.isFragmented&&(ee.samples.push(Me),"reserve"===this.fastStart)){const Me=ee.track.metadata.maximumPacketCount;if(Je(void 0!==Me),ee.samples.length>Me)throw new Error(`Track #${ee.track.id} has already reached the maximum packet count (${Me}). Either add less packets or increase the maximum packet count.`)}let Pe=!1;if(ee.currentChunk){ee.currentChunk.startTimestamp=Math.min(ee.currentChunk.startTimestamp,Me.timestamp);const Be=Me.timestamp-ee.currentChunk.startTimestamp;if(this.isFragmented){const fe=this.trackDatas.every((Pe=>{if(ee===Pe)return"key"===Me.type;const Be=Pe.sampleQueue[0];return Be?"key"===Be.type:Pe.closed}));Be>=this.minimumFragmentDuration&&fe&&Me.timestamp>this.maxWrittenTimestamp&&(Pe=!0,await this.finalizeFragment())}else Pe=Be>=.5}else Pe=!0;Pe&&(ee.currentChunk&&await this.finalizeCurrentChunk(ee),ee.currentChunk={startTimestamp:Me.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),Je(ee.currentChunk),ee.currentChunk.samples.push(Me),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,Me.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,Me.timestamp+Me.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,Me.timestamp))}async finalizeCurrentChunk(ee){if(Je(!this.isFragmented),Je(this.writer),!ee.currentChunk)return;ee.finalizedChunks.push(ee.currentChunk),this.finalizedChunks.push(ee.currentChunk);let Me=ee.currentChunk.samples.length;if("audio"===ee.type&&ee.info.requiresPcmTransformation&&(Me=ee.currentChunk.samples.reduce(((Me,Pe)=>Me+Tf(Pe.duration,ee.timescale)),0)),0!==ee.compactlyCodedChunkTable.length&&Le(ee.compactlyCodedChunkTable).samplesPerChunk===Me||ee.compactlyCodedChunkTable.push({firstChunk:ee.finalizedChunks.length,samplesPerChunk:Me}),"in-memory"!==this.fastStart){ee.currentChunk.offset=this.writer.getPos();for(const Me of ee.currentChunk.samples)Je(Me.data),this.writer.write(Me.data),Me.data=null;await this.writer.flush()}else ee.currentChunk.offset=0}async interleaveSamples(){let ee=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(Je(this.isFragmented),ee||this.allTracksAreKnown())ee:for(;;){let Me=null,Pe=1/0;for(const fe of this.trackDatas){if(!ee&&0===fe.sampleQueue.length&&!fe.closed)break ee;fe.sampleQueue.length>0&&fe.sampleQueue[0].timestamp<Pe&&(Me=fe,Pe=fe.sampleQueue[0].timestamp)}if(!Me)break;const Be=Me.sampleQueue.shift();await this.addSampleToTrack(Me,Be)}}async finalizeFragment(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(Je(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const ee=this.initBoxWriter??this.boxWriter;Je(ee),this.formatOptions.onMoov&&ee.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const Me=KB(this);if(ee.writeBox(Me),this.formatOptions.onMoov){const{data:Me,start:Pe}=ee.writer.stopTrackingWrites();this.formatOptions.onMoov(Me,Pe)}if(this.isCmaf){Je(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new TP(this.writer);const ee=this.boxWriter.measureBox(FB()),Me=this.boxWriter.measureBox(gB(this,0));this.segmentHeaderSize=ee+Me,this.writer.seek(this.segmentHeaderSize)}}Je(this.writer),Je(this.boxWriter);const Me=this.trackDatas.filter((ee=>ee.currentChunk));if(0===Me.length)return void(ee&&await this.writer.flush());const Pe=this.nextFragmentNumber++,Be=Pf(Pe,Me),fe=this.writer.getPos(),Ee=fe+this.boxWriter.measureBox(Be);let Ne=Ee+8,Qe=1/0;for(let ke=0;ke<Me.length;ke++){const ee=Me[ke];Je(ee.currentChunk),Je(null!==ee.startTimestampOffset),ee.currentChunk.offset=Ne,ee.currentChunk.moofOffset=fe,ee.currentChunk.trafIndex=ke,ee.currentChunk.startTimestamp-=ee.startTimestampOffset;for(const Me of ee.currentChunk.samples)Ne+=Me.size,Me.timestamp-=ee.startTimestampOffset,Me.decodeTimestamp-=ee.startTimestampOffset;Qe=Math.min(Qe,ee.currentChunk.startTimestamp)}const Fe=Ne-Ee,ge=Fe>=2**32;if(ge)for(const ke of Me)ke.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const Ue=Pf(Pe,Me);if(this.boxWriter.writeBox(Ue),this.formatOptions.onMoof){const{data:ee,start:Me}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(ee,Me,Qe)}Je(this.writer.getPos()===Ee),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const Ke=UB(ge);Ke.size=Fe,this.boxWriter.writeBox(Ke),this.writer.seek(Ee+(ge?16:8));for(const ke of Me)for(const ee of ke.currentChunk.samples)this.writer.write(ee.data),ee.data=null;if(this.formatOptions.onMdat){const{data:ee,start:Me}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ee,Me)}for(const ke of Me)ke.finalizedChunks.push(ke.currentChunk),this.finalizedChunks.push(ke.currentChunk),ke.currentChunk=null;ee&&await this.writer.flush()}async registerSampleFastStartReserve(ee,Me){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(ee,Me)):ee.sampleQueue.push(Me)}async createFastStartReserveMdat(){Je(this.writer),Je(this.boxWriter),this.ensureOneEnabledTrack();const ee=KB(this),Me=this.boxWriter.measureBox(ee)+this.computeSampleTableSizeUpperBound()+4096;Je(null!==this.ftypSize),this.writer.seek(this.ftypSize+Me),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=UB(!0),this.boxWriter.writeBox(this.mdat);for(const Pe of this.trackDatas){for(const ee of Pe.sampleQueue)await this.addSampleToTrack(Pe,ee);Pe.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){Je("reserve"===this.fastStart);let ee=0;for(const Me of this.trackDatas){const Pe=Me.track.metadata.maximumPacketCount;Je(void 0!==Pe),ee+=8*Math.ceil(2/3*Pe),ee+=4*Pe,ee+=8*Math.ceil(2/3*Pe),ee+=12*Math.ceil(2/3*Pe),ee+=4*Pe,ee+=8*Pe}return ee}async onTrackClose(ee){const Me=await this.mutex.acquire(),Pe=this.trackDatas.find((Me=>Me.track===ee));Pe&&(Pe.closed=!0,"subtitle"===Pe.type&&"webvtt"===ee.source._codec&&await this.processWebVTTCues(Pe,1/0),this.processTimestamps(Pe)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),Me()}ensureOneEnabledTrack(){for(const ee of["video","audio","subtitle"]){const Me=this.trackDatas.filter((Me=>Me.type===ee));if(0===Me.length)continue;if(!Me.some((ee=>!1!==ee.track.metadata.disposition?.default))){const ee=Me[0];ee.track.metadata.disposition={...ee.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){Je(this.isFragmented);const ee=await this.mutex.acquire();try{for(const ee of this.trackDatas)"subtitle"===ee.type&&"webvtt"===ee.track.source._codec&&await this.processWebVTTCues(ee,1/0),this.processTimestamps(ee);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{ee()}}async finalize(){const ee=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const Pe of this.trackDatas)Pe.closed=!0,"subtitle"===Pe.type&&"webvtt"===Pe.track.source._codec&&await this.processWebVTTCues(Pe,1/0),this.processTimestamps(Pe);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const Pe of this.trackDatas){await this.finalizeCurrentChunk(Pe);const ee=xf(Pe);if(ee>0){let Me=0;for(const ee of Pe.samples)Me+=ee.size;Pe.avgBitrate=Math.round(8*Me/ee)}else Pe.avgBitrate=0;let Me=0,Be=0,fe=0;for(let Ee=0;Ee<Pe.samples.length;Ee++){const ee=Pe.samples[Ee];for(Be+=ee.size;ee.decodeTimestamp-Pe.samples[Me].decodeTimestamp>=1;)Be-=Pe.samples[Me].size,Me++;fe=Math.max(fe,Be)}if(Pe.maxBitrate=8*fe,null!==Pe.startTimestampOffset)for(let Ee=0;Ee<Pe.samples.length;Ee++){const ee=Pe.samples[Ee];ee.timestamp-=Pe.startTimestampOffset,ee.decodeTimestamp-=Pe.startTimestampOffset}}if(Je(this.writer),Je(this.boxWriter),"in-memory"===this.fastStart){let ee;this.mdat=UB(!1);for(let Pe=0;Pe<2;Pe++){const Me=KB(this),Pe=this.boxWriter.measureBox(Me);ee=this.boxWriter.measureBox(this.mdat);let Be=this.writer.getPos()+Pe+ee;for(const fe of this.finalizedChunks){fe.offset=Be;for(const{data:Me}of fe.samples)Je(Me),Be+=Me.byteLength,ee+=Me.byteLength}if(Be<2**32)break;ee>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const Me=KB(this);if(this.boxWriter.writeBox(Me),this.formatOptions.onMoov){const{data:ee,start:Me}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ee,Me)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=ee,this.boxWriter.writeBox(this.mdat);for(const Pe of this.finalizedChunks)for(const ee of Pe.samples)Je(ee.data),this.writer.write(ee.data),ee.data=null;if(this.formatOptions.onMdat){const{data:ee,start:Me}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ee,Me)}}else if(this.isFragmented)if(this.isCmaf){const ee=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(FB()),this.boxWriter.writeBox(gB(this,ee))}else{const ee=this.writer.getPos(),Pe=(Me=this.trackDatas,NB("mfra",void 0,[...Me.map(gf),Uf()]));this.boxWriter.writeBox(Pe);const Be=this.writer.getPos()-ee;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(Be)}else{Je(this.mdat);const ee=this.boxWriter.offsets.get(this.mdat);Je(void 0!==ee);const Me=this.writer.getPos()-ee;if(this.mdat.size=Me,this.mdat.largeSize=Me>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:ee,start:Me}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ee,Me)}const Pe=KB(this);if("reserve"===this.fastStart){Je(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Pe);const ee=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:ee})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Pe);if(this.formatOptions.onMoov){const{data:ee,start:Me}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ee,Me)}}var Me;ee()}}var qf;!function(ee){ee[ee.EBML=440786851]="EBML",ee[ee.EBMLVersion=17030]="EBMLVersion",ee[ee.EBMLReadVersion=17143]="EBMLReadVersion",ee[ee.EBMLMaxIDLength=17138]="EBMLMaxIDLength",ee[ee.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",ee[ee.DocType=17026]="DocType",ee[ee.DocTypeVersion=17031]="DocTypeVersion",ee[ee.DocTypeReadVersion=17029]="DocTypeReadVersion",ee[ee.Void=236]="Void",ee[ee.Segment=408125543]="Segment",ee[ee.SeekHead=290298740]="SeekHead",ee[ee.Seek=19899]="Seek",ee[ee.SeekID=21419]="SeekID",ee[ee.SeekPosition=21420]="SeekPosition",ee[ee.Duration=17545]="Duration",ee[ee.Info=357149030]="Info",ee[ee.TimestampScale=2807729]="TimestampScale",ee[ee.MuxingApp=19840]="MuxingApp",ee[ee.WritingApp=22337]="WritingApp",ee[ee.Tracks=374648427]="Tracks",ee[ee.TrackEntry=174]="TrackEntry",ee[ee.TrackNumber=215]="TrackNumber",ee[ee.TrackUID=29637]="TrackUID",ee[ee.TrackType=131]="TrackType",ee[ee.FlagEnabled=185]="FlagEnabled",ee[ee.FlagDefault=136]="FlagDefault",ee[ee.FlagForced=21930]="FlagForced",ee[ee.FlagOriginal=21934]="FlagOriginal",ee[ee.FlagHearingImpaired=21931]="FlagHearingImpaired",ee[ee.FlagVisualImpaired=21932]="FlagVisualImpaired",ee[ee.FlagCommentary=21935]="FlagCommentary",ee[ee.FlagLacing=156]="FlagLacing",ee[ee.Name=21358]="Name",ee[ee.Language=2274716]="Language",ee[ee.LanguageBCP47=2274717]="LanguageBCP47",ee[ee.CodecID=134]="CodecID",ee[ee.CodecPrivate=25506]="CodecPrivate",ee[ee.CodecDelay=22186]="CodecDelay",ee[ee.SeekPreRoll=22203]="SeekPreRoll",ee[ee.DefaultDuration=2352003]="DefaultDuration",ee[ee.Video=224]="Video",ee[ee.PixelWidth=176]="PixelWidth",ee[ee.PixelHeight=186]="PixelHeight",ee[ee.DisplayWidth=21680]="DisplayWidth",ee[ee.DisplayHeight=21690]="DisplayHeight",ee[ee.DisplayUnit=21682]="DisplayUnit",ee[ee.AlphaMode=21440]="AlphaMode",ee[ee.Audio=225]="Audio",ee[ee.SamplingFrequency=181]="SamplingFrequency",ee[ee.Channels=159]="Channels",ee[ee.BitDepth=25188]="BitDepth",ee[ee.SimpleBlock=163]="SimpleBlock",ee[ee.BlockGroup=160]="BlockGroup",ee[ee.Block=161]="Block",ee[ee.BlockAdditions=30113]="BlockAdditions",ee[ee.BlockMore=166]="BlockMore",ee[ee.BlockAdditional=165]="BlockAdditional",ee[ee.BlockAddID=238]="BlockAddID",ee[ee.BlockDuration=155]="BlockDuration",ee[ee.ReferenceBlock=251]="ReferenceBlock",ee[ee.Cluster=524531317]="Cluster",ee[ee.Timestamp=231]="Timestamp",ee[ee.Cues=475249515]="Cues",ee[ee.CuePoint=187]="CuePoint",ee[ee.CueTime=179]="CueTime",ee[ee.CueTrackPositions=183]="CueTrackPositions",ee[ee.CueTrack=247]="CueTrack",ee[ee.CueClusterPosition=241]="CueClusterPosition",ee[ee.Colour=21936]="Colour",ee[ee.MatrixCoefficients=21937]="MatrixCoefficients",ee[ee.TransferCharacteristics=21946]="TransferCharacteristics",ee[ee.Primaries=21947]="Primaries",ee[ee.Range=21945]="Range",ee[ee.Projection=30320]="Projection",ee[ee.ProjectionType=30321]="ProjectionType",ee[ee.ProjectionPoseYaw=30323]="ProjectionPoseYaw",ee[ee.ProjectionPosePitch=30324]="ProjectionPosePitch",ee[ee.ProjectionPoseRoll=30325]="ProjectionPoseRoll",ee[ee.Attachments=423732329]="Attachments",ee[ee.AttachedFile=24999]="AttachedFile",ee[ee.FileDescription=18046]="FileDescription",ee[ee.FileName=18030]="FileName",ee[ee.FileMediaType=18016]="FileMediaType",ee[ee.FileData=18012]="FileData",ee[ee.FileUID=18094]="FileUID",ee[ee.Chapters=272869232]="Chapters",ee[ee.Tags=307544935]="Tags",ee[ee.Tag=29555]="Tag",ee[ee.Targets=25536]="Targets",ee[ee.TargetTypeValue=26826]="TargetTypeValue",ee[ee.TargetType=25546]="TargetType",ee[ee.TagTrackUID=25541]="TagTrackUID",ee[ee.TagEditionUID=25545]="TagEditionUID",ee[ee.TagChapterUID=25540]="TagChapterUID",ee[ee.TagAttachmentUID=25542]="TagAttachmentUID",ee[ee.SimpleTag=26568]="SimpleTag",ee[ee.TagName=17827]="TagName",ee[ee.TagLanguage=17530]="TagLanguage",ee[ee.TagString=17543]="TagString",ee[ee.TagBinary=17541]="TagBinary",ee[ee.ContentEncodings=28032]="ContentEncodings",ee[ee.ContentEncoding=25152]="ContentEncoding",ee[ee.ContentEncodingOrder=20529]="ContentEncodingOrder",ee[ee.ContentEncodingScope=20530]="ContentEncodingScope",ee[ee.ContentCompression=20532]="ContentCompression",ee[ee.ContentCompAlgo=16980]="ContentCompAlgo",ee[ee.ContentCompSettings=16981]="ContentCompSettings",ee[ee.ContentEncryption=20533]="ContentEncryption"}(qf||(qf={}));qf.EBML,qf.Segment,qf.SeekHead,qf.Info,qf.Cluster,qf.Tracks,qf.Cues,qf.Attachments,qf.Chapters,qf.Tags;const zf=new Uint32Array(256);for(let lE=0;lE<256;lE++){let ee=lE<<24;for(let Me=0;Me<8;Me++)ee=2147483648&ee?ee<<1^79764919:ee<<1;zf[lE]=ee>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const pf=new Uint32Array(256);for(let lE=0;lE<256;lE++){let ee=lE<<24;for(let Me=0;Me<8;Me++)ee=2147483648&ee?ee<<1^79764919:ee<<1;pf[lE]=ee>>>0&4294967295}const jf=ee=>{let Me=4294967295;for(let Pe=0;Pe<ee.length;Pe++){const Be=ee[Pe];Me=(Me<<8^pf[Me>>>24^Be])>>>0}return Me},sf=new Uint8Array(16);{const ee=xe(sf);sf[0]=0,ee.setUint16(1,45069,!1),ee.setUint16(3,1,!1),sf[5]=193,sf[6]=0,sf[7]=0,ee.setUint16(8,1,!1),ee.setUint16(10,61440,!1),ee.setUint32(12,jf(sf.subarray(0,12)),!1)}const hf=new Uint8Array(0);class tf{constructor(ee,Me,Pe,Be){let fe=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,Ee=arguments.length>5?arguments[5]:void 0,Ne=arguments.length>6?arguments[6]:void 0;if(this.data=ee,this.type=Me,this.timestamp=Pe,this.duration=Be,this.sequenceNumber=fe,ee===hf&&void 0===Ee)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===Ee&&(Ee=ee.byteLength),!(ee instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==Me&&"delta"!==Me)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(Pe))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(Be)||Be<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(fe))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(Ee)||Ee<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==Ne&&("object"!==typeof Ne||!Ne))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==Ne?.alpha&&!(Ne.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==Ne?.alphaByteLength&&(!Number.isInteger(Ne.alphaByteLength)||Ne.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=Ee,this.sideData=Ne??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===hf}get microsecondTimestamp(){return Math.trunc(EM*this.timestamp)}get microsecondDuration(){return Math.trunc(EM*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:ee,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(ee,Me){if(!(ee instanceof EncodedVideoChunk||ee instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const Pe=new Uint8Array(ee.byteLength);return ee.copyTo(Pe),new tf(Pe,ee.type,ee.timestamp/1e6,(ee.duration??0)/1e6,void 0,void 0,Me)}clone(ee){if(void 0!==ee&&("object"!==typeof ee||null===ee))throw new TypeError("options, when provided, must be an object.");if(void 0!==ee?.data&&!(ee.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==ee?.type&&"key"!==ee.type&&"delta"!==ee.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==ee?.timestamp&&!Number.isFinite(ee.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==ee?.duration&&!Number.isFinite(ee.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==ee?.sequenceNumber&&!Number.isFinite(ee.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==ee?.sideData&&("object"!==typeof ee.sideData||null===ee.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new tf(ee?.data??this.data,ee?.type??this.type,ee?.timestamp??this.timestamp,ee?.duration??this.duration,ee?.sequenceNumber??this.sequenceNumber,this.byteLength,ee?.sideData??this.sideData)}}var eE;!function(ee){ee[ee.PCM=1]="PCM",ee[ee.IEEE_FLOAT=3]="IEEE_FLOAT",ee[ee.ALAW=6]="ALAW",ee[ee.MULAW=7]="MULAW",ee[ee.EXTENSIBLE=65534]="EXTENSIBLE"}(eE||(eE={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let ME=-1/0,PE=-1/0,BE=null;"undefined"!==typeof FinalizationRegistry&&(BE=new FinalizationRegistry((ee=>{const Me=performance.now();"video"===ee.type?(Me-ME>=1e3&&(bM._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),ME=Me),"undefined"!==typeof VideoFrame&&ee.data instanceof VideoFrame&&ee.data.close()):(Me-PE>=1e3&&(bM._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),PE=Me),"undefined"!==typeof AudioData&&ee.data instanceof AudioData&&ee.data.close())})));const fE=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(fE);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class EE{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(ee){}close(){if(this._closingPromise)return;const ee=this._connectedTrack;if(!ee)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===ee.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==ee.output.state&&"finalized"!==ee.output.state&&ee.output._muxer.onTrackClose(ee)})()}async _flushOrWaitForOngoingClose(ee){return this._closingPromise??=(async()=>{await this._flushAndClose(ee),this._closed=!0})()}}class NE extends EE{constructor(ee){if(super(),!KP.includes(ee))throw new TypeError(`Invalid video codec \'${ee}\'. Must be one of: ${KP.join(", ")}.`);this._codec=ee}}const QE=(ee,Me)=>{if(ee.metadata.hasOnlyKeyPackets&&"key"!==Me.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class FE extends NE{constructor(ee){super(ee)}add(ee,Me){if(!(ee instanceof tf))throw new TypeError("packet must be an EncodedPacket.");if(ee.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==Me&&(!Me||"object"!==typeof Me))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),QE(this._connectedTrack,ee),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,ee,Me)}}class gE extends EE{constructor(ee){if(super(),!dP.includes(ee))throw new TypeError(`Invalid audio codec \'${ee}\'. Must be one of: ${dP.join(", ")}.`);this._codec=ee}}class UE extends EE{constructor(ee){if(super(),!mP.includes(ee))throw new TypeError(`Invalid subtitle codec \'${ee}\'. Must be one of: ${mP.join(", ")}.`);this._codec=ee}}class KE{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((ee=>KP.includes(ee)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((ee=>dP.includes(ee)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((ee=>mP.includes(ee)))}_codecUnsupportedHint(ee){return""}_isFragmentedIsobmff(){return!1}}class kE extends KE{constructor(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!ee||"object"!==typeof ee)throw new TypeError("options must be an object.");if(void 0!==ee.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(ee.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==ee.minimumFragmentDuration&&(!gM(ee.minimumFragmentDuration)||ee.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==ee.onFtyp&&"function"!==typeof ee.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==ee.onMoov&&"function"!==typeof ee.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==ee.onMdat&&"function"!==typeof ee.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==ee.onMoof&&"function"!==typeof ee.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==ee.metadataFormat&&!["mdir","mdta","udta","auto"].includes(ee.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=ee}getSupportedTrackCounts(){const ee=2**32-1;return{video:{min:0,max:ee},audio:{min:0,max:ee},subtitle:{min:0,max:ee},total:{min:0,max:ee}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(ee){return new Hf(ee,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class iE extends kE{constructor(ee){super(ee)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...KP,...iP,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...mP]}_codecUnsupportedHint(ee){return(new mE).getSupportedCodecs().includes(ee)?" Switching to MOV will grant support for this codec.":""}}class dE extends kE{constructor(ee){super(ee)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...KP,...iP,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...mP]}}class mE extends kE{constructor(ee){super(ee)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...KP,...dP]}_codecUnsupportedHint(ee){return(new iE).getSupportedCodecs().includes(ee)?" Switching to MP4 will grant support for this codec.":""}}const OE=["video","audio","subtitle"];class RE{constructor(ee,Me,Pe,Be,fe){this.id=ee,this.output=Me,this.type=Pe,this.source=Be,this.metadata=fe}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(ee){if(!(ee instanceof RE))throw new TypeError("other must be an OutputTrack.");if(this===ee)return!1;const Me=KM(this.metadata.group),Pe=KM(ee.metadata.group);for(const Be of Me){if(this.type!==ee.type&&Pe.some((ee=>Be===ee)))return!0;if(Pe.some((ee=>Be._pairedGroups.has(ee))))return!0}return!1}}class uE extends RE{constructor(ee,Me,Pe,Be){super(ee,Me,"video",Pe,Be)}}class ZE extends RE{constructor(ee,Me,Pe,Be){super(ee,Me,"audio",Pe,Be)}}class SE extends RE{constructor(ee,Me,Pe,Be){super(ee,Me,"subtitle",Pe,Be)}}class rE{constructor(){this._pairedGroups=new Set}pairWith(ee){if(!(ee instanceof rE))throw new TypeError("other must be an OutputTrackGroup.");if(this===ee)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(ee),ee._pairedGroups.add(this)}}const IE=ee=>{if(!ee||"object"!==typeof ee)throw new TypeError("metadata must be an object.");if(void 0!==ee.languageCode&&(Me=ee.languageCode,!fM.test(Me)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var Me;if(void 0!==ee.name&&"string"!==typeof ee.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==ee.disposition&&(ee=>{if(!ee||"object"!==typeof ee)throw new TypeError("disposition must be an object.");if(void 0!==ee.default&&"boolean"!==typeof ee.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==ee.primary&&"boolean"!==typeof ee.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==ee.forced&&"boolean"!==typeof ee.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==ee.original&&"boolean"!==typeof ee.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==ee.commentary&&"boolean"!==typeof ee.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==ee.hearingImpaired&&"boolean"!==typeof ee.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==ee.visuallyImpaired&&"boolean"!==typeof ee.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(ee.disposition),void 0!==ee.maximumPacketCount&&(!Number.isInteger(ee.maximumPacketCount)||ee.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==ee.bitrate&&(!Number.isFinite(ee.bitrate)||ee.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==ee.averageBitrate&&(!Number.isFinite(ee.averageBitrate)||ee.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==ee.group&&!(ee.group instanceof rE)&&(!Array.isArray(ee.group)||ee.group.some((ee=>!(ee instanceof rE)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class DE extends kM{get target(){const ee="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(ee);const Me=this._getRootTarget();if(QM(Me))throw new TypeError(ee);return Me}constructor(ee){if(super(),this.state="pending",this.defaultTrackGroup=new rE,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new he,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!ee||"object"!==typeof ee)throw new TypeError("options must be an object.");if(!(ee.format instanceof KE))throw new TypeError("options.format must be an OutputFormat.");if(!(ee.target instanceof Jf||ee.target instanceof Lf))throw new TypeError("options.target must be a Target or a PathedTarget.");if(ee.target instanceof Jf&&this._rememberTarget(ee.target),void 0!==ee.initTarget&&!(ee.initTarget instanceof Jf)&&"function"!==typeof ee.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==ee.onFinalize&&"function"!==typeof ee.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=ee.format,this.DK=ee.target,this._onFinalize=ee.onFinalize??null,this._initTarget=ee.initTarget??null,this._initTarget instanceof Jf&&this._rememberTarget(this._initTarget),this._muxer=ee.format._createMuxer(this)}_getTargetValidated(ee){Je(this.DK instanceof Lf);const Me=this.DK.getTarget(ee),Pe=ee=>{if(!(ee instanceof Jf))throw new TypeError("getTarget must return a Target.");return ee};return QM(Me)?Me.then(Pe):Pe(Me)}async _getTarget(ee){Je(this.DK instanceof Lf);const Me=await this._getTargetValidated(ee);return this._emit("target",{target:Me,request:ee,isRoot:ee.isRoot}),"canceled"===this.state?await Me._close():this._rememberTarget(Me),Me}_rememberTarget(ee){this._unfinalizedTargets.add(ee),ee.on("finalized",(()=>this._unfinalizedTargets.delete(ee)),{once:!0})}async _getInitTarget(){if(Je(null!==this._initTarget),this._initTarget instanceof Jf)return this._initTarget;const ee=await this._initTarget();return"canceled"===this.state?await ee._close():this._rememberTarget(ee),ee}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.DK instanceof Jf)return this._emit("target",{target:this.DK,request:null,isRoot:!0}),this._rootTarget=this.DK,this.DK;const ee={path:this.DK.rootPath,isRoot:!0,mimeType:this.format.mimeType},Me=this._getTargetValidated(ee),Pe=Me=>("canceled"===this.state?Me._close():this._rememberTarget(Me),this._emit("target",{target:Me,request:ee,isRoot:!0}),this._rootTarget=Me,Me);return QM(Me)?this._rootTargetPromise=Me.then(Pe):Pe(Me)}_getRootWriter(ee){return this._rootWriterPromise??=(async()=>{const Me=await this._getRootTarget(),Pe=new wf(Me,"boolean"===typeof ee?ee:ee(Me));return Pe.start(),Pe})()}addVideoTrack(ee){let Me=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ee instanceof NE))throw new TypeError("source must be a VideoSource.");if(IE(Me),void 0!==Me.rotation&&![0,90,180,270].includes(Me.rotation))throw new TypeError(`Invalid video rotation: ${Me.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==Me.flip&&"boolean"!==typeof Me.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==Me.transformationMatrix&&(!Array.isArray(Me.transformationMatrix)||9!==Me.transformationMatrix.length||!Me.transformationMatrix.every((ee=>Number.isFinite(ee)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==Me.frameRate&&(!Number.isFinite(Me.frameRate)||Me.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${Me.frameRate}. Must be a positive number.`);if(void 0!==Me.hasOnlyKeyPackets&&"boolean"!==typeof Me.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==Me.canBeTransparent&&"boolean"!==typeof Me.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==Me.decoderConfig&&aP({decoderConfig:Me.decoderConfig},ee._codec),void 0!==Me.primingPacket){if(!(Me.primingPacket instanceof tf))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Me.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Pe={...Me};return Pe.group??=this.defaultTrackGroup,this._addTrack(new uE(this.tracks.length+1,this,ee,Pe))}addAudioTrack(ee){let Me=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ee instanceof gE))throw new TypeError("source must be an AudioSource.");if(IE(Me),void 0!==Me.decoderConfig&&wP({decoderConfig:Me.decoderConfig},ee._codec),void 0!==Me.primingPacket){if(!(Me.primingPacket instanceof tf))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Me.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Pe={...Me};return Pe.group??=this.defaultTrackGroup,this._addTrack(new ZE(this.tracks.length+1,this,ee,Pe))}addSubtitleTrack(ee){let Me=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ee instanceof UE))throw new TypeError("source must be a SubtitleSource.");IE(Me);const Pe={...Me};return Pe.group??=this.defaultTrackGroup,this._addTrack(new SE(this.tracks.length+1,this,ee,Pe))}setMetadataTags(ee){if((ee=>{if(!ee||"object"!==typeof ee)throw new TypeError("tags must be an object.");if(void 0!==ee.title&&"string"!==typeof ee.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==ee.description&&"string"!==typeof ee.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==ee.artist&&"string"!==typeof ee.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==ee.album&&"string"!==typeof ee.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==ee.albumArtist&&"string"!==typeof ee.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==ee.trackNumber&&(!Number.isInteger(ee.trackNumber)||ee.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==ee.tracksTotal&&(!Number.isInteger(ee.tracksTotal)||ee.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==ee.discNumber&&(!Number.isInteger(ee.discNumber)||ee.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==ee.discsTotal&&(!Number.isInteger(ee.discsTotal)||ee.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==ee.genre&&"string"!==typeof ee.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==ee.date&&(!(ee.date instanceof Date)||Number.isNaN(ee.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==ee.beatsPerMinute&&(!Number.isInteger(ee.beatsPerMinute)||ee.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==ee.lyrics&&"string"!==typeof ee.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==ee.images){if(!Array.isArray(ee.images))throw new TypeError("tags.images, when provided, must be an array.");for(const Me of ee.images){if(!Me||"object"!==typeof Me)throw new TypeError("Each image in tags.images must be an object.");if(!(Me.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof Me.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(Me.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==ee.comment&&"string"!==typeof ee.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==ee.raw){if(!ee.raw||"object"!==typeof ee.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const Me of Object.values(ee.raw))if(null!==Me&&"string"!==typeof Me&&(!Array.isArray(Me)||!Me.every((ee=>"string"===typeof ee)))&&!(Me instanceof Uint8Array)&&!(Me instanceof dM)&&!(Me instanceof mM)&&!iM(Me))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(ee),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=ee}_addTrack(ee){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(ee.source._connectedTrack)throw new Error("Source is already used for a track.");const Me=this.format.getSupportedTrackCounts(),Pe=this.tracks.reduce(((Me,Pe)=>Me+(Pe.type===ee.type?1:0)),0),Be=Me[ee.type].max;if(Pe===Be)throw new Error(0===Be?`${this.format._name} does not support ${ee.type} tracks.`:`${this.format._name} does not support more than ${Be} ${ee.type} track`+(1===Be?"":"s")+".");const fe=Me.total.max;if(this.tracks.length===fe)throw new Error(`${this.format._name} does not support more than ${fe} tracks`+(1===fe?"":"s")+" in total.");if(ee.isVideoTrack()){const Me=this.format.getSupportedVideoCodecs();if(0===Me.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(ee.source._codec));if(!Me.includes(ee.source._codec))throw new Error(`Codec \'${ee.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${Me.map((ee=>`\'${ee}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ee.source._codec))}else if(ee.isAudioTrack()){const Me=this.format.getSupportedAudioCodecs();if(0===Me.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(ee.source._codec));if(!Me.includes(ee.source._codec))throw new Error(`Codec \'${ee.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Me.map((ee=>`\'${ee}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ee.source._codec))}else if(ee.isSubtitleTrack()){const Me=this.format.getSupportedSubtitleCodecs();if(0===Me.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(ee.source._codec));if(!Me.includes(ee.source._codec))throw new Error(`Codec \'${ee.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Me.map((ee=>`\'${ee}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ee.source._codec))}return this.tracks.push(ee),ee.source._connectedTrack=ee,ee}hasEnoughTracks(){const ee=this.format.getSupportedTrackCounts();for(const Pe of OE){if(this.tracks.reduce(((ee,Me)=>ee+(Me.type===Pe?1:0)),0)<ee[Pe].min)return!1}const Me=ee.total.min;return!(this.tracks.length<Me)}async start(){const ee=this.format.getSupportedTrackCounts();for(const Pe of OE){const Me=this.tracks.reduce(((ee,Me)=>ee+(Me.type===Pe?1:0)),0),Be=ee[Pe].min;if(Me<Be)throw new Error(Be===ee[Pe].max?`${this.format._name} requires exactly ${Be} ${Pe} track${1===Be?"":"s"}.`:`${this.format._name} requires at least ${Be} ${Pe} track${1===Be?"":"s"}.`)}const Me=ee.total.min;if(this.tracks.length<Me)throw new Error(Me===ee.total.max?`${this.format._name} requires exactly ${Me} track`+(1===Me?"":"s")+".":`${this.format._name} requires at least ${Me} track`+(1===Me?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(bM._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const ee=this._mutex.acquire();try{await this._muxer.start();const ee=this.tracks.map((ee=>ee.source._start()));await Promise.all(ee)}finally{(await ee)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const ee=await this._mutex.acquire();try{const ee=this.tracks.map((ee=>ee.source._flushOrWaitForOngoingClose(!0)));await Promise.all(ee),await Promise.all([...this._unfinalizedTargets].map((ee=>ee._close()))),this._unfinalizedTargets.clear()}finally{ee()}})():void("finalized"===this.state&&bM._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(bM._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const ee=await this._mutex.acquire();try{const ee=this.tracks.map((ee=>ee.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(ee),await this._muxer.finalize(),this._rootWriterPromise){const ee=await this._rootWriterPromise;ee.finalized||(await ee.flush(),await ee.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(Me){throw this.state="canceled",Me}finally{await Promise.all([...this._unfinalizedTargets].map((ee=>ee._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),ee()}})()}}class bE{constructor(ee,Me,Pe,Be,fe){this.frameDurationS=Pe,this.onFragment=fe,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=Me,this.lastTimestampUs=Me;const Ee=ee=>{this.boxes.push(ee)};this.output=new DE({format:new iE({fastStart:"fragmented",minimumFragmentDuration:Be,onFtyp:Ee,onMoov:Ee,onMoof:Ee,onMdat:ee=>{Ee(ee),this.fragmentDone()}}),target:new Vf}),this.source=new FE(ee),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(ee,Me){const Pe=new Uint8Array(ee.byteLength);ee.copyTo(Pe),this.addData(Pe,ee.type,ee.timestamp,Me)}addData(ee,Me,Pe,Be){const fe=new tf(ee,Me,(Pe-this.firstTimestampUs)/1e6,this.frameDurationS),Ee=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,Pe),this.pending=this.pending.then((()=>(this.addingTimestampUs=Pe,this.source.add(fe,Ee?{decoderConfig:Be}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var ee;const Me=vE(this.boxes);this.boxes=[],this.onFragment({bytes:Me,endUs:null!==(ee=this.addingTimestampUs)&&void 0!==ee?ee:this.lastTimestampUs+1e6*this.frameDurationS})}}function vE(ee){const Me=new Uint8Array(ee.reduce(((ee,Me)=>ee+Me.byteLength),0));let Pe=0;for(const Be of ee)Me.set(Be,Pe),Pe+=Be.byteLength;return Me}class nE{constructor(ee,Me,Pe,Be){this.plan=ee,this.emit=Pe,this.onSlotsLow=Be,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=Me}get partCount(){return this.nextIndex}addFragment(ee){let{bytes:Me,endUs:Pe}=ee;this.pendingBytes>0&&this.pendingBytes+Me.byteLength>this.plan.maxBytes&&this.emitPending();let Be=0;for(;Me.byteLength-Be>this.plan.maxBytes-this.pendingBytes;){const ee=this.plan.maxBytes-this.pendingBytes;this.hold(Me.subarray(Be,Be+ee)),Be+=ee,this.emitPending()}this.hold(Me.subarray(Be)),this.completeUntilUs=Pe,Pe-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(ee){this.pending.push(ee),this.pendingBytes+=ee.byteLength}emitPending(){var ee;const Me=vE(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(ee=this.completeUntilUs)&&void 0!==ee?ee:this.partStartUs,this.emit({index:this.nextIndex++,bytes:Me,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class AE{constructor(ee,Me,Pe,Be){let fe=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,Ee=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=ee,this.partPlan=Me,this.post=Pe,this.onSegmentEncoded=Be,this.journal=fe,this.onMuxFailed=Ee,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(ee){const Me=we()-ee;(Me<this.epochOffsetMs||Me-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=Me)}recordingMs(ee){return ee/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(ee){const Me=null===this.segment?0:(ee-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||Me>=this.segmentDurationMs))&&(this.pendingCutUs=ee);const Pe=this.keyFrameMissed||this.pendingCutUs===ee;return this.cutRequested=!1,this.keyFrameMissed=!1,Pe}onChunk(ee,Me,Pe){if(null!==Me&&void 0!==Me&&Me.decoderConfig&&(this.decoderConfig=Me.decoderConfig),null!==this.pendingCutUs&&ee.timestamp>=this.pendingCutUs){if("key"!==ee.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(ee.timestamp,Pe),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const Be=this.segment;if(null===Be.journalHeader)return Be.mp4.add(ee,this.decoderConfig),ee.byteLength;const fe=new Uint8Array(ee.byteLength);return ee.copyTo(fe),Be.mp4.addData(fe,ee.type,ee.timestamp,this.decoderConfig),Be.chunkTimestampsUs.push(ee.timestamp),Be.unjournaled.push({recordingId:Be.journalHeader.recordingId,segmentId:Be.journalId,index:Be.chunkCount++,timestampUs:ee.timestamp,key:"key"===ee.type,data:fe}),performance.now()-Be.lastJournalMs>=250&&this.journalChunks(Be),ee.byteLength}openSegment(ee,Me){const Pe=this.nextJournalId++,Be=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:Pe,containerCodec:Me.containerCodec,codec:Me.codec,width:Me.width,height:Me.height,fps:Me.fps,decoderConfig:this.decoderConfig,firstTimestampUs:ee,epochOffsetMs:this.epochOffsetMs}:null,fe=[],Ee=new nE(this.partPlan,ee,(Ee=>{this.postPart(Pe,Me,ee,Ee,null===Be?null:fe)}),(()=>{var ee;(null===(ee=this.segment)||void 0===ee?void 0:ee.journalId)===Pe&&this.requestCut()})),Ne=this.partPlan.keyframeIntervalMs/1e3*.9,Qe=new bE(Me.containerCodec,ee,1/Me.fps,Ne,(ee=>{Ee.addFragment(ee)}));return this.post({type:"videoSegmentOpened",journalId:Pe}),{mp4:Qe,parts:Ee,format:Me,journalId:Pe,journalHeader:Be,unjournaled:[],chunkTimestampsUs:fe,chunkCount:0,lastJournalMs:performance.now()}}postPart(ee,Me,Pe,Be,fe){const{width:Ee,height:Ne,codec:Qe,fps:Fe}=Me,{startMs:ge}=function(ee,Me,Pe,Be){const fe=ee/1e3+Pe;return{startMs:fe,endMs:fe+Me/1e3+1e3/Be}}(Pe,0,this.epochOffsetMs,Fe),{completeUntilUs:Ue}=Be,Ke=null===Ue?ge:this.recordingMs(Ue),ke=Be.bytes.buffer,ie=null===fe||null===Ue?null:function(ee,Me){let Pe=0,Be=ee.length;for(;Pe<Be;){const fe=Pe+Be>>1;ee[fe]<Me?Pe=fe+1:Be=fe}return Pe}(fe,Ue);this.post({type:"videoPart",journalId:ee,index:Be.index,bytes:ke,meta:{startMs:ge,endMs:Ke,width:Ee,height:Ne,codec:Qe},completeUntilUs:Ue,completeUntilIndex:ie},[ke])}journalChunks(ee){const Me=ee.journalHeader;null!==this.journal&&null!==Me&&0!==ee.unjournaled.length&&(Me.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...Me},ee.unjournaled),ee.unjournaled=[],ee.lastJournalMs=performance.now())}closeSegment(ee){const Me=this.segment;this.segment=null,this.pendingCutUs=null,null!==Me&&(ee&&this.onSegmentEncoded(),this.journalChunks(Me),this.finishing=this.finishing.then((async()=>{let ee=null;try{await Me.mp4.finish()}catch(Pe){ee=Pe}Me.parts.finish(),this.post({type:"videoSegmentClosed",journalId:Me.journalId,parts:Me.parts.partCount}),null!==ee&&(console.error("Failed to finish a session replay video segment.",ee),this.onMuxFailed(ee instanceof Error?ee.message:String(ee)))})).catch((ee=>{console.error("Failed to close a session replay video segment.",ee)})))}whenFinished(){return this.finishing}}function aE(ee,Me){return null!==ee&&Me>=ee}class oE{constructor(ee,Me,Pe,Be,fe){let Ee=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=ee,this.cssSize=Pe,this.post=Be,this.encoderPreference=fe,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new De,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new ie(function(ee){const Me=Ke.map((Me=>ke(ee,Me)));let Pe=Me.length-1;for(;Pe>0&&Me[Pe].maxFps===Me[Pe-1].maxFps&&Me[Pe].maxMacroblocks===Me[Pe-1].maxMacroblocks;)Pe--;return Pe}(ee)),this.limiter=new ue(ee.maxFps),this.captureFps=ee.maxFps,this.segmenter=new AE(ee.segmentDurationMs,Me,Be,(()=>{this.encoderFailures=0}),Ee,(ee=>{this.stopVideo(`Muxer failed: ${ee}`)})),this.still=new Ae(Be),this.stats=this.emptyStats()}handleFrame(ee,Me,Pe){const Be=performance.now();try{this.stats.deliveredFrames++;const fe=ee.timestamp/1e3;if(this.segmenter.noteFrameArrival(fe),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(fe))return void this.stats.droppedForFpsCap++;if(this.still.offer(ee,this.segmenter.recordingMs(ee.timestamp)),null===Pe)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(Me),this.noteCaptureFps(Pe,Be),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(aE(this.rebuildDueMs,Be)||aE(this.fpsRebuildDueMs,Be)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=aE(this.rebuildDueMs,Be)?null:this.rebuildDueMs,this.fpsRebuildDueMs=aE(this.fpsRebuildDueMs,Be)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,ee)}finally{ee.close();const Me=performance.now()-Be;this.stats.workerBusyMs+=Me,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,Me),this.maybePostStats(Be)}}resize(ee){0!==ee.width&&0!==ee.height&&(this.cssSize=ee,this.scheduleRebuildIfSizeChanged())}updateHealth(ee,Me){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const Pe=this.quality.getLevelIndex(),Be=this.levelLimits().maxMacroblocks,fe=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:ee,pingMs:Me});if(this.backpressureDropsSinceHealth=0,fe){const{maxFps:ee,maxMacroblocks:Me}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:ee,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(ee),this.quality.getLevelIndex()<Pe?this.rebuildDueMs=performance.now()+2e3:(null===this.active||Me!==Be||ee<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(ee){return this.hidden=ee,ee?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(ee){this.suspended=!0;const Me=this.operations.then(ee).catch((ee=>{console.error("Session replay encoder operation failed.",ee)})).finally((()=>{this.operations===Me&&(this.suspended=!1)}));return this.operations=Me,Me}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var ee;null===(ee=this.active)||void 0===ee||ee.encoder.close(),this.active=null}async drainAndCloseSegment(){const ee=this.active;null===ee||await async function(ee,Me){let Pe;const Be=new Promise((ee=>{Pe=setTimeout((()=>{ee(!1)}),Me)}));try{return await Promise.race([ee.then((()=>!0)),Be])}finally{clearTimeout(Pe)}}(ee.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(ee,"flush timed out")}encode(ee,Me){const Pe=this.segmenter.needsKeyFrame(Me.timestamp)||Me.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;Pe&&(this.lastKeyframeUs=Me.timestamp);const Be=this.scaleToEncoder(ee,Me);try{ee.encoder.encode(Be,{keyFrame:Pe})}catch(fe){return void(fe instanceof DOMException&&("InvalidStateError"===fe.name||"EncodingError"===fe.name)?this.failEncoder(ee,fe.message):++this.refusedFrames>=30?this.failEncoder(ee,`refused 30 frames in a row: ${String(fe)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",fe))}finally{Be!==Me&&Be.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(ee,Me){let Pe=Me;if(!this.scalerFailed)try{Pe=this.scaler.scale(Me,ee.size)}catch(Be){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",Be)}return Pe.displayWidth===ee.size.width&&Pe.displayHeight===ee.size.height||(ee.sentMismatchedFrame=!0),Pe}onEncoderOutput(ee,Me,Pe){const Be=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(ee,Me,{containerCodec:Pe.candidate.containerCodec,codec:Pe.candidate.config.codec,width:Pe.size.width,height:Pe.size.height,fps:Pe.fps}),this.stats.workerBusyMs+=performance.now()-Be}noteBackingSize(ee){null!==this.backingSize&&de(this.backingSize,ee)||(this.backingSize=ee,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(ee,Me){this.captureFps=ee,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=Me+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(ee){return!de(ee.size,this.targetSize())||ee.maxMacroblocks!==this.levelLimits().maxMacroblocks||ee.fps!==this.encodeFps()}targetSize(){var ee;return function(ee,Me,Pe){const Be=Me.width*Me.height<ee.width*ee.height?Me:ee;let fe=me(Math.max(Be.width,64)),Ee=me(Math.max(Be.height,64));if(Oe({width:fe,height:Ee})>Pe){const ee=fe,Me=Ee;for(fe=me(fe*Math.sqrt(16*Pe*16/(fe*Ee))),Ee=me(fe*Me/ee);Oe({width:fe,height:Ee})>Pe;)fe-=2,Ee=me(fe*Me/ee)}return{width:fe,height:Ee}}(this.cssSize,null!==(ee=this.backingSize)&&void 0!==ee?ee:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||de(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const ee=performance.now(),Me=this.encodeFps(),Pe=this.targetSize(),{maxMacroblocks:Be}=this.levelLimits(),fe=Be/this.config.maxMacroblocks,Ee=function(ee){const Me={width:ee.width,height:ee.height,bitrate:ee.bitrate,framerate:ee.maxFps},Pe=[],Be=[ee.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],fe=ee.preferQualityLatency?Ie:re;for(const Ee of Be)for(const ee of Ze)for(const Be of Se)for(const Ne of fe)Pe.push({config:{...Me,codec:ee,hardwareAcceleration:Ee,bitrateMode:Be,latencyMode:Ne,avc:{format:"avc"}},containerCodec:"avc"});return Pe.push({config:{...Me,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),Pe}({...Pe,bitrate:Math.round(Re(this.config,Pe,fe)*Me/this.config.maxFps),maxFps:Me,...this.encoderPreference});let Ne=null,Qe=0;for(let Ke=this.firstViableCandidate;Ke<Ee.length&&null===Ne;Ke++){const ee=await VideoEncoder.isConfigSupported(Ee[Ke].config).catch((ee=>(console.warn("VideoEncoder.isConfigSupported threw.",Ee[Ke].config,ee),null)));null!==ee&&void 0!==ee&&ee.supported&&(Ne=Ee[Ke],Qe=Ke,this.firstViableCandidate=Ke)}if(null===Ne)return void this.markUnavailable(`No supported encoder config at ${Pe.width}x${Pe.height}`);const Fe=new VideoEncoder({output:(ee,Me)=>{this.onEncoderOutput(ee,Me,ge)},error:ee=>{this.failEncoder(ge,ee.message)}}),ge={encoder:Fe,candidates:Ee,candidateIndex:Qe,candidate:Ne,size:Pe,fps:Me,maxMacroblocks:Be,sentMismatchedFrame:!1};this.active=ge,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=aE(this.rebuildDueMs,ee)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{Fe.configure(Ne.config)}catch(Ue){return void this.failEncoder(ge,Ue instanceof Error?Ue.message:String(Ue))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return ke(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(ee,Me){console.error("Session replay encoder failed.",ee.candidate.config,Me),this.active===ee&&(this.active=null,"closed"!==ee.encoder.state&&ee.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(ee,Me,Pe){var Be;let fe=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const Ee=null===(Be=ee[Me])||void 0===Be?void 0:Be.config.hardwareAcceleration;if(!("prefer-hardware"===Ee&&Pe||"no-preference"!==Ee&&fe))return Me+1;for(let Ne=Me+1;Ne<ee.length;Ne++)if(ee[Ne].config.hardwareAcceleration!==Ee)return Ne;return ee.length}(ee.candidates,ee.candidateIndex,ee.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${Me}`))}stopVideo(ee){if(this.unavailable)return;const Me=this.active;this.active=null,null!==Me&&"closed"!==Me.encoder.state&&Me.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(ee)}markUnavailable(ee){console.warn(`Session replay video stopped: ${ee}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:ee})}))}maybePostStats(ee){var Me,Pe,Be,fe;const Ee=ee-this.statsWindowStartMs;if(Ee<5e3)return;const Ne=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:Ee,qualityLevel:this.quality.getLevelIndex(),codec:null!==(Me=null===Ne||void 0===Ne?void 0:Ne.candidate.config.codec)&&void 0!==Me?Me:null,hardwareAcceleration:null!==(Pe=null===Ne||void 0===Ne?void 0:Ne.candidate.config.hardwareAcceleration)&&void 0!==Pe?Pe:null,encodeWidth:null!==(Be=null===Ne||void 0===Ne?void 0:Ne.size.width)&&void 0!==Be?Be:0,encodeHeight:null!==(fe=null===Ne||void 0===Ne?void 0:Ne.size.height)&&void 0!==fe?fe:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=ee}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let wE=null,JE=0;function XE(ee){let Me=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(ee,{transfer:Me})}self.onmessage=ee=>{const Me=ee.data;switch(Me.type){case"init":wE=new oE(Me.videoConfig,Me.partPlan,Me.cssSize,XE,Me.encoderPreference,Me.journalRecordingId&&ge.supported?{recordingId:Me.journalRecordingId,journal:new ge}:null);break;case"frame":if(null===wE){console.warn("Session replay video worker got a frame before its pipeline started"),Me.image.close();break}!function(ee,Me,Pe,Be,fe){if(Me instanceof VideoFrame)return void ee.handleFrame(Me,Be,fe);let Ee;try{Ee=new VideoFrame(Me,{timestamp:Pe})}catch(Ne){return 0===JE++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",Ne),void(30===JE&&ee.stopVideo(`Bitmap frames keep failing: ${Ne instanceof Error?Ne.message:String(Ne)}`))}finally{Me.close()}JE=0,ee.handleFrame(Ee,Be,fe)}(wE,Me.image,Me.timestampUs,Me.KB,Me.captureFps);break;case"resize":wE.resize(Me.cssSize);break;case"health":wE.updateHealth(Me.gameFps,Me.pingMs);break;case"hidden":wE.setHidden(Me.hidden);break;case"flush":wE.flushSegment();break;case"cut":wE.cutAtNextFrame();break;case"gameJoined":wE.gameJoined()}}})();', "Worker", void 0, Pe.p + "sessionReplayVideo.worker.80d8d3da.worker.js")
    }

    function UM(ee) {
      return Math.max(2, 2 * Math.floor(ee / 2))
    }

    function KM(ee) {
      return Math.ceil(ee.width / 16) * Math.ceil(ee.height / 16)
    }
    class kM {
      constructor(ee) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / ee
      }
      setMaxFps(ee) {
        const Me = 1e3 / ee;
        this.nextDueMs += Me - this.intervalMs, this.intervalMs = Me
      }
      shouldKeep(ee) {
        return !(ee < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = ee - this.nextDueMs > this.intervalMs ? ee + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class iM {
      constructor(ee, Me, Pe) {
        this.budgetMsPerSecond = ee, this.minFps = Me, this.smoothedCostMs = Pe
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(ee) {
        const Me = this.paused ? .5 : .05;
        this.smoothedCostMs += (ee - this.smoothedCostMs) * Me
      }
      maxFps(ee) {
        return this.paused ? .1 : Math.min(ee, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class dM {
      static isSupported() {
        const ee = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== ee && "requestFrame" in ee.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(ee, Me, Pe) {
        this.onFrame = Me, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = ee.captureStream(0);
        const Be = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in Be ? Be : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Pe), this.video.requestVideoFrameCallback(this.onVideoFrame)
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
    class mM {
      constructor(ee, Me, Pe, Be, fe) {
        this.worker = ee, this.grab = Be, this.events = fe, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = Pe.msPerSecond, this.frameCostFloorMs = Pe.frameCostFloorMs, this.budget = new iM(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = Me, this.captureFps = this.budgetedFps(), this.frameLimiter = new kM(this.captureFps)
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
          const Me = new dM(ee.canvas, (ee => {
            this.onStreamFrame(ee)
          }), (ee => {
            this.stream === Me && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${ee instanceof Error?ee.message:String(ee)}`))
          }));
          this.stream = Me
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
          Me = this.render;
        if (null === Me) return;
        const Pe = performance.now();
        if (null !== this.pendingGrab) {
          if (Pe - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(ee)) return;
        const Be = {
          startMs: Pe,
          timestampUs: Math.round(1e3 * ee),
          KB: {
            width: Me.canvas.width,
            height: Me.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, Be) : "bitmap" === this.grab.path ? this.grabBitmap(Me.canvas, Be) : this.grabVideoFrame(Me.canvas, Be)
      }
      requestStreamFrame(ee, Me) {
        this.pendingGrab = Me;
        try {
          ee.request()
        } catch (Pe) {
          return this.pendingGrab = null, void this.grabFailed(Pe)
        }
        Me.syncMs = performance.now() - Me.startMs
      }
      grabVideoFrame(ee, Me) {
        let Pe;
        try {
          Pe = new VideoFrame(ee, {
            timestamp: Me.timestampUs
          })
        } catch (Be) {
          return void this.grabFailed(Be)
        }
        this.deliver(Pe, Me), this.recordCost(Math.max(2 * (performance.now() - Me.startMs), this.frameCostFloorMs))
      }
      grabBitmap(ee, Me) {
        const Pe = this.grab.cssSize(),
          Be = function(ee, Me, Pe) {
            const Be = Me.width * Me.height < ee.width * ee.height ? Me : ee;
            let fe = UM(Math.max(Be.width, 64)),
              Ee = UM(Math.max(Be.height, 64));
            if (KM({
                width: fe,
                height: Ee
              }) > Pe) {
              const ee = fe,
                Me = Ee;
              for (fe = UM(fe * Math.sqrt(16 * Pe * 16 / (fe * Ee))), Ee = UM(fe * Me / ee); KM({
                  width: fe,
                  height: Ee
                }) > Pe;) fe -= 2, Ee = UM(fe * Me / ee)
            }
            return {
              width: fe,
              height: Ee
            }
          }(0 === Pe.width ? Me.KB : Pe, Me.KB, this.grab.maxMacroblocks);
        this.pendingGrab = Me, createImageBitmap(ee, {
          resizeWidth: Be.width,
          resizeHeight: Be.height,
          resizeQuality: "low"
        }).then((ee => {
          this.pendingGrab === Me ? (this.pendingGrab = null, this.deliverMeasured(ee, Me)) : ee.close()
        }), (ee => {
          this.pendingGrab === Me && (this.pendingGrab = null, this.grabFailed(ee))
        })), Me.syncMs = performance.now() - Me.startMs
      }
      onStreamFrame(ee) {
        const Me = this.pendingGrab;
        if (null === Me) return;
        this.pendingGrab = null;
        const Pe = performance.now();
        let Be;
        try {
          Be = new VideoFrame(ee, {
            timestamp: Me.timestampUs
          })
        } catch (fe) {
          return void this.grabFailed(fe)
        }
        Me.syncMs += performance.now() - Pe, this.deliverMeasured(Be, Me)
      }
      deliverMeasured(ee, Me) {
        const Pe = performance.now();
        this.deliver(ee, Me), this.recordCost(Math.max(Me.syncMs + performance.now() - Pe, this.frameCostFloorMs))
      }
      deliver(ee, Me) {
        const Pe = {
          type: "frame",
          image: ee,
          timestampUs: Me.timestampUs,
          KB: Me.KB,
          captureFps: Me.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(Pe, [ee])
        } catch (Be) {
          return ee.close(), void this.grabFailed(Be)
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
        const Me = this.budgetMsPerSecond > 0 && this.budget.paused;
        Me !== this.paused && (this.paused = Me, this.events.pausedChanged(Me, this.budget.averageCostMs), Me && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var OM = Pe(1471);
    class RM {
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
        const Me = (0, OM.ab)().gameRender();
        if (null === Me || Me.canvas === this.canvas) return Me;
        const Pe = null !== this.canvas;
        return this.canvas = Me.canvas, this.observe(Me.canvas, null !== (ee = Me.contextEvents) && void 0 !== ee ? ee : Me.canvas), Pe ? this.events.onCanvasSwapped(Me) : this.events.onFirstCanvas(Me), Me
      }
      stop() {
        var ee, Me;
        null === (ee = this.resizeObserver) || void 0 === ee || ee.disconnect(), null === (Me = this.listeners) || void 0 === Me || Me.abort()
      }
      observe(ee, Me) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: Pe
        } = this.listeners;
        Me.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: Pe
        }), Me.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: Pe
        });
        const Be = ee.getBoundingClientRect();
        this.size = {
          width: Math.round(Be.width),
          height: Math.round(Be.height)
        }, this.resizeObserver = new ResizeObserver((ee => {
          const Me = ee[ee.length - 1].contentRect,
            Pe = {
              width: Math.round(Me.width),
              height: Math.round(Me.height)
            };
          0 !== Pe.width && 0 !== Pe.height && (this.size = Pe, this.events.onResized(Pe))
        })), this.resizeObserver.observe(ee)
      }
    }
    const uM = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      ZM = 12e4;
    class SM extends Error {
      constructor(ee, Me) {
        super(Me), this.reason = ee
      }
    }
    class rM {
      constructor(ee, Me, Pe, Be, fe) {
        this.access = ee, this.uploadToken = Me, this.transport = Pe, this.callbacks = Be, this.options = fe, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      open(ee, Me) {
        this.segments.set(ee, {
          journalId: ee,
          sequence: Me,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(ee, Me) {
        const Pe = this.segments.get(ee);
        if (void 0 !== Pe) {
          Pe.parts.push(Me), Pe.bytes += Me.bytes.byteLength, !Pe.cut && null === Pe.totalParts && Pe.bytes > this.options.maxHeldBytes / 2 && (Pe.cut = !0, this.callbacks.cut());
          for (const ee of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(ee, "byteCap"), this.downUntilMs = this.options.nowMs() + ZM
          }
          this.pump()
        }
      }
      close(ee, Me) {
        const Pe = this.segments.get(ee);
        void 0 !== Pe && (Pe.totalParts = Me, this.pump())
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
        for (const Me of this.segments.values()) ee += Me.bytes;
        return ee
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let Me = this.nextWork(); null !== Me; Me = this.nextWork()) try {
            await this.advance(Me)
          } catch (ee) {
            const Pe = ee instanceof SM ? ee.reason : "unreachable",
              Be = "unreachable" === Pe || "refused" === Pe;
            console.warn(`Session replay part joiner failed on video segment ${Me.sequence}; uploading ${Be?"every held segment":"it"} straight to storage.`, ee), "unreachable" === Pe && (this.downUntilMs = this.options.nowMs() + ZM);
            for (const fe of Be ? [...this.segments.values()] : [Me]) this.handBack(fe, Pe)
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
        for (let Me = 0; this.owns(ee.journalId); Me++) {
          const Pe = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: ee.sequence,
            parts: ee.parts.length
          })));
          if (!this.owns(ee.journalId)) return;
          if ("stored" === Pe.outcome && Pe.stored.parts === ee.parts.length) return this.segments.delete(ee.journalId), void this.callbacks.stored(ee.journalId, ee.sequence, Pe.stored);
          if ("missing" !== Pe.outcome || Me >= 2) throw this.failure(Pe);
          for (const Me of Pe.parts) {
            if (!this.owns(ee.journalId)) return;
            const Pe = ee.parts[Me];
            if (void 0 === Pe) throw new SM("missing", `the joiner asked for part ${Me} of ${ee.parts.length}`);
            this.expectHeld(await this.sendPart(ee, Pe))
          }
        }
      }
      sendPart(ee, Me) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: ee.sequence,
          index: Me.index,
          meta: {
            ...Me.meta,
            startMs: Math.round(Me.meta.startMs),
            endMs: Math.round(Me.meta.endMs)
          },
          completeUntilUs: Me.completeUntilUs
        }, Me.bytes)))
      }
      expectHeld(ee) {
        if ("buffered" !== ee.outcome) throw this.failure(ee)
      }
      failure(ee) {
        if ("refused" === ee.outcome) return this.refused = !0, new SM("refused", `refused: ${ee.reason}`);
        const Me = "stored" === ee.outcome ? "shortStored" : "missing" === ee.outcome ? "missing" : "closed";
        return new SM(Me, `answered ${ee.outcome}`)
      }
      async request(ee) {
        for (let Pe = 1;; Pe++) {
          try {
            return await ee()
          } catch (Me) {
            if (Pe >= 3) throw Me
          }
          await this.options.wait(1e3 * 2 ** (Pe - 1))
        }
      }
      handBack(ee, Me) {
        this.segments.delete(ee.journalId) && (this.stats.handBacks[Me]++, this.callbacks.handBack(ee.journalId, ee.sequence, ee.parts, ee.totalParts))
      }
    }
    const IM = Je.e;
    class DM {
      constructor(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = ee, this.uploadToken = Me, this.nextTelemetrySequence = Pe, this.queuedDomAfter = Be, this.nowMs = fe, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(ee, Me, Pe, Be, fe) {
        const Ee = this.segment(ee, Me, Pe, Be);
        if (void 0 === fe) return void this.request(Ee, 0);
        const Ne = fe.then((() => {
          this.stopped || this.segments.get(vM(ee, Me)) !== Ee || Ee.requested || this.request(Ee, 0), this.videoDue === Ne && (this.videoDue = null)
        }));
        this.videoDue = Ne
      }
      async takeDom(ee) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, ee);
        const Me = this.dom;
        if ((null === Me || void 0 === Me ? void 0 : Me.sequence) !== ee) return;
        this.dom = null;
        const Pe = await Me.upload;
        return void 0 !== Pe && bM(Pe, this.nowMs()) ? Pe.upload : void 0
      }
      async get(ee, Me, Pe, Be, fe) {
        const Ee = this.segment(ee, Me, Pe, fe),
          Ne = Ee.requests.find((ee => Be >= ee.first && Be < ee.end));
        if (void 0 === this.valid(Ee, Be) && void 0 !== Ne) {
          const ee = await Ne.answer.catch((() => null));
          if (null !== ee && "rejected" in ee) return ee
        }
        let Qe = this.valid(Ee, Be);
        if (void 0 === Qe) {
          const ee = await this.request(Ee, Be).answer;
          if ("rejected" in ee) return ee;
          Qe = ee[0]
        }
        return Qe
      }
      takeTelemetry(ee) {
        const Me = this.telemetry;
        if ((null === Me || void 0 === Me ? void 0 : Me.sequence) === ee) return this.telemetry = null, bM(Me.Gg, this.nowMs()) ? Me.Gg.target : void 0
      }
      peek(ee, Me, Pe) {
        const Be = this.segments.get(vM(ee, Me));
        return void 0 === Be ? void 0 : this.valid(Be, Pe)
      }
      expire(ee, Me, Pe) {
        const Be = this.segments.get(vM(ee, Me)),
          fe = null === Be || void 0 === Be ? void 0 : Be.Gg.get(Pe);
        if (void 0 !== Be && void 0 !== fe)
          for (const [Ee, Ne] of Be.Gg) Ne.expiresAtMs <= fe.expiresAtMs && Be.Gg.delete(Ee)
      }
      stop() {
        this.stopped = !0
      }
      forget(ee, Me) {
        this.segments.delete(vM(ee, Me))
      }
      segment(ee, Me, Pe, Be) {
        const fe = vM(ee, Me);
        let Ee = this.segments.get(fe);
        return void 0 === Ee && (Ee = {
          kind: ee,
          sequence: Me,
          contentType: Pe,
          slots: Be,
          Gg: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(fe, Ee)), Ee
      }
      valid(ee, Me) {
        const Pe = ee.Gg.get(Me);
        return void 0 !== Pe && bM(Pe, this.nowMs()) ? Pe.target : void 0
      }
      telemetryToAskFor() {
        const ee = this.nextTelemetrySequence(),
          Me = this.telemetry;
        return this.telemetryAsked === ee || null !== Me && Me.sequence === ee && bM(Me.Gg, this.nowMs()) ? null : ee
      }
      domToAskFor() {
        var ee;
        const Me = this.queuedDomAfter(this.domTaken);
        return null === Me || Me.sequence === (null === (ee = this.dom) || void 0 === ee ? void 0 : ee.sequence) ? null : Me
      }
      request(ee, Me) {
        const Pe = Me < ee.slots.count ? ee.slots.count : Me + 1,
          Be = this.nowMs();
        ee.requested = !0;
        const fe = "video" === ee.kind ? this.telemetryToAskFor() : null;
        null !== fe && (this.telemetryAsked = fe);
        const Ee = "video" === ee.kind ? this.domToAskFor() : null,
          Ne = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: ee.kind,
            sequence: ee.sequence,
            contentType: ee.contentType,
            parts: {
              first: Me,
              count: Pe - Me,
              maxBytes: ee.slots.maxBytes
            },
            ...null === fe ? {} : {
              nextTelemetry: {
                sequence: fe,
                maxBytes: IM
              }
            },
            ...null === Ee ? {} : {
              dom: Ee
            }
          });
        if (null !== Ee) {
          const ee = Ne.then((ee => {
            if ("rejected" in ee || void 0 === ee.domUpload) return;
            const {
              expiresInSecs: Me,
              ...Pe
            } = ee.domUpload;
            return {
              upload: Pe,
              expiresAtMs: Be + 1e3 * Me
            }
          }), (() => {
            var ee;
            (null === (ee = this.dom) || void 0 === ee ? void 0 : ee.sequence) === Ee.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: Ee.sequence,
            upload: ee
          }
        }
        const Qe = Ne.then((Pe => {
            var Ee, Ne;
            if ("rejected" in Pe) return Pe;
            const Qe = Be + 1e3 * Pe.expiresInSecs;
            Pe.targets.forEach(((Pe, Be) => {
              ee.Gg.set(Me + Be, {
                target: Pe,
                expiresAtMs: Qe
              })
            }));
            return null !== fe && fe >= this.nextTelemetrySequence() && (null !== (Ee = null === (Ne = this.telemetry) || void 0 === Ne ? void 0 : Ne.sequence) && void 0 !== Ee ? Ee : -1) <= fe && void 0 !== Pe.telemetryTarget && (this.telemetry = {
              sequence: fe,
              Gg: {
                target: Pe.telemetryTarget,
                expiresAtMs: Qe
              }
            }), Pe.targets
          })),
          Fe = {
            first: Me,
            end: Pe,
            answer: Qe
          };
        ee.requests.push(Fe);
        const ge = () => {
          ee.requests.splice(ee.requests.indexOf(Fe), 1), null !== fe && this.telemetryAsked === fe && (this.telemetryAsked = null)
        };
        return Qe.then(ge, ge), Fe
      }
    }

    function bM(ee, Me) {
      return ee.expiresAtMs - 6e4 > Me
    }

    function vM(ee, Me) {
      return `${ee}:${Me}`
    }
    const nM = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function AM(ee) {
      return new Promise((Me => {
        const Pe = () => {
            clearTimeout(Be), window.removeEventListener("online", Pe), Me()
          },
          Be = setTimeout(Pe, ee);
        window.addEventListener("online", Pe)
      }))
    }
    const aM = ["video", "dom"],
      oM = "video",
      wM = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      JM = "an earlier part of its segment was dropped",
      XM = new Set([403, 408, 409, 429]),
      lM = new Set(["RequestTimeout", "IncompleteBody"]);
    class GM {
      constructor(ee, Me, Pe, Be) {
        this.transport = ee, this.uploadToken = Me, this.options = Pe, this.callbacks = Be, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new DM(ee, Me, (() => {
          var ee;
          return null !== (ee = this.nextSequence.get("telemetry")) && void 0 !== ee ? ee : 0
        }), (ee => {
          const Me = this.queue.find((Me => "dom" === Me.kind && Me.sequence > ee));
          return void 0 === Me ? null : {
            sequence: Me.sequence,
            byteLength: Me.bytes.byteLength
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
            kind: Me,
            sequence: Pe,
            meta: Be
          } = ee;
          return {
            kind: Me,
            sequence: Pe,
            meta: Be
          }
        }))
      }
      openSegment(ee, Me, Pe, Be) {
        const fe = this.takeSequence(ee);
        return this.prefetchTargets(ee, fe, Me, Pe, Be), fe
      }
      prefetchTargets(ee, Me, Pe, Be, fe) {
        this.stopped || this.targets.prefetch(ee, Me, Pe, Be, fe)
      }
      peekTarget(ee, Me, Pe) {
        return this.targets.peek(ee, Me, Pe)
      }
      closeSegment(ee, Me) {
        this.targets.forget(ee, Me), ee === oM && this.brokenSegments.delete(Me)
      }
      enqueue(ee) {
        var Me, Pe, Be;
        const fe = null !== (Me = null !== (Pe = null === (Be = ee.part) || void 0 === Be ? void 0 : Be.sequence) && void 0 !== Pe ? Pe : ee.sequence) && void 0 !== Me ? Me : null;
        if (this.stopped) return this.callbacks.onDropped(ee, "uploader stopped", fe), null;
        if (null !== fe && ee.kind === oM && this.brokenSegments.has(fe)) return this.callbacks.onDropped(ee, JM, fe), null;
        "still" === ee.kind && this.removeQueued(ee.kind);
        const Ee = {
            ...ee,
            sequence: null !== fe && void 0 !== fe ? fe : this.takeSequence(ee.kind)
          },
          Ne = this.queue.findIndex(((Me, Pe) => (Pe > 0 || !this.uploadInFlight) && wM[Me.kind] > wM[ee.kind]));
        return this.queue.splice(-1 === Ne ? this.queue.length : Ne, 0, Ee), this.queuedBytes += ee.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(Ee) ? Ee.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const ee of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= ee.bytes.byteLength, this.callbacks.onDropped(ee, "uploader stopped", ee.sequence)
      }
      takeSequence(ee) {
        var Me;
        const Pe = null !== (Me = this.nextSequence.get(ee)) && void 0 !== Me ? Me : 0;
        return this.nextSequence.set(ee, Pe + 1), Pe
      }
      removeQueued(ee) {
        for (let Me = this.queue.length - 1; Me >= (this.uploadInFlight ? 1 : 0); Me--)
          if (this.queue[Me].kind === ee) {
            const [ee] = this.queue.splice(Me, 1);
            this.queuedBytes -= ee.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const ee of aM)
          for (const Me of [!1, !0])
            for (let Pe = this.uploadInFlight ? 1 : 0; Pe < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const Be = this.queue[Pe];
              if (Be.kind !== ee || !0 === Be.dropLast && !Me) {
                Pe++;
                continue
              }
              const [fe] = this.queue.splice(Pe, 1);
              this.queuedBytes -= fe.bytes.byteLength, this.callbacks.onDropped(fe, "backlog over cap", fe.sequence), this.segmentBroken(fe)
            }
      }
      segmentBroken(ee) {
        if (void 0 !== ee.part && ee.kind === oM) {
          this.brokenSegments.add(ee.sequence);
          for (let Me = this.queue.length - 1; Me >= (this.uploadInFlight ? 1 : 0); Me--) {
            const Pe = this.queue[Me];
            Pe.kind === oM && void 0 !== Pe.part && Pe.sequence === ee.sequence && (this.queue.splice(Me, 1), this.queuedBytes -= Pe.bytes.byteLength, this.callbacks.onDropped(Pe, JM, Pe.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const ee = this.queue[0];
            this.uploadInFlight = !0;
            const Me = await this.upload(ee);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= ee.bytes.byteLength, "uploaded" !== Me.type ? (this.callbacks.onDropped(ee, Me.reason, ee.sequence), this.segmentBroken(ee), "refused" !== Me.type || this.stopped || "telemetry" !== ee.kind || (console.warn(`Session replay uploads refused (${Me.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(Me.reason))) : this.callbacks.onUploaded(ee, ee.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(ee) {
        let Me = null,
          Pe = 0;
        for (let fe = 1;; fe++) {
          try {
            if (null === Me) {
              const Pe = await this.requestTarget(ee);
              if ("rejected" in Pe) {
                if (!Pe.retryable) return {
                  type: "refused",
                  reason: Pe.reason
                };
                throw new Error(`rejected for now: ${Pe.reason}`)
              }
              Me = Pe
            }
            try {
              "put" === Me.type ? await this.transport.put(Me.url, ee.bytes, ee.contentType, Me.ifNoneMatch) : await this.transport.post(Me.target, ee.bytes, ee.contentType)
            } catch (Be) {
              if (Be instanceof te.e && null !== Be.status && Be.status < 500 && !XM.has(Be.status) && (null === Be.storageCode || !lM.has(Be.storageCode))) return console.warn(`Session replay ${ee.kind} segment ${ee.sequence} refused by storage:`, Be), {
                type: "dropped",
                reason: Be.message
              };
              throw Be
            }
            return {
              type: "uploaded"
            }
          } catch (Be) {
            const fe = Be instanceof Error ? Be.message : String(Be),
              Ee = void 0 === ee.part ? "" : ` part ${ee.part.index}`;
            if (console.warn(`Session replay ${ee.kind} segment ${ee.sequence}${Ee} upload failed:`, Be), Be instanceof te.e && (403 === Be.status && (Me = null, void 0 !== ee.part && this.targets.expire(ee.kind, ee.sequence, ee.part.index)), ++Pe >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: fe
            }
          }
          const Ee = Math.min(3e4, this.options.baseBackoffMs * 2 ** (fe - 1));
          if (await this.options.wait(Ee * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(ee) {
        const {
          part: Me
        } = ee;
        if (void 0 !== Me) {
          const Pe = await this.targets.get(ee.kind, ee.sequence, ee.contentType, Me.index, Me.slots);
          return "rejected" in Pe ? Pe : {
            type: "post",
            target: Pe
          }
        }
        const Pe = "dom" === ee.kind ? await this.targets.takeDom(ee.sequence) : void 0;
        if (void 0 !== Pe) return {
          type: "put",
          url: Pe.uploadUrl,
          ifNoneMatch: Pe.ifNoneMatch
        };
        const Be = "telemetry" === ee.kind && ee.bytes.byteLength <= IM ? this.targets.takeTelemetry(ee.sequence) : void 0;
        if (void 0 !== Be) return {
          type: "post",
          target: Be
        };
        const fe = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: ee.kind,
          sequence: ee.sequence,
          contentType: ee.contentType,
          byteLength: ee.bytes.byteLength
        });
        return "rejected" in fe ? fe : {
          type: "put",
          url: fe.uploadUrl,
          ifNoneMatch: fe.ifNoneMatch
        }
      }
    }
    class VM {
      constructor(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = ee, this.slots = Me, this.manifest = Pe, this.journal = Be, this.cut = fe, this.joiner = Ee, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(ee, Me) {
        switch (ee.type) {
          case "videoSegmentOpened": {
            var Pe, Be;
            if (null !== (Pe = this.joiner) && void 0 !== Pe && Pe.accepting) {
              var fe;
              const Me = this.uploader.takeSequence("video");
              this.joiner.open(ee.journalId, Me), this.openJournalId = ee.journalId, null === (fe = this.journal) || void 0 === fe || fe.videoQueued(ee.journalId, Me);
              break
            }
            const Ee = this.uploader.openSegment("video", "video/mp4", this.slots, Me);
            this.segments.set(ee.journalId, {
              sequence: Ee,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = ee.journalId, null === (Be = this.journal) || void 0 === Be || Be.videoQueued(ee.journalId, Ee);
            break
          }
          case "videoPart": {
            var Ee;
            if (null !== (Ee = this.joiner) && void 0 !== Ee && Ee.owns(ee.journalId)) {
              const {
                index: Me,
                bytes: Pe,
                meta: Be,
                completeUntilUs: fe,
                completeUntilIndex: Ee
              } = ee;
              this.joiner.addPart(ee.journalId, {
                index: Me,
                bytes: Pe,
                meta: Be,
                completeUntilUs: fe,
                completeUntilIndex: Ee
              });
              break
            }
            const Me = this.segments.get(ee.journalId);
            void 0 !== Me && this.enqueuePart(ee.journalId, Me.sequence, ee);
            break
          }
          case "videoSegmentClosed": {
            var Ne;
            if (null !== (Ne = this.joiner) && void 0 !== Ne && Ne.owns(ee.journalId)) {
              var Qe;
              if (this.openJournalId === ee.journalId && (this.openJournalId = null), ee.parts > 0) this.joiner.close(ee.journalId, ee.parts);
              else this.joiner.forget(ee.journalId), null === (Qe = this.journal) || void 0 === Qe || Qe.videoSettled(ee.journalId);
              break
            }
            const Me = this.segments.get(ee.journalId);
            if (void 0 === Me) break;
            Me.totalParts = ee.parts, this.openJournalId === ee.journalId && (this.openJournalId = null), this.maybeDone(ee.journalId, Me);
            break
          }
        }
      }
      joinedStored(ee, Me, Pe) {
        this.manifest.setVideoSegment(Me, Pe.meta, null), this.storedWhole.set(Me, ee)
      }
      joinedHandedBack(ee, Me, Pe, Be) {
        const fe = {
          sequence: Me,
          settledParts: 0,
          totalParts: Be,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(ee, fe), this.uploader.prefetchTargets("video", Me, "video/mp4", this.slots);
        for (const Ee of Pe) this.enqueuePart(ee, Me, Ee)
      }
      enqueuePart(ee, Me, Pe) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: Pe.bytes,
          meta: {
            type: "video",
            meta: Pe.meta,
            journalId: ee,
            index: Pe.index,
            completeUntilUs: Pe.completeUntilUs,
            completeUntilIndex: Pe.completeUntilIndex
          },
          part: {
            sequence: Me,
            index: Pe.index,
            slots: this.slots
          }
        })
      }
      landed(ee, Me) {
        if (null !== ee.completeUntilUs && ee.meta.endMs > ee.meta.startMs) {
          var Pe, Be;
          const fe = this.segments.get(ee.journalId);
          void 0 !== fe && (fe.landedParts = ee.index + 1), this.manifest.setVideoSegment(Me, ee.meta, ee.index + 1), null === (Pe = this.journal) || void 0 === Pe || Pe.videoPartLanded(ee.journalId, {
            partsLanded: ee.index + 1,
            completeUntilUs: ee.completeUntilUs,
            meta: ee.meta
          }, null !== (Be = ee.completeUntilIndex) && void 0 !== Be ? Be : 0)
        }
        this.settled(ee)
      }
      dropped(ee) {
        this.settled(ee), ee.journalId === this.openJournalId && ee.journalId !== this.cutJournalId && (this.cutJournalId = ee.journalId, this.cut())
      }
      listed(ee, Me) {
        if (null !== Me)
          for (const [Be, fe] of this.segments) fe.sequence === ee && (fe.listedParts = Math.max(fe.listedParts, Me), this.maybeDone(Be, fe));
        else {
          const Me = this.storedWhole.get(ee);
          var Pe;
          void 0 !== Me && (this.storedWhole.delete(ee), null === (Pe = this.journal) || void 0 === Pe || Pe.videoSettled(Me))
        }
      }
      settled(ee) {
        const Me = this.segments.get(ee.journalId);
        void 0 !== Me && (Me.settledParts++, this.maybeDone(ee.journalId, Me))
      }
      maybeDone(ee, Me) {
        if (null === Me.totalParts || Me.settledParts < Me.totalParts) return;
        const Pe = Me.listedParts >= Me.landedParts;
        var Be, fe;
        Me.uploaded || (Me.uploaded = !0, this.uploader.closeSegment("video", Me.sequence), Pe || null === (Be = this.journal) || void 0 === Be || Be.videoUploaded(ee));
        Pe && (this.segments.delete(ee), null === (fe = this.journal) || void 0 === fe || fe.videoSettled(ee))
      }
    }
    var yM = Pe(4268),
      LM = Pe(5711);
    class CM {
      constructor(ee, Me) {
        this.deps = ee, this.videoStatus = Me, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new RM({
          onFirstCanvas: ee => {
            void 0 === ee.noVideo ? this.attachToCanvas(ee) : "recorded" === this.videoStatus && (this.deps.debug.videoUnavailableReason = ee.noVideo, this.setVideoStatus("unsupported", null))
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
        if (null !== this.deps.videoConfig && "recorded" === this.videoStatus) try {
          this.startVideo(ee, this.deps.videoConfig)
        } catch (Me) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", Me), this.videoUnavailable(`video couldn't start: ${Me instanceof Error?Me.message:String(Me)}`)
        }
      }
      startVideo(ee, Me) {
        var Pe, Be, fe;
        const Ee = new gM,
          Ne = (0, ne.p)(Me),
          Qe = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          Fe = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => ge), Qe),
          ge = new VM(this.deps.uploader, Ne, this.deps.manifest, this.deps.journal, Qe, Fe);
        Ee.onmessage = ee => {
          this.onWorkerMessage(ee.data, ge)
        }, Ee.onerror = ee => {
          console.error("Session replay video worker error.", ee.message), this.worker === Ee && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${ee.message||"it didn't load"}`))
        }, this.worker = Ee, this.uploads = ge, this.joiner = Fe, this.deps.debug.joiner = null !== (Pe = null === Fe || void 0 === Fe ? void 0 : Fe.stats) && void 0 !== Pe ? Pe : null, this.videoStarted = !0, this.deps.stills.start();
        const Ue = (0, Ye.getOperatingSystem)(),
          Ke = (0, We.e)();
        this.postToWorker({
          type: "init",
          videoConfig: Me,
          partPlan: {
            ...Ne,
            partDurationMs: Me.partDurationMs,
            keyframeIntervalMs: Me.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: Me.softwareEncoderPlatforms.includes(Ue),
            preferQualityLatency: "ios" === Ue
          },
          journalRecordingId: null !== (Be = null === (fe = this.deps.journal) || void 0 === fe ? void 0 : fe.recordingId) && void 0 !== Be ? Be : null
        });
        const ke = function(ee, Me, Pe, Be) {
          const fe = Be && ee.streamGrabEngines.includes(Pe) ? "stream" : ee.videoFrameGrabPlatforms.includes(Me) ? "videoFrame" : "bitmap";
          return {
            path: fe,
            frameCostFloorMs: Math.max(ee.captureFrameCostFloorMs, "stream" === fe ? 2.5 : 0, "ios" === Me ? 3.5 : 0)
          }
        }(Me, Ue, Ke, dM.isSupported() && !ee.renderer.endsWith("webgpu"));
        this.capture = new mM(Ee, Me.maxFps, {
          msPerSecond: Me.captureBudgetMsPerSecond,
          frameCostFloorMs: ke.frameCostFloorMs
        }, {
          path: ke.path,
          maxMacroblocks: Me.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: ee => {
            this.endVideo(), this.videoStopped("stopped_error", ee)
          },
          pausedChanged: LM.j
        }), this.capture.start(ee)
      }
      createJoiner(ee, Me, Pe) {
        return new rM(ee, this.deps.recording.uploadToken, new MM(ee.url), {
          stored: (ee, Pe, Be) => {
            Me().joinedStored(ee, Pe, Be), this.deps.pageExit.segmentLanded()
          },
          handBack: (ee, Pe, Be, fe) => {
            Me().joinedHandedBack(ee, Pe, Be, fe)
          },
          cut: Pe
        }, {
          wait: AM,
          nowMs: Date.now,
          maxHeldBytes: uM[this.deps.platformType]
        })
      }
      onWorkerMessage(ee, Me) {
        var Pe, Be, fe, Ee;
        switch (ee.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            Me.onWorkerMessage(ee, "videoSegmentOpened" === ee.type ? null === (Pe = this.deps.dom()) || void 0 === Pe ? void 0 : Pe.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(ee, document.hidden);
            break;
          case "stats":
            fe = this.deps.debug, Ee = ee.stats, fe.workerStats.push(Ee), fe.workerStats.length > 120 && fe.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(ee.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = ee.level, null === (Be = this.capture) || void 0 === Be || Be.setMaxFps(ee.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, ae.b)(),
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
        var Me, Pe;
        null === (Me = this.capture) || void 0 === Me || Me.stop(), this.capture = null, null === (Pe = this.worker) || void 0 === Pe || Pe.terminate(), this.worker = null, this.videoStopped("stopped_error", ee)
      }
      videoStopped(ee, Me) {
        "recorded" !== this.videoStatus || this.deps.isStopped() || (this.deps.debug.videoUnavailableReason = Me, "stopped_error" === ee && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(ee, Me))
      }
      setVideoStatus(ee, Me) {
        this.videoStatus = ee, (0, yM.l)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, LM.k)(ee, Me)
      }
      maybeLogStats(ee) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const Me = Math.round(1e3 * ee.encodedFrames / ee.windowMs);
        console.warn(`Session replay stats: ${Me} fps encoded, ${ee.encodeWidth}x${ee.encodeHeight} ${ee.hardwareAcceleration}`)
      }
      onCellular() {
        "recorded" === this.videoStatus && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var ee;
        null === (ee = this.capture) || void 0 === ee || ee.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const Me = this.worker;
        this.worker = null, setTimeout((() => {
          null === Me || void 0 === Me || Me.terminate()
        }), 15e3)
      }
      postToWorker(ee) {
        var Me;
        null === (Me = this.worker) || void 0 === Me || Me.postMessage(ee)
      }
    }
    const WM = 3 * Je.e / 4,
      YM = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var TM = Pe(42506);
    const xM = {
        count: 1,
        maxBytes: ne.l
      },
      HM = "image/jpeg";
    class qM {
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Je.f;
        this.uploader = ee, this.manifest = Me, this.relay = Pe, this.keepalive = Be, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(ee, Me) {
        let {
          bytes: Pe,
          small: Be,
          atMs: fe
        } = ee;
        const Ee = Pe.byteLength <= xM.maxBytes ? Pe : Be;
        null !== Ee && (this.latest = {
          bytes: Ee,
          small: Be,
          atMs: fe
        }, Me && this.upload())
      }
      upload() {
        var ee, Me;
        const Pe = this.latest;
        if (this.stopped || null === Pe || Pe.atMs <= (null !== (ee = null === (Me = this.queued) || void 0 === Me ? void 0 : Me.atMs) && void 0 !== ee ? ee : -1 / 0)) return;
        const Be = this.takeSequence();
        this.queued = {
          atMs: Pe.atMs,
          sequence: Be
        }, this.uploader.enqueue({
          kind: "still",
          contentType: HM,
          bytes: Pe.bytes,
          meta: {
            type: "still",
            atMs: Pe.atMs,
            sequence: Be
          },
          part: {
            sequence: Be,
            index: 0,
            slots: xM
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
        var ee, Me, Pe, Be;
        const fe = this.latest;
        if (this.stopped || null === fe || fe.atMs <= (null !== (ee = null === (Me = this.manifest.contents.still) || void 0 === Me ? void 0 : Me.atMs) && void 0 !== ee ? ee : -1 / 0)) return;
        const Ee = (null === (Pe = this.queued) || void 0 === Pe ? void 0 : Pe.atMs) === fe.atMs ? this.queued : null;
        if (null !== Ee && this.keepalive.isInFlight(HM)) return void this.manifest.setStill(fe.atMs, Ee.sequence);
        const Ne = null !== (Be = null === Ee || void 0 === Ee ? void 0 : Ee.sequence) && void 0 !== Be ? Be : this.nextSequence,
          Qe = this.uploader.peekTarget("still", Ne, 0);
        if (void 0 !== Qe)
          for (const Fe of [fe.bytes, fe.small])
            if (null !== Fe && this.sendBeacon(Qe, Fe)) return null === Ee && this.takeSequence(), void this.manifest.setStill(fe.atMs, Ne)
      }
      sendBeacon(ee, Me) {
        var Pe, Be;
        const fe = null !== (Pe = null === (Be = this.relay) || void 0 === Be ? void 0 : Be.beacon({
          method: "POST",
          url: ee.url,
          fields: ee.fields
        }, Me, HM, this.keepalive)) && void 0 !== Pe ? Pe : null;
        if (null !== fe) return fe;
        const {
          form: Ee,
          byteLength: Ne
        } = (0, TM.k)(ee, Me, HM);
        return this.keepalive.sendUploadBeacon(ee.url, Ee, Ne)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const ee = this.nextSequence++;
        return this.prefetchNext(), ee
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, HM, xM)
      }
    }
    var zM = Pe(5724),
      pM = Pe(42515),
      cM = Pe(42522),
      jM = Pe(42531),
      sM = Pe(7690),
      hM = Pe(7694);

    function tM(ee) {
      return 50 * Math.floor(ee / 50)
    }
    class eP {
      constructor() {
        this.writer = new sM.b((0, ae.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(ee, Me) {
        null !== ee && (this.setActionBits(ee.getActionBits(), (0, ae.b)()), this.setPointerLocked(ee.isPointerLocked(), (0, ae.b)()), this.unsubscribers.push(ee.onKey(((ee, Me, Pe, Be, fe, Ee) => {
          const Ne = (0, hM.e)(ee);
          fe ? this.writer.writeKey(tM(Ee), Ne, Me, Pe, Be) : 0 !== Ne && null === (0, hM.f)(ee) && this.writer.writeKey(tM(Ee), 0, Me, Pe, Be)
        })), ee.onActions(((ee, Me) => {
          this.setActionBits(ee, Me)
        })), ee.onPointerLock(((ee, Me) => {
          this.setPointerLocked(ee, Me)
        })))), this.unsubscribers.push((0, OM.O)((() => {
          const ee = (0, OM.h)();
          this.writer.writeFrame((0, ae.b)() - ee, ee), this.framesSinceFpsSample++, Me()
        })))
      }
      writeState(ee, Me) {
        this.writer.writeState((0, ae.b)(), {
          backingWidth: ee.canvas.width,
          backingHeight: ee.canvas.height,
          cssWidth: ee.cssWidth,
          cssHeight: ee.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: ee.renderer,
          pingMs: ee.pingMs,
          hidden: Me,
          qualityLevel: ee.qualityLevel
        })
      }
      writeEvent(ee) {
        this.writer.writeEvent((0, ae.b)(), ee)
      }
      sampleFps() {
        const ee = performance.now(),
          Me = ee - this.lastFpsSampleMs,
          Pe = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = ee, this.framesSinceFpsSample = 0, 0 === Pe || Me <= 0 ? null : 1e3 * Pe / Me
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const ee = this.writer.chunkStartMs,
          Me = (0, ae.b)(),
          Pe = this.writer.takeChunk(Me);
        return 0 !== this.actionBits && this.writer.writeActions(Me, this.actionBits), this.pointerLocked && this.writer.writeEvent(Me, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: Pe,
          startMs: ee,
          endMs: Me
        }
      }
      stop() {
        for (const ee of this.unsubscribers) ee();
        this.unsubscribers = []
      }
      setPointerLocked(ee, Me) {
        ee !== this.pointerLocked && (this.pointerLocked = ee, this.writer.writeEvent(Me, ee ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(ee, Me) {
        ee !== this.actionBits && (this.actionBits = ee, this.writer.writeActions(tM(Me), ee))
      }
    }
    var MP = Pe(5735),
      PP = Pe(42537);
    class BP {
      constructor(ee, Me) {
        var Pe;
        this.recording = ee, this.telemetry = new eP, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const Be = Me.dryRun ? null : null !== (Pe = ee.partJoiner) && void 0 !== Pe ? Pe : null,
          fe = null === Be ? null : (0, he.i)(PM(Be)),
          Ne = Me.dryRun ? new TM.d : new TM.g((0, we.c)().segmentUploadUrl, {
            relay: fe
          }),
          Fe = Me.dryRun ? function(ee) {
            var Me, Pe, Be, fe;
            const Ne = Ee[ee],
              Qe = ze("replayLowMemoryFps");
            return {
              ...Ne,
              maxFps: null !== (Me = ze("replayMaxFps")) && void 0 !== Me ? Me : Ne.maxFps,
              maxMacroblocks: null !== (Pe = ze("replayMaxMacroblocks")) && void 0 !== Pe ? Pe : Ne.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (Be = ze("replayCaptureBudgetMs")) && void 0 !== Be ? Be : Ne.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (fe = ze("replayCaptureCostFloorMs")) && void 0 !== fe ? fe : Ne.captureFrameCostFloorMs,
              softwareEncoderPlatforms: pe("replayEncoder", "software", "hardware", Ne.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: pe("replayGrab", "videoFrame", "bitmap", Ne.videoFrameGrabPlatforms),
              streamGrabEngines: ce(Ne.streamGrabEngines),
              lowMemoryVideo: null === Qe ? Ne.lowMemoryVideo : {
                ...Ne.lowMemoryVideo,
                maxFps: Qe
              }
            }
          }(Me.platformType) : ee.videoConfig && (ge = ee.videoConfig, Ue = Me.platformType, {
            ...Ee[Ue],
            ...ge
          });
        var ge, Ue;
        const Ke = (0, MP.b)(Fe);
        this.videoConfig = Fe && (0, MP.e)(Fe), (0, yM.l)("recorded" === Ke ? "video" : "dom_only", ee), this.manifest = new ye(ee.recordingId, ee.uploadToken, !Me.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: ee.expiresAtMs - 6e4,
          onSend: ee => {
            var Me;
            null === (Me = this.journal) || void 0 === Me || Me.manifestSent(ee)
          },
          onListed: ee => {
            let {
              list: Me,
              value: Pe
            } = ee;
            var Be, fe;
            if ("videoSegments" === Me) null === (Be = this.video.uploads) || void 0 === Be || Be.listed(Pe.sequence, null !== (fe = Pe.parts) && void 0 !== fe ? fe : null);
            else if ("telemetrySegments" === Me) {
              var Ee;
              null === (Ee = this.journal) || void 0 === Ee || Ee.telemetrySettled(Pe.sequence)
            } else {
              var Ne;
              null === (Ne = this.journal) || void 0 === Ne || Ne.domSettled(Pe.sequence)
            }
          }
        }), !Me.dryRun && jM.d.supported && (this.journal = new EM(new jM.d, ee, this.manifest.contents, (0, we.c)())), this.debug = function() {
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
        }(), this.uploader = new GM(Ne, ee.uploadToken, {
          ...nM,
          maxBacklogBytes: YM[Me.platformType],
          wait: AM
        }, {
          onUploaded: (ee, Me) => {
            var Pe;
            this.debug.uploadedBytesByKind[ee.kind] = (null !== (Pe = this.debug.uploadedBytesByKind[ee.kind]) && void 0 !== Pe ? Pe : 0) + ee.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ee.meta, Me, ee.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (ee, Me, Pe) => {
            var Be;
            if (console.warn(`Session replay dropped a ${ee.kind} segment: ${Me}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ee.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Be = this.video.uploads) || void 0 === Be || Be.dropped(ee.meta);
            else if ("still" === ee.meta.type) this.stills.dropped(ee.meta);
            else if ("telemetry" === ee.meta.type && null !== Pe) {
              var fe;
              null === (fe = this.journal) || void 0 === fe || fe.telemetrySettled(Pe)
            } else if ("dom" === ee.meta.type && null !== Pe) {
              var Ee;
              null === (Ee = this.journal) || void 0 === Ee || Ee.domSettled(Pe)
            }
          },
          onStopped: ee => {
            this.stop(`uploads refused: ${ee}`)
          }
        }), this.stills = new qM(this.uploader, this.manifest, fe), this.pageExit = new NM({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var ee, Me;
            null === (ee = this.dom) || void 0 === ee || ee.cut(), null === (Me = this.dom) || void 0 === Me || Me.cutAfterNextBatch()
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
        }), this.video = new CM({
          recording: ee,
          videoConfig: this.videoConfig,
          joinerAccess: Be,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: Me.dryRun ? {
            logStats: !0 === xe.k.getItem("replayLogStats")
          } : qe,
          platformType: Me.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, Ke);
        const ke = Me.dryRun ? function() {
          var ee;
          const Me = null !== (ee = (0, He.e)() ? Te.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ee ? ee : xe.k.getItem("replayPostHogHost");
          return "string" === typeof Me && Me.length > 0 ? {
            apiHost: Me,
            projectApiKey: "dry-run"
          } : null
        }() : ee.posthog;
        if (this.ownFpsMonitor = null === ke ? new PP.c({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, Qe.i.subscribe("sessionReplayLowFps", (ee => {
            let {
              low: Me
            } = ee;
            this.isStopped || this.onLowFps(Me)
          })), Qe.i.subscribe("sessionReplayStayProgress", (ee => {
            !this.isStopped && this.manifest.updateCurrentStay(ee) && this.manifest.sendSoon()
          })), Qe.i.subscribe("sessionReplayGameQuit", (ee => {
            let {
              reasons: Me,
              gameName: Pe
            } = ee;
            Me.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(Pe) && this.pageExit.sendManifest()
          })), null !== Me.currentGame && (this.listStay(Me.currentGame), Qe.i.cU("sessionReplayStayOpened", Me.currentGame.gameNameWithVariation)), this.start(ee.expiresAtMs), this.dom = null, null !== ke) {
          const Pe = new be(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: ee => this.isStopped || this.pageExit.isHiding || document.hidden && !ee
          }, this.journal, new ve.e, Me.dryRun ? null : new Ce(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = Pe, (0, LM.d)({
            recording: ee,
            posthog: ke,
            videoStatus: this.video.videoStatus,
            dryRun: Me.dryRun,
            onDomBatch: ee => {
              Pe.add(ee)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var ee, Me;
        return null !== (ee = null === (Me = this.videoConfig) || void 0 === Me ? void 0 : Me.manifestIntervalMs) && void 0 !== ee ? ee : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(ee) {
        const {
          lobbyName: Me,
          ...Pe
        } = ee;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Me ? Pe : {
          ...Pe,
          lobbyName: Me
        })
      }
      gameJoined(ee) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(ee), Qe.i.cU("sessionReplayStayOpened", ee.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(ee, Me) {
        this.isStopped || (this.manifest.addCreatorGrant(ee, Me), this.manifest.send())
      }
      onLowFps(ee) {
        this.lowFpsOpen = ee, ee && this.manifest.flagCurrentGame("lowFps")
      }
      start(ee) {
        const Me = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var ee;
          this.flushTelemetry(), null === (ee = this.dom) || void 0 === ee || ee.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, ee - Date.now() - 6e4))), this.pageExit.listen(Me), this.telemetry.attach((0, cM.d)(), (() => {
          var ee;
          null === (ee = this.video.capture) || void 0 === ee || ee.onAfterRender()
        }));
        for (const Pe of ["error", "unhandledrejection"]) window.addEventListener(Pe, (ee => {
          (0, pM.d)(ee) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: Me
        });
        (0, MP.c)((() => {
          this.video.onCellular()
        }), Me), null !== this.journal && (0, zM.c)(Me)
      }
      stop(ee) {
        var Me, Pe;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${ee}`), this.debug.stoppedReason = ee, this.lifetime.abort();
          for (const ee of this.timers) clearTimeout(ee);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, LM.o)(), this.telemetry.stop(), this.flushTelemetry(), null === (Me = this.dom) || void 0 === Me || Me.cut(), null === (Pe = this.dom) || void 0 === Pe || Pe.close(), this.video.endVideo(), this.manifest.send(), (0, yM.l)("events_only", this.recording)
        }
      }
      onStateTick() {
        var ee, Me;
        const Pe = this.video.canvasWatch.check();
        if (null === Pe) return;
        const {
          cssSize: Be
        } = this.video.canvasWatch, fe = Ne.d.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (ee = Pe.backing) && void 0 !== ee ? ee : Pe.canvas,
          cssWidth: Be.width,
          cssHeight: Be.height,
          renderer: Pe.renderer,
          pingMs: fe,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= WM && this.flushTelemetry();
        const Ee = this.telemetry.sampleFps(),
          Qe = document.hidden ? null : Ee;
        if (null === (Me = this.ownFpsMonitor) || void 0 === Me || Me.addSample(Qe, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: Qe,
            pingMs: fe
          }), null !== this.video.capture) {
          const {
            averageMs: ee,
            fps: Me,
            grabPath: Pe
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: ee,
            budgetFps: Me,
            grabPath: Pe
          }
        }
      }
      onSegmentUploaded(ee, Me, Pe) {
        var Be;
        if ("video" === ee.type) null === (Be = this.video.uploads) || void 0 === Be || Be.landed(ee, Me);
        else if ("still" === ee.type) this.stills.landed(ee);
        else if ("dom" === ee.type) {
          var fe;
          null === (fe = this.journal) || void 0 === fe || fe.domLanded(Me, ee.chunk), this.manifest.addDomSegment({
            sequence: Me,
            ...ee.chunk
          })
        } else {
          var Ee;
          null === (Ee = this.journal) || void 0 === Ee || Ee.telemetryLanded(Me, Pe, ee.startMs, ee.endMs), this.manifest.addTelemetrySegment(Me, ee.startMs, ee.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: ee,
          startMs: Me,
          endMs: Pe
        } = this.telemetry.takeChunk(), Be = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: ee,
          meta: {
            type: "telemetry",
            startMs: Me,
            endMs: Pe
          }
        });
        var fe;
        null !== Be && (null === (fe = this.journal) || void 0 === fe || fe.telemetryQueued(Be, ee, Me, Pe));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  36104: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      i: () => fe,
      l: () => Qe,
      p: () => Ee,
      t: () => Ne
    });
    const Be = 4194304,
      fe = 16777216,
      Ee = 25,
      Ne = 4096,
      Qe = 8192
  },
  36096: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee,
      f: () => Fe,
      j: () => fe,
      n: () => Qe,
      r: () => Ne,
      v: () => Ue,
      w: () => ge,
      z: () => Ke
    });
    var Be = Pe(36104);
    const fe = "/v1/part",
      Ee = "/v1/finish",
      Ne = "/v1/release",
      Qe = "/v1/relay",
      Fe = Be.e,
      ge = 6e4,
      Ue = 15e3;

    function Ke(ee) {
      return Math.ceil(ee / 16384 * 1e3)
    }
  },
  7690: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ne,
      d: () => Ae
    });
    var Be = Pe(7694);
    const fe = 827609666,
      Ee = 2,
      Ne = 1,
      Qe = 13,
      Fe = 1,
      ge = 2,
      Ue = 3,
      Ke = 4,
      ke = 5,
      ie = 7,
      de = 19,
      me = 6,
      Oe = 7,
      Re = 7,
      ue = 1,
      Ze = 2,
      Se = 4,
      re = 65535,
      Ie = 10,
      De = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      be = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function ve(ee) {
      return Math.max(0, Math.min(re, Math.round(ee)))
    }
    class ne {
      constructor(ee) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(ee)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - Qe
      }
      writeFrame(ee, Me) {
        this.reserve(ie);
        const Pe = this.view,
          Be = this.length;
        Pe.setUint8(Be, Fe), Pe.setUint32(Be + 1, this.timeUnits(ee), !0), Pe.setUint16(Be + 5, ve(100 * Me), !0), this.length += ie
      }
      writeState(ee, Me) {
        this.reserve(de);
        const Pe = this.view,
          Be = this.length;
        Pe.setUint8(Be, ge), Pe.setUint32(Be + 1, this.timeUnits(ee), !0), Pe.setUint16(Be + 5, ve(Me.backingWidth), !0), Pe.setUint16(Be + 7, ve(Me.backingHeight), !0), Pe.setUint16(Be + 9, ve(Me.cssWidth), !0), Pe.setUint16(Be + 11, ve(Me.cssHeight), !0), Pe.setUint16(Be + 13, ve(100 * Me.devicePixelRatio), !0), Pe.setUint8(Be + 15, De.indexOf(Me.renderer)), Pe.setUint16(Be + 16, null === Me.pingMs ? re : ve(Math.min(Me.pingMs, re - 1)), !0), Pe.setUint8(Be + 18, (Me.hidden ? 1 : 0) | (7 & Me.qualityLevel) << 1), this.length += de
      }
      writeEvent(ee, Me) {
        this.reserve(me);
        const Pe = this.length;
        this.view.setUint8(Pe, Ue), this.view.setUint32(Pe + 1, this.timeUnits(ee), !0), this.view.setUint8(Pe + 5, be.indexOf(Me)), this.length += me
      }
      writeActions(ee, Me) {
        this.reserve(Oe);
        const Pe = this.length;
        this.view.setUint8(Pe, Ke), this.view.setUint32(Pe + 1, this.timeUnits(ee), !0), this.view.setUint16(Pe + 5, Me, !0), this.length += Oe
      }
      writeKey(ee, Me, Pe, Be, fe) {
        this.reserve(Re);
        const Ee = this.length;
        this.view.setUint8(Ee, ke), this.view.setUint32(Ee + 1, this.timeUnits(ee), !0), this.view.setUint8(Ee + 5, Me), this.view.setUint8(Ee + 6, (Pe ? ue : 0) | (Be ? Ze : 0) | (fe ? Se : 0)), this.length += Re
      }
      takeChunk(ee) {
        const Me = this.buffer.slice(0, this.length);
        return this.startChunk(ee), Me
      }
      startChunk(ee) {
        this.baseEpochMs = ee, this.view.setUint32(0, fe, !0), this.view.setUint8(4, Ee), this.view.setFloat64(5, ee, !0), this.length = Qe
      }
      timeUnits(ee) {
        return Math.max(0, Math.round((ee - this.baseEpochMs) * Ie))
      }
      reserve(ee) {
        if (this.length + ee <= this.buffer.byteLength) return;
        const Me = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(Me).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = Me, this.view = new DataView(Me)
      }
    }

    function Ae(ee) {
      const Me = new DataView(ee),
        Pe = ee.byteLength < Qe ? 0 : Me.getUint8(4);
      if (Pe < Ne || Pe > Ee || Me.getUint32(0, !0) !== fe) throw new Error(`Not a version ${Ne}-${Ee} replay telemetry chunk`);
      const ve = Me.getFloat64(5, !0),
        ne = {
          baseEpochMs: ve,
          inputRecorded: Pe >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        Ae = ee => ve + Me.getUint32(ee, !0) / Ie;
      let ae = Qe;
      for (; ae < ee.byteLength;) {
        const ee = Me.getUint8(ae);
        if (ee === Fe) ne.frames.push({
          atMs: Ae(ae + 1),
          cpuFrameMs: Me.getUint16(ae + 5, !0) / 100
        }), ae += ie;
        else if (ee === ge) {
          var oe;
          const ee = Me.getUint16(ae + 16, !0),
            Pe = Me.getUint8(ae + 18);
          ne.states.push({
            atMs: Ae(ae + 1),
            backingWidth: Me.getUint16(ae + 5, !0),
            backingHeight: Me.getUint16(ae + 7, !0),
            cssWidth: Me.getUint16(ae + 9, !0),
            cssHeight: Me.getUint16(ae + 11, !0),
            devicePixelRatio: Me.getUint16(ae + 13, !0) / 100,
            renderer: null !== (oe = De[Me.getUint8(ae + 15)]) && void 0 !== oe ? oe : "unknown",
            pingMs: ee === re ? null : ee,
            hidden: 1 === (1 & Pe),
            qualityLevel: Pe >> 1 & 7
          }), ae += de
        } else if (ee === Ue) {
          var we;
          ne.events.push({
            atMs: Ae(ae + 1),
            event: null !== (we = be[Me.getUint8(ae + 5)]) && void 0 !== we ? we : "none"
          }), ae += me
        } else if (ee === Ke && ne.inputRecorded) ne.actions.push({
          atMs: Ae(ae + 1),
          bits: Me.getUint16(ae + 5, !0)
        }), ae += Oe;
        else {
          if (ee !== ke || !ne.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ee} at byte ${ae}`);
          {
            var Je;
            const ee = Me.getUint8(ae + 6);
            ne.keys.push({
              atMs: Ae(ae + 1),
              code: null !== (Je = Be.c[Me.getUint8(ae + 5)]) && void 0 !== Je ? Je : Be.c[0],
              down: 0 !== (ee & ue),
              bound: 0 !== (ee & Ze),
              inPlay: 0 !== (ee & Se)
            }), ae += Re
          }
        }
      }
      return ne
    }
  },
  38338: ee => {
    ee.exports = function(ee, Me, Pe, Be) {
      var fe = self || window;
      try {
        try {
          var Ee;
          try {
            Ee = new fe.Blob([ee])
          } catch (ge) {
            (Ee = new(fe.BlobBuilder || fe.WebKitBlobBuilder || fe.MozBlobBuilder || fe.MSBlobBuilder)).append(ee), Ee = Ee.getBlob()
          }
          var Ne = fe.URL || fe.webkitURL,
            Qe = Ne.createObjectURL(Ee),
            Fe = new fe[Me](Qe, Pe);
          return Ne.revokeObjectURL(Qe), Fe
        } catch (ge) {
          return new fe[Me]("data:application/javascript,".concat(encodeURIComponent(ee)), Pe)
        }
      } catch (ge) {
        if (!Be) throw Error("Inline worker is not supported");
        return new fe[Me](Be, Pe)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);