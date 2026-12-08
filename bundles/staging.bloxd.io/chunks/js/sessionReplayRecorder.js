export const id = 70;
export const ids = [70];
export const modules = {
  43952: (PP, JP, RP) => {
    function AP() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function fP(PP) {
      return PP instanceof Uint8Array && (!AP() || !Buffer.isBuffer(PP))
    }

    function sP(PP) {
      return PP instanceof ArrayBuffer
    }

    function SP(PP) {
      return !!AP() && Buffer.isBuffer(PP)
    }
    var GP = RP(43958).c,
      lP = RP(43966).d,
      wP = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    JP.c = function(PP) {
      if (!fP(PP) && !sP(PP) && !SP(PP)) throw new TypeError(wP);
      var JP = !1,
        RP = !1;
      fP(PP) ? JP = !0 : sP(PP) && (RP = !0, PP = new Uint8Array(PP));
      var AP, GP, IP, gP = new lP(PP),
        jP = gP.maxCompressedLength();
      if (JP ? (AP = new Uint8Array(jP), IP = gP.compressToBuffer(AP)) : RP ? (AP = new ArrayBuffer(jP), GP = new Uint8Array(AP), IP = gP.compressToBuffer(GP)) : (AP = Buffer.alloc(jP), IP = gP.compressToBuffer(AP)), !AP.slice) {
        var vP = new Uint8Array(Array.prototype.slice.call(AP, 0, IP));
        if (JP) return vP;
        if (RP) return vP.buffer;
        throw new Error("Not implemented")
      }
      return AP.slice(0, IP)
    }
  },
  43966: (PP, JP) => {
    var RP = new Array(15);

    function AP(PP, JP) {
      return 506832829 * PP >>> JP
    }

    function fP(PP, JP) {
      return PP[JP] + (PP[JP + 1] << 8) + (PP[JP + 2] << 16) + (PP[JP + 3] << 24)
    }

    function sP(PP, JP, RP) {
      return PP[JP] === PP[RP] && PP[JP + 1] === PP[RP + 1] && PP[JP + 2] === PP[RP + 2] && PP[JP + 3] === PP[RP + 3]
    }

    function SP(PP, JP, RP, AP, fP) {
      return RP <= 60 ? (AP[fP] = RP - 1 << 2, fP += 1) : RP < 256 ? (AP[fP] = 240, AP[fP + 1] = RP - 1, fP += 2) : (AP[fP] = 244, AP[fP + 1] = RP - 1 & 255, AP[fP + 2] = RP - 1 >>> 8, fP += 3),
        function(PP, JP, RP, AP, fP) {
          var sP;
          for (sP = 0; sP < fP; sP++) RP[AP + sP] = PP[JP + sP]
        }(PP, JP, AP, fP, RP), fP + RP
    }

    function GP(PP, JP, RP, AP) {
      return AP < 12 && RP < 2048 ? (PP[JP] = 1 + (AP - 4 << 2) + (RP >>> 8 << 5), PP[JP + 1] = 255 & RP, JP + 2) : (PP[JP] = 2 + (AP - 1 << 2), PP[JP + 1] = 255 & RP, PP[JP + 2] = RP >>> 8, JP + 3)
    }

    function lP(PP, JP, RP, AP) {
      for (; AP >= 68;) JP = GP(PP, JP, RP, 64), AP -= 64;
      return AP > 64 && (JP = GP(PP, JP, RP, 60), AP -= 60), GP(PP, JP, RP, AP)
    }

    function wP(PP, JP, GP, wP, IP) {
      for (var gP = 1; 1 << gP <= GP && gP <= 14;) gP += 1;
      var jP = 32 - (gP -= 1);
      "undefined" === typeof RP[gP] && (RP[gP] = new Uint16Array(1 << gP));
      var vP, yP = RP[gP];
      for (vP = 0; vP < yP.length; vP++) yP[vP] = 0;
      var zP, pP, xP, LP, HP, ZP, nP, DP, TP, hP, aP = JP + GP,
        YP = JP,
        iP = JP,
        WP = !0;
      if (GP >= 15)
        for (zP = aP - 15, xP = AP(fP(PP, JP += 1), jP); WP;) {
          ZP = 32, LP = JP;
          do {
            if (pP = xP, nP = ZP >>> 5, ZP += 1, LP = (JP = LP) + nP, JP > zP) {
              WP = !1;
              break
            }
            xP = AP(fP(PP, LP), jP), HP = YP + yP[pP], yP[pP] = JP - YP
          } while (!sP(PP, JP, HP));
          if (!WP) break;
          IP = SP(PP, iP, JP - iP, wP, IP);
          do {
            for (DP = JP, TP = 4; JP + TP < aP && PP[JP + TP] === PP[HP + TP];) TP += 1;
            if (JP += TP, IP = lP(wP, IP, DP - HP, TP), iP = JP, JP >= zP) {
              WP = !1;
              break
            }
            yP[AP(fP(PP, JP - 1), jP)] = JP - 1 - YP, HP = YP + yP[hP = AP(fP(PP, JP), jP)], yP[hP] = JP - YP
          } while (sP(PP, JP, HP));
          if (!WP) break;
          xP = AP(fP(PP, JP += 1), jP)
        }
      return iP < aP && (IP = SP(PP, iP, aP - iP, wP, IP)), IP
    }

    function IP(PP) {
      this.array = PP
    }
    IP.prototype.maxCompressedLength = function() {
      var PP = this.array.length;
      return 32 + PP + Math.floor(PP / 6)
    }, IP.prototype.compressToBuffer = function(PP) {
      var JP, RP = this.array,
        AP = RP.length,
        fP = 0,
        sP = 0;
      for (sP = function(PP, JP, RP) {
          do {
            JP[RP] = 127 & PP, (PP >>>= 7) > 0 && (JP[RP] += 128), RP += 1
          } while (PP > 0);
          return RP
        }(AP, PP, sP); fP < AP;) sP = wP(RP, fP, JP = Math.min(AP - fP, 65536), PP, sP), fP += JP;
      return sP
    }, JP.d = IP
  },
  43958: (PP, JP) => {
    var RP = [0, 255, 65535, 16777215, 4294967295];

    function AP(PP, JP, RP, AP, fP) {
      var sP;
      for (sP = 0; sP < fP; sP++) RP[AP + sP] = PP[JP + sP]
    }

    function fP(PP, JP, RP, AP) {
      var fP;
      for (fP = 0; fP < AP; fP++) PP[JP + fP] = PP[JP - RP + fP]
    }

    function sP(PP) {
      this.array = PP, this.pos = 0
    }
    sP.prototype.readUncompressedLength = function() {
      for (var PP, JP, RP = 0, AP = 0; AP < 32 && this.pos < this.array.length;) {
        if (PP = this.array[this.pos], this.pos += 1, (JP = 127 & PP) << AP >>> AP !== JP) return -1;
        if (RP |= JP << AP, PP < 128) return RP;
        AP += 7
      }
      return -1
    }, sP.prototype.uncompressToBuffer = function(PP) {
      for (var JP, sP, SP, GP, lP = this.array, wP = lP.length, IP = this.pos, gP = 0; IP < lP.length;)
        if (JP = lP[IP], IP += 1, 0 === (3 & JP)) {
          if ((sP = 1 + (JP >>> 2)) > 60) {
            if (IP + 3 >= wP) return !1;
            SP = sP - 60, sP = 1 + ((sP = lP[IP] + (lP[IP + 1] << 8) + (lP[IP + 2] << 16) + (lP[IP + 3] << 24)) & RP[SP]), IP += SP
          }
          if (IP + sP > wP) return !1;
          AP(lP, IP, PP, gP, sP), IP += sP, gP += sP
        } else {
          switch (3 & JP) {
            case 1:
              sP = 4 + (JP >>> 2 & 7), GP = lP[IP] + (JP >>> 5 << 8), IP += 1;
              break;
            case 2:
              if (IP + 1 >= wP) return !1;
              sP = 1 + (JP >>> 2), GP = lP[IP] + (lP[IP + 1] << 8), IP += 2;
              break;
            case 3:
              if (IP + 3 >= wP) return !1;
              sP = 1 + (JP >>> 2), GP = lP[IP] + (lP[IP + 1] << 8) + (lP[IP + 2] << 16) + (lP[IP + 3] << 24), IP += 4
          }
          if (0 === GP || GP > gP) return !1;
          fP(PP, gP, GP, sP), gP += sP
        } return !0
    }, JP.c = sP
  },
  43939: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      SessionReplayRecorder: () => AR
    });
    const AP = {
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
      fP = {
        ...AP,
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
      sP = {
        desktop: AP,
        mobile: fP,
        tablet: fP
      };
    var SP = RP(4920),
      GP = RP(4952),
      lP = RP(23),
      wP = RP(37086);
    const IP = [2, 4, 9, 3],
      gP = SP.i,
      jP = [gP.MouseInteraction, gP.MouseMove, gP.TouchMove],
      vP = [gP.MouseMove, gP.MouseInteraction, gP.Scroll, gP.ViewportResize, gP.Input, gP.TouchMove, gP.MediaInteraction, gP.Drag],
      yP = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function zP(PP) {
      if ("object" !== typeof PP || null === PP || Array.isArray(PP)) return !1;
      const JP = PP.timestamp;
      return "number" === typeof JP && JP > 0 && JP <= 864e13
    }

    function pP(PP) {
      var JP;
      return PP.type === SP.e.IncrementalSnapshot ? null === (JP = PP.data) || void 0 === JP ? void 0 : JP.source : void 0
    }
    class xP {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(PP) {
        this.eventCount++;
        const JP = pP(PP);
        this.timestamps.push(PP.timestamp), this.active.push(function(PP) {
          var JP;
          return vP.includes(pP(PP)) || PP.type === SP.e.Custom && (null === (JP = PP.data) || void 0 === JP ? void 0 : JP.tag) === SP.q.active
        }(PP));
        const RP = function(PP) {
          var JP;
          const RP = PP.data;
          if (PP.type === SP.e.Custom && "$json_ld" === (null === RP || void 0 === RP ? void 0 : RP.tag)) return;
          const AP = "string" === typeof(null === RP || void 0 === RP ? void 0 : RP.href) ? RP.href.trim() : void 0,
            fP = "string" === typeof(null === RP || void 0 === RP || null === (JP = RP.payload) || void 0 === JP ? void 0 : JP.href) ? RP.payload.href.trim() : void 0;
          return AP || fP || void 0
        }(PP);
        RP && this.addUrl(RP), JP === gP.MouseInteraction && IP.includes(PP.data.type) && this.clickCount++, JP === gP.Input && this.keypressCount++, jP.includes(JP) && this.mouseActivityCount++;
        const AP = PP.data;
        if (PP.type === SP.e.Plugin && "rrweb/console@1" === (null === AP || void 0 === AP ? void 0 : AP.plugin)) {
          var fP;
          const PP = yP.get(null === (fP = AP.payload) || void 0 === fP ? void 0 : fP.level);
          "warn" === PP ? this.consoleWarnCount++ : "error" === PP ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(PP) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: PP,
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
      addUrl(PP) {
        const JP = PP.slice(0, wP.k);
        this.firstUrl ??= JP, this.urls.size < wP.i && !this.urls.has(JP) && this.urlsLength + JP.length <= wP.g && (this.urls.add(JP), this.urlsLength += JP.length)
      }
      activeMs() {
        var PP;
        const JP = this.timestamps.map(((PP, JP) => JP)).sort(((PP, JP) => this.timestamps[PP] - this.timestamps[JP]));
        let RP = 0,
          AP = null,
          fP = 0;
        for (const SP of JP) {
          const PP = this.timestamps[SP],
            JP = this.active[SP],
            GP = !AP || JP && !AP.isActive || AP.isActive && fP + 5e3 < PP;
          var sP;
          if (fP = JP ? PP : fP, GP) null !== (sP = AP) && void 0 !== sP && sP.isActive && (RP += Math.max(1, AP.end - AP.start)), AP = {
            start: PP,
            end: PP,
            isActive: JP
          };
          else AP.end = PP
        }
        return null !== (PP = AP) && void 0 !== PP && PP.isActive && (RP += Math.max(1, AP.end - AP.start)), Math.floor(RP)
      }
    }
    const LP = wP.e / 3;
    class HP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = PP, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new xP, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get ig() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(PP) {
        const JP = PP.events.filter(zP),
          RP = JP.map((JP => JSON.stringify([PP.windowId, JP]) + "\n"));
        if (0 === RP.length) return [];
        const AP = [],
          fP = RP.reduce(((PP, JP) => PP + JP.length), 0);
        !this.ig && this.chars + fP > this.chunkChars && AP.push(this.finish());
        let sP = !1;
        return JP.forEach(((PP, JP) => {
          const fP = RP[JP];
          !this.ig && this.chars + fP.length > this.chunkChars && (AP.push(this.finish()), sP = !1), sP || (this.counter.addMessage(), sP = !0), this.counter.addEvent(PP), this.lines.push(fP), this.chars += fP.length, this.startMs = Math.min(this.startMs, PP.timestamp), this.endMs = Math.max(this.endMs, PP.timestamp), this.holdsSnapshot ||= PP.type === SP.e.FullSnapshot || PP.type === SP.e.Meta
        })), AP.filter((PP => null !== PP))
      }
      finish() {
        if (this.ig) return null;
        const {
          startMs: PP,
          endMs: JP,
          counter: RP,
          holdsSnapshot: AP,
          chunkIndex: fP,
          tailedChars: sP
        } = this, SP = {
          text: this.lines.join(""),
          startMs: PP,
          endMs: JP,
          counter: RP,
          holdsSnapshot: AP,
          chunkIndex: fP,
          tailedChars: sP
        };
        return this.reset(), SP
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > LP) return null;
        const PP = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, PP
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new xP, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function ZP(PP) {
      let {
        text: JP
      } = PP;
      return JP.length <= LP
    }

    function nP(PP) {
      const {
        text: JP,
        startMs: RP,
        endMs: AP,
        counter: fP,
        chunkIndex: sP,
        tailedChars: SP
      } = PP;
      return SP !== JP.length && ZP(PP) ? {
        chunkIndex: sP,
        fromChar: SP,
        text: JP.slice(SP),
        startMs: RP,
        endMs: AP,
        summary: fP.finish(0)
      } : null
    }

    function DP(PP, JP) {
      let {
        startMs: RP,
        endMs: AP,
        counter: fP,
        holdsSnapshot: sP
      } = PP, {
        bytes: SP,
        inflatedBytes: GP
      } = JP;
      return SP.byteLength > wP.c || GP > wP.e ? (console.warn(`Session replay: dropped a ${GP}-byte page recording chunk, over the size limits`), null) : {
        bytes: SP,
        startMs: RP,
        endMs: AP,
        summary: fP.finish(GP),
        holdsSnapshot: sP
      }
    }
    var TP = RP(43944);
    class hP {
      constructor(PP, JP, RP, AP, fP) {
        this.uploader = PP, this.timing = JP, this.journal = RP, this.packer = AP, this.exit = fP, this.writer = new HP, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(PP) {
        this.pack(this.writer.add(PP)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const JP = this.journal;
        null === JP || null !== this.tailTimer || this.writer.ig || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const PP = this.writer.takeTail();
          null !== PP && JP.domTail(PP)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const PP = this.writer.finish();
        this.pack(null === PP ? [] : [PP])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.ig) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const PP = this.packing[this.packing.length - 1];
        return void 0 !== PP ? new Promise((JP => {
          const RP = PP.onQueued;
          PP.onQueued = () => {
            null === RP || void 0 === RP || RP(), JP()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(PP) {
        const JP = PP.filter((PP => {
            const JP = function(PP) {
              let {
                text: JP
              } = PP;
              return JP.length <= wP.e || (console.warn(`Session replay: dropped a page recording chunk of ${JP.length} characters, over the size limits`), !1)
            }(PP);
            var RP;
            JP || (null === (RP = this.journal) || void 0 === RP || RP.domTailDropped(PP.chunkIndex));
            return JP
          })),
          RP = this.journalWorks() && JP.every((PP => ZP(PP))) && this.packing.every((PP => PP.journalled));
        if (this.timing.packsNow(RP)) {
          for (const PP of JP) this.packing.push({
            text: PP,
            packed: null,
            journalled: this.tailHolds(PP)
          });
          for (const PP of [...this.packing]) this.packHere(PP);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const AP of JP) {
          const PP = null === this.journal ? null : nP(AP);
          null !== PP && this.journal.domTail(PP);
          const JP = {
            text: AP,
            packed: null,
            journalled: this.tailHolds(AP)
          };
          this.packing.push(JP), this.packer.pack(AP.text).then((PP => {
            JP.packed = PP, this.queuePacked()
          }), (() => {
            this.packHere(JP), this.queuePacked()
          }))
        }
      }
      packHere(PP) {
        const JP = this.packing.indexOf(PP);
        if (!(JP < 0)) try {
          PP.packed ??= (0, TP.e)(PP.text.text)
        } catch (fP) {
          var RP, AP;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", fP), this.packing.splice(JP, 1), null === (RP = this.journal) || void 0 === RP || RP.domTailDropped(PP.text.chunkIndex), null === (AP = PP.onQueued) || void 0 === AP || AP.call(PP)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(PP) {
        return this.journalWorks() && ZP(PP)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: PP,
            packed: JP,
            onQueued: RP
          } = this.packing.shift();
          this.enqueue(PP.chunkIndex, DP(PP, JP)), null === RP || void 0 === RP || RP()
        }
      }
      enqueue(PP, JP) {
        var RP, AP;
        if (null === JP) return void(null === (AP = this.journal) || void 0 === AP || AP.domTailDropped(PP));
        const {
          startMs: fP,
          endMs: sP,
          summary: SP,
          holdsSnapshot: GP
        } = JP, lP = JP.bytes.buffer, wP = {
          startMs: fP,
          endMs: sP,
          byteLength: lP.byteLength,
          summary: SP
        }, IP = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: lP,
          meta: {
            type: "dom",
            chunk: wP
          },
          dropLast: GP
        };
        if (null !== (RP = this.exit) && void 0 !== RP && RP.takes(lP.byteLength)) return void this.exit.send(IP, PP);
        const gP = this.uploader.enqueue(IP);
        var jP, vP;
        null === gP ? null === (jP = this.journal) || void 0 === jP || jP.domTailDropped(PP) : null === (vP = this.journal) || void 0 === vP || vP.domQueued(gP, lP, wP, PP)
      }
    }
    var aP = RP(43968),
      YP = RP(43983),
      iP = RP(5370),
      WP = RP(43972),
      mP = RP(8584),
      OP = RP(43978),
      rP = RP(43997),
      XP = RP(44006),
      oP = RP(44013);

    function NP() {
      return (0, OP.b)().manifestUrl
    }
    const cP = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class FP {
      constructor(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = JP, this.sendEnabled = RP, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...cP,
          ...AP
        };
        const fP = Math.round((0, WP.e)());
        this.manifest = {
          recordingId: PP,
          startedAtMs: fP,
          endedAtMs: fP,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(PP, JP, RP) {
        const AP = {
            sequence: PP,
            ...JP,
            startMs: Math.round(JP.startMs),
            endMs: Math.round(JP.endMs),
            ...null === RP ? {} : {
              parts: RP
            }
          },
          fP = this.manifest.videoSegments.findIndex((JP => JP.sequence === PP)); - 1 === fP ? this.manifest.videoSegments.push(AP) : this.manifest.videoSegments[fP] = AP, this.sendSoon()
      }
      setStill(PP, JP) {
        var RP, AP;
        PP > (null !== (RP = null === (AP = this.manifest.still) || void 0 === AP ? void 0 : AP.atMs) && void 0 !== RP ? RP : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(PP),
          sequence: JP
        }, this.sendSoon())
      }
      addTelemetrySegment(PP, JP, RP) {
        this.manifest.telemetrySegments.push({
          sequence: PP,
          startMs: Math.round(JP),
          endMs: Math.round(RP)
        }), this.sendSoon()
      }
      addDomSegment(PP) {
        this.pendingDom.add(PP), this.sendSoon(2e3)
      }
      addCreatorGrant(PP, JP) {
        this.creatorGrants.set(PP, JP)
      }
      gameJoined(PP) {
        this.gameLeft(), this.manifest.games.push({
          ...PP,
          joinedAtMs: Math.round((0, WP.e)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(PP) {
        const JP = this.manifest.games.at(-1);
        return !(!JP || (null === PP ? null !== JP.leftAtMs : JP.gameNameWithVariation !== PP)) && (JP.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(PP) {
        const JP = this.manifest.games.at(-1);
        JP && null === JP.leftAtMs && (JP[PP] = !0)
      }
      updateCurrentStay(PP) {
        var JP, RP, AP;
        const fP = this.manifest.games.at(-1);
        if (!fP || null !== fP.leftAtMs) return !1;
        const sP = (0, mP.l)(fP.furthestStep, PP.furthestStep),
          SP = Math.max(null !== (JP = fP.unboundKeyPresses) && void 0 !== JP ? JP : 0, null !== (RP = PP.unboundKeyPresses) && void 0 !== RP ? RP : 0);
        return (sP !== fP.furthestStep || SP !== (null !== (AP = fP.unboundKeyPresses) && void 0 !== AP ? AP : 0)) && (void 0 !== sP && (fP.furthestStep = sP), SP > 0 && (fP.unboundKeyPresses = SP), !0)
      }
      gameLeft() {
        const PP = this.manifest.games.at(-1);
        PP && null === PP.leftAtMs && (PP.leftAtMs = Math.round((0, WP.e)()))
      }
      sendSoon() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(PP, (() => []))
      }
      sendShortly(PP) {
        this.schedule(1e3, PP)
      }
      send() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var JP;
        if (this.sending) return void(this.queuedSend = kP(null !== (JP = this.queuedSend) && void 0 !== JP ? JP : [], PP));
        const RP = this.prepareSend(PP);
        null !== RP && (this.sending = !0, this.postInTurn(RP).then((PP => {
          this.sending = !1, this.retries = "retryLater" === PP ? this.retries + 1 : 0;
          const JP = this.queuedSend;
          null !== JP ? (this.queuedSend = null, this.send(JP)) : "retryLater" === PP && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: RP
          }
          of null !== (JP = this.prepareSend(PP)) && void 0 !== JP ? JP : []) {
          var JP;
          rP.g.sendBeacon(NP(), JSON.stringify(RP)) || (0, XP.b)(NP(), RP)
        }
      }
      async postInTurn(PP) {
        for (const {
            request: JP,
            items: RP
          }
          of PP) {
          const PP = await (0, XP.b)(NP(), JP);
          if ("retryLater" === PP) return PP;
          for (const JP of RP) JP.ack("uploaded" === PP);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(PP, JP) {
        const RP = Date.now() + PP;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= RP) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const AP = setTimeout((() => {
          this.send(JP())
        }), PP);
        this.sendTimer = {
          timer: AP,
          dueMs: RP
        }
      }
      prepareSend(PP) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, WP.e)());
        const JP = this.pendingItems(PP);
        return this.options.onSend({
          ...this.manifest,
          games: JP.flatMap((PP => "games" === PP.list ? [PP.value] : []))
        }), (0, oP.e)(this.requestBase(this.manifest.endedAtMs), JP)
      }
      requestBase(PP) {
        const {
          recordingId: JP,
          startedAtMs: RP,
          still: AP
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: JP,
            startedAtMs: RP,
            endedAtMs: PP,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === AP ? {} : {
              still: AP
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(PP) {
        const JP = [];
        for (const AP of this.creatorGrants.values()) this.ackedGrants.has(AP) || JP.push({
          list: "creatorGrants",
          value: AP,
          ack: () => {
            this.ackedGrants.add(AP)
          }
        });
        for (const AP of this.manifest.games) {
          const PP = JSON.stringify(AP);
          this.ackedGames.get(AP) !== PP && JP.push({
            list: "games",
            value: {
              ...AP
            },
            ack: () => {
              this.ackedGames.set(AP, PP)
            }
          })
        }
        for (const AP of this.manifest.videoSegments) this.ackedVideo.get(AP.sequence) !== AP && JP.push({
          list: "videoSegments",
          value: AP,
          ack: PP => {
            this.ackedVideo.set(AP.sequence, AP), PP && this.options.onListed({
              list: "videoSegments",
              value: AP
            })
          }
        });
        const RP = new Set;
        for (const AP of this.manifest.telemetrySegments) RP.add(AP.sequence), this.ackedTelemetry.has(AP) || JP.push({
          list: "telemetrySegments",
          value: AP,
          ack: PP => {
            this.ackedTelemetry.add(AP), PP && this.options.onListed({
              list: "telemetrySegments",
              value: AP
            })
          }
        });
        for (const AP of this.pendingDom) JP.push({
          list: "domSegments",
          value: AP,
          ack: PP => {
            this.pendingDom.delete(AP), PP && this.options.onListed({
              list: "domSegments",
              value: AP
            })
          }
        });
        for (const AP of kP([], PP)) RP.has(AP.sequence) || JP.push({
          list: "telemetrySegments",
          value: AP,
          ack: () => {}
        });
        return JP
      }
    }

    function kP(PP, JP) {
      const RP = [...PP];
      for (const AP of JP) RP.some((PP => PP.sequence === AP.sequence)) || RP.push({
        sequence: AP.sequence,
        startMs: Math.round(AP.startMs),
        endMs: Math.round(AP.endMs)
      });
      return RP
    }
    class qP {
      constructor(PP, JP, RP, AP) {
        this.manifest = PP, this.uploader = JP, this.journal = RP, this.leaving = AP
      }
      takes(PP) {
        return this.leaving() && PP <= YP.b
      }
      send(PP, JP) {
        var RP;
        const AP = this.uploader.takeSequence("dom"),
          {
            chunk: fP
          } = PP.meta;
        null === (RP = this.journal) || void 0 === RP || RP.domQueued(AP, PP.bytes, fP, JP);
        const sP = this.manifest.requestBase(Math.max(Math.round((0, WP.e)()), fP.endMs)),
          SP = {
            ...sP,
            manifest: {
              ...sP.manifest,
              domSegments: [{
                sequence: AP,
                ...fP
              }]
            },
            domChunks: [(0, iP.g)(new Uint8Array(PP.bytes))]
          };
        (0, XP.b)(NP(), SP).then((JP => {
          var RP;
          "uploaded" === JP ? null === (RP = this.journal) || void 0 === RP || RP.domSettled(AP) : this.uploader.enqueue({
            ...PP,
            sequence: AP
          })
        }))
      }
    }
    var eP = RP(5235),
      dP = RP(115),
      KP = RP(127),
      BP = RP(36),
      QP = RP(6371);
    const CP = {
      logStats: !1
    };

    function MP(PP) {
      const JP = BP.h.getItem(PP);
      return "number" === typeof JP && Number.isFinite(JP) ? JP : null
    }

    function UP(PP, JP, RP, AP) {
      const fP = BP.h.getItem(PP);
      return fP === JP ? [(0, dP.getOperatingSystem)()] : fP === RP ? [] : AP
    }

    function tP(PP) {
      const JP = BP.h.getItem("replayGrab");
      return "stream" === JP ? [(0, eP.d)()] : "videoFrame" === JP || "bitmap" === JP ? [] : PP
    }
    var bP = RP(37079),
      VP = RP(1471),
      EP = RP(44017),
      uP = RP(44026);

    function PJ(PP) {
      return `replayJoiner/${PP}`
    }
    class JJ {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rP.g;
        this.baseUrl = PP, this.keepalive = JP
      }
      postPart(PP, JP) {
        const RP = (0, EP.h)(PP, JP),
          AP = bP.l + (0, bP.r)(RP.size);
        return this.post(bP.f, RP, RP.size, AP, PP.sequence)
      }
      finish(PP) {
        const JP = JSON.stringify(PP);
        return this.post(bP.b, JP, (0, rP.i)(JP), 2 * bP.l, PP.sequence)
      }
      release(PP) {
        return !this.keepalive.isInFlight(PJ(PP.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${bP.j}`, JSON.stringify(PP))
      }
      async post(PP, JP, RP, AP, fP) {
        const sP = `${this.baseUrl}${PP}`,
          SP = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JP,
            signal: (0, VP.y)(AP)
          },
          GP = RP <= rP.d ? await this.keepalive.fetch(sP, SP, RP, PJ(fP)) : await fetch(sP, SP);
        if (!GP.ok) throw new uP.d(`Part joiner ${PP} failed with ${GP.status}`, GP.status);
        return await GP.json()
      }
    }

    function RJ(PP) {
      return {
        releaseUrl: `${PP.url}${bP.j}`,
        token: PP.token,
        relay: {
          url: `${PP.url}${bP.i}`,
          maxBytes: bP.c
        }
      }
    }
    var AJ = RP(6382);

    function fJ(PP) {
      return {
        ...PP,
        videoSegments: [],
        telemetrySegments: [],
        games: PP.games.map((PP => ({
          ...PP
        })))
      }
    }
    class sJ {
      constructor(PP, JP, RP, AP) {
        var fP;
        this.journal = PP, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: JP.recordingId,
          uploadToken: JP.uploadToken,
          expiresAtMs: JP.expiresAtMs,
          nextVideoSequence: 0,
          manifest: fJ(RP),
          endpoints: AP,
          lateUploadUntilMs: JP.expiresAtMs + YP.d,
          ...void 0 === JP.partJoiner ? {} : {
            partJoiner: RJ(JP.partJoiner)
          }
        }, null === (fP = navigator.locks) || void 0 === fP || fP.request((0, AJ.u)(JP.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(PP) {
        this.record.manifest = fJ(PP), this.putRecording()
      }
      videoQueued(PP, JP) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, JP + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), PP, JP)
      }
      videoPartLanded(PP, JP, RP) {
        this.landedVideo.set(PP, {
          segmentId: PP,
          ...JP
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: PP,
          ...JP
        }, RP)
      }
      telemetryQueued(PP, JP, RP, AP) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: PP,
          startMs: RP,
          endMs: AP,
          bytes: JP
        })
      }
      videoUploaded(PP) {
        this.journal.removeVideoChunks(this.record.recordingId, PP)
      }
      videoSettled(PP) {
        this.landedVideo.delete(PP), this.journal.removeVideo(this.record.recordingId, PP)
      }
      telemetryLanded(PP, JP, RP, AP) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: PP,
          startMs: RP,
          endMs: AP,
          bytes: JP,
          landed: !0
        })
      }
      telemetrySettled(PP) {
        this.journal.removeTelemetry(this.record.recordingId, PP)
      }
      domQueued(PP, JP, RP, AP) {
        var fP;
        this.record.nextDomSequence = Math.max(null !== (fP = this.record.nextDomSequence) && void 0 !== fP ? fP : 0, PP + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: PP,
          chunk: RP,
          bytes: JP
        }, AP)
      }
      domTail(PP) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...PP
        })
      }
      domTailDropped(PP) {
        this.journal.removeDomTail(this.record.recordingId, PP)
      }
      domLanded(PP, JP) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: PP,
          chunk: JP,
          bytes: null
        })
      }
      domSettled(PP) {
        this.journal.removeDom(this.record.recordingId, PP)
      }
      timelineQueued(PP) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: PP.uuid,
          event: PP
        })
      }
      timelineSettled(PP) {
        this.journal.removeTimeline(this.record.recordingId, PP)
      }
      setMarker() {
        BP.h.setItem(AJ.l, !0)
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
    class SJ {
      constructor(PP) {
        this.deps = PP, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(PP) {
        document.addEventListener("visibilitychange", (() => {
          const PP = document.hidden;
          this.deps.writeEvent(PP ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: PP
          }), PP ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: PP
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: PP
        }), window.addEventListener("pagehide", (PP => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), PP.persisted || this.deps.releaseJoined()
        }), {
          signal: PP
        })
      }
      flushTelemetryOnExit() {
        const PP = performance.now();
        PP - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = PP)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((PP => {
          let {
            sequence: JP,
            meta: RP
          } = PP;
          return "telemetry" === RP.type ? [{
            sequence: JP,
            startMs: RP.startMs,
            endMs: RP.endMs
          }] : []
        }))
      }
    }
    var GJ = RP(39393),
      lJ = RP.n(GJ);

    function wJ() {
      return lJ()('/*! For license information please see sessionReplayVideo.worker.acb182b6.worker.js.LICENSE.txt */\n(()=>{var PP={9:()=>{}},JP={};function RP(AP){var fP=JP[AP];if(void 0!==fP)return fP.exports;var sP=JP[AP]={exports:{}};return PP[AP](sP,sP.exports,RP),sP.exports}(()=>{var PP,JP=Object.getPrototypeOf?PP=>Object.getPrototypeOf(PP):PP=>PP.__proto__;RP.t=function(AP,fP){if(1&fP&&(AP=this(AP)),8&fP)return AP;if("object"===typeof AP&&AP){if(4&fP&&AP.__esModule)return AP;if(16&fP&&"function"===typeof AP.then)return AP}var sP=Object.create(null);RP.r(sP);var SP={};PP=PP||[null,JP({}),JP([]),JP(JP)];for(var GP=2&fP&&AP;"object"==typeof GP&&!~PP.indexOf(GP);GP=JP(GP))Object.getOwnPropertyNames(GP).forEach((PP=>SP[PP]=()=>AP[PP]));return SP.default=()=>AP,RP.d(sP,SP),sP}})(),RP.d=(PP,JP)=>{for(var AP in JP)RP.o(JP,AP)&&!RP.o(PP,AP)&&Object.defineProperty(PP,AP,{enumerable:!0,get:JP[AP]})},RP.o=(PP,JP)=>Object.prototype.hasOwnProperty.call(PP,JP),RP.r=PP=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(PP,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(PP,"__esModule",{value:!0})};const AP="bloxdSessionReplayTails";const fP=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function sP(PP){return new Promise(((JP,RP)=>{PP.onsuccess=()=>{JP(PP.result)},PP.onerror=()=>{RP(PP.error)}}))}function SP(PP){return new Promise(((JP,RP)=>{PP.oncomplete=()=>{JP()},PP.onerror=()=>{RP(PP.error)},PP.onabort=()=>{var JP;RP(null!==(JP=PP.error)&&void 0!==JP?JP:new Error("IndexedDB transaction aborted"))}}))}function GP(PP){return IDBKeyRange.bound([PP],[PP,[]])}function lP(PP,JP){return IDBKeyRange.bound([PP,JP],[PP,JP,[]])}class wP{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(PP){this.write(["recordings"],(JP=>{JP.objectStore("recordings").put(PP)}))}putVideoSequence(PP,JP,RP){this.write(["recordings","videoSequences"],(AP=>{AP.objectStore("recordings").put(PP),AP.objectStore("videoSequences").put({recordingId:PP.recordingId,segmentId:JP,sequence:RP})}))}appendVideo(PP,JP){this.write(["videoHeaders","videoChunks"],(RP=>{RP.objectStore("videoHeaders").put(PP);const AP=RP.objectStore("videoChunks");for(const PP of JP)AP.put(PP)}))}putVideoProgress(PP,JP){this.write(["videoProgress","videoChunks"],(RP=>{if(RP.objectStore("videoProgress").put(PP),JP>0){const{recordingId:AP,segmentId:fP}=PP;RP.objectStore("videoChunks").delete(IDBKeyRange.bound([AP,fP,0],[AP,fP,JP],!1,!0))}}))}removeVideoChunks(PP,JP){this.write(["videoChunks"],(RP=>{RP.objectStore("videoChunks").delete(lP(PP,JP))}))}removeVideo(PP,JP){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(RP=>{RP.objectStore("videoHeaders").delete([PP,JP]),RP.objectStore("videoChunks").delete(lP(PP,JP)),RP.objectStore("videoSequences").delete([PP,JP]),RP.objectStore("videoProgress").delete([PP,JP])}))}putTelemetry(PP){this.write(["telemetry"],(JP=>{JP.objectStore("telemetry").put(PP)}))}removeTelemetry(PP,JP){this.write(["telemetry"],(RP=>{RP.objectStore("telemetry").delete([PP,JP])}))}putDom(PP){this.write(["dom"],(JP=>{JP.objectStore("dom").put(PP)}))}queueDom(PP,JP,RP){this.write(["recordings","dom","domTail"],(AP=>{AP.objectStore("recordings").put(PP),AP.objectStore("dom").put(JP),AP.objectStore("domTail").delete(lP(JP.recordingId,RP))}),(AP=>{console.warn(`Session replay couldn\'t journal page recording chunk ${JP.sequence}; a closing tab may lose it.`,AP),this.write(["recordings","domTail"],(AP=>{AP.objectStore("recordings").put(PP),AP.objectStore("domTail").delete(lP(JP.recordingId,RP))}))}))}putDomTail(PP){this.tailRecordings.add(PP.recordingId),this.write(["domTail"],(JP=>{JP.objectStore("domTail").put(PP)}))}removeDomTail(PP,JP){this.write(["domTail"],(RP=>{RP.objectStore("domTail").delete(lP(PP,JP))}))}removeDom(PP,JP){this.write(["dom"],(RP=>{RP.objectStore("dom").delete([PP,JP])}))}putTimeline(PP){this.write(["timeline"],(JP=>{JP.objectStore("timeline").put(PP)}))}removeTimeline(PP,JP){0!==JP.length&&this.write(["timeline"],(RP=>{const AP=RP.objectStore("timeline");for(const fP of JP)AP.delete([PP,fP])}))}async listRecordings(){const PP=await this.open();return await sP(PP.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(PP){const JP=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),RP=GP(PP.recordingId),AP=PP=>sP(JP.objectStore(PP).getAll(RP)),[fP,SP,lP,wP,IP,gP,jP,vP]=await Promise.all([AP("videoHeaders"),AP("videoChunks"),AP("videoSequences"),AP("videoProgress"),AP("telemetry"),AP("dom"),AP("domTail"),AP("timeline")]);return{recording:PP,telemetry:IP,dom:gP,domTails:jP,timeline:vP,video:fP.map((PP=>{var JP,RP,AP;return{header:PP,sequence:null!==(JP=null===(RP=lP.find((JP=>JP.segmentId===PP.segmentId)))||void 0===RP?void 0:RP.sequence)&&void 0!==JP?JP:null,progress:null!==(AP=wP.find((JP=>JP.segmentId===PP.segmentId)))&&void 0!==AP?AP:null,chunks:SP.filter((JP=>JP.segmentId===PP.segmentId))}}))}}async deleteRecording(PP){const JP=(await this.open()).transaction([...fP],"readwrite");JP.objectStore("recordings").delete(PP);for(const RP of fP.slice(1))JP.objectStore(RP).delete(GP(PP));await SP(JP)}async forgetSent(PP,JP){const RP=(await this.open()).transaction([...fP],"readwrite"),{recordingId:AP}=PP;RP.objectStore("recordings").put(PP);for(const fP of JP.videoSegmentIds)RP.objectStore("videoHeaders").delete([AP,fP]),RP.objectStore("videoChunks").delete(lP(AP,fP)),RP.objectStore("videoSequences").delete([AP,fP]),RP.objectStore("videoProgress").delete([AP,fP]);for(const fP of JP.telemetrySequences)RP.objectStore("telemetry").delete([AP,fP]);for(const fP of JP.domSequences)RP.objectStore("dom").delete([AP,fP]);for(const fP of JP.domTailChunks)RP.objectStore("domTail").delete(lP(AP,fP));for(const fP of JP.timelineUuids)RP.objectStore("timeline").delete([AP,fP]);await SP(RP)}write(PP,JP){let RP=arguments.length>2&&void 0!==arguments[2]?arguments[2]:PP=>{this.fail(PP)};if(this.failed)return;const AP=AP=>{try{var fP;const sP=AP.transaction(PP,"readwrite");JP(sP),null===(fP=sP.commit)||void 0===fP||fP.call(sP),SP(sP).catch(RP)}catch(sP){RP(sP)}};null===this.db?this.open().then(AP,(PP=>{this.fail(PP)})):AP(this.db)}fail(PP){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",PP),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const PP=PP=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",PP)};try{const JP=this.db.transaction(["domTail"],"readwrite");for(const PP of this.tailRecordings)JP.objectStore("domTail").delete(GP(PP));SP(JP).catch(PP)}catch(JP){PP(JP)}}open(){return this.opening??=new Promise(((PP,JP)=>{const RP=indexedDB.open(AP,5);RP.onupgradeneeded=PP=>{const JP=RP.result;PP.oldVersion<1&&(JP.createObjectStore("recordings",{keyPath:"recordingId"}),JP.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),JP.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),JP.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),JP.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),PP.oldVersion<2&&JP.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),PP.oldVersion<3&&JP.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),PP.oldVersion<4&&JP.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),JP.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let fP=!1;RP.onblocked=()=>{fP=!0,JP(new Error("An older tab holds the upload journal at an earlier version"))},RP.onsuccess=()=>{fP?RP.result.close():(this.db=RP.result,this.db.onversionchange=()=>{var PP;this.dropTails(),null===(PP=this.db)||void 0===PP||PP.close(),this.db=null,this.opening=null},PP(RP.result))},RP.onerror=()=>{JP(RP.error)}})),this.opening}}const IP=.56,gP=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:IP},{fpsScale:.5,areaScale:IP},{fpsScale:1/3,areaScale:IP},{fpsScale:1/6,areaScale:IP},{fpsScale:0,areaScale:IP}];function jP(PP,JP){const{maxFps:RP,maxMacroblocks:AP}=PP;return{maxFps:Math.max(Math.min(2,RP),Math.round(RP*JP.fpsScale)),maxMacroblocks:Math.max(Math.min(510,AP),Math.floor(AP*JP.areaScale))}}class vP{constructor(){let PP=arguments.length>0&&void 0!==arguments[0]?arguments[0]:gP.length-1;this.lowestLevel=PP,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return gP[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(PP){this.firstSampleMs??=PP.nowMs;const JP=null!==PP.pingMs&&PP.pingMs>300,RP=PP.nowMs-this.firstSampleMs>=3e4;RP&&(null!==PP.gameFps&&PP.gameFps<24||JP)?this.gameStrugglingSinceMs??=PP.nowMs:this.gameStrugglingSinceMs=null,RP&&PP.encoderBackpressureDrops>0?this.backpressureSinceMs??=PP.nowMs:this.backpressureSinceMs=null;const AP=null!==this.backpressureSinceMs&&PP.nowMs-this.backpressureSinceMs>=3e3,fP=AP||null!==this.gameStrugglingSinceMs&&PP.nowMs-this.gameStrugglingSinceMs>=1e4,sP=this.steppedDownForGameFps?45:24,SP=0===PP.encoderBackpressureDrops&&!JP&&(null===PP.gameFps||PP.gameFps>=sP);return fP?(this.healthySinceMs=null,this.level<this.lowestLevel&&PP.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=PP.nowMs,this.lastChangeReason=AP?"encoderBackpressure":JP?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):SP&&0!==this.level?(this.healthySinceMs??=PP.nowMs,PP.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=PP.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function yP(PP,JP){return PP.width===JP.width&&PP.height===JP.height}function zP(PP){return Math.max(2,2*Math.floor(PP/2))}function pP(PP){return Math.ceil(PP.width/16)*Math.ceil(PP.height/16)}function xP(PP,JP,RP){const AP=PP.bitrate*pP(JP)/PP.maxMacroblocks;return RP*Math.min(PP.bitrate,Math.max(PP.minBitrate,AP/RP))}class LP{constructor(PP){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/PP}setMaxFps(PP){const JP=1e3/PP;this.nextDueMs+=JP-this.intervalMs,this.intervalMs=JP}shouldKeep(PP){return!(PP<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=PP-this.nextDueMs>this.intervalMs?PP+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const HP=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],ZP=["variable","constant"],nP=["realtime","quality"],DP=["quality","realtime"];class TP{constructor(){this.canvas=null,this.context=null}scale(PP,JP){if(PP.displayWidth===JP.width&&PP.displayHeight===JP.height)return PP;return this.contextFor(JP).drawImage(PP,0,0,JP.width,JP.height),new VideoFrame(this.canvas,{timestamp:PP.timestamp,alpha:"discard"})}contextFor(PP){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(PP.width,PP.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===PP.width&&this.canvas.height===PP.height||(this.canvas.width=PP.width,this.canvas.height=PP.height),this.context}}const hP=[...[.7,.6,.5,.42,.35].map((PP=>({width:640,quality:PP}))),{width:480,quality:.35},{width:360,quality:.35}],aP=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class YP{constructor(PP,JP){this.steps=PP,this.targetBytes=JP,this.index=0}get step(){return this.steps[this.index]}record(PP){PP>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):PP<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class iP{constructor(PP){this.post=PP,this.full=new YP(hP,28e3),this.small=new YP(aP,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(PP,JP){if(!(this.failed||this.encoding||PP.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=PP.timestamp;try{const RP=WP(PP,PP.displayWidth,PP.displayHeight,this.full.step.width),AP=WP(RP,RP.width,RP.height,this.small.step.width);this.encoding=!0,this.encode(RP,AP,JP).finally((()=>{this.encoding=!1}))}catch(RP){this.fail(RP)}}}async encode(PP,JP,RP){try{const[AP,fP]=await Promise.all([PP.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),JP.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(AP.size),this.small.record(fP.size);const sP=await AP.arrayBuffer(),SP=fP.size<=8192?await fP.arrayBuffer():null;this.post({type:"still",bytes:sP,small:SP,atMs:RP},null===SP?[sP]:[sP,SP])}catch(AP){this.fail(AP)}}fail(PP){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",PP)}}function WP(PP,JP,RP,AP){const fP=Math.min(AP,JP),sP=Math.max(1,Math.round(RP*fP/JP)),SP=new OffscreenCanvas(fP,sP),GP=SP.getContext("2d");if(null===GP)throw new Error("no 2D context");return GP.drawImage(PP,0,0,fP,sP),SP}let mP=Date.now()-performance.now();function OP(){const PP=performance.now(),JP=Date.now();return Math.abs(JP-(PP+mP))>20&&(mP=JP-PP),PP+mP}function rP(PP){if(!PP)throw new Error("Assertion failed.")}const XP=Math.PI/180,oP=(Math.PI,[1,0,0,0,1,0,0,0,1]),NP=PP=>{const JP=PP*XP,RP=Math.round(Math.cos(JP)),AP=Math.round(Math.sin(JP));return[RP,AP,0,-AP,RP,0,0,0,1]},cP=(PP,JP)=>[1,0,0,0,1,0,PP,JP,1],FP=(PP,JP)=>{const RP=new Array(9);for(let AP=0;AP<3;AP++)for(let fP=0;fP<3;fP++)RP[3*AP+fP]=PP[3*AP]*JP[fP]+PP[3*AP+1]*JP[3+fP]+PP[3*AP+2]*JP[6+fP];return RP},kP=PP=>PP&&PP[PP.length-1],qP=PP=>PP>=0&&PP<2**32,eP=PP=>{let JP=0;for(;0===PP.readBits(1)&&JP<32;)JP++;if(JP>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<JP)-1+PP.readBits(JP)},dP=PP=>{const JP=eP(PP);return 0===(1&JP)?-(JP>>1):JP+1>>1},KP=PP=>PP.constructor===Uint8Array?PP:ArrayBuffer.isView(PP)?new Uint8Array(PP.buffer,PP.byteOffset,PP.byteLength):new Uint8Array(PP),BP=PP=>PP.constructor===DataView?PP:ArrayBuffer.isView(PP)?new DataView(PP.buffer,PP.byteOffset,PP.byteLength):new DataView(PP),QP="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let PP=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const JP=new Uint8Array(3*PP.length);let RP=0;for(let AP=0;AP<PP.length;AP++){let fP=PP.charCodeAt(AP);if(fP<128)JP[RP++]=fP;else if(fP<2048)JP[RP++]=192|fP>>6,JP[RP++]=128|63&fP;else if(fP<55296||fP>57343)JP[RP++]=224|fP>>12,JP[RP++]=128|fP>>6&63,JP[RP++]=128|63&fP;else{const sP=AP+1<PP.length?PP.charCodeAt(AP+1):0;fP<56320&&sP>=56320&&sP<=57343?(fP=65536+(fP-55296<<10)+(sP-56320),AP++,JP[RP++]=240|fP>>18,JP[RP++]=128|fP>>12&63,JP[RP++]=128|fP>>6&63,JP[RP++]=128|63&fP):(JP[RP++]=239,JP[RP++]=191,JP[RP++]=189)}}return JP.slice(0,RP)}},CP=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new QP),MP={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},UP={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},tP={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},bP=PP=>!PP||null==PP.primaries&&null==PP.transfer&&null==PP.matrix&&null==PP.fullRange,VP=PP=>PP instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&PP instanceof SharedArrayBuffer||ArrayBuffer.isView(PP);class EP{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let PP;const JP=new Promise((JP=>{let RP=!1;PP=()=>{RP||(JP(),this.pending--,RP=!0)}})),RP=this.currentPromise;return this.currentPromise=JP,this.pending++,await RP,PP}}const uP=()=>{let PP,JP;return{promise:new Promise(((RP,AP)=>{PP=RP,JP=AP})),resolve:PP,reject:JP}},PJ=PP=>{throw new Error(`Unexpected value: ${PP}`)},JJ=(PP,JP,RP,AP)=>{RP>>>=0,RP&=16777215,AP?(PP.setUint8(JP,255&RP),PP.setUint8(JP+1,RP>>>8&255),PP.setUint8(JP+2,RP>>>16&255)):(PP.setUint8(JP,RP>>>16&255),PP.setUint8(JP+1,RP>>>8&255),PP.setUint8(JP+2,255&RP))},RJ="und",AJ=PP=>{let JP=0;for(;0!==PP;)PP&=PP-1,JP++;return JP},fJ=/^[a-z]{3}$/,sJ=1e6*(1+Number.EPSILON);const SJ=(async()=>{})().constructor,GJ=PP=>PP instanceof SJ||PP instanceof Promise||"function"===typeof PP?.then,lJ=function*(PP){for(const JP in PP){const RP=PP[JP];void 0!==RP&&(yield{key:JP,value:RP})}},wJ=PP=>"number"===typeof PP&&!Number.isNaN(PP),IJ=PP=>{rP(Number.isInteger(PP.num)),rP(Number.isInteger(PP.den)),rP(0!==PP.den);let JP=Math.abs(PP.num),RP=Math.abs(PP.den);for(;0!==RP;){const PP=JP%RP;JP=RP,RP=PP}const AP=JP||1;return{num:PP.num/AP,den:PP.den/AP}};new Map,new Map;const gJ=PP=>Array.isArray(PP)?PP:[PP];class jJ{constructor(){this._listeners=new Map}on(PP,JP,RP){this._listeners.has(PP)||this._listeners.set(PP,new Set);const AP={pg:JP,once:RP?.once??!1};return this._listeners.get(PP).add(AP),()=>{this._listeners.get(PP)?.delete(AP)}}_emit(){for(var PP=arguments.length,JP=new Array(PP),RP=0;RP<PP;RP++)JP[RP]=arguments[RP];const[AP,fP]=JP,sP=this._listeners.get(AP);if(sP)for(const GP of sP){try{GP.pg(fP)}catch(SP){console.error(SP)}GP.once&&sP.delete(GP)}}}const vJ=PP=>null!==PP&&"object"===typeof PP&&Object.getPrototypeOf(PP)===Object.prototype&&Object.values(PP).every((PP=>"string"===typeof PP));class yJ{constructor(PP,JP){if(this.data=PP,this.mimeType=JP,!(PP instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof JP)throw new TypeError("mimeType must be a string.")}}class zJ{constructor(PP,JP,RP,AP){if(this.data=PP,this.mimeType=JP,this.name=RP,this.description=AP,!(PP instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==JP&&"string"!==typeof JP)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==RP&&"string"!==typeof RP)throw new TypeError("name, when provided, must be a string.");if(void 0!==AP&&"string"!==typeof AP)throw new TypeError("description, when provided, must be a string.")}}class pJ{constructor(PP){this.bytes=PP,this.pos=0}seekToByte(PP){this.pos=8*PP}readBit(){const PP=Math.floor(this.pos/8),JP=this.bytes[PP]??0,RP=7-(7&this.pos),AP=(JP&1<<RP)>>RP;return this.pos++,AP}readBits(PP){if(1===PP)return this.readBit();let JP=0;for(let RP=0;RP<PP;RP++)JP<<=1,JP|=this.readBit();return JP}writeBits(PP,JP){const RP=this.pos+PP;for(let AP=this.pos;AP<RP;AP++){const PP=Math.floor(AP/8);let fP=this.bytes[PP];const sP=7-(7&AP);fP&=~(1<<sP),fP|=(JP&1<<RP-AP-1)>>RP-AP-1<<sP,this.bytes[PP]=fP}this.pos=RP}copyBits(PP,JP){let RP=0;for(;RP<PP-7;RP+=8)this.writeBits(8,JP.readBits(8));const AP=PP-RP;AP>0&&this.writeBits(AP,JP.readBits(AP))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const PP=this.pos/8,JP=this.bytes[PP]??0;return this.pos+=8,JP}skipBits(PP){this.pos+=PP}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const PP=new pJ(this.bytes);return PP.pos=this.pos,PP}}const xJ=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],LJ=[-1,1,2,3,4,5,6,8],HJ=PP=>{const JP=5===PP.objectType||29===PP.objectType,RP=29===PP.objectType,AP=JP?PP.outputSampleRate/2:PP.outputSampleRate,fP=RP?1:PP.outputNumberOfChannels,sP=LJ.indexOf(fP);if(-1===sP)throw new TypeError(`Unsupported number of channels: ${PP.outputNumberOfChannels}`);let SP=16;PP.objectType>=32&&(SP+=6),15===DJ(AP)&&(SP+=24),JP&&(SP+=9,15===DJ(PP.outputSampleRate)&&(SP+=24));const GP=Math.ceil(SP/8),lP=new Uint8Array(GP),wP=new pJ(lP);return ZJ(wP,PP.objectType),nJ(wP,AP),wP.writeBits(4,sP),JP&&(nJ(wP,PP.outputSampleRate),ZJ(wP,2)),wP.writeBits(3,0),lP},ZJ=(PP,JP)=>{JP<32?PP.writeBits(5,JP):(PP.writeBits(5,31),PP.writeBits(6,JP-32))},nJ=(PP,JP)=>{const RP=DJ(JP);PP.writeBits(4,RP),15===RP&&PP.writeBits(24,JP)},DJ=PP=>{const JP=xJ.indexOf(PP);return-1===JP?15:JP};var TJ;!function(PP){PP[PP.Silent=0]="Silent",PP[PP.Errors=1]="Errors",PP[PP.Warnings=2]="Warnings",PP[PP.Info=3]="Info"}(TJ||(TJ={}));class hJ{constructor(){}static get level(){return hJ._level}static set level(PP){if(PP!==TJ.Silent&&PP!==TJ.Errors&&PP!==TJ.Warnings&&PP!==TJ.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");hJ._level=PP}static get _emitter(){return hJ._emitterInstance??=new jJ}static on(PP,JP,RP){return hJ._emitter.on(PP,JP,RP)}static _error(){for(var PP=arguments.length,JP=new Array(PP),RP=0;RP<PP;RP++)JP[RP]=arguments[RP];hJ._emitter._emit("error",JP),hJ._level>=TJ.Errors&&console.error(...JP)}static _warn(){for(var PP=arguments.length,JP=new Array(PP),RP=0;RP<PP;RP++)JP[RP]=arguments[RP];hJ._emitter._emit("warn",JP),hJ._level>=TJ.Warnings&&console.warn(...JP)}static _info(){for(var PP=arguments.length,JP=new Array(PP),RP=0;RP<PP;RP++)JP[RP]=arguments[RP];hJ._emitter._emit("info",JP),hJ._level>=TJ.Info&&console.info(...JP)}}hJ._level=TJ.Info,hJ._emitterInstance=null;const aJ=[48e3,44100,32e3],YJ=[24e3,22050,16e3],iJ="Mediabunny v1.61.3";var WJ,mJ;!function(PP){PP[PP.NON_IDR_SLICE=1]="NON_IDR_SLICE",PP[PP.SLICE_DPA=2]="SLICE_DPA",PP[PP.SLICE_DPB=3]="SLICE_DPB",PP[PP.SLICE_DPC=4]="SLICE_DPC",PP[PP.IDR=5]="IDR",PP[PP.SEI=6]="SEI",PP[PP.SPS=7]="SPS",PP[PP.PPS=8]="PPS",PP[PP.AUD=9]="AUD",PP[PP.SPS_EXT=13]="SPS_EXT"}(WJ||(WJ={})),function(PP){PP[PP.RASL_N=8]="RASL_N",PP[PP.RASL_R=9]="RASL_R",PP[PP.BLA_W_LP=16]="BLA_W_LP",PP[PP.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",PP[PP.VPS_NUT=32]="VPS_NUT",PP[PP.SPS_NUT=33]="SPS_NUT",PP[PP.PPS_NUT=34]="PPS_NUT",PP[PP.AUD_NUT=35]="AUD_NUT",PP[PP.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",PP[PP.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(mJ||(mJ={}));const OJ=function*(PP){let JP=0,RP=-1;for(;JP<PP.length-2;){const AP=PP.indexOf(0,JP);if(-1===AP||AP>=PP.length-2)break;JP=AP;let fP=0;JP+3<PP.length&&0===PP[JP+1]&&0===PP[JP+2]&&1===PP[JP+3]?fP=4:0===PP[JP+1]&&1===PP[JP+2]&&(fP=3),0!==fP?(-1!==RP&&JP>RP&&(yield{offset:RP,length:JP-RP}),RP=JP+fP,JP=RP):JP++}-1!==RP&&RP<PP.length&&(yield{offset:RP,length:PP.length-RP})},rJ=PP=>31&PP,XJ=PP=>{const JP=[],RP=PP.length;for(let AP=0;AP<RP;AP++)AP+2<RP&&0===PP[AP]&&0===PP[AP+1]&&3===PP[AP+2]?(JP.push(0,0),AP+=2):JP.push(PP[AP]);return new Uint8Array(JP)},oJ=(new Uint8Array([0,0,0,1]),(PP,JP)=>{const RP=PP.reduce(((PP,RP)=>PP+JP+RP.byteLength),0),AP=new Uint8Array(RP);let fP=0;for(const sP of PP){const PP=new DataView(AP.buffer,AP.byteOffset,AP.byteLength);switch(JP){case 1:PP.setUint8(fP,sP.byteLength);break;case 2:PP.setUint16(fP,sP.byteLength,!1);break;case 3:JJ(PP,fP,sP.byteLength,!1);break;case 4:PP.setUint32(fP,sP.byteLength,!1)}fP+=JP,AP.set(sP,fP),fP+=sP.byteLength}return AP}),NJ=PP=>{try{const JP=[],RP=[],AP=[];for(const GP of OJ(PP)){const fP=PP.subarray(GP.offset,GP.offset+GP.length),sP=rJ(fP[0]);sP===WJ.SPS?JP.push(fP):sP===WJ.PPS?RP.push(fP):sP===WJ.SPS_EXT&&AP.push(fP)}if(0===JP.length)return null;if(0===RP.length)return null;const fP=JP[0],sP=FJ(fP);rP(null!==sP);const SP=100===sP.profileIdc||110===sP.profileIdc||122===sP.profileIdc||144===sP.profileIdc;return{configurationVersion:1,avcProfileIndication:sP.profileIdc,profileCompatibility:sP.constraintFlags,avcLevelIndication:sP.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:JP,pictureParameterSets:RP,chromaFormat:SP?sP.chromaFormatIdc:null,bitDepthLumaMinus8:SP?sP.bitDepthLumaMinus8:null,bitDepthChromaMinus8:SP?sP.bitDepthChromaMinus8:null,sequenceParameterSetExt:SP?AP:null}}catch(JP){return hJ._error("Error building AVC Decoder Configuration Record:",JP),null}},cJ={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},FJ=PP=>{try{const JP=XJ(PP),RP=new pJ(JP);RP.skipBits(1),RP.skipBits(2);if(7!==RP.readBits(5))return null;const AP=RP.readAlignedByte(),fP=RP.readAlignedByte(),sP=RP.readAlignedByte();eP(RP);let SP=1,GP=0,lP=0,wP=0;if(100===AP||110===AP||122===AP||244===AP||44===AP||83===AP||86===AP||118===AP||128===AP){SP=eP(RP),3===SP&&(wP=RP.readBits(1)),GP=eP(RP),lP=eP(RP),RP.skipBits(1);if(RP.readBits(1))for(let PP=0;PP<(3!==SP?8:12);PP++){if(RP.readBits(1)){const JP=PP<6?16:64;let AP=8,fP=8;for(let PP=0;PP<JP;PP++){if(0!==fP){fP=(AP+dP(RP)+256)%256}AP=0===fP?AP:fP}}}}eP(RP);const IP=eP(RP);if(0===IP)eP(RP);else if(1===IP){RP.skipBits(1),dP(RP),dP(RP);const PP=eP(RP);for(let JP=0;JP<PP;JP++)dP(RP)}eP(RP),RP.skipBits(1);const gP=eP(RP),jP=eP(RP),vP=16*(gP+1),yP=16*(jP+1);let zP=vP,pP=yP;const xP=RP.readBits(1);xP||RP.skipBits(1),RP.skipBits(1);if(RP.readBits(1)){const PP=eP(RP),JP=eP(RP),AP=eP(RP),fP=eP(RP);let sP,GP;if(0===(0===wP?SP:0))sP=1,GP=2-xP;else{sP=3===SP?1:2,GP=(1===SP?2:1)*(2-xP)}zP-=sP*(PP+JP),pP-=GP*(AP+fP)}let LP=2,HP=2,ZP=2,nP=0,DP={num:1,den:1},TP=null,hP=null,aP=null,YP=null;const iP=RP.pos;if(RP.readBits(1)){if(RP.readBits(1)){const PP=RP.readBits(8);if(255===PP)DP={num:RP.readBits(16),den:RP.readBits(16)};else{const JP=cJ[PP];JP&&(DP=JP)}}RP.readBits(1)&&RP.skipBits(1);if(RP.readBits(1)){RP.skipBits(3),nP=RP.readBits(1);RP.readBits(1)&&(LP=RP.readBits(8),HP=RP.readBits(8),ZP=RP.readBits(8))}RP.readBits(1)&&(eP(RP),eP(RP));RP.readBits(1)&&(RP.skipBits(32),RP.skipBits(32),RP.skipBits(1));const PP=RP.readBits(1);PP&&kJ(RP);const JP=RP.readBits(1);JP&&kJ(RP),(PP||JP)&&RP.skipBits(1),RP.skipBits(1),aP=RP.pos,YP=RP.readBits(1),YP&&(RP.skipBits(1),eP(RP),eP(RP),eP(RP),eP(RP),TP=eP(RP),hP=eP(RP))}if(null===TP){rP(null===hP);if(44!==AP&&86!==AP&&100!==AP&&110!==AP&&122!==AP&&244!==AP||!(16&fP)){const PP=gP+1,JP=(2-xP)*(jP+1),RP=pR.find((PP=>PP.level>=sP))??kP(pR),AP=Math.min(Math.floor(RP.maxDpbMbs/(PP*JP)),16);TP=AP,hP=AP}else TP=0,hP=0}return rP(null!==hP),{emulationUnpreventedBytes:JP,profileIdc:AP,constraintFlags:fP,levelIdc:sP,frameMbsOnlyFlag:xP,chromaFormatIdc:SP,bitDepthLumaMinus8:GP,bitDepthChromaMinus8:lP,codedWidth:vP,codedHeight:yP,displayWidth:zP,displayHeight:pP,pixelAspectRatio:DP,colourPrimaries:LP,matrixCoefficients:ZP,transferCharacteristics:HP,fullRangeFlag:nP,numReorderFrames:TP,maxDecFrameBuffering:hP,vuiParametersFlagBitOffset:iP,bitstreamRestrictionFlagBitOffset:aP,bitstreamRestrictionFlag:YP}}catch(JP){return hJ._error("Error parsing AVC SPS:",JP),null}},kJ=PP=>{const JP=eP(PP);PP.skipBits(4),PP.skipBits(4);for(let RP=0;RP<=JP;RP++)eP(PP),eP(PP),PP.skipBits(1);PP.skipBits(5),PP.skipBits(5),PP.skipBits(5),PP.skipBits(5)},qJ=PP=>PP>>1&63,eJ=PP=>{try{const JP=[],RP=[],AP=[],fP=[];for(const lP of OJ(PP)){const sP=PP.subarray(lP.offset,lP.offset+lP.length),SP=qJ(sP[0]);SP===mJ.VPS_NUT?JP.push(sP):SP===mJ.SPS_NUT?RP.push(sP):SP===mJ.PPS_NUT?AP.push(sP):SP!==mJ.PREFIX_SEI_NUT&&SP!==mJ.SUFFIX_SEI_NUT||fP.push(sP)}if(0===RP.length||0===AP.length)return null;const sP=(PP=>{try{const JP=new pJ(XJ(PP));JP.skipBits(16),JP.readBits(4);const RP=JP.readBits(3),AP=JP.readBits(1),{general_profile_space:fP,general_tier_flag:sP,general_profile_idc:SP,general_profile_compatibility_flags:GP,general_constraint_indicator_flags:lP,general_level_idc:wP}=dJ(JP,RP);eP(JP);const IP=eP(JP);let gP=0;3===IP&&(gP=JP.readBits(1));const jP=eP(JP),vP=eP(JP);let yP=jP,zP=vP;if(JP.readBits(1)){const PP=eP(JP),RP=eP(JP),AP=eP(JP),fP=eP(JP);let sP=1,SP=1;const GP=0===gP?IP:0;1===GP?(sP=2,SP=2):2===GP&&(sP=2,SP=1),yP-=(PP+RP)*sP,zP-=(AP+fP)*SP}const pP=eP(JP),xP=eP(JP);eP(JP);const LP=JP.readBits(1);let HP=0;for(let PP=LP?0:RP;PP<=RP;PP++)eP(JP),HP=eP(JP),eP(JP);eP(JP),eP(JP),eP(JP),eP(JP),eP(JP),eP(JP),JP.readBits(1)&&JP.readBits(1)&&KJ(JP),JP.skipBits(1),JP.skipBits(1),JP.readBits(1)&&(JP.skipBits(4),JP.skipBits(4),eP(JP),eP(JP),JP.skipBits(1));const ZP=eP(JP);if(BJ(JP,ZP),JP.readBits(1)){const PP=eP(JP);for(let RP=0;RP<PP;RP++)eP(JP),JP.skipBits(1)}JP.skipBits(1),JP.skipBits(1);let nP=2,DP=2,TP=2,hP=0,aP=0,YP={num:1,den:1};if(JP.readBits(1)){const PP=CJ(JP,RP);YP=PP.pixelAspectRatio,nP=PP.colourPrimaries,DP=PP.transferCharacteristics,TP=PP.matrixCoefficients,hP=PP.fullRangeFlag,aP=PP.minSpatialSegmentationIdc}return{displayWidth:yP,displayHeight:zP,pixelAspectRatio:YP,colourPrimaries:nP,transferCharacteristics:DP,matrixCoefficients:TP,fullRangeFlag:hP,maxDecFrameBuffering:HP+1,spsMaxSubLayersMinus1:RP,spsTemporalIdNestingFlag:AP,generalProfileSpace:fP,generalTierFlag:sP,generalProfileIdc:SP,generalProfileCompatibilityFlags:GP,generalConstraintIndicatorFlags:lP,generalLevelIdc:wP,chromaFormatIdc:IP,bitDepthLumaMinus8:pP,bitDepthChromaMinus8:xP,minSpatialSegmentationIdc:aP}}catch(JP){return hJ._error("Error parsing HEVC SPS:",JP),null}})(RP[0]);if(!sP)return null;let SP=0;if(AP.length>0){const PP=AP[0],JP=new pJ(XJ(PP));JP.skipBits(16),eP(JP),eP(JP),JP.skipBits(1),JP.skipBits(1),JP.skipBits(3),JP.skipBits(1),JP.skipBits(1),eP(JP),eP(JP),dP(JP),JP.skipBits(1),JP.skipBits(1),JP.readBits(1)&&eP(JP),dP(JP),dP(JP),JP.skipBits(1),JP.skipBits(1),JP.skipBits(1),JP.skipBits(1);const RP=JP.readBits(1),fP=JP.readBits(1);SP=RP||fP?RP&&!fP?2:!RP&&fP?3:0:0}const GP=[...JP.length?[{arrayCompleteness:1,nalUnitType:mJ.VPS_NUT,nalUnits:JP}]:[],...RP.length?[{arrayCompleteness:1,nalUnitType:mJ.SPS_NUT,nalUnits:RP}]:[],...AP.length?[{arrayCompleteness:1,nalUnitType:mJ.PPS_NUT,nalUnits:AP}]:[],...fP.length?[{arrayCompleteness:1,nalUnitType:qJ(fP[0][0]),nalUnits:fP}]:[]];return{configurationVersion:1,generalProfileSpace:sP.generalProfileSpace,generalTierFlag:sP.generalTierFlag,generalProfileIdc:sP.generalProfileIdc,generalProfileCompatibilityFlags:sP.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:sP.generalConstraintIndicatorFlags,generalLevelIdc:sP.generalLevelIdc,minSpatialSegmentationIdc:sP.minSpatialSegmentationIdc,parallelismType:SP,chromaFormatIdc:sP.chromaFormatIdc,bitDepthLumaMinus8:sP.bitDepthLumaMinus8,bitDepthChromaMinus8:sP.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:sP.spsMaxSubLayersMinus1+1,temporalIdNested:sP.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:GP}}catch(JP){return hJ._error("Error building HEVC Decoder Configuration Record:",JP),null}},dJ=(PP,JP)=>{const RP=PP.readBits(2),AP=PP.readBits(1),fP=PP.readBits(5);let sP=0;for(let IP=0;IP<32;IP++)sP=sP<<1|PP.readBits(1);const SP=new Uint8Array(6);for(let IP=0;IP<6;IP++)SP[IP]=PP.readBits(8);const GP=PP.readBits(8),lP=[],wP=[];for(let IP=0;IP<JP;IP++)lP.push(PP.readBits(1)),wP.push(PP.readBits(1));if(JP>0)for(let IP=JP;IP<8;IP++)PP.skipBits(2);for(let IP=0;IP<JP;IP++)lP[IP]&&PP.skipBits(88),wP[IP]&&PP.skipBits(8);return{general_profile_space:RP,general_tier_flag:AP,general_profile_idc:fP,general_profile_compatibility_flags:sP,general_constraint_indicator_flags:SP,general_level_idc:GP}},KJ=PP=>{for(let JP=0;JP<4;JP++)for(let RP=0;RP<(3===JP?2:6);RP++){if(PP.readBits(1)){const RP=Math.min(64,1<<4+(JP<<1));JP>1&&dP(PP);for(let JP=0;JP<RP;JP++)dP(PP)}else eP(PP)}},BJ=(PP,JP)=>{const RP=[];for(let AP=0;AP<JP;AP++)RP[AP]=QJ(PP,AP,JP,RP)},QJ=(PP,JP,RP,AP)=>{let fP=0,sP=0,SP=0;if(0!==JP&&(sP=PP.readBits(1)),sP){if(JP===RP){SP=JP-(eP(PP)+1)}else SP=JP-1;PP.readBits(1),eP(PP);const sP=AP[SP]??0;for(let JP=0;JP<=sP;JP++){PP.readBits(1)||PP.readBits(1)}fP=AP[SP]}else{const JP=eP(PP),RP=eP(PP);for(let AP=0;AP<JP;AP++)eP(PP),PP.readBits(1);for(let AP=0;AP<RP;AP++)eP(PP),PP.readBits(1);fP=JP+RP}return fP},CJ=(PP,JP)=>{let RP=2,AP=2,fP=2,sP=0,SP=0,GP={num:1,den:1};if(PP.readBits(1)){const JP=PP.readBits(8);if(255===JP)GP={num:PP.readBits(16),den:PP.readBits(16)};else{const PP=cJ[JP];PP&&(GP=PP)}}return PP.readBits(1)&&PP.readBits(1),PP.readBits(1)&&(PP.readBits(3),sP=PP.readBits(1),PP.readBits(1)&&(RP=PP.readBits(8),AP=PP.readBits(8),fP=PP.readBits(8))),PP.readBits(1)&&(eP(PP),eP(PP)),PP.readBits(1),PP.readBits(1),PP.readBits(1),PP.readBits(1)&&(eP(PP),eP(PP),eP(PP),eP(PP)),PP.readBits(1)&&(PP.readBits(32),PP.readBits(32),PP.readBits(1)&&eP(PP),PP.readBits(1)&&MJ(PP,!0,JP)),PP.readBits(1)&&(PP.readBits(1),PP.readBits(1),PP.readBits(1),SP=eP(PP),eP(PP),eP(PP),eP(PP),eP(PP)),{pixelAspectRatio:GP,colourPrimaries:RP,transferCharacteristics:AP,matrixCoefficients:fP,fullRangeFlag:sP,minSpatialSegmentationIdc:SP}},MJ=(PP,JP,RP)=>{let AP=!1,fP=!1,sP=!1;JP&&(AP=1===PP.readBits(1),fP=1===PP.readBits(1),(AP||fP)&&(sP=1===PP.readBits(1),sP&&(PP.readBits(8),PP.readBits(5),PP.readBits(1),PP.readBits(5)),PP.readBits(4),PP.readBits(4),sP&&PP.readBits(4),PP.readBits(5),PP.readBits(5),PP.readBits(5)));for(let SP=0;SP<=RP;SP++){let JP=!0;1===PP.readBits(1)||(JP=1===PP.readBits(1));let RP=!1;JP?eP(PP):RP=1===PP.readBits(1);let SP=1;if(!RP){SP=eP(PP)+1}AP&&UJ(PP,SP,sP),fP&&UJ(PP,SP,sP)}},UJ=(PP,JP,RP)=>{for(let AP=0;AP<JP;AP++)eP(PP),eP(PP),RP&&(eP(PP),eP(PP)),PP.readBits(1)};var tJ;!function(PP){PP[PP.audAllowed=0]="audAllowed",PP[PP.beforeFirstVcl=1]="beforeFirstVcl",PP[PP.afterFirstVcl=2]="afterFirstVcl",PP[PP.eoBitstreamAllowed=3]="eoBitstreamAllowed",PP[PP.noMoreDataAllowed=4]="noMoreDataAllowed"}(tJ||(tJ={}));const bJ=PP=>{const JP=BP(PP),RP=JP.getUint8(9),AP=JP.getUint16(10,!0),fP=JP.getUint32(12,!0),sP=JP.getInt16(16,!0),SP=JP.getUint8(18);let GP=null;return SP&&(GP=PP.subarray(19,21+RP)),{outputChannelCount:RP,preSkip:AP,inputSampleRate:fP,outputGain:sP,channelMappingFamily:SP,channelMappingTable:GP}};var VJ;!function(PP){PP[PP.STREAMINFO=0]="STREAMINFO",PP[PP.VORBIS_COMMENT=4]="VORBIS_COMMENT",PP[PP.PICTURE=6]="PICTURE"}(VJ||(VJ={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const EJ=[1,2,3,6],uJ=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],PR=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],JR=[16,16,20,20,0,24,24,0],RR=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],AR=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],fR=[32e3,44100,48e3,0],sR=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],SR=[512,1024,2048,4096],GR=PP=>{const JP=lR(PP),RP=BP(PP);let AP=JP?4*Math.ceil(JP.frameSize/4):0,fP=null;for(;AP+4<=PP.length&&1683496997===RP.getUint32(AP);){const JP=wR(PP.subarray(AP));if(!JP)break;fP??=JP,AP+=JP.frameSize}if(JP)return{frameSize:fP?AP:JP.frameSize,sampleRate:JP.sampleRate,numberOfChannels:JP.numberOfChannels,sampleCount:JP.sampleCount,channelLayout:JP.channelLayout,pcmResolution:JP.pcmResolution,bitRate:JP.bitRate,core:JP,hasExtensions:null!==fP};if(!fP?.asset)return null;const{asset:sP}=fP;return{frameSize:AP,sampleRate:sP.sampleRate,numberOfChannels:sP.numberOfChannels,sampleCount:sP.sampleCount,channelLayout:sP.channelLayout,pcmResolution:sP.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},lR=PP=>{if(PP.length<18)return null;if(127!==PP[0]||254!==PP[1]||128!==PP[2]||1!==PP[3])return null;const JP=new pJ(PP);if(JP.skipBits(32),JP.skipBits(1),31!==JP.readBits(5))return null;const RP=JP.readBits(1),AP=JP.readBits(7)+1;if(AP%8!==0)return null;const fP=JP.readBits(14)+1;if(fP<96)return null;const sP=JP.readBits(6);if(sP>=RR.length)return null;const SP=uJ[JP.readBits(4)];if(0===SP)return null;const GP=PR[JP.readBits(5)];if(0!==JP.readBits(1))return null;JP.skipBits(4),JP.skipBits(5);const lP=JP.readBits(2);if(3===lP)return null;JP.skipBits(1),RP&&JP.skipBits(16),JP.skipBits(7);const wP=JR[JP.readBits(3)];if(0===wP)return null;const IP=0!==lP;return{frameSize:fP,sampleRate:SP,numberOfChannels:RR[sP]+(IP?1:0),sampleCount:32*AP,channelLayout:AR[sP]|(IP?8:0),amode:sP,lfePresent:IP,bitRate:GP,pcmResolution:wP}},wR=PP=>{if(PP.length<10)return null;if(100!==PP[0]||88!==PP[1]||32!==PP[2]||37!==PP[3])return null;const JP=new pJ(PP);JP.skipBits(32),JP.skipBits(8);const RP=JP.readBits(2),AP=JP.readBits(1),fP=8+4*AP,sP=16+4*AP;JP.skipBits(fP);const SP=JP.readBits(sP)+1,GP={frameSize:SP,asset:null};if(!JP.readBits(1))return GP;const lP=fR[JP.readBits(2)],wP=512*(JP.readBits(3)+1);JP.readBits(1)&&JP.skipBits(36);const IP=JP.readBits(3)+1,gP=JP.readBits(3)+1,jP=[];for(let xP=0;xP<IP;xP++)jP.push(JP.readBits(RP+1));for(const xP of jP)JP.skipBits(8*AJ(xP));if(JP.readBits(1)){JP.skipBits(2);const PP=JP.readBits(2)+1<<2,RP=JP.readBits(2)+1;JP.skipBits(RP*PP)}for(let xP=0;xP<gP;xP++)JP.skipBits(sP);JP.skipBits(9),JP.skipBits(3),JP.readBits(1)&&JP.skipBits(4),JP.readBits(1)&&JP.skipBits(24),JP.readBits(1)&&JP.skipBits(8*(JP.readBits(10)+1));const vP=JP.readBits(5)+1,yP=sR[JP.readBits(4)],zP=JP.readBits(8)+1;let pP=0;if(JP.readBits(1)&&(zP>2&&JP.skipBits(1),zP>6&&JP.skipBits(1),JP.readBits(1))){const PP=JP.readBits(2)+1<<2;pP=JP.readBits(PP)}return 0===lP||JP.getBitsLeft()<0?GP:{frameSize:SP,asset:{sampleRate:yP,numberOfChannels:zP,sampleCount:Math.round(wP*yP/lP),channelLayout:pP,pcmResolution:vP}}},IR=PP=>{const JP=new Uint8Array(20),RP=BP(JP);RP.setUint32(0,PP.sampleRate),RP.setUint32(4,PP.bitRate),RP.setUint32(8,PP.bitRate),JP[12]=PP.pcmResolution;const AP=PP.core&&!PP.hasExtensions?1:0,fP=new pJ(JP);return fP.seekToByte(13),fP.writeBits(2,Math.max(SR.indexOf(PP.sampleCount),0)),fP.writeBits(5,AP),fP.writeBits(1,PP.core?.lfePresent?1:0),fP.writeBits(6,PP.core?.amode??0),fP.writeBits(14,PP.core?PP.core.frameSize-1:0),fP.writeBits(1,0),fP.writeBits(3,0),fP.writeBits(16,PP.channelLayout),fP.writeBits(1,0),fP.writeBits(1,0),fP.writeBits(1,0),fP.writeBits(5,0),JP},gR=["avc","hevc","vp9","av1","vp8","prores"],jR=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],vR=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],yR=[...vR,...jR],zR=["webvtt"],pR=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],xR=["ap4x","ap4h","apch","apcn","apcs","apco"],LR=["dtsc","dtsh","dtsl","dtse"],HR=PP=>{const JP=PP.split("."),RP=Number(JP[1]),AP=JP[2],fP=(RP<<5)+Number(AP.slice(0,-1)),sP="H"===AP.slice(-1)?1:0,SP=Number(JP[3]);return[129,fP,(sP<<7)+((8===SP?0:1)<<6)+((12===SP?1:0)<<5)+((JP[4]?Number(JP[4]):0)<<4)+((JP[5]?Number(JP[5][0]):1)<<3)+((JP[5]?Number(JP[5][1]):1)<<2)+(JP[5]?Number(JP[5][2]):0),0]},ZR=/^pcm-([usf])(\\d+)(be)?$/,nR=PP=>{if(rP(jR.includes(PP)),"ulaw"===PP)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===PP)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const JP=ZR.exec(PP);let RP;rP(JP),RP="u"===JP[1]?"unsigned":"s"===JP[1]?"signed":"float";return{dataType:RP,sampleSize:Number(JP[2])/8,littleEndian:"be"!==JP[3],silentValue:"pcm-u8"===PP?128:0}},DR=PP=>PP.startsWith("avc1")||PP.startsWith("avc3")?"avc":PP.startsWith("hev1")||PP.startsWith("hvc1")?"hevc":"vp8"===PP?"vp8":PP.startsWith("vp09")?"vp9":PP.startsWith("av01")?"av1":xR.includes(PP)?"prores":"mp3"===PP||"mp4a.69"===PP||"mp4a.6B"===PP||"mp4a.6b"===PP||"mp4a.40.34"===PP?"mp3":PP.startsWith("mp4a.40.")||"mp4a.67"===PP?"aac":"opus"===PP||"Opus"===PP?"opus":"vorbis"===PP?"vorbis":"flac"===PP?"flac":"ac-3"===PP||"ac3"===PP?"ac3":"ec-3"===PP||"eac3"===PP?"eac3":LR.includes(PP)?"dts":"ulaw"===PP?"ulaw":"alaw"===PP?"alaw":ZR.test(PP)?PP:"webvtt"===PP?"webvtt":null,TR=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...xR],hR=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,aR=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,YR=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,iR=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,WR=(PP,JP)=>{if(!PP)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof PP)throw new TypeError("Video chunk metadata must be an object.");if(!PP.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof PP.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof PP.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!TR.some((JP=>PP.decoderConfig.codec.startsWith(JP))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(PP.decoderConfig.codedWidth)||PP.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(PP.decoderConfig.codedHeight)||PP.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==PP.decoderConfig.displayAspectWidth&&(!Number.isInteger(PP.decoderConfig.displayAspectWidth)||PP.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==PP.decoderConfig.displayAspectHeight&&(!Number.isInteger(PP.decoderConfig.displayAspectHeight)||PP.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==PP.decoderConfig.displayAspectWidth!==(void 0!==PP.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==PP.decoderConfig.description&&!VP(PP.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==PP.decoderConfig.colorSpace){const{colorSpace:JP}=PP.decoderConfig;if("object"!==typeof JP)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const RP=Object.keys(MP);if(null!=JP.primaries&&!RP.includes(JP.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${RP.join(", ")}.`);const AP=Object.keys(UP);if(null!=JP.transfer&&!AP.includes(JP.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${AP.join(", ")}.`);const fP=Object.keys(tP);if(null!=JP.matrix&&!fP.includes(JP.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${fP.join(", ")}.`);if(null!=JP.fullRange&&"boolean"!==typeof JP.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(PP.decoderConfig.codec.startsWith("avc1")||PP.decoderConfig.codec.startsWith("avc3")){if(!hR.test(PP.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(PP.decoderConfig.codec.startsWith("hev1")||PP.decoderConfig.codec.startsWith("hvc1")){if(!aR.test(PP.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(PP.decoderConfig.codec.startsWith("vp8")){if("vp8"!==PP.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(PP.decoderConfig.codec.startsWith("vp09")){if(!YR.test(PP.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(PP.decoderConfig.codec.startsWith("av01")){if(!iR.test(PP.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(xR.some((JP=>PP.decoderConfig.codec.startsWith(JP)))&&!xR.some((JP=>PP.decoderConfig.codec===JP)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${xR.join(", ")}.`);if(null!==JP&&DR(PP.decoderConfig.codec)!==JP)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${PP.decoderConfig.codec}\' does not fit to the track codec \'${JP}\'.`)},mR=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],OR=(PP,JP)=>{if(!PP)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof PP)throw new TypeError("Audio chunk metadata must be an object.");if(!PP.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof PP.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof PP.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!mR.some((JP=>PP.decoderConfig.codec.startsWith(JP))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(PP.decoderConfig.sampleRate)||PP.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(PP.decoderConfig.numberOfChannels)||PP.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==PP.decoderConfig.description&&!VP(PP.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(PP.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==PP.decoderConfig.codec&&"mp4a.6B"!==PP.decoderConfig.codec&&"mp4a.6b"!==PP.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(PP.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(PP.decoderConfig.codec.startsWith("mp3")||PP.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==PP.decoderConfig.codec&&"mp4a.69"!==PP.decoderConfig.codec&&"mp4a.6B"!==PP.decoderConfig.codec&&"mp4a.6b"!==PP.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(PP.decoderConfig.codec.startsWith("opus")){if("opus"!==PP.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(PP.decoderConfig.description&&PP.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(PP.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==PP.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!PP.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(PP.decoderConfig.codec.startsWith("flac")){if("flac"!==PP.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const JP=42;if(!PP.decoderConfig.description||PP.decoderConfig.description.byteLength<JP)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(PP.decoderConfig.codec.startsWith("ac-3")||PP.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==PP.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(PP.decoderConfig.codec.startsWith("ec-3")||PP.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==PP.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(PP.decoderConfig.codec.startsWith("dts")){if(!LR.includes(PP.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${LR.join(", ")}.`)}else if((PP.decoderConfig.codec.startsWith("pcm")||PP.decoderConfig.codec.startsWith("ulaw")||PP.decoderConfig.codec.startsWith("alaw"))&&!jR.includes(PP.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${jR.join(", ")}).`);if(null!==JP&&DR(PP.decoderConfig.codec)!==JP)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${PP.decoderConfig.codec}\' does not fit to the track codec \'${JP}\'.`)},rR=PP=>{if(!PP)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof PP)throw new TypeError("Subtitle metadata must be an object.");if(!PP.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof PP.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof PP.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var XR;!function(PP){PP[PP.FrameCount=1]="FrameCount",PP[PP.FileSize=2]="FileSize",PP[PP.Toc=4]="Toc"}(XR||(XR={}));class oR{constructor(PP,JP,RP,AP,fP){this.bytes=PP,this.view=JP,this.offset=RP,this.start=AP,this.end=fP,this.bufferPos=AP-RP}static tempFromBytes(PP){return new oR(PP,BP(PP),0,0,PP.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(PP){this.bufferPos=PP-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(PP){this.bufferPos+=PP}slice(PP){let JP=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-PP;if(PP<this.start||PP+JP>this.end)throw new RangeError("Slicing outside of original slice.");return new oR(this.bytes,this.view,this.offset,PP,PP+JP)}}const NR=(PP,JP)=>{if(PP.filePos<PP.start||PP.filePos+JP>PP.end)throw new RangeError(`Tried reading [${PP.filePos}, ${PP.filePos+JP}), but slice is [${PP.start}, ${PP.end}). This is likely an internal error, please report it alongside the file that caused it.`)},cR=(PP,JP)=>{NR(PP,JP);const RP=PP.bytes.subarray(PP.bufferPos,PP.bufferPos+JP);return PP.bufferPos+=JP,RP};var FR,kR;!function(PP){PP[PP.Unsynchronisation=128]="Unsynchronisation",PP[PP.ExtendedHeader=64]="ExtendedHeader",PP[PP.ExperimentalIndicator=32]="ExperimentalIndicator",PP[PP.Footer=16]="Footer"}(FR||(FR={})),function(PP){PP[PP.ISO_8859_1=0]="ISO_8859_1",PP[PP.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",PP[PP.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",PP[PP.UTF_8=3]="UTF_8"}(kR||(kR={}));class qR{constructor(PP){this.mutex=new EP,this.trackTimestampInfo=new WeakMap,this.output=PP}onTrackClose(PP){}validateTimestamp(PP,JP,RP){let AP=this.trackTimestampInfo.get(PP);if(AP){if(RP&&(AP.maxTimestampBeforeLastKeyPacket=AP.maxTimestamp),null!==AP.maxTimestampBeforeLastKeyPacket&&JP<AP.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${JP}s, but largest timestamp is ${AP.maxTimestampBeforeLastKeyPacket}s.`);AP.maxTimestamp=Math.max(AP.maxTimestamp,JP)}else{if(!RP)throw new Error("First packet must be a key packet.");AP={maxTimestamp:JP,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(PP,AP)}}}const eR=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const dR=PP=>{const JP=Math.floor(PP/36e5),RP=Math.floor(PP%36e5/6e4),AP=Math.floor(PP%6e4/1e3),fP=PP%1e3;return JP.toString().padStart(2,"0")+":"+RP.toString().padStart(2,"0")+":"+AP.toString().padStart(2,"0")+"."+fP.toString().padStart(3,"0")};class KR{constructor(PP){this.writer=PP,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(PP){this.helperView.setUint32(0,PP,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(PP){this.helperView.setUint32(0,Math.floor(PP/2**32),!1),this.helperView.setUint32(4,PP,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(PP){for(let JP=0;JP<PP.length;JP++)this.helperView.setUint8(JP%8,PP.charCodeAt(JP)),JP%8===7&&this.writer.write(this.helper);PP.length%8!==0&&this.writer.write(this.helper.subarray(0,PP.length%8))}writeBox(PP){if(this.offsets.set(PP,this.writer.getPos()),PP.contents&&!PP.children)this.writeBoxHeader(PP,PP.size??PP.contents.byteLength+8),this.writer.write(PP.contents);else{const JP=this.writer.getPos();if(this.writeBoxHeader(PP,0),PP.contents&&this.writer.write(PP.contents),PP.children)for(const fP of PP.children)fP&&this.writeBox(fP);const RP=this.writer.getPos(),AP=PP.size??RP-JP;this.writer.seek(JP),this.writeBoxHeader(PP,AP),this.writer.seek(RP)}}writeBoxHeader(PP,JP){this.writeU32(PP.largeSize?1:JP),this.writeAscii(PP.type),PP.largeSize&&this.writeU64(JP)}measureBoxHeader(PP){return 8+(PP.largeSize?8:0)}patchBox(PP){const JP=this.offsets.get(PP);rP(void 0!==JP);const RP=this.writer.getPos();this.writer.seek(JP),this.writeBox(PP),this.writer.seek(RP)}measureBox(PP){if(PP.contents&&!PP.children){return this.measureBoxHeader(PP)+PP.contents.byteLength}{let JP=this.measureBoxHeader(PP);if(PP.contents&&(JP+=PP.contents.byteLength),PP.children)for(const RP of PP.children)RP&&(JP+=this.measureBox(RP));return JP}}}const BR=new Uint8Array(8),QR=new DataView(BR.buffer),CR=PP=>[(PP%256+256)%256],MR=PP=>(QR.setUint16(0,PP,!1),[BR[0],BR[1]]),UR=PP=>(QR.setInt16(0,PP,!1),[BR[0],BR[1]]),tR=PP=>(QR.setUint32(0,PP,!1),[BR[1],BR[2],BR[3]]),bR=PP=>(QR.setUint32(0,PP,!1),[BR[0],BR[1],BR[2],BR[3]]),VR=PP=>(QR.setInt32(0,PP,!1),[BR[0],BR[1],BR[2],BR[3]]),ER=PP=>(QR.setUint32(0,Math.floor(PP/2**32),!1),QR.setUint32(4,PP,!1),[BR[0],BR[1],BR[2],BR[3],BR[4],BR[5],BR[6],BR[7]]),uR=PP=>(QR.setInt32(0,Math.floor(PP/2**32),!1),QR.setUint32(4,PP,!1),[BR[0],BR[1],BR[2],BR[3],BR[4],BR[5],BR[6],BR[7]]),PA=PP=>(QR.setInt16(0,256*PP,!1),[BR[0],BR[1]]),JA=PP=>(QR.setInt32(0,65536*PP,!1),[BR[0],BR[1],BR[2],BR[3]]),RA=PP=>(QR.setInt32(0,2**30*PP,!1),[BR[0],BR[1],BR[2],BR[3]]),AA=(PP,JP)=>{const RP=[];let AP=PP;do{let PP=127&AP;AP>>=7,RP.length>0&&(PP|=128),RP.push(PP),void 0!==JP&&JP--}while(AP>0||JP);return RP.reverse()},fA=function(PP){let JP=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const RP=Array(PP.length).fill(null).map(((JP,RP)=>PP.charCodeAt(RP)));return JP&&RP.push(0),RP},sA=PP=>[JA(PP[0]),JA(PP[1]),RA(PP[2]),JA(PP[3]),JA(PP[4]),RA(PP[5]),JA(PP[6]),JA(PP[7]),RA(PP[8])],SA=(PP,JP,RP)=>({type:PP,contents:JP&&new Uint8Array(JP.flat(10)),children:RP}),GA=(PP,JP,RP,AP,fP)=>SA(PP,[CR(JP),tR(RP),AP??[]],fP),lA=()=>SA("styp",[fA("iso5"),bR(0),fA("iso5"),fA("iso6"),fA("mp41"),fA("cmfc"),fA("dash")]),wA=(PP,JP)=>{const RP=Math.max(0,PP.minWrittenTimestamp);let AP=Math.max(0,PP.maxWrittenEndTimestamp-RP);return Number.isFinite(AP)||(AP=0),GA("sidx",1,0,[bR(1),bR(df),ER(Bf(RP,df)),ER(0),MR(0),MR(1),bR(2147483647&JP),bR(Bf(AP,df)),bR(0)])},IA=PP=>({type:"mdat",largeSize:PP}),gA=PP=>SA("moov",void 0,[jA(PP.creationTime,PP.trackDatas),...PP.trackDatas.map((JP=>vA(JP,PP.creationTime))),PP.isFragmented?Pf(PP.trackDatas):null,yf(PP)]),jA=(PP,JP)=>{const RP=Math.max(0,...JP.map((PP=>Math.max(0,Bf(Qf(PP),df)+Bf(PP.startTimestampOffset??0,df))))),AP=Math.max(0,...JP.map((PP=>PP.track.id)))+1,fP=!qP(PP)||!qP(RP),sP=fP?ER:bR;return GA("mvhd",+fP,0,[sP(PP),sP(PP),bR(df),sP(RP),JA(1),PA(1),Array(10).fill(0),sA(oP),Array(24).fill(0),bR(AP)])},vA=(PP,JP)=>{const RP=Kf(PP),AP=null!==PP.startTimestampOffset&&0!==PP.startTimestampOffset;return SA("trak",void 0,[yA(PP,JP),AP?zA(PP):null,pA(PP,JP),void 0!==RP.name?SA("udta",void 0,[SA("name",[...CP.encode(RP.name)])]):null])},yA=(PP,JP)=>{const RP=Math.max(0,Bf(Qf(PP),df)+Bf(PP.startTimestampOffset??0,df)),AP=!qP(JP)||!qP(RP),fP=AP?ER:bR;let sP;if("video"===PP.type&&PP.track.metadata.transformationMatrix)sP=PP.track.metadata.transformationMatrix;else if("video"===PP.type){const{rotation:JP,flip:RP}=PP.track.metadata;sP=((PP,JP,RP)=>{const[AP,fP,,sP,SP]=PP,GP=Math.abs(AP)*JP+Math.abs(sP)*RP,lP=Math.abs(fP)*JP+Math.abs(SP)*RP;return FP(FP(cP(-JP/2,-RP/2),PP),cP(GP/2,lP/2))})(FP(NP(JP??0),[RP?-1:1,0,0,0,1,0,0,0,1]),PP.info.width,PP.info.height)}else sP=oP;let SP=2;!1!==PP.track.metadata.disposition?.default&&(SP|=1);const GP="video"===PP.type?0:"audio"===PP.type?1:"subtitle"===PP.type?2:PJ(PP);return GA("tkhd",+AP,SP,[fP(JP),fP(JP),bR(PP.track.id),bR(0),fP(RP),Array(8).fill(0),MR(0),MR(GP),PA("audio"===PP.type?1:0),MR(0),sA(sP),JA("video"===PP.type?PP.info.width:0),JA("video"===PP.type?PP.info.height:0)])},zA=PP=>{const JP=PP.startTimestampOffset;if(rP(null!==JP),JP>0){const RP=Bf(JP,df),AP=Bf(Qf(PP),df),fP=!qP(RP)||!qP(AP),sP=fP?ER:bR,SP=fP?uR:VR;return SA("edts",void 0,[GA("elst",fP?1:0,0,[bR(2),sP(RP),SP(-1),JA(1),sP(AP),SP(0),JA(1)])])}{const AP=Bf(-JP,PP.timescale),fP=Math.max(0,Bf(Qf(PP),df)+Bf(JP,df)),sP=!((RP=AP)>=-(2**31)&&RP<2**31)||!qP(fP),SP=sP?ER:bR,GP=sP?uR:VR;return SA("edts",void 0,[GA("elst",sP?1:0,0,[bR(1),SP(fP),GP(AP),JA(1)])])}var RP},pA=(PP,JP)=>SA("mdia",void 0,[xA(PP,JP),ZA(!0,LA[PP.type],HA[PP.type]),nA(PP)]),xA=(PP,JP)=>{const RP=Bf(Qf(PP),PP.timescale),AP=!qP(JP)||!qP(RP),fP=AP?ER:bR;return GA("mdhd",+AP,0,[fP(JP),fP(JP),bR(PP.timescale),fP(RP),MR(mf(PP.track.metadata.languageCode??RJ)),MR(0)])},LA={video:"vide",audio:"soun",subtitle:"text"},HA={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},ZA=function(PP,JP,RP){let AP=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return GA("hdlr",0,0,[PP?fA("mhlr"):bR(0),fA(JP),fA(AP),bR(0),bR(0),fA(RP,!0)])},nA=PP=>SA("minf",void 0,[DA[PP.type](),TA(),YA(PP)]),DA={video:()=>GA("vmhd",0,1,[MR(0),MR(0),MR(0),MR(0)]),audio:()=>GA("smhd",0,0,[MR(0),MR(0)]),subtitle:()=>GA("nmhd",0,0)},TA=()=>SA("dinf",void 0,[hA()]),hA=()=>GA("dref",0,0,[bR(1)],[aA()]),aA=()=>GA("url ",0,1),YA=PP=>{const JP=PP.compositionTimeOffsetTable.length>1||PP.compositionTimeOffsetTable.some((PP=>0!==PP.sampleCompositionTimeOffset));return SA("stbl",void 0,[iA(PP),MA(PP),JP?EA(PP):null,JP?uA(PP):null,tA(PP),bA(PP),VA(PP),UA(PP)])},iA=PP=>{let JP;if("video"===PP.type)JP=WA(Df(PP.track.source._codec,PP.info.decoderConfig.codec),PP);else if("audio"===PP.type){const RP=hf(PP.track.source._codec,PP.info.decoderConfig.codec,PP.muxer.isQuickTime);rP(RP),JP=oA(RP,PP)}else"subtitle"===PP.type&&(JP=CA(Yf[PP.track.source._codec],PP));return rP(JP),GA("stsd",0,0,[bR(1)],[JP])},WA=(PP,JP)=>SA(PP,[Array(6).fill(0),MR(1),MR(0),MR(0),Array(12).fill(0),MR(JP.info.width),MR(JP.info.height),bR(4718592),bR(4718592),bR(0),MR(1),CR(18),fA(iJ),Array(13).fill(0),MR(JP.info.hasAlphaChannel?32:24),UR(65535)],[Tf[JP.track.source._codec]?.(JP)??null,OA(JP),bP(JP.info.decoderConfig.colorSpace)?null:rA(JP),mA(JP)]),mA=PP=>0===PP.avgBitrate&&0===PP.maxBitrate?null:SA("btrt",[bR(0),bR(PP.maxBitrate),bR(PP.avgBitrate)]),OA=PP=>PP.info.pixelAspectRatio.num===PP.info.pixelAspectRatio.den?null:SA("pasp",[bR(PP.info.pixelAspectRatio.num),bR(PP.info.pixelAspectRatio.den)]),rA=PP=>{const JP=PP.info.decoderConfig.colorSpace;return SA("colr",[fA(PP.muxer.isQuickTime?"nclc":"nclx"),MR(null!=JP?.primaries?MP[JP.primaries]:2),MR(null!=JP?.transfer?UP[JP.transfer]:2),MR(null!=JP?.matrix?tP[JP.matrix]:2),PP.muxer.isQuickTime?[]:CR((JP?.fullRange?1:0)<<7)])},XA=PP=>{if(!PP.info.decoderConfig)return null;const JP=PP.info.decoderConfig,RP=JP.codec.split("."),AP=Number(RP[1]),fP=Number(RP[2]),sP=(Number(RP[3])<<4)+((RP[4]?Number(RP[4]):1)<<1)+(RP[8]?Number(RP[8]):Number(JP.colorSpace?.fullRange??0)),SP=RP[5]?Number(RP[5]):JP.colorSpace?.primaries?MP[JP.colorSpace.primaries]:1,GP=RP[6]?Number(RP[6]):JP.colorSpace?.transfer?UP[JP.colorSpace.transfer]:1,lP=RP[7]?Number(RP[7]):JP.colorSpace?.matrix?tP[JP.colorSpace.matrix]:1;return GA("vpcC",1,0,[CR(AP),CR(fP),CR(sP),CR(SP),CR(GP),CR(lP),MR(0)])},oA=(PP,JP)=>{let RP,AP=0,fP=16;const sP=jR.includes(JP.track.source._codec);if(sP){const PP=JP.track.source._codec,{sampleSize:RP}=nR(PP);fP=8*RP,fP>16&&(AP=1)}if(JP.muxer.isQuickTime&&(AP=1),0===AP)RP=[Array(6).fill(0),MR(1),MR(AP),MR(0),bR(0),MR(JP.info.numberOfChannels),MR(fP),MR(0),MR(0),MR(JP.info.sampleRate<65536?JP.info.sampleRate:0),MR(0)];else{const PP=sP?0:-2;RP=[Array(6).fill(0),MR(1),MR(AP),MR(0),bR(0),MR(JP.info.numberOfChannels),MR(Math.min(fP,16)),UR(PP),MR(0),MR(JP.info.sampleRate<65536?JP.info.sampleRate:0),MR(0),sP?[bR(1),bR(fP/8),bR(JP.info.numberOfChannels*fP/8)]:[bR(0),bR(0),bR(0)],bR(2)]}return SA(PP,RP,[af(JP.track.source._codec,JP.muxer.isQuickTime)?.(JP)??null,mA(JP)])},NA=PP=>{let JP;switch(PP.track.source._codec){case"aac":JP=64;break;case"mp3":JP=107;break;case"vorbis":JP=221;break;default:throw new Error(`Unhandled audio codec: ${PP.track.source._codec}`)}let RP=[...CR(JP),...CR(21),...tR(0),...bR(PP.maxBitrate),...bR(PP.avgBitrate)];if(PP.info.decoderConfig.description){const JP=KP(PP.info.decoderConfig.description);RP=[...RP,...CR(5),...AA(JP.byteLength),...JP]}return RP=[...MR(1),...CR(0),...CR(4),...AA(RP.length),...RP,...CR(6),...CR(1),...CR(2)],RP=[...CR(3),...AA(RP.length),...RP],GA("esds",0,0,RP)},cA=PP=>SA("wave",void 0,[FA(PP),kA(PP),SA("\\0\\0\\0\\0")]),FA=PP=>SA("frma",[fA(hf(PP.track.source._codec,PP.info.decoderConfig.codec,PP.muxer.isQuickTime))]),kA=PP=>{const{littleEndian:JP}=nR(PP.track.source._codec);return SA("enda",[MR(+JP)])},qA=PP=>{let JP=PP.info.numberOfChannels,RP=3840,AP=PP.info.sampleRate,fP=0,sP=0,SP=new Uint8Array(0);const GP=PP.info.decoderConfig?.description;if(GP){rP(GP.byteLength>=18);const PP=KP(GP),lP=bJ(PP);JP=lP.outputChannelCount,RP=lP.preSkip,AP=lP.inputSampleRate,fP=lP.outputGain,sP=lP.channelMappingFamily,lP.channelMappingTable&&(SP=lP.channelMappingTable)}return SA("dOps",[CR(0),CR(JP),MR(RP),bR(AP),UR(fP),CR(sP),...SP])},eA=PP=>{const JP=PP.info.decoderConfig?.description;rP(JP);const RP=KP(JP);return GA("dfLa",0,0,[...RP.subarray(4)])},dA=PP=>{const{littleEndian:JP,sampleSize:RP}=nR(PP.track.source._codec);return GA("pcmC",0,0,[CR(+JP),CR(8*RP)])},KA=PP=>{rP(PP.info.primingPacket);const JP=(PP=>{if(PP.length<7)return null;if(11!==PP[0]||119!==PP[1])return null;const JP=new pJ(PP);JP.skipBits(16),JP.skipBits(16);const RP=JP.readBits(2);if(3===RP)return null;const AP=JP.readBits(6),fP=JP.readBits(5);if(fP>8)return null;const sP=JP.readBits(3),SP=JP.readBits(3);return 0!==(1&SP)&&1!==SP&&JP.skipBits(2),0!==(4&SP)&&JP.skipBits(2),2===SP&&JP.skipBits(2),{fscod:RP,bsid:fP,bsmod:sP,acmod:SP,lfeon:JP.readBits(1),bitRateCode:Math.floor(AP/2)}})(PP.info.primingPacket.data);if(!JP)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const RP=new Uint8Array(3),AP=new pJ(RP);return AP.writeBits(2,JP.fscod),AP.writeBits(5,JP.bsid),AP.writeBits(3,JP.bsmod),AP.writeBits(3,JP.acmod),AP.writeBits(1,JP.lfeon),AP.writeBits(5,JP.bitRateCode),AP.writeBits(5,0),SA("dac3",[...RP])},BA=PP=>{rP(PP.info.primingPacket);const JP=(PP=>{if(PP.length<6)return null;if(11!==PP[0]||119!==PP[1])return null;const JP=new pJ(PP);JP.skipBits(16);const RP=JP.readBits(2);if(JP.skipBits(3),0!==RP&&2!==RP)return null;const AP=JP.readBits(11),fP=JP.readBits(2);let sP,SP=0;3===fP?(SP=JP.readBits(2),sP=3):sP=JP.readBits(2);const GP=JP.readBits(3),lP=JP.readBits(1),wP=JP.readBits(5);if(wP<11||wP>16)return null;const IP=EJ[sP];let gP;return gP=fP<3?aJ[fP]/1e3:YJ[SP]/1e3,{dataRate:Math.round((AP+1)*gP/(16*IP)),substreams:[{fscod:fP,fscod2:SP,bsid:wP,bsmod:0,acmod:GP,lfeon:lP,numDepSub:0,chanLoc:0}]}})(PP.info.primingPacket.data);if(!JP)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let RP=16;for(const SP of JP.substreams)RP+=23,SP.numDepSub>0?RP+=9:RP+=1;const AP=Math.ceil(RP/8),fP=new Uint8Array(AP),sP=new pJ(fP);sP.writeBits(13,JP.dataRate),sP.writeBits(3,JP.substreams.length-1);for(const SP of JP.substreams)sP.writeBits(2,SP.fscod),sP.writeBits(5,SP.bsid),sP.writeBits(1,0),sP.writeBits(1,0),sP.writeBits(3,SP.bsmod),sP.writeBits(3,SP.acmod),sP.writeBits(1,SP.lfeon),sP.writeBits(3,0),sP.writeBits(4,SP.numDepSub),SP.numDepSub>0?sP.writeBits(9,SP.chanLoc):sP.writeBits(1,0);return SA("dec3",[...fP])},QA=PP=>{rP(PP.info.primingPacket);const JP=GR(PP.info.primingPacket.data);if(!JP)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return SA("ddts",[...IR(JP)])},CA=(PP,JP)=>SA(PP,[Array(6).fill(0),MR(1)],[Wf[JP.track.source._codec](JP),mA(JP)]),MA=PP=>GA("stts",0,0,[bR(PP.timeToSampleTable.length),PP.timeToSampleTable.map((PP=>[bR(PP.sampleCount),bR(PP.sampleDelta)]))]),UA=PP=>{if(PP.samples.every((PP=>"key"===PP.type)))return null;const JP=[...PP.samples.entries()].filter((PP=>{let[,JP]=PP;return"key"===JP.type}));return GA("stss",0,0,[bR(JP.length),JP.map((PP=>{let[JP]=PP;return bR(JP+1)}))])},tA=PP=>GA("stsc",0,0,[bR(PP.compactlyCodedChunkTable.length),PP.compactlyCodedChunkTable.map((PP=>[bR(PP.firstChunk),bR(PP.samplesPerChunk),bR(1)]))]),bA=PP=>{if("audio"===PP.type&&PP.info.requiresPcmTransformation){const{sampleSize:JP}=nR(PP.track.source._codec);return GA("stsz",0,0,[bR(JP*PP.info.numberOfChannels),bR(PP.samples.reduce(((JP,RP)=>JP+Bf(RP.duration,PP.timescale)),0))])}return GA("stsz",0,0,[bR(0),bR(PP.samples.length),PP.samples.map((PP=>bR(PP.size)))])},VA=PP=>PP.finalizedChunks.length>0&&kP(PP.finalizedChunks).offset>=2**32?GA("co64",0,0,[bR(PP.finalizedChunks.length),PP.finalizedChunks.map((PP=>ER(PP.offset)))]):GA("stco",0,0,[bR(PP.finalizedChunks.length),PP.finalizedChunks.map((PP=>bR(PP.offset)))]),EA=PP=>GA("ctts",1,0,[bR(PP.compositionTimeOffsetTable.length),PP.compositionTimeOffsetTable.map((PP=>[bR(PP.sampleCount),VR(PP.sampleCompositionTimeOffset)]))]),uA=PP=>{let JP=1/0,RP=-1/0,AP=1/0,fP=-1/0;rP(PP.compositionTimeOffsetTable.length>0),rP(PP.samples.length>0);for(let SP=0;SP<PP.compositionTimeOffsetTable.length;SP++){const AP=PP.compositionTimeOffsetTable[SP];JP=Math.min(JP,AP.sampleCompositionTimeOffset),RP=Math.max(RP,AP.sampleCompositionTimeOffset)}for(let SP=0;SP<PP.samples.length;SP++){const JP=PP.samples[SP];AP=Math.min(AP,Bf(JP.timestamp,PP.timescale)),fP=Math.max(fP,Bf(JP.timestamp+JP.duration,PP.timescale))}const sP=Math.max(-JP,0);return fP>=2**31?null:GA("cslg",0,0,[VR(sP),VR(JP),VR(RP),VR(AP),VR(fP)])},Pf=PP=>SA("mvex",void 0,PP.map(Jf)),Jf=PP=>GA("trex",0,0,[bR(PP.track.id),bR(1),bR(0),bR(0),bR(0)]),Rf=(PP,JP)=>SA("moof",void 0,[Af(PP),...JP.map(sf)]),Af=PP=>GA("mfhd",0,0,[bR(PP)]),ff=PP=>{let JP=0,RP=0;const AP="delta"===PP.type;return RP|=+AP,JP|=AP?1:2,JP<<24|RP<<16},sf=PP=>SA("traf",void 0,[Sf(PP),Gf(PP),lf(PP)]),Sf=PP=>{rP(PP.currentChunk);let JP=0;JP|=8,JP|=16,JP|=32,JP|=131072;const RP=PP.currentChunk.samples[1]??PP.currentChunk.samples[0],AP={duration:RP.timescaleUnitsToNextSample,size:RP.size,flags:ff(RP)};return GA("tfhd",0,131128,[bR(PP.track.id),bR(AP.duration),bR(AP.size),bR(AP.flags)])},Gf=PP=>(rP(PP.currentChunk),GA("tfdt",1,0,[ER(Bf(PP.currentChunk.startTimestamp,PP.timescale))])),lf=PP=>{rP(PP.currentChunk);const JP=PP.currentChunk.samples.map((PP=>PP.timescaleUnitsToNextSample)),RP=PP.currentChunk.samples.map((PP=>PP.size)),AP=PP.currentChunk.samples.map(ff),fP=PP.currentChunk.samples.map((JP=>Bf(JP.timestamp-JP.decodeTimestamp,PP.timescale))),sP=new Set(JP),SP=new Set(RP),GP=new Set(AP),lP=new Set(fP),wP=2===GP.size&&AP[0]!==AP[1],IP=sP.size>1,gP=SP.size>1,jP=!wP&&GP.size>1,vP=lP.size>1||[...lP].some((PP=>0!==PP));let yP=0;return yP|=1,yP|=4*+wP,yP|=256*+IP,yP|=512*+gP,yP|=1024*+jP,yP|=2048*+vP,GA("trun",1,yP,[bR(PP.currentChunk.samples.length),bR(PP.currentChunk.offset-PP.currentChunk.moofOffset||0),wP?bR(AP[0]):[],PP.currentChunk.samples.map(((PP,sP)=>[IP?bR(JP[sP]):[],gP?bR(RP[sP]):[],jP?bR(AP[sP]):[],vP?VR(fP[sP]):[]]))])},wf=PP=>GA("tfra",1,0,[bR(PP.track.id),bR(63),bR(PP.finalizedChunks.length),PP.finalizedChunks.map((JP=>[ER(Bf(JP.samples[0].timestamp,PP.timescale)),ER(JP.moofOffset),bR(JP.trafIndex+1),bR(1),bR(1)]))]),If=()=>GA("mfro",0,0,[bR(0)]),gf=()=>SA("vtte"),jf=(PP,JP,RP,AP,fP)=>SA("vttc",void 0,[null!==fP?SA("vsid",[VR(fP)]):null,null!==RP?SA("iden",[...CP.encode(RP)]):null,null!==JP?SA("ctim",[...CP.encode(dR(JP))]):null,null!==AP?SA("sttg",[...CP.encode(AP)]):null,SA("payl",[...CP.encode(PP)])]),vf=PP=>SA("vtta",[...CP.encode(PP)]),yf=PP=>{const JP=[],RP=PP.format._options.metadataFormat??"auto",AP=PP.output._metadataTags;if("mdir"===RP||"auto"===RP&&!PP.isQuickTime){const PP=Hf(AP);PP&&JP.push(PP)}else if("mdta"===RP){const PP=Zf(AP);PP&&JP.push(PP)}else("udta"===RP||"auto"===RP&&PP.isQuickTime)&&zf(JP,PP.output._metadataTags);return 0===JP.length?null:SA("udta",void 0,JP)},zf=(PP,JP)=>{for(const{key:RP,value:AP}of lJ(JP))switch(RP){case"title":PP.push(pf("\\xa9nam",AP));break;case"description":PP.push(pf("\\xa9des",AP));break;case"artist":PP.push(pf("\\xa9ART",AP));break;case"album":PP.push(pf("\\xa9alb",AP));break;case"albumArtist":PP.push(pf("albr",AP));break;case"genre":PP.push(pf("\\xa9gen",AP));break;case"date":PP.push(pf("\\xa9day",AP.toISOString().slice(0,10)));break;case"comment":PP.push(pf("\\xa9cmt",AP));break;case"lyrics":PP.push(pf("\\xa9lyr",AP));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:PJ(RP)}if(JP.raw)for(const RP in JP.raw){const AP=JP.raw[RP];null==AP||4!==RP.length||PP.some((PP=>PP.type===RP))||("string"===typeof AP?PP.push(pf(RP,AP)):AP instanceof Uint8Array&&PP.push(SA(RP,Array.from(AP))))}},pf=(PP,JP)=>{const RP=CP.encode(JP);return SA(PP,[MR(RP.length),MR(mf("und")),Array.from(RP)])},xf={"image/jpeg":13,"image/png":14,"image/bmp":27},Lf=(PP,JP)=>{const RP=[];for(const{key:AP,value:fP}of lJ(PP))switch(AP){case"title":RP.push({key:JP?"title":"\\xa9nam",value:nf(fP)});break;case"description":RP.push({key:JP?"description":"\\xa9des",value:nf(fP)});break;case"artist":RP.push({key:JP?"artist":"\\xa9ART",value:nf(fP)});break;case"album":RP.push({key:JP?"album":"\\xa9alb",value:nf(fP)});break;case"albumArtist":RP.push({key:JP?"album_artist":"aART",value:nf(fP)});break;case"comment":RP.push({key:JP?"comment":"\\xa9cmt",value:nf(fP)});break;case"genre":RP.push({key:JP?"genre":"\\xa9gen",value:nf(fP)});break;case"beatsPerMinute":JP||RP.push({key:"tmpo",value:SA("data",[bR(21),bR(0),MR(fP)])});break;case"lyrics":RP.push({key:JP?"lyrics":"\\xa9lyr",value:nf(fP)});break;case"date":RP.push({key:JP?"date":"\\xa9day",value:nf(fP.toISOString().slice(0,10))});break;case"images":for(const PP of fP)"coverFront"===PP.kind&&RP.push({key:"covr",value:SA("data",[bR(xf[PP.mimeType]??0),bR(0),Array.from(PP.data)])});break;case"trackNumber":if(JP){const JP=void 0!==PP.tracksTotal?`${fP}/${PP.tracksTotal}`:fP.toString();RP.push({key:"track",value:nf(JP)})}else RP.push({key:"trkn",value:SA("data",[bR(0),bR(0),MR(0),MR(fP),MR(PP.tracksTotal??0),MR(0)])});break;case"discNumber":JP||RP.push({key:"disc",value:SA("data",[bR(0),bR(0),MR(0),MR(fP),MR(PP.discsTotal??0),MR(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:PJ(AP)}if(PP.raw)for(const AP in PP.raw){const fP=PP.raw[AP];null==fP||!JP&&4!==AP.length||RP.some((PP=>PP.key===AP))||("string"===typeof fP?RP.push({key:AP,value:nf(fP)}):fP instanceof Uint8Array?RP.push({key:AP,value:SA("data",[bR(0),bR(0),Array.from(fP)])}):fP instanceof yJ&&RP.push({key:AP,value:SA("data",[bR(xf[fP.mimeType]??0),bR(0),Array.from(fP.data)])}))}return RP},Hf=PP=>{const JP=Lf(PP,!1);return 0===JP.length?null:GA("meta",0,0,void 0,[ZA(!1,"mdir","","appl"),SA("ilst",void 0,JP.map((PP=>SA(PP.key,void 0,[PP.value]))))])},Zf=PP=>{const JP=Lf(PP,!0);return 0===JP.length?null:SA("meta",void 0,[ZA(!1,"mdta",""),GA("keys",0,0,[bR(JP.length)],JP.map((PP=>SA("mdta",[...CP.encode(PP.key)])))),SA("ilst",void 0,JP.map(((PP,JP)=>{const RP=String.fromCharCode(...bR(JP+1));return SA(RP,void 0,[PP.value])})))])},nf=PP=>SA("data",[bR(1),bR(0),...CP.encode(PP)]),Df=(PP,JP)=>{switch(PP){case"avc":return JP.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return JP}},Tf={avc:PP=>PP.info.decoderConfig&&SA("avcC",[...KP(PP.info.decoderConfig.description)]),hevc:PP=>PP.info.decoderConfig&&SA("hvcC",[...KP(PP.info.decoderConfig.description)]),vp8:XA,vp9:XA,av1:PP=>SA("av1C",HR(PP.info.decoderConfig.codec)),prores:null},hf=(PP,JP,RP)=>{switch(PP){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return JP}if(RP)switch(PP){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(PP){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},af=(PP,JP)=>{switch(PP){case"aac":case"mp3":case"vorbis":return NA;case"opus":return qA;case"flac":return eA;case"ac3":return KA;case"eac3":return BA;case"dts":return QA}if(JP)switch(PP){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return cA}else switch(PP){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return dA}return null},Yf={webvtt:"wvtt"},Wf={webvtt:PP=>SA("vttC",[...CP.encode(PP.info.config.description)])},mf=PP=>{rP(3===PP.length);let JP=0;for(let RP=0;RP<3;RP++)JP<<=5,JP+=PP.charCodeAt(RP)-96;return JP};class Of{constructor(PP,JP){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,PP._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=PP,PP._setMonotonicity(JP),PP._writerAcquired=!0}start(){rP(!this.started),this.target._start(),this.started=!0}write(PP){rP(this.started&&!this.finalized),this.maybeTrackWrites(PP),this.target._write(PP,this.pos),this.pos+=PP.byteLength}seek(PP){this.pos=PP}getPos(){return this.pos}async flush(){return rP(this.started&&!this.finalized),this.target._flush()}async finalize(){rP(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(PP){if(!this.trackedWrites)return;let JP=this.getPos();if(JP<this.trackedStart){if(JP+PP.byteLength<=this.trackedStart)return;PP=PP.subarray(this.trackedStart-JP),JP=0}const RP=JP+PP.byteLength-this.trackedStart;let AP=this.trackedWrites.byteLength;for(;AP<RP;)AP*=2;if(AP!==this.trackedWrites.byteLength){const PP=new Uint8Array(AP);PP.set(this.trackedWrites,0),this.trackedWrites=PP}this.trackedWrites.set(PP,JP-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,JP+PP.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const PP={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,PP}}RP(9);class rf extends jJ{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(PP){!1!==this._monotonicity&&(this._monotonicity=PP)}_dispatchWrite(PP,JP){this.onwrite?.(PP,JP),this._emit("write",{start:PP,end:JP})}slice(PP){if(!Number.isInteger(PP)||PP<0)throw new TypeError("offset must be a non-negative integer.");return new kf(this,PP)}}const Xf=65536,of=2**32;class Nf extends rf{constructor(){let PP=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!PP||"object"!==typeof PP)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==PP.onFinalize&&"function"!==typeof PP.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=PP,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Xf,{maxByteLength:of})}catch{this._buffer=new ArrayBuffer(Xf),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Xf);this._bytes=new Uint8Array(this._buffer)}_ensureSize(PP){let JP=this._buffer.byteLength;for(;JP<PP;)JP*=2;if(JP!==this._buffer.byteLength){if(JP>of)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(JP);else{const PP=new ArrayBuffer(JP),RP=new Uint8Array(PP);RP.set(this._bytes,0),this._buffer=PP,this._bytes=RP}}}_start(){}_write(PP,JP){this._ensureSize(JP+PP.byteLength),this._bytes.set(PP,JP),this._maxPos=Math.max(this._maxPos,JP+PP.byteLength),this._dispatchWrite(JP,JP+PP.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(PP,JP){return this._bytes.slice(PP,JP)}}class Ff extends rf{_start(){}_write(PP,JP){this._dispatchWrite(JP,JP+PP.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class kf extends rf{constructor(PP,JP){super(),this._baseTarget=PP,this._offset=JP}_start(){}_write(PP,JP){this._baseTarget._write(PP,this._offset+JP),this._dispatchWrite(JP,JP+PP.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(PP){super._setMonotonicity(PP),this._baseTarget._setMonotonicity(PP)}}class qf{constructor(PP,JP){if(this.rootPath=PP,this.getTarget=JP,"string"!==typeof PP)throw new TypeError("rootPath must be a string.");if("function"!==typeof JP)throw new TypeError("getTarget must be a function.")}}const ef=PP=>{const JP=PP.filePos,RP=cR(PP,9),AP=new pJ(RP);if(4095!==AP.readBits(12))return null;AP.skipBits(1);if(0!==AP.readBits(2))return null;const fP=AP.readBits(1),sP=AP.readBits(2)+1,SP=AP.readBits(4);if(15===SP)return null;AP.skipBits(1);const GP=AP.readBits(3);if(0===GP)throw new Error("ADTS frames with channel configuration 0 are not supported.");AP.skipBits(1),AP.skipBits(1),AP.skipBits(1),AP.skipBits(1);const lP=AP.readBits(13);AP.skipBits(11);const wP=AP.readBits(2)+1;if(1!==wP)throw new Error("ADTS frames with more than one AAC frame are not supported.");let IP=null;return 1===fP?PP.filePos-=2:IP=AP.readBits(16),{objectType:sP,samplingFrequencyIndex:SP,channelConfiguration:GP,frameLength:lP,numberOfAacFrames:wP,crcCheck:IP,startPos:JP}},df=57600,Kf=PP=>{const JP={},RP=PP.track;return void 0!==RP.metadata.name&&(JP.name=RP.metadata.name),JP},Bf=function(PP,JP){const RP=PP*JP;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(RP):RP},Qf=PP=>{if(0===PP.samples.length)return 0;let JP=1/0,RP=-1/0;for(let AP=0;AP<PP.samples.length;AP++){const fP=PP.samples[AP];fP.timestamp<JP&&(JP=fP.timestamp),fP.timestamp+fP.duration>RP&&(RP=fP.timestamp+fP.duration)}return JP===1/0?0:RP-JP};class Cf extends qR{constructor(PP,JP){super(PP),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new Nf,this.auxWriter=new Of(this.auxTarget,!1),this.auxBoxWriter=new KR(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=uP(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=JP,this.formatOptions={...JP._options},this.isQuickTime=JP instanceof xs,this.isCmaf=JP instanceof ps,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(JP instanceof ps?1/0:1),this.auxWriter.start()}async start(){const PP=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((PP=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:PP instanceof Nf)),this.boxWriter=new KR(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof Nf&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const PP=await this.output._getInitTarget(),JP=new Of(PP,!0);JP.start(),this.initWriter=JP,this.initBoxWriter=new KR(JP)}const JP=this.output.tracks.some((PP=>PP.isVideoTrack()&&"avc"===PP.source._codec));{const PP=this.initBoxWriter??this.boxWriter;if(rP(PP),this.formatOptions.onFtyp&&PP.writer.startTrackingWrites(),PP.writeBox((PP=>{const JP=512;return PP.isQuickTime?SA("ftyp",[fA("qt  "),bR(JP),fA("qt  ")]):PP.fragmented?PP.cmaf?SA("ftyp",[fA("iso5"),bR(JP),fA("iso5"),fA("iso6"),fA("mp41"),fA("cmfc"),fA("dash")]):SA("ftyp",[fA("iso5"),bR(JP),fA("iso5"),fA("iso6"),fA("mp41")]):SA("ftyp",[fA("isom"),bR(JP),fA("isom"),PP.holdsAvc?fA("avc1"):[],fA("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:JP,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:JP,start:RP}=PP.writer.stopTrackingWrites();this.formatOptions.onFtyp(JP,RP)}this.ftypSize=PP.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const RP of this.output.tracks)if(void 0===RP.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(rP(this.writer),rP(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=IA(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const RP of this.output.tracks)RP.isVideoTrack()&&RP.metadata.decoderConfig?this.getVideoTrackData(RP,RP.metadata.primingPacket??null,{decoderConfig:RP.metadata.decoderConfig}):RP.isAudioTrack()&&RP.metadata.decoderConfig&&this.getAudioTrackData(RP,RP.metadata.primingPacket??null,{decoderConfig:RP.metadata.decoderConfig});PP()}allTracksAreKnown(){for(const PP of this.output.tracks)if(!PP.source._closed&&!this.trackDatas.some((JP=>JP.track===PP)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const PP=this.trackDatas.map((PP=>{if("video"===PP.type)return PP.info.decoderConfig.codec;if("audio"===PP.type)return PP.info.decoderConfig.codec;return{webvtt:"wvtt"}[PP.track.source._codec]}));return(PP=>{let JP=(PP.hasVideo?"video/":PP.hasAudio?"audio/":"application/")+(PP.isQuickTime?"quicktime":"mp4");PP.codecStrings.length>0&&(JP+=`; codecs="${[...new Set(PP.codecStrings)].join(", ")}"`);return JP})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((PP=>"video"===PP.type)),hasAudio:this.trackDatas.some((PP=>"audio"===PP.type)),codecStrings:PP})}getVideoTrackData(PP,JP,RP){const AP=this.trackDatas.find((JP=>JP.track===PP));if(AP)return AP;WR(RP,PP.source._codec),rP(RP),rP(RP.decoderConfig);const fP={...RP.decoderConfig};rP(void 0!==fP.codedWidth),rP(void 0!==fP.codedHeight);let sP=!1;if("avc"!==PP.source._codec||fP.description){if("hevc"===PP.source._codec&&!fP.description){if(!JP)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const PP=eJ(JP.data);if(!PP)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");fP.description=(PP=>{const JP=[];JP.push(PP.configurationVersion),JP.push((3&PP.generalProfileSpace)<<6|(1&PP.generalTierFlag)<<5|31&PP.generalProfileIdc),JP.push(PP.generalProfileCompatibilityFlags>>>24&255),JP.push(PP.generalProfileCompatibilityFlags>>>16&255),JP.push(PP.generalProfileCompatibilityFlags>>>8&255),JP.push(255&PP.generalProfileCompatibilityFlags),JP.push(...PP.generalConstraintIndicatorFlags),JP.push(255&PP.generalLevelIdc),JP.push(240|PP.minSpatialSegmentationIdc>>8&15),JP.push(255&PP.minSpatialSegmentationIdc),JP.push(252|3&PP.parallelismType),JP.push(252|3&PP.chromaFormatIdc),JP.push(248|7&PP.bitDepthLumaMinus8),JP.push(248|7&PP.bitDepthChromaMinus8),JP.push(PP.avgFrameRate>>8&255),JP.push(255&PP.avgFrameRate),JP.push((3&PP.constantFrameRate)<<6|(7&PP.numTemporalLayers)<<3|(1&PP.temporalIdNested)<<2|3&PP.lengthSizeMinusOne),JP.push(255&PP.arrays.length);for(const RP of PP.arrays){JP.push((1&RP.arrayCompleteness)<<7|63&RP.nalUnitType),JP.push(RP.nalUnits.length>>8&255),JP.push(255&RP.nalUnits.length);for(const PP of RP.nalUnits){JP.push(PP.length>>8&255),JP.push(255&PP.length);for(let RP=0;RP<PP.length;RP++)JP.push(PP[RP])}}return new Uint8Array(JP)})(PP),sP=!0}}else{if(!JP)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const PP=NJ(JP.data);if(!PP)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");fP.description=(PP=>{const JP=[];JP.push(PP.configurationVersion),JP.push(PP.avcProfileIndication),JP.push(PP.profileCompatibility),JP.push(PP.avcLevelIndication),JP.push(252|3&PP.lengthSizeMinusOne),JP.push(224|31&PP.sequenceParameterSets.length);for(const RP of PP.sequenceParameterSets){const PP=RP.byteLength;JP.push(PP>>8),JP.push(255&PP);for(let AP=0;AP<PP;AP++)JP.push(RP[AP])}JP.push(PP.pictureParameterSets.length);for(const RP of PP.pictureParameterSets){const PP=RP.byteLength;JP.push(PP>>8),JP.push(255&PP);for(let AP=0;AP<PP;AP++)JP.push(RP[AP])}if((100===PP.avcProfileIndication||110===PP.avcProfileIndication||122===PP.avcProfileIndication||144===PP.avcProfileIndication)&&null!==PP.chromaFormat){rP(null!==PP.bitDepthLumaMinus8),rP(null!==PP.bitDepthChromaMinus8),rP(null!==PP.sequenceParameterSetExt),JP.push(252|3&PP.chromaFormat),JP.push(248|7&PP.bitDepthLumaMinus8),JP.push(248|7&PP.bitDepthChromaMinus8),JP.push(PP.sequenceParameterSetExt.length);for(const RP of PP.sequenceParameterSetExt){const PP=RP.byteLength;JP.push(PP>>8),JP.push(255&PP);for(let AP=0;AP<PP;AP++)JP.push(RP[AP])}}return new Uint8Array(JP)})(PP),sP=!0}const SP=((PP,JP)=>{const RP=PP<0?-1:1;let AP=0,fP=1,sP=1,SP=0,GP=PP=Math.abs(PP);for(;;){const PP=Math.floor(GP),lP=PP*sP+AP,wP=PP*SP+fP;if(wP>JP)return{num:RP*sP,den:SP};if(AP=sP,fP=SP,sP=lP,SP=wP,GP=1/(GP-PP),!isFinite(GP))break}return{num:RP*sP,den:SP}})(1/(PP.metadata.frameRate??df),1e6).den,GP=fP.displayAspectWidth,lP=fP.displayAspectHeight,wP=void 0===GP||void 0===lP?{num:1,den:1}:IJ({num:GP*fP.codedHeight,den:lP*fP.codedWidth}),IP="ap4h"===fP.codec||"ap4x"===fP.codec,gP={muxer:this,track:PP,type:"video",info:{width:fP.codedWidth,height:fP.codedHeight,pixelAspectRatio:wP,decoderConfig:fP,requiresAnnexBTransformation:sP,hasAlphaChannel:IP},timescale:SP,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:PP.source._nominalBitrate??PP.metadata.averageBitrate??0,maxBitrate:PP.source._nominalBitrate??PP.metadata.bitrate??0};return this.trackDatas.push(gP),this.trackDatas.sort(((PP,JP)=>PP.track.id-JP.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),gP}getAudioTrackData(PP,JP,RP){const AP=this.trackDatas.find((JP=>JP.track===PP));if(AP)return AP;OR(RP,PP.source._codec),rP(RP),rP(RP.decoderConfig);const fP={...RP.decoderConfig};let sP=!1;if("aac"===PP.source._codec&&!fP.description){if(!JP)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const PP=ef(oR.tempFromBytes(JP.data));if(!PP)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const RP=xJ[PP.samplingFrequencyIndex],AP=LJ[PP.channelConfiguration];if(void 0===RP||void 0===AP)throw new Error("Invalid ADTS frame header.");fP.description=HJ({objectType:PP.objectType,outputSampleRate:RP,outputNumberOfChannels:AP}),sP=!0}if(!JP){if("ac3"===PP.source._codec||"eac3"===PP.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===PP.source._codec)throw new Error("DTS requires a priming packet.")}const SP={muxer:this,track:PP,type:"audio",info:{numberOfChannels:RP.decoderConfig.numberOfChannels,sampleRate:RP.decoderConfig.sampleRate,decoderConfig:fP,requiresPcmTransformation:!this.isFragmented&&jR.includes(PP.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:sP,primingPacket:JP},timescale:fP.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:PP.source._nominalBitrate??PP.metadata.averageBitrate??0,maxBitrate:PP.source._nominalBitrate??PP.metadata.bitrate??0};return this.trackDatas.push(SP),this.trackDatas.sort(((PP,JP)=>PP.track.id-JP.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),SP}getSubtitleTrackData(PP,JP){const RP=this.trackDatas.find((JP=>JP.track===PP));if(RP)return RP;rR(JP),rP(JP),rP(JP.config);const AP={muxer:this,track:PP,type:"subtitle",info:{config:JP.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:PP.source._nominalBitrate??PP.metadata.averageBitrate??0,maxBitrate:PP.source._nominalBitrate??PP.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(AP),this.trackDatas.sort(((PP,JP)=>PP.track.id-JP.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),AP}async addEncodedVideoPacket(PP,JP,RP){const AP=await this.mutex.acquire();try{const AP=this.getVideoTrackData(PP,JP,RP);let fP=JP.data;if(AP.info.requiresAnnexBTransformation){const PP=[...OJ(fP)].map((PP=>fP.subarray(PP.offset,PP.offset+PP.length)));if(0===PP.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");fP=oJ(PP,4)}this.validateTimestamp(AP.track,JP.timestamp,"key"===JP.type);const sP=this.createSampleForTrack(AP,fP,JP.timestamp,JP.duration,JP.type);await this.registerSample(AP,sP)}finally{AP()}}async addEncodedAudioPacket(PP,JP,RP){const AP=await this.mutex.acquire();try{const AP=this.getAudioTrackData(PP,JP,RP);let fP=JP.data;if(AP.info.requiresAdtsStripping){const PP=ef(oR.tempFromBytes(fP));if(!PP)throw new Error("Expected ADTS frame, didn\'t get one.");const JP=null===PP.crcCheck?7:9;fP=fP.subarray(JP)}this.validateTimestamp(AP.track,JP.timestamp,"key"===JP.type);let sP=JP.timestamp,SP=JP.duration;if(AP.info.requiresPcmTransformation){const PP=nR(AP.info.decoderConfig.codec).sampleSize*AP.info.numberOfChannels;if(SP=fP.byteLength/PP/AP.info.sampleRate,null!==AP.info.expectedNextPcmPacketTimestamp){const PP=sP-AP.info.expectedNextPcmPacketTimestamp;if(PP<.01)sP=AP.info.expectedNextPcmPacketTimestamp;else{const JP=await this.padWithSilence(AP,AP.info.expectedNextPcmPacketTimestamp,PP);sP=AP.info.expectedNextPcmPacketTimestamp+JP}}AP.info.expectedNextPcmPacketTimestamp=sP+SP}const GP=this.createSampleForTrack(AP,fP,sP,SP,JP.type);await this.registerSample(AP,GP)}finally{AP()}}async padWithSilence(PP,JP,RP){const AP=Bf(RP,PP.timescale);if(RP=AP/PP.timescale,AP>0){const{sampleSize:fP,silentValue:sP}=nR(PP.info.decoderConfig.codec),SP=AP*PP.info.numberOfChannels,GP=new Uint8Array(fP*SP).fill(sP),lP=this.createSampleForTrack(PP,new Uint8Array(GP.buffer),JP,RP,"key");await this.registerSample(PP,lP)}return RP}async addSubtitleCue(PP,JP,RP){const AP=await this.mutex.acquire();try{const AP=this.getSubtitleTrackData(PP,RP);this.validateTimestamp(AP.track,JP.timestamp,!0),"webvtt"===PP.source._codec&&(AP.cueQueue.push(JP),await this.processWebVTTCues(AP,JP.timestamp))}finally{AP()}}async processWebVTTCues(PP,JP){for(;PP.cueQueue.length>0;){PP.lastCueEndTimestamp??=Math.min(0,PP.cueQueue[0].timestamp);const RP=new Set([]);for(const lP of PP.cueQueue)rP(lP.timestamp<=JP),rP(PP.lastCueEndTimestamp<=lP.timestamp+lP.duration),RP.add(Math.max(lP.timestamp,PP.lastCueEndTimestamp)),RP.add(lP.timestamp+lP.duration);const AP=[...RP].sort(((PP,JP)=>PP-JP)),fP=AP[0],sP=AP[1]??fP;if(JP<sP)break;if(PP.lastCueEndTimestamp<fP){this.auxWriter.seek(0);const JP=gf();this.auxBoxWriter.writeBox(JP);const RP=this.auxTarget._getSlice(0,this.auxWriter.getPos()),AP=this.createSampleForTrack(PP,RP,PP.lastCueEndTimestamp,fP-PP.lastCueEndTimestamp,"key");await this.registerSample(PP,AP),PP.lastCueEndTimestamp=fP}this.auxWriter.seek(0);for(let JP=0;JP<PP.cueQueue.length;JP++){const RP=PP.cueQueue[JP];if(RP.timestamp>=sP)break;eR.lastIndex=0;const AP=eR.test(RP.text),SP=RP.timestamp+RP.duration;let GP=PP.cueToSourceId.get(RP);if(void 0===GP&&sP<SP&&(GP=PP.nextSourceId++,PP.cueToSourceId.set(RP,GP)),RP.notes){const PP=vf(RP.notes);this.auxBoxWriter.writeBox(PP)}const lP=jf(RP.text,AP?fP:null,RP.identifier??null,RP.settings??null,GP??null);this.auxBoxWriter.writeBox(lP),SP===sP&&PP.cueQueue.splice(JP--,1)}const SP=this.auxTarget._getSlice(0,this.auxWriter.getPos()),GP=this.createSampleForTrack(PP,SP,fP,sP-fP,"key");await this.registerSample(PP,GP),PP.lastCueEndTimestamp=sP}}createSampleForTrack(PP,JP,RP,AP,fP){return{timestamp:RP,decodeTimestamp:RP,duration:AP,data:JP,size:JP.byteLength,type:fP,timescaleUnitsToNextSample:Bf(AP,PP.timescale)}}processTimestamps(PP,JP){if(0===PP.timestampProcessingQueue.length)return;if("audio"===PP.type&&PP.info.requiresPcmTransformation){rP(!this.isFragmented),PP.startTimestampOffset??=PP.timestampProcessingQueue[0].timestamp;let JP=0;for(let RP=0;RP<PP.timestampProcessingQueue.length;RP++){const AP=PP.timestampProcessingQueue[RP];JP+=Bf(AP.duration,PP.timescale)}if(0===PP.timeToSampleTable.length)PP.timeToSampleTable.push({sampleCount:JP,sampleDelta:1});else{kP(PP.timeToSampleTable).sampleCount+=JP}return void(PP.timestampProcessingQueue.length=0)}const RP=PP.timestampProcessingQueue.map((PP=>PP.timestamp)).sort(((PP,JP)=>PP-JP));this.isFragmented?PP.startTimestampOffset??=Math.min(RP[0],0):PP.startTimestampOffset??=RP[0];for(let AP=0;AP<PP.timestampProcessingQueue.length;AP++){const JP=PP.timestampProcessingQueue[AP];JP.decodeTimestamp=RP[AP];const fP=Bf(JP.timestamp-JP.decodeTimestamp,PP.timescale),sP=Bf(JP.duration,PP.timescale);if(null!==PP.lastTimescaleUnits){rP(PP.lastSample);const RP=Bf(JP.decodeTimestamp,PP.timescale,!1),AP=Math.round(RP-PP.lastTimescaleUnits);if(rP(AP>=0),PP.lastTimescaleUnits+=AP,PP.lastSample.timescaleUnitsToNextSample=AP,!this.isFragmented){let JP=kP(PP.timeToSampleTable);if(rP(JP),1===JP.sampleCount){JP.sampleDelta=AP;const RP=PP.timeToSampleTable[PP.timeToSampleTable.length-2];RP&&RP.sampleDelta===AP&&(RP.sampleCount++,PP.timeToSampleTable.pop(),JP=RP)}else JP.sampleDelta!==AP&&(JP.sampleCount--,PP.timeToSampleTable.push(JP={sampleCount:1,sampleDelta:AP}));JP.sampleDelta===sP?JP.sampleCount++:PP.timeToSampleTable.push({sampleCount:1,sampleDelta:sP});const RP=kP(PP.compositionTimeOffsetTable);rP(RP),RP.sampleCompositionTimeOffset===fP?RP.sampleCount++:PP.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:fP})}}else PP.lastTimescaleUnits=Bf(JP.decodeTimestamp,PP.timescale,!1),this.isFragmented||(PP.timeToSampleTable.push({sampleCount:1,sampleDelta:sP}),PP.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:fP}));PP.lastSample=JP}if(PP.timestampProcessingQueue.length=0,rP(PP.lastSample),rP(null!==PP.lastTimescaleUnits),void 0!==JP&&0===PP.lastSample.timescaleUnitsToNextSample){rP("key"===JP.type);const RP=Bf(JP.timestamp,PP.timescale,!1),AP=Math.round(RP-PP.lastTimescaleUnits);PP.lastSample.timescaleUnitsToNextSample=AP}}async registerSample(PP,JP){"key"===JP.type&&this.processTimestamps(PP,JP),PP.timestampProcessingQueue.push(JP),this.isFragmented?(PP.sampleQueue.push(JP),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(PP,JP):await this.addSampleToTrack(PP,JP)}async addSampleToTrack(PP,JP){if(!this.isFragmented&&(PP.samples.push(JP),"reserve"===this.fastStart)){const JP=PP.track.metadata.maximumPacketCount;if(rP(void 0!==JP),PP.samples.length>JP)throw new Error(`Track #${PP.track.id} has already reached the maximum packet count (${JP}). Either add less packets or increase the maximum packet count.`)}let RP=!1;if(PP.currentChunk){PP.currentChunk.startTimestamp=Math.min(PP.currentChunk.startTimestamp,JP.timestamp);const AP=JP.timestamp-PP.currentChunk.startTimestamp;if(this.isFragmented){const fP=this.trackDatas.every((RP=>{if(PP===RP)return"key"===JP.type;const AP=RP.sampleQueue[0];return AP?"key"===AP.type:RP.closed}));AP>=this.minimumFragmentDuration&&fP&&JP.timestamp>this.maxWrittenTimestamp&&(RP=!0,await this.finalizeFragment())}else RP=AP>=.5}else RP=!0;RP&&(PP.currentChunk&&await this.finalizeCurrentChunk(PP),PP.currentChunk={startTimestamp:JP.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),rP(PP.currentChunk),PP.currentChunk.samples.push(JP),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,JP.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,JP.timestamp+JP.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,JP.timestamp))}async finalizeCurrentChunk(PP){if(rP(!this.isFragmented),rP(this.writer),!PP.currentChunk)return;PP.finalizedChunks.push(PP.currentChunk),this.finalizedChunks.push(PP.currentChunk);let JP=PP.currentChunk.samples.length;if("audio"===PP.type&&PP.info.requiresPcmTransformation&&(JP=PP.currentChunk.samples.reduce(((JP,RP)=>JP+Bf(RP.duration,PP.timescale)),0)),0!==PP.compactlyCodedChunkTable.length&&kP(PP.compactlyCodedChunkTable).samplesPerChunk===JP||PP.compactlyCodedChunkTable.push({firstChunk:PP.finalizedChunks.length,samplesPerChunk:JP}),"in-memory"!==this.fastStart){PP.currentChunk.offset=this.writer.getPos();for(const JP of PP.currentChunk.samples)rP(JP.data),this.writer.write(JP.data),JP.data=null;await this.writer.flush()}else PP.currentChunk.offset=0}async interleaveSamples(){let PP=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(rP(this.isFragmented),PP||this.allTracksAreKnown())PP:for(;;){let JP=null,RP=1/0;for(const fP of this.trackDatas){if(!PP&&0===fP.sampleQueue.length&&!fP.closed)break PP;fP.sampleQueue.length>0&&fP.sampleQueue[0].timestamp<RP&&(JP=fP,RP=fP.sampleQueue[0].timestamp)}if(!JP)break;const AP=JP.sampleQueue.shift();await this.addSampleToTrack(JP,AP)}}async finalizeFragment(){let PP=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(rP(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const PP=this.initBoxWriter??this.boxWriter;rP(PP),this.formatOptions.onMoov&&PP.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const JP=gA(this);if(PP.writeBox(JP),this.formatOptions.onMoov){const{data:JP,start:RP}=PP.writer.stopTrackingWrites();this.formatOptions.onMoov(JP,RP)}if(this.isCmaf){rP(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new KR(this.writer);const PP=this.boxWriter.measureBox(lA()),JP=this.boxWriter.measureBox(wA(this,0));this.segmentHeaderSize=PP+JP,this.writer.seek(this.segmentHeaderSize)}}rP(this.writer),rP(this.boxWriter);const JP=this.trackDatas.filter((PP=>PP.currentChunk));if(0===JP.length)return void(PP&&await this.writer.flush());const RP=this.nextFragmentNumber++,AP=Rf(RP,JP),fP=this.writer.getPos(),sP=fP+this.boxWriter.measureBox(AP);let SP=sP+8,GP=1/0;for(let jP=0;jP<JP.length;jP++){const PP=JP[jP];rP(PP.currentChunk),rP(null!==PP.startTimestampOffset),PP.currentChunk.offset=SP,PP.currentChunk.moofOffset=fP,PP.currentChunk.trafIndex=jP,PP.currentChunk.startTimestamp-=PP.startTimestampOffset;for(const JP of PP.currentChunk.samples)SP+=JP.size,JP.timestamp-=PP.startTimestampOffset,JP.decodeTimestamp-=PP.startTimestampOffset;GP=Math.min(GP,PP.currentChunk.startTimestamp)}const lP=SP-sP,wP=lP>=2**32;if(wP)for(const jP of JP)jP.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const IP=Rf(RP,JP);if(this.boxWriter.writeBox(IP),this.formatOptions.onMoof){const{data:PP,start:JP}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(PP,JP,GP)}rP(this.writer.getPos()===sP),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const gP=IA(wP);gP.size=lP,this.boxWriter.writeBox(gP),this.writer.seek(sP+(wP?16:8));for(const jP of JP)for(const PP of jP.currentChunk.samples)this.writer.write(PP.data),PP.data=null;if(this.formatOptions.onMdat){const{data:PP,start:JP}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(PP,JP)}for(const jP of JP)jP.finalizedChunks.push(jP.currentChunk),this.finalizedChunks.push(jP.currentChunk),jP.currentChunk=null;PP&&await this.writer.flush()}async registerSampleFastStartReserve(PP,JP){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(PP,JP)):PP.sampleQueue.push(JP)}async createFastStartReserveMdat(){rP(this.writer),rP(this.boxWriter),this.ensureOneEnabledTrack();const PP=gA(this),JP=this.boxWriter.measureBox(PP)+this.computeSampleTableSizeUpperBound()+4096;rP(null!==this.ftypSize),this.writer.seek(this.ftypSize+JP),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=IA(!0),this.boxWriter.writeBox(this.mdat);for(const RP of this.trackDatas){for(const PP of RP.sampleQueue)await this.addSampleToTrack(RP,PP);RP.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){rP("reserve"===this.fastStart);let PP=0;for(const JP of this.trackDatas){const RP=JP.track.metadata.maximumPacketCount;rP(void 0!==RP),PP+=8*Math.ceil(2/3*RP),PP+=4*RP,PP+=8*Math.ceil(2/3*RP),PP+=12*Math.ceil(2/3*RP),PP+=4*RP,PP+=8*RP}return PP}async onTrackClose(PP){const JP=await this.mutex.acquire(),RP=this.trackDatas.find((JP=>JP.track===PP));RP&&(RP.closed=!0,"subtitle"===RP.type&&"webvtt"===PP.source._codec&&await this.processWebVTTCues(RP,1/0),this.processTimestamps(RP)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),JP()}ensureOneEnabledTrack(){for(const PP of["video","audio","subtitle"]){const JP=this.trackDatas.filter((JP=>JP.type===PP));if(0===JP.length)continue;if(!JP.some((PP=>!1!==PP.track.metadata.disposition?.default))){const PP=JP[0];PP.track.metadata.disposition={...PP.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){rP(this.isFragmented);const PP=await this.mutex.acquire();try{for(const PP of this.trackDatas)"subtitle"===PP.type&&"webvtt"===PP.track.source._codec&&await this.processWebVTTCues(PP,1/0),this.processTimestamps(PP);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{PP()}}async finalize(){const PP=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const RP of this.trackDatas)RP.closed=!0,"subtitle"===RP.type&&"webvtt"===RP.track.source._codec&&await this.processWebVTTCues(RP,1/0),this.processTimestamps(RP);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const RP of this.trackDatas){await this.finalizeCurrentChunk(RP);const PP=Qf(RP);if(PP>0){let JP=0;for(const PP of RP.samples)JP+=PP.size;RP.avgBitrate=Math.round(8*JP/PP)}else RP.avgBitrate=0;let JP=0,AP=0,fP=0;for(let sP=0;sP<RP.samples.length;sP++){const PP=RP.samples[sP];for(AP+=PP.size;PP.decodeTimestamp-RP.samples[JP].decodeTimestamp>=1;)AP-=RP.samples[JP].size,JP++;fP=Math.max(fP,AP)}if(RP.maxBitrate=8*fP,null!==RP.startTimestampOffset)for(let sP=0;sP<RP.samples.length;sP++){const PP=RP.samples[sP];PP.timestamp-=RP.startTimestampOffset,PP.decodeTimestamp-=RP.startTimestampOffset}}if(rP(this.writer),rP(this.boxWriter),"in-memory"===this.fastStart){let PP;this.mdat=IA(!1);for(let RP=0;RP<2;RP++){const JP=gA(this),RP=this.boxWriter.measureBox(JP);PP=this.boxWriter.measureBox(this.mdat);let AP=this.writer.getPos()+RP+PP;for(const fP of this.finalizedChunks){fP.offset=AP;for(const{data:JP}of fP.samples)rP(JP),AP+=JP.byteLength,PP+=JP.byteLength}if(AP<2**32)break;PP>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const JP=gA(this);if(this.boxWriter.writeBox(JP),this.formatOptions.onMoov){const{data:PP,start:JP}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(PP,JP)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=PP,this.boxWriter.writeBox(this.mdat);for(const RP of this.finalizedChunks)for(const PP of RP.samples)rP(PP.data),this.writer.write(PP.data),PP.data=null;if(this.formatOptions.onMdat){const{data:PP,start:JP}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(PP,JP)}}else if(this.isFragmented)if(this.isCmaf){const PP=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(lA()),this.boxWriter.writeBox(wA(this,PP))}else{const PP=this.writer.getPos(),RP=(JP=this.trackDatas,SA("mfra",void 0,[...JP.map(wf),If()]));this.boxWriter.writeBox(RP);const AP=this.writer.getPos()-PP;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(AP)}else{rP(this.mdat);const PP=this.boxWriter.offsets.get(this.mdat);rP(void 0!==PP);const JP=this.writer.getPos()-PP;if(this.mdat.size=JP,this.mdat.largeSize=JP>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:PP,start:JP}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(PP,JP)}const RP=gA(this);if("reserve"===this.fastStart){rP(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(RP);const PP=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:PP})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(RP);if(this.formatOptions.onMoov){const{data:PP,start:JP}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(PP,JP)}}var JP;PP()}}var Mf;!function(PP){PP[PP.EBML=440786851]="EBML",PP[PP.EBMLVersion=17030]="EBMLVersion",PP[PP.EBMLReadVersion=17143]="EBMLReadVersion",PP[PP.EBMLMaxIDLength=17138]="EBMLMaxIDLength",PP[PP.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",PP[PP.DocType=17026]="DocType",PP[PP.DocTypeVersion=17031]="DocTypeVersion",PP[PP.DocTypeReadVersion=17029]="DocTypeReadVersion",PP[PP.Void=236]="Void",PP[PP.Segment=408125543]="Segment",PP[PP.SeekHead=290298740]="SeekHead",PP[PP.Seek=19899]="Seek",PP[PP.SeekID=21419]="SeekID",PP[PP.SeekPosition=21420]="SeekPosition",PP[PP.Duration=17545]="Duration",PP[PP.Info=357149030]="Info",PP[PP.TimestampScale=2807729]="TimestampScale",PP[PP.MuxingApp=19840]="MuxingApp",PP[PP.WritingApp=22337]="WritingApp",PP[PP.Tracks=374648427]="Tracks",PP[PP.TrackEntry=174]="TrackEntry",PP[PP.TrackNumber=215]="TrackNumber",PP[PP.TrackUID=29637]="TrackUID",PP[PP.TrackType=131]="TrackType",PP[PP.FlagEnabled=185]="FlagEnabled",PP[PP.FlagDefault=136]="FlagDefault",PP[PP.FlagForced=21930]="FlagForced",PP[PP.FlagOriginal=21934]="FlagOriginal",PP[PP.FlagHearingImpaired=21931]="FlagHearingImpaired",PP[PP.FlagVisualImpaired=21932]="FlagVisualImpaired",PP[PP.FlagCommentary=21935]="FlagCommentary",PP[PP.FlagLacing=156]="FlagLacing",PP[PP.Name=21358]="Name",PP[PP.Language=2274716]="Language",PP[PP.LanguageBCP47=2274717]="LanguageBCP47",PP[PP.CodecID=134]="CodecID",PP[PP.CodecPrivate=25506]="CodecPrivate",PP[PP.CodecDelay=22186]="CodecDelay",PP[PP.SeekPreRoll=22203]="SeekPreRoll",PP[PP.DefaultDuration=2352003]="DefaultDuration",PP[PP.Video=224]="Video",PP[PP.PixelWidth=176]="PixelWidth",PP[PP.PixelHeight=186]="PixelHeight",PP[PP.DisplayWidth=21680]="DisplayWidth",PP[PP.DisplayHeight=21690]="DisplayHeight",PP[PP.DisplayUnit=21682]="DisplayUnit",PP[PP.AlphaMode=21440]="AlphaMode",PP[PP.Audio=225]="Audio",PP[PP.SamplingFrequency=181]="SamplingFrequency",PP[PP.Channels=159]="Channels",PP[PP.BitDepth=25188]="BitDepth",PP[PP.SimpleBlock=163]="SimpleBlock",PP[PP.BlockGroup=160]="BlockGroup",PP[PP.Block=161]="Block",PP[PP.BlockAdditions=30113]="BlockAdditions",PP[PP.BlockMore=166]="BlockMore",PP[PP.BlockAdditional=165]="BlockAdditional",PP[PP.BlockAddID=238]="BlockAddID",PP[PP.BlockDuration=155]="BlockDuration",PP[PP.ReferenceBlock=251]="ReferenceBlock",PP[PP.Cluster=524531317]="Cluster",PP[PP.Timestamp=231]="Timestamp",PP[PP.Cues=475249515]="Cues",PP[PP.CuePoint=187]="CuePoint",PP[PP.CueTime=179]="CueTime",PP[PP.CueTrackPositions=183]="CueTrackPositions",PP[PP.CueTrack=247]="CueTrack",PP[PP.CueClusterPosition=241]="CueClusterPosition",PP[PP.Colour=21936]="Colour",PP[PP.MatrixCoefficients=21937]="MatrixCoefficients",PP[PP.TransferCharacteristics=21946]="TransferCharacteristics",PP[PP.Primaries=21947]="Primaries",PP[PP.Range=21945]="Range",PP[PP.Projection=30320]="Projection",PP[PP.ProjectionType=30321]="ProjectionType",PP[PP.ProjectionPoseYaw=30323]="ProjectionPoseYaw",PP[PP.ProjectionPosePitch=30324]="ProjectionPosePitch",PP[PP.ProjectionPoseRoll=30325]="ProjectionPoseRoll",PP[PP.Attachments=423732329]="Attachments",PP[PP.AttachedFile=24999]="AttachedFile",PP[PP.FileDescription=18046]="FileDescription",PP[PP.FileName=18030]="FileName",PP[PP.FileMediaType=18016]="FileMediaType",PP[PP.FileData=18012]="FileData",PP[PP.FileUID=18094]="FileUID",PP[PP.Chapters=272869232]="Chapters",PP[PP.Tags=307544935]="Tags",PP[PP.Tag=29555]="Tag",PP[PP.Targets=25536]="Targets",PP[PP.TargetTypeValue=26826]="TargetTypeValue",PP[PP.TargetType=25546]="TargetType",PP[PP.TagTrackUID=25541]="TagTrackUID",PP[PP.TagEditionUID=25545]="TagEditionUID",PP[PP.TagChapterUID=25540]="TagChapterUID",PP[PP.TagAttachmentUID=25542]="TagAttachmentUID",PP[PP.SimpleTag=26568]="SimpleTag",PP[PP.TagName=17827]="TagName",PP[PP.TagLanguage=17530]="TagLanguage",PP[PP.TagString=17543]="TagString",PP[PP.TagBinary=17541]="TagBinary",PP[PP.ContentEncodings=28032]="ContentEncodings",PP[PP.ContentEncoding=25152]="ContentEncoding",PP[PP.ContentEncodingOrder=20529]="ContentEncodingOrder",PP[PP.ContentEncodingScope=20530]="ContentEncodingScope",PP[PP.ContentCompression=20532]="ContentCompression",PP[PP.ContentCompAlgo=16980]="ContentCompAlgo",PP[PP.ContentCompSettings=16981]="ContentCompSettings",PP[PP.ContentEncryption=20533]="ContentEncryption"}(Mf||(Mf={}));Mf.EBML,Mf.Segment,Mf.SeekHead,Mf.Info,Mf.Cluster,Mf.Tracks,Mf.Cues,Mf.Attachments,Mf.Chapters,Mf.Tags;const Uf=new Uint32Array(256);for(let cs=0;cs<256;cs++){let PP=cs<<24;for(let JP=0;JP<8;JP++)PP=2147483648&PP?PP<<1^79764919:PP<<1;Uf[cs]=PP>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const tf=new Uint32Array(256);for(let cs=0;cs<256;cs++){let PP=cs<<24;for(let JP=0;JP<8;JP++)PP=2147483648&PP?PP<<1^79764919:PP<<1;tf[cs]=PP>>>0&4294967295}const bf=PP=>{let JP=4294967295;for(let RP=0;RP<PP.length;RP++){const AP=PP[RP];JP=(JP<<8^tf[JP>>>24^AP])>>>0}return JP},Vf=new Uint8Array(16);{const PP=BP(Vf);Vf[0]=0,PP.setUint16(1,45069,!1),PP.setUint16(3,1,!1),Vf[5]=193,Vf[6]=0,Vf[7]=0,PP.setUint16(8,1,!1),PP.setUint16(10,61440,!1),PP.setUint32(12,bf(Vf.subarray(0,12)),!1)}const Ef=new Uint8Array(0);class uf{constructor(PP,JP,RP,AP){let fP=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,sP=arguments.length>5?arguments[5]:void 0,SP=arguments.length>6?arguments[6]:void 0;if(this.data=PP,this.type=JP,this.timestamp=RP,this.duration=AP,this.sequenceNumber=fP,PP===Ef&&void 0===sP)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===sP&&(sP=PP.byteLength),!(PP instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==JP&&"delta"!==JP)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(RP))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(AP)||AP<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(fP))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(sP)||sP<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==SP&&("object"!==typeof SP||!SP))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==SP?.alpha&&!(SP.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==SP?.alphaByteLength&&(!Number.isInteger(SP.alphaByteLength)||SP.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=sP,this.sideData=SP??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===Ef}get microsecondTimestamp(){return Math.trunc(sJ*this.timestamp)}get microsecondDuration(){return Math.trunc(sJ*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let PP=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:PP,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(PP,JP){if(!(PP instanceof EncodedVideoChunk||PP instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const RP=new Uint8Array(PP.byteLength);return PP.copyTo(RP),new uf(RP,PP.type,PP.timestamp/1e6,(PP.duration??0)/1e6,void 0,void 0,JP)}clone(PP){if(void 0!==PP&&("object"!==typeof PP||null===PP))throw new TypeError("options, when provided, must be an object.");if(void 0!==PP?.data&&!(PP.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==PP?.type&&"key"!==PP.type&&"delta"!==PP.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==PP?.timestamp&&!Number.isFinite(PP.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==PP?.duration&&!Number.isFinite(PP.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==PP?.sequenceNumber&&!Number.isFinite(PP.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==PP?.sideData&&("object"!==typeof PP.sideData||null===PP.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new uf(PP?.data??this.data,PP?.type??this.type,PP?.timestamp??this.timestamp,PP?.duration??this.duration,PP?.sequenceNumber??this.sequenceNumber,this.byteLength,PP?.sideData??this.sideData)}}var Ps;!function(PP){PP[PP.PCM=1]="PCM",PP[PP.IEEE_FLOAT=3]="IEEE_FLOAT",PP[PP.ALAW=6]="ALAW",PP[PP.MULAW=7]="MULAW",PP[PP.EXTENSIBLE=65534]="EXTENSIBLE"}(Ps||(Ps={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let Rs=-1/0,As=-1/0,fs=null;"undefined"!==typeof FinalizationRegistry&&(fs=new FinalizationRegistry((PP=>{const JP=performance.now();"video"===PP.type?(JP-Rs>=1e3&&(hJ._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),Rs=JP),"undefined"!==typeof VideoFrame&&PP.data instanceof VideoFrame&&PP.data.close()):(JP-As>=1e3&&(hJ._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),As=JP),"undefined"!==typeof AudioData&&PP.data instanceof AudioData&&PP.data.close())})));const ss=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(ss);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class Ss{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(PP){}close(){if(this._closingPromise)return;const PP=this._connectedTrack;if(!PP)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===PP.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==PP.output.state&&"finalized"!==PP.output.state&&PP.output._muxer.onTrackClose(PP)})()}async _flushOrWaitForOngoingClose(PP){return this._closingPromise??=(async()=>{await this._flushAndClose(PP),this._closed=!0})()}}class Gs extends Ss{constructor(PP){if(super(),!gR.includes(PP))throw new TypeError(`Invalid video codec \'${PP}\'. Must be one of: ${gR.join(", ")}.`);this._codec=PP}}const ls=(PP,JP)=>{if(PP.metadata.hasOnlyKeyPackets&&"key"!==JP.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class ws extends Gs{constructor(PP){super(PP)}add(PP,JP){if(!(PP instanceof uf))throw new TypeError("packet must be an EncodedPacket.");if(PP.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==JP&&(!JP||"object"!==typeof JP))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),ls(this._connectedTrack,PP),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,PP,JP)}}class Is extends Ss{constructor(PP){if(super(),!yR.includes(PP))throw new TypeError(`Invalid audio codec \'${PP}\'. Must be one of: ${yR.join(", ")}.`);this._codec=PP}}class gs extends Ss{constructor(PP){if(super(),!zR.includes(PP))throw new TypeError(`Invalid subtitle codec \'${PP}\'. Must be one of: ${zR.join(", ")}.`);this._codec=PP}}class vs{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((PP=>gR.includes(PP)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((PP=>yR.includes(PP)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((PP=>zR.includes(PP)))}_codecUnsupportedHint(PP){return""}_isFragmentedIsobmff(){return!1}}class ys extends vs{constructor(){let PP=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!PP||"object"!==typeof PP)throw new TypeError("options must be an object.");if(void 0!==PP.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(PP.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==PP.minimumFragmentDuration&&(!wJ(PP.minimumFragmentDuration)||PP.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==PP.onFtyp&&"function"!==typeof PP.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==PP.onMoov&&"function"!==typeof PP.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==PP.onMdat&&"function"!==typeof PP.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==PP.onMoof&&"function"!==typeof PP.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==PP.metadataFormat&&!["mdir","mdta","udta","auto"].includes(PP.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=PP}getSupportedTrackCounts(){const PP=2**32-1;return{video:{min:0,max:PP},audio:{min:0,max:PP},subtitle:{min:0,max:PP},total:{min:0,max:PP}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(PP){return new Cf(PP,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class zs extends ys{constructor(PP){super(PP)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...gR,...vR,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...zR]}_codecUnsupportedHint(PP){return(new xs).getSupportedCodecs().includes(PP)?" Switching to MOV will grant support for this codec.":""}}class ps extends ys{constructor(PP){super(PP)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...gR,...vR,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...zR]}}class xs extends ys{constructor(PP){super(PP)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...gR,...yR]}_codecUnsupportedHint(PP){return(new zs).getSupportedCodecs().includes(PP)?" Switching to MP4 will grant support for this codec.":""}}const Ls=["video","audio","subtitle"];class Hs{constructor(PP,JP,RP,AP,fP){this.id=PP,this.output=JP,this.type=RP,this.source=AP,this.metadata=fP}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(PP){if(!(PP instanceof Hs))throw new TypeError("other must be an OutputTrack.");if(this===PP)return!1;const JP=gJ(this.metadata.group),RP=gJ(PP.metadata.group);for(const AP of JP){if(this.type!==PP.type&&RP.some((PP=>AP===PP)))return!0;if(RP.some((PP=>AP._pairedGroups.has(PP))))return!0}return!1}}class Zs extends Hs{constructor(PP,JP,RP,AP){super(PP,JP,"video",RP,AP)}}class ns extends Hs{constructor(PP,JP,RP,AP){super(PP,JP,"audio",RP,AP)}}class Ds extends Hs{constructor(PP,JP,RP,AP){super(PP,JP,"subtitle",RP,AP)}}class Ts{constructor(){this._pairedGroups=new Set}pairWith(PP){if(!(PP instanceof Ts))throw new TypeError("other must be an OutputTrackGroup.");if(this===PP)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(PP),PP._pairedGroups.add(this)}}const hs=PP=>{if(!PP||"object"!==typeof PP)throw new TypeError("metadata must be an object.");if(void 0!==PP.languageCode&&(JP=PP.languageCode,!fJ.test(JP)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var JP;if(void 0!==PP.name&&"string"!==typeof PP.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==PP.disposition&&(PP=>{if(!PP||"object"!==typeof PP)throw new TypeError("disposition must be an object.");if(void 0!==PP.default&&"boolean"!==typeof PP.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==PP.primary&&"boolean"!==typeof PP.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==PP.forced&&"boolean"!==typeof PP.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==PP.original&&"boolean"!==typeof PP.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==PP.commentary&&"boolean"!==typeof PP.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==PP.hearingImpaired&&"boolean"!==typeof PP.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==PP.visuallyImpaired&&"boolean"!==typeof PP.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(PP.disposition),void 0!==PP.maximumPacketCount&&(!Number.isInteger(PP.maximumPacketCount)||PP.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==PP.bitrate&&(!Number.isFinite(PP.bitrate)||PP.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==PP.averageBitrate&&(!Number.isFinite(PP.averageBitrate)||PP.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==PP.group&&!(PP.group instanceof Ts)&&(!Array.isArray(PP.group)||PP.group.some((PP=>!(PP instanceof Ts)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class as extends jJ{get target(){const PP="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(PP);const JP=this._getRootTarget();if(GJ(JP))throw new TypeError(PP);return JP}constructor(PP){if(super(),this.state="pending",this.defaultTrackGroup=new Ts,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new EP,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!PP||"object"!==typeof PP)throw new TypeError("options must be an object.");if(!(PP.format instanceof vs))throw new TypeError("options.format must be an OutputFormat.");if(!(PP.target instanceof rf||PP.target instanceof qf))throw new TypeError("options.target must be a Target or a PathedTarget.");if(PP.target instanceof rf&&this._rememberTarget(PP.target),void 0!==PP.initTarget&&!(PP.initTarget instanceof rf)&&"function"!==typeof PP.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==PP.onFinalize&&"function"!==typeof PP.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=PP.format,this.Fg=PP.target,this._onFinalize=PP.onFinalize??null,this._initTarget=PP.initTarget??null,this._initTarget instanceof rf&&this._rememberTarget(this._initTarget),this._muxer=PP.format._createMuxer(this)}_getTargetValidated(PP){rP(this.Fg instanceof qf);const JP=this.Fg.getTarget(PP),RP=PP=>{if(!(PP instanceof rf))throw new TypeError("getTarget must return a Target.");return PP};return GJ(JP)?JP.then(RP):RP(JP)}async _getTarget(PP){rP(this.Fg instanceof qf);const JP=await this._getTargetValidated(PP);return this._emit("target",{target:JP,request:PP,isRoot:PP.isRoot}),"canceled"===this.state?await JP._close():this._rememberTarget(JP),JP}_rememberTarget(PP){this._unfinalizedTargets.add(PP),PP.on("finalized",(()=>this._unfinalizedTargets.delete(PP)),{once:!0})}async _getInitTarget(){if(rP(null!==this._initTarget),this._initTarget instanceof rf)return this._initTarget;const PP=await this._initTarget();return"canceled"===this.state?await PP._close():this._rememberTarget(PP),PP}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.Fg instanceof rf)return this._emit("target",{target:this.Fg,request:null,isRoot:!0}),this._rootTarget=this.Fg,this.Fg;const PP={path:this.Fg.rootPath,isRoot:!0,mimeType:this.format.mimeType},JP=this._getTargetValidated(PP),RP=JP=>("canceled"===this.state?JP._close():this._rememberTarget(JP),this._emit("target",{target:JP,request:PP,isRoot:!0}),this._rootTarget=JP,JP);return GJ(JP)?this._rootTargetPromise=JP.then(RP):RP(JP)}_getRootWriter(PP){return this._rootWriterPromise??=(async()=>{const JP=await this._getRootTarget(),RP=new Of(JP,"boolean"===typeof PP?PP:PP(JP));return RP.start(),RP})()}addVideoTrack(PP){let JP=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(PP instanceof Gs))throw new TypeError("source must be a VideoSource.");if(hs(JP),void 0!==JP.rotation&&![0,90,180,270].includes(JP.rotation))throw new TypeError(`Invalid video rotation: ${JP.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==JP.flip&&"boolean"!==typeof JP.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==JP.transformationMatrix&&(!Array.isArray(JP.transformationMatrix)||9!==JP.transformationMatrix.length||!JP.transformationMatrix.every((PP=>Number.isFinite(PP)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==JP.frameRate&&(!Number.isFinite(JP.frameRate)||JP.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${JP.frameRate}. Must be a positive number.`);if(void 0!==JP.hasOnlyKeyPackets&&"boolean"!==typeof JP.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==JP.canBeTransparent&&"boolean"!==typeof JP.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==JP.decoderConfig&&WR({decoderConfig:JP.decoderConfig},PP._codec),void 0!==JP.primingPacket){if(!(JP.primingPacket instanceof uf))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===JP.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const RP={...JP};return RP.group??=this.defaultTrackGroup,this._addTrack(new Zs(this.tracks.length+1,this,PP,RP))}addAudioTrack(PP){let JP=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(PP instanceof Is))throw new TypeError("source must be an AudioSource.");if(hs(JP),void 0!==JP.decoderConfig&&OR({decoderConfig:JP.decoderConfig},PP._codec),void 0!==JP.primingPacket){if(!(JP.primingPacket instanceof uf))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===JP.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const RP={...JP};return RP.group??=this.defaultTrackGroup,this._addTrack(new ns(this.tracks.length+1,this,PP,RP))}addSubtitleTrack(PP){let JP=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(PP instanceof gs))throw new TypeError("source must be a SubtitleSource.");hs(JP);const RP={...JP};return RP.group??=this.defaultTrackGroup,this._addTrack(new Ds(this.tracks.length+1,this,PP,RP))}setMetadataTags(PP){if((PP=>{if(!PP||"object"!==typeof PP)throw new TypeError("tags must be an object.");if(void 0!==PP.title&&"string"!==typeof PP.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==PP.description&&"string"!==typeof PP.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==PP.artist&&"string"!==typeof PP.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==PP.album&&"string"!==typeof PP.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==PP.albumArtist&&"string"!==typeof PP.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==PP.trackNumber&&(!Number.isInteger(PP.trackNumber)||PP.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==PP.tracksTotal&&(!Number.isInteger(PP.tracksTotal)||PP.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==PP.discNumber&&(!Number.isInteger(PP.discNumber)||PP.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==PP.discsTotal&&(!Number.isInteger(PP.discsTotal)||PP.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==PP.genre&&"string"!==typeof PP.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==PP.date&&(!(PP.date instanceof Date)||Number.isNaN(PP.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==PP.beatsPerMinute&&(!Number.isInteger(PP.beatsPerMinute)||PP.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==PP.lyrics&&"string"!==typeof PP.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==PP.images){if(!Array.isArray(PP.images))throw new TypeError("tags.images, when provided, must be an array.");for(const JP of PP.images){if(!JP||"object"!==typeof JP)throw new TypeError("Each image in tags.images must be an object.");if(!(JP.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof JP.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(JP.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==PP.comment&&"string"!==typeof PP.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==PP.raw){if(!PP.raw||"object"!==typeof PP.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const JP of Object.values(PP.raw))if(null!==JP&&"string"!==typeof JP&&(!Array.isArray(JP)||!JP.every((PP=>"string"===typeof PP)))&&!(JP instanceof Uint8Array)&&!(JP instanceof yJ)&&!(JP instanceof zJ)&&!vJ(JP))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(PP),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=PP}_addTrack(PP){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(PP.source._connectedTrack)throw new Error("Source is already used for a track.");const JP=this.format.getSupportedTrackCounts(),RP=this.tracks.reduce(((JP,RP)=>JP+(RP.type===PP.type?1:0)),0),AP=JP[PP.type].max;if(RP===AP)throw new Error(0===AP?`${this.format._name} does not support ${PP.type} tracks.`:`${this.format._name} does not support more than ${AP} ${PP.type} track`+(1===AP?"":"s")+".");const fP=JP.total.max;if(this.tracks.length===fP)throw new Error(`${this.format._name} does not support more than ${fP} tracks`+(1===fP?"":"s")+" in total.");if(PP.isVideoTrack()){const JP=this.format.getSupportedVideoCodecs();if(0===JP.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(PP.source._codec));if(!JP.includes(PP.source._codec))throw new Error(`Codec \'${PP.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${JP.map((PP=>`\'${PP}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(PP.source._codec))}else if(PP.isAudioTrack()){const JP=this.format.getSupportedAudioCodecs();if(0===JP.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(PP.source._codec));if(!JP.includes(PP.source._codec))throw new Error(`Codec \'${PP.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${JP.map((PP=>`\'${PP}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(PP.source._codec))}else if(PP.isSubtitleTrack()){const JP=this.format.getSupportedSubtitleCodecs();if(0===JP.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(PP.source._codec));if(!JP.includes(PP.source._codec))throw new Error(`Codec \'${PP.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${JP.map((PP=>`\'${PP}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(PP.source._codec))}return this.tracks.push(PP),PP.source._connectedTrack=PP,PP}hasEnoughTracks(){const PP=this.format.getSupportedTrackCounts();for(const RP of Ls){if(this.tracks.reduce(((PP,JP)=>PP+(JP.type===RP?1:0)),0)<PP[RP].min)return!1}const JP=PP.total.min;return!(this.tracks.length<JP)}async start(){const PP=this.format.getSupportedTrackCounts();for(const RP of Ls){const JP=this.tracks.reduce(((PP,JP)=>PP+(JP.type===RP?1:0)),0),AP=PP[RP].min;if(JP<AP)throw new Error(AP===PP[RP].max?`${this.format._name} requires exactly ${AP} ${RP} track${1===AP?"":"s"}.`:`${this.format._name} requires at least ${AP} ${RP} track${1===AP?"":"s"}.`)}const JP=PP.total.min;if(this.tracks.length<JP)throw new Error(JP===PP.total.max?`${this.format._name} requires exactly ${JP} track`+(1===JP?"":"s")+".":`${this.format._name} requires at least ${JP} track`+(1===JP?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(hJ._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const PP=this._mutex.acquire();try{await this._muxer.start();const PP=this.tracks.map((PP=>PP.source._start()));await Promise.all(PP)}finally{(await PP)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const PP=await this._mutex.acquire();try{const PP=this.tracks.map((PP=>PP.source._flushOrWaitForOngoingClose(!0)));await Promise.all(PP),await Promise.all([...this._unfinalizedTargets].map((PP=>PP._close()))),this._unfinalizedTargets.clear()}finally{PP()}})():void("finalized"===this.state&&hJ._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(hJ._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const PP=await this._mutex.acquire();try{const PP=this.tracks.map((PP=>PP.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(PP),await this._muxer.finalize(),this._rootWriterPromise){const PP=await this._rootWriterPromise;PP.finalized||(await PP.flush(),await PP.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(JP){throw this.state="canceled",JP}finally{await Promise.all([...this._unfinalizedTargets].map((PP=>PP._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),PP()}})()}}class Ys{constructor(PP,JP,RP,AP,fP){this.frameDurationS=RP,this.onFragment=fP,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=JP,this.lastTimestampUs=JP;const sP=PP=>{this.boxes.push(PP)};this.output=new as({format:new zs({fastStart:"fragmented",minimumFragmentDuration:AP,onFtyp:sP,onMoov:sP,onMoof:sP,onMdat:PP=>{sP(PP),this.fragmentDone()}}),target:new Ff}),this.source=new ws(PP),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(PP,JP){const RP=new Uint8Array(PP.byteLength);PP.copyTo(RP),this.addData(RP,PP.type,PP.timestamp,JP)}addData(PP,JP,RP,AP){const fP=new uf(PP,JP,(RP-this.firstTimestampUs)/1e6,this.frameDurationS),sP=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,RP),this.pending=this.pending.then((()=>(this.addingTimestampUs=RP,this.source.add(fP,sP?{decoderConfig:AP}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var PP;const JP=is(this.boxes);this.boxes=[],this.onFragment({bytes:JP,endUs:null!==(PP=this.addingTimestampUs)&&void 0!==PP?PP:this.lastTimestampUs+1e6*this.frameDurationS})}}function is(PP){const JP=new Uint8Array(PP.reduce(((PP,JP)=>PP+JP.byteLength),0));let RP=0;for(const AP of PP)JP.set(AP,RP),RP+=AP.byteLength;return JP}class Ws{constructor(PP,JP,RP,AP){this.plan=PP,this.emit=RP,this.onSlotsLow=AP,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=JP}get partCount(){return this.nextIndex}addFragment(PP){let{bytes:JP,endUs:RP}=PP;this.pendingBytes>0&&this.pendingBytes+JP.byteLength>this.plan.maxBytes&&this.emitPending();let AP=0;for(;JP.byteLength-AP>this.plan.maxBytes-this.pendingBytes;){const PP=this.plan.maxBytes-this.pendingBytes;this.hold(JP.subarray(AP,AP+PP)),AP+=PP,this.emitPending()}this.hold(JP.subarray(AP)),this.completeUntilUs=RP,RP-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(PP){this.pending.push(PP),this.pendingBytes+=PP.byteLength}emitPending(){var PP;const JP=is(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(PP=this.completeUntilUs)&&void 0!==PP?PP:this.partStartUs,this.emit({index:this.nextIndex++,bytes:JP,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class ms{constructor(PP,JP,RP,AP){let fP=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,sP=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=PP,this.partPlan=JP,this.post=RP,this.onSegmentEncoded=AP,this.journal=fP,this.onMuxFailed=sP,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(PP){const JP=OP()-PP;(JP<this.epochOffsetMs||JP-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=JP)}recordingMs(PP){return PP/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(PP){const JP=null===this.segment?0:(PP-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||JP>=this.segmentDurationMs))&&(this.pendingCutUs=PP);const RP=this.keyFrameMissed||this.pendingCutUs===PP;return this.cutRequested=!1,this.keyFrameMissed=!1,RP}onChunk(PP,JP,RP){if(null!==JP&&void 0!==JP&&JP.decoderConfig&&(this.decoderConfig=JP.decoderConfig),null!==this.pendingCutUs&&PP.timestamp>=this.pendingCutUs){if("key"!==PP.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(PP.timestamp,RP),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const AP=this.segment;if(null===AP.journalHeader)return AP.mp4.add(PP,this.decoderConfig),PP.byteLength;const fP=new Uint8Array(PP.byteLength);return PP.copyTo(fP),AP.mp4.addData(fP,PP.type,PP.timestamp,this.decoderConfig),AP.chunkTimestampsUs.push(PP.timestamp),AP.unjournaled.push({recordingId:AP.journalHeader.recordingId,segmentId:AP.journalId,index:AP.chunkCount++,timestampUs:PP.timestamp,key:"key"===PP.type,data:fP}),performance.now()-AP.lastJournalMs>=250&&this.journalChunks(AP),PP.byteLength}openSegment(PP,JP){const RP=this.nextJournalId++,AP=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:RP,containerCodec:JP.containerCodec,codec:JP.codec,width:JP.width,height:JP.height,fps:JP.fps,decoderConfig:this.decoderConfig,firstTimestampUs:PP,epochOffsetMs:this.epochOffsetMs}:null,fP=[],sP=new Ws(this.partPlan,PP,(sP=>{this.postPart(RP,JP,PP,sP,null===AP?null:fP)}),(()=>{var PP;(null===(PP=this.segment)||void 0===PP?void 0:PP.journalId)===RP&&this.requestCut()})),SP=this.partPlan.keyframeIntervalMs/1e3*.9,GP=new Ys(JP.containerCodec,PP,1/JP.fps,SP,(PP=>{sP.addFragment(PP)}));return this.post({type:"videoSegmentOpened",journalId:RP}),{mp4:GP,parts:sP,format:JP,journalId:RP,journalHeader:AP,unjournaled:[],chunkTimestampsUs:fP,chunkCount:0,lastJournalMs:performance.now()}}postPart(PP,JP,RP,AP,fP){const{width:sP,height:SP,codec:GP,fps:lP}=JP,{startMs:wP}=function(PP,JP,RP,AP){const fP=PP/1e3+RP;return{startMs:fP,endMs:fP+JP/1e3+1e3/AP}}(RP,0,this.epochOffsetMs,lP),{completeUntilUs:IP}=AP,gP=null===IP?wP:this.recordingMs(IP),jP=AP.bytes.buffer,vP=null===fP||null===IP?null:function(PP,JP){let RP=0,AP=PP.length;for(;RP<AP;){const fP=RP+AP>>1;PP[fP]<JP?RP=fP+1:AP=fP}return RP}(fP,IP);this.post({type:"videoPart",journalId:PP,index:AP.index,bytes:jP,meta:{startMs:wP,endMs:gP,width:sP,height:SP,codec:GP},completeUntilUs:IP,completeUntilIndex:vP},[jP])}journalChunks(PP){const JP=PP.journalHeader;null!==this.journal&&null!==JP&&0!==PP.unjournaled.length&&(JP.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...JP},PP.unjournaled),PP.unjournaled=[],PP.lastJournalMs=performance.now())}closeSegment(PP){const JP=this.segment;this.segment=null,this.pendingCutUs=null,null!==JP&&(PP&&this.onSegmentEncoded(),this.journalChunks(JP),this.finishing=this.finishing.then((async()=>{let PP=null;try{await JP.mp4.finish()}catch(RP){PP=RP}JP.parts.finish(),this.post({type:"videoSegmentClosed",journalId:JP.journalId,parts:JP.parts.partCount}),null!==PP&&(console.error("Failed to finish a session replay video segment.",PP),this.onMuxFailed(PP instanceof Error?PP.message:String(PP)))})).catch((PP=>{console.error("Failed to close a session replay video segment.",PP)})))}whenFinished(){return this.finishing}}function Os(PP,JP){return null!==PP&&JP>=PP}class rs{constructor(PP,JP,RP,AP,fP){let sP=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=PP,this.cssSize=RP,this.post=AP,this.encoderPreference=fP,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new TP,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new vP(function(PP){const JP=gP.map((JP=>jP(PP,JP)));let RP=JP.length-1;for(;RP>0&&JP[RP].maxFps===JP[RP-1].maxFps&&JP[RP].maxMacroblocks===JP[RP-1].maxMacroblocks;)RP--;return RP}(PP)),this.limiter=new LP(PP.maxFps),this.captureFps=PP.maxFps,this.segmenter=new ms(PP.segmentDurationMs,JP,AP,(()=>{this.encoderFailures=0}),sP,(PP=>{this.stopVideo(`Muxer failed: ${PP}`)})),this.still=new iP(AP),this.stats=this.emptyStats()}handleFrame(PP,JP,RP){const AP=performance.now();try{this.stats.deliveredFrames++;const fP=PP.timestamp/1e3;if(this.segmenter.noteFrameArrival(fP),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(fP))return void this.stats.droppedForFpsCap++;if(this.still.offer(PP,this.segmenter.recordingMs(PP.timestamp)),null===RP)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(JP),this.noteCaptureFps(RP,AP),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(Os(this.rebuildDueMs,AP)||Os(this.fpsRebuildDueMs,AP)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=Os(this.rebuildDueMs,AP)?null:this.rebuildDueMs,this.fpsRebuildDueMs=Os(this.fpsRebuildDueMs,AP)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,PP)}finally{PP.close();const JP=performance.now()-AP;this.stats.workerBusyMs+=JP,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,JP),this.maybePostStats(AP)}}resize(PP){0!==PP.width&&0!==PP.height&&(this.cssSize=PP,this.scheduleRebuildIfSizeChanged())}updateHealth(PP,JP){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const RP=this.quality.getLevelIndex(),AP=this.levelLimits().maxMacroblocks,fP=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:PP,pingMs:JP});if(this.backpressureDropsSinceHealth=0,fP){const{maxFps:PP,maxMacroblocks:JP}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:PP,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(PP),this.quality.getLevelIndex()<RP?this.rebuildDueMs=performance.now()+2e3:(null===this.active||JP!==AP||PP<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(PP){return this.hidden=PP,PP?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(PP){this.suspended=!0;const JP=this.operations.then(PP).catch((PP=>{console.error("Session replay encoder operation failed.",PP)})).finally((()=>{this.operations===JP&&(this.suspended=!1)}));return this.operations=JP,JP}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var PP;null===(PP=this.active)||void 0===PP||PP.encoder.close(),this.active=null}async drainAndCloseSegment(){const PP=this.active;null===PP||await async function(PP,JP){let RP;const AP=new Promise((PP=>{RP=setTimeout((()=>{PP(!1)}),JP)}));try{return await Promise.race([PP.then((()=>!0)),AP])}finally{clearTimeout(RP)}}(PP.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(PP,"flush timed out")}encode(PP,JP){const RP=this.segmenter.needsKeyFrame(JP.timestamp)||JP.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;RP&&(this.lastKeyframeUs=JP.timestamp);const AP=this.scaleToEncoder(PP,JP);try{PP.encoder.encode(AP,{keyFrame:RP})}catch(fP){return void(fP instanceof DOMException&&("InvalidStateError"===fP.name||"EncodingError"===fP.name)?this.failEncoder(PP,fP.message):++this.refusedFrames>=30?this.failEncoder(PP,`refused 30 frames in a row: ${String(fP)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",fP))}finally{AP!==JP&&AP.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(PP,JP){let RP=JP;if(!this.scalerFailed)try{RP=this.scaler.scale(JP,PP.size)}catch(AP){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",AP)}return RP.displayWidth===PP.size.width&&RP.displayHeight===PP.size.height||(PP.sentMismatchedFrame=!0),RP}onEncoderOutput(PP,JP,RP){const AP=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(PP,JP,{containerCodec:RP.candidate.containerCodec,codec:RP.candidate.config.codec,width:RP.size.width,height:RP.size.height,fps:RP.fps}),this.stats.workerBusyMs+=performance.now()-AP}noteBackingSize(PP){null!==this.backingSize&&yP(this.backingSize,PP)||(this.backingSize=PP,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(PP,JP){this.captureFps=PP,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=JP+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(PP){return!yP(PP.size,this.targetSize())||PP.maxMacroblocks!==this.levelLimits().maxMacroblocks||PP.fps!==this.encodeFps()}targetSize(){var PP;return function(PP,JP,RP){const AP=JP.width*JP.height<PP.width*PP.height?JP:PP;let fP=zP(Math.max(AP.width,64)),sP=zP(Math.max(AP.height,64));if(pP({width:fP,height:sP})>RP){const PP=fP,JP=sP;for(fP=zP(fP*Math.sqrt(16*RP*16/(fP*sP))),sP=zP(fP*JP/PP);pP({width:fP,height:sP})>RP;)fP-=2,sP=zP(fP*JP/PP)}return{width:fP,height:sP}}(this.cssSize,null!==(PP=this.backingSize)&&void 0!==PP?PP:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||yP(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const PP=performance.now(),JP=this.encodeFps(),RP=this.targetSize(),{maxMacroblocks:AP}=this.levelLimits(),fP=AP/this.config.maxMacroblocks,sP=function(PP){const JP={width:PP.width,height:PP.height,bitrate:PP.bitrate,framerate:PP.maxFps},RP=[],AP=[PP.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],fP=PP.preferQualityLatency?DP:nP;for(const sP of AP)for(const PP of HP)for(const AP of ZP)for(const SP of fP)RP.push({config:{...JP,codec:PP,hardwareAcceleration:sP,bitrateMode:AP,latencyMode:SP,avc:{format:"avc"}},containerCodec:"avc"});return RP.push({config:{...JP,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),RP}({...RP,bitrate:Math.round(xP(this.config,RP,fP)*JP/this.config.maxFps),maxFps:JP,...this.encoderPreference});let SP=null,GP=0;for(let gP=this.firstViableCandidate;gP<sP.length&&null===SP;gP++){const PP=await VideoEncoder.isConfigSupported(sP[gP].config).catch((PP=>(console.warn("VideoEncoder.isConfigSupported threw.",sP[gP].config,PP),null)));null!==PP&&void 0!==PP&&PP.supported&&(SP=sP[gP],GP=gP,this.firstViableCandidate=gP)}if(null===SP)return void this.markUnavailable(`No supported encoder config at ${RP.width}x${RP.height}`);const lP=new VideoEncoder({output:(PP,JP)=>{this.onEncoderOutput(PP,JP,wP)},error:PP=>{this.failEncoder(wP,PP.message)}}),wP={encoder:lP,candidates:sP,candidateIndex:GP,candidate:SP,size:RP,fps:JP,maxMacroblocks:AP,sentMismatchedFrame:!1};this.active=wP,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=Os(this.rebuildDueMs,PP)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{lP.configure(SP.config)}catch(IP){return void this.failEncoder(wP,IP instanceof Error?IP.message:String(IP))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return jP(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(PP,JP){console.error("Session replay encoder failed.",PP.candidate.config,JP),this.active===PP&&(this.active=null,"closed"!==PP.encoder.state&&PP.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(PP,JP,RP){var AP;let fP=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const sP=null===(AP=PP[JP])||void 0===AP?void 0:AP.config.hardwareAcceleration;if(!("prefer-hardware"===sP&&RP||"no-preference"!==sP&&fP))return JP+1;for(let SP=JP+1;SP<PP.length;SP++)if(PP[SP].config.hardwareAcceleration!==sP)return SP;return PP.length}(PP.candidates,PP.candidateIndex,PP.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${JP}`))}stopVideo(PP){if(this.unavailable)return;const JP=this.active;this.active=null,null!==JP&&"closed"!==JP.encoder.state&&JP.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(PP)}markUnavailable(PP){console.warn(`Session replay video stopped: ${PP}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:PP})}))}maybePostStats(PP){var JP,RP,AP,fP;const sP=PP-this.statsWindowStartMs;if(sP<5e3)return;const SP=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:sP,qualityLevel:this.quality.getLevelIndex(),codec:null!==(JP=null===SP||void 0===SP?void 0:SP.candidate.config.codec)&&void 0!==JP?JP:null,hardwareAcceleration:null!==(RP=null===SP||void 0===SP?void 0:SP.candidate.config.hardwareAcceleration)&&void 0!==RP?RP:null,encodeWidth:null!==(AP=null===SP||void 0===SP?void 0:SP.size.width)&&void 0!==AP?AP:0,encodeHeight:null!==(fP=null===SP||void 0===SP?void 0:SP.size.height)&&void 0!==fP?fP:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=PP}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let Xs=null,os=0;function Ns(PP){let JP=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(PP,{transfer:JP})}self.onmessage=PP=>{const JP=PP.data;switch(JP.type){case"init":Xs=new rs(JP.videoConfig,JP.partPlan,JP.cssSize,Ns,JP.encoderPreference,JP.journalRecordingId&&wP.supported?{recordingId:JP.journalRecordingId,journal:new wP}:null);break;case"frame":if(null===Xs){console.warn("Session replay video worker got a frame before its pipeline started"),JP.image.close();break}!function(PP,JP,RP,AP,fP){if(JP instanceof VideoFrame)return void PP.handleFrame(JP,AP,fP);let sP;try{sP=new VideoFrame(JP,{timestamp:RP})}catch(SP){return 0===os++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",SP),void(30===os&&PP.stopVideo(`Bitmap frames keep failing: ${SP instanceof Error?SP.message:String(SP)}`))}finally{JP.close()}os=0,PP.handleFrame(sP,AP,fP)}(Xs,JP.image,JP.timestampUs,JP.OR,JP.captureFps);break;case"resize":Xs.resize(JP.cssSize);break;case"health":Xs.updateHealth(JP.gameFps,JP.pingMs);break;case"hidden":Xs.setHidden(JP.hidden);break;case"flush":Xs.flushSegment();break;case"cut":Xs.cutAtNextFrame();break;case"gameJoined":Xs.gameJoined()}}})();', "Worker", void 0, RP.p + "sessionReplayVideo.worker.acb182b6.worker.js")
    }

    function IJ(PP) {
      return Math.max(2, 2 * Math.floor(PP / 2))
    }

    function gJ(PP) {
      return Math.ceil(PP.width / 16) * Math.ceil(PP.height / 16)
    }
    class jJ {
      constructor(PP) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / PP
      }
      setMaxFps(PP) {
        const JP = 1e3 / PP;
        this.nextDueMs += JP - this.intervalMs, this.intervalMs = JP
      }
      shouldKeep(PP) {
        return !(PP < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = PP - this.nextDueMs > this.intervalMs ? PP + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class vJ {
      constructor(PP, JP, RP) {
        this.budgetMsPerSecond = PP, this.minFps = JP, this.smoothedCostMs = RP
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(PP) {
        const JP = this.paused ? .5 : .05;
        this.smoothedCostMs += (PP - this.smoothedCostMs) * JP
      }
      maxFps(PP) {
        return this.paused ? .1 : Math.min(PP, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class yJ {
      static isSupported() {
        const PP = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== PP && "requestFrame" in PP.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(PP, JP, RP) {
        this.onFrame = JP, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = PP.captureStream(0);
        const AP = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in AP ? AP : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(RP), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const PP of this.stream.getTracks()) PP.stop();
        this.video.srcObject = null
      }
    }
    class zJ {
      constructor(PP, JP, RP, AP, fP) {
        this.worker = PP, this.grab = AP, this.events = fP, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = RP.msPerSecond, this.frameCostFloorMs = RP.frameCostFloorMs, this.budget = new vJ(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = JP, this.captureFps = this.budgetedFps(), this.frameLimiter = new jJ(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(PP) {
        if (this.stop(), this.render = PP, "stream" === this.grab.path) {
          const JP = new yJ(PP.canvas, (PP => {
            this.onStreamFrame(PP)
          }), (PP => {
            this.stream === JP && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${PP instanceof Error?PP.message:String(PP)}`))
          }));
          this.stream = JP
        }
      }
      stop() {
        var PP;
        this.render = null, this.pendingGrab = null, null === (PP = this.stream) || void 0 === PP || PP.close(), this.stream = null
      }
      setMaxFps(PP) {
        this.wantedFps = PP, this.applyFps()
      }
      onAfterRender() {
        const PP = performance.timeOrigin + performance.now(),
          JP = this.render;
        if (null === JP) return;
        const RP = performance.now();
        if (null !== this.pendingGrab) {
          if (RP - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(PP)) return;
        const AP = {
          startMs: RP,
          timestampUs: Math.round(1e3 * PP),
          OR: {
            width: JP.canvas.width,
            height: JP.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, AP) : "bitmap" === this.grab.path ? this.grabBitmap(JP.canvas, AP) : this.grabVideoFrame(JP.canvas, AP)
      }
      requestStreamFrame(PP, JP) {
        this.pendingGrab = JP;
        try {
          PP.request()
        } catch (RP) {
          return this.pendingGrab = null, void this.grabFailed(RP)
        }
        JP.syncMs = performance.now() - JP.startMs
      }
      grabVideoFrame(PP, JP) {
        let RP;
        try {
          RP = new VideoFrame(PP, {
            timestamp: JP.timestampUs
          })
        } catch (AP) {
          return void this.grabFailed(AP)
        }
        this.deliver(RP, JP), this.recordCost(Math.max(2 * (performance.now() - JP.startMs), this.frameCostFloorMs))
      }
      grabBitmap(PP, JP) {
        const RP = this.grab.cssSize(),
          AP = function(PP, JP, RP) {
            const AP = JP.width * JP.height < PP.width * PP.height ? JP : PP;
            let fP = IJ(Math.max(AP.width, 64)),
              sP = IJ(Math.max(AP.height, 64));
            if (gJ({
                width: fP,
                height: sP
              }) > RP) {
              const PP = fP,
                JP = sP;
              for (fP = IJ(fP * Math.sqrt(16 * RP * 16 / (fP * sP))), sP = IJ(fP * JP / PP); gJ({
                  width: fP,
                  height: sP
                }) > RP;) fP -= 2, sP = IJ(fP * JP / PP)
            }
            return {
              width: fP,
              height: sP
            }
          }(0 === RP.width ? JP.OR : RP, JP.OR, this.grab.maxMacroblocks);
        this.pendingGrab = JP, createImageBitmap(PP, {
          resizeWidth: AP.width,
          resizeHeight: AP.height,
          resizeQuality: "low"
        }).then((PP => {
          this.pendingGrab === JP ? (this.pendingGrab = null, this.deliverMeasured(PP, JP)) : PP.close()
        }), (PP => {
          this.pendingGrab === JP && (this.pendingGrab = null, this.grabFailed(PP))
        })), JP.syncMs = performance.now() - JP.startMs
      }
      onStreamFrame(PP) {
        const JP = this.pendingGrab;
        if (null === JP) return;
        this.pendingGrab = null;
        const RP = performance.now();
        let AP;
        try {
          AP = new VideoFrame(PP, {
            timestamp: JP.timestampUs
          })
        } catch (fP) {
          return void this.grabFailed(fP)
        }
        JP.syncMs += performance.now() - RP, this.deliverMeasured(AP, JP)
      }
      deliverMeasured(PP, JP) {
        const RP = performance.now();
        this.deliver(PP, JP), this.recordCost(Math.max(JP.syncMs + performance.now() - RP, this.frameCostFloorMs))
      }
      deliver(PP, JP) {
        const RP = {
          type: "frame",
          image: PP,
          timestampUs: JP.timestampUs,
          OR: JP.OR,
          captureFps: JP.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(RP, [PP])
        } catch (AP) {
          return PP.close(), void this.grabFailed(AP)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(PP) {
        this.budget.record(PP), this.applyFps()
      }
      grabFailed(PP) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", PP);
        !(PP instanceof DOMException && "InvalidStateError" === PP.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${PP instanceof Error?PP.message:String(PP)}`))
      }
      applyFps() {
        const PP = this.budgetedFps();
        if (PP === this.captureFps) return;
        this.captureFps = PP, this.frameLimiter.setMaxFps(PP);
        const JP = this.budgetMsPerSecond > 0 && this.budget.paused;
        JP !== this.paused && (this.paused = JP, this.events.pausedChanged(JP, this.budget.averageCostMs), JP && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var pJ = RP(1554);
    class xJ {
      constructor(PP) {
        this.events = PP, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var PP;
        const JP = (0, pJ.U)().gameRender();
        if (null === JP || JP.canvas === this.canvas) return JP;
        const RP = null !== this.canvas;
        return this.canvas = JP.canvas, this.observe(JP.canvas, null !== (PP = JP.contextEvents) && void 0 !== PP ? PP : JP.canvas), RP ? this.events.onCanvasSwapped(JP) : this.events.onFirstCanvas(JP), JP
      }
      stop() {
        var PP, JP;
        null === (PP = this.resizeObserver) || void 0 === PP || PP.disconnect(), null === (JP = this.listeners) || void 0 === JP || JP.abort()
      }
      observe(PP, JP) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: RP
        } = this.listeners;
        JP.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: RP
        }), JP.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: RP
        });
        const AP = PP.getBoundingClientRect();
        this.size = {
          width: Math.round(AP.width),
          height: Math.round(AP.height)
        }, this.resizeObserver = new ResizeObserver((PP => {
          const JP = PP[PP.length - 1].contentRect,
            RP = {
              width: Math.round(JP.width),
              height: Math.round(JP.height)
            };
          0 !== RP.width && 0 !== RP.height && (this.size = RP, this.events.onResized(RP))
        })), this.resizeObserver.observe(PP)
      }
    }
    const LJ = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      HJ = 12e4;
    class ZJ extends Error {
      constructor(PP, JP) {
        super(JP), this.reason = PP
      }
    }
    class nJ {
      constructor(PP, JP, RP, AP, fP) {
        this.access = PP, this.uploadToken = JP, this.transport = RP, this.callbacks = AP, this.options = fP, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(PP) {
        return this.segments.has(PP)
      }
      open(PP, JP) {
        this.segments.set(PP, {
          journalId: PP,
          sequence: JP,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(PP, JP) {
        const RP = this.segments.get(PP);
        if (void 0 !== RP) {
          RP.parts.push(JP), RP.bytes += JP.bytes.byteLength, !RP.cut && null === RP.totalParts && RP.bytes > this.options.maxHeldBytes / 2 && (RP.cut = !0, this.callbacks.cut());
          for (const PP of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(PP, "byteCap"), this.downUntilMs = this.options.nowMs() + HJ
          }
          this.pump()
        }
      }
      close(PP, JP) {
        const RP = this.segments.get(PP);
        void 0 !== RP && (RP.totalParts = JP, this.pump())
      }
      forget(PP) {
        this.segments.delete(PP)
      }
      releaseAll() {
        for (const PP of this.segments.values()) PP.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: PP.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let PP = 0;
        for (const JP of this.segments.values()) PP += JP.bytes;
        return PP
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let JP = this.nextWork(); null !== JP; JP = this.nextWork()) try {
            await this.advance(JP)
          } catch (PP) {
            const RP = PP instanceof ZJ ? PP.reason : "unreachable",
              AP = "unreachable" === RP || "refused" === RP;
            console.warn(`Session replay part joiner failed on video segment ${JP.sequence}; uploading ${AP?"every held segment":"it"} straight to storage.`, PP), "unreachable" === RP && (this.downUntilMs = this.options.nowMs() + HJ);
            for (const fP of AP ? [...this.segments.values()] : [JP]) this.handBack(fP, RP)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const PP of this.segments.values())
          if (PP.sentParts < PP.parts.length || PP.totalParts === PP.parts.length) return PP;
        return null
      }
      async advance(PP) {
        if (PP.sentParts < PP.parts.length) return this.expectHeld(await this.sendPart(PP, PP.parts[PP.sentParts])), void PP.sentParts++;
        for (let JP = 0; this.owns(PP.journalId); JP++) {
          const RP = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: PP.sequence,
            parts: PP.parts.length
          })));
          if (!this.owns(PP.journalId)) return;
          if ("stored" === RP.outcome && RP.stored.parts === PP.parts.length) return this.segments.delete(PP.journalId), void this.callbacks.stored(PP.journalId, PP.sequence, RP.stored);
          if ("missing" !== RP.outcome || JP >= 2) throw this.failure(RP);
          for (const JP of RP.parts) {
            if (!this.owns(PP.journalId)) return;
            const RP = PP.parts[JP];
            if (void 0 === RP) throw new ZJ("missing", `the joiner asked for part ${JP} of ${PP.parts.length}`);
            this.expectHeld(await this.sendPart(PP, RP))
          }
        }
      }
      sendPart(PP, JP) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: PP.sequence,
          index: JP.index,
          meta: {
            ...JP.meta,
            startMs: Math.round(JP.meta.startMs),
            endMs: Math.round(JP.meta.endMs)
          },
          completeUntilUs: JP.completeUntilUs
        }, JP.bytes)))
      }
      expectHeld(PP) {
        if ("buffered" !== PP.outcome) throw this.failure(PP)
      }
      failure(PP) {
        if ("refused" === PP.outcome) return this.refused = !0, new ZJ("refused", `refused: ${PP.reason}`);
        const JP = "stored" === PP.outcome ? "shortStored" : "missing" === PP.outcome ? "missing" : "closed";
        return new ZJ(JP, `answered ${PP.outcome}`)
      }
      async request(PP) {
        for (let RP = 1;; RP++) {
          try {
            return await PP()
          } catch (JP) {
            if (RP >= 3) throw JP
          }
          await this.options.wait(1e3 * 2 ** (RP - 1))
        }
      }
      handBack(PP, JP) {
        this.segments.delete(PP.journalId) && (this.stats.handBacks[JP]++, this.callbacks.handBack(PP.journalId, PP.sequence, PP.parts, PP.totalParts))
      }
    }
    const DJ = rP.d;
    class TJ {
      constructor(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = PP, this.uploadToken = JP, this.nextTelemetrySequence = RP, this.queuedDomAfter = AP, this.nowMs = fP, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(PP, JP, RP, AP, fP) {
        const sP = this.segment(PP, JP, RP, AP);
        if (void 0 === fP) return void this.request(sP, 0);
        const SP = fP.then((() => {
          this.stopped || this.segments.get(aJ(PP, JP)) !== sP || sP.requested || this.request(sP, 0), this.videoDue === SP && (this.videoDue = null)
        }));
        this.videoDue = SP
      }
      async takeDom(PP) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, PP);
        const JP = this.dom;
        if ((null === JP || void 0 === JP ? void 0 : JP.sequence) !== PP) return;
        this.dom = null;
        const RP = await JP.upload;
        return void 0 !== RP && hJ(RP, this.nowMs()) ? RP.upload : void 0
      }
      async get(PP, JP, RP, AP, fP) {
        const sP = this.segment(PP, JP, RP, fP),
          SP = sP.requests.find((PP => AP >= PP.first && AP < PP.end));
        if (void 0 === this.valid(sP, AP) && void 0 !== SP) {
          const PP = await SP.answer.catch((() => null));
          if (null !== PP && "rejected" in PP) return PP
        }
        let GP = this.valid(sP, AP);
        if (void 0 === GP) {
          const PP = await this.request(sP, AP).answer;
          if ("rejected" in PP) return PP;
          GP = PP[0]
        }
        return GP
      }
      takeTelemetry(PP) {
        const JP = this.telemetry;
        if ((null === JP || void 0 === JP ? void 0 : JP.sequence) === PP) return this.telemetry = null, hJ(JP.held, this.nowMs()) ? JP.held.target : void 0
      }
      peek(PP, JP, RP) {
        const AP = this.segments.get(aJ(PP, JP));
        return void 0 === AP ? void 0 : this.valid(AP, RP)
      }
      expire(PP, JP, RP) {
        const AP = this.segments.get(aJ(PP, JP)),
          fP = null === AP || void 0 === AP ? void 0 : AP.held.get(RP);
        if (void 0 !== AP && void 0 !== fP)
          for (const [sP, SP] of AP.held) SP.expiresAtMs <= fP.expiresAtMs && AP.held.delete(sP)
      }
      stop() {
        this.stopped = !0
      }
      forget(PP, JP) {
        this.segments.delete(aJ(PP, JP))
      }
      segment(PP, JP, RP, AP) {
        const fP = aJ(PP, JP);
        let sP = this.segments.get(fP);
        return void 0 === sP && (sP = {
          kind: PP,
          sequence: JP,
          contentType: RP,
          slots: AP,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(fP, sP)), sP
      }
      valid(PP, JP) {
        const RP = PP.held.get(JP);
        return void 0 !== RP && hJ(RP, this.nowMs()) ? RP.target : void 0
      }
      telemetryToAskFor() {
        const PP = this.nextTelemetrySequence(),
          JP = this.telemetry;
        return this.telemetryAsked === PP || null !== JP && JP.sequence === PP && hJ(JP.held, this.nowMs()) ? null : PP
      }
      domToAskFor() {
        var PP;
        const JP = this.queuedDomAfter(this.domTaken);
        return null === JP || JP.sequence === (null === (PP = this.dom) || void 0 === PP ? void 0 : PP.sequence) ? null : JP
      }
      request(PP, JP) {
        const RP = JP < PP.slots.count ? PP.slots.count : JP + 1,
          AP = this.nowMs();
        PP.requested = !0;
        const fP = "video" === PP.kind ? this.telemetryToAskFor() : null;
        null !== fP && (this.telemetryAsked = fP);
        const sP = "video" === PP.kind ? this.domToAskFor() : null,
          SP = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: PP.kind,
            sequence: PP.sequence,
            contentType: PP.contentType,
            parts: {
              first: JP,
              count: RP - JP,
              maxBytes: PP.slots.maxBytes
            },
            ...null === fP ? {} : {
              nextTelemetry: {
                sequence: fP,
                maxBytes: DJ
              }
            },
            ...null === sP ? {} : {
              dom: sP
            }
          });
        if (null !== sP) {
          const PP = SP.then((PP => {
            if ("rejected" in PP || void 0 === PP.domUpload) return;
            const {
              expiresInSecs: JP,
              ...RP
            } = PP.domUpload;
            return {
              upload: RP,
              expiresAtMs: AP + 1e3 * JP
            }
          }), (() => {
            var PP;
            (null === (PP = this.dom) || void 0 === PP ? void 0 : PP.sequence) === sP.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: sP.sequence,
            upload: PP
          }
        }
        const GP = SP.then((RP => {
            var sP, SP;
            if ("rejected" in RP) return RP;
            const GP = AP + 1e3 * RP.expiresInSecs;
            RP.targets.forEach(((RP, AP) => {
              PP.held.set(JP + AP, {
                target: RP,
                expiresAtMs: GP
              })
            }));
            return null !== fP && fP >= this.nextTelemetrySequence() && (null !== (sP = null === (SP = this.telemetry) || void 0 === SP ? void 0 : SP.sequence) && void 0 !== sP ? sP : -1) <= fP && void 0 !== RP.telemetryTarget && (this.telemetry = {
              sequence: fP,
              held: {
                target: RP.telemetryTarget,
                expiresAtMs: GP
              }
            }), RP.targets
          })),
          lP = {
            first: JP,
            end: RP,
            answer: GP
          };
        PP.requests.push(lP);
        const wP = () => {
          PP.requests.splice(PP.requests.indexOf(lP), 1), null !== fP && this.telemetryAsked === fP && (this.telemetryAsked = null)
        };
        return GP.then(wP, wP), lP
      }
    }

    function hJ(PP, JP) {
      return PP.expiresAtMs - 6e4 > JP
    }

    function aJ(PP, JP) {
      return `${PP}:${JP}`
    }
    const YJ = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function iJ(PP) {
      return new Promise((JP => {
        const RP = () => {
            clearTimeout(AP), window.removeEventListener("online", RP), JP()
          },
          AP = setTimeout(RP, PP);
        window.addEventListener("online", RP)
      }))
    }
    const WJ = ["video", "dom"],
      mJ = "video",
      OJ = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      rJ = "an earlier part of its segment was dropped",
      XJ = new Set([403, 408, 409, 429]),
      oJ = new Set(["RequestTimeout", "IncompleteBody"]);
    class NJ {
      constructor(PP, JP, RP, AP) {
        this.transport = PP, this.uploadToken = JP, this.options = RP, this.callbacks = AP, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new TJ(PP, JP, (() => {
          var PP;
          return null !== (PP = this.nextSequence.get("telemetry")) && void 0 !== PP ? PP : 0
        }), (PP => {
          const JP = this.queue.find((JP => "dom" === JP.kind && JP.sequence > PP));
          return void 0 === JP ? null : {
            sequence: JP.sequence,
            byteLength: JP.bytes.byteLength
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
        return this.queue.map((PP => {
          let {
            kind: JP,
            sequence: RP,
            meta: AP
          } = PP;
          return {
            kind: JP,
            sequence: RP,
            meta: AP
          }
        }))
      }
      openSegment(PP, JP, RP, AP) {
        const fP = this.takeSequence(PP);
        return this.prefetchTargets(PP, fP, JP, RP, AP), fP
      }
      prefetchTargets(PP, JP, RP, AP, fP) {
        this.stopped || this.targets.prefetch(PP, JP, RP, AP, fP)
      }
      peekTarget(PP, JP, RP) {
        return this.targets.peek(PP, JP, RP)
      }
      closeSegment(PP, JP) {
        this.targets.forget(PP, JP), PP === mJ && this.brokenSegments.delete(JP)
      }
      enqueue(PP) {
        var JP, RP, AP;
        const fP = null !== (JP = null !== (RP = null === (AP = PP.part) || void 0 === AP ? void 0 : AP.sequence) && void 0 !== RP ? RP : PP.sequence) && void 0 !== JP ? JP : null;
        if (this.stopped) return this.callbacks.onDropped(PP, "uploader stopped", fP), null;
        if (null !== fP && PP.kind === mJ && this.brokenSegments.has(fP)) return this.callbacks.onDropped(PP, rJ, fP), null;
        "still" === PP.kind && this.removeQueued(PP.kind);
        const sP = {
            ...PP,
            sequence: null !== fP && void 0 !== fP ? fP : this.takeSequence(PP.kind)
          },
          SP = this.queue.findIndex(((JP, RP) => (RP > 0 || !this.uploadInFlight) && OJ[JP.kind] > OJ[PP.kind]));
        return this.queue.splice(-1 === SP ? this.queue.length : SP, 0, sP), this.queuedBytes += PP.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(sP) ? sP.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const PP of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= PP.bytes.byteLength, this.callbacks.onDropped(PP, "uploader stopped", PP.sequence)
      }
      takeSequence(PP) {
        var JP;
        const RP = null !== (JP = this.nextSequence.get(PP)) && void 0 !== JP ? JP : 0;
        return this.nextSequence.set(PP, RP + 1), RP
      }
      removeQueued(PP) {
        for (let JP = this.queue.length - 1; JP >= (this.uploadInFlight ? 1 : 0); JP--)
          if (this.queue[JP].kind === PP) {
            const [PP] = this.queue.splice(JP, 1);
            this.queuedBytes -= PP.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const PP of WJ)
          for (const JP of [!1, !0])
            for (let RP = this.uploadInFlight ? 1 : 0; RP < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const AP = this.queue[RP];
              if (AP.kind !== PP || !0 === AP.dropLast && !JP) {
                RP++;
                continue
              }
              const [fP] = this.queue.splice(RP, 1);
              this.queuedBytes -= fP.bytes.byteLength, this.callbacks.onDropped(fP, "backlog over cap", fP.sequence), this.segmentBroken(fP)
            }
      }
      segmentBroken(PP) {
        if (void 0 !== PP.part && PP.kind === mJ) {
          this.brokenSegments.add(PP.sequence);
          for (let JP = this.queue.length - 1; JP >= (this.uploadInFlight ? 1 : 0); JP--) {
            const RP = this.queue[JP];
            RP.kind === mJ && void 0 !== RP.part && RP.sequence === PP.sequence && (this.queue.splice(JP, 1), this.queuedBytes -= RP.bytes.byteLength, this.callbacks.onDropped(RP, rJ, RP.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const PP = this.queue[0];
            this.uploadInFlight = !0;
            const JP = await this.upload(PP);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= PP.bytes.byteLength, "uploaded" !== JP.type ? (this.callbacks.onDropped(PP, JP.reason, PP.sequence), this.segmentBroken(PP), "refused" !== JP.type || this.stopped || "telemetry" !== PP.kind || (console.warn(`Session replay uploads refused (${JP.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(JP.reason))) : this.callbacks.onUploaded(PP, PP.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(PP) {
        let JP = null,
          RP = 0;
        for (let fP = 1;; fP++) {
          try {
            if (null === JP) {
              const RP = await this.requestTarget(PP);
              if ("rejected" in RP) {
                if (!RP.retryable) return {
                  type: "refused",
                  reason: RP.reason
                };
                throw new Error(`rejected for now: ${RP.reason}`)
              }
              JP = RP
            }
            try {
              "put" === JP.type ? await this.transport.put(JP.url, PP.bytes, PP.contentType, JP.ifNoneMatch) : await this.transport.post(JP.target, PP.bytes, PP.contentType)
            } catch (AP) {
              if (AP instanceof uP.d && null !== AP.status && AP.status < 500 && !XJ.has(AP.status) && (null === AP.storageCode || !oJ.has(AP.storageCode))) return console.warn(`Session replay ${PP.kind} segment ${PP.sequence} refused by storage:`, AP), {
                type: "dropped",
                reason: AP.message
              };
              throw AP
            }
            return {
              type: "uploaded"
            }
          } catch (AP) {
            const fP = AP instanceof Error ? AP.message : String(AP),
              sP = void 0 === PP.part ? "" : ` part ${PP.part.index}`;
            if (console.warn(`Session replay ${PP.kind} segment ${PP.sequence}${sP} upload failed:`, AP), AP instanceof uP.d && (403 === AP.status && (JP = null, void 0 !== PP.part && this.targets.expire(PP.kind, PP.sequence, PP.part.index)), ++RP >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: fP
            }
          }
          const sP = Math.min(3e4, this.options.baseBackoffMs * 2 ** (fP - 1));
          if (await this.options.wait(sP * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(PP) {
        const {
          part: JP
        } = PP;
        if (void 0 !== JP) {
          const RP = await this.targets.get(PP.kind, PP.sequence, PP.contentType, JP.index, JP.slots);
          return "rejected" in RP ? RP : {
            type: "post",
            target: RP
          }
        }
        const RP = "dom" === PP.kind ? await this.targets.takeDom(PP.sequence) : void 0;
        if (void 0 !== RP) return {
          type: "put",
          url: RP.uploadUrl,
          ifNoneMatch: RP.ifNoneMatch
        };
        const AP = "telemetry" === PP.kind && PP.bytes.byteLength <= DJ ? this.targets.takeTelemetry(PP.sequence) : void 0;
        if (void 0 !== AP) return {
          type: "post",
          target: AP
        };
        const fP = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: PP.kind,
          sequence: PP.sequence,
          contentType: PP.contentType,
          byteLength: PP.bytes.byteLength
        });
        return "rejected" in fP ? fP : {
          type: "put",
          url: fP.uploadUrl,
          ifNoneMatch: fP.ifNoneMatch
        }
      }
    }
    class cJ {
      constructor(PP, JP, RP, AP, fP) {
        let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = PP, this.slots = JP, this.manifest = RP, this.journal = AP, this.cut = fP, this.joiner = sP, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(PP, JP) {
        switch (PP.type) {
          case "videoSegmentOpened": {
            var RP, AP;
            if (null !== (RP = this.joiner) && void 0 !== RP && RP.accepting) {
              var fP;
              const JP = this.uploader.takeSequence("video");
              this.joiner.open(PP.journalId, JP), this.openJournalId = PP.journalId, null === (fP = this.journal) || void 0 === fP || fP.videoQueued(PP.journalId, JP);
              break
            }
            const sP = this.uploader.openSegment("video", "video/mp4", this.slots, JP);
            this.segments.set(PP.journalId, {
              sequence: sP,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = PP.journalId, null === (AP = this.journal) || void 0 === AP || AP.videoQueued(PP.journalId, sP);
            break
          }
          case "videoPart": {
            var sP;
            if (null !== (sP = this.joiner) && void 0 !== sP && sP.owns(PP.journalId)) {
              const {
                index: JP,
                bytes: RP,
                meta: AP,
                completeUntilUs: fP,
                completeUntilIndex: sP
              } = PP;
              this.joiner.addPart(PP.journalId, {
                index: JP,
                bytes: RP,
                meta: AP,
                completeUntilUs: fP,
                completeUntilIndex: sP
              });
              break
            }
            const JP = this.segments.get(PP.journalId);
            void 0 !== JP && this.enqueuePart(PP.journalId, JP.sequence, PP);
            break
          }
          case "videoSegmentClosed": {
            var SP;
            if (null !== (SP = this.joiner) && void 0 !== SP && SP.owns(PP.journalId)) {
              var GP;
              if (this.openJournalId === PP.journalId && (this.openJournalId = null), PP.parts > 0) this.joiner.close(PP.journalId, PP.parts);
              else this.joiner.forget(PP.journalId), null === (GP = this.journal) || void 0 === GP || GP.videoSettled(PP.journalId);
              break
            }
            const JP = this.segments.get(PP.journalId);
            if (void 0 === JP) break;
            JP.totalParts = PP.parts, this.openJournalId === PP.journalId && (this.openJournalId = null), this.maybeDone(PP.journalId, JP);
            break
          }
        }
      }
      joinedStored(PP, JP, RP) {
        this.manifest.setVideoSegment(JP, RP.meta, null), this.storedWhole.set(JP, PP)
      }
      joinedHandedBack(PP, JP, RP, AP) {
        const fP = {
          sequence: JP,
          settledParts: 0,
          totalParts: AP,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(PP, fP), this.uploader.prefetchTargets("video", JP, "video/mp4", this.slots);
        for (const sP of RP) this.enqueuePart(PP, JP, sP)
      }
      enqueuePart(PP, JP, RP) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: RP.bytes,
          meta: {
            type: "video",
            meta: RP.meta,
            journalId: PP,
            index: RP.index,
            completeUntilUs: RP.completeUntilUs,
            completeUntilIndex: RP.completeUntilIndex
          },
          part: {
            sequence: JP,
            index: RP.index,
            slots: this.slots
          }
        })
      }
      landed(PP, JP) {
        if (null !== PP.completeUntilUs && PP.meta.endMs > PP.meta.startMs) {
          var RP, AP;
          const fP = this.segments.get(PP.journalId);
          void 0 !== fP && (fP.landedParts = PP.index + 1), this.manifest.setVideoSegment(JP, PP.meta, PP.index + 1), null === (RP = this.journal) || void 0 === RP || RP.videoPartLanded(PP.journalId, {
            partsLanded: PP.index + 1,
            completeUntilUs: PP.completeUntilUs,
            meta: PP.meta
          }, null !== (AP = PP.completeUntilIndex) && void 0 !== AP ? AP : 0)
        }
        this.settled(PP)
      }
      dropped(PP) {
        this.settled(PP), PP.journalId === this.openJournalId && PP.journalId !== this.cutJournalId && (this.cutJournalId = PP.journalId, this.cut())
      }
      listed(PP, JP) {
        if (null !== JP)
          for (const [AP, fP] of this.segments) fP.sequence === PP && (fP.listedParts = Math.max(fP.listedParts, JP), this.maybeDone(AP, fP));
        else {
          const JP = this.storedWhole.get(PP);
          var RP;
          void 0 !== JP && (this.storedWhole.delete(PP), null === (RP = this.journal) || void 0 === RP || RP.videoSettled(JP))
        }
      }
      settled(PP) {
        const JP = this.segments.get(PP.journalId);
        void 0 !== JP && (JP.settledParts++, this.maybeDone(PP.journalId, JP))
      }
      maybeDone(PP, JP) {
        if (null === JP.totalParts || JP.settledParts < JP.totalParts) return;
        const RP = JP.listedParts >= JP.landedParts;
        var AP, fP;
        JP.uploaded || (JP.uploaded = !0, this.uploader.closeSegment("video", JP.sequence), RP || null === (AP = this.journal) || void 0 === AP || AP.videoUploaded(PP));
        RP && (this.segments.delete(PP), null === (fP = this.journal) || void 0 === fP || fP.videoSettled(PP))
      }
    }
    var FJ = RP(5226),
      kJ = RP(6389),
      qJ = RP(6366);
    class eJ {
      constructor(PP, JP) {
        this.deps = PP, this.videoStatus = JP, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new xJ({
          onFirstCanvas: PP => {
            void 0 === PP.noVideo ? this.attachToCanvas(PP) : (0, kJ.o)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = PP.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: PP => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== PP.noVideo ? this.videoUnavailable(PP.noVideo) : null !== this.capture && (this.capture.start(PP), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: PP => {
            this.postToWorker({
              type: "resize",
              cssSize: PP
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
      attachToCanvas(PP) {
        if (null !== this.deps.videoConfig && "no_game" === this.videoStatus) try {
          this.startVideo(PP, this.deps.videoConfig), this.setVideoStatus("not_filmed", null)
        } catch (JP) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", JP), this.videoUnavailable(`video couldn't start: ${JP instanceof Error?JP.message:String(JP)}`)
        }
      }
      startVideo(PP, JP) {
        var RP, AP, fP;
        const sP = new wJ,
          SP = (0, YP.r)(JP),
          GP = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          lP = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => wP), GP),
          wP = new cJ(this.deps.uploader, SP, this.deps.manifest, this.deps.journal, GP, lP);
        sP.onmessage = PP => {
          this.onWorkerMessage(PP.data, wP)
        }, sP.onerror = PP => {
          console.error("Session replay video worker error.", PP.message), this.worker === sP && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${PP.message||"it didn't load"}`))
        }, this.worker = sP, this.uploads = wP, this.joiner = lP, this.deps.debug.joiner = null !== (RP = null === lP || void 0 === lP ? void 0 : lP.stats) && void 0 !== RP ? RP : null, this.videoStarted = !0, this.deps.stills.start();
        const IP = (0, dP.getOperatingSystem)(),
          gP = (0, eP.d)();
        this.postToWorker({
          type: "init",
          videoConfig: JP,
          partPlan: {
            ...SP,
            partDurationMs: JP.partDurationMs,
            keyframeIntervalMs: JP.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: JP.softwareEncoderPlatforms.includes(IP),
            preferQualityLatency: "ios" === IP
          },
          journalRecordingId: null !== (AP = null === (fP = this.deps.journal) || void 0 === fP ? void 0 : fP.recordingId) && void 0 !== AP ? AP : null
        });
        const jP = function(PP, JP, RP, AP) {
          const fP = AP && PP.streamGrabEngines.includes(RP) ? "stream" : PP.videoFrameGrabPlatforms.includes(JP) ? "videoFrame" : "bitmap";
          return {
            path: fP,
            frameCostFloorMs: Math.max(PP.captureFrameCostFloorMs, "stream" === fP ? 2.5 : 0, "ios" === JP ? 3.5 : 0)
          }
        }(JP, IP, gP, yJ.isSupported() && !PP.renderer.endsWith("webgpu"));
        this.capture = new zJ(sP, JP.maxFps, {
          msPerSecond: JP.captureBudgetMsPerSecond,
          frameCostFloorMs: jP.frameCostFloorMs
        }, {
          path: jP.path,
          maxMacroblocks: JP.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: PP => {
            this.endVideo(), this.videoStopped("stopped_error", PP)
          },
          pausedChanged: qJ.j
        }), this.capture.start(PP)
      }
      createJoiner(PP, JP, RP) {
        return new nJ(PP, this.deps.recording.uploadToken, new JJ(PP.url), {
          stored: (PP, RP, AP) => {
            JP().joinedStored(PP, RP, AP), this.deps.pageExit.segmentLanded()
          },
          handBack: (PP, RP, AP, fP) => {
            JP().joinedHandedBack(PP, RP, AP, fP)
          },
          cut: RP
        }, {
          wait: iJ,
          nowMs: Date.now,
          maxHeldBytes: LJ[this.deps.platformType]
        })
      }
      onWorkerMessage(PP, JP) {
        var RP, AP, fP, sP;
        switch (PP.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), JP.onWorkerMessage(PP, "videoSegmentOpened" === PP.type ? null === (RP = this.deps.dom()) || void 0 === RP ? void 0 : RP.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(PP, document.hidden);
            break;
          case "stats":
            fP = this.deps.debug, sP = PP.stats, fP.workerStats.push(sP), fP.workerStats.length > 120 && fP.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(PP.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = PP.level, null === (AP = this.capture) || void 0 === AP || AP.setMaxFps(PP.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, WP.e)(),
              level: PP.level,
              maxFps: PP.maxFps,
              reason: PP.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${PP.level} (${PP.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(PP.reason)
        }
      }
      videoUnavailable(PP) {
        var JP, RP;
        null === (JP = this.capture) || void 0 === JP || JP.stop(), this.capture = null, null === (RP = this.worker) || void 0 === RP || RP.terminate(), this.worker = null, this.videoStopped("stopped_error", PP)
      }
      videoStopped(PP, JP) {
        (0, kJ.o)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = JP, "stopped_error" === PP && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(PP, JP))
      }
      setVideoStatus(PP, JP) {
        this.videoStatus = PP, (0, kJ.o)(PP) || (0, FJ.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, qJ.m)(PP, JP)
      }
      maybeLogStats(PP) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const JP = Math.round(1e3 * PP.encodedFrames / PP.windowMs);
        console.warn(`Session replay stats: ${JP} fps encoded, ${PP.encodeWidth}x${PP.encodeHeight} ${PP.hardwareAcceleration}`)
      }
      onCellular() {
        (0, kJ.o)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var PP;
        null === (PP = this.capture) || void 0 === PP || PP.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const JP = this.worker;
        this.worker = null, setTimeout((() => {
          null === JP || void 0 === JP || JP.terminate()
        }), 15e3)
      }
      postToWorker(PP) {
        var JP;
        null === (JP = this.worker) || void 0 === JP || JP.postMessage(PP)
      }
    }
    const dJ = 3 * rP.d / 4,
      KJ = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var BJ = RP(44028);
    const QJ = {
        count: 1,
        maxBytes: YP.l
      },
      CJ = "image/jpeg";
    class MJ {
      constructor(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rP.g;
        this.uploader = PP, this.manifest = JP, this.relay = RP, this.keepalive = AP, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(PP, JP) {
        let {
          bytes: RP,
          small: AP,
          atMs: fP
        } = PP;
        const sP = RP.byteLength <= QJ.maxBytes ? RP : AP;
        null !== sP && (this.latest = {
          bytes: sP,
          small: AP,
          atMs: fP
        }, JP && this.upload())
      }
      upload() {
        var PP, JP;
        const RP = this.latest;
        if (this.stopped || null === RP || RP.atMs <= (null !== (PP = null === (JP = this.queued) || void 0 === JP ? void 0 : JP.atMs) && void 0 !== PP ? PP : -1 / 0)) return;
        const AP = this.takeSequence();
        this.queued = {
          atMs: RP.atMs,
          sequence: AP
        }, this.uploader.enqueue({
          kind: "still",
          contentType: CJ,
          bytes: RP.bytes,
          meta: {
            type: "still",
            atMs: RP.atMs,
            sequence: AP
          },
          part: {
            sequence: AP,
            index: 0,
            slots: QJ
          }
        })
      }
      landed(PP) {
        this.manifest.setStill(PP.atMs, PP.sequence), this.uploader.closeSegment("still", PP.sequence)
      }
      dropped(PP) {
        this.uploader.closeSegment("still", PP.sequence)
      }
      beacon() {
        var PP, JP, RP, AP;
        const fP = this.latest;
        if (this.stopped || null === fP || fP.atMs <= (null !== (PP = null === (JP = this.manifest.contents.still) || void 0 === JP ? void 0 : JP.atMs) && void 0 !== PP ? PP : -1 / 0)) return;
        const sP = (null === (RP = this.queued) || void 0 === RP ? void 0 : RP.atMs) === fP.atMs ? this.queued : null;
        if (null !== sP && this.keepalive.isInFlight(CJ)) return void this.manifest.setStill(fP.atMs, sP.sequence);
        const SP = null !== (AP = null === sP || void 0 === sP ? void 0 : sP.sequence) && void 0 !== AP ? AP : this.nextSequence,
          GP = this.uploader.peekTarget("still", SP, 0);
        if (void 0 !== GP)
          for (const lP of [fP.bytes, fP.small])
            if (null !== lP && this.sendBeacon(GP, lP)) return null === sP && this.takeSequence(), void this.manifest.setStill(fP.atMs, SP)
      }
      sendBeacon(PP, JP) {
        var RP, AP;
        const fP = null !== (RP = null === (AP = this.relay) || void 0 === AP ? void 0 : AP.beacon({
          method: "POST",
          url: PP.url,
          fields: PP.fields
        }, JP, CJ, this.keepalive)) && void 0 !== RP ? RP : null;
        if (null !== fP) return fP;
        const {
          form: sP,
          byteLength: SP
        } = (0, BJ.k)(PP, JP, CJ);
        return this.keepalive.sendUploadBeacon(PP.url, sP, SP)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const PP = this.nextSequence++;
        return this.prefetchNext(), PP
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, CJ, QJ)
      }
    }
    var UJ = RP(6374),
      tJ = RP(44033),
      bJ = RP(44039),
      VJ = RP(44046),
      EJ = RP(8592),
      uJ = RP(8600);

    function PR(PP) {
      return 50 * Math.floor(PP / 50)
    }
    class JR {
      constructor() {
        this.writer = new EJ.c((0, WP.e)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(PP, JP, RP) {
        null !== PP && (this.setActionBits(PP.getActionBits(), (0, WP.e)()), this.setPointerLocked(PP.isPointerLocked(), (0, WP.e)()), this.unsubscribers.push(PP.onKey(((PP, JP, AP, fP, sP, SP) => {
          const GP = (0, uJ.e)(PP);
          sP || !RP ? this.writer.writeKey(PR(SP), GP, JP, AP, fP) : 0 !== GP && null === (0, uJ.g)(PP) && this.writer.writeKey(PR(SP), 0, JP, AP, fP)
        })), PP.onActions(((PP, JP) => {
          this.setActionBits(PP, JP)
        })), PP.onPointerLock(((PP, JP) => {
          this.setPointerLocked(PP, JP)
        })))), this.unsubscribers.push((0, pJ.K)((() => {
          const PP = (0, pJ.g)();
          this.writer.writeFrame((0, WP.e)() - PP, PP), this.framesSinceFpsSample++, JP()
        })))
      }
      writeState(PP, JP) {
        this.writer.writeState((0, WP.e)(), {
          backingWidth: PP.canvas.width,
          backingHeight: PP.canvas.height,
          cssWidth: PP.cssWidth,
          cssHeight: PP.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: PP.renderer,
          pingMs: PP.pingMs,
          hidden: JP,
          qualityLevel: PP.qualityLevel
        })
      }
      writeEvent(PP) {
        this.writer.writeEvent((0, WP.e)(), PP)
      }
      sampleFps() {
        const PP = performance.now(),
          JP = PP - this.lastFpsSampleMs,
          RP = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = PP, this.framesSinceFpsSample = 0, 0 === RP || JP <= 0 ? null : 1e3 * RP / JP
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const PP = this.writer.chunkStartMs,
          JP = (0, WP.e)(),
          RP = this.writer.takeChunk(JP);
        return 0 !== this.actionBits && this.writer.writeActions(JP, this.actionBits), this.pointerLocked && this.writer.writeEvent(JP, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: RP,
          startMs: PP,
          endMs: JP
        }
      }
      stop() {
        for (const PP of this.unsubscribers) PP();
        this.unsubscribers = []
      }
      setPointerLocked(PP, JP) {
        PP !== this.pointerLocked && (this.pointerLocked = PP, this.writer.writeEvent(JP, PP ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(PP, JP) {
        PP !== this.actionBits && (this.actionBits = PP, this.writer.writeActions(PR(JP), PP))
      }
    }
    var RR = RP(44052);
    class AR {
      constructor(PP, JP) {
        var RP;
        this.recording = PP, this.telemetry = new JR, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const AP = JP.dryRun ? null : null !== (RP = PP.partJoiner) && void 0 !== RP ? RP : null,
          fP = null === AP ? null : (0, EP.k)(RJ(AP)),
          SP = JP.dryRun ? new BJ.c : new BJ.g((0, OP.b)().segmentUploadUrl, {
            relay: fP
          }),
          GP = JP.dryRun ? function(PP) {
            var JP, RP, AP, fP;
            const SP = sP[PP],
              GP = MP("replayLowMemoryFps");
            return {
              ...SP,
              maxFps: null !== (JP = MP("replayMaxFps")) && void 0 !== JP ? JP : SP.maxFps,
              maxMacroblocks: null !== (RP = MP("replayMaxMacroblocks")) && void 0 !== RP ? RP : SP.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (AP = MP("replayCaptureBudgetMs")) && void 0 !== AP ? AP : SP.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (fP = MP("replayCaptureCostFloorMs")) && void 0 !== fP ? fP : SP.captureFrameCostFloorMs,
              softwareEncoderPlatforms: UP("replayEncoder", "software", "hardware", SP.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: UP("replayGrab", "videoFrame", "bitmap", SP.videoFrameGrabPlatforms),
              streamGrabEngines: tP(SP.streamGrabEngines),
              lowMemoryVideo: null === GP ? SP.lowMemoryVideo : {
                ...SP.lowMemoryVideo,
                maxFps: GP
              }
            }
          }(JP.platformType) : PP.videoConfig && (wP = PP.videoConfig, IP = JP.platformType, {
            ...sP[IP],
            ...wP
          });
        var wP, IP;
        const gP = (0, kJ.e)(GP);
        this.videoConfig = GP && (0, kJ.i)(GP), (0, FJ.k)((0, kJ.o)(gP) ? "video" : "dom_only", PP), this.manifest = new FP(PP.recordingId, PP.uploadToken, !JP.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: PP.expiresAtMs - 6e4,
          onSend: PP => {
            var JP;
            null === (JP = this.journal) || void 0 === JP || JP.manifestSent(PP)
          },
          onListed: PP => {
            let {
              list: JP,
              value: RP
            } = PP;
            var AP, fP;
            if ("videoSegments" === JP) null === (AP = this.video.uploads) || void 0 === AP || AP.listed(RP.sequence, null !== (fP = RP.parts) && void 0 !== fP ? fP : null);
            else if ("telemetrySegments" === JP) {
              var sP;
              null === (sP = this.journal) || void 0 === sP || sP.telemetrySettled(RP.sequence)
            } else {
              var SP;
              null === (SP = this.journal) || void 0 === SP || SP.domSettled(RP.sequence)
            }
          }
        }), !JP.dryRun && VJ.e.supported && (this.journal = new sJ(new VJ.e, PP, this.manifest.contents, (0, OP.b)())), this.debug = function() {
          const PP = {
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
          return window.sessionReplayDebug = PP, PP
        }(), this.uploader = new NJ(SP, PP.uploadToken, {
          ...YJ,
          maxBacklogBytes: KJ[JP.platformType],
          wait: iJ
        }, {
          onUploaded: (PP, JP) => {
            var RP;
            this.debug.uploadedBytesByKind[PP.kind] = (null !== (RP = this.debug.uploadedBytesByKind[PP.kind]) && void 0 !== RP ? RP : 0) + PP.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(PP.meta, JP, PP.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (PP, JP, RP) => {
            var AP;
            if (console.warn(`Session replay dropped a ${PP.kind} segment: ${JP}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === PP.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (AP = this.video.uploads) || void 0 === AP || AP.dropped(PP.meta);
            else if ("still" === PP.meta.type) this.stills.dropped(PP.meta);
            else if ("telemetry" === PP.meta.type && null !== RP) {
              var fP;
              null === (fP = this.journal) || void 0 === fP || fP.telemetrySettled(RP)
            } else if ("dom" === PP.meta.type && null !== RP) {
              var sP;
              null === (sP = this.journal) || void 0 === sP || sP.domSettled(RP)
            }
          },
          onStopped: PP => {
            this.stop(`uploads refused: ${PP}`)
          }
        }), this.stills = new MJ(this.uploader, this.manifest, fP), this.pageExit = new SJ({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var PP, JP;
            null === (PP = this.dom) || void 0 === PP || PP.cut(), null === (JP = this.dom) || void 0 === JP || JP.cutAfterNextBatch()
          },
          postToWorker: PP => {
            this.video.postToWorker(PP)
          },
          writeEvent: PP => {
            this.telemetry.writeEvent(PP)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var PP;
            null === (PP = this.video.joiner) || void 0 === PP || PP.releaseAll()
          }
        }), this.video = new eJ({
          recording: PP,
          videoConfig: this.videoConfig,
          joinerAccess: AP,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: JP.dryRun ? {
            logStats: !0 === BP.h.getItem("replayLogStats")
          } : CP,
          platformType: JP.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, gP);
        const jP = JP.dryRun ? function() {
          var PP;
          const JP = null !== (PP = (0, QP.g)() ? KP.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== PP ? PP : BP.h.getItem("replayPostHogHost");
          return "string" === typeof JP && JP.length > 0 ? {
            apiHost: JP,
            projectApiKey: "dry-run"
          } : null
        }() : PP.posthog;
        if (this.ownFpsMonitor = null === jP ? new RR.e({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, lP.m.subscribe("sessionReplayLowFps", (PP => {
            let {
              low: JP
            } = PP;
            this.isStopped || this.onLowFps(JP)
          })), lP.m.subscribe("sessionReplayStayProgress", (PP => {
            !this.isStopped && this.manifest.updateCurrentStay(PP) && this.manifest.sendSoon()
          })), lP.m.subscribe("sessionReplayGameQuit", (PP => {
            let {
              reasons: JP,
              gameName: RP
            } = PP;
            JP.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(RP) && this.pageExit.sendManifest()
          })), null !== JP.currentGame && (this.listStay(JP.currentGame), lP.m.lg("sessionReplayStayOpened", JP.currentGame.gameNameWithVariation)), this.start(PP.expiresAtMs), this.dom = null, null !== jP) {
          const RP = new hP(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: PP => this.isStopped || this.pageExit.isHiding || document.hidden && !PP
          }, this.journal, new aP.c, JP.dryRun ? null : new qP(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = RP, (0, qJ.b)({
            recording: PP,
            posthog: jP,
            videoStatus: this.video.videoStatus,
            dryRun: JP.dryRun,
            timelineJournal: this.journal,
            onDomBatch: PP => {
              RP.add(PP)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var PP, JP;
        return null !== (PP = null === (JP = this.videoConfig) || void 0 === JP ? void 0 : JP.manifestIntervalMs) && void 0 !== PP ? PP : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(PP) {
        const {
          lobbyName: JP,
          ...RP
        } = PP;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === JP ? RP : {
          ...RP,
          lobbyName: JP
        })
      }
      gameJoined(PP) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(PP), lP.m.lg("sessionReplayStayOpened", PP.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(PP, JP) {
        this.isStopped || (this.manifest.addCreatorGrant(PP, JP), this.manifest.send())
      }
      onLowFps(PP) {
        this.lowFpsOpen = PP, PP && this.manifest.flagCurrentGame("lowFps")
      }
      start(PP) {
        const JP = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var PP;
          this.flushTelemetry(), null === (PP = this.dom) || void 0 === PP || PP.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, PP - Date.now() - 6e4))), this.pageExit.listen(JP), this.telemetry.attach((0, bJ.e)(), (() => {
          var PP;
          null === (PP = this.video.capture) || void 0 === PP || PP.onAfterRender()
        }), (0, SP.x)(this.recording));
        for (const RP of ["error", "unhandledrejection"]) window.addEventListener(RP, (PP => {
          (0, tJ.c)(PP) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: JP
        });
        (0, kJ.g)((() => {
          this.video.onCellular()
        }), JP), null !== this.journal && (0, UJ.e)(JP)
      }
      stop(PP) {
        var JP, RP;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${PP}`), this.debug.stoppedReason = PP, this.lifetime.abort();
          for (const PP of this.timers) clearTimeout(PP);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, qJ.n)(), this.telemetry.stop(), this.flushTelemetry(), null === (JP = this.dom) || void 0 === JP || JP.cut(), null === (RP = this.dom) || void 0 === RP || RP.close(), this.video.endVideo(), this.manifest.send(), (0, FJ.k)("events_only", this.recording)
        }
      }
      onStateTick() {
        var PP, JP;
        const RP = this.video.canvasWatch.check();
        if (null === RP) return;
        const {
          cssSize: AP
        } = this.video.canvasWatch, fP = GP.e.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (PP = RP.backing) && void 0 !== PP ? PP : RP.canvas,
          cssWidth: AP.width,
          cssHeight: AP.height,
          renderer: RP.renderer,
          pingMs: fP,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= dJ && this.flushTelemetry();
        const sP = this.telemetry.sampleFps(),
          SP = document.hidden ? null : sP;
        if (null === (JP = this.ownFpsMonitor) || void 0 === JP || JP.addSample(SP, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: SP,
            pingMs: fP
          }), null !== this.video.capture) {
          const {
            averageMs: PP,
            fps: JP,
            grabPath: RP
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: PP,
            budgetFps: JP,
            grabPath: RP
          }
        }
      }
      onSegmentUploaded(PP, JP, RP) {
        var AP;
        if ("video" === PP.type) null === (AP = this.video.uploads) || void 0 === AP || AP.landed(PP, JP);
        else if ("still" === PP.type) this.stills.landed(PP);
        else if ("dom" === PP.type) {
          var fP;
          null === (fP = this.journal) || void 0 === fP || fP.domLanded(JP, PP.chunk), this.manifest.addDomSegment({
            sequence: JP,
            ...PP.chunk
          })
        } else {
          var sP;
          null === (sP = this.journal) || void 0 === sP || sP.telemetryLanded(JP, RP, PP.startMs, PP.endMs), this.manifest.addTelemetrySegment(JP, PP.startMs, PP.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: PP,
          startMs: JP,
          endMs: RP
        } = this.telemetry.takeChunk(), AP = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: PP,
          meta: {
            type: "telemetry",
            startMs: JP,
            endMs: RP
          }
        });
        var fP;
        null !== AP && (null === (fP = this.journal) || void 0 === fP || fP.telemetryQueued(AP, PP, JP, RP));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  37086: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP,
      e: () => fP,
      g: () => GP,
      i: () => sP,
      k: () => SP
    });
    const AP = 4194304,
      fP = 16777216,
      sP = 25,
      SP = 4096,
      GP = 8192
  },
  37079: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      c: () => lP,
      f: () => fP,
      i: () => GP,
      j: () => SP,
      l: () => IP,
      o: () => wP,
      r: () => gP
    });
    var AP = RP(37086);
    const fP = "/v1/part",
      sP = "/v1/finish",
      SP = "/v1/release",
      GP = "/v1/relay",
      lP = AP.c,
      wP = 6e4,
      IP = 15e3;

    function gP(PP) {
      return Math.ceil(PP / 16384 * 1e3)
    }
  },
  8592: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => YP,
      d: () => iP
    });
    var AP = RP(8600);
    const fP = 827609666,
      sP = 2,
      SP = 1,
      GP = 13,
      lP = 1,
      wP = 2,
      IP = 3,
      gP = 4,
      jP = 5,
      vP = 7,
      yP = 19,
      zP = 6,
      pP = 7,
      xP = 7,
      LP = 1,
      HP = 2,
      ZP = 4,
      nP = 65535,
      DP = 10,
      TP = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      hP = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function aP(PP) {
      return Math.max(0, Math.min(nP, Math.round(PP)))
    }
    class YP {
      constructor(PP) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(PP)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - GP
      }
      writeFrame(PP, JP) {
        this.reserve(vP);
        const RP = this.view,
          AP = this.length;
        RP.setUint8(AP, lP), RP.setUint32(AP + 1, this.timeUnits(PP), !0), RP.setUint16(AP + 5, aP(100 * JP), !0), this.length += vP
      }
      writeState(PP, JP) {
        this.reserve(yP);
        const RP = this.view,
          AP = this.length;
        RP.setUint8(AP, wP), RP.setUint32(AP + 1, this.timeUnits(PP), !0), RP.setUint16(AP + 5, aP(JP.backingWidth), !0), RP.setUint16(AP + 7, aP(JP.backingHeight), !0), RP.setUint16(AP + 9, aP(JP.cssWidth), !0), RP.setUint16(AP + 11, aP(JP.cssHeight), !0), RP.setUint16(AP + 13, aP(100 * JP.devicePixelRatio), !0), RP.setUint8(AP + 15, TP.indexOf(JP.renderer)), RP.setUint16(AP + 16, null === JP.pingMs ? nP : aP(Math.min(JP.pingMs, nP - 1)), !0), RP.setUint8(AP + 18, (JP.hidden ? 1 : 0) | (7 & JP.qualityLevel) << 1), this.length += yP
      }
      writeEvent(PP, JP) {
        this.reserve(zP);
        const RP = this.length;
        this.view.setUint8(RP, IP), this.view.setUint32(RP + 1, this.timeUnits(PP), !0), this.view.setUint8(RP + 5, hP.indexOf(JP)), this.length += zP
      }
      writeActions(PP, JP) {
        this.reserve(pP);
        const RP = this.length;
        this.view.setUint8(RP, gP), this.view.setUint32(RP + 1, this.timeUnits(PP), !0), this.view.setUint16(RP + 5, JP, !0), this.length += pP
      }
      writeKey(PP, JP, RP, AP, fP) {
        this.reserve(xP);
        const sP = this.length;
        this.view.setUint8(sP, jP), this.view.setUint32(sP + 1, this.timeUnits(PP), !0), this.view.setUint8(sP + 5, JP), this.view.setUint8(sP + 6, (RP ? LP : 0) | (AP ? HP : 0) | (fP ? ZP : 0)), this.length += xP
      }
      takeChunk(PP) {
        const JP = this.buffer.slice(0, this.length);
        return this.startChunk(PP), JP
      }
      startChunk(PP) {
        this.baseEpochMs = PP, this.view.setUint32(0, fP, !0), this.view.setUint8(4, sP), this.view.setFloat64(5, PP, !0), this.length = GP
      }
      timeUnits(PP) {
        return Math.max(0, Math.round((PP - this.baseEpochMs) * DP))
      }
      reserve(PP) {
        if (this.length + PP <= this.buffer.byteLength) return;
        const JP = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(JP).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = JP, this.view = new DataView(JP)
      }
    }

    function iP(PP) {
      const JP = new DataView(PP),
        RP = PP.byteLength < GP ? 0 : JP.getUint8(4);
      if (RP < SP || RP > sP || JP.getUint32(0, !0) !== fP) throw new Error(`Not a version ${SP}-${sP} replay telemetry chunk`);
      const aP = JP.getFloat64(5, !0),
        YP = {
          baseEpochMs: aP,
          inputRecorded: RP >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        iP = PP => aP + JP.getUint32(PP, !0) / DP;
      let WP = GP;
      for (; WP < PP.byteLength;) {
        const PP = JP.getUint8(WP);
        if (PP === lP) YP.frames.push({
          atMs: iP(WP + 1),
          cpuFrameMs: JP.getUint16(WP + 5, !0) / 100
        }), WP += vP;
        else if (PP === wP) {
          var mP;
          const PP = JP.getUint16(WP + 16, !0),
            RP = JP.getUint8(WP + 18);
          YP.states.push({
            atMs: iP(WP + 1),
            backingWidth: JP.getUint16(WP + 5, !0),
            backingHeight: JP.getUint16(WP + 7, !0),
            cssWidth: JP.getUint16(WP + 9, !0),
            cssHeight: JP.getUint16(WP + 11, !0),
            devicePixelRatio: JP.getUint16(WP + 13, !0) / 100,
            renderer: null !== (mP = TP[JP.getUint8(WP + 15)]) && void 0 !== mP ? mP : "unknown",
            pingMs: PP === nP ? null : PP,
            hidden: 1 === (1 & RP),
            qualityLevel: RP >> 1 & 7
          }), WP += yP
        } else if (PP === IP) {
          var OP;
          YP.events.push({
            atMs: iP(WP + 1),
            event: null !== (OP = hP[JP.getUint8(WP + 5)]) && void 0 !== OP ? OP : "none"
          }), WP += zP
        } else if (PP === gP && YP.inputRecorded) YP.actions.push({
          atMs: iP(WP + 1),
          bits: JP.getUint16(WP + 5, !0)
        }), WP += pP;
        else {
          if (PP !== jP || !YP.inputRecorded) throw new Error(`Unknown replay telemetry record type ${PP} at byte ${WP}`);
          {
            var rP;
            const PP = JP.getUint8(WP + 6);
            YP.keys.push({
              atMs: iP(WP + 1),
              code: null !== (rP = AP.d[JP.getUint8(WP + 5)]) && void 0 !== rP ? rP : AP.d[0],
              down: 0 !== (PP & LP),
              bound: 0 !== (PP & HP),
              inPlay: 0 !== (PP & ZP)
            }), WP += xP
          }
        }
      }
      return YP
    }
  },
  39393: PP => {
    PP.exports = function(PP, JP, RP, AP) {
      var fP = self || window;
      try {
        try {
          var sP;
          try {
            sP = new fP.Blob([PP])
          } catch (wP) {
            (sP = new(fP.BlobBuilder || fP.WebKitBlobBuilder || fP.MozBlobBuilder || fP.MSBlobBuilder)).append(PP), sP = sP.getBlob()
          }
          var SP = fP.URL || fP.webkitURL,
            GP = SP.createObjectURL(sP),
            lP = new fP[JP](GP, RP);
          return SP.revokeObjectURL(GP), lP
        } catch (wP) {
          return new fP[JP]("data:application/javascript,".concat(encodeURIComponent(PP)), RP)
        }
      } catch (wP) {
        if (!AP) throw Error("Inline worker is not supported");
        return new fP[JP](AP, RP)
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);