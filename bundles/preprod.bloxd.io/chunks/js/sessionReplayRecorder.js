export const id = 76;
export const ids = [76];
export const modules = {
  42406: (ee, Pe, Ne) => {
    function Me() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function qe(ee) {
      return ee instanceof Uint8Array && (!Me() || !Buffer.isBuffer(ee))
    }

    function ye(ee) {
      return ee instanceof ArrayBuffer
    }

    function Ye(ee) {
      return !!Me() && Buffer.isBuffer(ee)
    }
    var te = Ne(42413).d,
      le = Ne(42417).b,
      se = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Pe.c = function(ee) {
      if (!qe(ee) && !ye(ee) && !Ye(ee)) throw new TypeError(se);
      var Pe = !1,
        Ne = !1;
      qe(ee) ? Pe = !0 : ye(ee) && (Ne = !0, ee = new Uint8Array(ee));
      var Me, te, Qe, xe = new le(ee),
        Re = xe.maxCompressedLength();
      if (Pe ? (Me = new Uint8Array(Re), Qe = xe.compressToBuffer(Me)) : Ne ? (Me = new ArrayBuffer(Re), te = new Uint8Array(Me), Qe = xe.compressToBuffer(te)) : (Me = Buffer.alloc(Re), Qe = xe.compressToBuffer(Me)), !Me.slice) {
        var Le = new Uint8Array(Array.prototype.slice.call(Me, 0, Qe));
        if (Pe) return Le;
        if (Ne) return Le.buffer;
        throw new Error("Not implemented")
      }
      return Me.slice(0, Qe)
    }
  },
  42417: (ee, Pe) => {
    var Ne = new Array(15);

    function Me(ee, Pe) {
      return 506832829 * ee >>> Pe
    }

    function qe(ee, Pe) {
      return ee[Pe] + (ee[Pe + 1] << 8) + (ee[Pe + 2] << 16) + (ee[Pe + 3] << 24)
    }

    function ye(ee, Pe, Ne) {
      return ee[Pe] === ee[Ne] && ee[Pe + 1] === ee[Ne + 1] && ee[Pe + 2] === ee[Ne + 2] && ee[Pe + 3] === ee[Ne + 3]
    }

    function Ye(ee, Pe, Ne, Me, qe) {
      return Ne <= 60 ? (Me[qe] = Ne - 1 << 2, qe += 1) : Ne < 256 ? (Me[qe] = 240, Me[qe + 1] = Ne - 1, qe += 2) : (Me[qe] = 244, Me[qe + 1] = Ne - 1 & 255, Me[qe + 2] = Ne - 1 >>> 8, qe += 3),
        function(ee, Pe, Ne, Me, qe) {
          var ye;
          for (ye = 0; ye < qe; ye++) Ne[Me + ye] = ee[Pe + ye]
        }(ee, Pe, Me, qe, Ne), qe + Ne
    }

    function te(ee, Pe, Ne, Me) {
      return Me < 12 && Ne < 2048 ? (ee[Pe] = 1 + (Me - 4 << 2) + (Ne >>> 8 << 5), ee[Pe + 1] = 255 & Ne, Pe + 2) : (ee[Pe] = 2 + (Me - 1 << 2), ee[Pe + 1] = 255 & Ne, ee[Pe + 2] = Ne >>> 8, Pe + 3)
    }

    function le(ee, Pe, Ne, Me) {
      for (; Me >= 68;) Pe = te(ee, Pe, Ne, 64), Me -= 64;
      return Me > 64 && (Pe = te(ee, Pe, Ne, 60), Me -= 60), te(ee, Pe, Ne, Me)
    }

    function se(ee, Pe, te, se, Qe) {
      for (var xe = 1; 1 << xe <= te && xe <= 14;) xe += 1;
      var Re = 32 - (xe -= 1);
      "undefined" === typeof Ne[xe] && (Ne[xe] = new Uint16Array(1 << xe));
      var Le, me = Ne[xe];
      for (Le = 0; Le < me.length; Le++) me[Le] = 0;
      var he, ue, He, Xe, de, Ve, Fe, Se, Ze, je, Ke = Pe + te,
        ze = Pe,
        We = Pe,
        ke = !0;
      if (te >= 15)
        for (he = Ke - 15, He = Me(qe(ee, Pe += 1), Re); ke;) {
          Ve = 32, Xe = Pe;
          do {
            if (ue = He, Fe = Ve >>> 5, Ve += 1, Xe = (Pe = Xe) + Fe, Pe > he) {
              ke = !1;
              break
            }
            He = Me(qe(ee, Xe), Re), de = ze + me[ue], me[ue] = Pe - ze
          } while (!ye(ee, Pe, de));
          if (!ke) break;
          Qe = Ye(ee, We, Pe - We, se, Qe);
          do {
            for (Se = Pe, Ze = 4; Pe + Ze < Ke && ee[Pe + Ze] === ee[de + Ze];) Ze += 1;
            if (Pe += Ze, Qe = le(se, Qe, Se - de, Ze), We = Pe, Pe >= he) {
              ke = !1;
              break
            }
            me[Me(qe(ee, Pe - 1), Re)] = Pe - 1 - ze, de = ze + me[je = Me(qe(ee, Pe), Re)], me[je] = Pe - ze
          } while (ye(ee, Pe, de));
          if (!ke) break;
          He = Me(qe(ee, Pe += 1), Re)
        }
      return We < Ke && (Qe = Ye(ee, We, Ke - We, se, Qe)), Qe
    }

    function Qe(ee) {
      this.array = ee
    }
    Qe.prototype.maxCompressedLength = function() {
      var ee = this.array.length;
      return 32 + ee + Math.floor(ee / 6)
    }, Qe.prototype.compressToBuffer = function(ee) {
      var Pe, Ne = this.array,
        Me = Ne.length,
        qe = 0,
        ye = 0;
      for (ye = function(ee, Pe, Ne) {
          do {
            Pe[Ne] = 127 & ee, (ee >>>= 7) > 0 && (Pe[Ne] += 128), Ne += 1
          } while (ee > 0);
          return Ne
        }(Me, ee, ye); qe < Me;) ye = se(Ne, qe, Pe = Math.min(Me - qe, 65536), ee, ye), qe += Pe;
      return ye
    }, Pe.b = Qe
  },
  42413: (ee, Pe) => {
    var Ne = [0, 255, 65535, 16777215, 4294967295];

    function Me(ee, Pe, Ne, Me, qe) {
      var ye;
      for (ye = 0; ye < qe; ye++) Ne[Me + ye] = ee[Pe + ye]
    }

    function qe(ee, Pe, Ne, Me) {
      var qe;
      for (qe = 0; qe < Me; qe++) ee[Pe + qe] = ee[Pe - Ne + qe]
    }

    function ye(ee) {
      this.array = ee, this.pos = 0
    }
    ye.prototype.readUncompressedLength = function() {
      for (var ee, Pe, Ne = 0, Me = 0; Me < 32 && this.pos < this.array.length;) {
        if (ee = this.array[this.pos], this.pos += 1, (Pe = 127 & ee) << Me >>> Me !== Pe) return -1;
        if (Ne |= Pe << Me, ee < 128) return Ne;
        Me += 7
      }
      return -1
    }, ye.prototype.uncompressToBuffer = function(ee) {
      for (var Pe, ye, Ye, te, le = this.array, se = le.length, Qe = this.pos, xe = 0; Qe < le.length;)
        if (Pe = le[Qe], Qe += 1, 0 === (3 & Pe)) {
          if ((ye = 1 + (Pe >>> 2)) > 60) {
            if (Qe + 3 >= se) return !1;
            Ye = ye - 60, ye = 1 + ((ye = le[Qe] + (le[Qe + 1] << 8) + (le[Qe + 2] << 16) + (le[Qe + 3] << 24)) & Ne[Ye]), Qe += Ye
          }
          if (Qe + ye > se) return !1;
          Me(le, Qe, ee, xe, ye), Qe += ye, xe += ye
        } else {
          switch (3 & Pe) {
            case 1:
              ye = 4 + (Pe >>> 2 & 7), te = le[Qe] + (Pe >>> 5 << 8), Qe += 1;
              break;
            case 2:
              if (Qe + 1 >= se) return !1;
              ye = 1 + (Pe >>> 2), te = le[Qe] + (le[Qe + 1] << 8), Qe += 2;
              break;
            case 3:
              if (Qe + 3 >= se) return !1;
              ye = 1 + (Pe >>> 2), te = le[Qe] + (le[Qe + 1] << 8) + (le[Qe + 2] << 16) + (le[Qe + 3] << 24), Qe += 4
          }
          if (0 === te || te > xe) return !1;
          qe(ee, xe, te, ye), xe += ye
        } return !0
    }, Pe.d = ye
  },
  42393: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      SessionReplayRecorder: () => sN
    });
    const Me = {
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
      qe = {
        ...Me,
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
      ye = {
        desktop: Me,
        mobile: {
          ...qe,
          maxFps: 5
        },
        tablet: qe
      };
    var Ye = Ne(5695),
      te = Ne(1820),
      le = Ne(29),
      se = Ne(38665);
    const Qe = [2, 4, 9, 3],
      xe = Ye.e,
      Re = [xe.MouseInteraction, xe.MouseMove, xe.TouchMove],
      Le = [xe.MouseMove, xe.MouseInteraction, xe.Scroll, xe.ViewportResize, xe.Input, xe.TouchMove, xe.MediaInteraction, xe.Drag],
      me = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function he(ee) {
      if ("object" !== typeof ee || null === ee || Array.isArray(ee)) return !1;
      const Pe = ee.timestamp;
      return "number" === typeof Pe && Pe > 0 && Pe <= 864e13
    }

    function ue(ee) {
      var Pe;
      return ee.type === Ye.c.IncrementalSnapshot ? null === (Pe = ee.data) || void 0 === Pe ? void 0 : Pe.source : void 0
    }
    class He {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(ee) {
        this.eventCount++;
        const Pe = ue(ee);
        this.timestamps.push(ee.timestamp), this.active.push(function(ee) {
          var Pe;
          return Le.includes(ue(ee)) || ee.type === Ye.c.Custom && (null === (Pe = ee.data) || void 0 === Pe ? void 0 : Pe.tag) === Ye.p.active
        }(ee));
        const Ne = function(ee) {
          var Pe;
          const Ne = ee.data;
          if (ee.type === Ye.c.Custom && "$json_ld" === (null === Ne || void 0 === Ne ? void 0 : Ne.tag)) return;
          const Me = "string" === typeof(null === Ne || void 0 === Ne ? void 0 : Ne.href) ? Ne.href.trim() : void 0,
            qe = "string" === typeof(null === Ne || void 0 === Ne || null === (Pe = Ne.payload) || void 0 === Pe ? void 0 : Pe.href) ? Ne.payload.href.trim() : void 0;
          return Me || qe || void 0
        }(ee);
        Ne && this.addUrl(Ne), Pe === xe.MouseInteraction && Qe.includes(ee.data.type) && this.clickCount++, Pe === xe.Input && this.keypressCount++, Re.includes(Pe) && this.mouseActivityCount++;
        const Me = ee.data;
        if (ee.type === Ye.c.Plugin && "rrweb/console@1" === (null === Me || void 0 === Me ? void 0 : Me.plugin)) {
          var qe;
          const ee = me.get(null === (qe = Me.payload) || void 0 === qe ? void 0 : qe.level);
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
        const Pe = ee.slice(0, se.k);
        this.firstUrl ??= Pe, this.urls.size < se.j && !this.urls.has(Pe) && this.urlsLength + Pe.length <= se.f && (this.urls.add(Pe), this.urlsLength += Pe.length)
      }
      activeMs() {
        var ee;
        const Pe = this.timestamps.map(((ee, Pe) => Pe)).sort(((ee, Pe) => this.timestamps[ee] - this.timestamps[Pe]));
        let Ne = 0,
          Me = null,
          qe = 0;
        for (const Ye of Pe) {
          const ee = this.timestamps[Ye],
            Pe = this.active[Ye],
            te = !Me || Pe && !Me.isActive || Me.isActive && qe + 5e3 < ee;
          var ye;
          if (qe = Pe ? ee : qe, te) null !== (ye = Me) && void 0 !== ye && ye.isActive && (Ne += Math.max(1, Me.end - Me.start)), Me = {
            start: ee,
            end: ee,
            isActive: Pe
          };
          else Me.end = ee
        }
        return null !== (ee = Me) && void 0 !== ee && ee.isActive && (Ne += Math.max(1, Me.end - Me.start)), Math.floor(Ne)
      }
    }
    const Xe = se.e / 3;
    class de {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = ee, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new He, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(ee) {
        const Pe = ee.events.filter(he),
          Ne = Pe.map((Pe => JSON.stringify([ee.windowId, Pe]) + "\n"));
        if (0 === Ne.length) return [];
        const Me = [],
          qe = Ne.reduce(((ee, Pe) => ee + Pe.length), 0);
        !this.isEmpty && this.chars + qe > this.chunkChars && Me.push(this.finish());
        let ye = !1;
        return Pe.forEach(((ee, Pe) => {
          const qe = Ne[Pe];
          !this.isEmpty && this.chars + qe.length > this.chunkChars && (Me.push(this.finish()), ye = !1), ye || (this.counter.addMessage(), ye = !0), this.counter.addEvent(ee), this.lines.push(qe), this.chars += qe.length, this.startMs = Math.min(this.startMs, ee.timestamp), this.endMs = Math.max(this.endMs, ee.timestamp), this.holdsSnapshot ||= ee.type === Ye.c.FullSnapshot || ee.type === Ye.c.Meta
        })), Me.filter((ee => null !== ee))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: ee,
          endMs: Pe,
          counter: Ne,
          holdsSnapshot: Me,
          chunkIndex: qe,
          tailedChars: ye
        } = this, Ye = {
          text: this.lines.join(""),
          startMs: ee,
          endMs: Pe,
          counter: Ne,
          holdsSnapshot: Me,
          chunkIndex: qe,
          tailedChars: ye
        };
        return this.reset(), Ye
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > Xe) return null;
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
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new He, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function Ve(ee) {
      let {
        text: Pe
      } = ee;
      return Pe.length <= Xe
    }

    function Fe(ee) {
      const {
        text: Pe,
        startMs: Ne,
        endMs: Me,
        counter: qe,
        chunkIndex: ye,
        tailedChars: Ye
      } = ee;
      return Ye !== Pe.length && Ve(ee) ? {
        chunkIndex: ye,
        fromChar: Ye,
        text: Pe.slice(Ye),
        startMs: Ne,
        endMs: Me,
        summary: qe.finish(0)
      } : null
    }

    function Se(ee, Pe) {
      let {
        startMs: Ne,
        endMs: Me,
        counter: qe,
        holdsSnapshot: ye
      } = ee, {
        bytes: Ye,
        inflatedBytes: te
      } = Pe;
      return Ye.byteLength > se.b || te > se.e ? (console.warn(`Session replay: dropped a ${te}-byte page recording chunk, over the size limits`), null) : {
        bytes: Ye,
        startMs: Ne,
        endMs: Me,
        summary: qe.finish(te),
        holdsSnapshot: ye
      }
    }
    var Ze = Ne(42401);
    class je {
      constructor(ee, Pe, Ne, Me, qe) {
        this.uploader = ee, this.timing = Pe, this.journal = Ne, this.packer = Me, this.exit = qe, this.writer = new de, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(ee) {
        this.pack(this.writer.add(ee)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const Pe = this.journal;
        null === Pe || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const ee = this.writer.takeTail();
          null !== ee && Pe.domTail(ee)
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
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const ee = this.packing[this.packing.length - 1];
        return void 0 !== ee ? new Promise((Pe => {
          const Ne = ee.onQueued;
          ee.onQueued = () => {
            null === Ne || void 0 === Ne || Ne(), Pe()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(ee) {
        const Pe = ee.filter((ee => {
            const Pe = function(ee) {
              let {
                text: Pe
              } = ee;
              return Pe.length <= se.e || (console.warn(`Session replay: dropped a page recording chunk of ${Pe.length} characters, over the size limits`), !1)
            }(ee);
            var Ne;
            Pe || (null === (Ne = this.journal) || void 0 === Ne || Ne.domTailDropped(ee.chunkIndex));
            return Pe
          })),
          Ne = this.journalWorks() && Pe.every((ee => Ve(ee))) && this.packing.every((ee => ee.journalled));
        if (this.timing.packsNow(Ne)) {
          for (const ee of Pe) this.packing.push({
            text: ee,
            packed: null,
            journalled: this.tailHolds(ee)
          });
          for (const ee of [...this.packing]) this.packHere(ee);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const Me of Pe) {
          const ee = null === this.journal ? null : Fe(Me);
          null !== ee && this.journal.domTail(ee);
          const Pe = {
            text: Me,
            packed: null,
            journalled: this.tailHolds(Me)
          };
          this.packing.push(Pe), this.packer.pack(Me.text).then((ee => {
            Pe.packed = ee, this.queuePacked()
          }), (() => {
            this.packHere(Pe), this.queuePacked()
          }))
        }
      }
      packHere(ee) {
        const Pe = this.packing.indexOf(ee);
        if (!(Pe < 0)) try {
          ee.packed ??= (0, Ze.e)(ee.text.text)
        } catch (qe) {
          var Ne, Me;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", qe), this.packing.splice(Pe, 1), null === (Ne = this.journal) || void 0 === Ne || Ne.domTailDropped(ee.text.chunkIndex), null === (Me = ee.onQueued) || void 0 === Me || Me.call(ee)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(ee) {
        return this.journalWorks() && Ve(ee)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: ee,
            packed: Pe,
            onQueued: Ne
          } = this.packing.shift();
          this.enqueue(ee.chunkIndex, Se(ee, Pe)), null === Ne || void 0 === Ne || Ne()
        }
      }
      enqueue(ee, Pe) {
        var Ne, Me;
        if (null === Pe) return void(null === (Me = this.journal) || void 0 === Me || Me.domTailDropped(ee));
        const {
          startMs: qe,
          endMs: ye,
          summary: Ye,
          holdsSnapshot: te
        } = Pe, le = Pe.bytes.buffer, se = {
          startMs: qe,
          endMs: ye,
          byteLength: le.byteLength,
          summary: Ye
        }, Qe = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: le,
          meta: {
            type: "dom",
            chunk: se
          },
          dropLast: te
        };
        if (null !== (Ne = this.exit) && void 0 !== Ne && Ne.takes(le.byteLength)) return void this.exit.send(Qe, ee);
        const xe = this.uploader.enqueue(Qe);
        var Re, Le;
        null === xe ? null === (Re = this.journal) || void 0 === Re || Re.domTailDropped(ee) : null === (Le = this.journal) || void 0 === Le || Le.domQueued(xe, le, se, ee)
      }
    }
    var Ke = Ne(42420),
      ze = Ne(42439),
      We = Ne(6260),
      ke = Ne(42429),
      De = Ne(9641),
      Je = Ne(42437),
      ve = Ne(42452),
      pe = Ne(42459),
      Ae = Ne(42463);

    function ne() {
      return (0, Je.e)().manifestUrl
    }
    const Ue = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class we {
      constructor(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = Pe, this.sendEnabled = Ne, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...Ue,
          ...Me
        };
        const qe = Math.round((0, ke.b)());
        this.manifest = {
          recordingId: ee,
          startedAtMs: qe,
          endedAtMs: qe,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(ee, Pe, Ne) {
        const Me = {
            sequence: ee,
            ...Pe,
            startMs: Math.round(Pe.startMs),
            endMs: Math.round(Pe.endMs),
            ...null === Ne ? {} : {
              parts: Ne
            }
          },
          qe = this.manifest.videoSegments.findIndex((Pe => Pe.sequence === ee)); - 1 === qe ? this.manifest.videoSegments.push(Me) : this.manifest.videoSegments[qe] = Me, this.sendSoon()
      }
      setStill(ee, Pe) {
        var Ne, Me;
        ee > (null !== (Ne = null === (Me = this.manifest.still) || void 0 === Me ? void 0 : Me.atMs) && void 0 !== Ne ? Ne : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(ee),
          sequence: Pe
        }, this.sendSoon())
      }
      addTelemetrySegment(ee, Pe, Ne) {
        this.manifest.telemetrySegments.push({
          sequence: ee,
          startMs: Math.round(Pe),
          endMs: Math.round(Ne)
        }), this.sendSoon()
      }
      addDomSegment(ee) {
        this.pendingDom.add(ee), this.sendSoon(2e3)
      }
      addCreatorGrant(ee, Pe) {
        this.creatorGrants.set(ee, Pe)
      }
      gameJoined(ee) {
        this.gameLeft(), this.manifest.games.push({
          ...ee,
          joinedAtMs: Math.round((0, ke.b)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(ee) {
        const Pe = this.manifest.games.at(-1);
        return !(!Pe || (null === ee ? null !== Pe.leftAtMs : Pe.gameNameWithVariation !== ee)) && (Pe.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(ee) {
        const Pe = this.manifest.games.at(-1);
        Pe && null === Pe.leftAtMs && (Pe[ee] = !0)
      }
      updateCurrentStay(ee) {
        var Pe, Ne, Me;
        const qe = this.manifest.games.at(-1);
        if (!qe || null !== qe.leftAtMs) return !1;
        const ye = (0, De.n)(qe.furthestStep, ee.furthestStep),
          Ye = Math.max(null !== (Pe = qe.unboundKeyPresses) && void 0 !== Pe ? Pe : 0, null !== (Ne = ee.unboundKeyPresses) && void 0 !== Ne ? Ne : 0);
        return (ye !== qe.furthestStep || Ye !== (null !== (Me = qe.unboundKeyPresses) && void 0 !== Me ? Me : 0)) && (void 0 !== ye && (qe.furthestStep = ye), Ye > 0 && (qe.unboundKeyPresses = Ye), !0)
      }
      gameLeft() {
        const ee = this.manifest.games.at(-1);
        ee && null === ee.leftAtMs && (ee.leftAtMs = Math.round((0, ke.b)()))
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
        var Pe;
        if (this.sending) return void(this.queuedSend = Ee(null !== (Pe = this.queuedSend) && void 0 !== Pe ? Pe : [], ee));
        const Ne = this.prepareSend(ee);
        null !== Ne && (this.sending = !0, this.postInTurn(Ne).then((ee => {
          this.sending = !1, this.retries = "retryLater" === ee ? this.retries + 1 : 0;
          const Pe = this.queuedSend;
          null !== Pe ? (this.queuedSend = null, this.send(Pe)) : "retryLater" === ee && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: Ne
          }
          of null !== (Pe = this.prepareSend(ee)) && void 0 !== Pe ? Pe : []) {
          var Pe;
          ve.c.sendBeacon(ne(), JSON.stringify(Ne)) || (0, pe.b)(ne(), Ne)
        }
      }
      async postInTurn(ee) {
        for (const {
            request: Pe,
            items: Ne
          }
          of ee) {
          const ee = await (0, pe.b)(ne(), Pe);
          if ("retryLater" === ee) return ee;
          for (const Pe of Ne) Pe.ack("uploaded" === ee);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(ee, Pe) {
        const Ne = Date.now() + ee;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= Ne) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const Me = setTimeout((() => {
          this.send(Pe())
        }), ee);
        this.sendTimer = {
          timer: Me,
          dueMs: Ne
        }
      }
      prepareSend(ee) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, ke.b)());
        const Pe = this.pendingItems(ee);
        return this.options.onSend({
          ...this.manifest,
          games: Pe.flatMap((ee => "games" === ee.list ? [ee.value] : []))
        }), (0, Ae.b)(this.requestBase(this.manifest.endedAtMs), Pe)
      }
      requestBase(ee) {
        const {
          recordingId: Pe,
          startedAtMs: Ne,
          still: Me
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: Pe,
            startedAtMs: Ne,
            endedAtMs: ee,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === Me ? {} : {
              still: Me
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(ee) {
        const Pe = [];
        for (const Me of this.creatorGrants.values()) this.ackedGrants.has(Me) || Pe.push({
          list: "creatorGrants",
          value: Me,
          ack: () => {
            this.ackedGrants.add(Me)
          }
        });
        for (const Me of this.manifest.games) {
          const ee = JSON.stringify(Me);
          this.ackedGames.get(Me) !== ee && Pe.push({
            list: "games",
            value: {
              ...Me
            },
            ack: () => {
              this.ackedGames.set(Me, ee)
            }
          })
        }
        for (const Me of this.manifest.videoSegments) this.ackedVideo.get(Me.sequence) !== Me && Pe.push({
          list: "videoSegments",
          value: Me,
          ack: ee => {
            this.ackedVideo.set(Me.sequence, Me), ee && this.options.onListed({
              list: "videoSegments",
              value: Me
            })
          }
        });
        const Ne = new Set;
        for (const Me of this.manifest.telemetrySegments) Ne.add(Me.sequence), this.ackedTelemetry.has(Me) || Pe.push({
          list: "telemetrySegments",
          value: Me,
          ack: ee => {
            this.ackedTelemetry.add(Me), ee && this.options.onListed({
              list: "telemetrySegments",
              value: Me
            })
          }
        });
        for (const Me of this.pendingDom) Pe.push({
          list: "domSegments",
          value: Me,
          ack: ee => {
            this.pendingDom.delete(Me), ee && this.options.onListed({
              list: "domSegments",
              value: Me
            })
          }
        });
        for (const Me of Ee([], ee)) Ne.has(Me.sequence) || Pe.push({
          list: "telemetrySegments",
          value: Me,
          ack: () => {}
        });
        return Pe
      }
    }

    function Ee(ee, Pe) {
      const Ne = [...ee];
      for (const Me of Pe) Ne.some((ee => ee.sequence === Me.sequence)) || Ne.push({
        sequence: Me.sequence,
        startMs: Math.round(Me.startMs),
        endMs: Math.round(Me.endMs)
      });
      return Ne
    }
    class Te {
      constructor(ee, Pe, Ne, Me) {
        this.manifest = ee, this.uploader = Pe, this.journal = Ne, this.leaving = Me
      }
      takes(ee) {
        return this.leaving() && ee <= ze.b
      }
      send(ee, Pe) {
        var Ne;
        const Me = this.uploader.takeSequence("dom"),
          {
            chunk: qe
          } = ee.meta;
        null === (Ne = this.journal) || void 0 === Ne || Ne.domQueued(Me, ee.bytes, qe, Pe);
        const ye = this.manifest.requestBase(Math.max(Math.round((0, ke.b)()), qe.endMs)),
          Ye = {
            ...ye,
            manifest: {
              ...ye.manifest,
              domSegments: [{
                sequence: Me,
                ...qe
              }]
            },
            domChunks: [(0, We.h)(new Uint8Array(ee.bytes))]
          };
        (0, pe.b)(ne(), Ye).then((Pe => {
          var Ne;
          "uploaded" === Pe ? null === (Ne = this.journal) || void 0 === Ne || Ne.domSettled(Me) : this.uploader.enqueue({
            ...ee,
            sequence: Me
          })
        }))
      }
    }
    var oe = Ne(5782),
      ge = Ne(99),
      Ge = Ne(114),
      re = Ne(37),
      Be = Ne(7338);
    const Ce = {
      logStats: !1
    };

    function fe(ee) {
      const Pe = re.k.getItem(ee);
      return "number" === typeof Pe && Number.isFinite(Pe) ? Pe : null
    }

    function Ie(ee, Pe, Ne, Me) {
      const qe = re.k.getItem(ee);
      return qe === Pe ? [(0, ge.getOperatingSystem)()] : qe === Ne ? [] : Me
    }

    function ie(ee) {
      const Pe = re.k.getItem("replayGrab");
      return "stream" === Pe ? [(0, oe.e)()] : "videoFrame" === Pe || "bitmap" === Pe ? [] : ee
    }
    var Oe = Ne(38656),
      ce = Ne(1565),
      ae = Ne(42469),
      be = Ne(42477);

    function eP(ee) {
      return `replayJoiner/${ee}`
    }
    class PP {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ve.c;
        this.baseUrl = ee, this.keepalive = Pe
      }
      postPart(ee, Pe) {
        const Ne = (0, ae.f)(ee, Pe),
          Me = Oe.o + (0, Oe.v)(Ne.size);
        return this.post(Oe.g, Ne, Ne.size, Me, ee.sequence)
      }
      finish(ee) {
        const Pe = JSON.stringify(ee);
        return this.post(Oe.c, Pe, (0, ve.d)(Pe), 2 * Oe.o, ee.sequence)
      }
      release(ee) {
        return !this.keepalive.isInFlight(eP(ee.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Oe.m}`, JSON.stringify(ee))
      }
      async post(ee, Pe, Ne, Me, qe) {
        const ye = `${this.baseUrl}${ee}`,
          Ye = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Pe,
            signal: (0, ce.x)(Me)
          },
          te = Ne <= ve.b ? await this.keepalive.fetch(ye, Ye, Ne, eP(qe)) : await fetch(ye, Ye);
        if (!te.ok) throw new be.c(`Part joiner ${ee} failed with ${te.status}`, te.status);
        return await te.json()
      }
    }

    function NP(ee) {
      return {
        releaseUrl: `${ee.url}${Oe.m}`,
        token: ee.token,
        relay: {
          url: `${ee.url}${Oe.k}`,
          maxBytes: Oe.d
        }
      }
    }
    var MP = Ne(7343);

    function qP(ee) {
      return {
        ...ee,
        videoSegments: [],
        telemetrySegments: [],
        games: ee.games.map((ee => ({
          ...ee
        })))
      }
    }
    class yP {
      constructor(ee, Pe, Ne, Me) {
        var qe;
        this.journal = ee, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: Pe.recordingId,
          uploadToken: Pe.uploadToken,
          expiresAtMs: Pe.expiresAtMs,
          nextVideoSequence: 0,
          manifest: qP(Ne),
          endpoints: Me,
          lateUploadUntilMs: Pe.expiresAtMs + ze.d,
          ...void 0 === Pe.partJoiner ? {} : {
            partJoiner: NP(Pe.partJoiner)
          }
        }, null === (qe = navigator.locks) || void 0 === qe || qe.request((0, MP.B)(Pe.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(ee) {
        this.record.manifest = qP(ee), this.putRecording()
      }
      videoQueued(ee, Pe) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, Pe + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), ee, Pe)
      }
      videoPartLanded(ee, Pe, Ne) {
        this.landedVideo.set(ee, {
          segmentId: ee,
          ...Pe
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: ee,
          ...Pe
        }, Ne)
      }
      telemetryQueued(ee, Pe, Ne, Me) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ee,
          startMs: Ne,
          endMs: Me,
          bytes: Pe
        })
      }
      videoUploaded(ee) {
        this.journal.removeVideoChunks(this.record.recordingId, ee)
      }
      videoSettled(ee) {
        this.landedVideo.delete(ee), this.journal.removeVideo(this.record.recordingId, ee)
      }
      telemetryLanded(ee, Pe, Ne, Me) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ee,
          startMs: Ne,
          endMs: Me,
          bytes: Pe,
          landed: !0
        })
      }
      telemetrySettled(ee) {
        this.journal.removeTelemetry(this.record.recordingId, ee)
      }
      domQueued(ee, Pe, Ne, Me) {
        var qe;
        this.record.nextDomSequence = Math.max(null !== (qe = this.record.nextDomSequence) && void 0 !== qe ? qe : 0, ee + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: ee,
          chunk: Ne,
          bytes: Pe
        }, Me)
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
      domLanded(ee, Pe) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: ee,
          chunk: Pe,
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
        re.k.setItem(MP.t, !0)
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
    class YP {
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
            sequence: Pe,
            meta: Ne
          } = ee;
          return "telemetry" === Ne.type ? [{
            sequence: Pe,
            startMs: Ne.startMs,
            endMs: Ne.endMs
          }] : []
        }))
      }
    }
    var tP = Ne(41092),
      lP = Ne.n(tP);

    function sP() {
      return lP()('/*! For license information please see sessionReplayVideo.worker.3ab9c2cf.worker.js.LICENSE.txt */\n(()=>{var ee={8:()=>{}},Pe={};function Ne(Me){var qe=Pe[Me];if(void 0!==qe)return qe.exports;var ye=Pe[Me]={exports:{}};return ee[Me](ye,ye.exports,Ne),ye.exports}(()=>{var ee,Pe=Object.getPrototypeOf?ee=>Object.getPrototypeOf(ee):ee=>ee.__proto__;Ne.t=function(Me,qe){if(1&qe&&(Me=this(Me)),8&qe)return Me;if("object"===typeof Me&&Me){if(4&qe&&Me.__esModule)return Me;if(16&qe&&"function"===typeof Me.then)return Me}var ye=Object.create(null);Ne.r(ye);var Ye={};ee=ee||[null,Pe({}),Pe([]),Pe(Pe)];for(var te=2&qe&&Me;"object"==typeof te&&!~ee.indexOf(te);te=Pe(te))Object.getOwnPropertyNames(te).forEach((ee=>Ye[ee]=()=>Me[ee]));return Ye.default=()=>Me,Ne.d(ye,Ye),ye}})(),Ne.d=(ee,Pe)=>{for(var Me in Pe)Ne.o(Pe,Me)&&!Ne.o(ee,Me)&&Object.defineProperty(ee,Me,{enumerable:!0,get:Pe[Me]})},Ne.o=(ee,Pe)=>Object.prototype.hasOwnProperty.call(ee,Pe),Ne.r=ee=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ee,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ee,"__esModule",{value:!0})};let Me=Date.now()-performance.now();function qe(){const ee=performance.now(),Pe=Date.now();return Math.abs(Pe-(ee+Me))>20&&(Me=Pe-ee),ee+Me}class ye{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(ee){const Pe=qe()-ee;(Pe<this.offsetMs||Pe-this.offsetMs>1e3)&&(this.offsetMs=Pe)}recordingMs(ee){return ee/1e3+this.offsetMs}}const Ye=[66,88,70,80];function te(ee){return 8+ee}function le(ee){const Pe=new Uint8Array(function(ee){return ee.reduce(((ee,Pe)=>ee+te(Pe.bytes.byteLength)),9)}(ee)),Ne=new DataView(Pe.buffer);Pe.set(Ye,0),Ne.setUint8(4,1),Ne.setUint32(5,ee.length,!0);let Me=9,qe=9+8*ee.length;for(const ye of ee)Ne.setUint32(Me,Math.max(0,Math.round(ye.offsetMs)),!0),Ne.setUint32(Me+4,ye.bytes.byteLength,!0),Pe.set(new Uint8Array(ye.bytes),qe),Me+=8,qe+=ye.bytes.byteLength;return Pe.buffer}const se=[...[.7,.6,.5,.42,.35].map((ee=>({width:640,quality:ee}))),{width:480,quality:.35},{width:360,quality:.35}],Qe=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function xe(){return new Re(se,28e3)}class Re{constructor(ee,Pe){this.steps=ee,this.targetBytes=Pe,this.index=0}get step(){return this.steps[this.index]}record(ee){ee>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):ee<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class Le{constructor(ee){this.post=ee,this.full=xe(),this.small=new Re(Qe,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(ee,Pe){if(this.due(ee.timestamp))try{this.start(me(ee,ee.displayWidth,ee.displayHeight,this.full.step.width),null,Pe)}catch(Ne){this.fail(Ne)}}offerEncoded(ee,Pe,Ne,Me){if(this.due(Ne))try{this.start(ee,Pe.slice(0),Me)}catch(qe){this.fail(qe)}}due(ee){return!(this.failed||this.encoding||ee-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=ee,!0)}start(ee,Pe,Ne){const Me=me(ee,ee.width,ee.height,this.small.step.width);this.encoding=!0,this.encode(ee,Pe,Me,Ne).finally((()=>{this.encoding=!1}))}async encode(ee,Pe,Ne,Me){try{const[qe,ye]=await Promise.all([null!==Pe&&void 0!==Pe?Pe:this.encodeFull(ee),Ne.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(ye.size);const Ye=ye.size<=8192?await ye.arrayBuffer():null;this.post({type:"still",bytes:qe,small:Ye,atMs:Me},null===Ye?[qe]:[qe,Ye])}catch(qe){this.fail(qe)}}async encodeFull(ee){const Pe=await ee.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(Pe.size),Pe.arrayBuffer()}fail(ee){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",ee)}}function me(ee,Pe,Ne,Me){const qe=Math.min(Me,Pe),ye=Math.max(1,Math.round(Ne*qe/Pe)),Ye=new OffscreenCanvas(qe,ye),te=Ye.getContext("2d");if(null===te)throw new Error("no 2D context");return te.drawImage(ee,0,0,qe,ye),Ye}class he{constructor(ee,Pe){this.plan=ee,this.post=Pe,this.ladder=xe(),this.clock=new ye,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new Le(Pe)}handleFrame(ee,Pe,Ne){if(this.clock.noteArrival(Pe/1e3),this.stopped||this.encoding||this.hidden)return void ee.close();const Me=this.clock.recordingMs(Pe),qe=this.pack,ye=null===qe||this.endsPack(qe,Me)?this.ladder.step.width:qe.maxWidth;let Ye;try{if(Ye=me(ee,ee.width,ee.height,ye),function(ee){const Pe=me(ee,ee.width,ee.height,16),Ne=Pe.getContext("2d");if(null===Ne)return!1;const{data:Me}=Ne.getImageData(0,0,Pe.width,Pe.height);for(let qe=0;qe<Me.length;qe+=4)if(0!==Me[qe]||0!==Me[qe+1]||0!==Me[qe+2])return!1;return!0}(Ye))return void(null!==qe&&this.endsPack(qe,Me)&&this.flush())}catch(te){return void this.fail(te)}finally{ee.close()}this.encoding=!0,this.encode(Ye,{atMs:Me,timestampUs:Pe,maxWidth:ye,generation:this.generation},Ne).finally((()=>{this.encoding=!1}))}setHidden(ee){this.hidden=ee,ee&&this.flush()}flush(){this.generation++;const ee=this.pack;if(this.pack=null,null===ee||0===ee.frames.length)return;const Pe=this.nextJournalId++,Ne=le(ee.frames);this.post({type:"videoSegmentOpened",journalId:Pe}),this.post({type:"videoPart",journalId:Pe,index:0,bytes:Ne,meta:{startMs:ee.startMs,endMs:ee.lastMs+ee.frameMs,width:ee.width,height:ee.height,codec:"jpeg"},completeUntilUs:ee.lastUs,completeUntilIndex:null},[Ne]),this.post({type:"videoSegmentClosed",journalId:Pe,parts:1})}endsPack(ee,Pe){return Pe-ee.startMs>=this.plan.segmentDurationMs||ee.frames.length>=this.plan.maxFrames}async encode(ee,Pe,Ne){try{const Me=await ee.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});Pe.maxWidth===this.ladder.step.width&&this.ladder.record(Me.size);const qe=await Me.arrayBuffer();if(this.stopped)return;null===Ne||this.hidden||Pe.generation!==this.generation?null===Ne&&null!==this.pack&&this.endsPack(this.pack,Pe.atMs)&&this.flush():this.add(qe,Pe,Ne,ee),this.still.offerEncoded(ee,qe,Pe.timestampUs,Pe.atMs)}catch(Me){this.fail(Me)}}add(ee,Pe,Ne,Me){var qe;let{atMs:ye,timestampUs:Ye,maxWidth:le}=Pe;const se=te(ee.byteLength),Qe=this.pack;if(null!==Qe&&(Qe.width!==Me.width||Qe.height!==Me.height||this.endsPack(Qe,ye)||Qe.bytes+se>this.plan.maxBytes)&&this.flush(),9+se>this.plan.maxBytes)return;const xe=null!==(qe=this.pack)&&void 0!==qe?qe:{startMs:ye,lastMs:ye,lastUs:Ye,frameMs:0,maxWidth:le,width:Me.width,height:Me.height,bytes:9,frames:[]};xe.frames.push({offsetMs:ye-xe.startMs,bytes:ee}),xe.bytes+=se,xe.lastMs=ye,xe.lastUs=Ye,xe.frameMs=1e3/Ne,this.pack=xe}fail(ee){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${ee instanceof Error?ee.message:String(ee)}`}))}}const ue="bloxdSessionReplayTails";const He=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function Xe(ee){return new Promise(((Pe,Ne)=>{ee.onsuccess=()=>{Pe(ee.result)},ee.onerror=()=>{Ne(ee.error)}}))}function de(ee){return new Promise(((Pe,Ne)=>{ee.oncomplete=()=>{Pe()},ee.onerror=()=>{Ne(ee.error)},ee.onabort=()=>{var Pe;Ne(null!==(Pe=ee.error)&&void 0!==Pe?Pe:new Error("IndexedDB transaction aborted"))}}))}function Ve(ee){return IDBKeyRange.bound([ee],[ee,[]])}function Fe(ee,Pe){return IDBKeyRange.bound([ee,Pe],[ee,Pe,[]])}class Se{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(ee){this.write(["recordings"],(Pe=>{Pe.objectStore("recordings").put(ee)}))}putVideoSequence(ee,Pe,Ne){this.write(["recordings","videoSequences"],(Me=>{Me.objectStore("recordings").put(ee),Me.objectStore("videoSequences").put({recordingId:ee.recordingId,segmentId:Pe,sequence:Ne})}))}appendVideo(ee,Pe){this.write(["videoHeaders","videoChunks"],(Ne=>{Ne.objectStore("videoHeaders").put(ee);const Me=Ne.objectStore("videoChunks");for(const ee of Pe)Me.put(ee)}))}putVideoProgress(ee,Pe){this.write(["videoProgress","videoChunks"],(Ne=>{if(Ne.objectStore("videoProgress").put(ee),Pe>0){const{recordingId:Me,segmentId:qe}=ee;Ne.objectStore("videoChunks").delete(IDBKeyRange.bound([Me,qe,0],[Me,qe,Pe],!1,!0))}}))}removeVideoChunks(ee,Pe){this.write(["videoChunks"],(Ne=>{Ne.objectStore("videoChunks").delete(Fe(ee,Pe))}))}removeVideo(ee,Pe){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(Ne=>{Ne.objectStore("videoHeaders").delete([ee,Pe]),Ne.objectStore("videoChunks").delete(Fe(ee,Pe)),Ne.objectStore("videoSequences").delete([ee,Pe]),Ne.objectStore("videoProgress").delete([ee,Pe])}))}putTelemetry(ee){this.write(["telemetry"],(Pe=>{Pe.objectStore("telemetry").put(ee)}))}removeTelemetry(ee,Pe){this.write(["telemetry"],(Ne=>{Ne.objectStore("telemetry").delete([ee,Pe])}))}putDom(ee){this.write(["dom"],(Pe=>{Pe.objectStore("dom").put(ee)}))}queueDom(ee,Pe,Ne){this.write(["recordings","dom","domTail"],(Me=>{Me.objectStore("recordings").put(ee),Me.objectStore("dom").put(Pe),Me.objectStore("domTail").delete(Fe(Pe.recordingId,Ne))}),(Me=>{console.warn(`Session replay couldn\'t journal page recording chunk ${Pe.sequence}; a closing tab may lose it.`,Me),this.write(["recordings","domTail"],(Me=>{Me.objectStore("recordings").put(ee),Me.objectStore("domTail").delete(Fe(Pe.recordingId,Ne))}))}))}putDomTail(ee){this.tailRecordings.add(ee.recordingId),this.write(["domTail"],(Pe=>{Pe.objectStore("domTail").put(ee)}))}removeDomTail(ee,Pe){this.write(["domTail"],(Ne=>{Ne.objectStore("domTail").delete(Fe(ee,Pe))}))}removeDom(ee,Pe){this.write(["dom"],(Ne=>{Ne.objectStore("dom").delete([ee,Pe])}))}putTimeline(ee){this.write(["timeline"],(Pe=>{Pe.objectStore("timeline").put(ee)}))}removeTimeline(ee,Pe){0!==Pe.length&&this.write(["timeline"],(Ne=>{const Me=Ne.objectStore("timeline");for(const qe of Pe)Me.delete([ee,qe])}))}async listRecordings(){const ee=await this.open();return await Xe(ee.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(ee){const Pe=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),Ne=Ve(ee.recordingId),Me=ee=>Xe(Pe.objectStore(ee).getAll(Ne)),[qe,ye,Ye,te,le,se,Qe,xe]=await Promise.all([Me("videoHeaders"),Me("videoChunks"),Me("videoSequences"),Me("videoProgress"),Me("telemetry"),Me("dom"),Me("domTail"),Me("timeline")]);return{recording:ee,telemetry:le,dom:se,domTails:Qe,timeline:xe,video:qe.map((ee=>{var Pe,Ne,Me;return{header:ee,sequence:null!==(Pe=null===(Ne=Ye.find((Pe=>Pe.segmentId===ee.segmentId)))||void 0===Ne?void 0:Ne.sequence)&&void 0!==Pe?Pe:null,progress:null!==(Me=te.find((Pe=>Pe.segmentId===ee.segmentId)))&&void 0!==Me?Me:null,chunks:ye.filter((Pe=>Pe.segmentId===ee.segmentId))}}))}}async deleteRecording(ee){const Pe=(await this.open()).transaction([...He],"readwrite");Pe.objectStore("recordings").delete(ee);for(const Ne of He.slice(1))Pe.objectStore(Ne).delete(Ve(ee));await de(Pe)}async forgetSent(ee,Pe){const Ne=(await this.open()).transaction([...He],"readwrite"),{recordingId:Me}=ee;Ne.objectStore("recordings").put(ee);for(const qe of Pe.videoSegmentIds)Ne.objectStore("videoHeaders").delete([Me,qe]),Ne.objectStore("videoChunks").delete(Fe(Me,qe)),Ne.objectStore("videoSequences").delete([Me,qe]),Ne.objectStore("videoProgress").delete([Me,qe]);for(const qe of Pe.telemetrySequences)Ne.objectStore("telemetry").delete([Me,qe]);for(const qe of Pe.domSequences)Ne.objectStore("dom").delete([Me,qe]);for(const qe of Pe.domTailChunks)Ne.objectStore("domTail").delete(Fe(Me,qe));for(const qe of Pe.timelineUuids)Ne.objectStore("timeline").delete([Me,qe]);await de(Ne)}write(ee,Pe){let Ne=arguments.length>2&&void 0!==arguments[2]?arguments[2]:ee=>{this.fail(ee)};if(this.failed)return;const Me=Me=>{try{var qe;const ye=Me.transaction(ee,"readwrite");Pe(ye),null===(qe=ye.commit)||void 0===qe||qe.call(ye),de(ye).catch(Ne)}catch(ye){Ne(ye)}};null===this.db?this.open().then(Me,(ee=>{this.fail(ee)})):Me(this.db)}fail(ee){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",ee),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const ee=ee=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",ee)};try{const Pe=this.db.transaction(["domTail"],"readwrite");for(const ee of this.tailRecordings)Pe.objectStore("domTail").delete(Ve(ee));de(Pe).catch(ee)}catch(Pe){ee(Pe)}}open(){return this.opening??=new Promise(((ee,Pe)=>{const Ne=indexedDB.open(ue,5);Ne.onupgradeneeded=ee=>{const Pe=Ne.result;ee.oldVersion<1&&(Pe.createObjectStore("recordings",{keyPath:"recordingId"}),Pe.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),Pe.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),Pe.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),Pe.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),ee.oldVersion<2&&Pe.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),ee.oldVersion<3&&Pe.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),ee.oldVersion<4&&Pe.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),Pe.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let Me=!1;Ne.onblocked=()=>{Me=!0,Pe(new Error("An older tab holds the upload journal at an earlier version"))},Ne.onsuccess=()=>{Me?Ne.result.close():(this.db=Ne.result,this.db.onversionchange=()=>{var ee;this.dropTails(),null===(ee=this.db)||void 0===ee||ee.close(),this.db=null,this.opening=null},ee(Ne.result))},Ne.onerror=()=>{Pe(Ne.error)}})),this.opening}}const Ze=.56,je=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:Ze},{fpsScale:.5,areaScale:Ze},{fpsScale:1/3,areaScale:Ze},{fpsScale:1/6,areaScale:Ze},{fpsScale:0,areaScale:Ze}];function Ke(ee,Pe){const{maxFps:Ne,maxMacroblocks:Me}=ee;return{maxFps:Math.max(Math.min(2,Ne),Math.round(Ne*Pe.fpsScale)),maxMacroblocks:Math.max(Math.min(510,Me),Math.floor(Me*Pe.areaScale))}}class ze{constructor(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:je.length-1;this.lowestLevel=ee,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return je[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(ee){this.firstSampleMs??=ee.nowMs;const Pe=null!==ee.pingMs&&ee.pingMs>300,Ne=ee.nowMs-this.firstSampleMs>=3e4;Ne&&(null!==ee.gameFps&&ee.gameFps<24||Pe)?this.gameStrugglingSinceMs??=ee.nowMs:this.gameStrugglingSinceMs=null,Ne&&ee.encoderBackpressureDrops>0?this.backpressureSinceMs??=ee.nowMs:this.backpressureSinceMs=null;const Me=null!==this.backpressureSinceMs&&ee.nowMs-this.backpressureSinceMs>=3e3,qe=Me||null!==this.gameStrugglingSinceMs&&ee.nowMs-this.gameStrugglingSinceMs>=1e4,ye=this.steppedDownForGameFps?45:24,Ye=0===ee.encoderBackpressureDrops&&!Pe&&(null===ee.gameFps||ee.gameFps>=ye);return qe?(this.healthySinceMs=null,this.level<this.lowestLevel&&ee.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=ee.nowMs,this.lastChangeReason=Me?"encoderBackpressure":Pe?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):Ye&&0!==this.level?(this.healthySinceMs??=ee.nowMs,ee.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=ee.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function We(ee,Pe){return ee.width===Pe.width&&ee.height===Pe.height}function ke(ee){return Math.max(2,2*Math.floor(ee/2))}function De(ee){return Math.ceil(ee.width/16)*Math.ceil(ee.height/16)}function Je(ee,Pe,Ne){const Me=ee.bitrate*De(Pe)/ee.maxMacroblocks;return Ne*Math.min(ee.bitrate,Math.max(ee.minBitrate,Me/Ne))}class ve{constructor(ee){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/ee}setMaxFps(ee){const Pe=1e3/ee;this.nextDueMs+=Pe-this.intervalMs,this.intervalMs=Pe}shouldKeep(ee){return!(ee<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=ee-this.nextDueMs>this.intervalMs?ee+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const pe=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],Ae=["variable","constant"],ne=["realtime","quality"],Ue=["quality","realtime"];class we{constructor(){this.canvas=null,this.context=null}scale(ee,Pe){if(ee.displayWidth===Pe.width&&ee.displayHeight===Pe.height)return ee;return this.contextFor(Pe).drawImage(ee,0,0,Pe.width,Pe.height),new VideoFrame(this.canvas,{timestamp:ee.timestamp,alpha:"discard"})}contextFor(ee){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(ee.width,ee.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===ee.width&&this.canvas.height===ee.height||(this.canvas.width=ee.width,this.canvas.height=ee.height),this.context}}function Ee(ee){if(!ee)throw new Error("Assertion failed.")}const Te=Math.PI/180,oe=(Math.PI,[1,0,0,0,1,0,0,0,1]),ge=ee=>{const Pe=ee*Te,Ne=Math.round(Math.cos(Pe)),Me=Math.round(Math.sin(Pe));return[Ne,Me,0,-Me,Ne,0,0,0,1]},Ge=(ee,Pe)=>[1,0,0,0,1,0,ee,Pe,1],re=(ee,Pe)=>{const Ne=new Array(9);for(let Me=0;Me<3;Me++)for(let qe=0;qe<3;qe++)Ne[3*Me+qe]=ee[3*Me]*Pe[qe]+ee[3*Me+1]*Pe[3+qe]+ee[3*Me+2]*Pe[6+qe];return Ne},Be=ee=>ee&&ee[ee.length-1],Ce=ee=>ee>=0&&ee<2**32,fe=ee=>{let Pe=0;for(;0===ee.readBits(1)&&Pe<32;)Pe++;if(Pe>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<Pe)-1+ee.readBits(Pe)},Ie=ee=>{const Pe=fe(ee);return 0===(1&Pe)?-(Pe>>1):Pe+1>>1},ie=ee=>ee.constructor===Uint8Array?ee:ArrayBuffer.isView(ee)?new Uint8Array(ee.buffer,ee.byteOffset,ee.byteLength):new Uint8Array(ee),Oe=ee=>ee.constructor===DataView?ee:ArrayBuffer.isView(ee)?new DataView(ee.buffer,ee.byteOffset,ee.byteLength):new DataView(ee),ce="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const Pe=new Uint8Array(3*ee.length);let Ne=0;for(let Me=0;Me<ee.length;Me++){let qe=ee.charCodeAt(Me);if(qe<128)Pe[Ne++]=qe;else if(qe<2048)Pe[Ne++]=192|qe>>6,Pe[Ne++]=128|63&qe;else if(qe<55296||qe>57343)Pe[Ne++]=224|qe>>12,Pe[Ne++]=128|qe>>6&63,Pe[Ne++]=128|63&qe;else{const ye=Me+1<ee.length?ee.charCodeAt(Me+1):0;qe<56320&&ye>=56320&&ye<=57343?(qe=65536+(qe-55296<<10)+(ye-56320),Me++,Pe[Ne++]=240|qe>>18,Pe[Ne++]=128|qe>>12&63,Pe[Ne++]=128|qe>>6&63,Pe[Ne++]=128|63&qe):(Pe[Ne++]=239,Pe[Ne++]=191,Pe[Ne++]=189)}}return Pe.slice(0,Ne)}},ae=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new ce),be={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},eP={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},PP={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},NP=ee=>!ee||null==ee.primaries&&null==ee.transfer&&null==ee.matrix&&null==ee.fullRange,MP=ee=>ee instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&ee instanceof SharedArrayBuffer||ArrayBuffer.isView(ee);class qP{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let ee;const Pe=new Promise((Pe=>{let Ne=!1;ee=()=>{Ne||(Pe(),this.pending--,Ne=!0)}})),Ne=this.currentPromise;return this.currentPromise=Pe,this.pending++,await Ne,ee}}const yP=()=>{let ee,Pe;return{promise:new Promise(((Ne,Me)=>{ee=Ne,Pe=Me})),resolve:ee,reject:Pe}},YP=ee=>{throw new Error(`Unexpected value: ${ee}`)},tP=(ee,Pe,Ne,Me)=>{Ne>>>=0,Ne&=16777215,Me?(ee.setUint8(Pe,255&Ne),ee.setUint8(Pe+1,Ne>>>8&255),ee.setUint8(Pe+2,Ne>>>16&255)):(ee.setUint8(Pe,Ne>>>16&255),ee.setUint8(Pe+1,Ne>>>8&255),ee.setUint8(Pe+2,255&Ne))},lP="und",sP=ee=>{let Pe=0;for(;0!==ee;)ee&=ee-1,Pe++;return Pe},QP=/^[a-z]{3}$/,xP=1e6*(1+Number.EPSILON);const RP=(async()=>{})().constructor,LP=ee=>ee instanceof RP||ee instanceof Promise||"function"===typeof ee?.then,mP=function*(ee){for(const Pe in ee){const Ne=ee[Pe];void 0!==Ne&&(yield{key:Pe,value:Ne})}},hP=ee=>"number"===typeof ee&&!Number.isNaN(ee),uP=ee=>{Ee(Number.isInteger(ee.num)),Ee(Number.isInteger(ee.den)),Ee(0!==ee.den);let Pe=Math.abs(ee.num),Ne=Math.abs(ee.den);for(;0!==Ne;){const ee=Pe%Ne;Pe=Ne,Ne=ee}const Me=Pe||1;return{num:ee.num/Me,den:ee.den/Me}};new Map,new Map;const HP=ee=>Array.isArray(ee)?ee:[ee];class XP{constructor(){this._listeners=new Map}on(ee,Pe,Ne){this._listeners.has(ee)||this._listeners.set(ee,new Set);const Me={Ex:Pe,once:Ne?.once??!1};return this._listeners.get(ee).add(Me),()=>{this._listeners.get(ee)?.delete(Me)}}_emit(){for(var ee=arguments.length,Pe=new Array(ee),Ne=0;Ne<ee;Ne++)Pe[Ne]=arguments[Ne];const[Me,qe]=Pe,ye=this._listeners.get(Me);if(ye)for(const te of ye){try{te.Ex(qe)}catch(Ye){console.error(Ye)}te.once&&ye.delete(te)}}}const dP=ee=>null!==ee&&"object"===typeof ee&&Object.getPrototypeOf(ee)===Object.prototype&&Object.values(ee).every((ee=>"string"===typeof ee));class VP{constructor(ee,Pe){if(this.data=ee,this.mimeType=Pe,!(ee instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof Pe)throw new TypeError("mimeType must be a string.")}}class FP{constructor(ee,Pe,Ne,Me){if(this.data=ee,this.mimeType=Pe,this.name=Ne,this.description=Me,!(ee instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==Pe&&"string"!==typeof Pe)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==Ne&&"string"!==typeof Ne)throw new TypeError("name, when provided, must be a string.");if(void 0!==Me&&"string"!==typeof Me)throw new TypeError("description, when provided, must be a string.")}}class SP{constructor(ee){this.bytes=ee,this.pos=0}seekToByte(ee){this.pos=8*ee}readBit(){const ee=Math.floor(this.pos/8),Pe=this.bytes[ee]??0,Ne=7-(7&this.pos),Me=(Pe&1<<Ne)>>Ne;return this.pos++,Me}readBits(ee){if(1===ee)return this.readBit();let Pe=0;for(let Ne=0;Ne<ee;Ne++)Pe<<=1,Pe|=this.readBit();return Pe}writeBits(ee,Pe){const Ne=this.pos+ee;for(let Me=this.pos;Me<Ne;Me++){const ee=Math.floor(Me/8);let qe=this.bytes[ee];const ye=7-(7&Me);qe&=~(1<<ye),qe|=(Pe&1<<Ne-Me-1)>>Ne-Me-1<<ye,this.bytes[ee]=qe}this.pos=Ne}copyBits(ee,Pe){let Ne=0;for(;Ne<ee-7;Ne+=8)this.writeBits(8,Pe.readBits(8));const Me=ee-Ne;Me>0&&this.writeBits(Me,Pe.readBits(Me))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const ee=this.pos/8,Pe=this.bytes[ee]??0;return this.pos+=8,Pe}skipBits(ee){this.pos+=ee}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const ee=new SP(this.bytes);return ee.pos=this.pos,ee}}const ZP=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],jP=[-1,1,2,3,4,5,6,8],KP=ee=>{const Pe=5===ee.objectType||29===ee.objectType,Ne=29===ee.objectType,Me=Pe?ee.outputSampleRate/2:ee.outputSampleRate,qe=Ne?1:ee.outputNumberOfChannels,ye=jP.indexOf(qe);if(-1===ye)throw new TypeError(`Unsupported number of channels: ${ee.outputNumberOfChannels}`);let Ye=16;ee.objectType>=32&&(Ye+=6),15===kP(Me)&&(Ye+=24),Pe&&(Ye+=9,15===kP(ee.outputSampleRate)&&(Ye+=24));const te=Math.ceil(Ye/8),le=new Uint8Array(te),se=new SP(le);return zP(se,ee.objectType),WP(se,Me),se.writeBits(4,ye),Pe&&(WP(se,ee.outputSampleRate),zP(se,2)),se.writeBits(3,0),le},zP=(ee,Pe)=>{Pe<32?ee.writeBits(5,Pe):(ee.writeBits(5,31),ee.writeBits(6,Pe-32))},WP=(ee,Pe)=>{const Ne=kP(Pe);ee.writeBits(4,Ne),15===Ne&&ee.writeBits(24,Pe)},kP=ee=>{const Pe=ZP.indexOf(ee);return-1===Pe?15:Pe};var DP;!function(ee){ee[ee.Silent=0]="Silent",ee[ee.Errors=1]="Errors",ee[ee.Warnings=2]="Warnings",ee[ee.Info=3]="Info"}(DP||(DP={}));class JP{constructor(){}static get level(){return JP._level}static set level(ee){if(ee!==DP.Silent&&ee!==DP.Errors&&ee!==DP.Warnings&&ee!==DP.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");JP._level=ee}static get _emitter(){return JP._emitterInstance??=new XP}static on(ee,Pe,Ne){return JP._emitter.on(ee,Pe,Ne)}static _error(){for(var ee=arguments.length,Pe=new Array(ee),Ne=0;Ne<ee;Ne++)Pe[Ne]=arguments[Ne];JP._emitter._emit("error",Pe),JP._level>=DP.Errors&&console.error(...Pe)}static _warn(){for(var ee=arguments.length,Pe=new Array(ee),Ne=0;Ne<ee;Ne++)Pe[Ne]=arguments[Ne];JP._emitter._emit("warn",Pe),JP._level>=DP.Warnings&&console.warn(...Pe)}static _info(){for(var ee=arguments.length,Pe=new Array(ee),Ne=0;Ne<ee;Ne++)Pe[Ne]=arguments[Ne];JP._emitter._emit("info",Pe),JP._level>=DP.Info&&console.info(...Pe)}}JP._level=DP.Info,JP._emitterInstance=null;const vP=[48e3,44100,32e3],pP=[24e3,22050,16e3],AP="Mediabunny v1.61.3";var nP,UP;!function(ee){ee[ee.NON_IDR_SLICE=1]="NON_IDR_SLICE",ee[ee.SLICE_DPA=2]="SLICE_DPA",ee[ee.SLICE_DPB=3]="SLICE_DPB",ee[ee.SLICE_DPC=4]="SLICE_DPC",ee[ee.IDR=5]="IDR",ee[ee.SEI=6]="SEI",ee[ee.SPS=7]="SPS",ee[ee.PPS=8]="PPS",ee[ee.AUD=9]="AUD",ee[ee.SPS_EXT=13]="SPS_EXT"}(nP||(nP={})),function(ee){ee[ee.RASL_N=8]="RASL_N",ee[ee.RASL_R=9]="RASL_R",ee[ee.BLA_W_LP=16]="BLA_W_LP",ee[ee.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",ee[ee.VPS_NUT=32]="VPS_NUT",ee[ee.SPS_NUT=33]="SPS_NUT",ee[ee.PPS_NUT=34]="PPS_NUT",ee[ee.AUD_NUT=35]="AUD_NUT",ee[ee.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",ee[ee.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(UP||(UP={}));const wP=function*(ee){let Pe=0,Ne=-1;for(;Pe<ee.length-2;){const Me=ee.indexOf(0,Pe);if(-1===Me||Me>=ee.length-2)break;Pe=Me;let qe=0;Pe+3<ee.length&&0===ee[Pe+1]&&0===ee[Pe+2]&&1===ee[Pe+3]?qe=4:0===ee[Pe+1]&&1===ee[Pe+2]&&(qe=3),0!==qe?(-1!==Ne&&Pe>Ne&&(yield{offset:Ne,length:Pe-Ne}),Ne=Pe+qe,Pe=Ne):Pe++}-1!==Ne&&Ne<ee.length&&(yield{offset:Ne,length:ee.length-Ne})},EP=ee=>31&ee,TP=ee=>{const Pe=[],Ne=ee.length;for(let Me=0;Me<Ne;Me++)Me+2<Ne&&0===ee[Me]&&0===ee[Me+1]&&3===ee[Me+2]?(Pe.push(0,0),Me+=2):Pe.push(ee[Me]);return new Uint8Array(Pe)},oP=(new Uint8Array([0,0,0,1]),(ee,Pe)=>{const Ne=ee.reduce(((ee,Ne)=>ee+Pe+Ne.byteLength),0),Me=new Uint8Array(Ne);let qe=0;for(const ye of ee){const ee=new DataView(Me.buffer,Me.byteOffset,Me.byteLength);switch(Pe){case 1:ee.setUint8(qe,ye.byteLength);break;case 2:ee.setUint16(qe,ye.byteLength,!1);break;case 3:tP(ee,qe,ye.byteLength,!1);break;case 4:ee.setUint32(qe,ye.byteLength,!1)}qe+=Pe,Me.set(ye,qe),qe+=ye.byteLength}return Me}),gP=ee=>{try{const Pe=[],Ne=[],Me=[];for(const te of wP(ee)){const qe=ee.subarray(te.offset,te.offset+te.length),ye=EP(qe[0]);ye===nP.SPS?Pe.push(qe):ye===nP.PPS?Ne.push(qe):ye===nP.SPS_EXT&&Me.push(qe)}if(0===Pe.length)return null;if(0===Ne.length)return null;const qe=Pe[0],ye=rP(qe);Ee(null!==ye);const Ye=100===ye.profileIdc||110===ye.profileIdc||122===ye.profileIdc||144===ye.profileIdc;return{configurationVersion:1,avcProfileIndication:ye.profileIdc,profileCompatibility:ye.constraintFlags,avcLevelIndication:ye.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:Pe,pictureParameterSets:Ne,chromaFormat:Ye?ye.chromaFormatIdc:null,bitDepthLumaMinus8:Ye?ye.bitDepthLumaMinus8:null,bitDepthChromaMinus8:Ye?ye.bitDepthChromaMinus8:null,sequenceParameterSetExt:Ye?Me:null}}catch(Pe){return JP._error("Error building AVC Decoder Configuration Record:",Pe),null}},GP={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},rP=ee=>{try{const Pe=TP(ee),Ne=new SP(Pe);Ne.skipBits(1),Ne.skipBits(2);if(7!==Ne.readBits(5))return null;const Me=Ne.readAlignedByte(),qe=Ne.readAlignedByte(),ye=Ne.readAlignedByte();fe(Ne);let Ye=1,te=0,le=0,se=0;if(100===Me||110===Me||122===Me||244===Me||44===Me||83===Me||86===Me||118===Me||128===Me){Ye=fe(Ne),3===Ye&&(se=Ne.readBits(1)),te=fe(Ne),le=fe(Ne),Ne.skipBits(1);if(Ne.readBits(1))for(let ee=0;ee<(3!==Ye?8:12);ee++){if(Ne.readBits(1)){const Pe=ee<6?16:64;let Me=8,qe=8;for(let ee=0;ee<Pe;ee++){if(0!==qe){qe=(Me+Ie(Ne)+256)%256}Me=0===qe?Me:qe}}}}fe(Ne);const Qe=fe(Ne);if(0===Qe)fe(Ne);else if(1===Qe){Ne.skipBits(1),Ie(Ne),Ie(Ne);const ee=fe(Ne);for(let Pe=0;Pe<ee;Pe++)Ie(Ne)}fe(Ne),Ne.skipBits(1);const xe=fe(Ne),Re=fe(Ne),Le=16*(xe+1),me=16*(Re+1);let he=Le,ue=me;const He=Ne.readBits(1);He||Ne.skipBits(1),Ne.skipBits(1);if(Ne.readBits(1)){const ee=fe(Ne),Pe=fe(Ne),Me=fe(Ne),qe=fe(Ne);let ye,te;if(0===(0===se?Ye:0))ye=1,te=2-He;else{ye=3===Ye?1:2,te=(1===Ye?2:1)*(2-He)}he-=ye*(ee+Pe),ue-=te*(Me+qe)}let Xe=2,de=2,Ve=2,Fe=0,Se={num:1,den:1},Ze=null,je=null,Ke=null,ze=null;const We=Ne.pos;if(Ne.readBits(1)){if(Ne.readBits(1)){const ee=Ne.readBits(8);if(255===ee)Se={num:Ne.readBits(16),den:Ne.readBits(16)};else{const Pe=GP[ee];Pe&&(Se=Pe)}}Ne.readBits(1)&&Ne.skipBits(1);if(Ne.readBits(1)){Ne.skipBits(3),Fe=Ne.readBits(1);Ne.readBits(1)&&(Xe=Ne.readBits(8),de=Ne.readBits(8),Ve=Ne.readBits(8))}Ne.readBits(1)&&(fe(Ne),fe(Ne));Ne.readBits(1)&&(Ne.skipBits(32),Ne.skipBits(32),Ne.skipBits(1));const ee=Ne.readBits(1);ee&&BP(Ne);const Pe=Ne.readBits(1);Pe&&BP(Ne),(ee||Pe)&&Ne.skipBits(1),Ne.skipBits(1),Ke=Ne.pos,ze=Ne.readBits(1),ze&&(Ne.skipBits(1),fe(Ne),fe(Ne),fe(Ne),fe(Ne),Ze=fe(Ne),je=fe(Ne))}if(null===Ze){Ee(null===je);if(44!==Me&&86!==Me&&100!==Me&&110!==Me&&122!==Me&&244!==Me||!(16&qe)){const ee=xe+1,Pe=(2-He)*(Re+1),Ne=SN.find((ee=>ee.level>=ye))??Be(SN),Me=Math.min(Math.floor(Ne.maxDpbMbs/(ee*Pe)),16);Ze=Me,je=Me}else Ze=0,je=0}return Ee(null!==je),{emulationUnpreventedBytes:Pe,profileIdc:Me,constraintFlags:qe,levelIdc:ye,frameMbsOnlyFlag:He,chromaFormatIdc:Ye,bitDepthLumaMinus8:te,bitDepthChromaMinus8:le,codedWidth:Le,codedHeight:me,displayWidth:he,displayHeight:ue,pixelAspectRatio:Se,colourPrimaries:Xe,matrixCoefficients:Ve,transferCharacteristics:de,fullRangeFlag:Fe,numReorderFrames:Ze,maxDecFrameBuffering:je,vuiParametersFlagBitOffset:We,bitstreamRestrictionFlagBitOffset:Ke,bitstreamRestrictionFlag:ze}}catch(Pe){return JP._error("Error parsing AVC SPS:",Pe),null}},BP=ee=>{const Pe=fe(ee);ee.skipBits(4),ee.skipBits(4);for(let Ne=0;Ne<=Pe;Ne++)fe(ee),fe(ee),ee.skipBits(1);ee.skipBits(5),ee.skipBits(5),ee.skipBits(5),ee.skipBits(5)},CP=ee=>ee>>1&63,fP=ee=>{try{const Pe=[],Ne=[],Me=[],qe=[];for(const le of wP(ee)){const ye=ee.subarray(le.offset,le.offset+le.length),Ye=CP(ye[0]);Ye===UP.VPS_NUT?Pe.push(ye):Ye===UP.SPS_NUT?Ne.push(ye):Ye===UP.PPS_NUT?Me.push(ye):Ye!==UP.PREFIX_SEI_NUT&&Ye!==UP.SUFFIX_SEI_NUT||qe.push(ye)}if(0===Ne.length||0===Me.length)return null;const ye=(ee=>{try{const Pe=new SP(TP(ee));Pe.skipBits(16),Pe.readBits(4);const Ne=Pe.readBits(3),Me=Pe.readBits(1),{general_profile_space:qe,general_tier_flag:ye,general_profile_idc:Ye,general_profile_compatibility_flags:te,general_constraint_indicator_flags:le,general_level_idc:se}=IP(Pe,Ne);fe(Pe);const Qe=fe(Pe);let xe=0;3===Qe&&(xe=Pe.readBits(1));const Re=fe(Pe),Le=fe(Pe);let me=Re,he=Le;if(Pe.readBits(1)){const ee=fe(Pe),Ne=fe(Pe),Me=fe(Pe),qe=fe(Pe);let ye=1,Ye=1;const te=0===xe?Qe:0;1===te?(ye=2,Ye=2):2===te&&(ye=2,Ye=1),me-=(ee+Ne)*ye,he-=(Me+qe)*Ye}const ue=fe(Pe),He=fe(Pe);fe(Pe);const Xe=Pe.readBits(1);let de=0;for(let ee=Xe?0:Ne;ee<=Ne;ee++)fe(Pe),de=fe(Pe),fe(Pe);fe(Pe),fe(Pe),fe(Pe),fe(Pe),fe(Pe),fe(Pe),Pe.readBits(1)&&Pe.readBits(1)&&iP(Pe),Pe.skipBits(1),Pe.skipBits(1),Pe.readBits(1)&&(Pe.skipBits(4),Pe.skipBits(4),fe(Pe),fe(Pe),Pe.skipBits(1));const Ve=fe(Pe);if(OP(Pe,Ve),Pe.readBits(1)){const ee=fe(Pe);for(let Ne=0;Ne<ee;Ne++)fe(Pe),Pe.skipBits(1)}Pe.skipBits(1),Pe.skipBits(1);let Fe=2,Se=2,Ze=2,je=0,Ke=0,ze={num:1,den:1};if(Pe.readBits(1)){const ee=aP(Pe,Ne);ze=ee.pixelAspectRatio,Fe=ee.colourPrimaries,Se=ee.transferCharacteristics,Ze=ee.matrixCoefficients,je=ee.fullRangeFlag,Ke=ee.minSpatialSegmentationIdc}return{displayWidth:me,displayHeight:he,pixelAspectRatio:ze,colourPrimaries:Fe,transferCharacteristics:Se,matrixCoefficients:Ze,fullRangeFlag:je,maxDecFrameBuffering:de+1,spsMaxSubLayersMinus1:Ne,spsTemporalIdNestingFlag:Me,generalProfileSpace:qe,generalTierFlag:ye,generalProfileIdc:Ye,generalProfileCompatibilityFlags:te,generalConstraintIndicatorFlags:le,generalLevelIdc:se,chromaFormatIdc:Qe,bitDepthLumaMinus8:ue,bitDepthChromaMinus8:He,minSpatialSegmentationIdc:Ke}}catch(Pe){return JP._error("Error parsing HEVC SPS:",Pe),null}})(Ne[0]);if(!ye)return null;let Ye=0;if(Me.length>0){const ee=Me[0],Pe=new SP(TP(ee));Pe.skipBits(16),fe(Pe),fe(Pe),Pe.skipBits(1),Pe.skipBits(1),Pe.skipBits(3),Pe.skipBits(1),Pe.skipBits(1),fe(Pe),fe(Pe),Ie(Pe),Pe.skipBits(1),Pe.skipBits(1),Pe.readBits(1)&&fe(Pe),Ie(Pe),Ie(Pe),Pe.skipBits(1),Pe.skipBits(1),Pe.skipBits(1),Pe.skipBits(1);const Ne=Pe.readBits(1),qe=Pe.readBits(1);Ye=Ne||qe?Ne&&!qe?2:!Ne&&qe?3:0:0}const te=[...Pe.length?[{arrayCompleteness:1,nalUnitType:UP.VPS_NUT,nalUnits:Pe}]:[],...Ne.length?[{arrayCompleteness:1,nalUnitType:UP.SPS_NUT,nalUnits:Ne}]:[],...Me.length?[{arrayCompleteness:1,nalUnitType:UP.PPS_NUT,nalUnits:Me}]:[],...qe.length?[{arrayCompleteness:1,nalUnitType:CP(qe[0][0]),nalUnits:qe}]:[]];return{configurationVersion:1,generalProfileSpace:ye.generalProfileSpace,generalTierFlag:ye.generalTierFlag,generalProfileIdc:ye.generalProfileIdc,generalProfileCompatibilityFlags:ye.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:ye.generalConstraintIndicatorFlags,generalLevelIdc:ye.generalLevelIdc,minSpatialSegmentationIdc:ye.minSpatialSegmentationIdc,parallelismType:Ye,chromaFormatIdc:ye.chromaFormatIdc,bitDepthLumaMinus8:ye.bitDepthLumaMinus8,bitDepthChromaMinus8:ye.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:ye.spsMaxSubLayersMinus1+1,temporalIdNested:ye.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:te}}catch(Pe){return JP._error("Error building HEVC Decoder Configuration Record:",Pe),null}},IP=(ee,Pe)=>{const Ne=ee.readBits(2),Me=ee.readBits(1),qe=ee.readBits(5);let ye=0;for(let Qe=0;Qe<32;Qe++)ye=ye<<1|ee.readBits(1);const Ye=new Uint8Array(6);for(let Qe=0;Qe<6;Qe++)Ye[Qe]=ee.readBits(8);const te=ee.readBits(8),le=[],se=[];for(let Qe=0;Qe<Pe;Qe++)le.push(ee.readBits(1)),se.push(ee.readBits(1));if(Pe>0)for(let Qe=Pe;Qe<8;Qe++)ee.skipBits(2);for(let Qe=0;Qe<Pe;Qe++)le[Qe]&&ee.skipBits(88),se[Qe]&&ee.skipBits(8);return{general_profile_space:Ne,general_tier_flag:Me,general_profile_idc:qe,general_profile_compatibility_flags:ye,general_constraint_indicator_flags:Ye,general_level_idc:te}},iP=ee=>{for(let Pe=0;Pe<4;Pe++)for(let Ne=0;Ne<(3===Pe?2:6);Ne++){if(ee.readBits(1)){const Ne=Math.min(64,1<<4+(Pe<<1));Pe>1&&Ie(ee);for(let Pe=0;Pe<Ne;Pe++)Ie(ee)}else fe(ee)}},OP=(ee,Pe)=>{const Ne=[];for(let Me=0;Me<Pe;Me++)Ne[Me]=cP(ee,Me,Pe,Ne)},cP=(ee,Pe,Ne,Me)=>{let qe=0,ye=0,Ye=0;if(0!==Pe&&(ye=ee.readBits(1)),ye){if(Pe===Ne){Ye=Pe-(fe(ee)+1)}else Ye=Pe-1;ee.readBits(1),fe(ee);const ye=Me[Ye]??0;for(let Pe=0;Pe<=ye;Pe++){ee.readBits(1)||ee.readBits(1)}qe=Me[Ye]}else{const Pe=fe(ee),Ne=fe(ee);for(let Me=0;Me<Pe;Me++)fe(ee),ee.readBits(1);for(let Me=0;Me<Ne;Me++)fe(ee),ee.readBits(1);qe=Pe+Ne}return qe},aP=(ee,Pe)=>{let Ne=2,Me=2,qe=2,ye=0,Ye=0,te={num:1,den:1};if(ee.readBits(1)){const Pe=ee.readBits(8);if(255===Pe)te={num:ee.readBits(16),den:ee.readBits(16)};else{const ee=GP[Pe];ee&&(te=ee)}}return ee.readBits(1)&&ee.readBits(1),ee.readBits(1)&&(ee.readBits(3),ye=ee.readBits(1),ee.readBits(1)&&(Ne=ee.readBits(8),Me=ee.readBits(8),qe=ee.readBits(8))),ee.readBits(1)&&(fe(ee),fe(ee)),ee.readBits(1),ee.readBits(1),ee.readBits(1),ee.readBits(1)&&(fe(ee),fe(ee),fe(ee),fe(ee)),ee.readBits(1)&&(ee.readBits(32),ee.readBits(32),ee.readBits(1)&&fe(ee),ee.readBits(1)&&bP(ee,!0,Pe)),ee.readBits(1)&&(ee.readBits(1),ee.readBits(1),ee.readBits(1),Ye=fe(ee),fe(ee),fe(ee),fe(ee),fe(ee)),{pixelAspectRatio:te,colourPrimaries:Ne,transferCharacteristics:Me,matrixCoefficients:qe,fullRangeFlag:ye,minSpatialSegmentationIdc:Ye}},bP=(ee,Pe,Ne)=>{let Me=!1,qe=!1,ye=!1;Pe&&(Me=1===ee.readBits(1),qe=1===ee.readBits(1),(Me||qe)&&(ye=1===ee.readBits(1),ye&&(ee.readBits(8),ee.readBits(5),ee.readBits(1),ee.readBits(5)),ee.readBits(4),ee.readBits(4),ye&&ee.readBits(4),ee.readBits(5),ee.readBits(5),ee.readBits(5)));for(let Ye=0;Ye<=Ne;Ye++){let Pe=!0;1===ee.readBits(1)||(Pe=1===ee.readBits(1));let Ne=!1;Pe?fe(ee):Ne=1===ee.readBits(1);let Ye=1;if(!Ne){Ye=fe(ee)+1}Me&&eN(ee,Ye,ye),qe&&eN(ee,Ye,ye)}},eN=(ee,Pe,Ne)=>{for(let Me=0;Me<Pe;Me++)fe(ee),fe(ee),Ne&&(fe(ee),fe(ee)),ee.readBits(1)};var PN;!function(ee){ee[ee.audAllowed=0]="audAllowed",ee[ee.beforeFirstVcl=1]="beforeFirstVcl",ee[ee.afterFirstVcl=2]="afterFirstVcl",ee[ee.eoBitstreamAllowed=3]="eoBitstreamAllowed",ee[ee.noMoreDataAllowed=4]="noMoreDataAllowed"}(PN||(PN={}));const NN=ee=>{const Pe=Oe(ee),Ne=Pe.getUint8(9),Me=Pe.getUint16(10,!0),qe=Pe.getUint32(12,!0),ye=Pe.getInt16(16,!0),Ye=Pe.getUint8(18);let te=null;return Ye&&(te=ee.subarray(19,21+Ne)),{outputChannelCount:Ne,preSkip:Me,inputSampleRate:qe,outputGain:ye,channelMappingFamily:Ye,channelMappingTable:te}};var MN;!function(ee){ee[ee.STREAMINFO=0]="STREAMINFO",ee[ee.VORBIS_COMMENT=4]="VORBIS_COMMENT",ee[ee.PICTURE=6]="PICTURE"}(MN||(MN={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const qN=[1,2,3,6],yN=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],YN=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],tN=[16,16,20,20,0,24,24,0],lN=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],sN=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],QN=[32e3,44100,48e3,0],xN=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],RN=[512,1024,2048,4096],LN=ee=>{const Pe=mN(ee),Ne=Oe(ee);let Me=Pe?4*Math.ceil(Pe.frameSize/4):0,qe=null;for(;Me+4<=ee.length&&1683496997===Ne.getUint32(Me);){const Pe=hN(ee.subarray(Me));if(!Pe)break;qe??=Pe,Me+=Pe.frameSize}if(Pe)return{frameSize:qe?Me:Pe.frameSize,sampleRate:Pe.sampleRate,numberOfChannels:Pe.numberOfChannels,sampleCount:Pe.sampleCount,channelLayout:Pe.channelLayout,pcmResolution:Pe.pcmResolution,bitRate:Pe.bitRate,core:Pe,hasExtensions:null!==qe};if(!qe?.asset)return null;const{asset:ye}=qe;return{frameSize:Me,sampleRate:ye.sampleRate,numberOfChannels:ye.numberOfChannels,sampleCount:ye.sampleCount,channelLayout:ye.channelLayout,pcmResolution:ye.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},mN=ee=>{if(ee.length<18)return null;if(127!==ee[0]||254!==ee[1]||128!==ee[2]||1!==ee[3])return null;const Pe=new SP(ee);if(Pe.skipBits(32),Pe.skipBits(1),31!==Pe.readBits(5))return null;const Ne=Pe.readBits(1),Me=Pe.readBits(7)+1;if(Me%8!==0)return null;const qe=Pe.readBits(14)+1;if(qe<96)return null;const ye=Pe.readBits(6);if(ye>=lN.length)return null;const Ye=yN[Pe.readBits(4)];if(0===Ye)return null;const te=YN[Pe.readBits(5)];if(0!==Pe.readBits(1))return null;Pe.skipBits(4),Pe.skipBits(5);const le=Pe.readBits(2);if(3===le)return null;Pe.skipBits(1),Ne&&Pe.skipBits(16),Pe.skipBits(7);const se=tN[Pe.readBits(3)];if(0===se)return null;const Qe=0!==le;return{frameSize:qe,sampleRate:Ye,numberOfChannels:lN[ye]+(Qe?1:0),sampleCount:32*Me,channelLayout:sN[ye]|(Qe?8:0),amode:ye,lfePresent:Qe,bitRate:te,pcmResolution:se}},hN=ee=>{if(ee.length<10)return null;if(100!==ee[0]||88!==ee[1]||32!==ee[2]||37!==ee[3])return null;const Pe=new SP(ee);Pe.skipBits(32),Pe.skipBits(8);const Ne=Pe.readBits(2),Me=Pe.readBits(1),qe=8+4*Me,ye=16+4*Me;Pe.skipBits(qe);const Ye=Pe.readBits(ye)+1,te={frameSize:Ye,asset:null};if(!Pe.readBits(1))return te;const le=QN[Pe.readBits(2)],se=512*(Pe.readBits(3)+1);Pe.readBits(1)&&Pe.skipBits(36);const Qe=Pe.readBits(3)+1,xe=Pe.readBits(3)+1,Re=[];for(let He=0;He<Qe;He++)Re.push(Pe.readBits(Ne+1));for(const He of Re)Pe.skipBits(8*sP(He));if(Pe.readBits(1)){Pe.skipBits(2);const ee=Pe.readBits(2)+1<<2,Ne=Pe.readBits(2)+1;Pe.skipBits(Ne*ee)}for(let He=0;He<xe;He++)Pe.skipBits(ye);Pe.skipBits(9),Pe.skipBits(3),Pe.readBits(1)&&Pe.skipBits(4),Pe.readBits(1)&&Pe.skipBits(24),Pe.readBits(1)&&Pe.skipBits(8*(Pe.readBits(10)+1));const Le=Pe.readBits(5)+1,me=xN[Pe.readBits(4)],he=Pe.readBits(8)+1;let ue=0;if(Pe.readBits(1)&&(he>2&&Pe.skipBits(1),he>6&&Pe.skipBits(1),Pe.readBits(1))){const ee=Pe.readBits(2)+1<<2;ue=Pe.readBits(ee)}return 0===le||Pe.getBitsLeft()<0?te:{frameSize:Ye,asset:{sampleRate:me,numberOfChannels:he,sampleCount:Math.round(se*me/le),channelLayout:ue,pcmResolution:Le}}},uN=ee=>{const Pe=new Uint8Array(20),Ne=Oe(Pe);Ne.setUint32(0,ee.sampleRate),Ne.setUint32(4,ee.bitRate),Ne.setUint32(8,ee.bitRate),Pe[12]=ee.pcmResolution;const Me=ee.core&&!ee.hasExtensions?1:0,qe=new SP(Pe);return qe.seekToByte(13),qe.writeBits(2,Math.max(RN.indexOf(ee.sampleCount),0)),qe.writeBits(5,Me),qe.writeBits(1,ee.core?.lfePresent?1:0),qe.writeBits(6,ee.core?.amode??0),qe.writeBits(14,ee.core?ee.core.frameSize-1:0),qe.writeBits(1,0),qe.writeBits(3,0),qe.writeBits(16,ee.channelLayout),qe.writeBits(1,0),qe.writeBits(1,0),qe.writeBits(1,0),qe.writeBits(5,0),Pe},HN=["avc","hevc","vp9","av1","vp8","prores"],XN=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],dN=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],VN=[...dN,...XN],FN=["webvtt"],SN=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],ZN=["ap4x","ap4h","apch","apcn","apcs","apco"],jN=["dtsc","dtsh","dtsl","dtse"],KN=ee=>{const Pe=ee.split("."),Ne=Number(Pe[1]),Me=Pe[2],qe=(Ne<<5)+Number(Me.slice(0,-1)),ye="H"===Me.slice(-1)?1:0,Ye=Number(Pe[3]);return[129,qe,(ye<<7)+((8===Ye?0:1)<<6)+((12===Ye?1:0)<<5)+((Pe[4]?Number(Pe[4]):0)<<4)+((Pe[5]?Number(Pe[5][0]):1)<<3)+((Pe[5]?Number(Pe[5][1]):1)<<2)+(Pe[5]?Number(Pe[5][2]):0),0]},zN=/^pcm-([usf])(\\d+)(be)?$/,WN=ee=>{if(Ee(XN.includes(ee)),"ulaw"===ee)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===ee)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const Pe=zN.exec(ee);let Ne;Ee(Pe),Ne="u"===Pe[1]?"unsigned":"s"===Pe[1]?"signed":"float";return{dataType:Ne,sampleSize:Number(Pe[2])/8,littleEndian:"be"!==Pe[3],silentValue:"pcm-u8"===ee?128:0}},kN=ee=>ee.startsWith("avc1")||ee.startsWith("avc3")?"avc":ee.startsWith("hev1")||ee.startsWith("hvc1")?"hevc":"vp8"===ee?"vp8":ee.startsWith("vp09")?"vp9":ee.startsWith("av01")?"av1":ZN.includes(ee)?"prores":"mp3"===ee||"mp4a.69"===ee||"mp4a.6B"===ee||"mp4a.6b"===ee||"mp4a.40.34"===ee?"mp3":ee.startsWith("mp4a.40.")||"mp4a.67"===ee?"aac":"opus"===ee||"Opus"===ee?"opus":"vorbis"===ee?"vorbis":"flac"===ee?"flac":"ac-3"===ee||"ac3"===ee?"ac3":"ec-3"===ee||"eac3"===ee?"eac3":jN.includes(ee)?"dts":"ulaw"===ee?"ulaw":"alaw"===ee?"alaw":zN.test(ee)?ee:"webvtt"===ee?"webvtt":null,DN=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...ZN],JN=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,vN=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,pN=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,AN=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,nN=(ee,Pe)=>{if(!ee)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof ee)throw new TypeError("Video chunk metadata must be an object.");if(!ee.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof ee.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof ee.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!DN.some((Pe=>ee.decoderConfig.codec.startsWith(Pe))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ee.decoderConfig.codedWidth)||ee.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(ee.decoderConfig.codedHeight)||ee.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==ee.decoderConfig.displayAspectWidth&&(!Number.isInteger(ee.decoderConfig.displayAspectWidth)||ee.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==ee.decoderConfig.displayAspectHeight&&(!Number.isInteger(ee.decoderConfig.displayAspectHeight)||ee.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==ee.decoderConfig.displayAspectWidth!==(void 0!==ee.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==ee.decoderConfig.description&&!MP(ee.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==ee.decoderConfig.colorSpace){const{colorSpace:Pe}=ee.decoderConfig;if("object"!==typeof Pe)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const Ne=Object.keys(be);if(null!=Pe.primaries&&!Ne.includes(Pe.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Ne.join(", ")}.`);const Me=Object.keys(eP);if(null!=Pe.transfer&&!Me.includes(Pe.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Me.join(", ")}.`);const qe=Object.keys(PP);if(null!=Pe.matrix&&!qe.includes(Pe.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${qe.join(", ")}.`);if(null!=Pe.fullRange&&"boolean"!==typeof Pe.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(ee.decoderConfig.codec.startsWith("avc1")||ee.decoderConfig.codec.startsWith("avc3")){if(!JN.test(ee.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(ee.decoderConfig.codec.startsWith("hev1")||ee.decoderConfig.codec.startsWith("hvc1")){if(!vN.test(ee.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(ee.decoderConfig.codec.startsWith("vp8")){if("vp8"!==ee.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(ee.decoderConfig.codec.startsWith("vp09")){if(!pN.test(ee.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(ee.decoderConfig.codec.startsWith("av01")){if(!AN.test(ee.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(ZN.some((Pe=>ee.decoderConfig.codec.startsWith(Pe)))&&!ZN.some((Pe=>ee.decoderConfig.codec===Pe)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${ZN.join(", ")}.`);if(null!==Pe&&kN(ee.decoderConfig.codec)!==Pe)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${ee.decoderConfig.codec}\' does not fit to the track codec \'${Pe}\'.`)},UN=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],wN=(ee,Pe)=>{if(!ee)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof ee)throw new TypeError("Audio chunk metadata must be an object.");if(!ee.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof ee.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof ee.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!UN.some((Pe=>ee.decoderConfig.codec.startsWith(Pe))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ee.decoderConfig.sampleRate)||ee.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(ee.decoderConfig.numberOfChannels)||ee.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==ee.decoderConfig.description&&!MP(ee.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(ee.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==ee.decoderConfig.codec&&"mp4a.6B"!==ee.decoderConfig.codec&&"mp4a.6b"!==ee.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(ee.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(ee.decoderConfig.codec.startsWith("mp3")||ee.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==ee.decoderConfig.codec&&"mp4a.69"!==ee.decoderConfig.codec&&"mp4a.6B"!==ee.decoderConfig.codec&&"mp4a.6b"!==ee.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(ee.decoderConfig.codec.startsWith("opus")){if("opus"!==ee.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(ee.decoderConfig.description&&ee.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(ee.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==ee.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!ee.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(ee.decoderConfig.codec.startsWith("flac")){if("flac"!==ee.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const Pe=42;if(!ee.decoderConfig.description||ee.decoderConfig.description.byteLength<Pe)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(ee.decoderConfig.codec.startsWith("ac-3")||ee.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==ee.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(ee.decoderConfig.codec.startsWith("ec-3")||ee.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==ee.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(ee.decoderConfig.codec.startsWith("dts")){if(!jN.includes(ee.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${jN.join(", ")}.`)}else if((ee.decoderConfig.codec.startsWith("pcm")||ee.decoderConfig.codec.startsWith("ulaw")||ee.decoderConfig.codec.startsWith("alaw"))&&!XN.includes(ee.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${XN.join(", ")}).`);if(null!==Pe&&kN(ee.decoderConfig.codec)!==Pe)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${ee.decoderConfig.codec}\' does not fit to the track codec \'${Pe}\'.`)},EN=ee=>{if(!ee)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof ee)throw new TypeError("Subtitle metadata must be an object.");if(!ee.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof ee.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof ee.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var TN;!function(ee){ee[ee.FrameCount=1]="FrameCount",ee[ee.FileSize=2]="FileSize",ee[ee.Toc=4]="Toc"}(TN||(TN={}));class oN{constructor(ee,Pe,Ne,Me,qe){this.bytes=ee,this.view=Pe,this.offset=Ne,this.start=Me,this.end=qe,this.bufferPos=Me-Ne}static tempFromBytes(ee){return new oN(ee,Oe(ee),0,0,ee.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(ee){this.bufferPos=ee-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(ee){this.bufferPos+=ee}slice(ee){let Pe=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-ee;if(ee<this.start||ee+Pe>this.end)throw new RangeError("Slicing outside of original slice.");return new oN(this.bytes,this.view,this.offset,ee,ee+Pe)}}const gN=(ee,Pe)=>{if(ee.filePos<ee.start||ee.filePos+Pe>ee.end)throw new RangeError(`Tried reading [${ee.filePos}, ${ee.filePos+Pe}), but slice is [${ee.start}, ${ee.end}). This is likely an internal error, please report it alongside the file that caused it.`)},GN=(ee,Pe)=>{gN(ee,Pe);const Ne=ee.bytes.subarray(ee.bufferPos,ee.bufferPos+Pe);return ee.bufferPos+=Pe,Ne};var rN,BN;!function(ee){ee[ee.Unsynchronisation=128]="Unsynchronisation",ee[ee.ExtendedHeader=64]="ExtendedHeader",ee[ee.ExperimentalIndicator=32]="ExperimentalIndicator",ee[ee.Footer=16]="Footer"}(rN||(rN={})),function(ee){ee[ee.ISO_8859_1=0]="ISO_8859_1",ee[ee.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",ee[ee.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",ee[ee.UTF_8=3]="UTF_8"}(BN||(BN={}));class CN{constructor(ee){this.mutex=new qP,this.trackTimestampInfo=new WeakMap,this.output=ee}onTrackClose(ee){}validateTimestamp(ee,Pe,Ne){let Me=this.trackTimestampInfo.get(ee);if(Me){if(Ne&&(Me.maxTimestampBeforeLastKeyPacket=Me.maxTimestamp),null!==Me.maxTimestampBeforeLastKeyPacket&&Pe<Me.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Pe}s, but largest timestamp is ${Me.maxTimestampBeforeLastKeyPacket}s.`);Me.maxTimestamp=Math.max(Me.maxTimestamp,Pe)}else{if(!Ne)throw new Error("First packet must be a key packet.");Me={maxTimestamp:Pe,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(ee,Me)}}}const fN=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const IN=ee=>{const Pe=Math.floor(ee/36e5),Ne=Math.floor(ee%36e5/6e4),Me=Math.floor(ee%6e4/1e3),qe=ee%1e3;return Pe.toString().padStart(2,"0")+":"+Ne.toString().padStart(2,"0")+":"+Me.toString().padStart(2,"0")+"."+qe.toString().padStart(3,"0")};class iN{constructor(ee){this.writer=ee,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(ee){this.helperView.setUint32(0,ee,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(ee){this.helperView.setUint32(0,Math.floor(ee/2**32),!1),this.helperView.setUint32(4,ee,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(ee){for(let Pe=0;Pe<ee.length;Pe++)this.helperView.setUint8(Pe%8,ee.charCodeAt(Pe)),Pe%8===7&&this.writer.write(this.helper);ee.length%8!==0&&this.writer.write(this.helper.subarray(0,ee.length%8))}writeBox(ee){if(this.offsets.set(ee,this.writer.getPos()),ee.contents&&!ee.children)this.writeBoxHeader(ee,ee.size??ee.contents.byteLength+8),this.writer.write(ee.contents);else{const Pe=this.writer.getPos();if(this.writeBoxHeader(ee,0),ee.contents&&this.writer.write(ee.contents),ee.children)for(const qe of ee.children)qe&&this.writeBox(qe);const Ne=this.writer.getPos(),Me=ee.size??Ne-Pe;this.writer.seek(Pe),this.writeBoxHeader(ee,Me),this.writer.seek(Ne)}}writeBoxHeader(ee,Pe){this.writeU32(ee.largeSize?1:Pe),this.writeAscii(ee.type),ee.largeSize&&this.writeU64(Pe)}measureBoxHeader(ee){return 8+(ee.largeSize?8:0)}patchBox(ee){const Pe=this.offsets.get(ee);Ee(void 0!==Pe);const Ne=this.writer.getPos();this.writer.seek(Pe),this.writeBox(ee),this.writer.seek(Ne)}measureBox(ee){if(ee.contents&&!ee.children){return this.measureBoxHeader(ee)+ee.contents.byteLength}{let Pe=this.measureBoxHeader(ee);if(ee.contents&&(Pe+=ee.contents.byteLength),ee.children)for(const Ne of ee.children)Ne&&(Pe+=this.measureBox(Ne));return Pe}}}const ON=new Uint8Array(8),cN=new DataView(ON.buffer),aN=ee=>[(ee%256+256)%256],bN=ee=>(cN.setUint16(0,ee,!1),[ON[0],ON[1]]),eM=ee=>(cN.setInt16(0,ee,!1),[ON[0],ON[1]]),PM=ee=>(cN.setUint32(0,ee,!1),[ON[1],ON[2],ON[3]]),NM=ee=>(cN.setUint32(0,ee,!1),[ON[0],ON[1],ON[2],ON[3]]),MM=ee=>(cN.setInt32(0,ee,!1),[ON[0],ON[1],ON[2],ON[3]]),qM=ee=>(cN.setUint32(0,Math.floor(ee/2**32),!1),cN.setUint32(4,ee,!1),[ON[0],ON[1],ON[2],ON[3],ON[4],ON[5],ON[6],ON[7]]),yM=ee=>(cN.setInt32(0,Math.floor(ee/2**32),!1),cN.setUint32(4,ee,!1),[ON[0],ON[1],ON[2],ON[3],ON[4],ON[5],ON[6],ON[7]]),YM=ee=>(cN.setInt16(0,256*ee,!1),[ON[0],ON[1]]),tM=ee=>(cN.setInt32(0,65536*ee,!1),[ON[0],ON[1],ON[2],ON[3]]),lM=ee=>(cN.setInt32(0,2**30*ee,!1),[ON[0],ON[1],ON[2],ON[3]]),sM=(ee,Pe)=>{const Ne=[];let Me=ee;do{let ee=127&Me;Me>>=7,Ne.length>0&&(ee|=128),Ne.push(ee),void 0!==Pe&&Pe--}while(Me>0||Pe);return Ne.reverse()},QM=function(ee){let Pe=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const Ne=Array(ee.length).fill(null).map(((Pe,Ne)=>ee.charCodeAt(Ne)));return Pe&&Ne.push(0),Ne},xM=ee=>[tM(ee[0]),tM(ee[1]),lM(ee[2]),tM(ee[3]),tM(ee[4]),lM(ee[5]),tM(ee[6]),tM(ee[7]),lM(ee[8])],RM=(ee,Pe,Ne)=>({type:ee,contents:Pe&&new Uint8Array(Pe.flat(10)),children:Ne}),LM=(ee,Pe,Ne,Me,qe)=>RM(ee,[aN(Pe),PM(Ne),Me??[]],qe),mM=()=>RM("styp",[QM("iso5"),NM(0),QM("iso5"),QM("iso6"),QM("mp41"),QM("cmfc"),QM("dash")]),hM=(ee,Pe)=>{const Ne=Math.max(0,ee.minWrittenTimestamp);let Me=Math.max(0,ee.maxWrittenEndTimestamp-Ne);return Number.isFinite(Me)||(Me=0),LM("sidx",1,0,[NM(1),NM(Cq),qM(Iq(Ne,Cq)),qM(0),bN(0),bN(1),NM(2147483647&Pe),NM(Iq(Me,Cq)),NM(0)])},uM=ee=>({type:"mdat",largeSize:ee}),HM=ee=>RM("moov",void 0,[XM(ee.creationTime,ee.trackDatas),...ee.trackDatas.map((Pe=>dM(Pe,ee.creationTime))),ee.isFragmented?Yq(ee.trackDatas):null,Vq(ee)]),XM=(ee,Pe)=>{const Ne=Math.max(0,...Pe.map((ee=>Math.max(0,Iq(iq(ee),Cq)+Iq(ee.startTimestampOffset??0,Cq))))),Me=Math.max(0,...Pe.map((ee=>ee.track.id)))+1,qe=!Ce(ee)||!Ce(Ne),ye=qe?qM:NM;return LM("mvhd",+qe,0,[ye(ee),ye(ee),NM(Cq),ye(Ne),tM(1),YM(1),Array(10).fill(0),xM(oe),Array(24).fill(0),NM(Me)])},dM=(ee,Pe)=>{const Ne=fq(ee),Me=null!==ee.startTimestampOffset&&0!==ee.startTimestampOffset;return RM("trak",void 0,[VM(ee,Pe),Me?FM(ee):null,SM(ee,Pe),void 0!==Ne.name?RM("udta",void 0,[RM("name",[...ae.encode(Ne.name)])]):null])},VM=(ee,Pe)=>{const Ne=Math.max(0,Iq(iq(ee),Cq)+Iq(ee.startTimestampOffset??0,Cq)),Me=!Ce(Pe)||!Ce(Ne),qe=Me?qM:NM;let ye;if("video"===ee.type&&ee.track.metadata.transformationMatrix)ye=ee.track.metadata.transformationMatrix;else if("video"===ee.type){const{rotation:Pe,flip:Ne}=ee.track.metadata;ye=((ee,Pe,Ne)=>{const[Me,qe,,ye,Ye]=ee,te=Math.abs(Me)*Pe+Math.abs(ye)*Ne,le=Math.abs(qe)*Pe+Math.abs(Ye)*Ne;return re(re(Ge(-Pe/2,-Ne/2),ee),Ge(te/2,le/2))})(re(ge(Pe??0),[Ne?-1:1,0,0,0,1,0,0,0,1]),ee.info.width,ee.info.height)}else ye=oe;let Ye=2;!1!==ee.track.metadata.disposition?.default&&(Ye|=1);const te="video"===ee.type?0:"audio"===ee.type?1:"subtitle"===ee.type?2:YP(ee);return LM("tkhd",+Me,Ye,[qe(Pe),qe(Pe),NM(ee.track.id),NM(0),qe(Ne),Array(8).fill(0),bN(0),bN(te),YM("audio"===ee.type?1:0),bN(0),xM(ye),tM("video"===ee.type?ee.info.width:0),tM("video"===ee.type?ee.info.height:0)])},FM=ee=>{const Pe=ee.startTimestampOffset;if(Ee(null!==Pe),Pe>0){const Ne=Iq(Pe,Cq),Me=Iq(iq(ee),Cq),qe=!Ce(Ne)||!Ce(Me),ye=qe?qM:NM,Ye=qe?yM:MM;return RM("edts",void 0,[LM("elst",qe?1:0,0,[NM(2),ye(Ne),Ye(-1),tM(1),ye(Me),Ye(0),tM(1)])])}{const Me=Iq(-Pe,ee.timescale),qe=Math.max(0,Iq(iq(ee),Cq)+Iq(Pe,Cq)),ye=!((Ne=Me)>=-(2**31)&&Ne<2**31)||!Ce(qe),Ye=ye?qM:NM,te=ye?yM:MM;return RM("edts",void 0,[LM("elst",ye?1:0,0,[NM(1),Ye(qe),te(Me),tM(1)])])}var Ne},SM=(ee,Pe)=>RM("mdia",void 0,[ZM(ee,Pe),zM(!0,jM[ee.type],KM[ee.type]),WM(ee)]),ZM=(ee,Pe)=>{const Ne=Iq(iq(ee),ee.timescale),Me=!Ce(Pe)||!Ce(Ne),qe=Me?qM:NM;return LM("mdhd",+Me,0,[qe(Pe),qe(Pe),NM(ee.timescale),qe(Ne),bN(nq(ee.track.metadata.languageCode??lP)),bN(0)])},jM={video:"vide",audio:"soun",subtitle:"text"},KM={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},zM=function(ee,Pe,Ne){let Me=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return LM("hdlr",0,0,[ee?QM("mhlr"):NM(0),QM(Pe),QM(Me),NM(0),NM(0),QM(Ne,!0)])},WM=ee=>RM("minf",void 0,[kM[ee.type](),DM(),pM(ee)]),kM={video:()=>LM("vmhd",0,1,[bN(0),bN(0),bN(0),bN(0)]),audio:()=>LM("smhd",0,0,[bN(0),bN(0)]),subtitle:()=>LM("nmhd",0,0)},DM=()=>RM("dinf",void 0,[JM()]),JM=()=>LM("dref",0,0,[NM(1)],[vM()]),vM=()=>LM("url ",0,1),pM=ee=>{const Pe=ee.compositionTimeOffsetTable.length>1||ee.compositionTimeOffsetTable.some((ee=>0!==ee.sampleCompositionTimeOffset));return RM("stbl",void 0,[AM(ee),bM(ee),Pe?qq(ee):null,Pe?yq(ee):null,Pq(ee),Nq(ee),Mq(ee),eq(ee)])},AM=ee=>{let Pe;if("video"===ee.type)Pe=nM(kq(ee.track.source._codec,ee.info.decoderConfig.codec),ee);else if("audio"===ee.type){const Ne=Jq(ee.track.source._codec,ee.info.decoderConfig.codec,ee.muxer.isQuickTime);Ee(Ne),Pe=oM(Ne,ee)}else"subtitle"===ee.type&&(Pe=aM(pq[ee.track.source._codec],ee));return Ee(Pe),LM("stsd",0,0,[NM(1)],[Pe])},nM=(ee,Pe)=>RM(ee,[Array(6).fill(0),bN(1),bN(0),bN(0),Array(12).fill(0),bN(Pe.info.width),bN(Pe.info.height),NM(4718592),NM(4718592),NM(0),bN(1),aN(18),QM(AP),Array(13).fill(0),bN(Pe.info.hasAlphaChannel?32:24),eM(65535)],[Dq[Pe.track.source._codec]?.(Pe)??null,wM(Pe),NP(Pe.info.decoderConfig.colorSpace)?null:EM(Pe),UM(Pe)]),UM=ee=>0===ee.avgBitrate&&0===ee.maxBitrate?null:RM("btrt",[NM(0),NM(ee.maxBitrate),NM(ee.avgBitrate)]),wM=ee=>ee.info.pixelAspectRatio.num===ee.info.pixelAspectRatio.den?null:RM("pasp",[NM(ee.info.pixelAspectRatio.num),NM(ee.info.pixelAspectRatio.den)]),EM=ee=>{const Pe=ee.info.decoderConfig.colorSpace;return RM("colr",[QM(ee.muxer.isQuickTime?"nclc":"nclx"),bN(null!=Pe?.primaries?be[Pe.primaries]:2),bN(null!=Pe?.transfer?eP[Pe.transfer]:2),bN(null!=Pe?.matrix?PP[Pe.matrix]:2),ee.muxer.isQuickTime?[]:aN((Pe?.fullRange?1:0)<<7)])},TM=ee=>{if(!ee.info.decoderConfig)return null;const Pe=ee.info.decoderConfig,Ne=Pe.codec.split("."),Me=Number(Ne[1]),qe=Number(Ne[2]),ye=(Number(Ne[3])<<4)+((Ne[4]?Number(Ne[4]):1)<<1)+(Ne[8]?Number(Ne[8]):Number(Pe.colorSpace?.fullRange??0)),Ye=Ne[5]?Number(Ne[5]):Pe.colorSpace?.primaries?be[Pe.colorSpace.primaries]:1,te=Ne[6]?Number(Ne[6]):Pe.colorSpace?.transfer?eP[Pe.colorSpace.transfer]:1,le=Ne[7]?Number(Ne[7]):Pe.colorSpace?.matrix?PP[Pe.colorSpace.matrix]:1;return LM("vpcC",1,0,[aN(Me),aN(qe),aN(ye),aN(Ye),aN(te),aN(le),bN(0)])},oM=(ee,Pe)=>{let Ne,Me=0,qe=16;const ye=XN.includes(Pe.track.source._codec);if(ye){const ee=Pe.track.source._codec,{sampleSize:Ne}=WN(ee);qe=8*Ne,qe>16&&(Me=1)}if(Pe.muxer.isQuickTime&&(Me=1),0===Me)Ne=[Array(6).fill(0),bN(1),bN(Me),bN(0),NM(0),bN(Pe.info.numberOfChannels),bN(qe),bN(0),bN(0),bN(Pe.info.sampleRate<65536?Pe.info.sampleRate:0),bN(0)];else{const ee=ye?0:-2;Ne=[Array(6).fill(0),bN(1),bN(Me),bN(0),NM(0),bN(Pe.info.numberOfChannels),bN(Math.min(qe,16)),eM(ee),bN(0),bN(Pe.info.sampleRate<65536?Pe.info.sampleRate:0),bN(0),ye?[NM(1),NM(qe/8),NM(Pe.info.numberOfChannels*qe/8)]:[NM(0),NM(0),NM(0)],NM(2)]}return RM(ee,Ne,[vq(Pe.track.source._codec,Pe.muxer.isQuickTime)?.(Pe)??null,UM(Pe)])},gM=ee=>{let Pe;switch(ee.track.source._codec){case"aac":Pe=64;break;case"mp3":Pe=107;break;case"vorbis":Pe=221;break;default:throw new Error(`Unhandled audio codec: ${ee.track.source._codec}`)}let Ne=[...aN(Pe),...aN(21),...PM(0),...NM(ee.maxBitrate),...NM(ee.avgBitrate)];if(ee.info.decoderConfig.description){const Pe=ie(ee.info.decoderConfig.description);Ne=[...Ne,...aN(5),...sM(Pe.byteLength),...Pe]}return Ne=[...bN(1),...aN(0),...aN(4),...sM(Ne.length),...Ne,...aN(6),...aN(1),...aN(2)],Ne=[...aN(3),...sM(Ne.length),...Ne],LM("esds",0,0,Ne)},GM=ee=>RM("wave",void 0,[rM(ee),BM(ee),RM("\\0\\0\\0\\0")]),rM=ee=>RM("frma",[QM(Jq(ee.track.source._codec,ee.info.decoderConfig.codec,ee.muxer.isQuickTime))]),BM=ee=>{const{littleEndian:Pe}=WN(ee.track.source._codec);return RM("enda",[bN(+Pe)])},CM=ee=>{let Pe=ee.info.numberOfChannels,Ne=3840,Me=ee.info.sampleRate,qe=0,ye=0,Ye=new Uint8Array(0);const te=ee.info.decoderConfig?.description;if(te){Ee(te.byteLength>=18);const ee=ie(te),le=NN(ee);Pe=le.outputChannelCount,Ne=le.preSkip,Me=le.inputSampleRate,qe=le.outputGain,ye=le.channelMappingFamily,le.channelMappingTable&&(Ye=le.channelMappingTable)}return RM("dOps",[aN(0),aN(Pe),bN(Ne),NM(Me),eM(qe),aN(ye),...Ye])},fM=ee=>{const Pe=ee.info.decoderConfig?.description;Ee(Pe);const Ne=ie(Pe);return LM("dfLa",0,0,[...Ne.subarray(4)])},IM=ee=>{const{littleEndian:Pe,sampleSize:Ne}=WN(ee.track.source._codec);return LM("pcmC",0,0,[aN(+Pe),aN(8*Ne)])},iM=ee=>{Ee(ee.info.primingPacket);const Pe=(ee=>{if(ee.length<7)return null;if(11!==ee[0]||119!==ee[1])return null;const Pe=new SP(ee);Pe.skipBits(16),Pe.skipBits(16);const Ne=Pe.readBits(2);if(3===Ne)return null;const Me=Pe.readBits(6),qe=Pe.readBits(5);if(qe>8)return null;const ye=Pe.readBits(3),Ye=Pe.readBits(3);return 0!==(1&Ye)&&1!==Ye&&Pe.skipBits(2),0!==(4&Ye)&&Pe.skipBits(2),2===Ye&&Pe.skipBits(2),{fscod:Ne,bsid:qe,bsmod:ye,acmod:Ye,lfeon:Pe.readBits(1),bitRateCode:Math.floor(Me/2)}})(ee.info.primingPacket.data);if(!Pe)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const Ne=new Uint8Array(3),Me=new SP(Ne);return Me.writeBits(2,Pe.fscod),Me.writeBits(5,Pe.bsid),Me.writeBits(3,Pe.bsmod),Me.writeBits(3,Pe.acmod),Me.writeBits(1,Pe.lfeon),Me.writeBits(5,Pe.bitRateCode),Me.writeBits(5,0),RM("dac3",[...Ne])},OM=ee=>{Ee(ee.info.primingPacket);const Pe=(ee=>{if(ee.length<6)return null;if(11!==ee[0]||119!==ee[1])return null;const Pe=new SP(ee);Pe.skipBits(16);const Ne=Pe.readBits(2);if(Pe.skipBits(3),0!==Ne&&2!==Ne)return null;const Me=Pe.readBits(11),qe=Pe.readBits(2);let ye,Ye=0;3===qe?(Ye=Pe.readBits(2),ye=3):ye=Pe.readBits(2);const te=Pe.readBits(3),le=Pe.readBits(1),se=Pe.readBits(5);if(se<11||se>16)return null;const Qe=qN[ye];let xe;return xe=qe<3?vP[qe]/1e3:pP[Ye]/1e3,{dataRate:Math.round((Me+1)*xe/(16*Qe)),substreams:[{fscod:qe,fscod2:Ye,bsid:se,bsmod:0,acmod:te,lfeon:le,numDepSub:0,chanLoc:0}]}})(ee.info.primingPacket.data);if(!Pe)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let Ne=16;for(const Ye of Pe.substreams)Ne+=23,Ye.numDepSub>0?Ne+=9:Ne+=1;const Me=Math.ceil(Ne/8),qe=new Uint8Array(Me),ye=new SP(qe);ye.writeBits(13,Pe.dataRate),ye.writeBits(3,Pe.substreams.length-1);for(const Ye of Pe.substreams)ye.writeBits(2,Ye.fscod),ye.writeBits(5,Ye.bsid),ye.writeBits(1,0),ye.writeBits(1,0),ye.writeBits(3,Ye.bsmod),ye.writeBits(3,Ye.acmod),ye.writeBits(1,Ye.lfeon),ye.writeBits(3,0),ye.writeBits(4,Ye.numDepSub),Ye.numDepSub>0?ye.writeBits(9,Ye.chanLoc):ye.writeBits(1,0);return RM("dec3",[...qe])},cM=ee=>{Ee(ee.info.primingPacket);const Pe=LN(ee.info.primingPacket.data);if(!Pe)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return RM("ddts",[...uN(Pe)])},aM=(ee,Pe)=>RM(ee,[Array(6).fill(0),bN(1)],[Aq[Pe.track.source._codec](Pe),UM(Pe)]),bM=ee=>LM("stts",0,0,[NM(ee.timeToSampleTable.length),ee.timeToSampleTable.map((ee=>[NM(ee.sampleCount),NM(ee.sampleDelta)]))]),eq=ee=>{if(ee.samples.every((ee=>"key"===ee.type)))return null;const Pe=[...ee.samples.entries()].filter((ee=>{let[,Pe]=ee;return"key"===Pe.type}));return LM("stss",0,0,[NM(Pe.length),Pe.map((ee=>{let[Pe]=ee;return NM(Pe+1)}))])},Pq=ee=>LM("stsc",0,0,[NM(ee.compactlyCodedChunkTable.length),ee.compactlyCodedChunkTable.map((ee=>[NM(ee.firstChunk),NM(ee.samplesPerChunk),NM(1)]))]),Nq=ee=>{if("audio"===ee.type&&ee.info.requiresPcmTransformation){const{sampleSize:Pe}=WN(ee.track.source._codec);return LM("stsz",0,0,[NM(Pe*ee.info.numberOfChannels),NM(ee.samples.reduce(((Pe,Ne)=>Pe+Iq(Ne.duration,ee.timescale)),0))])}return LM("stsz",0,0,[NM(0),NM(ee.samples.length),ee.samples.map((ee=>NM(ee.size)))])},Mq=ee=>ee.finalizedChunks.length>0&&Be(ee.finalizedChunks).offset>=2**32?LM("co64",0,0,[NM(ee.finalizedChunks.length),ee.finalizedChunks.map((ee=>qM(ee.offset)))]):LM("stco",0,0,[NM(ee.finalizedChunks.length),ee.finalizedChunks.map((ee=>NM(ee.offset)))]),qq=ee=>LM("ctts",1,0,[NM(ee.compositionTimeOffsetTable.length),ee.compositionTimeOffsetTable.map((ee=>[NM(ee.sampleCount),MM(ee.sampleCompositionTimeOffset)]))]),yq=ee=>{let Pe=1/0,Ne=-1/0,Me=1/0,qe=-1/0;Ee(ee.compositionTimeOffsetTable.length>0),Ee(ee.samples.length>0);for(let Ye=0;Ye<ee.compositionTimeOffsetTable.length;Ye++){const Me=ee.compositionTimeOffsetTable[Ye];Pe=Math.min(Pe,Me.sampleCompositionTimeOffset),Ne=Math.max(Ne,Me.sampleCompositionTimeOffset)}for(let Ye=0;Ye<ee.samples.length;Ye++){const Pe=ee.samples[Ye];Me=Math.min(Me,Iq(Pe.timestamp,ee.timescale)),qe=Math.max(qe,Iq(Pe.timestamp+Pe.duration,ee.timescale))}const ye=Math.max(-Pe,0);return qe>=2**31?null:LM("cslg",0,0,[MM(ye),MM(Pe),MM(Ne),MM(Me),MM(qe)])},Yq=ee=>RM("mvex",void 0,ee.map(tq)),tq=ee=>LM("trex",0,0,[NM(ee.track.id),NM(1),NM(0),NM(0),NM(0)]),lq=(ee,Pe)=>RM("moof",void 0,[sq(ee),...Pe.map(xq)]),sq=ee=>LM("mfhd",0,0,[NM(ee)]),Qq=ee=>{let Pe=0,Ne=0;const Me="delta"===ee.type;return Ne|=+Me,Pe|=Me?1:2,Pe<<24|Ne<<16},xq=ee=>RM("traf",void 0,[Rq(ee),Lq(ee),mq(ee)]),Rq=ee=>{Ee(ee.currentChunk);let Pe=0;Pe|=8,Pe|=16,Pe|=32,Pe|=131072;const Ne=ee.currentChunk.samples[1]??ee.currentChunk.samples[0],Me={duration:Ne.timescaleUnitsToNextSample,size:Ne.size,flags:Qq(Ne)};return LM("tfhd",0,131128,[NM(ee.track.id),NM(Me.duration),NM(Me.size),NM(Me.flags)])},Lq=ee=>(Ee(ee.currentChunk),LM("tfdt",1,0,[qM(Iq(ee.currentChunk.startTimestamp,ee.timescale))])),mq=ee=>{Ee(ee.currentChunk);const Pe=ee.currentChunk.samples.map((ee=>ee.timescaleUnitsToNextSample)),Ne=ee.currentChunk.samples.map((ee=>ee.size)),Me=ee.currentChunk.samples.map(Qq),qe=ee.currentChunk.samples.map((Pe=>Iq(Pe.timestamp-Pe.decodeTimestamp,ee.timescale))),ye=new Set(Pe),Ye=new Set(Ne),te=new Set(Me),le=new Set(qe),se=2===te.size&&Me[0]!==Me[1],Qe=ye.size>1,xe=Ye.size>1,Re=!se&&te.size>1,Le=le.size>1||[...le].some((ee=>0!==ee));let me=0;return me|=1,me|=4*+se,me|=256*+Qe,me|=512*+xe,me|=1024*+Re,me|=2048*+Le,LM("trun",1,me,[NM(ee.currentChunk.samples.length),NM(ee.currentChunk.offset-ee.currentChunk.moofOffset||0),se?NM(Me[0]):[],ee.currentChunk.samples.map(((ee,ye)=>[Qe?NM(Pe[ye]):[],xe?NM(Ne[ye]):[],Re?NM(Me[ye]):[],Le?MM(qe[ye]):[]]))])},hq=ee=>LM("tfra",1,0,[NM(ee.track.id),NM(63),NM(ee.finalizedChunks.length),ee.finalizedChunks.map((Pe=>[qM(Iq(Pe.samples[0].timestamp,ee.timescale)),qM(Pe.moofOffset),NM(Pe.trafIndex+1),NM(1),NM(1)]))]),uq=()=>LM("mfro",0,0,[NM(0)]),Hq=()=>RM("vtte"),Xq=(ee,Pe,Ne,Me,qe)=>RM("vttc",void 0,[null!==qe?RM("vsid",[MM(qe)]):null,null!==Ne?RM("iden",[...ae.encode(Ne)]):null,null!==Pe?RM("ctim",[...ae.encode(IN(Pe))]):null,null!==Me?RM("sttg",[...ae.encode(Me)]):null,RM("payl",[...ae.encode(ee)])]),dq=ee=>RM("vtta",[...ae.encode(ee)]),Vq=ee=>{const Pe=[],Ne=ee.format._options.metadataFormat??"auto",Me=ee.output._metadataTags;if("mdir"===Ne||"auto"===Ne&&!ee.isQuickTime){const ee=Kq(Me);ee&&Pe.push(ee)}else if("mdta"===Ne){const ee=zq(Me);ee&&Pe.push(ee)}else("udta"===Ne||"auto"===Ne&&ee.isQuickTime)&&Fq(Pe,ee.output._metadataTags);return 0===Pe.length?null:RM("udta",void 0,Pe)},Fq=(ee,Pe)=>{for(const{key:Ne,value:Me}of mP(Pe))switch(Ne){case"title":ee.push(Sq("\\xa9nam",Me));break;case"description":ee.push(Sq("\\xa9des",Me));break;case"artist":ee.push(Sq("\\xa9ART",Me));break;case"album":ee.push(Sq("\\xa9alb",Me));break;case"albumArtist":ee.push(Sq("albr",Me));break;case"genre":ee.push(Sq("\\xa9gen",Me));break;case"date":ee.push(Sq("\\xa9day",Me.toISOString().slice(0,10)));break;case"comment":ee.push(Sq("\\xa9cmt",Me));break;case"lyrics":ee.push(Sq("\\xa9lyr",Me));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:YP(Ne)}if(Pe.raw)for(const Ne in Pe.raw){const Me=Pe.raw[Ne];null==Me||4!==Ne.length||ee.some((ee=>ee.type===Ne))||("string"===typeof Me?ee.push(Sq(Ne,Me)):Me instanceof Uint8Array&&ee.push(RM(Ne,Array.from(Me))))}},Sq=(ee,Pe)=>{const Ne=ae.encode(Pe);return RM(ee,[bN(Ne.length),bN(nq("und")),Array.from(Ne)])},Zq={"image/jpeg":13,"image/png":14,"image/bmp":27},jq=(ee,Pe)=>{const Ne=[];for(const{key:Me,value:qe}of mP(ee))switch(Me){case"title":Ne.push({key:Pe?"title":"\\xa9nam",value:Wq(qe)});break;case"description":Ne.push({key:Pe?"description":"\\xa9des",value:Wq(qe)});break;case"artist":Ne.push({key:Pe?"artist":"\\xa9ART",value:Wq(qe)});break;case"album":Ne.push({key:Pe?"album":"\\xa9alb",value:Wq(qe)});break;case"albumArtist":Ne.push({key:Pe?"album_artist":"aART",value:Wq(qe)});break;case"comment":Ne.push({key:Pe?"comment":"\\xa9cmt",value:Wq(qe)});break;case"genre":Ne.push({key:Pe?"genre":"\\xa9gen",value:Wq(qe)});break;case"beatsPerMinute":Pe||Ne.push({key:"tmpo",value:RM("data",[NM(21),NM(0),bN(qe)])});break;case"lyrics":Ne.push({key:Pe?"lyrics":"\\xa9lyr",value:Wq(qe)});break;case"date":Ne.push({key:Pe?"date":"\\xa9day",value:Wq(qe.toISOString().slice(0,10))});break;case"images":for(const ee of qe)"coverFront"===ee.kind&&Ne.push({key:"covr",value:RM("data",[NM(Zq[ee.mimeType]??0),NM(0),Array.from(ee.data)])});break;case"trackNumber":if(Pe){const Pe=void 0!==ee.tracksTotal?`${qe}/${ee.tracksTotal}`:qe.toString();Ne.push({key:"track",value:Wq(Pe)})}else Ne.push({key:"trkn",value:RM("data",[NM(0),NM(0),bN(0),bN(qe),bN(ee.tracksTotal??0),bN(0)])});break;case"discNumber":Pe||Ne.push({key:"disc",value:RM("data",[NM(0),NM(0),bN(0),bN(qe),bN(ee.discsTotal??0),bN(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:YP(Me)}if(ee.raw)for(const Me in ee.raw){const qe=ee.raw[Me];null==qe||!Pe&&4!==Me.length||Ne.some((ee=>ee.key===Me))||("string"===typeof qe?Ne.push({key:Me,value:Wq(qe)}):qe instanceof Uint8Array?Ne.push({key:Me,value:RM("data",[NM(0),NM(0),Array.from(qe)])}):qe instanceof VP&&Ne.push({key:Me,value:RM("data",[NM(Zq[qe.mimeType]??0),NM(0),Array.from(qe.data)])}))}return Ne},Kq=ee=>{const Pe=jq(ee,!1);return 0===Pe.length?null:LM("meta",0,0,void 0,[zM(!1,"mdir","","appl"),RM("ilst",void 0,Pe.map((ee=>RM(ee.key,void 0,[ee.value]))))])},zq=ee=>{const Pe=jq(ee,!0);return 0===Pe.length?null:RM("meta",void 0,[zM(!1,"mdta",""),LM("keys",0,0,[NM(Pe.length)],Pe.map((ee=>RM("mdta",[...ae.encode(ee.key)])))),RM("ilst",void 0,Pe.map(((ee,Pe)=>{const Ne=String.fromCharCode(...NM(Pe+1));return RM(Ne,void 0,[ee.value])})))])},Wq=ee=>RM("data",[NM(1),NM(0),...ae.encode(ee)]),kq=(ee,Pe)=>{switch(ee){case"avc":return Pe.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return Pe}},Dq={avc:ee=>ee.info.decoderConfig&&RM("avcC",[...ie(ee.info.decoderConfig.description)]),hevc:ee=>ee.info.decoderConfig&&RM("hvcC",[...ie(ee.info.decoderConfig.description)]),vp8:TM,vp9:TM,av1:ee=>RM("av1C",KN(ee.info.decoderConfig.codec)),prores:null},Jq=(ee,Pe,Ne)=>{switch(ee){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return Pe}if(Ne)switch(ee){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(ee){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},vq=(ee,Pe)=>{switch(ee){case"aac":case"mp3":case"vorbis":return gM;case"opus":return CM;case"flac":return fM;case"ac3":return iM;case"eac3":return OM;case"dts":return cM}if(Pe)switch(ee){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return GM}else switch(ee){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return IM}return null},pq={webvtt:"wvtt"},Aq={webvtt:ee=>RM("vttC",[...ae.encode(ee.info.config.description)])},nq=ee=>{Ee(3===ee.length);let Pe=0;for(let Ne=0;Ne<3;Ne++)Pe<<=5,Pe+=ee.charCodeAt(Ne)-96;return Pe};class Uq{constructor(ee,Pe){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,ee._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=ee,ee._setMonotonicity(Pe),ee._writerAcquired=!0}start(){Ee(!this.started),this.target._start(),this.started=!0}write(ee){Ee(this.started&&!this.finalized),this.maybeTrackWrites(ee),this.target._write(ee,this.pos),this.pos+=ee.byteLength}seek(ee){this.pos=ee}getPos(){return this.pos}async flush(){return Ee(this.started&&!this.finalized),this.target._flush()}async finalize(){Ee(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(ee){if(!this.trackedWrites)return;let Pe=this.getPos();if(Pe<this.trackedStart){if(Pe+ee.byteLength<=this.trackedStart)return;ee=ee.subarray(this.trackedStart-Pe),Pe=0}const Ne=Pe+ee.byteLength-this.trackedStart;let Me=this.trackedWrites.byteLength;for(;Me<Ne;)Me*=2;if(Me!==this.trackedWrites.byteLength){const ee=new Uint8Array(Me);ee.set(this.trackedWrites,0),this.trackedWrites=ee}this.trackedWrites.set(ee,Pe-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,Pe+ee.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const ee={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,ee}}Ne(8);class wq extends XP{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(ee){!1!==this._monotonicity&&(this._monotonicity=ee)}_dispatchWrite(ee,Pe){this.onwrite?.(ee,Pe),this._emit("write",{start:ee,end:Pe})}slice(ee){if(!Number.isInteger(ee)||ee<0)throw new TypeError("offset must be a non-negative integer.");return new Gq(this,ee)}}const Eq=65536,Tq=2**32;class oq extends wq{constructor(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!ee||"object"!==typeof ee)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==ee.onFinalize&&"function"!==typeof ee.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=ee,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Eq,{maxByteLength:Tq})}catch{this._buffer=new ArrayBuffer(Eq),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Eq);this._bytes=new Uint8Array(this._buffer)}_ensureSize(ee){let Pe=this._buffer.byteLength;for(;Pe<ee;)Pe*=2;if(Pe!==this._buffer.byteLength){if(Pe>Tq)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(Pe);else{const ee=new ArrayBuffer(Pe),Ne=new Uint8Array(ee);Ne.set(this._bytes,0),this._buffer=ee,this._bytes=Ne}}}_start(){}_write(ee,Pe){this._ensureSize(Pe+ee.byteLength),this._bytes.set(ee,Pe),this._maxPos=Math.max(this._maxPos,Pe+ee.byteLength),this._dispatchWrite(Pe,Pe+ee.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(ee,Pe){return this._bytes.slice(ee,Pe)}}class gq extends wq{_start(){}_write(ee,Pe){this._dispatchWrite(Pe,Pe+ee.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class Gq extends wq{constructor(ee,Pe){super(),this._baseTarget=ee,this._offset=Pe}_start(){}_write(ee,Pe){this._baseTarget._write(ee,this._offset+Pe),this._dispatchWrite(Pe,Pe+ee.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(ee){super._setMonotonicity(ee),this._baseTarget._setMonotonicity(ee)}}class rq{constructor(ee,Pe){if(this.rootPath=ee,this.getTarget=Pe,"string"!==typeof ee)throw new TypeError("rootPath must be a string.");if("function"!==typeof Pe)throw new TypeError("getTarget must be a function.")}}const Bq=ee=>{const Pe=ee.filePos,Ne=GN(ee,9),Me=new SP(Ne);if(4095!==Me.readBits(12))return null;Me.skipBits(1);if(0!==Me.readBits(2))return null;const qe=Me.readBits(1),ye=Me.readBits(2)+1,Ye=Me.readBits(4);if(15===Ye)return null;Me.skipBits(1);const te=Me.readBits(3);if(0===te)throw new Error("ADTS frames with channel configuration 0 are not supported.");Me.skipBits(1),Me.skipBits(1),Me.skipBits(1),Me.skipBits(1);const le=Me.readBits(13);Me.skipBits(11);const se=Me.readBits(2)+1;if(1!==se)throw new Error("ADTS frames with more than one AAC frame are not supported.");let Qe=null;return 1===qe?ee.filePos-=2:Qe=Me.readBits(16),{objectType:ye,samplingFrequencyIndex:Ye,channelConfiguration:te,frameLength:le,numberOfAacFrames:se,crcCheck:Qe,startPos:Pe}},Cq=57600,fq=ee=>{const Pe={},Ne=ee.track;return void 0!==Ne.metadata.name&&(Pe.name=Ne.metadata.name),Pe},Iq=function(ee,Pe){const Ne=ee*Pe;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(Ne):Ne},iq=ee=>{if(0===ee.samples.length)return 0;let Pe=1/0,Ne=-1/0;for(let Me=0;Me<ee.samples.length;Me++){const qe=ee.samples[Me];qe.timestamp<Pe&&(Pe=qe.timestamp),qe.timestamp+qe.duration>Ne&&(Ne=qe.timestamp+qe.duration)}return Pe===1/0?0:Ne-Pe};class Oq extends CN{constructor(ee,Pe){super(ee),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new oq,this.auxWriter=new Uq(this.auxTarget,!1),this.auxBoxWriter=new iN(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=yP(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=Pe,this.formatOptions={...Pe._options},this.isQuickTime=Pe instanceof dy,this.isCmaf=Pe instanceof Xy,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(Pe instanceof Xy?1/0:1),this.auxWriter.start()}async start(){const ee=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((ee=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:ee instanceof oq)),this.boxWriter=new iN(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof oq&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const ee=await this.output._getInitTarget(),Pe=new Uq(ee,!0);Pe.start(),this.initWriter=Pe,this.initBoxWriter=new iN(Pe)}const Pe=this.output.tracks.some((ee=>ee.isVideoTrack()&&"avc"===ee.source._codec));{const ee=this.initBoxWriter??this.boxWriter;if(Ee(ee),this.formatOptions.onFtyp&&ee.writer.startTrackingWrites(),ee.writeBox((ee=>{const Pe=512;return ee.isQuickTime?RM("ftyp",[QM("qt  "),NM(Pe),QM("qt  ")]):ee.fragmented?ee.cmaf?RM("ftyp",[QM("iso5"),NM(Pe),QM("iso5"),QM("iso6"),QM("mp41"),QM("cmfc"),QM("dash")]):RM("ftyp",[QM("iso5"),NM(Pe),QM("iso5"),QM("iso6"),QM("mp41")]):RM("ftyp",[QM("isom"),NM(Pe),QM("isom"),ee.holdsAvc?QM("avc1"):[],QM("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:Pe,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:Pe,start:Ne}=ee.writer.stopTrackingWrites();this.formatOptions.onFtyp(Pe,Ne)}this.ftypSize=ee.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const Ne of this.output.tracks)if(void 0===Ne.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(Ee(this.writer),Ee(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=uM(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const Ne of this.output.tracks)Ne.isVideoTrack()&&Ne.metadata.decoderConfig?this.getVideoTrackData(Ne,Ne.metadata.primingPacket??null,{decoderConfig:Ne.metadata.decoderConfig}):Ne.isAudioTrack()&&Ne.metadata.decoderConfig&&this.getAudioTrackData(Ne,Ne.metadata.primingPacket??null,{decoderConfig:Ne.metadata.decoderConfig});ee()}allTracksAreKnown(){for(const ee of this.output.tracks)if(!ee.source._closed&&!this.trackDatas.some((Pe=>Pe.track===ee)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const ee=this.trackDatas.map((ee=>{if("video"===ee.type)return ee.info.decoderConfig.codec;if("audio"===ee.type)return ee.info.decoderConfig.codec;return{webvtt:"wvtt"}[ee.track.source._codec]}));return(ee=>{let Pe=(ee.hasVideo?"video/":ee.hasAudio?"audio/":"application/")+(ee.isQuickTime?"quicktime":"mp4");ee.codecStrings.length>0&&(Pe+=`; codecs="${[...new Set(ee.codecStrings)].join(", ")}"`);return Pe})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((ee=>"video"===ee.type)),hasAudio:this.trackDatas.some((ee=>"audio"===ee.type)),codecStrings:ee})}getVideoTrackData(ee,Pe,Ne){const Me=this.trackDatas.find((Pe=>Pe.track===ee));if(Me)return Me;nN(Ne,ee.source._codec),Ee(Ne),Ee(Ne.decoderConfig);const qe={...Ne.decoderConfig};Ee(void 0!==qe.codedWidth),Ee(void 0!==qe.codedHeight);let ye=!1;if("avc"!==ee.source._codec||qe.description){if("hevc"===ee.source._codec&&!qe.description){if(!Pe)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const ee=fP(Pe.data);if(!ee)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");qe.description=(ee=>{const Pe=[];Pe.push(ee.configurationVersion),Pe.push((3&ee.generalProfileSpace)<<6|(1&ee.generalTierFlag)<<5|31&ee.generalProfileIdc),Pe.push(ee.generalProfileCompatibilityFlags>>>24&255),Pe.push(ee.generalProfileCompatibilityFlags>>>16&255),Pe.push(ee.generalProfileCompatibilityFlags>>>8&255),Pe.push(255&ee.generalProfileCompatibilityFlags),Pe.push(...ee.generalConstraintIndicatorFlags),Pe.push(255&ee.generalLevelIdc),Pe.push(240|ee.minSpatialSegmentationIdc>>8&15),Pe.push(255&ee.minSpatialSegmentationIdc),Pe.push(252|3&ee.parallelismType),Pe.push(252|3&ee.chromaFormatIdc),Pe.push(248|7&ee.bitDepthLumaMinus8),Pe.push(248|7&ee.bitDepthChromaMinus8),Pe.push(ee.avgFrameRate>>8&255),Pe.push(255&ee.avgFrameRate),Pe.push((3&ee.constantFrameRate)<<6|(7&ee.numTemporalLayers)<<3|(1&ee.temporalIdNested)<<2|3&ee.lengthSizeMinusOne),Pe.push(255&ee.arrays.length);for(const Ne of ee.arrays){Pe.push((1&Ne.arrayCompleteness)<<7|63&Ne.nalUnitType),Pe.push(Ne.nalUnits.length>>8&255),Pe.push(255&Ne.nalUnits.length);for(const ee of Ne.nalUnits){Pe.push(ee.length>>8&255),Pe.push(255&ee.length);for(let Ne=0;Ne<ee.length;Ne++)Pe.push(ee[Ne])}}return new Uint8Array(Pe)})(ee),ye=!0}}else{if(!Pe)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const ee=gP(Pe.data);if(!ee)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");qe.description=(ee=>{const Pe=[];Pe.push(ee.configurationVersion),Pe.push(ee.avcProfileIndication),Pe.push(ee.profileCompatibility),Pe.push(ee.avcLevelIndication),Pe.push(252|3&ee.lengthSizeMinusOne),Pe.push(224|31&ee.sequenceParameterSets.length);for(const Ne of ee.sequenceParameterSets){const ee=Ne.byteLength;Pe.push(ee>>8),Pe.push(255&ee);for(let Me=0;Me<ee;Me++)Pe.push(Ne[Me])}Pe.push(ee.pictureParameterSets.length);for(const Ne of ee.pictureParameterSets){const ee=Ne.byteLength;Pe.push(ee>>8),Pe.push(255&ee);for(let Me=0;Me<ee;Me++)Pe.push(Ne[Me])}if((100===ee.avcProfileIndication||110===ee.avcProfileIndication||122===ee.avcProfileIndication||144===ee.avcProfileIndication)&&null!==ee.chromaFormat){Ee(null!==ee.bitDepthLumaMinus8),Ee(null!==ee.bitDepthChromaMinus8),Ee(null!==ee.sequenceParameterSetExt),Pe.push(252|3&ee.chromaFormat),Pe.push(248|7&ee.bitDepthLumaMinus8),Pe.push(248|7&ee.bitDepthChromaMinus8),Pe.push(ee.sequenceParameterSetExt.length);for(const Ne of ee.sequenceParameterSetExt){const ee=Ne.byteLength;Pe.push(ee>>8),Pe.push(255&ee);for(let Me=0;Me<ee;Me++)Pe.push(Ne[Me])}}return new Uint8Array(Pe)})(ee),ye=!0}const Ye=((ee,Pe)=>{const Ne=ee<0?-1:1;let Me=0,qe=1,ye=1,Ye=0,te=ee=Math.abs(ee);for(;;){const ee=Math.floor(te),le=ee*ye+Me,se=ee*Ye+qe;if(se>Pe)return{num:Ne*ye,den:Ye};if(Me=ye,qe=Ye,ye=le,Ye=se,te=1/(te-ee),!isFinite(te))break}return{num:Ne*ye,den:Ye}})(1/(ee.metadata.frameRate??Cq),1e6).den,te=qe.displayAspectWidth,le=qe.displayAspectHeight,se=void 0===te||void 0===le?{num:1,den:1}:uP({num:te*qe.codedHeight,den:le*qe.codedWidth}),Qe="ap4h"===qe.codec||"ap4x"===qe.codec,xe={muxer:this,track:ee,type:"video",info:{width:qe.codedWidth,height:qe.codedHeight,pixelAspectRatio:se,decoderConfig:qe,requiresAnnexBTransformation:ye,hasAlphaChannel:Qe},timescale:Ye,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ee.source._nominalBitrate??ee.metadata.averageBitrate??0,maxBitrate:ee.source._nominalBitrate??ee.metadata.bitrate??0};return this.trackDatas.push(xe),this.trackDatas.sort(((ee,Pe)=>ee.track.id-Pe.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),xe}getAudioTrackData(ee,Pe,Ne){const Me=this.trackDatas.find((Pe=>Pe.track===ee));if(Me)return Me;wN(Ne,ee.source._codec),Ee(Ne),Ee(Ne.decoderConfig);const qe={...Ne.decoderConfig};let ye=!1;if("aac"===ee.source._codec&&!qe.description){if(!Pe)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const ee=Bq(oN.tempFromBytes(Pe.data));if(!ee)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const Ne=ZP[ee.samplingFrequencyIndex],Me=jP[ee.channelConfiguration];if(void 0===Ne||void 0===Me)throw new Error("Invalid ADTS frame header.");qe.description=KP({objectType:ee.objectType,outputSampleRate:Ne,outputNumberOfChannels:Me}),ye=!0}if(!Pe){if("ac3"===ee.source._codec||"eac3"===ee.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===ee.source._codec)throw new Error("DTS requires a priming packet.")}const Ye={muxer:this,track:ee,type:"audio",info:{numberOfChannels:Ne.decoderConfig.numberOfChannels,sampleRate:Ne.decoderConfig.sampleRate,decoderConfig:qe,requiresPcmTransformation:!this.isFragmented&&XN.includes(ee.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:ye,primingPacket:Pe},timescale:qe.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ee.source._nominalBitrate??ee.metadata.averageBitrate??0,maxBitrate:ee.source._nominalBitrate??ee.metadata.bitrate??0};return this.trackDatas.push(Ye),this.trackDatas.sort(((ee,Pe)=>ee.track.id-Pe.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Ye}getSubtitleTrackData(ee,Pe){const Ne=this.trackDatas.find((Pe=>Pe.track===ee));if(Ne)return Ne;EN(Pe),Ee(Pe),Ee(Pe.config);const Me={muxer:this,track:ee,type:"subtitle",info:{config:Pe.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ee.source._nominalBitrate??ee.metadata.averageBitrate??0,maxBitrate:ee.source._nominalBitrate??ee.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(Me),this.trackDatas.sort(((ee,Pe)=>ee.track.id-Pe.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Me}async addEncodedVideoPacket(ee,Pe,Ne){const Me=await this.mutex.acquire();try{const Me=this.getVideoTrackData(ee,Pe,Ne);let qe=Pe.data;if(Me.info.requiresAnnexBTransformation){const ee=[...wP(qe)].map((ee=>qe.subarray(ee.offset,ee.offset+ee.length)));if(0===ee.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");qe=oP(ee,4)}this.validateTimestamp(Me.track,Pe.timestamp,"key"===Pe.type);const ye=this.createSampleForTrack(Me,qe,Pe.timestamp,Pe.duration,Pe.type);await this.registerSample(Me,ye)}finally{Me()}}async addEncodedAudioPacket(ee,Pe,Ne){const Me=await this.mutex.acquire();try{const Me=this.getAudioTrackData(ee,Pe,Ne);let qe=Pe.data;if(Me.info.requiresAdtsStripping){const ee=Bq(oN.tempFromBytes(qe));if(!ee)throw new Error("Expected ADTS frame, didn\'t get one.");const Pe=null===ee.crcCheck?7:9;qe=qe.subarray(Pe)}this.validateTimestamp(Me.track,Pe.timestamp,"key"===Pe.type);let ye=Pe.timestamp,Ye=Pe.duration;if(Me.info.requiresPcmTransformation){const ee=WN(Me.info.decoderConfig.codec).sampleSize*Me.info.numberOfChannels;if(Ye=qe.byteLength/ee/Me.info.sampleRate,null!==Me.info.expectedNextPcmPacketTimestamp){const ee=ye-Me.info.expectedNextPcmPacketTimestamp;if(ee<.01)ye=Me.info.expectedNextPcmPacketTimestamp;else{const Pe=await this.padWithSilence(Me,Me.info.expectedNextPcmPacketTimestamp,ee);ye=Me.info.expectedNextPcmPacketTimestamp+Pe}}Me.info.expectedNextPcmPacketTimestamp=ye+Ye}const te=this.createSampleForTrack(Me,qe,ye,Ye,Pe.type);await this.registerSample(Me,te)}finally{Me()}}async padWithSilence(ee,Pe,Ne){const Me=Iq(Ne,ee.timescale);if(Ne=Me/ee.timescale,Me>0){const{sampleSize:qe,silentValue:ye}=WN(ee.info.decoderConfig.codec),Ye=Me*ee.info.numberOfChannels,te=new Uint8Array(qe*Ye).fill(ye),le=this.createSampleForTrack(ee,new Uint8Array(te.buffer),Pe,Ne,"key");await this.registerSample(ee,le)}return Ne}async addSubtitleCue(ee,Pe,Ne){const Me=await this.mutex.acquire();try{const Me=this.getSubtitleTrackData(ee,Ne);this.validateTimestamp(Me.track,Pe.timestamp,!0),"webvtt"===ee.source._codec&&(Me.cueQueue.push(Pe),await this.processWebVTTCues(Me,Pe.timestamp))}finally{Me()}}async processWebVTTCues(ee,Pe){for(;ee.cueQueue.length>0;){ee.lastCueEndTimestamp??=Math.min(0,ee.cueQueue[0].timestamp);const Ne=new Set([]);for(const le of ee.cueQueue)Ee(le.timestamp<=Pe),Ee(ee.lastCueEndTimestamp<=le.timestamp+le.duration),Ne.add(Math.max(le.timestamp,ee.lastCueEndTimestamp)),Ne.add(le.timestamp+le.duration);const Me=[...Ne].sort(((ee,Pe)=>ee-Pe)),qe=Me[0],ye=Me[1]??qe;if(Pe<ye)break;if(ee.lastCueEndTimestamp<qe){this.auxWriter.seek(0);const Pe=Hq();this.auxBoxWriter.writeBox(Pe);const Ne=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Me=this.createSampleForTrack(ee,Ne,ee.lastCueEndTimestamp,qe-ee.lastCueEndTimestamp,"key");await this.registerSample(ee,Me),ee.lastCueEndTimestamp=qe}this.auxWriter.seek(0);for(let Pe=0;Pe<ee.cueQueue.length;Pe++){const Ne=ee.cueQueue[Pe];if(Ne.timestamp>=ye)break;fN.lastIndex=0;const Me=fN.test(Ne.text),Ye=Ne.timestamp+Ne.duration;let te=ee.cueToSourceId.get(Ne);if(void 0===te&&ye<Ye&&(te=ee.nextSourceId++,ee.cueToSourceId.set(Ne,te)),Ne.notes){const ee=dq(Ne.notes);this.auxBoxWriter.writeBox(ee)}const le=Xq(Ne.text,Me?qe:null,Ne.identifier??null,Ne.settings??null,te??null);this.auxBoxWriter.writeBox(le),Ye===ye&&ee.cueQueue.splice(Pe--,1)}const Ye=this.auxTarget._getSlice(0,this.auxWriter.getPos()),te=this.createSampleForTrack(ee,Ye,qe,ye-qe,"key");await this.registerSample(ee,te),ee.lastCueEndTimestamp=ye}}createSampleForTrack(ee,Pe,Ne,Me,qe){return{timestamp:Ne,decodeTimestamp:Ne,duration:Me,data:Pe,size:Pe.byteLength,type:qe,timescaleUnitsToNextSample:Iq(Me,ee.timescale)}}processTimestamps(ee,Pe){if(0===ee.timestampProcessingQueue.length)return;if("audio"===ee.type&&ee.info.requiresPcmTransformation){Ee(!this.isFragmented),ee.startTimestampOffset??=ee.timestampProcessingQueue[0].timestamp;let Pe=0;for(let Ne=0;Ne<ee.timestampProcessingQueue.length;Ne++){const Me=ee.timestampProcessingQueue[Ne];Pe+=Iq(Me.duration,ee.timescale)}if(0===ee.timeToSampleTable.length)ee.timeToSampleTable.push({sampleCount:Pe,sampleDelta:1});else{Be(ee.timeToSampleTable).sampleCount+=Pe}return void(ee.timestampProcessingQueue.length=0)}const Ne=ee.timestampProcessingQueue.map((ee=>ee.timestamp)).sort(((ee,Pe)=>ee-Pe));this.isFragmented?ee.startTimestampOffset??=Math.min(Ne[0],0):ee.startTimestampOffset??=Ne[0];for(let Me=0;Me<ee.timestampProcessingQueue.length;Me++){const Pe=ee.timestampProcessingQueue[Me];Pe.decodeTimestamp=Ne[Me];const qe=Iq(Pe.timestamp-Pe.decodeTimestamp,ee.timescale),ye=Iq(Pe.duration,ee.timescale);if(null!==ee.lastTimescaleUnits){Ee(ee.lastSample);const Ne=Iq(Pe.decodeTimestamp,ee.timescale,!1),Me=Math.round(Ne-ee.lastTimescaleUnits);if(Ee(Me>=0),ee.lastTimescaleUnits+=Me,ee.lastSample.timescaleUnitsToNextSample=Me,!this.isFragmented){let Pe=Be(ee.timeToSampleTable);if(Ee(Pe),1===Pe.sampleCount){Pe.sampleDelta=Me;const Ne=ee.timeToSampleTable[ee.timeToSampleTable.length-2];Ne&&Ne.sampleDelta===Me&&(Ne.sampleCount++,ee.timeToSampleTable.pop(),Pe=Ne)}else Pe.sampleDelta!==Me&&(Pe.sampleCount--,ee.timeToSampleTable.push(Pe={sampleCount:1,sampleDelta:Me}));Pe.sampleDelta===ye?Pe.sampleCount++:ee.timeToSampleTable.push({sampleCount:1,sampleDelta:ye});const Ne=Be(ee.compositionTimeOffsetTable);Ee(Ne),Ne.sampleCompositionTimeOffset===qe?Ne.sampleCount++:ee.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:qe})}}else ee.lastTimescaleUnits=Iq(Pe.decodeTimestamp,ee.timescale,!1),this.isFragmented||(ee.timeToSampleTable.push({sampleCount:1,sampleDelta:ye}),ee.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:qe}));ee.lastSample=Pe}if(ee.timestampProcessingQueue.length=0,Ee(ee.lastSample),Ee(null!==ee.lastTimescaleUnits),void 0!==Pe&&0===ee.lastSample.timescaleUnitsToNextSample){Ee("key"===Pe.type);const Ne=Iq(Pe.timestamp,ee.timescale,!1),Me=Math.round(Ne-ee.lastTimescaleUnits);ee.lastSample.timescaleUnitsToNextSample=Me}}async registerSample(ee,Pe){"key"===Pe.type&&this.processTimestamps(ee,Pe),ee.timestampProcessingQueue.push(Pe),this.isFragmented?(ee.sampleQueue.push(Pe),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(ee,Pe):await this.addSampleToTrack(ee,Pe)}async addSampleToTrack(ee,Pe){if(!this.isFragmented&&(ee.samples.push(Pe),"reserve"===this.fastStart)){const Pe=ee.track.metadata.maximumPacketCount;if(Ee(void 0!==Pe),ee.samples.length>Pe)throw new Error(`Track #${ee.track.id} has already reached the maximum packet count (${Pe}). Either add less packets or increase the maximum packet count.`)}let Ne=!1;if(ee.currentChunk){ee.currentChunk.startTimestamp=Math.min(ee.currentChunk.startTimestamp,Pe.timestamp);const Me=Pe.timestamp-ee.currentChunk.startTimestamp;if(this.isFragmented){const qe=this.trackDatas.every((Ne=>{if(ee===Ne)return"key"===Pe.type;const Me=Ne.sampleQueue[0];return Me?"key"===Me.type:Ne.closed}));Me>=this.minimumFragmentDuration&&qe&&Pe.timestamp>this.maxWrittenTimestamp&&(Ne=!0,await this.finalizeFragment())}else Ne=Me>=.5}else Ne=!0;Ne&&(ee.currentChunk&&await this.finalizeCurrentChunk(ee),ee.currentChunk={startTimestamp:Pe.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),Ee(ee.currentChunk),ee.currentChunk.samples.push(Pe),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,Pe.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,Pe.timestamp+Pe.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,Pe.timestamp))}async finalizeCurrentChunk(ee){if(Ee(!this.isFragmented),Ee(this.writer),!ee.currentChunk)return;ee.finalizedChunks.push(ee.currentChunk),this.finalizedChunks.push(ee.currentChunk);let Pe=ee.currentChunk.samples.length;if("audio"===ee.type&&ee.info.requiresPcmTransformation&&(Pe=ee.currentChunk.samples.reduce(((Pe,Ne)=>Pe+Iq(Ne.duration,ee.timescale)),0)),0!==ee.compactlyCodedChunkTable.length&&Be(ee.compactlyCodedChunkTable).samplesPerChunk===Pe||ee.compactlyCodedChunkTable.push({firstChunk:ee.finalizedChunks.length,samplesPerChunk:Pe}),"in-memory"!==this.fastStart){ee.currentChunk.offset=this.writer.getPos();for(const Pe of ee.currentChunk.samples)Ee(Pe.data),this.writer.write(Pe.data),Pe.data=null;await this.writer.flush()}else ee.currentChunk.offset=0}async interleaveSamples(){let ee=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(Ee(this.isFragmented),ee||this.allTracksAreKnown())ee:for(;;){let Pe=null,Ne=1/0;for(const qe of this.trackDatas){if(!ee&&0===qe.sampleQueue.length&&!qe.closed)break ee;qe.sampleQueue.length>0&&qe.sampleQueue[0].timestamp<Ne&&(Pe=qe,Ne=qe.sampleQueue[0].timestamp)}if(!Pe)break;const Me=Pe.sampleQueue.shift();await this.addSampleToTrack(Pe,Me)}}async finalizeFragment(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(Ee(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const ee=this.initBoxWriter??this.boxWriter;Ee(ee),this.formatOptions.onMoov&&ee.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const Pe=HM(this);if(ee.writeBox(Pe),this.formatOptions.onMoov){const{data:Pe,start:Ne}=ee.writer.stopTrackingWrites();this.formatOptions.onMoov(Pe,Ne)}if(this.isCmaf){Ee(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new iN(this.writer);const ee=this.boxWriter.measureBox(mM()),Pe=this.boxWriter.measureBox(hM(this,0));this.segmentHeaderSize=ee+Pe,this.writer.seek(this.segmentHeaderSize)}}Ee(this.writer),Ee(this.boxWriter);const Pe=this.trackDatas.filter((ee=>ee.currentChunk));if(0===Pe.length)return void(ee&&await this.writer.flush());const Ne=this.nextFragmentNumber++,Me=lq(Ne,Pe),qe=this.writer.getPos(),ye=qe+this.boxWriter.measureBox(Me);let Ye=ye+8,te=1/0;for(let Re=0;Re<Pe.length;Re++){const ee=Pe[Re];Ee(ee.currentChunk),Ee(null!==ee.startTimestampOffset),ee.currentChunk.offset=Ye,ee.currentChunk.moofOffset=qe,ee.currentChunk.trafIndex=Re,ee.currentChunk.startTimestamp-=ee.startTimestampOffset;for(const Pe of ee.currentChunk.samples)Ye+=Pe.size,Pe.timestamp-=ee.startTimestampOffset,Pe.decodeTimestamp-=ee.startTimestampOffset;te=Math.min(te,ee.currentChunk.startTimestamp)}const le=Ye-ye,se=le>=2**32;if(se)for(const Re of Pe)Re.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const Qe=lq(Ne,Pe);if(this.boxWriter.writeBox(Qe),this.formatOptions.onMoof){const{data:ee,start:Pe}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(ee,Pe,te)}Ee(this.writer.getPos()===ye),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const xe=uM(se);xe.size=le,this.boxWriter.writeBox(xe),this.writer.seek(ye+(se?16:8));for(const Re of Pe)for(const ee of Re.currentChunk.samples)this.writer.write(ee.data),ee.data=null;if(this.formatOptions.onMdat){const{data:ee,start:Pe}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ee,Pe)}for(const Re of Pe)Re.finalizedChunks.push(Re.currentChunk),this.finalizedChunks.push(Re.currentChunk),Re.currentChunk=null;ee&&await this.writer.flush()}async registerSampleFastStartReserve(ee,Pe){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(ee,Pe)):ee.sampleQueue.push(Pe)}async createFastStartReserveMdat(){Ee(this.writer),Ee(this.boxWriter),this.ensureOneEnabledTrack();const ee=HM(this),Pe=this.boxWriter.measureBox(ee)+this.computeSampleTableSizeUpperBound()+4096;Ee(null!==this.ftypSize),this.writer.seek(this.ftypSize+Pe),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=uM(!0),this.boxWriter.writeBox(this.mdat);for(const Ne of this.trackDatas){for(const ee of Ne.sampleQueue)await this.addSampleToTrack(Ne,ee);Ne.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){Ee("reserve"===this.fastStart);let ee=0;for(const Pe of this.trackDatas){const Ne=Pe.track.metadata.maximumPacketCount;Ee(void 0!==Ne),ee+=8*Math.ceil(2/3*Ne),ee+=4*Ne,ee+=8*Math.ceil(2/3*Ne),ee+=12*Math.ceil(2/3*Ne),ee+=4*Ne,ee+=8*Ne}return ee}async onTrackClose(ee){const Pe=await this.mutex.acquire(),Ne=this.trackDatas.find((Pe=>Pe.track===ee));Ne&&(Ne.closed=!0,"subtitle"===Ne.type&&"webvtt"===ee.source._codec&&await this.processWebVTTCues(Ne,1/0),this.processTimestamps(Ne)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),Pe()}ensureOneEnabledTrack(){for(const ee of["video","audio","subtitle"]){const Pe=this.trackDatas.filter((Pe=>Pe.type===ee));if(0===Pe.length)continue;if(!Pe.some((ee=>!1!==ee.track.metadata.disposition?.default))){const ee=Pe[0];ee.track.metadata.disposition={...ee.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){Ee(this.isFragmented);const ee=await this.mutex.acquire();try{for(const ee of this.trackDatas)"subtitle"===ee.type&&"webvtt"===ee.track.source._codec&&await this.processWebVTTCues(ee,1/0),this.processTimestamps(ee);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{ee()}}async finalize(){const ee=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const Ne of this.trackDatas)Ne.closed=!0,"subtitle"===Ne.type&&"webvtt"===Ne.track.source._codec&&await this.processWebVTTCues(Ne,1/0),this.processTimestamps(Ne);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const Ne of this.trackDatas){await this.finalizeCurrentChunk(Ne);const ee=iq(Ne);if(ee>0){let Pe=0;for(const ee of Ne.samples)Pe+=ee.size;Ne.avgBitrate=Math.round(8*Pe/ee)}else Ne.avgBitrate=0;let Pe=0,Me=0,qe=0;for(let ye=0;ye<Ne.samples.length;ye++){const ee=Ne.samples[ye];for(Me+=ee.size;ee.decodeTimestamp-Ne.samples[Pe].decodeTimestamp>=1;)Me-=Ne.samples[Pe].size,Pe++;qe=Math.max(qe,Me)}if(Ne.maxBitrate=8*qe,null!==Ne.startTimestampOffset)for(let ye=0;ye<Ne.samples.length;ye++){const ee=Ne.samples[ye];ee.timestamp-=Ne.startTimestampOffset,ee.decodeTimestamp-=Ne.startTimestampOffset}}if(Ee(this.writer),Ee(this.boxWriter),"in-memory"===this.fastStart){let ee;this.mdat=uM(!1);for(let Ne=0;Ne<2;Ne++){const Pe=HM(this),Ne=this.boxWriter.measureBox(Pe);ee=this.boxWriter.measureBox(this.mdat);let Me=this.writer.getPos()+Ne+ee;for(const qe of this.finalizedChunks){qe.offset=Me;for(const{data:Pe}of qe.samples)Ee(Pe),Me+=Pe.byteLength,ee+=Pe.byteLength}if(Me<2**32)break;ee>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const Pe=HM(this);if(this.boxWriter.writeBox(Pe),this.formatOptions.onMoov){const{data:ee,start:Pe}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ee,Pe)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=ee,this.boxWriter.writeBox(this.mdat);for(const Ne of this.finalizedChunks)for(const ee of Ne.samples)Ee(ee.data),this.writer.write(ee.data),ee.data=null;if(this.formatOptions.onMdat){const{data:ee,start:Pe}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ee,Pe)}}else if(this.isFragmented)if(this.isCmaf){const ee=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(mM()),this.boxWriter.writeBox(hM(this,ee))}else{const ee=this.writer.getPos(),Ne=(Pe=this.trackDatas,RM("mfra",void 0,[...Pe.map(hq),uq()]));this.boxWriter.writeBox(Ne);const Me=this.writer.getPos()-ee;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(Me)}else{Ee(this.mdat);const ee=this.boxWriter.offsets.get(this.mdat);Ee(void 0!==ee);const Pe=this.writer.getPos()-ee;if(this.mdat.size=Pe,this.mdat.largeSize=Pe>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:ee,start:Pe}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ee,Pe)}const Ne=HM(this);if("reserve"===this.fastStart){Ee(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Ne);const ee=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:ee})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Ne);if(this.formatOptions.onMoov){const{data:ee,start:Pe}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ee,Pe)}}var Pe;ee()}}var cq;!function(ee){ee[ee.EBML=440786851]="EBML",ee[ee.EBMLVersion=17030]="EBMLVersion",ee[ee.EBMLReadVersion=17143]="EBMLReadVersion",ee[ee.EBMLMaxIDLength=17138]="EBMLMaxIDLength",ee[ee.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",ee[ee.DocType=17026]="DocType",ee[ee.DocTypeVersion=17031]="DocTypeVersion",ee[ee.DocTypeReadVersion=17029]="DocTypeReadVersion",ee[ee.Void=236]="Void",ee[ee.Segment=408125543]="Segment",ee[ee.SeekHead=290298740]="SeekHead",ee[ee.Seek=19899]="Seek",ee[ee.SeekID=21419]="SeekID",ee[ee.SeekPosition=21420]="SeekPosition",ee[ee.Duration=17545]="Duration",ee[ee.Info=357149030]="Info",ee[ee.TimestampScale=2807729]="TimestampScale",ee[ee.MuxingApp=19840]="MuxingApp",ee[ee.WritingApp=22337]="WritingApp",ee[ee.Tracks=374648427]="Tracks",ee[ee.TrackEntry=174]="TrackEntry",ee[ee.TrackNumber=215]="TrackNumber",ee[ee.TrackUID=29637]="TrackUID",ee[ee.TrackType=131]="TrackType",ee[ee.FlagEnabled=185]="FlagEnabled",ee[ee.FlagDefault=136]="FlagDefault",ee[ee.FlagForced=21930]="FlagForced",ee[ee.FlagOriginal=21934]="FlagOriginal",ee[ee.FlagHearingImpaired=21931]="FlagHearingImpaired",ee[ee.FlagVisualImpaired=21932]="FlagVisualImpaired",ee[ee.FlagCommentary=21935]="FlagCommentary",ee[ee.FlagLacing=156]="FlagLacing",ee[ee.Name=21358]="Name",ee[ee.Language=2274716]="Language",ee[ee.LanguageBCP47=2274717]="LanguageBCP47",ee[ee.CodecID=134]="CodecID",ee[ee.CodecPrivate=25506]="CodecPrivate",ee[ee.CodecDelay=22186]="CodecDelay",ee[ee.SeekPreRoll=22203]="SeekPreRoll",ee[ee.DefaultDuration=2352003]="DefaultDuration",ee[ee.Video=224]="Video",ee[ee.PixelWidth=176]="PixelWidth",ee[ee.PixelHeight=186]="PixelHeight",ee[ee.DisplayWidth=21680]="DisplayWidth",ee[ee.DisplayHeight=21690]="DisplayHeight",ee[ee.DisplayUnit=21682]="DisplayUnit",ee[ee.AlphaMode=21440]="AlphaMode",ee[ee.Audio=225]="Audio",ee[ee.SamplingFrequency=181]="SamplingFrequency",ee[ee.Channels=159]="Channels",ee[ee.BitDepth=25188]="BitDepth",ee[ee.SimpleBlock=163]="SimpleBlock",ee[ee.BlockGroup=160]="BlockGroup",ee[ee.Block=161]="Block",ee[ee.BlockAdditions=30113]="BlockAdditions",ee[ee.BlockMore=166]="BlockMore",ee[ee.BlockAdditional=165]="BlockAdditional",ee[ee.BlockAddID=238]="BlockAddID",ee[ee.BlockDuration=155]="BlockDuration",ee[ee.ReferenceBlock=251]="ReferenceBlock",ee[ee.Cluster=524531317]="Cluster",ee[ee.Timestamp=231]="Timestamp",ee[ee.Cues=475249515]="Cues",ee[ee.CuePoint=187]="CuePoint",ee[ee.CueTime=179]="CueTime",ee[ee.CueTrackPositions=183]="CueTrackPositions",ee[ee.CueTrack=247]="CueTrack",ee[ee.CueClusterPosition=241]="CueClusterPosition",ee[ee.Colour=21936]="Colour",ee[ee.MatrixCoefficients=21937]="MatrixCoefficients",ee[ee.TransferCharacteristics=21946]="TransferCharacteristics",ee[ee.Primaries=21947]="Primaries",ee[ee.Range=21945]="Range",ee[ee.Projection=30320]="Projection",ee[ee.ProjectionType=30321]="ProjectionType",ee[ee.ProjectionPoseYaw=30323]="ProjectionPoseYaw",ee[ee.ProjectionPosePitch=30324]="ProjectionPosePitch",ee[ee.ProjectionPoseRoll=30325]="ProjectionPoseRoll",ee[ee.Attachments=423732329]="Attachments",ee[ee.AttachedFile=24999]="AttachedFile",ee[ee.FileDescription=18046]="FileDescription",ee[ee.FileName=18030]="FileName",ee[ee.FileMediaType=18016]="FileMediaType",ee[ee.FileData=18012]="FileData",ee[ee.FileUID=18094]="FileUID",ee[ee.Chapters=272869232]="Chapters",ee[ee.Tags=307544935]="Tags",ee[ee.Tag=29555]="Tag",ee[ee.Targets=25536]="Targets",ee[ee.TargetTypeValue=26826]="TargetTypeValue",ee[ee.TargetType=25546]="TargetType",ee[ee.TagTrackUID=25541]="TagTrackUID",ee[ee.TagEditionUID=25545]="TagEditionUID",ee[ee.TagChapterUID=25540]="TagChapterUID",ee[ee.TagAttachmentUID=25542]="TagAttachmentUID",ee[ee.SimpleTag=26568]="SimpleTag",ee[ee.TagName=17827]="TagName",ee[ee.TagLanguage=17530]="TagLanguage",ee[ee.TagString=17543]="TagString",ee[ee.TagBinary=17541]="TagBinary",ee[ee.ContentEncodings=28032]="ContentEncodings",ee[ee.ContentEncoding=25152]="ContentEncoding",ee[ee.ContentEncodingOrder=20529]="ContentEncodingOrder",ee[ee.ContentEncodingScope=20530]="ContentEncodingScope",ee[ee.ContentCompression=20532]="ContentCompression",ee[ee.ContentCompAlgo=16980]="ContentCompAlgo",ee[ee.ContentCompSettings=16981]="ContentCompSettings",ee[ee.ContentEncryption=20533]="ContentEncryption"}(cq||(cq={}));cq.EBML,cq.Segment,cq.SeekHead,cq.Info,cq.Cluster,cq.Tracks,cq.Cues,cq.Attachments,cq.Chapters,cq.Tags;const aq=new Uint32Array(256);for(let Ty=0;Ty<256;Ty++){let ee=Ty<<24;for(let Pe=0;Pe<8;Pe++)ee=2147483648&ee?ee<<1^79764919:ee<<1;aq[Ty]=ee>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const bq=new Uint32Array(256);for(let Ty=0;Ty<256;Ty++){let ee=Ty<<24;for(let Pe=0;Pe<8;Pe++)ee=2147483648&ee?ee<<1^79764919:ee<<1;bq[Ty]=ee>>>0&4294967295}const ey=ee=>{let Pe=4294967295;for(let Ne=0;Ne<ee.length;Ne++){const Me=ee[Ne];Pe=(Pe<<8^bq[Pe>>>24^Me])>>>0}return Pe},Py=new Uint8Array(16);{const ee=Oe(Py);Py[0]=0,ee.setUint16(1,45069,!1),ee.setUint16(3,1,!1),Py[5]=193,Py[6]=0,Py[7]=0,ee.setUint16(8,1,!1),ee.setUint16(10,61440,!1),ee.setUint32(12,ey(Py.subarray(0,12)),!1)}const Ny=new Uint8Array(0);class My{constructor(ee,Pe,Ne,Me){let qe=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,ye=arguments.length>5?arguments[5]:void 0,Ye=arguments.length>6?arguments[6]:void 0;if(this.data=ee,this.type=Pe,this.timestamp=Ne,this.duration=Me,this.sequenceNumber=qe,ee===Ny&&void 0===ye)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===ye&&(ye=ee.byteLength),!(ee instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==Pe&&"delta"!==Pe)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(Ne))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(Me)||Me<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(qe))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(ye)||ye<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==Ye&&("object"!==typeof Ye||!Ye))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==Ye?.alpha&&!(Ye.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==Ye?.alphaByteLength&&(!Number.isInteger(Ye.alphaByteLength)||Ye.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=ye,this.sideData=Ye??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===Ny}get microsecondTimestamp(){return Math.trunc(xP*this.timestamp)}get microsecondDuration(){return Math.trunc(xP*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:ee,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(ee,Pe){if(!(ee instanceof EncodedVideoChunk||ee instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const Ne=new Uint8Array(ee.byteLength);return ee.copyTo(Ne),new My(Ne,ee.type,ee.timestamp/1e6,(ee.duration??0)/1e6,void 0,void 0,Pe)}clone(ee){if(void 0!==ee&&("object"!==typeof ee||null===ee))throw new TypeError("options, when provided, must be an object.");if(void 0!==ee?.data&&!(ee.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==ee?.type&&"key"!==ee.type&&"delta"!==ee.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==ee?.timestamp&&!Number.isFinite(ee.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==ee?.duration&&!Number.isFinite(ee.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==ee?.sequenceNumber&&!Number.isFinite(ee.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==ee?.sideData&&("object"!==typeof ee.sideData||null===ee.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new My(ee?.data??this.data,ee?.type??this.type,ee?.timestamp??this.timestamp,ee?.duration??this.duration,ee?.sequenceNumber??this.sequenceNumber,this.byteLength,ee?.sideData??this.sideData)}}var qy;!function(ee){ee[ee.PCM=1]="PCM",ee[ee.IEEE_FLOAT=3]="IEEE_FLOAT",ee[ee.ALAW=6]="ALAW",ee[ee.MULAW=7]="MULAW",ee[ee.EXTENSIBLE=65534]="EXTENSIBLE"}(qy||(qy={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let yy=-1/0,Yy=-1/0,ty=null;"undefined"!==typeof FinalizationRegistry&&(ty=new FinalizationRegistry((ee=>{const Pe=performance.now();"video"===ee.type?(Pe-yy>=1e3&&(JP._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),yy=Pe),"undefined"!==typeof VideoFrame&&ee.data instanceof VideoFrame&&ee.data.close()):(Pe-Yy>=1e3&&(JP._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),Yy=Pe),"undefined"!==typeof AudioData&&ee.data instanceof AudioData&&ee.data.close())})));const ly=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(ly);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class sy{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(ee){}close(){if(this._closingPromise)return;const ee=this._connectedTrack;if(!ee)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===ee.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==ee.output.state&&"finalized"!==ee.output.state&&ee.output._muxer.onTrackClose(ee)})()}async _flushOrWaitForOngoingClose(ee){return this._closingPromise??=(async()=>{await this._flushAndClose(ee),this._closed=!0})()}}class Qy extends sy{constructor(ee){if(super(),!HN.includes(ee))throw new TypeError(`Invalid video codec \'${ee}\'. Must be one of: ${HN.join(", ")}.`);this._codec=ee}}const xy=(ee,Pe)=>{if(ee.metadata.hasOnlyKeyPackets&&"key"!==Pe.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class Ry extends Qy{constructor(ee){super(ee)}add(ee,Pe){if(!(ee instanceof My))throw new TypeError("packet must be an EncodedPacket.");if(ee.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==Pe&&(!Pe||"object"!==typeof Pe))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),xy(this._connectedTrack,ee),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,ee,Pe)}}class Ly extends sy{constructor(ee){if(super(),!VN.includes(ee))throw new TypeError(`Invalid audio codec \'${ee}\'. Must be one of: ${VN.join(", ")}.`);this._codec=ee}}class my extends sy{constructor(ee){if(super(),!FN.includes(ee))throw new TypeError(`Invalid subtitle codec \'${ee}\'. Must be one of: ${FN.join(", ")}.`);this._codec=ee}}class hy{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((ee=>HN.includes(ee)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((ee=>VN.includes(ee)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((ee=>FN.includes(ee)))}_codecUnsupportedHint(ee){return""}_isFragmentedIsobmff(){return!1}}class uy extends hy{constructor(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!ee||"object"!==typeof ee)throw new TypeError("options must be an object.");if(void 0!==ee.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(ee.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==ee.minimumFragmentDuration&&(!hP(ee.minimumFragmentDuration)||ee.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==ee.onFtyp&&"function"!==typeof ee.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==ee.onMoov&&"function"!==typeof ee.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==ee.onMdat&&"function"!==typeof ee.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==ee.onMoof&&"function"!==typeof ee.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==ee.metadataFormat&&!["mdir","mdta","udta","auto"].includes(ee.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=ee}getSupportedTrackCounts(){const ee=2**32-1;return{video:{min:0,max:ee},audio:{min:0,max:ee},subtitle:{min:0,max:ee},total:{min:0,max:ee}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(ee){return new Oq(ee,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class Hy extends uy{constructor(ee){super(ee)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...HN,...dN,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...FN]}_codecUnsupportedHint(ee){return(new dy).getSupportedCodecs().includes(ee)?" Switching to MOV will grant support for this codec.":""}}class Xy extends uy{constructor(ee){super(ee)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...HN,...dN,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...FN]}}class dy extends uy{constructor(ee){super(ee)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...HN,...VN]}_codecUnsupportedHint(ee){return(new Hy).getSupportedCodecs().includes(ee)?" Switching to MP4 will grant support for this codec.":""}}const Vy=["video","audio","subtitle"];class Fy{constructor(ee,Pe,Ne,Me,qe){this.id=ee,this.output=Pe,this.type=Ne,this.source=Me,this.metadata=qe}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(ee){if(!(ee instanceof Fy))throw new TypeError("other must be an OutputTrack.");if(this===ee)return!1;const Pe=HP(this.metadata.group),Ne=HP(ee.metadata.group);for(const Me of Pe){if(this.type!==ee.type&&Ne.some((ee=>Me===ee)))return!0;if(Ne.some((ee=>Me._pairedGroups.has(ee))))return!0}return!1}}class Sy extends Fy{constructor(ee,Pe,Ne,Me){super(ee,Pe,"video",Ne,Me)}}class Zy extends Fy{constructor(ee,Pe,Ne,Me){super(ee,Pe,"audio",Ne,Me)}}class jy extends Fy{constructor(ee,Pe,Ne,Me){super(ee,Pe,"subtitle",Ne,Me)}}class Ky{constructor(){this._pairedGroups=new Set}pairWith(ee){if(!(ee instanceof Ky))throw new TypeError("other must be an OutputTrackGroup.");if(this===ee)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(ee),ee._pairedGroups.add(this)}}const zy=ee=>{if(!ee||"object"!==typeof ee)throw new TypeError("metadata must be an object.");if(void 0!==ee.languageCode&&(Pe=ee.languageCode,!QP.test(Pe)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var Pe;if(void 0!==ee.name&&"string"!==typeof ee.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==ee.disposition&&(ee=>{if(!ee||"object"!==typeof ee)throw new TypeError("disposition must be an object.");if(void 0!==ee.default&&"boolean"!==typeof ee.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==ee.primary&&"boolean"!==typeof ee.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==ee.forced&&"boolean"!==typeof ee.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==ee.original&&"boolean"!==typeof ee.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==ee.commentary&&"boolean"!==typeof ee.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==ee.hearingImpaired&&"boolean"!==typeof ee.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==ee.visuallyImpaired&&"boolean"!==typeof ee.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(ee.disposition),void 0!==ee.maximumPacketCount&&(!Number.isInteger(ee.maximumPacketCount)||ee.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==ee.bitrate&&(!Number.isFinite(ee.bitrate)||ee.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==ee.averageBitrate&&(!Number.isFinite(ee.averageBitrate)||ee.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==ee.group&&!(ee.group instanceof Ky)&&(!Array.isArray(ee.group)||ee.group.some((ee=>!(ee instanceof Ky)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class Wy extends XP{get target(){const ee="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(ee);const Pe=this._getRootTarget();if(LP(Pe))throw new TypeError(ee);return Pe}constructor(ee){if(super(),this.state="pending",this.defaultTrackGroup=new Ky,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new qP,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!ee||"object"!==typeof ee)throw new TypeError("options must be an object.");if(!(ee.format instanceof hy))throw new TypeError("options.format must be an OutputFormat.");if(!(ee.target instanceof wq||ee.target instanceof rq))throw new TypeError("options.target must be a Target or a PathedTarget.");if(ee.target instanceof wq&&this._rememberTarget(ee.target),void 0!==ee.initTarget&&!(ee.initTarget instanceof wq)&&"function"!==typeof ee.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==ee.onFinalize&&"function"!==typeof ee.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=ee.format,this.lR=ee.target,this._onFinalize=ee.onFinalize??null,this._initTarget=ee.initTarget??null,this._initTarget instanceof wq&&this._rememberTarget(this._initTarget),this._muxer=ee.format._createMuxer(this)}_getTargetValidated(ee){Ee(this.lR instanceof rq);const Pe=this.lR.getTarget(ee),Ne=ee=>{if(!(ee instanceof wq))throw new TypeError("getTarget must return a Target.");return ee};return LP(Pe)?Pe.then(Ne):Ne(Pe)}async _getTarget(ee){Ee(this.lR instanceof rq);const Pe=await this._getTargetValidated(ee);return this._emit("target",{target:Pe,request:ee,isRoot:ee.isRoot}),"canceled"===this.state?await Pe._close():this._rememberTarget(Pe),Pe}_rememberTarget(ee){this._unfinalizedTargets.add(ee),ee.on("finalized",(()=>this._unfinalizedTargets.delete(ee)),{once:!0})}async _getInitTarget(){if(Ee(null!==this._initTarget),this._initTarget instanceof wq)return this._initTarget;const ee=await this._initTarget();return"canceled"===this.state?await ee._close():this._rememberTarget(ee),ee}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.lR instanceof wq)return this._emit("target",{target:this.lR,request:null,isRoot:!0}),this._rootTarget=this.lR,this.lR;const ee={path:this.lR.rootPath,isRoot:!0,mimeType:this.format.mimeType},Pe=this._getTargetValidated(ee),Ne=Pe=>("canceled"===this.state?Pe._close():this._rememberTarget(Pe),this._emit("target",{target:Pe,request:ee,isRoot:!0}),this._rootTarget=Pe,Pe);return LP(Pe)?this._rootTargetPromise=Pe.then(Ne):Ne(Pe)}_getRootWriter(ee){return this._rootWriterPromise??=(async()=>{const Pe=await this._getRootTarget(),Ne=new Uq(Pe,"boolean"===typeof ee?ee:ee(Pe));return Ne.start(),Ne})()}addVideoTrack(ee){let Pe=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ee instanceof Qy))throw new TypeError("source must be a VideoSource.");if(zy(Pe),void 0!==Pe.rotation&&![0,90,180,270].includes(Pe.rotation))throw new TypeError(`Invalid video rotation: ${Pe.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==Pe.flip&&"boolean"!==typeof Pe.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==Pe.transformationMatrix&&(!Array.isArray(Pe.transformationMatrix)||9!==Pe.transformationMatrix.length||!Pe.transformationMatrix.every((ee=>Number.isFinite(ee)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==Pe.frameRate&&(!Number.isFinite(Pe.frameRate)||Pe.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${Pe.frameRate}. Must be a positive number.`);if(void 0!==Pe.hasOnlyKeyPackets&&"boolean"!==typeof Pe.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==Pe.canBeTransparent&&"boolean"!==typeof Pe.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==Pe.decoderConfig&&nN({decoderConfig:Pe.decoderConfig},ee._codec),void 0!==Pe.primingPacket){if(!(Pe.primingPacket instanceof My))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Pe.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Ne={...Pe};return Ne.group??=this.defaultTrackGroup,this._addTrack(new Sy(this.tracks.length+1,this,ee,Ne))}addAudioTrack(ee){let Pe=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ee instanceof Ly))throw new TypeError("source must be an AudioSource.");if(zy(Pe),void 0!==Pe.decoderConfig&&wN({decoderConfig:Pe.decoderConfig},ee._codec),void 0!==Pe.primingPacket){if(!(Pe.primingPacket instanceof My))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Pe.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Ne={...Pe};return Ne.group??=this.defaultTrackGroup,this._addTrack(new Zy(this.tracks.length+1,this,ee,Ne))}addSubtitleTrack(ee){let Pe=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ee instanceof my))throw new TypeError("source must be a SubtitleSource.");zy(Pe);const Ne={...Pe};return Ne.group??=this.defaultTrackGroup,this._addTrack(new jy(this.tracks.length+1,this,ee,Ne))}setMetadataTags(ee){if((ee=>{if(!ee||"object"!==typeof ee)throw new TypeError("tags must be an object.");if(void 0!==ee.title&&"string"!==typeof ee.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==ee.description&&"string"!==typeof ee.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==ee.artist&&"string"!==typeof ee.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==ee.album&&"string"!==typeof ee.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==ee.albumArtist&&"string"!==typeof ee.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==ee.trackNumber&&(!Number.isInteger(ee.trackNumber)||ee.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==ee.tracksTotal&&(!Number.isInteger(ee.tracksTotal)||ee.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==ee.discNumber&&(!Number.isInteger(ee.discNumber)||ee.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==ee.discsTotal&&(!Number.isInteger(ee.discsTotal)||ee.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==ee.genre&&"string"!==typeof ee.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==ee.date&&(!(ee.date instanceof Date)||Number.isNaN(ee.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==ee.beatsPerMinute&&(!Number.isInteger(ee.beatsPerMinute)||ee.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==ee.lyrics&&"string"!==typeof ee.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==ee.images){if(!Array.isArray(ee.images))throw new TypeError("tags.images, when provided, must be an array.");for(const Pe of ee.images){if(!Pe||"object"!==typeof Pe)throw new TypeError("Each image in tags.images must be an object.");if(!(Pe.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof Pe.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(Pe.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==ee.comment&&"string"!==typeof ee.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==ee.raw){if(!ee.raw||"object"!==typeof ee.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const Pe of Object.values(ee.raw))if(null!==Pe&&"string"!==typeof Pe&&(!Array.isArray(Pe)||!Pe.every((ee=>"string"===typeof ee)))&&!(Pe instanceof Uint8Array)&&!(Pe instanceof VP)&&!(Pe instanceof FP)&&!dP(Pe))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(ee),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=ee}_addTrack(ee){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(ee.source._connectedTrack)throw new Error("Source is already used for a track.");const Pe=this.format.getSupportedTrackCounts(),Ne=this.tracks.reduce(((Pe,Ne)=>Pe+(Ne.type===ee.type?1:0)),0),Me=Pe[ee.type].max;if(Ne===Me)throw new Error(0===Me?`${this.format._name} does not support ${ee.type} tracks.`:`${this.format._name} does not support more than ${Me} ${ee.type} track`+(1===Me?"":"s")+".");const qe=Pe.total.max;if(this.tracks.length===qe)throw new Error(`${this.format._name} does not support more than ${qe} tracks`+(1===qe?"":"s")+" in total.");if(ee.isVideoTrack()){const Pe=this.format.getSupportedVideoCodecs();if(0===Pe.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(ee.source._codec));if(!Pe.includes(ee.source._codec))throw new Error(`Codec \'${ee.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${Pe.map((ee=>`\'${ee}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ee.source._codec))}else if(ee.isAudioTrack()){const Pe=this.format.getSupportedAudioCodecs();if(0===Pe.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(ee.source._codec));if(!Pe.includes(ee.source._codec))throw new Error(`Codec \'${ee.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Pe.map((ee=>`\'${ee}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ee.source._codec))}else if(ee.isSubtitleTrack()){const Pe=this.format.getSupportedSubtitleCodecs();if(0===Pe.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(ee.source._codec));if(!Pe.includes(ee.source._codec))throw new Error(`Codec \'${ee.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Pe.map((ee=>`\'${ee}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ee.source._codec))}return this.tracks.push(ee),ee.source._connectedTrack=ee,ee}hasEnoughTracks(){const ee=this.format.getSupportedTrackCounts();for(const Ne of Vy){if(this.tracks.reduce(((ee,Pe)=>ee+(Pe.type===Ne?1:0)),0)<ee[Ne].min)return!1}const Pe=ee.total.min;return!(this.tracks.length<Pe)}async start(){const ee=this.format.getSupportedTrackCounts();for(const Ne of Vy){const Pe=this.tracks.reduce(((ee,Pe)=>ee+(Pe.type===Ne?1:0)),0),Me=ee[Ne].min;if(Pe<Me)throw new Error(Me===ee[Ne].max?`${this.format._name} requires exactly ${Me} ${Ne} track${1===Me?"":"s"}.`:`${this.format._name} requires at least ${Me} ${Ne} track${1===Me?"":"s"}.`)}const Pe=ee.total.min;if(this.tracks.length<Pe)throw new Error(Pe===ee.total.max?`${this.format._name} requires exactly ${Pe} track`+(1===Pe?"":"s")+".":`${this.format._name} requires at least ${Pe} track`+(1===Pe?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(JP._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const ee=this._mutex.acquire();try{await this._muxer.start();const ee=this.tracks.map((ee=>ee.source._start()));await Promise.all(ee)}finally{(await ee)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const ee=await this._mutex.acquire();try{const ee=this.tracks.map((ee=>ee.source._flushOrWaitForOngoingClose(!0)));await Promise.all(ee),await Promise.all([...this._unfinalizedTargets].map((ee=>ee._close()))),this._unfinalizedTargets.clear()}finally{ee()}})():void("finalized"===this.state&&JP._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(JP._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const ee=await this._mutex.acquire();try{const ee=this.tracks.map((ee=>ee.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(ee),await this._muxer.finalize(),this._rootWriterPromise){const ee=await this._rootWriterPromise;ee.finalized||(await ee.flush(),await ee.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(Pe){throw this.state="canceled",Pe}finally{await Promise.all([...this._unfinalizedTargets].map((ee=>ee._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),ee()}})()}}class ky{constructor(ee,Pe,Ne,Me,qe){this.frameDurationS=Ne,this.onFragment=qe,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=Pe,this.lastTimestampUs=Pe;const ye=ee=>{this.boxes.push(ee)};this.output=new Wy({format:new Hy({fastStart:"fragmented",minimumFragmentDuration:Me,onFtyp:ye,onMoov:ye,onMoof:ye,onMdat:ee=>{ye(ee),this.fragmentDone()}}),target:new gq}),this.source=new Ry(ee),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(ee,Pe){const Ne=new Uint8Array(ee.byteLength);ee.copyTo(Ne),this.addData(Ne,ee.type,ee.timestamp,Pe)}addData(ee,Pe,Ne,Me){const qe=new My(ee,Pe,(Ne-this.firstTimestampUs)/1e6,this.frameDurationS),ye=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,Ne),this.pending=this.pending.then((()=>(this.addingTimestampUs=Ne,this.source.add(qe,ye?{decoderConfig:Me}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var ee;const Pe=Dy(this.boxes);this.boxes=[],this.onFragment({bytes:Pe,endUs:null!==(ee=this.addingTimestampUs)&&void 0!==ee?ee:this.lastTimestampUs+1e6*this.frameDurationS})}}function Dy(ee){const Pe=new Uint8Array(ee.reduce(((ee,Pe)=>ee+Pe.byteLength),0));let Ne=0;for(const Me of ee)Pe.set(Me,Ne),Ne+=Me.byteLength;return Pe}class Jy{constructor(ee,Pe,Ne,Me){this.plan=ee,this.emit=Ne,this.onSlotsLow=Me,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=Pe}get partCount(){return this.nextIndex}addFragment(ee){let{bytes:Pe,endUs:Ne}=ee;this.pendingBytes>0&&this.pendingBytes+Pe.byteLength>this.plan.maxBytes&&this.emitPending();let Me=0;for(;Pe.byteLength-Me>this.plan.maxBytes-this.pendingBytes;){const ee=this.plan.maxBytes-this.pendingBytes;this.hold(Pe.subarray(Me,Me+ee)),Me+=ee,this.emitPending()}this.hold(Pe.subarray(Me)),this.completeUntilUs=Ne,Ne-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(ee){this.pending.push(ee),this.pendingBytes+=ee.byteLength}emitPending(){var ee;const Pe=Dy(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(ee=this.completeUntilUs)&&void 0!==ee?ee:this.partStartUs,this.emit({index:this.nextIndex++,bytes:Pe,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class vy{constructor(ee,Pe,Ne,Me){let qe=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,Ye=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=ee,this.partPlan=Pe,this.post=Ne,this.onSegmentEncoded=Me,this.journal=qe,this.onMuxFailed=Ye,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new ye,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(ee){this.clock.noteArrival(ee)}recordingMs(ee){return this.clock.recordingMs(ee)}requestCut(){this.cutRequested=!0}needsKeyFrame(ee){const Pe=null===this.segment?0:(ee-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||Pe>=this.segmentDurationMs))&&(this.pendingCutUs=ee);const Ne=this.keyFrameMissed||this.pendingCutUs===ee;return this.cutRequested=!1,this.keyFrameMissed=!1,Ne}onChunk(ee,Pe,Ne){if(null!==Pe&&void 0!==Pe&&Pe.decoderConfig&&(this.decoderConfig=Pe.decoderConfig),null!==this.pendingCutUs&&ee.timestamp>=this.pendingCutUs){if("key"!==ee.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(ee.timestamp,Ne),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const Me=this.segment;if(null===Me.journalHeader)return Me.mp4.add(ee,this.decoderConfig),ee.byteLength;const qe=new Uint8Array(ee.byteLength);return ee.copyTo(qe),Me.mp4.addData(qe,ee.type,ee.timestamp,this.decoderConfig),Me.chunkTimestampsUs.push(ee.timestamp),Me.unjournaled.push({recordingId:Me.journalHeader.recordingId,segmentId:Me.journalId,index:Me.chunkCount++,timestampUs:ee.timestamp,key:"key"===ee.type,data:qe}),performance.now()-Me.lastJournalMs>=250&&this.journalChunks(Me),ee.byteLength}openSegment(ee,Pe){const Ne=this.nextJournalId++,Me=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:Ne,containerCodec:Pe.containerCodec,codec:Pe.codec,width:Pe.width,height:Pe.height,fps:Pe.fps,decoderConfig:this.decoderConfig,firstTimestampUs:ee,epochOffsetMs:this.clock.epochOffsetMs}:null,qe=[],ye=new Jy(this.partPlan,ee,(ye=>{this.postPart(Ne,Pe,ee,ye,null===Me?null:qe)}),(()=>{var ee;(null===(ee=this.segment)||void 0===ee?void 0:ee.journalId)===Ne&&this.requestCut()})),Ye=this.partPlan.keyframeIntervalMs/1e3*.9,te=new ky(Pe.containerCodec,ee,1/Pe.fps,Ye,(ee=>{ye.addFragment(ee)}));return this.post({type:"videoSegmentOpened",journalId:Ne}),{mp4:te,parts:ye,format:Pe,journalId:Ne,journalHeader:Me,unjournaled:[],chunkTimestampsUs:qe,chunkCount:0,lastJournalMs:performance.now()}}postPart(ee,Pe,Ne,Me,qe){const{width:ye,height:Ye,codec:te,fps:le}=Pe,{startMs:se}=function(ee,Pe,Ne,Me){const qe=ee/1e3+Ne;return{startMs:qe,endMs:qe+Pe/1e3+1e3/Me}}(Ne,0,this.clock.epochOffsetMs,le),{completeUntilUs:Qe}=Me,xe=null===Qe?se:this.recordingMs(Qe),Re=Me.bytes.buffer,Le=null===qe||null===Qe?null:function(ee,Pe){let Ne=0,Me=ee.length;for(;Ne<Me;){const qe=Ne+Me>>1;ee[qe]<Pe?Ne=qe+1:Me=qe}return Ne}(qe,Qe);this.post({type:"videoPart",journalId:ee,index:Me.index,bytes:Re,meta:{startMs:se,endMs:xe,width:ye,height:Ye,codec:te},completeUntilUs:Qe,completeUntilIndex:Le},[Re])}journalChunks(ee){const Pe=ee.journalHeader;null!==this.journal&&null!==Pe&&0!==ee.unjournaled.length&&(Pe.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...Pe},ee.unjournaled),ee.unjournaled=[],ee.lastJournalMs=performance.now())}closeSegment(ee){const Pe=this.segment;this.segment=null,this.pendingCutUs=null,null!==Pe&&(ee&&this.onSegmentEncoded(),this.journalChunks(Pe),this.finishing=this.finishing.then((async()=>{let ee=null;try{await Pe.mp4.finish()}catch(Ne){ee=Ne}Pe.parts.finish(),this.post({type:"videoSegmentClosed",journalId:Pe.journalId,parts:Pe.parts.partCount}),null!==ee&&(console.error("Failed to finish a session replay video segment.",ee),this.onMuxFailed(ee instanceof Error?ee.message:String(ee)))})).catch((ee=>{console.error("Failed to close a session replay video segment.",ee)})))}whenFinished(){return this.finishing}}function py(ee,Pe){return null!==ee&&Pe>=ee}class Ay{constructor(ee,Pe,Ne,Me,qe){let ye=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=ee,this.cssSize=Ne,this.post=Me,this.encoderPreference=qe,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new we,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new ze(function(ee){const Pe=je.map((Pe=>Ke(ee,Pe)));let Ne=Pe.length-1;for(;Ne>0&&Pe[Ne].maxFps===Pe[Ne-1].maxFps&&Pe[Ne].maxMacroblocks===Pe[Ne-1].maxMacroblocks;)Ne--;return Ne}(ee)),this.limiter=new ve(ee.maxFps),this.captureFps=ee.maxFps,this.segmenter=new vy(ee.segmentDurationMs,Pe,Me,(()=>{this.encoderFailures=0}),ye,(ee=>{this.stopVideo(`Muxer failed: ${ee}`)})),this.still=new Le(Me),this.stats=this.emptyStats()}handleFrame(ee,Pe,Ne){const Me=performance.now();try{this.stats.deliveredFrames++;const qe=ee.timestamp/1e3;if(this.segmenter.noteFrameArrival(qe),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(qe))return void this.stats.droppedForFpsCap++;if(this.still.offer(ee,this.segmenter.recordingMs(ee.timestamp)),null===Ne)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(Pe),this.noteCaptureFps(Ne,Me),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(py(this.rebuildDueMs,Me)||py(this.fpsRebuildDueMs,Me)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=py(this.rebuildDueMs,Me)?null:this.rebuildDueMs,this.fpsRebuildDueMs=py(this.fpsRebuildDueMs,Me)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,ee)}finally{ee.close();const Pe=performance.now()-Me;this.stats.workerBusyMs+=Pe,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,Pe),this.maybePostStats(Me)}}resize(ee){0!==ee.width&&0!==ee.height&&(this.cssSize=ee,this.scheduleRebuildIfSizeChanged())}updateHealth(ee,Pe){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const Ne=this.quality.getLevelIndex(),Me=this.levelLimits().maxMacroblocks,qe=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:ee,pingMs:Pe});if(this.backpressureDropsSinceHealth=0,qe){const{maxFps:ee,maxMacroblocks:Pe}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:ee,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(ee),this.quality.getLevelIndex()<Ne?this.rebuildDueMs=performance.now()+2e3:(null===this.active||Pe!==Me||ee<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(ee){return this.hidden=ee,ee?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(ee){this.suspended=!0;const Pe=this.operations.then(ee).catch((ee=>{console.error("Session replay encoder operation failed.",ee)})).finally((()=>{this.operations===Pe&&(this.suspended=!1)}));return this.operations=Pe,Pe}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var ee;null===(ee=this.active)||void 0===ee||ee.encoder.close(),this.active=null}async drainAndCloseSegment(){const ee=this.active;null===ee||await async function(ee,Pe){let Ne;const Me=new Promise((ee=>{Ne=setTimeout((()=>{ee(!1)}),Pe)}));try{return await Promise.race([ee.then((()=>!0)),Me])}finally{clearTimeout(Ne)}}(ee.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(ee,"flush timed out")}encode(ee,Pe){const Ne=this.segmenter.needsKeyFrame(Pe.timestamp)||Pe.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;Ne&&(this.lastKeyframeUs=Pe.timestamp);const Me=this.scaleToEncoder(ee,Pe);try{ee.encoder.encode(Me,{keyFrame:Ne})}catch(qe){return void(qe instanceof DOMException&&("InvalidStateError"===qe.name||"EncodingError"===qe.name)?this.failEncoder(ee,qe.message):++this.refusedFrames>=30?this.failEncoder(ee,`refused 30 frames in a row: ${String(qe)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",qe))}finally{Me!==Pe&&Me.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(ee,Pe){let Ne=Pe;if(!this.scalerFailed)try{Ne=this.scaler.scale(Pe,ee.size)}catch(Me){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",Me)}return Ne.displayWidth===ee.size.width&&Ne.displayHeight===ee.size.height||(ee.sentMismatchedFrame=!0),Ne}onEncoderOutput(ee,Pe,Ne){const Me=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(ee,Pe,{containerCodec:Ne.candidate.containerCodec,codec:Ne.candidate.config.codec,width:Ne.size.width,height:Ne.size.height,fps:Ne.fps}),this.stats.workerBusyMs+=performance.now()-Me}noteBackingSize(ee){null!==this.backingSize&&We(this.backingSize,ee)||(this.backingSize=ee,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(ee,Pe){this.captureFps=ee,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=Pe+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(ee){return!We(ee.size,this.targetSize())||ee.maxMacroblocks!==this.levelLimits().maxMacroblocks||ee.fps!==this.encodeFps()}targetSize(){var ee;return function(ee,Pe,Ne){const Me=Pe.width*Pe.height<ee.width*ee.height?Pe:ee;let qe=ke(Math.max(Me.width,64)),ye=ke(Math.max(Me.height,64));if(De({width:qe,height:ye})>Ne){const ee=qe,Pe=ye;for(qe=ke(qe*Math.sqrt(16*Ne*16/(qe*ye))),ye=ke(qe*Pe/ee);De({width:qe,height:ye})>Ne;)qe-=2,ye=ke(qe*Pe/ee)}return{width:qe,height:ye}}(this.cssSize,null!==(ee=this.backingSize)&&void 0!==ee?ee:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||We(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const ee=performance.now(),Pe=this.encodeFps(),Ne=this.targetSize(),{maxMacroblocks:Me}=this.levelLimits(),qe=Me/this.config.maxMacroblocks,ye=function(ee){const Pe={width:ee.width,height:ee.height,bitrate:ee.bitrate,framerate:ee.maxFps},Ne=[],Me=[ee.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],qe=ee.preferQualityLatency?Ue:ne;for(const ye of Me)for(const ee of pe)for(const Me of Ae)for(const Ye of qe)Ne.push({config:{...Pe,codec:ee,hardwareAcceleration:ye,bitrateMode:Me,latencyMode:Ye,avc:{format:"avc"}},containerCodec:"avc"});return Ne.push({config:{...Pe,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),Ne}({...Ne,bitrate:Math.round(Je(this.config,Ne,qe)*Pe/this.config.maxFps),maxFps:Pe,...this.encoderPreference});let Ye=null,te=0;for(let xe=this.firstViableCandidate;xe<ye.length&&null===Ye;xe++){const ee=await VideoEncoder.isConfigSupported(ye[xe].config).catch((ee=>(console.warn("VideoEncoder.isConfigSupported threw.",ye[xe].config,ee),null)));null!==ee&&void 0!==ee&&ee.supported&&(Ye=ye[xe],te=xe,this.firstViableCandidate=xe)}if(null===Ye)return void this.markUnavailable(`No supported encoder config at ${Ne.width}x${Ne.height}`);const le=new VideoEncoder({output:(ee,Pe)=>{this.onEncoderOutput(ee,Pe,se)},error:ee=>{this.failEncoder(se,ee.message)}}),se={encoder:le,candidates:ye,candidateIndex:te,candidate:Ye,size:Ne,fps:Pe,maxMacroblocks:Me,sentMismatchedFrame:!1};this.active=se,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=py(this.rebuildDueMs,ee)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{le.configure(Ye.config)}catch(Qe){return void this.failEncoder(se,Qe instanceof Error?Qe.message:String(Qe))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return Ke(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(ee,Pe){console.error("Session replay encoder failed.",ee.candidate.config,Pe),this.active===ee&&(this.active=null,"closed"!==ee.encoder.state&&ee.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(ee,Pe,Ne){var Me;let qe=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const ye=null===(Me=ee[Pe])||void 0===Me?void 0:Me.config.hardwareAcceleration;if(!("prefer-hardware"===ye&&Ne||"no-preference"!==ye&&qe))return Pe+1;for(let Ye=Pe+1;Ye<ee.length;Ye++)if(ee[Ye].config.hardwareAcceleration!==ye)return Ye;return ee.length}(ee.candidates,ee.candidateIndex,ee.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${Pe}`))}stopVideo(ee){if(this.unavailable)return;const Pe=this.active;this.active=null,null!==Pe&&"closed"!==Pe.encoder.state&&Pe.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(ee)}markUnavailable(ee){console.warn(`Session replay video stopped: ${ee}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:ee})}))}maybePostStats(ee){var Pe,Ne,Me,qe;const ye=ee-this.statsWindowStartMs;if(ye<5e3)return;const Ye=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:ye,qualityLevel:this.quality.getLevelIndex(),codec:null!==(Pe=null===Ye||void 0===Ye?void 0:Ye.candidate.config.codec)&&void 0!==Pe?Pe:null,hardwareAcceleration:null!==(Ne=null===Ye||void 0===Ye?void 0:Ye.candidate.config.hardwareAcceleration)&&void 0!==Ne?Ne:null,encodeWidth:null!==(Me=null===Ye||void 0===Ye?void 0:Ye.size.width)&&void 0!==Me?Me:0,encodeHeight:null!==(qe=null===Ye||void 0===Ye?void 0:Ye.size.height)&&void 0!==qe?qe:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=ee}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let ny=null,Uy=null,wy=0;function Ey(ee){let Pe=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(ee,{transfer:Pe})}self.onmessage=ee=>{const Pe=ee.data;if("stillsInit"!==Pe.type)if(null===Uy)switch(Pe.type){case"init":ny=new Ay(Pe.videoConfig,Pe.partPlan,Pe.cssSize,Ey,Pe.encoderPreference,Pe.journalRecordingId&&Se.supported?{recordingId:Pe.journalRecordingId,journal:new Se}:null);break;case"frame":if(null===ny){console.warn("Session replay video worker got a frame before its pipeline started"),Pe.image.close();break}!function(ee,Pe,Ne,Me,qe){if(Pe instanceof VideoFrame)return void ee.handleFrame(Pe,Me,qe);let ye;try{ye=new VideoFrame(Pe,{timestamp:Ne})}catch(Ye){return 0===wy++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",Ye),void(30===wy&&ee.stopVideo(`Bitmap frames keep failing: ${Ye instanceof Error?Ye.message:String(Ye)}`))}finally{Pe.close()}wy=0,ee.handleFrame(ye,Me,qe)}(ny,Pe.image,Pe.timestampUs,Pe.IN,Pe.captureFps);break;case"resize":ny.resize(Pe.cssSize);break;case"health":ny.updateHealth(Pe.gameFps,Pe.pingMs);break;case"hidden":ny.setHidden(Pe.hidden);break;case"flush":ny.flushSegment();break;case"cut":ny.cutAtNextFrame();break;case"gameJoined":ny.gameJoined()}else!function(ee,Pe){switch(Pe.type){case"frame":Pe.image instanceof ImageBitmap?ee.handleFrame(Pe.image,Pe.timestampUs,Pe.captureFps):Pe.image.close();break;case"hidden":ee.setHidden(Pe.hidden);break;case"flush":case"cut":case"gameJoined":ee.flush()}}(Uy,Pe);else Uy=new he(Pe.plan,Ey)}})();', "Worker", void 0, Ne.p + "sessionReplayVideo.worker.3ab9c2cf.worker.js")
    }

    function QP(ee) {
      return Math.max(2, 2 * Math.floor(ee / 2))
    }

    function xP(ee) {
      return Math.ceil(ee.width / 16) * Math.ceil(ee.height / 16)
    }
    class RP {
      constructor(ee) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / ee
      }
      setMaxFps(ee) {
        const Pe = 1e3 / ee;
        this.nextDueMs += Pe - this.intervalMs, this.intervalMs = Pe
      }
      shouldKeep(ee) {
        return !(ee < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = ee - this.nextDueMs > this.intervalMs ? ee + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class LP {
      constructor(ee, Pe, Ne) {
        this.budgetMsPerSecond = ee, this.minFps = Pe, this.smoothedCostMs = Ne
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(ee) {
        const Pe = this.paused ? .5 : .05;
        this.smoothedCostMs += (ee - this.smoothedCostMs) * Pe
      }
      maxFps(ee) {
        return this.paused ? .1 : Math.min(ee, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class mP {
      static isSupported() {
        const ee = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== ee && "requestFrame" in ee.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(ee, Pe, Ne) {
        this.onFrame = Pe, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = ee.captureStream(0);
        const Me = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in Me ? Me : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Ne), this.video.requestVideoFrameCallback(this.onVideoFrame)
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
    class hP {
      constructor(ee, Pe, Ne, Me, qe) {
        this.worker = ee, this.grab = Me, this.events = qe, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = Ne.msPerSecond, this.frameCostFloorMs = Ne.frameCostFloorMs, this.budget = new LP(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = Pe, this.captureFps = this.budgetedFps(), this.frameLimiter = new RP(this.captureFps)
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
          const Pe = new mP(ee.canvas, (ee => {
            this.onStreamFrame(ee)
          }), (ee => {
            this.stream === Pe && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${ee instanceof Error?ee.message:String(ee)}`))
          }));
          this.stream = Pe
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
          Pe = this.render;
        if (null === Pe) return;
        const Ne = performance.now();
        if (null !== this.pendingGrab) {
          if (Ne - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(ee)) return;
        const Me = {
          startMs: Ne,
          timestampUs: Math.round(1e3 * ee),
          IN: {
            width: Pe.canvas.width,
            height: Pe.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, Me) : "bitmap" === this.grab.path ? this.grabBitmap(Pe.canvas, Me) : this.grabVideoFrame(Pe.canvas, Me)
      }
      requestStreamFrame(ee, Pe) {
        this.pendingGrab = Pe;
        try {
          ee.request()
        } catch (Ne) {
          return this.pendingGrab = null, void this.grabFailed(Ne)
        }
        Pe.syncMs = performance.now() - Pe.startMs
      }
      grabVideoFrame(ee, Pe) {
        let Ne;
        try {
          Ne = new VideoFrame(ee, {
            timestamp: Pe.timestampUs
          })
        } catch (Me) {
          return void this.grabFailed(Me)
        }
        this.deliver(Ne, Pe), this.recordCost(Math.max(2 * (performance.now() - Pe.startMs), this.frameCostFloorMs))
      }
      grabBitmap(ee, Pe) {
        const Ne = this.grab.cssSize(),
          Me = function(ee, Pe, Ne) {
            const Me = Pe.width * Pe.height < ee.width * ee.height ? Pe : ee;
            let qe = QP(Math.max(Me.width, 64)),
              ye = QP(Math.max(Me.height, 64));
            if (xP({
                width: qe,
                height: ye
              }) > Ne) {
              const ee = qe,
                Pe = ye;
              for (qe = QP(qe * Math.sqrt(16 * Ne * 16 / (qe * ye))), ye = QP(qe * Pe / ee); xP({
                  width: qe,
                  height: ye
                }) > Ne;) qe -= 2, ye = QP(qe * Pe / ee)
            }
            return {
              width: qe,
              height: ye
            }
          }(0 === Ne.width ? Pe.IN : Ne, Pe.IN, this.grab.maxMacroblocks);
        this.pendingGrab = Pe, createImageBitmap(ee, {
          resizeWidth: Me.width,
          resizeHeight: Me.height,
          resizeQuality: "low"
        }).then((ee => {
          this.pendingGrab === Pe ? (this.pendingGrab = null, this.deliverMeasured(ee, Pe)) : ee.close()
        }), (ee => {
          this.pendingGrab === Pe && (this.pendingGrab = null, this.grabFailed(ee))
        })), Pe.syncMs = performance.now() - Pe.startMs
      }
      onStreamFrame(ee) {
        const Pe = this.pendingGrab;
        if (null === Pe) return;
        this.pendingGrab = null;
        const Ne = performance.now();
        let Me;
        try {
          Me = new VideoFrame(ee, {
            timestamp: Pe.timestampUs
          })
        } catch (qe) {
          return void this.grabFailed(qe)
        }
        Pe.syncMs += performance.now() - Ne, this.deliverMeasured(Me, Pe)
      }
      deliverMeasured(ee, Pe) {
        const Ne = performance.now();
        this.deliver(ee, Pe), this.recordCost(Math.max(Pe.syncMs + performance.now() - Ne, this.frameCostFloorMs))
      }
      deliver(ee, Pe) {
        const Ne = {
          type: "frame",
          image: ee,
          timestampUs: Pe.timestampUs,
          IN: Pe.IN,
          captureFps: Pe.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(Ne, [ee])
        } catch (Me) {
          return ee.close(), void this.grabFailed(Me)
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
        const Pe = this.budgetMsPerSecond > 0 && this.budget.paused;
        Pe !== this.paused && (this.paused = Pe, this.events.pausedChanged(Pe, this.budget.averageCostMs), Pe && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var uP = Ne(1668);
    class HP {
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
        const Pe = (0, uP.eb)().gameRender();
        if (null === Pe || Pe.canvas === this.canvas) return Pe;
        const Ne = null !== this.canvas;
        return this.canvas = Pe.canvas, this.observe(Pe.canvas, null !== (ee = Pe.contextEvents) && void 0 !== ee ? ee : Pe.canvas), Ne ? this.events.onCanvasSwapped(Pe) : this.events.onFirstCanvas(Pe), Pe
      }
      stop() {
        var ee, Pe;
        null === (ee = this.resizeObserver) || void 0 === ee || ee.disconnect(), null === (Pe = this.listeners) || void 0 === Pe || Pe.abort()
      }
      observe(ee, Pe) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: Ne
        } = this.listeners;
        Pe.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: Ne
        }), Pe.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: Ne
        });
        const Me = ee.getBoundingClientRect();
        this.size = {
          width: Math.round(Me.width),
          height: Math.round(Me.height)
        }, this.resizeObserver = new ResizeObserver((ee => {
          const Pe = ee[ee.length - 1].contentRect,
            Ne = {
              width: Math.round(Pe.width),
              height: Math.round(Pe.height)
            };
          0 !== Ne.width && 0 !== Ne.height && (this.size = Ne, this.events.onResized(Ne))
        })), this.resizeObserver.observe(ee)
      }
    }
    const XP = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      dP = 12e4;
    class VP extends Error {
      constructor(ee, Pe) {
        super(Pe), this.reason = ee
      }
    }
    class FP {
      constructor(ee, Pe, Ne, Me, qe) {
        this.access = ee, this.uploadToken = Pe, this.transport = Ne, this.callbacks = Me, this.options = qe, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      open(ee, Pe) {
        this.segments.set(ee, {
          journalId: ee,
          sequence: Pe,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(ee, Pe) {
        const Ne = this.segments.get(ee);
        if (void 0 !== Ne) {
          Ne.parts.push(Pe), Ne.bytes += Pe.bytes.byteLength, !Ne.cut && null === Ne.totalParts && Ne.bytes > this.options.maxHeldBytes / 2 && (Ne.cut = !0, this.callbacks.cut());
          for (const ee of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(ee, "byteCap"), this.downUntilMs = this.options.nowMs() + dP
          }
          this.pump()
        }
      }
      close(ee, Pe) {
        const Ne = this.segments.get(ee);
        void 0 !== Ne && (Ne.totalParts = Pe, this.pump())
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
        for (const Pe of this.segments.values()) ee += Pe.bytes;
        return ee
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let Pe = this.nextWork(); null !== Pe; Pe = this.nextWork()) try {
            await this.advance(Pe)
          } catch (ee) {
            const Ne = ee instanceof VP ? ee.reason : "unreachable",
              Me = "unreachable" === Ne || "refused" === Ne;
            console.warn(`Session replay part joiner failed on video segment ${Pe.sequence}; uploading ${Me?"every held segment":"it"} straight to storage.`, ee), "unreachable" === Ne && (this.downUntilMs = this.options.nowMs() + dP);
            for (const qe of Me ? [...this.segments.values()] : [Pe]) this.handBack(qe, Ne)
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
        for (let Pe = 0; this.owns(ee.journalId); Pe++) {
          const Ne = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: ee.sequence,
            parts: ee.parts.length
          })));
          if (!this.owns(ee.journalId)) return;
          if ("stored" === Ne.outcome && Ne.stored.parts === ee.parts.length) return this.segments.delete(ee.journalId), void this.callbacks.stored(ee.journalId, ee.sequence, Ne.stored);
          if ("missing" !== Ne.outcome || Pe >= 2) throw this.failure(Ne);
          for (const Pe of Ne.parts) {
            if (!this.owns(ee.journalId)) return;
            const Ne = ee.parts[Pe];
            if (void 0 === Ne) throw new VP("missing", `the joiner asked for part ${Pe} of ${ee.parts.length}`);
            this.expectHeld(await this.sendPart(ee, Ne))
          }
        }
      }
      sendPart(ee, Pe) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: ee.sequence,
          index: Pe.index,
          meta: {
            ...Pe.meta,
            startMs: Math.round(Pe.meta.startMs),
            endMs: Math.round(Pe.meta.endMs)
          },
          completeUntilUs: Pe.completeUntilUs
        }, Pe.bytes)))
      }
      expectHeld(ee) {
        if ("buffered" !== ee.outcome) throw this.failure(ee)
      }
      failure(ee) {
        if ("refused" === ee.outcome) return this.refused = !0, new VP("refused", `refused: ${ee.reason}`);
        const Pe = "stored" === ee.outcome ? "shortStored" : "missing" === ee.outcome ? "missing" : "closed";
        return new VP(Pe, `answered ${ee.outcome}`)
      }
      async request(ee) {
        for (let Ne = 1;; Ne++) {
          try {
            return await ee()
          } catch (Pe) {
            if (Ne >= 3) throw Pe
          }
          await this.options.wait(1e3 * 2 ** (Ne - 1))
        }
      }
      handBack(ee, Pe) {
        this.segments.delete(ee.journalId) && (this.stats.handBacks[Pe]++, this.callbacks.handBack(ee.journalId, ee.sequence, ee.parts, ee.totalParts))
      }
    }
    const SP = ve.b;
    class ZP {
      constructor(ee, Pe, Ne, Me) {
        let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = ee, this.uploadToken = Pe, this.nextTelemetrySequence = Ne, this.queuedDomAfter = Me, this.nowMs = qe, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(ee, Pe, Ne, Me, qe) {
        const ye = this.segment(ee, Pe, Ne, Me);
        if (void 0 === qe) return void this.request(ye, 0);
        const Ye = qe.then((() => {
          this.stopped || this.segments.get(KP(ee, Pe)) !== ye || ye.requested || this.request(ye, 0), this.videoDue === Ye && (this.videoDue = null)
        }));
        this.videoDue = Ye
      }
      async takeDom(ee) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, ee);
        const Pe = this.dom;
        if ((null === Pe || void 0 === Pe ? void 0 : Pe.sequence) !== ee) return;
        this.dom = null;
        const Ne = await Pe.upload;
        return void 0 !== Ne && jP(Ne, this.nowMs()) ? Ne.upload : void 0
      }
      async get(ee, Pe, Ne, Me, qe) {
        const ye = this.segment(ee, Pe, Ne, qe),
          Ye = ye.requests.find((ee => Me >= ee.first && Me < ee.end));
        if (void 0 === this.valid(ye, Me) && void 0 !== Ye) {
          const ee = await Ye.answer.catch((() => null));
          if (null !== ee && "rejected" in ee) return ee
        }
        let te = this.valid(ye, Me);
        if (void 0 === te) {
          const ee = await this.request(ye, Me).answer;
          if ("rejected" in ee) return ee;
          te = ee[0]
        }
        return te
      }
      takeTelemetry(ee) {
        const Pe = this.telemetry;
        if ((null === Pe || void 0 === Pe ? void 0 : Pe.sequence) === ee) return this.telemetry = null, jP(Pe.held, this.nowMs()) ? Pe.held.target : void 0
      }
      peek(ee, Pe, Ne) {
        const Me = this.segments.get(KP(ee, Pe));
        return void 0 === Me ? void 0 : this.valid(Me, Ne)
      }
      expire(ee, Pe, Ne) {
        const Me = this.segments.get(KP(ee, Pe)),
          qe = null === Me || void 0 === Me ? void 0 : Me.held.get(Ne);
        if (void 0 !== Me && void 0 !== qe)
          for (const [ye, Ye] of Me.held) Ye.expiresAtMs <= qe.expiresAtMs && Me.held.delete(ye)
      }
      stop() {
        this.stopped = !0
      }
      forget(ee, Pe) {
        this.segments.delete(KP(ee, Pe))
      }
      segment(ee, Pe, Ne, Me) {
        const qe = KP(ee, Pe);
        let ye = this.segments.get(qe);
        return void 0 === ye && (ye = {
          kind: ee,
          sequence: Pe,
          contentType: Ne,
          slots: Me,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(qe, ye)), ye
      }
      valid(ee, Pe) {
        const Ne = ee.held.get(Pe);
        return void 0 !== Ne && jP(Ne, this.nowMs()) ? Ne.target : void 0
      }
      telemetryToAskFor() {
        const ee = this.nextTelemetrySequence(),
          Pe = this.telemetry;
        return this.telemetryAsked === ee || null !== Pe && Pe.sequence === ee && jP(Pe.held, this.nowMs()) ? null : ee
      }
      domToAskFor() {
        var ee;
        const Pe = this.queuedDomAfter(this.domTaken);
        return null === Pe || Pe.sequence === (null === (ee = this.dom) || void 0 === ee ? void 0 : ee.sequence) ? null : Pe
      }
      request(ee, Pe) {
        const Ne = Pe < ee.slots.count ? ee.slots.count : Pe + 1,
          Me = this.nowMs();
        ee.requested = !0;
        const qe = "video" === ee.kind ? this.telemetryToAskFor() : null;
        null !== qe && (this.telemetryAsked = qe);
        const ye = "video" === ee.kind ? this.domToAskFor() : null,
          Ye = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: ee.kind,
            sequence: ee.sequence,
            contentType: ee.contentType,
            parts: {
              first: Pe,
              count: Ne - Pe,
              maxBytes: ee.slots.maxBytes
            },
            ...null === qe ? {} : {
              nextTelemetry: {
                sequence: qe,
                maxBytes: SP
              }
            },
            ...null === ye ? {} : {
              dom: ye
            }
          });
        if (null !== ye) {
          const ee = Ye.then((ee => {
            if ("rejected" in ee || void 0 === ee.domUpload) return;
            const {
              expiresInSecs: Pe,
              ...Ne
            } = ee.domUpload;
            return {
              upload: Ne,
              expiresAtMs: Me + 1e3 * Pe
            }
          }), (() => {
            var ee;
            (null === (ee = this.dom) || void 0 === ee ? void 0 : ee.sequence) === ye.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: ye.sequence,
            upload: ee
          }
        }
        const te = Ye.then((Ne => {
            var ye, Ye;
            if ("rejected" in Ne) return Ne;
            const te = Me + 1e3 * Ne.expiresInSecs;
            Ne.targets.forEach(((Ne, Me) => {
              ee.held.set(Pe + Me, {
                target: Ne,
                expiresAtMs: te
              })
            }));
            return null !== qe && qe >= this.nextTelemetrySequence() && (null !== (ye = null === (Ye = this.telemetry) || void 0 === Ye ? void 0 : Ye.sequence) && void 0 !== ye ? ye : -1) <= qe && void 0 !== Ne.telemetryTarget && (this.telemetry = {
              sequence: qe,
              held: {
                target: Ne.telemetryTarget,
                expiresAtMs: te
              }
            }), Ne.targets
          })),
          le = {
            first: Pe,
            end: Ne,
            answer: te
          };
        ee.requests.push(le);
        const se = () => {
          ee.requests.splice(ee.requests.indexOf(le), 1), null !== qe && this.telemetryAsked === qe && (this.telemetryAsked = null)
        };
        return te.then(se, se), le
      }
    }

    function jP(ee, Pe) {
      return ee.expiresAtMs - 6e4 > Pe
    }

    function KP(ee, Pe) {
      return `${ee}:${Pe}`
    }
    const zP = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function WP(ee) {
      return new Promise((Pe => {
        const Ne = () => {
            clearTimeout(Me), window.removeEventListener("online", Ne), Pe()
          },
          Me = setTimeout(Ne, ee);
        window.addEventListener("online", Ne)
      }))
    }
    const kP = ["video", "dom"],
      DP = "video",
      JP = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      vP = "an earlier part of its segment was dropped",
      pP = new Set([403, 408, 409, 429]),
      AP = new Set(["RequestTimeout", "IncompleteBody"]);
    class nP {
      constructor(ee, Pe, Ne, Me) {
        this.transport = ee, this.uploadToken = Pe, this.options = Ne, this.callbacks = Me, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new ZP(ee, Pe, (() => {
          var ee;
          return null !== (ee = this.nextSequence.get("telemetry")) && void 0 !== ee ? ee : 0
        }), (ee => {
          const Pe = this.queue.find((Pe => "dom" === Pe.kind && Pe.sequence > ee));
          return void 0 === Pe ? null : {
            sequence: Pe.sequence,
            byteLength: Pe.bytes.byteLength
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
            kind: Pe,
            sequence: Ne,
            meta: Me
          } = ee;
          return {
            kind: Pe,
            sequence: Ne,
            meta: Me
          }
        }))
      }
      openSegment(ee, Pe, Ne, Me) {
        const qe = this.takeSequence(ee);
        return this.prefetchTargets(ee, qe, Pe, Ne, Me), qe
      }
      prefetchTargets(ee, Pe, Ne, Me, qe) {
        this.stopped || this.targets.prefetch(ee, Pe, Ne, Me, qe)
      }
      peekTarget(ee, Pe, Ne) {
        return this.targets.peek(ee, Pe, Ne)
      }
      closeSegment(ee, Pe) {
        this.targets.forget(ee, Pe), ee === DP && this.brokenSegments.delete(Pe)
      }
      enqueue(ee) {
        var Pe, Ne, Me;
        const qe = null !== (Pe = null !== (Ne = null === (Me = ee.part) || void 0 === Me ? void 0 : Me.sequence) && void 0 !== Ne ? Ne : ee.sequence) && void 0 !== Pe ? Pe : null;
        if (this.stopped) return this.callbacks.onDropped(ee, "uploader stopped", qe), null;
        if (null !== qe && ee.kind === DP && this.brokenSegments.has(qe)) return this.callbacks.onDropped(ee, vP, qe), null;
        "still" === ee.kind && this.removeQueued(ee.kind);
        const ye = {
            ...ee,
            sequence: null !== qe && void 0 !== qe ? qe : this.takeSequence(ee.kind)
          },
          Ye = this.queue.findIndex(((Pe, Ne) => (Ne > 0 || !this.uploadInFlight) && JP[Pe.kind] > JP[ee.kind]));
        return this.queue.splice(-1 === Ye ? this.queue.length : Ye, 0, ye), this.queuedBytes += ee.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(ye) ? ye.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const ee of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= ee.bytes.byteLength, this.callbacks.onDropped(ee, "uploader stopped", ee.sequence)
      }
      takeSequence(ee) {
        var Pe;
        const Ne = null !== (Pe = this.nextSequence.get(ee)) && void 0 !== Pe ? Pe : 0;
        return this.nextSequence.set(ee, Ne + 1), Ne
      }
      removeQueued(ee) {
        for (let Pe = this.queue.length - 1; Pe >= (this.uploadInFlight ? 1 : 0); Pe--)
          if (this.queue[Pe].kind === ee) {
            const [ee] = this.queue.splice(Pe, 1);
            this.queuedBytes -= ee.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const ee of kP)
          for (const Pe of [!1, !0])
            for (let Ne = this.uploadInFlight ? 1 : 0; Ne < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const Me = this.queue[Ne];
              if (Me.kind !== ee || !0 === Me.dropLast && !Pe) {
                Ne++;
                continue
              }
              const [qe] = this.queue.splice(Ne, 1);
              this.queuedBytes -= qe.bytes.byteLength, this.callbacks.onDropped(qe, "backlog over cap", qe.sequence), this.segmentBroken(qe)
            }
      }
      segmentBroken(ee) {
        if (void 0 !== ee.part && ee.kind === DP) {
          this.brokenSegments.add(ee.sequence);
          for (let Pe = this.queue.length - 1; Pe >= (this.uploadInFlight ? 1 : 0); Pe--) {
            const Ne = this.queue[Pe];
            Ne.kind === DP && void 0 !== Ne.part && Ne.sequence === ee.sequence && (this.queue.splice(Pe, 1), this.queuedBytes -= Ne.bytes.byteLength, this.callbacks.onDropped(Ne, vP, Ne.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const ee = this.queue[0];
            this.uploadInFlight = !0;
            const Pe = await this.upload(ee);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= ee.bytes.byteLength, "uploaded" !== Pe.type ? (this.callbacks.onDropped(ee, Pe.reason, ee.sequence), this.segmentBroken(ee), "refused" !== Pe.type || this.stopped || "telemetry" !== ee.kind || (console.warn(`Session replay uploads refused (${Pe.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(Pe.reason))) : this.callbacks.onUploaded(ee, ee.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(ee) {
        let Pe = null,
          Ne = 0;
        for (let qe = 1;; qe++) {
          try {
            if (null === Pe) {
              const Ne = await this.requestTarget(ee);
              if ("rejected" in Ne) {
                if (!Ne.retryable) return {
                  type: "refused",
                  reason: Ne.reason
                };
                throw new Error(`rejected for now: ${Ne.reason}`)
              }
              Pe = Ne
            }
            try {
              "put" === Pe.type ? await this.transport.put(Pe.url, ee.bytes, ee.contentType, Pe.ifNoneMatch) : await this.transport.post(Pe.target, ee.bytes, ee.contentType)
            } catch (Me) {
              if (Me instanceof be.c && null !== Me.status && Me.status < 500 && !pP.has(Me.status) && (null === Me.storageCode || !AP.has(Me.storageCode))) return console.warn(`Session replay ${ee.kind} segment ${ee.sequence} refused by storage:`, Me), {
                type: "dropped",
                reason: Me.message
              };
              throw Me
            }
            return {
              type: "uploaded"
            }
          } catch (Me) {
            const qe = Me instanceof Error ? Me.message : String(Me),
              ye = void 0 === ee.part ? "" : ` part ${ee.part.index}`;
            if (console.warn(`Session replay ${ee.kind} segment ${ee.sequence}${ye} upload failed:`, Me), Me instanceof be.c && (403 === Me.status && (Pe = null, void 0 !== ee.part && this.targets.expire(ee.kind, ee.sequence, ee.part.index)), ++Ne >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: qe
            }
          }
          const ye = Math.min(3e4, this.options.baseBackoffMs * 2 ** (qe - 1));
          if (await this.options.wait(ye * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(ee) {
        const {
          part: Pe
        } = ee;
        if (void 0 !== Pe) {
          const Ne = await this.targets.get(ee.kind, ee.sequence, ee.contentType, Pe.index, Pe.slots);
          return "rejected" in Ne ? Ne : {
            type: "post",
            target: Ne
          }
        }
        const Ne = "dom" === ee.kind ? await this.targets.takeDom(ee.sequence) : void 0;
        if (void 0 !== Ne) return {
          type: "put",
          url: Ne.uploadUrl,
          ifNoneMatch: Ne.ifNoneMatch
        };
        const Me = "telemetry" === ee.kind && ee.bytes.byteLength <= SP ? this.targets.takeTelemetry(ee.sequence) : void 0;
        if (void 0 !== Me) return {
          type: "post",
          target: Me
        };
        const qe = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: ee.kind,
          sequence: ee.sequence,
          contentType: ee.contentType,
          byteLength: ee.bytes.byteLength
        });
        return "rejected" in qe ? qe : {
          type: "put",
          url: qe.uploadUrl,
          ifNoneMatch: qe.ifNoneMatch
        }
      }
    }

    function UP(ee) {
      return 8 + ee
    }
    class wP {
      constructor(ee, Pe, Ne, Me, qe) {
        let ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = ee, this.slots = Pe, this.manifest = Ne, this.journal = Me, this.cut = qe, this.joiner = ye, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(ee, Pe) {
        switch (ee.type) {
          case "videoSegmentOpened": {
            var Ne, Me;
            if (null !== (Ne = this.joiner) && void 0 !== Ne && Ne.accepting) {
              var qe;
              const Pe = this.uploader.takeSequence("video");
              this.joiner.open(ee.journalId, Pe), this.openJournalId = ee.journalId, null === (qe = this.journal) || void 0 === qe || qe.videoQueued(ee.journalId, Pe);
              break
            }
            const ye = this.uploader.openSegment("video", "video/mp4", this.slots, Pe);
            this.segments.set(ee.journalId, {
              sequence: ye,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = ee.journalId, null === (Me = this.journal) || void 0 === Me || Me.videoQueued(ee.journalId, ye);
            break
          }
          case "videoPart": {
            var ye;
            if (null !== (ye = this.joiner) && void 0 !== ye && ye.owns(ee.journalId)) {
              const {
                index: Pe,
                bytes: Ne,
                meta: Me,
                completeUntilUs: qe,
                completeUntilIndex: ye
              } = ee;
              this.joiner.addPart(ee.journalId, {
                index: Pe,
                bytes: Ne,
                meta: Me,
                completeUntilUs: qe,
                completeUntilIndex: ye
              });
              break
            }
            const Pe = this.segments.get(ee.journalId);
            void 0 !== Pe && this.enqueuePart(ee.journalId, Pe.sequence, ee);
            break
          }
          case "videoSegmentClosed": {
            var Ye;
            if (null !== (Ye = this.joiner) && void 0 !== Ye && Ye.owns(ee.journalId)) {
              var te;
              if (this.openJournalId === ee.journalId && (this.openJournalId = null), ee.parts > 0) this.joiner.close(ee.journalId, ee.parts);
              else this.joiner.forget(ee.journalId), null === (te = this.journal) || void 0 === te || te.videoSettled(ee.journalId);
              break
            }
            const Pe = this.segments.get(ee.journalId);
            if (void 0 === Pe) break;
            Pe.totalParts = ee.parts, this.openJournalId === ee.journalId && (this.openJournalId = null), this.maybeDone(ee.journalId, Pe);
            break
          }
        }
      }
      joinedStored(ee, Pe, Ne) {
        this.manifest.setVideoSegment(Pe, Ne.meta, null), this.storedWhole.set(Pe, ee)
      }
      joinedHandedBack(ee, Pe, Ne, Me) {
        const qe = {
          sequence: Pe,
          settledParts: 0,
          totalParts: Me,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(ee, qe), this.uploader.prefetchTargets("video", Pe, "video/mp4", this.slots);
        for (const ye of Ne) this.enqueuePart(ee, Pe, ye)
      }
      enqueuePart(ee, Pe, Ne) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: Ne.bytes,
          meta: {
            type: "video",
            meta: Ne.meta,
            journalId: ee,
            index: Ne.index,
            completeUntilUs: Ne.completeUntilUs,
            completeUntilIndex: Ne.completeUntilIndex
          },
          part: {
            sequence: Pe,
            index: Ne.index,
            slots: this.slots
          }
        })
      }
      landed(ee, Pe) {
        if (null !== ee.completeUntilUs && ee.meta.endMs > ee.meta.startMs) {
          var Ne, Me;
          const qe = this.segments.get(ee.journalId);
          void 0 !== qe && (qe.landedParts = ee.index + 1), this.manifest.setVideoSegment(Pe, ee.meta, ee.index + 1), null === (Ne = this.journal) || void 0 === Ne || Ne.videoPartLanded(ee.journalId, {
            partsLanded: ee.index + 1,
            completeUntilUs: ee.completeUntilUs,
            meta: ee.meta
          }, null !== (Me = ee.completeUntilIndex) && void 0 !== Me ? Me : 0)
        }
        this.settled(ee)
      }
      dropped(ee) {
        this.settled(ee), ee.journalId === this.openJournalId && ee.journalId !== this.cutJournalId && (this.cutJournalId = ee.journalId, this.cut())
      }
      listed(ee, Pe) {
        if (null !== Pe)
          for (const [Me, qe] of this.segments) qe.sequence === ee && (qe.listedParts = Math.max(qe.listedParts, Pe), this.maybeDone(Me, qe));
        else {
          const Pe = this.storedWhole.get(ee);
          var Ne;
          void 0 !== Pe && (this.storedWhole.delete(ee), null === (Ne = this.journal) || void 0 === Ne || Ne.videoSettled(Pe))
        }
      }
      settled(ee) {
        const Pe = this.segments.get(ee.journalId);
        void 0 !== Pe && (Pe.settledParts++, this.maybeDone(ee.journalId, Pe))
      }
      maybeDone(ee, Pe) {
        if (null === Pe.totalParts || Pe.settledParts < Pe.totalParts) return;
        const Ne = Pe.listedParts >= Pe.landedParts;
        var Me, qe;
        Pe.uploaded || (Pe.uploaded = !0, this.uploader.closeSegment("video", Pe.sequence), Ne || null === (Me = this.journal) || void 0 === Me || Me.videoUploaded(ee));
        Ne && (this.segments.delete(ee), null === (qe = this.journal) || void 0 === qe || qe.videoSettled(ee))
      }
    }
    var EP = Ne(6084),
      TP = Ne(7352),
      oP = Ne(7330);
    const gP = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (GP = 64, rP = ze.j, 9 + GP * UP(rP))
    };
    var GP, rP;
    const BP = {
        msPerSecond: ye.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: ye.desktop.captureFrameCostFloorMs
      },
      CP = {
        count: 1,
        maxBytes: gP.maxBytes
      };
    class fP {
      constructor(ee, Pe) {
        this.deps = ee, this.videoStatus = Pe, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new HP({
          onFirstCanvas: ee => {
            void 0 === ee.noVideo ? this.attachToCanvas(ee) : (0, TP.p)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = ee.noVideo, this.setVideoStatus("unsupported", null))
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
        const Pe = this.deps.videoConfig;
        let Ne = null,
          Me = "video";
        if ("recorded_stills" === this.videoStatus ? (Ne = () => {
            this.startStills(ee)
          }, Me = "stills") : "no_game" === this.videoStatus && null !== Pe && (Ne = () => {
            this.startVideo(ee, Pe), this.setVideoStatus("not_filmed", null)
          }), null !== Ne) try {
          Ne()
        } catch (qe) {
          console.warn(`Session replay couldn't start its ${Me}; recording DOM and events without it.`, qe), this.videoUnavailable(`${Me} couldn't start: ${qe instanceof Error?qe.message:String(qe)}`)
        }
      }
      startVideo(ee, Pe) {
        var Ne, Me, qe;
        const ye = new sP,
          Ye = (0, ze.o)(Pe),
          te = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          le = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => se), te),
          se = new wP(this.deps.uploader, Ye, this.deps.manifest, this.deps.journal, te, le);
        this.beginCapture(ye, se), this.joiner = le, this.deps.debug.joiner = null !== (Ne = null === le || void 0 === le ? void 0 : le.stats) && void 0 !== Ne ? Ne : null;
        const Qe = (0, ge.getOperatingSystem)(),
          xe = (0, oe.e)();
        this.postToWorker({
          type: "init",
          videoConfig: Pe,
          partPlan: {
            ...Ye,
            partDurationMs: Pe.partDurationMs,
            keyframeIntervalMs: Pe.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: Pe.softwareEncoderPlatforms.includes(Qe),
            preferQualityLatency: "ios" === Qe
          },
          journalRecordingId: null !== (Me = null === (qe = this.deps.journal) || void 0 === qe ? void 0 : qe.recordingId) && void 0 !== Me ? Me : null
        });
        const Re = function(ee, Pe, Ne, Me) {
          const qe = Me && ee.streamGrabEngines.includes(Ne) ? "stream" : ee.videoFrameGrabPlatforms.includes(Pe) ? "videoFrame" : "bitmap";
          return {
            path: qe,
            frameCostFloorMs: Math.max(ee.captureFrameCostFloorMs, "stream" === qe ? 2.5 : 0, "ios" === Pe ? 3.5 : 0)
          }
        }(Pe, Qe, xe, mP.isSupported() && !ee.renderer.endsWith("webgpu"));
        this.capture = new hP(ye, Pe.maxFps, {
          msPerSecond: Pe.captureBudgetMsPerSecond,
          frameCostFloorMs: Re.frameCostFloorMs
        }, {
          path: Re.path,
          maxMacroblocks: Pe.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: ee => {
            this.endVideo(), this.videoStopped("stopped_error", ee)
          },
          pausedChanged: oP.l
        }), this.capture.start(ee)
      }
      startStills(ee) {
        const Pe = new sP,
          Ne = new wP(this.deps.uploader, CP, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(Pe, Ne), this.postToWorker({
          type: "stillsInit",
          plan: gP
        }), this.capture = new hP(Pe, 2, BP, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: ee => {
            this.endVideo(), this.videoStopped("stopped_error", ee)
          },
          pausedChanged: oP.l
        }), this.capture.start(ee)
      }
      beginCapture(ee, Pe) {
        ee.onmessage = ee => {
          this.onWorkerMessage(ee.data, Pe)
        }, ee.onerror = Pe => {
          console.error("Session replay video worker error.", Pe.message), this.worker === ee && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${Pe.message||"it didn't load"}`))
        }, this.worker = ee, this.uploads = Pe, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(ee, Pe, Ne) {
        return new FP(ee, this.deps.recording.uploadToken, new PP(ee.url), {
          stored: (ee, Ne, Me) => {
            Pe().joinedStored(ee, Ne, Me), this.deps.pageExit.segmentLanded()
          },
          handBack: (ee, Ne, Me, qe) => {
            Pe().joinedHandedBack(ee, Ne, Me, qe)
          },
          cut: Ne
        }, {
          wait: WP,
          nowMs: Date.now,
          maxHeldBytes: XP[this.deps.platformType]
        })
      }
      onWorkerMessage(ee, Pe) {
        var Ne, Me, qe, ye;
        switch (ee.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), Pe.onWorkerMessage(ee, "videoSegmentOpened" === ee.type ? null === (Ne = this.deps.dom()) || void 0 === Ne ? void 0 : Ne.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(ee, document.hidden);
            break;
          case "stats":
            qe = this.deps.debug, ye = ee.stats, qe.workerStats.push(ye), qe.workerStats.length > 120 && qe.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(ee.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = ee.level, null === (Me = this.capture) || void 0 === Me || Me.setMaxFps(ee.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, ke.b)(),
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
        var Pe, Ne;
        null === (Pe = this.capture) || void 0 === Pe || Pe.stop(), this.capture = null, null === (Ne = this.worker) || void 0 === Ne || Ne.terminate(), this.worker = null, this.videoStopped("stopped_error", ee)
      }
      videoStopped(ee, Pe) {
        (0, TP.p)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = Pe, "stopped_error" === ee && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(ee, Pe))
      }
      setVideoStatus(ee, Pe) {
        this.videoStatus = ee, (0, TP.p)(ee) || (0, EP.f)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, oP.n)(ee, Pe)
      }
      maybeLogStats(ee) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const Pe = Math.round(1e3 * ee.encodedFrames / ee.windowMs);
        console.warn(`Session replay stats: ${Pe} fps encoded, ${ee.encodeWidth}x${ee.encodeHeight} ${ee.hardwareAcceleration}`)
      }
      onCellular() {
        (0, TP.p)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var ee;
        null === (ee = this.capture) || void 0 === ee || ee.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const Pe = this.worker;
        this.worker = null, setTimeout((() => {
          null === Pe || void 0 === Pe || Pe.terminate()
        }), 15e3)
      }
      postToWorker(ee) {
        var Pe;
        null === (Pe = this.worker) || void 0 === Pe || Pe.postMessage(ee)
      }
    }
    const IP = 3 * ve.b / 4,
      iP = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var OP = Ne(42483);
    const cP = {
        count: 1,
        maxBytes: ze.j
      },
      aP = "image/jpeg";
    class bP {
      constructor(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ve.c;
        this.uploader = ee, this.manifest = Pe, this.relay = Ne, this.keepalive = Me, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(ee, Pe) {
        let {
          bytes: Ne,
          small: Me,
          atMs: qe
        } = ee;
        const ye = Ne.byteLength <= cP.maxBytes ? Ne : Me;
        null !== ye && (this.latest = {
          bytes: ye,
          small: Me,
          atMs: qe
        }, Pe && this.upload())
      }
      upload() {
        var ee, Pe;
        const Ne = this.latest;
        if (this.stopped || null === Ne || Ne.atMs <= (null !== (ee = null === (Pe = this.queued) || void 0 === Pe ? void 0 : Pe.atMs) && void 0 !== ee ? ee : -1 / 0)) return;
        const Me = this.takeSequence();
        this.queued = {
          atMs: Ne.atMs,
          sequence: Me
        }, this.uploader.enqueue({
          kind: "still",
          contentType: aP,
          bytes: Ne.bytes,
          meta: {
            type: "still",
            atMs: Ne.atMs,
            sequence: Me
          },
          part: {
            sequence: Me,
            index: 0,
            slots: cP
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
        var ee, Pe, Ne, Me;
        const qe = this.latest;
        if (this.stopped || null === qe || qe.atMs <= (null !== (ee = null === (Pe = this.manifest.contents.still) || void 0 === Pe ? void 0 : Pe.atMs) && void 0 !== ee ? ee : -1 / 0)) return;
        const ye = (null === (Ne = this.queued) || void 0 === Ne ? void 0 : Ne.atMs) === qe.atMs ? this.queued : null;
        if (null !== ye && this.keepalive.isInFlight(aP)) return void this.manifest.setStill(qe.atMs, ye.sequence);
        const Ye = null !== (Me = null === ye || void 0 === ye ? void 0 : ye.sequence) && void 0 !== Me ? Me : this.nextSequence,
          te = this.uploader.peekTarget("still", Ye, 0);
        if (void 0 !== te)
          for (const le of [qe.bytes, qe.small])
            if (null !== le && this.sendBeacon(te, le)) return null === ye && this.takeSequence(), void this.manifest.setStill(qe.atMs, Ye)
      }
      sendBeacon(ee, Pe) {
        var Ne, Me;
        const qe = null !== (Ne = null === (Me = this.relay) || void 0 === Me ? void 0 : Me.beacon({
          method: "POST",
          url: ee.url,
          fields: ee.fields
        }, Pe, aP, this.keepalive)) && void 0 !== Ne ? Ne : null;
        if (null !== qe) return qe;
        const {
          form: ye,
          byteLength: Ye
        } = (0, OP.h)(ee, Pe, aP);
        return this.keepalive.sendUploadBeacon(ee.url, ye, Ye)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const ee = this.nextSequence++;
        return this.prefetchNext(), ee
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, aP, cP)
      }
    }
    var eN = Ne(7340),
      PN = Ne(42491),
      NN = Ne(42493),
      MN = Ne(42508),
      qN = Ne(9644),
      yN = Ne(9647);

    function YN(ee) {
      return 50 * Math.floor(ee / 50)
    }
    class tN {
      constructor() {
        this.writer = new qN.c((0, ke.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(ee, Pe, Ne) {
        null !== ee && (this.setActionBits(ee.getActionBits(), (0, ke.b)()), this.setPointerLocked(ee.isPointerLocked(), (0, ke.b)()), this.unsubscribers.push(ee.onKey(((ee, Pe, Me, qe, ye, Ye) => {
          const te = (0, yN.f)(ee);
          ye || !Ne ? this.writer.writeKey(YN(Ye), te, Pe, Me, qe) : 0 !== te && null === (0, yN.h)(ee) && this.writer.writeKey(YN(Ye), 0, Pe, Me, qe)
        })), ee.onActions(((ee, Pe) => {
          this.setActionBits(ee, Pe)
        })), ee.onPointerLock(((ee, Pe) => {
          this.setPointerLocked(ee, Pe)
        })))), this.unsubscribers.push((0, uP.$)((() => {
          const ee = (0, uP.g)();
          this.writer.writeFrame((0, ke.b)() - ee, ee), this.framesSinceFpsSample++, Pe()
        })))
      }
      writeState(ee, Pe) {
        this.writer.writeState((0, ke.b)(), {
          backingWidth: ee.canvas.width,
          backingHeight: ee.canvas.height,
          cssWidth: ee.cssWidth,
          cssHeight: ee.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: ee.renderer,
          pingMs: ee.pingMs,
          hidden: Pe,
          qualityLevel: ee.qualityLevel
        })
      }
      writeEvent(ee) {
        this.writer.writeEvent((0, ke.b)(), ee)
      }
      sampleFps() {
        const ee = performance.now(),
          Pe = ee - this.lastFpsSampleMs,
          Ne = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = ee, this.framesSinceFpsSample = 0, 0 === Ne || Pe <= 0 ? null : 1e3 * Ne / Pe
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const ee = this.writer.chunkStartMs,
          Pe = (0, ke.b)(),
          Ne = this.writer.takeChunk(Pe);
        return 0 !== this.actionBits && this.writer.writeActions(Pe, this.actionBits), this.pointerLocked && this.writer.writeEvent(Pe, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: Ne,
          startMs: ee,
          endMs: Pe
        }
      }
      stop() {
        for (const ee of this.unsubscribers) ee();
        this.unsubscribers = []
      }
      setPointerLocked(ee, Pe) {
        ee !== this.pointerLocked && (this.pointerLocked = ee, this.writer.writeEvent(Pe, ee ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(ee, Pe) {
        ee !== this.actionBits && (this.actionBits = ee, this.writer.writeActions(YN(Pe), ee))
      }
    }
    var lN = Ne(42516);
    class sN {
      constructor(ee, Pe) {
        var Ne;
        this.recording = ee, this.telemetry = new tN, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const Me = Pe.dryRun ? null : null !== (Ne = ee.partJoiner) && void 0 !== Ne ? Ne : null,
          qe = null === Me ? null : (0, ae.i)(NP(Me)),
          Ye = Pe.dryRun ? new OP.b : new OP.e((0, Je.e)().segmentUploadUrl, {
            relay: qe
          }),
          te = Pe.dryRun ? function(ee) {
            var Pe, Ne, Me, qe;
            const Ye = ye[ee],
              te = fe("replayLowMemoryFps");
            return {
              ...Ye,
              maxFps: null !== (Pe = fe("replayMaxFps")) && void 0 !== Pe ? Pe : Ye.maxFps,
              maxMacroblocks: null !== (Ne = fe("replayMaxMacroblocks")) && void 0 !== Ne ? Ne : Ye.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (Me = fe("replayCaptureBudgetMs")) && void 0 !== Me ? Me : Ye.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (qe = fe("replayCaptureCostFloorMs")) && void 0 !== qe ? qe : Ye.captureFrameCostFloorMs,
              softwareEncoderPlatforms: Ie("replayEncoder", "software", "hardware", Ye.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: Ie("replayGrab", "videoFrame", "bitmap", Ye.videoFrameGrabPlatforms),
              streamGrabEngines: ie(Ye.streamGrabEngines),
              lowMemoryVideo: null === te ? Ye.lowMemoryVideo : {
                ...Ye.lowMemoryVideo,
                maxFps: te
              }
            }
          }(Pe.platformType) : ee.videoConfig && (se = ee.videoConfig, Qe = Pe.platformType, {
            ...ye[Qe],
            ...se
          });
        var se, Qe;
        const xe = (0, TP.e)(te);
        this.videoConfig = te && (0, TP.l)(te), (0, EP.f)((0, TP.p)(xe) ? "video" : "dom_only", ee), this.manifest = new we(ee.recordingId, ee.uploadToken, !Pe.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: ee.expiresAtMs - 6e4,
          onSend: ee => {
            var Pe;
            null === (Pe = this.journal) || void 0 === Pe || Pe.manifestSent(ee)
          },
          onListed: ee => {
            let {
              list: Pe,
              value: Ne
            } = ee;
            var Me, qe;
            if ("videoSegments" === Pe) null === (Me = this.video.uploads) || void 0 === Me || Me.listed(Ne.sequence, null !== (qe = Ne.parts) && void 0 !== qe ? qe : null);
            else if ("telemetrySegments" === Pe) {
              var ye;
              null === (ye = this.journal) || void 0 === ye || ye.telemetrySettled(Ne.sequence)
            } else {
              var Ye;
              null === (Ye = this.journal) || void 0 === Ye || Ye.domSettled(Ne.sequence)
            }
          }
        }), !Pe.dryRun && MN.b.supported && (this.journal = new yP(new MN.b, ee, this.manifest.contents, (0, Je.e)())), this.debug = function() {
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
        }(), this.uploader = new nP(Ye, ee.uploadToken, {
          ...zP,
          maxBacklogBytes: iP[Pe.platformType],
          wait: WP
        }, {
          onUploaded: (ee, Pe) => {
            var Ne;
            this.debug.uploadedBytesByKind[ee.kind] = (null !== (Ne = this.debug.uploadedBytesByKind[ee.kind]) && void 0 !== Ne ? Ne : 0) + ee.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ee.meta, Pe, ee.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (ee, Pe, Ne) => {
            var Me;
            if (console.warn(`Session replay dropped a ${ee.kind} segment: ${Pe}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ee.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Me = this.video.uploads) || void 0 === Me || Me.dropped(ee.meta);
            else if ("still" === ee.meta.type) this.stills.dropped(ee.meta);
            else if ("telemetry" === ee.meta.type && null !== Ne) {
              var qe;
              null === (qe = this.journal) || void 0 === qe || qe.telemetrySettled(Ne)
            } else if ("dom" === ee.meta.type && null !== Ne) {
              var ye;
              null === (ye = this.journal) || void 0 === ye || ye.domSettled(Ne)
            }
          },
          onStopped: ee => {
            this.stop(`uploads refused: ${ee}`)
          }
        }), this.stills = new bP(this.uploader, this.manifest, qe), this.pageExit = new YP({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var ee, Pe;
            null === (ee = this.dom) || void 0 === ee || ee.cut(), null === (Pe = this.dom) || void 0 === Pe || Pe.cutAfterNextBatch()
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
        }), this.video = new fP({
          recording: ee,
          videoConfig: this.videoConfig,
          joinerAccess: Me,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: Pe.dryRun ? {
            logStats: !0 === re.k.getItem("replayLogStats")
          } : Ce,
          platformType: Pe.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, xe);
        const Re = Pe.dryRun ? function() {
          var ee;
          const Pe = null !== (ee = (0, Be.h)() ? Ge.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ee ? ee : re.k.getItem("replayPostHogHost");
          return "string" === typeof Pe && Pe.length > 0 ? {
            apiHost: Pe,
            projectApiKey: "dry-run"
          } : null
        }() : ee.posthog;
        if (this.ownFpsMonitor = null === Re ? new lN.d({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, le.l.subscribe("sessionReplayLowFps", (ee => {
            let {
              low: Pe
            } = ee;
            this.isStopped || this.onLowFps(Pe)
          })), le.l.subscribe("sessionReplayStayProgress", (ee => {
            !this.isStopped && this.manifest.updateCurrentStay(ee) && this.manifest.sendSoon()
          })), le.l.subscribe("sessionReplayGameQuit", (ee => {
            let {
              reasons: Pe,
              gameName: Ne
            } = ee;
            Pe.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(Ne) && this.pageExit.sendManifest()
          })), null !== Pe.currentGame && (this.listStay(Pe.currentGame), le.l.Dx("sessionReplayStayOpened", Pe.currentGame.gameNameWithVariation)), this.start(ee.expiresAtMs), this.dom = null, null !== Re) {
          const Ne = new je(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: ee => this.isStopped || this.pageExit.isHiding || document.hidden && !ee
          }, this.journal, new Ke.d, Pe.dryRun ? null : new Te(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = Ne, (0, oP.b)({
            recording: ee,
            posthog: Re,
            videoStatus: this.video.videoStatus,
            dryRun: Pe.dryRun,
            timelineJournal: this.journal,
            onDomBatch: ee => {
              Ne.add(ee)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var ee, Pe;
        return null !== (ee = null === (Pe = this.videoConfig) || void 0 === Pe ? void 0 : Pe.manifestIntervalMs) && void 0 !== ee ? ee : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(ee) {
        const {
          lobbyName: Pe,
          ...Ne
        } = ee;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Pe ? Ne : {
          ...Ne,
          lobbyName: Pe
        })
      }
      gameJoined(ee) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(ee), le.l.Dx("sessionReplayStayOpened", ee.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(ee, Pe) {
        this.isStopped || (this.manifest.addCreatorGrant(ee, Pe), this.manifest.send())
      }
      onLowFps(ee) {
        this.lowFpsOpen = ee, ee && this.manifest.flagCurrentGame("lowFps")
      }
      start(ee) {
        const Pe = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var ee;
          this.flushTelemetry(), null === (ee = this.dom) || void 0 === ee || ee.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, ee - Date.now() - 6e4))), this.pageExit.listen(Pe), this.telemetry.attach((0, NN.b)(), (() => {
          var ee;
          null === (ee = this.video.capture) || void 0 === ee || ee.onAfterRender()
        }), (0, Ye.v)(this.recording));
        for (const Ne of ["error", "unhandledrejection"]) window.addEventListener(Ne, (ee => {
          (0, PN.b)(ee) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: Pe
        });
        (0, TP.i)((() => {
          this.video.onCellular()
        }), Pe), null !== this.journal && (0, eN.c)(Pe)
      }
      stop(ee) {
        var Pe, Ne;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${ee}`), this.debug.stoppedReason = ee, this.lifetime.abort();
          for (const ee of this.timers) clearTimeout(ee);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, oP.p)(), this.telemetry.stop(), this.flushTelemetry(), null === (Pe = this.dom) || void 0 === Pe || Pe.cut(), null === (Ne = this.dom) || void 0 === Ne || Ne.close(), this.video.endVideo(), this.manifest.send(), (0, EP.f)("events_only", this.recording)
        }
      }
      onStateTick() {
        var ee, Pe;
        const Ne = this.video.canvasWatch.check();
        if (null === Ne) return;
        const {
          cssSize: Me
        } = this.video.canvasWatch, qe = (0, te.f)();
        this.telemetry.writeState({
          canvas: null !== (ee = Ne.backing) && void 0 !== ee ? ee : Ne.canvas,
          cssWidth: Me.width,
          cssHeight: Me.height,
          renderer: Ne.renderer,
          pingMs: qe,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= IP && this.flushTelemetry();
        const ye = this.telemetry.sampleFps(),
          Ye = document.hidden ? null : ye;
        if (null === (Pe = this.ownFpsMonitor) || void 0 === Pe || Pe.addSample(Ye, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: Ye,
            pingMs: qe
          }), null !== this.video.capture) {
          const {
            averageMs: ee,
            fps: Pe,
            grabPath: Ne
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: ee,
            budgetFps: Pe,
            grabPath: Ne
          }
        }
      }
      onSegmentUploaded(ee, Pe, Ne) {
        var Me;
        if ("video" === ee.type) null === (Me = this.video.uploads) || void 0 === Me || Me.landed(ee, Pe);
        else if ("still" === ee.type) this.stills.landed(ee);
        else if ("dom" === ee.type) {
          var qe;
          null === (qe = this.journal) || void 0 === qe || qe.domLanded(Pe, ee.chunk), this.manifest.addDomSegment({
            sequence: Pe,
            ...ee.chunk
          })
        } else {
          var ye;
          null === (ye = this.journal) || void 0 === ye || ye.telemetryLanded(Pe, Ne, ee.startMs, ee.endMs), this.manifest.addTelemetrySegment(Pe, ee.startMs, ee.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: ee,
          startMs: Pe,
          endMs: Ne
        } = this.telemetry.takeChunk(), Me = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: ee,
          meta: {
            type: "telemetry",
            startMs: Pe,
            endMs: Ne
          }
        });
        var qe;
        null !== Me && (null === (qe = this.journal) || void 0 === qe || qe.telemetryQueued(Me, ee, Pe, Ne));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  38665: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me,
      e: () => qe,
      f: () => te,
      j: () => ye,
      k: () => Ye
    });
    const Me = 4194304,
      qe = 16777216,
      ye = 25,
      Ye = 4096,
      te = 8192
  },
  38656: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      d: () => le,
      g: () => qe,
      k: () => te,
      m: () => Ye,
      o: () => Qe,
      r: () => se,
      v: () => xe
    });
    var Me = Ne(38665);
    const qe = "/v1/part",
      ye = "/v1/finish",
      Ye = "/v1/release",
      te = "/v1/relay",
      le = Me.b,
      se = 6e4,
      Qe = 15e3;

    function xe(ee) {
      return Math.ceil(ee / 16384 * 1e3)
    }
  },
  9644: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ze,
      f: () => We
    });
    var Me = Ne(9647);
    const qe = 827609666,
      ye = 2,
      Ye = 1,
      te = 13,
      le = 1,
      se = 2,
      Qe = 3,
      xe = 4,
      Re = 5,
      Le = 7,
      me = 19,
      he = 6,
      ue = 7,
      He = 7,
      Xe = 1,
      de = 2,
      Ve = 4,
      Fe = 65535,
      Se = 10,
      Ze = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      je = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function Ke(ee) {
      return Math.max(0, Math.min(Fe, Math.round(ee)))
    }
    class ze {
      constructor(ee) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(ee)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - te
      }
      writeFrame(ee, Pe) {
        this.reserve(Le);
        const Ne = this.view,
          Me = this.length;
        Ne.setUint8(Me, le), Ne.setUint32(Me + 1, this.timeUnits(ee), !0), Ne.setUint16(Me + 5, Ke(100 * Pe), !0), this.length += Le
      }
      writeState(ee, Pe) {
        this.reserve(me);
        const Ne = this.view,
          Me = this.length;
        Ne.setUint8(Me, se), Ne.setUint32(Me + 1, this.timeUnits(ee), !0), Ne.setUint16(Me + 5, Ke(Pe.backingWidth), !0), Ne.setUint16(Me + 7, Ke(Pe.backingHeight), !0), Ne.setUint16(Me + 9, Ke(Pe.cssWidth), !0), Ne.setUint16(Me + 11, Ke(Pe.cssHeight), !0), Ne.setUint16(Me + 13, Ke(100 * Pe.devicePixelRatio), !0), Ne.setUint8(Me + 15, Ze.indexOf(Pe.renderer)), Ne.setUint16(Me + 16, null === Pe.pingMs ? Fe : Ke(Math.min(Pe.pingMs, Fe - 1)), !0), Ne.setUint8(Me + 18, (Pe.hidden ? 1 : 0) | (7 & Pe.qualityLevel) << 1), this.length += me
      }
      writeEvent(ee, Pe) {
        this.reserve(he);
        const Ne = this.length;
        this.view.setUint8(Ne, Qe), this.view.setUint32(Ne + 1, this.timeUnits(ee), !0), this.view.setUint8(Ne + 5, je.indexOf(Pe)), this.length += he
      }
      writeActions(ee, Pe) {
        this.reserve(ue);
        const Ne = this.length;
        this.view.setUint8(Ne, xe), this.view.setUint32(Ne + 1, this.timeUnits(ee), !0), this.view.setUint16(Ne + 5, Pe, !0), this.length += ue
      }
      writeKey(ee, Pe, Ne, Me, qe) {
        this.reserve(He);
        const ye = this.length;
        this.view.setUint8(ye, Re), this.view.setUint32(ye + 1, this.timeUnits(ee), !0), this.view.setUint8(ye + 5, Pe), this.view.setUint8(ye + 6, (Ne ? Xe : 0) | (Me ? de : 0) | (qe ? Ve : 0)), this.length += He
      }
      takeChunk(ee) {
        const Pe = this.buffer.slice(0, this.length);
        return this.startChunk(ee), Pe
      }
      startChunk(ee) {
        this.baseEpochMs = ee, this.view.setUint32(0, qe, !0), this.view.setUint8(4, ye), this.view.setFloat64(5, ee, !0), this.length = te
      }
      timeUnits(ee) {
        return Math.max(0, Math.round((ee - this.baseEpochMs) * Se))
      }
      reserve(ee) {
        if (this.length + ee <= this.buffer.byteLength) return;
        const Pe = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(Pe).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = Pe, this.view = new DataView(Pe)
      }
    }

    function We(ee) {
      const Pe = new DataView(ee),
        Ne = ee.byteLength < te ? 0 : Pe.getUint8(4);
      if (Ne < Ye || Ne > ye || Pe.getUint32(0, !0) !== qe) throw new Error(`Not a version ${Ye}-${ye} replay telemetry chunk`);
      const Ke = Pe.getFloat64(5, !0),
        ze = {
          baseEpochMs: Ke,
          inputRecorded: Ne >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        We = ee => Ke + Pe.getUint32(ee, !0) / Se;
      let ke = te;
      for (; ke < ee.byteLength;) {
        const ee = Pe.getUint8(ke);
        if (ee === le) ze.frames.push({
          atMs: We(ke + 1),
          cpuFrameMs: Pe.getUint16(ke + 5, !0) / 100
        }), ke += Le;
        else if (ee === se) {
          var De;
          const ee = Pe.getUint16(ke + 16, !0),
            Ne = Pe.getUint8(ke + 18);
          ze.states.push({
            atMs: We(ke + 1),
            backingWidth: Pe.getUint16(ke + 5, !0),
            backingHeight: Pe.getUint16(ke + 7, !0),
            cssWidth: Pe.getUint16(ke + 9, !0),
            cssHeight: Pe.getUint16(ke + 11, !0),
            devicePixelRatio: Pe.getUint16(ke + 13, !0) / 100,
            renderer: null !== (De = Ze[Pe.getUint8(ke + 15)]) && void 0 !== De ? De : "unknown",
            pingMs: ee === Fe ? null : ee,
            hidden: 1 === (1 & Ne),
            qualityLevel: Ne >> 1 & 7
          }), ke += me
        } else if (ee === Qe) {
          var Je;
          ze.events.push({
            atMs: We(ke + 1),
            event: null !== (Je = je[Pe.getUint8(ke + 5)]) && void 0 !== Je ? Je : "none"
          }), ke += he
        } else if (ee === xe && ze.inputRecorded) ze.actions.push({
          atMs: We(ke + 1),
          bits: Pe.getUint16(ke + 5, !0)
        }), ke += ue;
        else {
          if (ee !== Re || !ze.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ee} at byte ${ke}`);
          {
            var ve;
            const ee = Pe.getUint8(ke + 6);
            ze.keys.push({
              atMs: We(ke + 1),
              code: null !== (ve = Me.e[Pe.getUint8(ke + 5)]) && void 0 !== ve ? ve : Me.e[0],
              down: 0 !== (ee & Xe),
              bound: 0 !== (ee & de),
              inPlay: 0 !== (ee & Ve)
            }), ke += He
          }
        }
      }
      return ze
    }
  },
  41092: ee => {
    ee.exports = function(ee, Pe, Ne, Me) {
      var qe = self || window;
      try {
        try {
          var ye;
          try {
            ye = new qe.Blob([ee])
          } catch (se) {
            (ye = new(qe.BlobBuilder || qe.WebKitBlobBuilder || qe.MozBlobBuilder || qe.MSBlobBuilder)).append(ee), ye = ye.getBlob()
          }
          var Ye = qe.URL || qe.webkitURL,
            te = Ye.createObjectURL(ye),
            le = new qe[Pe](te, Ne);
          return Ye.revokeObjectURL(te), le
        } catch (se) {
          return new qe[Pe]("data:application/javascript,".concat(encodeURIComponent(ee)), Ne)
        }
      } catch (se) {
        if (!Me) throw Error("Inline worker is not supported");
        return new qe[Pe](Me, Ne)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);