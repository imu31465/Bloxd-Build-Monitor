export const id = 65;
export const ids = [65];
export const modules = {
  41961: (CC, DC, lC) => {
    function oC() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function aC(CC) {
      return CC instanceof Uint8Array && (!oC() || !Buffer.isBuffer(CC))
    }

    function PC(CC) {
      return CC instanceof ArrayBuffer
    }

    function AC(CC) {
      return !!oC() && Buffer.isBuffer(CC)
    }
    var KC = lC(41968).b,
      LC = lC(41970).b,
      vC = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    DC.e = function(CC) {
      if (!aC(CC) && !PC(CC) && !AC(CC)) throw new TypeError(vC);
      var DC = !1,
        lC = !1;
      aC(CC) ? DC = !0 : PC(CC) && (lC = !0, CC = new Uint8Array(CC));
      var oC, KC, bC, cC = new LC(CC),
        hC = cC.maxCompressedLength();
      if (DC ? (oC = new Uint8Array(hC), bC = cC.compressToBuffer(oC)) : lC ? (oC = new ArrayBuffer(hC), KC = new Uint8Array(oC), bC = cC.compressToBuffer(KC)) : (oC = Buffer.alloc(hC), bC = cC.compressToBuffer(oC)), !oC.slice) {
        var kC = new Uint8Array(Array.prototype.slice.call(oC, 0, bC));
        if (DC) return kC;
        if (lC) return kC.buffer;
        throw new Error("Not implemented")
      }
      return oC.slice(0, bC)
    }
  },
  41970: (CC, DC) => {
    var lC = new Array(15);

    function oC(CC, DC) {
      return 506832829 * CC >>> DC
    }

    function aC(CC, DC) {
      return CC[DC] + (CC[DC + 1] << 8) + (CC[DC + 2] << 16) + (CC[DC + 3] << 24)
    }

    function PC(CC, DC, lC) {
      return CC[DC] === CC[lC] && CC[DC + 1] === CC[lC + 1] && CC[DC + 2] === CC[lC + 2] && CC[DC + 3] === CC[lC + 3]
    }

    function AC(CC, DC, lC, oC, aC) {
      return lC <= 60 ? (oC[aC] = lC - 1 << 2, aC += 1) : lC < 256 ? (oC[aC] = 240, oC[aC + 1] = lC - 1, aC += 2) : (oC[aC] = 244, oC[aC + 1] = lC - 1 & 255, oC[aC + 2] = lC - 1 >>> 8, aC += 3),
        function(CC, DC, lC, oC, aC) {
          var PC;
          for (PC = 0; PC < aC; PC++) lC[oC + PC] = CC[DC + PC]
        }(CC, DC, oC, aC, lC), aC + lC
    }

    function KC(CC, DC, lC, oC) {
      return oC < 12 && lC < 2048 ? (CC[DC] = 1 + (oC - 4 << 2) + (lC >>> 8 << 5), CC[DC + 1] = 255 & lC, DC + 2) : (CC[DC] = 2 + (oC - 1 << 2), CC[DC + 1] = 255 & lC, CC[DC + 2] = lC >>> 8, DC + 3)
    }

    function LC(CC, DC, lC, oC) {
      for (; oC >= 68;) DC = KC(CC, DC, lC, 64), oC -= 64;
      return oC > 64 && (DC = KC(CC, DC, lC, 60), oC -= 60), KC(CC, DC, lC, oC)
    }

    function vC(CC, DC, KC, vC, bC) {
      for (var cC = 1; 1 << cC <= KC && cC <= 14;) cC += 1;
      var hC = 32 - (cC -= 1);
      "undefined" === typeof lC[cC] && (lC[cC] = new Uint16Array(1 << cC));
      var kC, QC = lC[cC];
      for (kC = 0; kC < QC.length; kC++) QC[kC] = 0;
      var rC, yC, iC, XC, RC, EC, xC, nC, wC, uC, jC = DC + KC,
        SC = DC,
        BC = DC,
        sC = !0;
      if (KC >= 15)
        for (rC = jC - 15, iC = oC(aC(CC, DC += 1), hC); sC;) {
          EC = 32, XC = DC;
          do {
            if (yC = iC, xC = EC >>> 5, EC += 1, XC = (DC = XC) + xC, DC > rC) {
              sC = !1;
              break
            }
            iC = oC(aC(CC, XC), hC), RC = SC + QC[yC], QC[yC] = DC - SC
          } while (!PC(CC, DC, RC));
          if (!sC) break;
          bC = AC(CC, BC, DC - BC, vC, bC);
          do {
            for (nC = DC, wC = 4; DC + wC < jC && CC[DC + wC] === CC[RC + wC];) wC += 1;
            if (DC += wC, bC = LC(vC, bC, nC - RC, wC), BC = DC, DC >= rC) {
              sC = !1;
              break
            }
            QC[oC(aC(CC, DC - 1), hC)] = DC - 1 - SC, RC = SC + QC[uC = oC(aC(CC, DC), hC)], QC[uC] = DC - SC
          } while (PC(CC, DC, RC));
          if (!sC) break;
          iC = oC(aC(CC, DC += 1), hC)
        }
      return BC < jC && (bC = AC(CC, BC, jC - BC, vC, bC)), bC
    }

    function bC(CC) {
      this.array = CC
    }
    bC.prototype.maxCompressedLength = function() {
      var CC = this.array.length;
      return 32 + CC + Math.floor(CC / 6)
    }, bC.prototype.compressToBuffer = function(CC) {
      var DC, lC = this.array,
        oC = lC.length,
        aC = 0,
        PC = 0;
      for (PC = function(CC, DC, lC) {
          do {
            DC[lC] = 127 & CC, (CC >>>= 7) > 0 && (DC[lC] += 128), lC += 1
          } while (CC > 0);
          return lC
        }(oC, CC, PC); aC < oC;) PC = vC(lC, aC, DC = Math.min(oC - aC, 65536), CC, PC), aC += DC;
      return PC
    }, DC.b = bC
  },
  41968: (CC, DC) => {
    var lC = [0, 255, 65535, 16777215, 4294967295];

    function oC(CC, DC, lC, oC, aC) {
      var PC;
      for (PC = 0; PC < aC; PC++) lC[oC + PC] = CC[DC + PC]
    }

    function aC(CC, DC, lC, oC) {
      var aC;
      for (aC = 0; aC < oC; aC++) CC[DC + aC] = CC[DC - lC + aC]
    }

    function PC(CC) {
      this.array = CC, this.pos = 0
    }
    PC.prototype.readUncompressedLength = function() {
      for (var CC, DC, lC = 0, oC = 0; oC < 32 && this.pos < this.array.length;) {
        if (CC = this.array[this.pos], this.pos += 1, (DC = 127 & CC) << oC >>> oC !== DC) return -1;
        if (lC |= DC << oC, CC < 128) return lC;
        oC += 7
      }
      return -1
    }, PC.prototype.uncompressToBuffer = function(CC) {
      for (var DC, PC, AC, KC, LC = this.array, vC = LC.length, bC = this.pos, cC = 0; bC < LC.length;)
        if (DC = LC[bC], bC += 1, 0 === (3 & DC)) {
          if ((PC = 1 + (DC >>> 2)) > 60) {
            if (bC + 3 >= vC) return !1;
            AC = PC - 60, PC = 1 + ((PC = LC[bC] + (LC[bC + 1] << 8) + (LC[bC + 2] << 16) + (LC[bC + 3] << 24)) & lC[AC]), bC += AC
          }
          if (bC + PC > vC) return !1;
          oC(LC, bC, CC, cC, PC), bC += PC, cC += PC
        } else {
          switch (3 & DC) {
            case 1:
              PC = 4 + (DC >>> 2 & 7), KC = LC[bC] + (DC >>> 5 << 8), bC += 1;
              break;
            case 2:
              if (bC + 1 >= vC) return !1;
              PC = 1 + (DC >>> 2), KC = LC[bC] + (LC[bC + 1] << 8), bC += 2;
              break;
            case 3:
              if (bC + 3 >= vC) return !1;
              PC = 1 + (DC >>> 2), KC = LC[bC] + (LC[bC + 1] << 8) + (LC[bC + 2] << 16) + (LC[bC + 3] << 24), bC += 4
          }
          if (0 === KC || KC > cC) return !1;
          aC(CC, cC, KC, PC), cC += PC
        } return !0
    }, DC.b = PC
  },
  41948: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      SessionReplayRecorder: () => Dl
    });
    const oC = {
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
      aC = {
        ...oC,
        maxFps: 15,
        bitrate: 5e5,
        maxMacroblocks: 2040,
        captureBudgetMsPerSecond: 60,
        skipLowMemoryDevices: !0
      },
      PC = {
        desktop: oC,
        mobile: aC,
        tablet: aC
      };
    var AC = lC(4048),
      KC = lC(29),
      LC = lC(35814),
      vC = lC(4876);
    const bC = [2, 4, 9, 3],
      cC = vC.h,
      hC = [cC.MouseInteraction, cC.MouseMove, cC.TouchMove],
      kC = [cC.MouseMove, cC.MouseInteraction, cC.Scroll, cC.ViewportResize, cC.Input, cC.TouchMove, cC.MediaInteraction, cC.Drag],
      QC = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function rC(CC) {
      if ("object" !== typeof CC || null === CC || Array.isArray(CC)) return !1;
      const DC = CC.timestamp;
      return "number" === typeof DC && DC > 0 && DC <= 864e13
    }

    function yC(CC) {
      var DC;
      return CC.type === vC.e.IncrementalSnapshot ? null === (DC = CC.data) || void 0 === DC ? void 0 : DC.source : void 0
    }
    class iC {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(CC) {
        this.eventCount++;
        const DC = yC(CC);
        this.timestamps.push(CC.timestamp), this.active.push(function(CC) {
          var DC;
          return kC.includes(yC(CC)) || CC.type === vC.e.Custom && (null === (DC = CC.data) || void 0 === DC ? void 0 : DC.tag) === vC.l.active
        }(CC));
        const lC = function(CC) {
          var DC;
          const lC = CC.data;
          if (CC.type === vC.e.Custom && "$json_ld" === (null === lC || void 0 === lC ? void 0 : lC.tag)) return;
          const oC = "string" === typeof(null === lC || void 0 === lC ? void 0 : lC.href) ? lC.href.trim() : void 0,
            aC = "string" === typeof(null === lC || void 0 === lC || null === (DC = lC.payload) || void 0 === DC ? void 0 : DC.href) ? lC.payload.href.trim() : void 0;
          return oC || aC || void 0
        }(CC);
        lC && this.addUrl(lC), DC === cC.MouseInteraction && bC.includes(CC.data.type) && this.clickCount++, DC === cC.Input && this.keypressCount++, hC.includes(DC) && this.mouseActivityCount++;
        const oC = CC.data;
        if (CC.type === vC.e.Plugin && "rrweb/console@1" === (null === oC || void 0 === oC ? void 0 : oC.plugin)) {
          var aC;
          const CC = QC.get(null === (aC = oC.payload) || void 0 === aC ? void 0 : aC.level);
          "warn" === CC ? this.consoleWarnCount++ : "error" === CC ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(CC) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: CC,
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
      addUrl(CC) {
        const DC = CC.slice(0, LC.r);
        this.firstUrl ??= DC, this.urls.size < LC.o && !this.urls.has(DC) && this.urlsLength + DC.length <= LC.l && (this.urls.add(DC), this.urlsLength += DC.length)
      }
      activeMs() {
        var CC;
        const DC = this.timestamps.map(((CC, DC) => DC)).sort(((CC, DC) => this.timestamps[CC] - this.timestamps[DC]));
        let lC = 0,
          oC = null,
          aC = 0;
        for (const AC of DC) {
          const CC = this.timestamps[AC],
            DC = this.active[AC],
            KC = !oC || DC && !oC.isActive || oC.isActive && aC + 5e3 < CC;
          var PC;
          if (aC = DC ? CC : aC, KC) null !== (PC = oC) && void 0 !== PC && PC.isActive && (lC += Math.max(1, oC.end - oC.start)), oC = {
            start: CC,
            end: CC,
            isActive: DC
          };
          else oC.end = CC
        }
        return null !== (CC = oC) && void 0 !== CC && CC.isActive && (lC += Math.max(1, oC.end - oC.start)), Math.floor(lC)
      }
    }
    const XC = LC.i / 3;
    class RC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = CC, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new iC, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get yc() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(CC) {
        const DC = CC.events.filter(rC),
          lC = DC.map((DC => JSON.stringify([CC.windowId, DC]) + "\n"));
        if (0 === lC.length) return [];
        const oC = [],
          aC = lC.reduce(((CC, DC) => CC + DC.length), 0);
        !this.yc && this.chars + aC > this.chunkChars && oC.push(this.finish());
        let PC = !1;
        return DC.forEach(((CC, DC) => {
          const aC = lC[DC];
          !this.yc && this.chars + aC.length > this.chunkChars && (oC.push(this.finish()), PC = !1), PC || (this.counter.addMessage(), PC = !0), this.counter.addEvent(CC), this.lines.push(aC), this.chars += aC.length, this.startMs = Math.min(this.startMs, CC.timestamp), this.endMs = Math.max(this.endMs, CC.timestamp), this.holdsSnapshot ||= CC.type === vC.e.FullSnapshot || CC.type === vC.e.Meta
        })), oC.filter((CC => null !== CC))
      }
      finish() {
        if (this.yc) return null;
        const {
          startMs: CC,
          endMs: DC,
          counter: lC,
          holdsSnapshot: oC,
          chunkIndex: aC,
          tailedChars: PC
        } = this, AC = {
          text: this.lines.join(""),
          startMs: CC,
          endMs: DC,
          counter: lC,
          holdsSnapshot: oC,
          chunkIndex: aC,
          tailedChars: PC
        };
        return this.reset(), AC
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > XC) return null;
        const CC = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, CC
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new iC, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function EC(CC) {
      let {
        text: DC
      } = CC;
      return DC.length <= XC
    }

    function xC(CC) {
      const {
        text: DC,
        startMs: lC,
        endMs: oC,
        counter: aC,
        chunkIndex: PC,
        tailedChars: AC
      } = CC;
      return AC !== DC.length && EC(CC) ? {
        chunkIndex: PC,
        fromChar: AC,
        text: DC.slice(AC),
        startMs: lC,
        endMs: oC,
        summary: aC.finish(0)
      } : null
    }

    function nC(CC, DC) {
      let {
        startMs: lC,
        endMs: oC,
        counter: aC,
        holdsSnapshot: PC
      } = CC, {
        bytes: AC,
        inflatedBytes: KC
      } = DC;
      return AC.byteLength > LC.e || KC > LC.i ? (console.warn(`Session replay: dropped a ${KC}-byte page recording chunk, over the size limits`), null) : {
        bytes: AC,
        startMs: lC,
        endMs: oC,
        summary: aC.finish(KC),
        holdsSnapshot: PC
      }
    }
    var wC = lC(41957);
    class uC {
      constructor(CC, DC, lC, oC) {
        this.uploader = CC, this.timing = DC, this.journal = lC, this.packer = oC, this.writer = new RC, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(CC) {
        this.pack(this.writer.add(CC)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const DC = this.journal;
        null === DC || null !== this.tailTimer || this.writer.yc || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const CC = this.writer.takeTail();
          null !== CC && DC.domTail(CC)
        }), 3e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const CC = this.writer.finish();
        this.pack(null === CC ? [] : [CC])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.yc) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const CC = this.packing[this.packing.length - 1];
        return void 0 !== CC ? new Promise((DC => {
          const lC = CC.onQueued;
          CC.onQueued = () => {
            null === lC || void 0 === lC || lC(), DC()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(CC) {
        const DC = CC.filter((CC => {
            const DC = function(CC) {
              let {
                text: DC
              } = CC;
              return DC.length <= LC.i || (console.warn(`Session replay: dropped a page recording chunk of ${DC.length} characters, over the size limits`), !1)
            }(CC);
            var lC;
            DC || (null === (lC = this.journal) || void 0 === lC || lC.domTailDropped(CC.chunkIndex));
            return DC
          })),
          lC = this.journalWorks() && DC.every((CC => EC(CC))) && this.packing.every((CC => CC.journalled));
        if (this.timing.packsNow(lC)) {
          for (const CC of DC) this.packing.push({
            text: CC,
            packed: null,
            journalled: this.tailHolds(CC)
          });
          for (const CC of [...this.packing]) this.packHere(CC);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const oC of DC) {
          const CC = null === this.journal ? null : xC(oC);
          null !== CC && this.journal.domTail(CC);
          const DC = {
            text: oC,
            packed: null,
            journalled: this.tailHolds(oC)
          };
          this.packing.push(DC), this.packer.pack(oC.text).then((CC => {
            DC.packed = CC, this.queuePacked()
          }), (() => {
            this.packHere(DC), this.queuePacked()
          }))
        }
      }
      packHere(CC) {
        const DC = this.packing.indexOf(CC);
        if (!(DC < 0)) try {
          CC.packed ??= (0, wC.c)(CC.text.text)
        } catch (aC) {
          var lC, oC;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", aC), this.packing.splice(DC, 1), null === (lC = this.journal) || void 0 === lC || lC.domTailDropped(CC.text.chunkIndex), null === (oC = CC.onQueued) || void 0 === oC || oC.call(CC)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(CC) {
        return this.journalWorks() && EC(CC)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: CC,
            packed: DC,
            onQueued: lC
          } = this.packing.shift();
          this.enqueue(CC.chunkIndex, nC(CC, DC)), null === lC || void 0 === lC || lC()
        }
      }
      enqueue(CC, DC) {
        var lC;
        if (null === DC) return void(null === (lC = this.journal) || void 0 === lC || lC.domTailDropped(CC));
        const {
          startMs: oC,
          endMs: aC,
          summary: PC,
          holdsSnapshot: AC
        } = DC, KC = DC.bytes.buffer, LC = {
          startMs: oC,
          endMs: aC,
          byteLength: KC.byteLength,
          summary: PC
        }, vC = this.uploader.enqueue({
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: KC,
          meta: {
            type: "dom",
            chunk: LC
          },
          dropLast: AC
        });
        var bC, cC;
        null === vC ? null === (bC = this.journal) || void 0 === bC || bC.domTailDropped(CC) : null === (cC = this.journal) || void 0 === cC || cC.domQueued(vC, KC, LC, CC)
      }
    }
    var jC = lC(41974);
    var SC = lC(41976),
      BC = lC(4299),
      sC = lC(125),
      ZC = lC(137),
      UC = lC(46),
      TC = lC(5743);
    const dC = {
      logStats: !1
    };

    function MC(CC) {
      const DC = UC.i.getItem(CC);
      return "number" === typeof DC && Number.isFinite(DC) ? DC : null
    }

    function IC(CC, DC, lC, oC) {
      const aC = UC.i.getItem(CC);
      return aC === DC ? [(0, sC.getOperatingSystem)()] : aC === lC ? [] : oC
    }

    function eC(CC) {
      const DC = UC.i.getItem("replayGrab");
      return "stream" === DC ? [(0, BC.d)()] : "videoFrame" === DC || "bitmap" === DC ? [] : CC
    }
    var qC = lC(35807),
      tC = lC(1331),
      FC = lC(41986),
      JC = lC(41991),
      OC = lC(41993);

    function VC(CC) {
      return `replayJoiner/${CC}`
    }
    class HC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FC.f;
        this.baseUrl = CC, this.keepalive = DC
      }
      postPart(CC, DC) {
        const lC = (0, JC.e)(CC, DC),
          oC = qC.n + (0, qC.q)(lC.size);
        return this.post(qC.h, lC, lC.size, oC, CC.sequence)
      }
      finish(CC) {
        const DC = JSON.stringify(CC);
        return this.post(qC.e, DC, (0, FC.j)(DC), 2 * qC.n, CC.sequence)
      }
      release(CC) {
        return !this.keepalive.isInFlight(VC(CC.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${qC.k}`, JSON.stringify(CC))
      }
      async post(CC, DC, lC, oC, aC) {
        const PC = `${this.baseUrl}${CC}`,
          AC = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: DC,
            signal: (0, tC.u)(oC)
          },
          KC = lC <= FC.d ? await this.keepalive.fetch(PC, AC, lC, VC(aC)) : await fetch(PC, AC);
        if (!KC.ok) throw new OC.d(`Part joiner ${CC} failed with ${KC.status}`, KC.status);
        return await KC.json()
      }
    }

    function WC(CC) {
      return {
        releaseUrl: `${CC.url}${qC.k}`,
        token: CC.token,
        relay: {
          url: `${CC.url}${qC.j}`,
          maxBytes: qC.g
        }
      }
    }
    var mC = lC(7713),
      fC = lC(41995),
      GC = lC(42003),
      gC = lC(42007);

    function zC() {
      return (0, SC.b)().manifestUrl
    }
    const YC = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class NC {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = DC, this.sendEnabled = lC, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...YC,
          ...oC
        };
        const aC = Math.round((0, fC.d)());
        this.manifest = {
          recordingId: CC,
          startedAtMs: aC,
          endedAtMs: aC,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(CC, DC, lC) {
        const oC = {
            sequence: CC,
            ...DC,
            startMs: Math.round(DC.startMs),
            endMs: Math.round(DC.endMs),
            ...null === lC ? {} : {
              parts: lC
            }
          },
          aC = this.manifest.videoSegments.findIndex((DC => DC.sequence === CC)); - 1 === aC ? this.manifest.videoSegments.push(oC) : this.manifest.videoSegments[aC] = oC, this.sendSoon()
      }
      setStill(CC, DC) {
        var lC, oC;
        CC > (null !== (lC = null === (oC = this.manifest.still) || void 0 === oC ? void 0 : oC.atMs) && void 0 !== lC ? lC : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(CC),
          sequence: DC
        }, this.sendSoon())
      }
      addTelemetrySegment(CC, DC, lC) {
        this.manifest.telemetrySegments.push({
          sequence: CC,
          startMs: Math.round(DC),
          endMs: Math.round(lC)
        }), this.sendSoon()
      }
      addDomSegment(CC) {
        this.pendingDom.add(CC), this.sendSoon()
      }
      addCreatorGrant(CC, DC) {
        this.creatorGrants.set(CC, DC)
      }
      gameJoined(CC) {
        this.gameLeft(), this.manifest.games.push({
          ...CC,
          joinedAtMs: Math.round((0, fC.d)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(CC) {
        const DC = this.manifest.games.at(-1);
        return !(!DC || (null === CC ? null !== DC.leftAtMs : DC.gameNameWithVariation !== CC)) && (DC.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(CC) {
        const DC = this.manifest.games.at(-1);
        DC && null === DC.leftAtMs && (DC[CC] = !0)
      }
      updateCurrentStay(CC) {
        var DC, lC, oC;
        const aC = this.manifest.games.at(-1);
        if (!aC || null !== aC.leftAtMs) return !1;
        const PC = (0, mC.l)(aC.furthestStep, CC.furthestStep),
          AC = Math.max(null !== (DC = aC.unboundKeyPresses) && void 0 !== DC ? DC : 0, null !== (lC = CC.unboundKeyPresses) && void 0 !== lC ? lC : 0);
        return (PC !== aC.furthestStep || AC !== (null !== (oC = aC.unboundKeyPresses) && void 0 !== oC ? oC : 0)) && (void 0 !== PC && (aC.furthestStep = PC), AC > 0 && (aC.unboundKeyPresses = AC), !0)
      }
      gameLeft() {
        const CC = this.manifest.games.at(-1);
        CC && null === CC.leftAtMs && (CC.leftAtMs = Math.round((0, fC.d)()))
      }
      sendSoon() {
        this.schedule(this.options.sendIntervalMs, (() => []))
      }
      sendShortly(CC) {
        this.schedule(1e3, CC)
      }
      send() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var DC;
        if (this.sending) return void(this.queuedSend = pC(null !== (DC = this.queuedSend) && void 0 !== DC ? DC : [], CC));
        const lC = this.prepareSend(CC);
        null !== lC && (this.sending = !0, this.postInTurn(lC).then((CC => {
          this.sending = !1, this.retries = "retryLater" === CC ? this.retries + 1 : 0;
          const DC = this.queuedSend;
          null !== DC ? (this.queuedSend = null, this.send(DC)) : "retryLater" === CC && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: lC
          }
          of null !== (DC = this.prepareSend(CC)) && void 0 !== DC ? DC : []) {
          var DC;
          FC.f.sendBeacon(zC(), JSON.stringify(lC)) || (0, GC.d)(zC(), lC)
        }
      }
      async postInTurn(CC) {
        for (const {
            request: DC,
            items: lC
          }
          of CC) {
          const CC = await (0, GC.d)(zC(), DC);
          if ("retryLater" === CC) return CC;
          for (const DC of lC) DC.ack("uploaded" === CC);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(CC, DC) {
        const lC = Date.now() + CC;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= lC) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const oC = setTimeout((() => {
          this.send(DC())
        }), CC);
        this.sendTimer = {
          timer: oC,
          dueMs: lC
        }
      }
      prepareSend(CC) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, fC.d)());
        const DC = this.pendingItems(CC);
        this.options.onSend({
          ...this.manifest,
          games: DC.flatMap((CC => "games" === CC.list ? [CC.value] : []))
        });
        const {
          recordingId: lC,
          startedAtMs: oC,
          endedAtMs: aC,
          still: PC
        } = this.manifest, AC = {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: lC,
            startedAtMs: oC,
            endedAtMs: aC,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === PC ? {} : {
              still: PC
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        };
        return (0, gC.d)(AC, DC)
      }
      pendingItems(CC) {
        const DC = [];
        for (const oC of this.creatorGrants.values()) this.ackedGrants.has(oC) || DC.push({
          list: "creatorGrants",
          value: oC,
          ack: () => {
            this.ackedGrants.add(oC)
          }
        });
        for (const oC of this.manifest.games) {
          const CC = JSON.stringify(oC);
          this.ackedGames.get(oC) !== CC && DC.push({
            list: "games",
            value: {
              ...oC
            },
            ack: () => {
              this.ackedGames.set(oC, CC)
            }
          })
        }
        for (const oC of this.manifest.videoSegments) this.ackedVideo.get(oC.sequence) !== oC && DC.push({
          list: "videoSegments",
          value: oC,
          ack: CC => {
            this.ackedVideo.set(oC.sequence, oC), CC && this.options.onListed({
              list: "videoSegments",
              value: oC
            })
          }
        });
        const lC = new Set;
        for (const oC of this.manifest.telemetrySegments) lC.add(oC.sequence), this.ackedTelemetry.has(oC) || DC.push({
          list: "telemetrySegments",
          value: oC,
          ack: CC => {
            this.ackedTelemetry.add(oC), CC && this.options.onListed({
              list: "telemetrySegments",
              value: oC
            })
          }
        });
        for (const oC of this.pendingDom) DC.push({
          list: "domSegments",
          value: oC,
          ack: CC => {
            this.pendingDom.delete(oC), CC && this.options.onListed({
              list: "domSegments",
              value: oC
            })
          }
        });
        for (const oC of pC([], CC)) lC.has(oC.sequence) || DC.push({
          list: "telemetrySegments",
          value: oC,
          ack: () => {}
        });
        return DC
      }
    }

    function pC(CC, DC) {
      const lC = [...CC];
      for (const oC of DC) lC.some((CC => CC.sequence === oC.sequence)) || lC.push({
        sequence: oC.sequence,
        startMs: Math.round(oC.startMs),
        endMs: Math.round(oC.endMs)
      });
      return lC
    }
    var CD = lC(41980),
      DD = lC(5759);

    function lD(CC) {
      return {
        ...CC,
        videoSegments: [],
        telemetrySegments: [],
        games: CC.games.map((CC => ({
          ...CC
        })))
      }
    }
    class oD {
      constructor(CC, DC, lC, oC) {
        var aC;
        this.journal = CC, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: DC.recordingId,
          uploadToken: DC.uploadToken,
          expiresAtMs: DC.expiresAtMs,
          nextVideoSequence: 0,
          manifest: lD(lC),
          endpoints: oC,
          lateUploadUntilMs: DC.expiresAtMs + CD.b,
          ...void 0 === DC.partJoiner ? {} : {
            partJoiner: WC(DC.partJoiner)
          }
        }, null === (aC = navigator.locks) || void 0 === aC || aC.request((0, DD.s)(DC.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(CC) {
        this.record.manifest = lD(CC), this.putRecording()
      }
      videoQueued(CC, DC) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, DC + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), CC, DC)
      }
      videoPartLanded(CC, DC, lC) {
        this.landedVideo.set(CC, {
          segmentId: CC,
          ...DC
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: CC,
          ...DC
        }, lC)
      }
      telemetryQueued(CC, DC, lC, oC) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: CC,
          startMs: lC,
          endMs: oC,
          bytes: DC
        })
      }
      videoUploaded(CC) {
        this.journal.removeVideoChunks(this.record.recordingId, CC)
      }
      videoSettled(CC) {
        this.landedVideo.delete(CC), this.journal.removeVideo(this.record.recordingId, CC)
      }
      telemetryLanded(CC, DC, lC, oC) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: CC,
          startMs: lC,
          endMs: oC,
          bytes: DC,
          landed: !0
        })
      }
      telemetrySettled(CC) {
        this.journal.removeTelemetry(this.record.recordingId, CC)
      }
      domQueued(CC, DC, lC, oC) {
        var aC;
        this.record.nextDomSequence = Math.max(null !== (aC = this.record.nextDomSequence) && void 0 !== aC ? aC : 0, CC + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: CC,
          chunk: lC,
          bytes: DC
        }, oC)
      }
      domTail(CC) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...CC
        })
      }
      domTailDropped(CC) {
        this.journal.removeDomTail(this.record.recordingId, CC)
      }
      domLanded(CC, DC) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: CC,
          chunk: DC,
          bytes: null
        })
      }
      domSettled(CC) {
        this.journal.removeDom(this.record.recordingId, CC)
      }
      setMarker() {
        UC.i.setItem(DD.m, !0)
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
    class aD {
      constructor(CC) {
        this.deps = CC, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(CC) {
        document.addEventListener("visibilitychange", (() => {
          const CC = document.hidden;
          this.deps.writeEvent(CC ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: CC
          }), CC ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: CC
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: CC
        }), window.addEventListener("pagehide", (CC => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.stills.beacon(), this.sendManifest(), CC.persisted || this.deps.releaseJoined(), this.deps.cutPageRecording()
        }), {
          signal: CC
        })
      }
      flushTelemetryOnExit() {
        const CC = performance.now();
        CC - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = CC)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((CC => {
          let {
            sequence: DC,
            meta: lC
          } = CC;
          return "telemetry" === lC.type ? [{
            sequence: DC,
            startMs: lC.startMs,
            endMs: lC.endMs
          }] : []
        }))
      }
    }
    var PD = lC(37970),
      AD = lC.n(PD);

    function KD() {
      return AD()('/*! For license information please see sessionReplayVideo.worker.832e3bdb.worker.js.LICENSE.txt */\n(()=>{var CC={10:()=>{}},DC={};function lC(oC){var aC=DC[oC];if(void 0!==aC)return aC.exports;var PC=DC[oC]={exports:{}};return CC[oC](PC,PC.exports,lC),PC.exports}(()=>{var CC,DC=Object.getPrototypeOf?CC=>Object.getPrototypeOf(CC):CC=>CC.__proto__;lC.t=function(oC,aC){if(1&aC&&(oC=this(oC)),8&aC)return oC;if("object"===typeof oC&&oC){if(4&aC&&oC.__esModule)return oC;if(16&aC&&"function"===typeof oC.then)return oC}var PC=Object.create(null);lC.r(PC);var AC={};CC=CC||[null,DC({}),DC([]),DC(DC)];for(var KC=2&aC&&oC;"object"==typeof KC&&!~CC.indexOf(KC);KC=DC(KC))Object.getOwnPropertyNames(KC).forEach((CC=>AC[CC]=()=>oC[CC]));return AC.default=()=>oC,lC.d(PC,AC),PC}})(),lC.d=(CC,DC)=>{for(var oC in DC)lC.o(DC,oC)&&!lC.o(CC,oC)&&Object.defineProperty(CC,oC,{enumerable:!0,get:DC[oC]})},lC.o=(CC,DC)=>Object.prototype.hasOwnProperty.call(CC,DC),lC.r=CC=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(CC,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(CC,"__esModule",{value:!0})};const oC="bloxdSessionReplayTails";const aC=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"];function PC(CC){return new Promise(((DC,lC)=>{CC.onsuccess=()=>{DC(CC.result)},CC.onerror=()=>{lC(CC.error)}}))}function AC(CC){return new Promise(((DC,lC)=>{CC.oncomplete=()=>{DC()},CC.onerror=()=>{lC(CC.error)},CC.onabort=()=>{var DC;lC(null!==(DC=CC.error)&&void 0!==DC?DC:new Error("IndexedDB transaction aborted"))}}))}function KC(CC){return IDBKeyRange.bound([CC],[CC,[]])}function LC(CC,DC){return IDBKeyRange.bound([CC,DC],[CC,DC,[]])}class vC{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(CC){this.write(["recordings"],(DC=>{DC.objectStore("recordings").put(CC)}))}putVideoSequence(CC,DC,lC){this.write(["recordings","videoSequences"],(oC=>{oC.objectStore("recordings").put(CC),oC.objectStore("videoSequences").put({recordingId:CC.recordingId,segmentId:DC,sequence:lC})}))}appendVideo(CC,DC){this.write(["videoHeaders","videoChunks"],(lC=>{lC.objectStore("videoHeaders").put(CC);const oC=lC.objectStore("videoChunks");for(const CC of DC)oC.put(CC)}))}putVideoProgress(CC,DC){this.write(["videoProgress","videoChunks"],(lC=>{if(lC.objectStore("videoProgress").put(CC),DC>0){const{recordingId:oC,segmentId:aC}=CC;lC.objectStore("videoChunks").delete(IDBKeyRange.bound([oC,aC,0],[oC,aC,DC],!1,!0))}}))}removeVideoChunks(CC,DC){this.write(["videoChunks"],(lC=>{lC.objectStore("videoChunks").delete(LC(CC,DC))}))}removeVideo(CC,DC){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(lC=>{lC.objectStore("videoHeaders").delete([CC,DC]),lC.objectStore("videoChunks").delete(LC(CC,DC)),lC.objectStore("videoSequences").delete([CC,DC]),lC.objectStore("videoProgress").delete([CC,DC])}))}putTelemetry(CC){this.write(["telemetry"],(DC=>{DC.objectStore("telemetry").put(CC)}))}removeTelemetry(CC,DC){this.write(["telemetry"],(lC=>{lC.objectStore("telemetry").delete([CC,DC])}))}putDom(CC){this.write(["dom"],(DC=>{DC.objectStore("dom").put(CC)}))}queueDom(CC,DC,lC){this.write(["recordings","dom","domTail"],(oC=>{oC.objectStore("recordings").put(CC),oC.objectStore("dom").put(DC),oC.objectStore("domTail").delete(LC(DC.recordingId,lC))}),(oC=>{console.warn(`Session replay couldn\'t journal page recording chunk ${DC.sequence}; a closing tab may lose it.`,oC),this.write(["recordings","domTail"],(oC=>{oC.objectStore("recordings").put(CC),oC.objectStore("domTail").delete(LC(DC.recordingId,lC))}))}))}putDomTail(CC){this.tailRecordings.add(CC.recordingId),this.write(["domTail"],(DC=>{DC.objectStore("domTail").put(CC)}))}removeDomTail(CC,DC){this.write(["domTail"],(lC=>{lC.objectStore("domTail").delete(LC(CC,DC))}))}removeDom(CC,DC){this.write(["dom"],(lC=>{lC.objectStore("dom").delete([CC,DC])}))}async listRecordings(){const CC=await this.open();return await PC(CC.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(CC){const DC=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"],"readonly"),lC=KC(CC.recordingId),oC=CC=>PC(DC.objectStore(CC).getAll(lC)),[aC,AC,LC,vC,bC,cC,hC]=await Promise.all([oC("videoHeaders"),oC("videoChunks"),oC("videoSequences"),oC("videoProgress"),oC("telemetry"),oC("dom"),oC("domTail")]);return{recording:CC,telemetry:bC,dom:cC,domTails:hC,video:aC.map((CC=>{var DC,lC,oC;return{header:CC,sequence:null!==(DC=null===(lC=LC.find((DC=>DC.segmentId===CC.segmentId)))||void 0===lC?void 0:lC.sequence)&&void 0!==DC?DC:null,progress:null!==(oC=vC.find((DC=>DC.segmentId===CC.segmentId)))&&void 0!==oC?oC:null,chunks:AC.filter((DC=>DC.segmentId===CC.segmentId))}}))}}async deleteRecording(CC){const DC=(await this.open()).transaction([...aC],"readwrite");DC.objectStore("recordings").delete(CC);for(const lC of aC.slice(1))DC.objectStore(lC).delete(KC(CC));await AC(DC)}async forgetSent(CC,DC){const lC=(await this.open()).transaction([...aC],"readwrite"),{recordingId:oC}=CC;lC.objectStore("recordings").put(CC);for(const aC of DC.videoSegmentIds)lC.objectStore("videoHeaders").delete([oC,aC]),lC.objectStore("videoChunks").delete(LC(oC,aC)),lC.objectStore("videoSequences").delete([oC,aC]),lC.objectStore("videoProgress").delete([oC,aC]);for(const aC of DC.telemetrySequences)lC.objectStore("telemetry").delete([oC,aC]);for(const aC of DC.domSequences)lC.objectStore("dom").delete([oC,aC]);for(const aC of DC.domTailChunks)lC.objectStore("domTail").delete(LC(oC,aC));await AC(lC)}write(CC,DC){let lC=arguments.length>2&&void 0!==arguments[2]?arguments[2]:CC=>{this.fail(CC)};if(this.failed)return;const oC=oC=>{try{var aC;const PC=oC.transaction(CC,"readwrite");DC(PC),null===(aC=PC.commit)||void 0===aC||aC.call(PC),AC(PC).catch(lC)}catch(PC){lC(PC)}};null===this.db?this.open().then(oC,(CC=>{this.fail(CC)})):oC(this.db)}fail(CC){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",CC),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const CC=CC=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",CC)};try{const DC=this.db.transaction(["domTail"],"readwrite");for(const CC of this.tailRecordings)DC.objectStore("domTail").delete(KC(CC));AC(DC).catch(CC)}catch(DC){CC(DC)}}open(){return this.opening??=new Promise(((CC,DC)=>{const lC=indexedDB.open(oC,4);lC.onupgradeneeded=CC=>{const DC=lC.result;CC.oldVersion<1&&(DC.createObjectStore("recordings",{keyPath:"recordingId"}),DC.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),DC.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),DC.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),DC.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),CC.oldVersion<2&&DC.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),CC.oldVersion<3&&DC.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),DC.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]})};let aC=!1;lC.onblocked=()=>{aC=!0,DC(new Error("An older tab holds the upload journal at an earlier version"))},lC.onsuccess=()=>{aC?lC.result.close():(this.db=lC.result,this.db.onversionchange=()=>{var CC;this.dropTails(),null===(CC=this.db)||void 0===CC||CC.close(),this.db=null,this.opening=null},CC(lC.result))},lC.onerror=()=>{DC(lC.error)}})),this.opening}}const bC=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:.56},{fpsScale:.5,areaScale:.36},{fpsScale:1/3,areaScale:.25}];class cC{constructor(){this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return bC[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(CC){this.firstSampleMs??=CC.nowMs;const DC=null!==CC.pingMs&&CC.pingMs>300,lC=CC.nowMs-this.firstSampleMs>=3e4;lC&&(null!==CC.gameFps&&CC.gameFps<24||DC)?this.gameStrugglingSinceMs??=CC.nowMs:this.gameStrugglingSinceMs=null,lC&&CC.encoderBackpressureDrops>0?this.backpressureSinceMs??=CC.nowMs:this.backpressureSinceMs=null;const oC=null!==this.backpressureSinceMs&&CC.nowMs-this.backpressureSinceMs>=3e3,aC=oC||null!==this.gameStrugglingSinceMs&&CC.nowMs-this.gameStrugglingSinceMs>=1e4,PC=this.steppedDownForGameFps?45:24,AC=0===CC.encoderBackpressureDrops&&!DC&&(null===CC.gameFps||CC.gameFps>=PC);return aC?(this.healthySinceMs=null,this.level<bC.length-1&&CC.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=CC.nowMs,this.lastChangeReason=oC?"encoderBackpressure":DC?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):AC&&0!==this.level?(this.healthySinceMs??=CC.nowMs,CC.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=CC.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function hC(CC,DC){return CC.width===DC.width&&CC.height===DC.height}function kC(CC){return Math.max(2,2*Math.floor(CC/2))}function QC(CC){return Math.ceil(CC.width/16)*Math.ceil(CC.height/16)}function rC(CC,DC,lC){const oC=CC.bitrate*QC(DC)/CC.maxMacroblocks;return lC*Math.min(CC.bitrate,Math.max(CC.minBitrate,oC/lC))}class yC{constructor(CC){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/CC}setMaxFps(CC){this.intervalMs=1e3/CC}shouldKeep(CC){return!(CC<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=CC-this.nextDueMs>this.intervalMs?CC+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const iC=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],XC=["variable","constant"],RC=["realtime","quality"],EC=["quality","realtime"];class xC{constructor(){this.canvas=null,this.context=null}scale(CC,DC){if(CC.displayWidth===DC.width&&CC.displayHeight===DC.height)return CC;return this.contextFor(DC).drawImage(CC,0,0,DC.width,DC.height),new VideoFrame(this.canvas,{timestamp:CC.timestamp,alpha:"discard"})}contextFor(CC){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(CC.width,CC.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===CC.width&&this.canvas.height===CC.height||(this.canvas.width=CC.width,this.canvas.height=CC.height),this.context}}const nC=[...[.7,.6,.5,.42,.35].map((CC=>({width:640,quality:CC}))),{width:480,quality:.35},{width:360,quality:.35}],wC=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class uC{constructor(CC,DC){this.steps=CC,this.targetBytes=DC,this.index=0}get step(){return this.steps[this.index]}record(CC){CC>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):CC<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class jC{constructor(CC){this.post=CC,this.full=new uC(nC,28e3),this.small=new uC(wC,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(CC,DC){if(!(this.failed||this.encoding||CC.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=CC.timestamp;try{const lC=SC(CC,CC.displayWidth,CC.displayHeight,this.full.step.width),oC=SC(lC,lC.width,lC.height,this.small.step.width);this.encoding=!0,this.encode(lC,oC,DC).finally((()=>{this.encoding=!1}))}catch(lC){this.fail(lC)}}}async encode(CC,DC,lC){try{const[oC,aC]=await Promise.all([CC.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),DC.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(oC.size),this.small.record(aC.size);const PC=await oC.arrayBuffer(),AC=aC.size<=8192?await aC.arrayBuffer():null;this.post({type:"still",bytes:PC,small:AC,atMs:lC},null===AC?[PC]:[PC,AC])}catch(oC){this.fail(oC)}}fail(CC){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",CC)}}function SC(CC,DC,lC,oC){const aC=Math.min(oC,DC),PC=Math.max(1,Math.round(lC*aC/DC)),AC=new OffscreenCanvas(aC,PC),KC=AC.getContext("2d");if(null===KC)throw new Error("no 2D context");return KC.drawImage(CC,0,0,aC,PC),AC}let BC=Date.now()-performance.now();function sC(){const CC=performance.now(),DC=Date.now();return Math.abs(DC-(CC+BC))>20&&(BC=DC-CC),CC+BC}function ZC(CC){if(!CC)throw new Error("Assertion failed.")}const UC=Math.PI/180,TC=(Math.PI,[1,0,0,0,1,0,0,0,1]),dC=CC=>{const DC=CC*UC,lC=Math.round(Math.cos(DC)),oC=Math.round(Math.sin(DC));return[lC,oC,0,-oC,lC,0,0,0,1]},MC=(CC,DC)=>[1,0,0,0,1,0,CC,DC,1],IC=(CC,DC)=>{const lC=new Array(9);for(let oC=0;oC<3;oC++)for(let aC=0;aC<3;aC++)lC[3*oC+aC]=CC[3*oC]*DC[aC]+CC[3*oC+1]*DC[3+aC]+CC[3*oC+2]*DC[6+aC];return lC},eC=CC=>CC&&CC[CC.length-1],qC=CC=>CC>=0&&CC<2**32,tC=CC=>{let DC=0;for(;0===CC.readBits(1)&&DC<32;)DC++;if(DC>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<DC)-1+CC.readBits(DC)},FC=CC=>{const DC=tC(CC);return 0===(1&DC)?-(DC>>1):DC+1>>1},JC=CC=>CC.constructor===Uint8Array?CC:ArrayBuffer.isView(CC)?new Uint8Array(CC.buffer,CC.byteOffset,CC.byteLength):new Uint8Array(CC),OC=CC=>CC.constructor===DataView?CC:ArrayBuffer.isView(CC)?new DataView(CC.buffer,CC.byteOffset,CC.byteLength):new DataView(CC),VC="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let CC=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const DC=new Uint8Array(3*CC.length);let lC=0;for(let oC=0;oC<CC.length;oC++){let aC=CC.charCodeAt(oC);if(aC<128)DC[lC++]=aC;else if(aC<2048)DC[lC++]=192|aC>>6,DC[lC++]=128|63&aC;else if(aC<55296||aC>57343)DC[lC++]=224|aC>>12,DC[lC++]=128|aC>>6&63,DC[lC++]=128|63&aC;else{const PC=oC+1<CC.length?CC.charCodeAt(oC+1):0;aC<56320&&PC>=56320&&PC<=57343?(aC=65536+(aC-55296<<10)+(PC-56320),oC++,DC[lC++]=240|aC>>18,DC[lC++]=128|aC>>12&63,DC[lC++]=128|aC>>6&63,DC[lC++]=128|63&aC):(DC[lC++]=239,DC[lC++]=191,DC[lC++]=189)}}return DC.slice(0,lC)}},HC=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new VC),WC={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},mC={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},fC={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},GC=CC=>!CC||null==CC.primaries&&null==CC.transfer&&null==CC.matrix&&null==CC.fullRange,gC=CC=>CC instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&CC instanceof SharedArrayBuffer||ArrayBuffer.isView(CC);class zC{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let CC;const DC=new Promise((DC=>{let lC=!1;CC=()=>{lC||(DC(),this.pending--,lC=!0)}})),lC=this.currentPromise;return this.currentPromise=DC,this.pending++,await lC,CC}}const YC=()=>{let CC,DC;return{promise:new Promise(((lC,oC)=>{CC=lC,DC=oC})),resolve:CC,reject:DC}},NC=CC=>{throw new Error(`Unexpected value: ${CC}`)},pC=(CC,DC,lC,oC)=>{lC>>>=0,lC&=16777215,oC?(CC.setUint8(DC,255&lC),CC.setUint8(DC+1,lC>>>8&255),CC.setUint8(DC+2,lC>>>16&255)):(CC.setUint8(DC,lC>>>16&255),CC.setUint8(DC+1,lC>>>8&255),CC.setUint8(DC+2,255&lC))},CD="und",DD=CC=>{let DC=0;for(;0!==CC;)CC&=CC-1,DC++;return DC},lD=/^[a-z]{3}$/,oD=1e6*(1+Number.EPSILON);const aD=(async()=>{})().constructor,PD=CC=>CC instanceof aD||CC instanceof Promise||"function"===typeof CC?.then,AD=function*(CC){for(const DC in CC){const lC=CC[DC];void 0!==lC&&(yield{key:DC,value:lC})}},KD=CC=>"number"===typeof CC&&!Number.isNaN(CC),LD=CC=>{ZC(Number.isInteger(CC.num)),ZC(Number.isInteger(CC.den)),ZC(0!==CC.den);let DC=Math.abs(CC.num),lC=Math.abs(CC.den);for(;0!==lC;){const CC=DC%lC;DC=lC,lC=CC}const oC=DC||1;return{num:CC.num/oC,den:CC.den/oC}};new Map,new Map;const vD=CC=>Array.isArray(CC)?CC:[CC];class bD{constructor(){this._listeners=new Map}on(CC,DC,lC){this._listeners.has(CC)||this._listeners.set(CC,new Set);const oC={oc:DC,once:lC?.once??!1};return this._listeners.get(CC).add(oC),()=>{this._listeners.get(CC)?.delete(oC)}}_emit(){for(var CC=arguments.length,DC=new Array(CC),lC=0;lC<CC;lC++)DC[lC]=arguments[lC];const[oC,aC]=DC,PC=this._listeners.get(oC);if(PC)for(const KC of PC){try{KC.oc(aC)}catch(AC){console.error(AC)}KC.once&&PC.delete(KC)}}}const cD=CC=>null!==CC&&"object"===typeof CC&&Object.getPrototypeOf(CC)===Object.prototype&&Object.values(CC).every((CC=>"string"===typeof CC));class hD{constructor(CC,DC){if(this.data=CC,this.mimeType=DC,!(CC instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof DC)throw new TypeError("mimeType must be a string.")}}class kD{constructor(CC,DC,lC,oC){if(this.data=CC,this.mimeType=DC,this.name=lC,this.description=oC,!(CC instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==DC&&"string"!==typeof DC)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==lC&&"string"!==typeof lC)throw new TypeError("name, when provided, must be a string.");if(void 0!==oC&&"string"!==typeof oC)throw new TypeError("description, when provided, must be a string.")}}class QD{constructor(CC){this.bytes=CC,this.pos=0}seekToByte(CC){this.pos=8*CC}readBit(){const CC=Math.floor(this.pos/8),DC=this.bytes[CC]??0,lC=7-(7&this.pos),oC=(DC&1<<lC)>>lC;return this.pos++,oC}readBits(CC){if(1===CC)return this.readBit();let DC=0;for(let lC=0;lC<CC;lC++)DC<<=1,DC|=this.readBit();return DC}writeBits(CC,DC){const lC=this.pos+CC;for(let oC=this.pos;oC<lC;oC++){const CC=Math.floor(oC/8);let aC=this.bytes[CC];const PC=7-(7&oC);aC&=~(1<<PC),aC|=(DC&1<<lC-oC-1)>>lC-oC-1<<PC,this.bytes[CC]=aC}this.pos=lC}copyBits(CC,DC){let lC=0;for(;lC<CC-7;lC+=8)this.writeBits(8,DC.readBits(8));const oC=CC-lC;oC>0&&this.writeBits(oC,DC.readBits(oC))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const CC=this.pos/8,DC=this.bytes[CC]??0;return this.pos+=8,DC}skipBits(CC){this.pos+=CC}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const CC=new QD(this.bytes);return CC.pos=this.pos,CC}}const rD=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],yD=[-1,1,2,3,4,5,6,8],iD=CC=>{const DC=5===CC.objectType||29===CC.objectType,lC=29===CC.objectType,oC=DC?CC.outputSampleRate/2:CC.outputSampleRate,aC=lC?1:CC.outputNumberOfChannels,PC=yD.indexOf(aC);if(-1===PC)throw new TypeError(`Unsupported number of channels: ${CC.outputNumberOfChannels}`);let AC=16;CC.objectType>=32&&(AC+=6),15===ED(oC)&&(AC+=24),DC&&(AC+=9,15===ED(CC.outputSampleRate)&&(AC+=24));const KC=Math.ceil(AC/8),LC=new Uint8Array(KC),vC=new QD(LC);return XD(vC,CC.objectType),RD(vC,oC),vC.writeBits(4,PC),DC&&(RD(vC,CC.outputSampleRate),XD(vC,2)),vC.writeBits(3,0),LC},XD=(CC,DC)=>{DC<32?CC.writeBits(5,DC):(CC.writeBits(5,31),CC.writeBits(6,DC-32))},RD=(CC,DC)=>{const lC=ED(DC);CC.writeBits(4,lC),15===lC&&CC.writeBits(24,DC)},ED=CC=>{const DC=rD.indexOf(CC);return-1===DC?15:DC};var xD;!function(CC){CC[CC.Silent=0]="Silent",CC[CC.Errors=1]="Errors",CC[CC.Warnings=2]="Warnings",CC[CC.Info=3]="Info"}(xD||(xD={}));class nD{constructor(){}static get level(){return nD._level}static set level(CC){if(CC!==xD.Silent&&CC!==xD.Errors&&CC!==xD.Warnings&&CC!==xD.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");nD._level=CC}static get _emitter(){return nD._emitterInstance??=new bD}static on(CC,DC,lC){return nD._emitter.on(CC,DC,lC)}static _error(){for(var CC=arguments.length,DC=new Array(CC),lC=0;lC<CC;lC++)DC[lC]=arguments[lC];nD._emitter._emit("error",DC),nD._level>=xD.Errors&&console.error(...DC)}static _warn(){for(var CC=arguments.length,DC=new Array(CC),lC=0;lC<CC;lC++)DC[lC]=arguments[lC];nD._emitter._emit("warn",DC),nD._level>=xD.Warnings&&console.warn(...DC)}static _info(){for(var CC=arguments.length,DC=new Array(CC),lC=0;lC<CC;lC++)DC[lC]=arguments[lC];nD._emitter._emit("info",DC),nD._level>=xD.Info&&console.info(...DC)}}nD._level=xD.Info,nD._emitterInstance=null;const wD=[48e3,44100,32e3],uD=[24e3,22050,16e3],jD="Mediabunny v1.61.3";var SD,BD;!function(CC){CC[CC.NON_IDR_SLICE=1]="NON_IDR_SLICE",CC[CC.SLICE_DPA=2]="SLICE_DPA",CC[CC.SLICE_DPB=3]="SLICE_DPB",CC[CC.SLICE_DPC=4]="SLICE_DPC",CC[CC.IDR=5]="IDR",CC[CC.SEI=6]="SEI",CC[CC.SPS=7]="SPS",CC[CC.PPS=8]="PPS",CC[CC.AUD=9]="AUD",CC[CC.SPS_EXT=13]="SPS_EXT"}(SD||(SD={})),function(CC){CC[CC.RASL_N=8]="RASL_N",CC[CC.RASL_R=9]="RASL_R",CC[CC.BLA_W_LP=16]="BLA_W_LP",CC[CC.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",CC[CC.VPS_NUT=32]="VPS_NUT",CC[CC.SPS_NUT=33]="SPS_NUT",CC[CC.PPS_NUT=34]="PPS_NUT",CC[CC.AUD_NUT=35]="AUD_NUT",CC[CC.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",CC[CC.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(BD||(BD={}));const sD=function*(CC){let DC=0,lC=-1;for(;DC<CC.length-2;){const oC=CC.indexOf(0,DC);if(-1===oC||oC>=CC.length-2)break;DC=oC;let aC=0;DC+3<CC.length&&0===CC[DC+1]&&0===CC[DC+2]&&1===CC[DC+3]?aC=4:0===CC[DC+1]&&1===CC[DC+2]&&(aC=3),0!==aC?(-1!==lC&&DC>lC&&(yield{offset:lC,length:DC-lC}),lC=DC+aC,DC=lC):DC++}-1!==lC&&lC<CC.length&&(yield{offset:lC,length:CC.length-lC})},ZD=CC=>31&CC,UD=CC=>{const DC=[],lC=CC.length;for(let oC=0;oC<lC;oC++)oC+2<lC&&0===CC[oC]&&0===CC[oC+1]&&3===CC[oC+2]?(DC.push(0,0),oC+=2):DC.push(CC[oC]);return new Uint8Array(DC)},TD=(new Uint8Array([0,0,0,1]),(CC,DC)=>{const lC=CC.reduce(((CC,lC)=>CC+DC+lC.byteLength),0),oC=new Uint8Array(lC);let aC=0;for(const PC of CC){const CC=new DataView(oC.buffer,oC.byteOffset,oC.byteLength);switch(DC){case 1:CC.setUint8(aC,PC.byteLength);break;case 2:CC.setUint16(aC,PC.byteLength,!1);break;case 3:pC(CC,aC,PC.byteLength,!1);break;case 4:CC.setUint32(aC,PC.byteLength,!1)}aC+=DC,oC.set(PC,aC),aC+=PC.byteLength}return oC}),dD=CC=>{try{const DC=[],lC=[],oC=[];for(const KC of sD(CC)){const aC=CC.subarray(KC.offset,KC.offset+KC.length),PC=ZD(aC[0]);PC===SD.SPS?DC.push(aC):PC===SD.PPS?lC.push(aC):PC===SD.SPS_EXT&&oC.push(aC)}if(0===DC.length)return null;if(0===lC.length)return null;const aC=DC[0],PC=ID(aC);ZC(null!==PC);const AC=100===PC.profileIdc||110===PC.profileIdc||122===PC.profileIdc||144===PC.profileIdc;return{configurationVersion:1,avcProfileIndication:PC.profileIdc,profileCompatibility:PC.constraintFlags,avcLevelIndication:PC.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:DC,pictureParameterSets:lC,chromaFormat:AC?PC.chromaFormatIdc:null,bitDepthLumaMinus8:AC?PC.bitDepthLumaMinus8:null,bitDepthChromaMinus8:AC?PC.bitDepthChromaMinus8:null,sequenceParameterSetExt:AC?oC:null}}catch(DC){return nD._error("Error building AVC Decoder Configuration Record:",DC),null}},MD={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},ID=CC=>{try{const DC=UD(CC),lC=new QD(DC);lC.skipBits(1),lC.skipBits(2);if(7!==lC.readBits(5))return null;const oC=lC.readAlignedByte(),aC=lC.readAlignedByte(),PC=lC.readAlignedByte();tC(lC);let AC=1,KC=0,LC=0,vC=0;if(100===oC||110===oC||122===oC||244===oC||44===oC||83===oC||86===oC||118===oC||128===oC){AC=tC(lC),3===AC&&(vC=lC.readBits(1)),KC=tC(lC),LC=tC(lC),lC.skipBits(1);if(lC.readBits(1))for(let CC=0;CC<(3!==AC?8:12);CC++){if(lC.readBits(1)){const DC=CC<6?16:64;let oC=8,aC=8;for(let CC=0;CC<DC;CC++){if(0!==aC){aC=(oC+FC(lC)+256)%256}oC=0===aC?oC:aC}}}}tC(lC);const bC=tC(lC);if(0===bC)tC(lC);else if(1===bC){lC.skipBits(1),FC(lC),FC(lC);const CC=tC(lC);for(let DC=0;DC<CC;DC++)FC(lC)}tC(lC),lC.skipBits(1);const cC=tC(lC),hC=tC(lC),kC=16*(cC+1),QC=16*(hC+1);let rC=kC,yC=QC;const iC=lC.readBits(1);iC||lC.skipBits(1),lC.skipBits(1);if(lC.readBits(1)){const CC=tC(lC),DC=tC(lC),oC=tC(lC),aC=tC(lC);let PC,KC;if(0===(0===vC?AC:0))PC=1,KC=2-iC;else{PC=3===AC?1:2,KC=(1===AC?2:1)*(2-iC)}rC-=PC*(CC+DC),yC-=KC*(oC+aC)}let XC=2,RC=2,EC=2,xC=0,nC={num:1,den:1},wC=null,uC=null,jC=null,SC=null;const BC=lC.pos;if(lC.readBits(1)){if(lC.readBits(1)){const CC=lC.readBits(8);if(255===CC)nC={num:lC.readBits(16),den:lC.readBits(16)};else{const DC=MD[CC];DC&&(nC=DC)}}lC.readBits(1)&&lC.skipBits(1);if(lC.readBits(1)){lC.skipBits(3),xC=lC.readBits(1);lC.readBits(1)&&(XC=lC.readBits(8),RC=lC.readBits(8),EC=lC.readBits(8))}lC.readBits(1)&&(tC(lC),tC(lC));lC.readBits(1)&&(lC.skipBits(32),lC.skipBits(32),lC.skipBits(1));const CC=lC.readBits(1);CC&&eD(lC);const DC=lC.readBits(1);DC&&eD(lC),(CC||DC)&&lC.skipBits(1),lC.skipBits(1),jC=lC.pos,SC=lC.readBits(1),SC&&(lC.skipBits(1),tC(lC),tC(lC),tC(lC),tC(lC),wC=tC(lC),uC=tC(lC))}if(null===wC){ZC(null===uC);if(44!==oC&&86!==oC&&100!==oC&&110!==oC&&122!==oC&&244!==oC||!(16&aC)){const CC=cC+1,DC=(2-iC)*(hC+1),lC=Ql.find((CC=>CC.level>=PC))??eC(Ql),oC=Math.min(Math.floor(lC.maxDpbMbs/(CC*DC)),16);wC=oC,uC=oC}else wC=0,uC=0}return ZC(null!==uC),{emulationUnpreventedBytes:DC,profileIdc:oC,constraintFlags:aC,levelIdc:PC,frameMbsOnlyFlag:iC,chromaFormatIdc:AC,bitDepthLumaMinus8:KC,bitDepthChromaMinus8:LC,codedWidth:kC,codedHeight:QC,displayWidth:rC,displayHeight:yC,pixelAspectRatio:nC,colourPrimaries:XC,matrixCoefficients:EC,transferCharacteristics:RC,fullRangeFlag:xC,numReorderFrames:wC,maxDecFrameBuffering:uC,vuiParametersFlagBitOffset:BC,bitstreamRestrictionFlagBitOffset:jC,bitstreamRestrictionFlag:SC}}catch(DC){return nD._error("Error parsing AVC SPS:",DC),null}},eD=CC=>{const DC=tC(CC);CC.skipBits(4),CC.skipBits(4);for(let lC=0;lC<=DC;lC++)tC(CC),tC(CC),CC.skipBits(1);CC.skipBits(5),CC.skipBits(5),CC.skipBits(5),CC.skipBits(5)},qD=CC=>CC>>1&63,tD=CC=>{try{const DC=[],lC=[],oC=[],aC=[];for(const LC of sD(CC)){const PC=CC.subarray(LC.offset,LC.offset+LC.length),AC=qD(PC[0]);AC===BD.VPS_NUT?DC.push(PC):AC===BD.SPS_NUT?lC.push(PC):AC===BD.PPS_NUT?oC.push(PC):AC!==BD.PREFIX_SEI_NUT&&AC!==BD.SUFFIX_SEI_NUT||aC.push(PC)}if(0===lC.length||0===oC.length)return null;const PC=(CC=>{try{const DC=new QD(UD(CC));DC.skipBits(16),DC.readBits(4);const lC=DC.readBits(3),oC=DC.readBits(1),{general_profile_space:aC,general_tier_flag:PC,general_profile_idc:AC,general_profile_compatibility_flags:KC,general_constraint_indicator_flags:LC,general_level_idc:vC}=FD(DC,lC);tC(DC);const bC=tC(DC);let cC=0;3===bC&&(cC=DC.readBits(1));const hC=tC(DC),kC=tC(DC);let QC=hC,rC=kC;if(DC.readBits(1)){const CC=tC(DC),lC=tC(DC),oC=tC(DC),aC=tC(DC);let PC=1,AC=1;const KC=0===cC?bC:0;1===KC?(PC=2,AC=2):2===KC&&(PC=2,AC=1),QC-=(CC+lC)*PC,rC-=(oC+aC)*AC}const yC=tC(DC),iC=tC(DC);tC(DC);const XC=DC.readBits(1);let RC=0;for(let CC=XC?0:lC;CC<=lC;CC++)tC(DC),RC=tC(DC),tC(DC);tC(DC),tC(DC),tC(DC),tC(DC),tC(DC),tC(DC),DC.readBits(1)&&DC.readBits(1)&&JD(DC),DC.skipBits(1),DC.skipBits(1),DC.readBits(1)&&(DC.skipBits(4),DC.skipBits(4),tC(DC),tC(DC),DC.skipBits(1));const EC=tC(DC);if(OD(DC,EC),DC.readBits(1)){const CC=tC(DC);for(let lC=0;lC<CC;lC++)tC(DC),DC.skipBits(1)}DC.skipBits(1),DC.skipBits(1);let xC=2,nC=2,wC=2,uC=0,jC=0,SC={num:1,den:1};if(DC.readBits(1)){const CC=HD(DC,lC);SC=CC.pixelAspectRatio,xC=CC.colourPrimaries,nC=CC.transferCharacteristics,wC=CC.matrixCoefficients,uC=CC.fullRangeFlag,jC=CC.minSpatialSegmentationIdc}return{displayWidth:QC,displayHeight:rC,pixelAspectRatio:SC,colourPrimaries:xC,transferCharacteristics:nC,matrixCoefficients:wC,fullRangeFlag:uC,maxDecFrameBuffering:RC+1,spsMaxSubLayersMinus1:lC,spsTemporalIdNestingFlag:oC,generalProfileSpace:aC,generalTierFlag:PC,generalProfileIdc:AC,generalProfileCompatibilityFlags:KC,generalConstraintIndicatorFlags:LC,generalLevelIdc:vC,chromaFormatIdc:bC,bitDepthLumaMinus8:yC,bitDepthChromaMinus8:iC,minSpatialSegmentationIdc:jC}}catch(DC){return nD._error("Error parsing HEVC SPS:",DC),null}})(lC[0]);if(!PC)return null;let AC=0;if(oC.length>0){const CC=oC[0],DC=new QD(UD(CC));DC.skipBits(16),tC(DC),tC(DC),DC.skipBits(1),DC.skipBits(1),DC.skipBits(3),DC.skipBits(1),DC.skipBits(1),tC(DC),tC(DC),FC(DC),DC.skipBits(1),DC.skipBits(1),DC.readBits(1)&&tC(DC),FC(DC),FC(DC),DC.skipBits(1),DC.skipBits(1),DC.skipBits(1),DC.skipBits(1);const lC=DC.readBits(1),aC=DC.readBits(1);AC=lC||aC?lC&&!aC?2:!lC&&aC?3:0:0}const KC=[...DC.length?[{arrayCompleteness:1,nalUnitType:BD.VPS_NUT,nalUnits:DC}]:[],...lC.length?[{arrayCompleteness:1,nalUnitType:BD.SPS_NUT,nalUnits:lC}]:[],...oC.length?[{arrayCompleteness:1,nalUnitType:BD.PPS_NUT,nalUnits:oC}]:[],...aC.length?[{arrayCompleteness:1,nalUnitType:qD(aC[0][0]),nalUnits:aC}]:[]];return{configurationVersion:1,generalProfileSpace:PC.generalProfileSpace,generalTierFlag:PC.generalTierFlag,generalProfileIdc:PC.generalProfileIdc,generalProfileCompatibilityFlags:PC.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:PC.generalConstraintIndicatorFlags,generalLevelIdc:PC.generalLevelIdc,minSpatialSegmentationIdc:PC.minSpatialSegmentationIdc,parallelismType:AC,chromaFormatIdc:PC.chromaFormatIdc,bitDepthLumaMinus8:PC.bitDepthLumaMinus8,bitDepthChromaMinus8:PC.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:PC.spsMaxSubLayersMinus1+1,temporalIdNested:PC.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:KC}}catch(DC){return nD._error("Error building HEVC Decoder Configuration Record:",DC),null}},FD=(CC,DC)=>{const lC=CC.readBits(2),oC=CC.readBits(1),aC=CC.readBits(5);let PC=0;for(let bC=0;bC<32;bC++)PC=PC<<1|CC.readBits(1);const AC=new Uint8Array(6);for(let bC=0;bC<6;bC++)AC[bC]=CC.readBits(8);const KC=CC.readBits(8),LC=[],vC=[];for(let bC=0;bC<DC;bC++)LC.push(CC.readBits(1)),vC.push(CC.readBits(1));if(DC>0)for(let bC=DC;bC<8;bC++)CC.skipBits(2);for(let bC=0;bC<DC;bC++)LC[bC]&&CC.skipBits(88),vC[bC]&&CC.skipBits(8);return{general_profile_space:lC,general_tier_flag:oC,general_profile_idc:aC,general_profile_compatibility_flags:PC,general_constraint_indicator_flags:AC,general_level_idc:KC}},JD=CC=>{for(let DC=0;DC<4;DC++)for(let lC=0;lC<(3===DC?2:6);lC++){if(CC.readBits(1)){const lC=Math.min(64,1<<4+(DC<<1));DC>1&&FC(CC);for(let DC=0;DC<lC;DC++)FC(CC)}else tC(CC)}},OD=(CC,DC)=>{const lC=[];for(let oC=0;oC<DC;oC++)lC[oC]=VD(CC,oC,DC,lC)},VD=(CC,DC,lC,oC)=>{let aC=0,PC=0,AC=0;if(0!==DC&&(PC=CC.readBits(1)),PC){if(DC===lC){AC=DC-(tC(CC)+1)}else AC=DC-1;CC.readBits(1),tC(CC);const PC=oC[AC]??0;for(let DC=0;DC<=PC;DC++){CC.readBits(1)||CC.readBits(1)}aC=oC[AC]}else{const DC=tC(CC),lC=tC(CC);for(let oC=0;oC<DC;oC++)tC(CC),CC.readBits(1);for(let oC=0;oC<lC;oC++)tC(CC),CC.readBits(1);aC=DC+lC}return aC},HD=(CC,DC)=>{let lC=2,oC=2,aC=2,PC=0,AC=0,KC={num:1,den:1};if(CC.readBits(1)){const DC=CC.readBits(8);if(255===DC)KC={num:CC.readBits(16),den:CC.readBits(16)};else{const CC=MD[DC];CC&&(KC=CC)}}return CC.readBits(1)&&CC.readBits(1),CC.readBits(1)&&(CC.readBits(3),PC=CC.readBits(1),CC.readBits(1)&&(lC=CC.readBits(8),oC=CC.readBits(8),aC=CC.readBits(8))),CC.readBits(1)&&(tC(CC),tC(CC)),CC.readBits(1),CC.readBits(1),CC.readBits(1),CC.readBits(1)&&(tC(CC),tC(CC),tC(CC),tC(CC)),CC.readBits(1)&&(CC.readBits(32),CC.readBits(32),CC.readBits(1)&&tC(CC),CC.readBits(1)&&WD(CC,!0,DC)),CC.readBits(1)&&(CC.readBits(1),CC.readBits(1),CC.readBits(1),AC=tC(CC),tC(CC),tC(CC),tC(CC),tC(CC)),{pixelAspectRatio:KC,colourPrimaries:lC,transferCharacteristics:oC,matrixCoefficients:aC,fullRangeFlag:PC,minSpatialSegmentationIdc:AC}},WD=(CC,DC,lC)=>{let oC=!1,aC=!1,PC=!1;DC&&(oC=1===CC.readBits(1),aC=1===CC.readBits(1),(oC||aC)&&(PC=1===CC.readBits(1),PC&&(CC.readBits(8),CC.readBits(5),CC.readBits(1),CC.readBits(5)),CC.readBits(4),CC.readBits(4),PC&&CC.readBits(4),CC.readBits(5),CC.readBits(5),CC.readBits(5)));for(let AC=0;AC<=lC;AC++){let DC=!0;1===CC.readBits(1)||(DC=1===CC.readBits(1));let lC=!1;DC?tC(CC):lC=1===CC.readBits(1);let AC=1;if(!lC){AC=tC(CC)+1}oC&&mD(CC,AC,PC),aC&&mD(CC,AC,PC)}},mD=(CC,DC,lC)=>{for(let oC=0;oC<DC;oC++)tC(CC),tC(CC),lC&&(tC(CC),tC(CC)),CC.readBits(1)};var fD;!function(CC){CC[CC.audAllowed=0]="audAllowed",CC[CC.beforeFirstVcl=1]="beforeFirstVcl",CC[CC.afterFirstVcl=2]="afterFirstVcl",CC[CC.eoBitstreamAllowed=3]="eoBitstreamAllowed",CC[CC.noMoreDataAllowed=4]="noMoreDataAllowed"}(fD||(fD={}));const GD=CC=>{const DC=OC(CC),lC=DC.getUint8(9),oC=DC.getUint16(10,!0),aC=DC.getUint32(12,!0),PC=DC.getInt16(16,!0),AC=DC.getUint8(18);let KC=null;return AC&&(KC=CC.subarray(19,21+lC)),{outputChannelCount:lC,preSkip:oC,inputSampleRate:aC,outputGain:PC,channelMappingFamily:AC,channelMappingTable:KC}};var gD;!function(CC){CC[CC.STREAMINFO=0]="STREAMINFO",CC[CC.VORBIS_COMMENT=4]="VORBIS_COMMENT",CC[CC.PICTURE=6]="PICTURE"}(gD||(gD={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const zD=[1,2,3,6],YD=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],ND=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],pD=[16,16,20,20,0,24,24,0],Cl=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Dl=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],ll=[32e3,44100,48e3,0],ol=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],al=[512,1024,2048,4096],Pl=CC=>{const DC=Al(CC),lC=OC(CC);let oC=DC?4*Math.ceil(DC.frameSize/4):0,aC=null;for(;oC+4<=CC.length&&1683496997===lC.getUint32(oC);){const DC=Kl(CC.subarray(oC));if(!DC)break;aC??=DC,oC+=DC.frameSize}if(DC)return{frameSize:aC?oC:DC.frameSize,sampleRate:DC.sampleRate,numberOfChannels:DC.numberOfChannels,sampleCount:DC.sampleCount,channelLayout:DC.channelLayout,pcmResolution:DC.pcmResolution,bitRate:DC.bitRate,core:DC,hasExtensions:null!==aC};if(!aC?.asset)return null;const{asset:PC}=aC;return{frameSize:oC,sampleRate:PC.sampleRate,numberOfChannels:PC.numberOfChannels,sampleCount:PC.sampleCount,channelLayout:PC.channelLayout,pcmResolution:PC.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},Al=CC=>{if(CC.length<18)return null;if(127!==CC[0]||254!==CC[1]||128!==CC[2]||1!==CC[3])return null;const DC=new QD(CC);if(DC.skipBits(32),DC.skipBits(1),31!==DC.readBits(5))return null;const lC=DC.readBits(1),oC=DC.readBits(7)+1;if(oC%8!==0)return null;const aC=DC.readBits(14)+1;if(aC<96)return null;const PC=DC.readBits(6);if(PC>=Cl.length)return null;const AC=YD[DC.readBits(4)];if(0===AC)return null;const KC=ND[DC.readBits(5)];if(0!==DC.readBits(1))return null;DC.skipBits(4),DC.skipBits(5);const LC=DC.readBits(2);if(3===LC)return null;DC.skipBits(1),lC&&DC.skipBits(16),DC.skipBits(7);const vC=pD[DC.readBits(3)];if(0===vC)return null;const bC=0!==LC;return{frameSize:aC,sampleRate:AC,numberOfChannels:Cl[PC]+(bC?1:0),sampleCount:32*oC,channelLayout:Dl[PC]|(bC?8:0),amode:PC,lfePresent:bC,bitRate:KC,pcmResolution:vC}},Kl=CC=>{if(CC.length<10)return null;if(100!==CC[0]||88!==CC[1]||32!==CC[2]||37!==CC[3])return null;const DC=new QD(CC);DC.skipBits(32),DC.skipBits(8);const lC=DC.readBits(2),oC=DC.readBits(1),aC=8+4*oC,PC=16+4*oC;DC.skipBits(aC);const AC=DC.readBits(PC)+1,KC={frameSize:AC,asset:null};if(!DC.readBits(1))return KC;const LC=ll[DC.readBits(2)],vC=512*(DC.readBits(3)+1);DC.readBits(1)&&DC.skipBits(36);const bC=DC.readBits(3)+1,cC=DC.readBits(3)+1,hC=[];for(let iC=0;iC<bC;iC++)hC.push(DC.readBits(lC+1));for(const iC of hC)DC.skipBits(8*DD(iC));if(DC.readBits(1)){DC.skipBits(2);const CC=DC.readBits(2)+1<<2,lC=DC.readBits(2)+1;DC.skipBits(lC*CC)}for(let iC=0;iC<cC;iC++)DC.skipBits(PC);DC.skipBits(9),DC.skipBits(3),DC.readBits(1)&&DC.skipBits(4),DC.readBits(1)&&DC.skipBits(24),DC.readBits(1)&&DC.skipBits(8*(DC.readBits(10)+1));const kC=DC.readBits(5)+1,QC=ol[DC.readBits(4)],rC=DC.readBits(8)+1;let yC=0;if(DC.readBits(1)&&(rC>2&&DC.skipBits(1),rC>6&&DC.skipBits(1),DC.readBits(1))){const CC=DC.readBits(2)+1<<2;yC=DC.readBits(CC)}return 0===LC||DC.getBitsLeft()<0?KC:{frameSize:AC,asset:{sampleRate:QC,numberOfChannels:rC,sampleCount:Math.round(vC*QC/LC),channelLayout:yC,pcmResolution:kC}}},Ll=CC=>{const DC=new Uint8Array(20),lC=OC(DC);lC.setUint32(0,CC.sampleRate),lC.setUint32(4,CC.bitRate),lC.setUint32(8,CC.bitRate),DC[12]=CC.pcmResolution;const oC=CC.core&&!CC.hasExtensions?1:0,aC=new QD(DC);return aC.seekToByte(13),aC.writeBits(2,Math.max(al.indexOf(CC.sampleCount),0)),aC.writeBits(5,oC),aC.writeBits(1,CC.core?.lfePresent?1:0),aC.writeBits(6,CC.core?.amode??0),aC.writeBits(14,CC.core?CC.core.frameSize-1:0),aC.writeBits(1,0),aC.writeBits(3,0),aC.writeBits(16,CC.channelLayout),aC.writeBits(1,0),aC.writeBits(1,0),aC.writeBits(1,0),aC.writeBits(5,0),DC},vl=["avc","hevc","vp9","av1","vp8","prores"],bl=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],cl=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],hl=[...cl,...bl],kl=["webvtt"],Ql=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],rl=["ap4x","ap4h","apch","apcn","apcs","apco"],yl=["dtsc","dtsh","dtsl","dtse"],il=CC=>{const DC=CC.split("."),lC=Number(DC[1]),oC=DC[2],aC=(lC<<5)+Number(oC.slice(0,-1)),PC="H"===oC.slice(-1)?1:0,AC=Number(DC[3]);return[129,aC,(PC<<7)+((8===AC?0:1)<<6)+((12===AC?1:0)<<5)+((DC[4]?Number(DC[4]):0)<<4)+((DC[5]?Number(DC[5][0]):1)<<3)+((DC[5]?Number(DC[5][1]):1)<<2)+(DC[5]?Number(DC[5][2]):0),0]},Xl=/^pcm-([usf])(\\d+)(be)?$/,Rl=CC=>{if(ZC(bl.includes(CC)),"ulaw"===CC)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===CC)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const DC=Xl.exec(CC);let lC;ZC(DC),lC="u"===DC[1]?"unsigned":"s"===DC[1]?"signed":"float";return{dataType:lC,sampleSize:Number(DC[2])/8,littleEndian:"be"!==DC[3],silentValue:"pcm-u8"===CC?128:0}},El=CC=>CC.startsWith("avc1")||CC.startsWith("avc3")?"avc":CC.startsWith("hev1")||CC.startsWith("hvc1")?"hevc":"vp8"===CC?"vp8":CC.startsWith("vp09")?"vp9":CC.startsWith("av01")?"av1":rl.includes(CC)?"prores":"mp3"===CC||"mp4a.69"===CC||"mp4a.6B"===CC||"mp4a.6b"===CC||"mp4a.40.34"===CC?"mp3":CC.startsWith("mp4a.40.")||"mp4a.67"===CC?"aac":"opus"===CC||"Opus"===CC?"opus":"vorbis"===CC?"vorbis":"flac"===CC?"flac":"ac-3"===CC||"ac3"===CC?"ac3":"ec-3"===CC||"eac3"===CC?"eac3":yl.includes(CC)?"dts":"ulaw"===CC?"ulaw":"alaw"===CC?"alaw":Xl.test(CC)?CC:"webvtt"===CC?"webvtt":null,xl=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...rl],nl=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,wl=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,ul=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,jl=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,Sl=(CC,DC)=>{if(!CC)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof CC)throw new TypeError("Video chunk metadata must be an object.");if(!CC.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof CC.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof CC.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!xl.some((DC=>CC.decoderConfig.codec.startsWith(DC))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(CC.decoderConfig.codedWidth)||CC.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(CC.decoderConfig.codedHeight)||CC.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==CC.decoderConfig.displayAspectWidth&&(!Number.isInteger(CC.decoderConfig.displayAspectWidth)||CC.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==CC.decoderConfig.displayAspectHeight&&(!Number.isInteger(CC.decoderConfig.displayAspectHeight)||CC.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==CC.decoderConfig.displayAspectWidth!==(void 0!==CC.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==CC.decoderConfig.description&&!gC(CC.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==CC.decoderConfig.colorSpace){const{colorSpace:DC}=CC.decoderConfig;if("object"!==typeof DC)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const lC=Object.keys(WC);if(null!=DC.primaries&&!lC.includes(DC.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${lC.join(", ")}.`);const oC=Object.keys(mC);if(null!=DC.transfer&&!oC.includes(DC.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${oC.join(", ")}.`);const aC=Object.keys(fC);if(null!=DC.matrix&&!aC.includes(DC.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${aC.join(", ")}.`);if(null!=DC.fullRange&&"boolean"!==typeof DC.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(CC.decoderConfig.codec.startsWith("avc1")||CC.decoderConfig.codec.startsWith("avc3")){if(!nl.test(CC.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(CC.decoderConfig.codec.startsWith("hev1")||CC.decoderConfig.codec.startsWith("hvc1")){if(!wl.test(CC.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(CC.decoderConfig.codec.startsWith("vp8")){if("vp8"!==CC.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(CC.decoderConfig.codec.startsWith("vp09")){if(!ul.test(CC.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(CC.decoderConfig.codec.startsWith("av01")){if(!jl.test(CC.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(rl.some((DC=>CC.decoderConfig.codec.startsWith(DC)))&&!rl.some((DC=>CC.decoderConfig.codec===DC)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${rl.join(", ")}.`);if(null!==DC&&El(CC.decoderConfig.codec)!==DC)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${CC.decoderConfig.codec}\' does not fit to the track codec \'${DC}\'.`)},Bl=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],sl=(CC,DC)=>{if(!CC)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof CC)throw new TypeError("Audio chunk metadata must be an object.");if(!CC.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof CC.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof CC.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!Bl.some((DC=>CC.decoderConfig.codec.startsWith(DC))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(CC.decoderConfig.sampleRate)||CC.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(CC.decoderConfig.numberOfChannels)||CC.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==CC.decoderConfig.description&&!gC(CC.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(CC.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==CC.decoderConfig.codec&&"mp4a.6B"!==CC.decoderConfig.codec&&"mp4a.6b"!==CC.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(CC.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(CC.decoderConfig.codec.startsWith("mp3")||CC.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==CC.decoderConfig.codec&&"mp4a.69"!==CC.decoderConfig.codec&&"mp4a.6B"!==CC.decoderConfig.codec&&"mp4a.6b"!==CC.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(CC.decoderConfig.codec.startsWith("opus")){if("opus"!==CC.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(CC.decoderConfig.description&&CC.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(CC.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==CC.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!CC.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(CC.decoderConfig.codec.startsWith("flac")){if("flac"!==CC.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const DC=42;if(!CC.decoderConfig.description||CC.decoderConfig.description.byteLength<DC)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(CC.decoderConfig.codec.startsWith("ac-3")||CC.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==CC.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(CC.decoderConfig.codec.startsWith("ec-3")||CC.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==CC.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(CC.decoderConfig.codec.startsWith("dts")){if(!yl.includes(CC.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${yl.join(", ")}.`)}else if((CC.decoderConfig.codec.startsWith("pcm")||CC.decoderConfig.codec.startsWith("ulaw")||CC.decoderConfig.codec.startsWith("alaw"))&&!bl.includes(CC.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${bl.join(", ")}).`);if(null!==DC&&El(CC.decoderConfig.codec)!==DC)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${CC.decoderConfig.codec}\' does not fit to the track codec \'${DC}\'.`)},Zl=CC=>{if(!CC)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof CC)throw new TypeError("Subtitle metadata must be an object.");if(!CC.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof CC.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof CC.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var Ul;!function(CC){CC[CC.FrameCount=1]="FrameCount",CC[CC.FileSize=2]="FileSize",CC[CC.Toc=4]="Toc"}(Ul||(Ul={}));class Tl{constructor(CC,DC,lC,oC,aC){this.bytes=CC,this.view=DC,this.offset=lC,this.start=oC,this.end=aC,this.bufferPos=oC-lC}static tempFromBytes(CC){return new Tl(CC,OC(CC),0,0,CC.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(CC){this.bufferPos=CC-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(CC){this.bufferPos+=CC}slice(CC){let DC=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-CC;if(CC<this.start||CC+DC>this.end)throw new RangeError("Slicing outside of original slice.");return new Tl(this.bytes,this.view,this.offset,CC,CC+DC)}}const dl=(CC,DC)=>{if(CC.filePos<CC.start||CC.filePos+DC>CC.end)throw new RangeError(`Tried reading [${CC.filePos}, ${CC.filePos+DC}), but slice is [${CC.start}, ${CC.end}). This is likely an internal error, please report it alongside the file that caused it.`)},Ml=(CC,DC)=>{dl(CC,DC);const lC=CC.bytes.subarray(CC.bufferPos,CC.bufferPos+DC);return CC.bufferPos+=DC,lC};var Il,el;!function(CC){CC[CC.Unsynchronisation=128]="Unsynchronisation",CC[CC.ExtendedHeader=64]="ExtendedHeader",CC[CC.ExperimentalIndicator=32]="ExperimentalIndicator",CC[CC.Footer=16]="Footer"}(Il||(Il={})),function(CC){CC[CC.ISO_8859_1=0]="ISO_8859_1",CC[CC.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",CC[CC.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",CC[CC.UTF_8=3]="UTF_8"}(el||(el={}));class ql{constructor(CC){this.mutex=new zC,this.trackTimestampInfo=new WeakMap,this.output=CC}onTrackClose(CC){}validateTimestamp(CC,DC,lC){let oC=this.trackTimestampInfo.get(CC);if(oC){if(lC&&(oC.maxTimestampBeforeLastKeyPacket=oC.maxTimestamp),null!==oC.maxTimestampBeforeLastKeyPacket&&DC<oC.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${DC}s, but largest timestamp is ${oC.maxTimestampBeforeLastKeyPacket}s.`);oC.maxTimestamp=Math.max(oC.maxTimestamp,DC)}else{if(!lC)throw new Error("First packet must be a key packet.");oC={maxTimestamp:DC,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(CC,oC)}}}const tl=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const Fl=CC=>{const DC=Math.floor(CC/36e5),lC=Math.floor(CC%36e5/6e4),oC=Math.floor(CC%6e4/1e3),aC=CC%1e3;return DC.toString().padStart(2,"0")+":"+lC.toString().padStart(2,"0")+":"+oC.toString().padStart(2,"0")+"."+aC.toString().padStart(3,"0")};class Jl{constructor(CC){this.writer=CC,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(CC){this.helperView.setUint32(0,CC,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(CC){this.helperView.setUint32(0,Math.floor(CC/2**32),!1),this.helperView.setUint32(4,CC,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(CC){for(let DC=0;DC<CC.length;DC++)this.helperView.setUint8(DC%8,CC.charCodeAt(DC)),DC%8===7&&this.writer.write(this.helper);CC.length%8!==0&&this.writer.write(this.helper.subarray(0,CC.length%8))}writeBox(CC){if(this.offsets.set(CC,this.writer.getPos()),CC.contents&&!CC.children)this.writeBoxHeader(CC,CC.size??CC.contents.byteLength+8),this.writer.write(CC.contents);else{const DC=this.writer.getPos();if(this.writeBoxHeader(CC,0),CC.contents&&this.writer.write(CC.contents),CC.children)for(const aC of CC.children)aC&&this.writeBox(aC);const lC=this.writer.getPos(),oC=CC.size??lC-DC;this.writer.seek(DC),this.writeBoxHeader(CC,oC),this.writer.seek(lC)}}writeBoxHeader(CC,DC){this.writeU32(CC.largeSize?1:DC),this.writeAscii(CC.type),CC.largeSize&&this.writeU64(DC)}measureBoxHeader(CC){return 8+(CC.largeSize?8:0)}patchBox(CC){const DC=this.offsets.get(CC);ZC(void 0!==DC);const lC=this.writer.getPos();this.writer.seek(DC),this.writeBox(CC),this.writer.seek(lC)}measureBox(CC){if(CC.contents&&!CC.children){return this.measureBoxHeader(CC)+CC.contents.byteLength}{let DC=this.measureBoxHeader(CC);if(CC.contents&&(DC+=CC.contents.byteLength),CC.children)for(const lC of CC.children)lC&&(DC+=this.measureBox(lC));return DC}}}const Ol=new Uint8Array(8),Vl=new DataView(Ol.buffer),Hl=CC=>[(CC%256+256)%256],Wl=CC=>(Vl.setUint16(0,CC,!1),[Ol[0],Ol[1]]),ml=CC=>(Vl.setInt16(0,CC,!1),[Ol[0],Ol[1]]),fl=CC=>(Vl.setUint32(0,CC,!1),[Ol[1],Ol[2],Ol[3]]),Gl=CC=>(Vl.setUint32(0,CC,!1),[Ol[0],Ol[1],Ol[2],Ol[3]]),gl=CC=>(Vl.setInt32(0,CC,!1),[Ol[0],Ol[1],Ol[2],Ol[3]]),zl=CC=>(Vl.setUint32(0,Math.floor(CC/2**32),!1),Vl.setUint32(4,CC,!1),[Ol[0],Ol[1],Ol[2],Ol[3],Ol[4],Ol[5],Ol[6],Ol[7]]),Yl=CC=>(Vl.setInt32(0,Math.floor(CC/2**32),!1),Vl.setUint32(4,CC,!1),[Ol[0],Ol[1],Ol[2],Ol[3],Ol[4],Ol[5],Ol[6],Ol[7]]),Nl=CC=>(Vl.setInt16(0,256*CC,!1),[Ol[0],Ol[1]]),pl=CC=>(Vl.setInt32(0,65536*CC,!1),[Ol[0],Ol[1],Ol[2],Ol[3]]),Co=CC=>(Vl.setInt32(0,2**30*CC,!1),[Ol[0],Ol[1],Ol[2],Ol[3]]),Do=(CC,DC)=>{const lC=[];let oC=CC;do{let CC=127&oC;oC>>=7,lC.length>0&&(CC|=128),lC.push(CC),void 0!==DC&&DC--}while(oC>0||DC);return lC.reverse()},oo=function(CC){let DC=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const lC=Array(CC.length).fill(null).map(((DC,lC)=>CC.charCodeAt(lC)));return DC&&lC.push(0),lC},ao=CC=>[pl(CC[0]),pl(CC[1]),Co(CC[2]),pl(CC[3]),pl(CC[4]),Co(CC[5]),pl(CC[6]),pl(CC[7]),Co(CC[8])],Po=(CC,DC,lC)=>({type:CC,contents:DC&&new Uint8Array(DC.flat(10)),children:lC}),Ao=(CC,DC,lC,oC,aC)=>Po(CC,[Hl(DC),fl(lC),oC??[]],aC),Ko=()=>Po("styp",[oo("iso5"),Gl(0),oo("iso5"),oo("iso6"),oo("mp41"),oo("cmfc"),oo("dash")]),Lo=(CC,DC)=>{const lC=Math.max(0,CC.minWrittenTimestamp);let oC=Math.max(0,CC.maxWrittenEndTimestamp-lC);return Number.isFinite(oC)||(oC=0),Ao("sidx",1,0,[Gl(1),Gl(Fa),zl(Oa(lC,Fa)),zl(0),Wl(0),Wl(1),Gl(2147483647&DC),Gl(Oa(oC,Fa)),Gl(0)])},vo=CC=>({type:"mdat",largeSize:CC}),bo=CC=>Po("moov",void 0,[co(CC.creationTime,CC.trackDatas),...CC.trackDatas.map((DC=>ho(DC,CC.creationTime))),CC.isFragmented?Ca(CC.trackDatas):null,Qa(CC)]),co=(CC,DC)=>{const lC=Math.max(0,...DC.map((CC=>Math.max(0,Oa(Va(CC),Fa)+Oa(CC.startTimestampOffset??0,Fa))))),oC=Math.max(0,...DC.map((CC=>CC.track.id)))+1,aC=!qC(CC)||!qC(lC),PC=aC?zl:Gl;return Ao("mvhd",+aC,0,[PC(CC),PC(CC),Gl(Fa),PC(lC),pl(1),Nl(1),Array(10).fill(0),ao(TC),Array(24).fill(0),Gl(oC)])},ho=(CC,DC)=>{const lC=Ja(CC),oC=null!==CC.startTimestampOffset&&0!==CC.startTimestampOffset;return Po("trak",void 0,[ko(CC,DC),oC?Qo(CC):null,ro(CC,DC),void 0!==lC.name?Po("udta",void 0,[Po("name",[...HC.encode(lC.name)])]):null])},ko=(CC,DC)=>{const lC=Math.max(0,Oa(Va(CC),Fa)+Oa(CC.startTimestampOffset??0,Fa)),oC=!qC(DC)||!qC(lC),aC=oC?zl:Gl;let PC;if("video"===CC.type&&CC.track.metadata.transformationMatrix)PC=CC.track.metadata.transformationMatrix;else if("video"===CC.type){const{rotation:DC,flip:lC}=CC.track.metadata;PC=((CC,DC,lC)=>{const[oC,aC,,PC,AC]=CC,KC=Math.abs(oC)*DC+Math.abs(PC)*lC,LC=Math.abs(aC)*DC+Math.abs(AC)*lC;return IC(IC(MC(-DC/2,-lC/2),CC),MC(KC/2,LC/2))})(IC(dC(DC??0),[lC?-1:1,0,0,0,1,0,0,0,1]),CC.info.width,CC.info.height)}else PC=TC;let AC=2;!1!==CC.track.metadata.disposition?.default&&(AC|=1);const KC="video"===CC.type?0:"audio"===CC.type?1:"subtitle"===CC.type?2:NC(CC);return Ao("tkhd",+oC,AC,[aC(DC),aC(DC),Gl(CC.track.id),Gl(0),aC(lC),Array(8).fill(0),Wl(0),Wl(KC),Nl("audio"===CC.type?1:0),Wl(0),ao(PC),pl("video"===CC.type?CC.info.width:0),pl("video"===CC.type?CC.info.height:0)])},Qo=CC=>{const DC=CC.startTimestampOffset;if(ZC(null!==DC),DC>0){const lC=Oa(DC,Fa),oC=Oa(Va(CC),Fa),aC=!qC(lC)||!qC(oC),PC=aC?zl:Gl,AC=aC?Yl:gl;return Po("edts",void 0,[Ao("elst",aC?1:0,0,[Gl(2),PC(lC),AC(-1),pl(1),PC(oC),AC(0),pl(1)])])}{const oC=Oa(-DC,CC.timescale),aC=Math.max(0,Oa(Va(CC),Fa)+Oa(DC,Fa)),PC=!((lC=oC)>=-(2**31)&&lC<2**31)||!qC(aC),AC=PC?zl:Gl,KC=PC?Yl:gl;return Po("edts",void 0,[Ao("elst",PC?1:0,0,[Gl(1),AC(aC),KC(oC),pl(1)])])}var lC},ro=(CC,DC)=>Po("mdia",void 0,[yo(CC,DC),Ro(!0,io[CC.type],Xo[CC.type]),Eo(CC)]),yo=(CC,DC)=>{const lC=Oa(Va(CC),CC.timescale),oC=!qC(DC)||!qC(lC),aC=oC?zl:Gl;return Ao("mdhd",+oC,0,[aC(DC),aC(DC),Gl(CC.timescale),aC(lC),Wl(sa(CC.track.metadata.languageCode??CD)),Wl(0)])},io={video:"vide",audio:"soun",subtitle:"text"},Xo={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},Ro=function(CC,DC,lC){let oC=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Ao("hdlr",0,0,[CC?oo("mhlr"):Gl(0),oo(DC),oo(oC),Gl(0),Gl(0),oo(lC,!0)])},Eo=CC=>Po("minf",void 0,[xo[CC.type](),no(),jo(CC)]),xo={video:()=>Ao("vmhd",0,1,[Wl(0),Wl(0),Wl(0),Wl(0)]),audio:()=>Ao("smhd",0,0,[Wl(0),Wl(0)]),subtitle:()=>Ao("nmhd",0,0)},no=()=>Po("dinf",void 0,[wo()]),wo=()=>Ao("dref",0,0,[Gl(1)],[uo()]),uo=()=>Ao("url ",0,1),jo=CC=>{const DC=CC.compositionTimeOffsetTable.length>1||CC.compositionTimeOffsetTable.some((CC=>0!==CC.sampleCompositionTimeOffset));return Po("stbl",void 0,[So(CC),fo(CC),DC?No(CC):null,DC?po(CC):null,go(CC),zo(CC),Yo(CC),Go(CC)])},So=CC=>{let DC;if("video"===CC.type)DC=Bo(na(CC.track.source._codec,CC.info.decoderConfig.codec),CC);else if("audio"===CC.type){const lC=ua(CC.track.source._codec,CC.info.decoderConfig.codec,CC.muxer.isQuickTime);ZC(lC),DC=Mo(lC,CC)}else"subtitle"===CC.type&&(DC=mo(Sa[CC.track.source._codec],CC));return ZC(DC),Ao("stsd",0,0,[Gl(1)],[DC])},Bo=(CC,DC)=>Po(CC,[Array(6).fill(0),Wl(1),Wl(0),Wl(0),Array(12).fill(0),Wl(DC.info.width),Wl(DC.info.height),Gl(4718592),Gl(4718592),Gl(0),Wl(1),Hl(18),oo(jD),Array(13).fill(0),Wl(DC.info.hasAlphaChannel?32:24),ml(65535)],[wa[DC.track.source._codec]?.(DC)??null,Zo(DC),GC(DC.info.decoderConfig.colorSpace)?null:Uo(DC),so(DC)]),so=CC=>0===CC.avgBitrate&&0===CC.maxBitrate?null:Po("btrt",[Gl(0),Gl(CC.maxBitrate),Gl(CC.avgBitrate)]),Zo=CC=>CC.info.pixelAspectRatio.num===CC.info.pixelAspectRatio.den?null:Po("pasp",[Gl(CC.info.pixelAspectRatio.num),Gl(CC.info.pixelAspectRatio.den)]),Uo=CC=>{const DC=CC.info.decoderConfig.colorSpace;return Po("colr",[oo(CC.muxer.isQuickTime?"nclc":"nclx"),Wl(null!=DC?.primaries?WC[DC.primaries]:2),Wl(null!=DC?.transfer?mC[DC.transfer]:2),Wl(null!=DC?.matrix?fC[DC.matrix]:2),CC.muxer.isQuickTime?[]:Hl((DC?.fullRange?1:0)<<7)])},To=CC=>{if(!CC.info.decoderConfig)return null;const DC=CC.info.decoderConfig,lC=DC.codec.split("."),oC=Number(lC[1]),aC=Number(lC[2]),PC=(Number(lC[3])<<4)+((lC[4]?Number(lC[4]):1)<<1)+(lC[8]?Number(lC[8]):Number(DC.colorSpace?.fullRange??0)),AC=lC[5]?Number(lC[5]):DC.colorSpace?.primaries?WC[DC.colorSpace.primaries]:1,KC=lC[6]?Number(lC[6]):DC.colorSpace?.transfer?mC[DC.colorSpace.transfer]:1,LC=lC[7]?Number(lC[7]):DC.colorSpace?.matrix?fC[DC.colorSpace.matrix]:1;return Ao("vpcC",1,0,[Hl(oC),Hl(aC),Hl(PC),Hl(AC),Hl(KC),Hl(LC),Wl(0)])},Mo=(CC,DC)=>{let lC,oC=0,aC=16;const PC=bl.includes(DC.track.source._codec);if(PC){const CC=DC.track.source._codec,{sampleSize:lC}=Rl(CC);aC=8*lC,aC>16&&(oC=1)}if(DC.muxer.isQuickTime&&(oC=1),0===oC)lC=[Array(6).fill(0),Wl(1),Wl(oC),Wl(0),Gl(0),Wl(DC.info.numberOfChannels),Wl(aC),Wl(0),Wl(0),Wl(DC.info.sampleRate<65536?DC.info.sampleRate:0),Wl(0)];else{const CC=PC?0:-2;lC=[Array(6).fill(0),Wl(1),Wl(oC),Wl(0),Gl(0),Wl(DC.info.numberOfChannels),Wl(Math.min(aC,16)),ml(CC),Wl(0),Wl(DC.info.sampleRate<65536?DC.info.sampleRate:0),Wl(0),PC?[Gl(1),Gl(aC/8),Gl(DC.info.numberOfChannels*aC/8)]:[Gl(0),Gl(0),Gl(0)],Gl(2)]}return Po(CC,lC,[ja(DC.track.source._codec,DC.muxer.isQuickTime)?.(DC)??null,so(DC)])},Io=CC=>{let DC;switch(CC.track.source._codec){case"aac":DC=64;break;case"mp3":DC=107;break;case"vorbis":DC=221;break;default:throw new Error(`Unhandled audio codec: ${CC.track.source._codec}`)}let lC=[...Hl(DC),...Hl(21),...fl(0),...Gl(CC.maxBitrate),...Gl(CC.avgBitrate)];if(CC.info.decoderConfig.description){const DC=JC(CC.info.decoderConfig.description);lC=[...lC,...Hl(5),...Do(DC.byteLength),...DC]}return lC=[...Wl(1),...Hl(0),...Hl(4),...Do(lC.length),...lC,...Hl(6),...Hl(1),...Hl(2)],lC=[...Hl(3),...Do(lC.length),...lC],Ao("esds",0,0,lC)},eo=CC=>Po("wave",void 0,[qo(CC),to(CC),Po("\\0\\0\\0\\0")]),qo=CC=>Po("frma",[oo(ua(CC.track.source._codec,CC.info.decoderConfig.codec,CC.muxer.isQuickTime))]),to=CC=>{const{littleEndian:DC}=Rl(CC.track.source._codec);return Po("enda",[Wl(+DC)])},Fo=CC=>{let DC=CC.info.numberOfChannels,lC=3840,oC=CC.info.sampleRate,aC=0,PC=0,AC=new Uint8Array(0);const KC=CC.info.decoderConfig?.description;if(KC){ZC(KC.byteLength>=18);const CC=JC(KC),LC=GD(CC);DC=LC.outputChannelCount,lC=LC.preSkip,oC=LC.inputSampleRate,aC=LC.outputGain,PC=LC.channelMappingFamily,LC.channelMappingTable&&(AC=LC.channelMappingTable)}return Po("dOps",[Hl(0),Hl(DC),Wl(lC),Gl(oC),ml(aC),Hl(PC),...AC])},Jo=CC=>{const DC=CC.info.decoderConfig?.description;ZC(DC);const lC=JC(DC);return Ao("dfLa",0,0,[...lC.subarray(4)])},Oo=CC=>{const{littleEndian:DC,sampleSize:lC}=Rl(CC.track.source._codec);return Ao("pcmC",0,0,[Hl(+DC),Hl(8*lC)])},Vo=CC=>{ZC(CC.info.primingPacket);const DC=(CC=>{if(CC.length<7)return null;if(11!==CC[0]||119!==CC[1])return null;const DC=new QD(CC);DC.skipBits(16),DC.skipBits(16);const lC=DC.readBits(2);if(3===lC)return null;const oC=DC.readBits(6),aC=DC.readBits(5);if(aC>8)return null;const PC=DC.readBits(3),AC=DC.readBits(3);return 0!==(1&AC)&&1!==AC&&DC.skipBits(2),0!==(4&AC)&&DC.skipBits(2),2===AC&&DC.skipBits(2),{fscod:lC,bsid:aC,bsmod:PC,acmod:AC,lfeon:DC.readBits(1),bitRateCode:Math.floor(oC/2)}})(CC.info.primingPacket.data);if(!DC)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const lC=new Uint8Array(3),oC=new QD(lC);return oC.writeBits(2,DC.fscod),oC.writeBits(5,DC.bsid),oC.writeBits(3,DC.bsmod),oC.writeBits(3,DC.acmod),oC.writeBits(1,DC.lfeon),oC.writeBits(5,DC.bitRateCode),oC.writeBits(5,0),Po("dac3",[...lC])},Ho=CC=>{ZC(CC.info.primingPacket);const DC=(CC=>{if(CC.length<6)return null;if(11!==CC[0]||119!==CC[1])return null;const DC=new QD(CC);DC.skipBits(16);const lC=DC.readBits(2);if(DC.skipBits(3),0!==lC&&2!==lC)return null;const oC=DC.readBits(11),aC=DC.readBits(2);let PC,AC=0;3===aC?(AC=DC.readBits(2),PC=3):PC=DC.readBits(2);const KC=DC.readBits(3),LC=DC.readBits(1),vC=DC.readBits(5);if(vC<11||vC>16)return null;const bC=zD[PC];let cC;return cC=aC<3?wD[aC]/1e3:uD[AC]/1e3,{dataRate:Math.round((oC+1)*cC/(16*bC)),substreams:[{fscod:aC,fscod2:AC,bsid:vC,bsmod:0,acmod:KC,lfeon:LC,numDepSub:0,chanLoc:0}]}})(CC.info.primingPacket.data);if(!DC)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let lC=16;for(const AC of DC.substreams)lC+=23,AC.numDepSub>0?lC+=9:lC+=1;const oC=Math.ceil(lC/8),aC=new Uint8Array(oC),PC=new QD(aC);PC.writeBits(13,DC.dataRate),PC.writeBits(3,DC.substreams.length-1);for(const AC of DC.substreams)PC.writeBits(2,AC.fscod),PC.writeBits(5,AC.bsid),PC.writeBits(1,0),PC.writeBits(1,0),PC.writeBits(3,AC.bsmod),PC.writeBits(3,AC.acmod),PC.writeBits(1,AC.lfeon),PC.writeBits(3,0),PC.writeBits(4,AC.numDepSub),AC.numDepSub>0?PC.writeBits(9,AC.chanLoc):PC.writeBits(1,0);return Po("dec3",[...aC])},Wo=CC=>{ZC(CC.info.primingPacket);const DC=Pl(CC.info.primingPacket.data);if(!DC)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Po("ddts",[...Ll(DC)])},mo=(CC,DC)=>Po(CC,[Array(6).fill(0),Wl(1)],[Ba[DC.track.source._codec](DC),so(DC)]),fo=CC=>Ao("stts",0,0,[Gl(CC.timeToSampleTable.length),CC.timeToSampleTable.map((CC=>[Gl(CC.sampleCount),Gl(CC.sampleDelta)]))]),Go=CC=>{if(CC.samples.every((CC=>"key"===CC.type)))return null;const DC=[...CC.samples.entries()].filter((CC=>{let[,DC]=CC;return"key"===DC.type}));return Ao("stss",0,0,[Gl(DC.length),DC.map((CC=>{let[DC]=CC;return Gl(DC+1)}))])},go=CC=>Ao("stsc",0,0,[Gl(CC.compactlyCodedChunkTable.length),CC.compactlyCodedChunkTable.map((CC=>[Gl(CC.firstChunk),Gl(CC.samplesPerChunk),Gl(1)]))]),zo=CC=>{if("audio"===CC.type&&CC.info.requiresPcmTransformation){const{sampleSize:DC}=Rl(CC.track.source._codec);return Ao("stsz",0,0,[Gl(DC*CC.info.numberOfChannels),Gl(CC.samples.reduce(((DC,lC)=>DC+Oa(lC.duration,CC.timescale)),0))])}return Ao("stsz",0,0,[Gl(0),Gl(CC.samples.length),CC.samples.map((CC=>Gl(CC.size)))])},Yo=CC=>CC.finalizedChunks.length>0&&eC(CC.finalizedChunks).offset>=2**32?Ao("co64",0,0,[Gl(CC.finalizedChunks.length),CC.finalizedChunks.map((CC=>zl(CC.offset)))]):Ao("stco",0,0,[Gl(CC.finalizedChunks.length),CC.finalizedChunks.map((CC=>Gl(CC.offset)))]),No=CC=>Ao("ctts",1,0,[Gl(CC.compositionTimeOffsetTable.length),CC.compositionTimeOffsetTable.map((CC=>[Gl(CC.sampleCount),gl(CC.sampleCompositionTimeOffset)]))]),po=CC=>{let DC=1/0,lC=-1/0,oC=1/0,aC=-1/0;ZC(CC.compositionTimeOffsetTable.length>0),ZC(CC.samples.length>0);for(let AC=0;AC<CC.compositionTimeOffsetTable.length;AC++){const oC=CC.compositionTimeOffsetTable[AC];DC=Math.min(DC,oC.sampleCompositionTimeOffset),lC=Math.max(lC,oC.sampleCompositionTimeOffset)}for(let AC=0;AC<CC.samples.length;AC++){const DC=CC.samples[AC];oC=Math.min(oC,Oa(DC.timestamp,CC.timescale)),aC=Math.max(aC,Oa(DC.timestamp+DC.duration,CC.timescale))}const PC=Math.max(-DC,0);return aC>=2**31?null:Ao("cslg",0,0,[gl(PC),gl(DC),gl(lC),gl(oC),gl(aC)])},Ca=CC=>Po("mvex",void 0,CC.map(Da)),Da=CC=>Ao("trex",0,0,[Gl(CC.track.id),Gl(1),Gl(0),Gl(0),Gl(0)]),la=(CC,DC)=>Po("moof",void 0,[oa(CC),...DC.map(Pa)]),oa=CC=>Ao("mfhd",0,0,[Gl(CC)]),aa=CC=>{let DC=0,lC=0;const oC="delta"===CC.type;return lC|=+oC,DC|=oC?1:2,DC<<24|lC<<16},Pa=CC=>Po("traf",void 0,[Aa(CC),Ka(CC),La(CC)]),Aa=CC=>{ZC(CC.currentChunk);let DC=0;DC|=8,DC|=16,DC|=32,DC|=131072;const lC=CC.currentChunk.samples[1]??CC.currentChunk.samples[0],oC={duration:lC.timescaleUnitsToNextSample,size:lC.size,flags:aa(lC)};return Ao("tfhd",0,131128,[Gl(CC.track.id),Gl(oC.duration),Gl(oC.size),Gl(oC.flags)])},Ka=CC=>(ZC(CC.currentChunk),Ao("tfdt",1,0,[zl(Oa(CC.currentChunk.startTimestamp,CC.timescale))])),La=CC=>{ZC(CC.currentChunk);const DC=CC.currentChunk.samples.map((CC=>CC.timescaleUnitsToNextSample)),lC=CC.currentChunk.samples.map((CC=>CC.size)),oC=CC.currentChunk.samples.map(aa),aC=CC.currentChunk.samples.map((DC=>Oa(DC.timestamp-DC.decodeTimestamp,CC.timescale))),PC=new Set(DC),AC=new Set(lC),KC=new Set(oC),LC=new Set(aC),vC=2===KC.size&&oC[0]!==oC[1],bC=PC.size>1,cC=AC.size>1,hC=!vC&&KC.size>1,kC=LC.size>1||[...LC].some((CC=>0!==CC));let QC=0;return QC|=1,QC|=4*+vC,QC|=256*+bC,QC|=512*+cC,QC|=1024*+hC,QC|=2048*+kC,Ao("trun",1,QC,[Gl(CC.currentChunk.samples.length),Gl(CC.currentChunk.offset-CC.currentChunk.moofOffset||0),vC?Gl(oC[0]):[],CC.currentChunk.samples.map(((CC,PC)=>[bC?Gl(DC[PC]):[],cC?Gl(lC[PC]):[],hC?Gl(oC[PC]):[],kC?gl(aC[PC]):[]]))])},va=CC=>Ao("tfra",1,0,[Gl(CC.track.id),Gl(63),Gl(CC.finalizedChunks.length),CC.finalizedChunks.map((DC=>[zl(Oa(DC.samples[0].timestamp,CC.timescale)),zl(DC.moofOffset),Gl(DC.trafIndex+1),Gl(1),Gl(1)]))]),ba=()=>Ao("mfro",0,0,[Gl(0)]),ca=()=>Po("vtte"),ha=(CC,DC,lC,oC,aC)=>Po("vttc",void 0,[null!==aC?Po("vsid",[gl(aC)]):null,null!==lC?Po("iden",[...HC.encode(lC)]):null,null!==DC?Po("ctim",[...HC.encode(Fl(DC))]):null,null!==oC?Po("sttg",[...HC.encode(oC)]):null,Po("payl",[...HC.encode(CC)])]),ka=CC=>Po("vtta",[...HC.encode(CC)]),Qa=CC=>{const DC=[],lC=CC.format._options.metadataFormat??"auto",oC=CC.output._metadataTags;if("mdir"===lC||"auto"===lC&&!CC.isQuickTime){const CC=Ra(oC);CC&&DC.push(CC)}else if("mdta"===lC){const CC=Ea(oC);CC&&DC.push(CC)}else("udta"===lC||"auto"===lC&&CC.isQuickTime)&&ra(DC,CC.output._metadataTags);return 0===DC.length?null:Po("udta",void 0,DC)},ra=(CC,DC)=>{for(const{key:lC,value:oC}of AD(DC))switch(lC){case"title":CC.push(ya("\\xa9nam",oC));break;case"description":CC.push(ya("\\xa9des",oC));break;case"artist":CC.push(ya("\\xa9ART",oC));break;case"album":CC.push(ya("\\xa9alb",oC));break;case"albumArtist":CC.push(ya("albr",oC));break;case"genre":CC.push(ya("\\xa9gen",oC));break;case"date":CC.push(ya("\\xa9day",oC.toISOString().slice(0,10)));break;case"comment":CC.push(ya("\\xa9cmt",oC));break;case"lyrics":CC.push(ya("\\xa9lyr",oC));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:NC(lC)}if(DC.raw)for(const lC in DC.raw){const oC=DC.raw[lC];null==oC||4!==lC.length||CC.some((CC=>CC.type===lC))||("string"===typeof oC?CC.push(ya(lC,oC)):oC instanceof Uint8Array&&CC.push(Po(lC,Array.from(oC))))}},ya=(CC,DC)=>{const lC=HC.encode(DC);return Po(CC,[Wl(lC.length),Wl(sa("und")),Array.from(lC)])},ia={"image/jpeg":13,"image/png":14,"image/bmp":27},Xa=(CC,DC)=>{const lC=[];for(const{key:oC,value:aC}of AD(CC))switch(oC){case"title":lC.push({key:DC?"title":"\\xa9nam",value:xa(aC)});break;case"description":lC.push({key:DC?"description":"\\xa9des",value:xa(aC)});break;case"artist":lC.push({key:DC?"artist":"\\xa9ART",value:xa(aC)});break;case"album":lC.push({key:DC?"album":"\\xa9alb",value:xa(aC)});break;case"albumArtist":lC.push({key:DC?"album_artist":"aART",value:xa(aC)});break;case"comment":lC.push({key:DC?"comment":"\\xa9cmt",value:xa(aC)});break;case"genre":lC.push({key:DC?"genre":"\\xa9gen",value:xa(aC)});break;case"beatsPerMinute":DC||lC.push({key:"tmpo",value:Po("data",[Gl(21),Gl(0),Wl(aC)])});break;case"lyrics":lC.push({key:DC?"lyrics":"\\xa9lyr",value:xa(aC)});break;case"date":lC.push({key:DC?"date":"\\xa9day",value:xa(aC.toISOString().slice(0,10))});break;case"images":for(const CC of aC)"coverFront"===CC.kind&&lC.push({key:"covr",value:Po("data",[Gl(ia[CC.mimeType]??0),Gl(0),Array.from(CC.data)])});break;case"trackNumber":if(DC){const DC=void 0!==CC.tracksTotal?`${aC}/${CC.tracksTotal}`:aC.toString();lC.push({key:"track",value:xa(DC)})}else lC.push({key:"trkn",value:Po("data",[Gl(0),Gl(0),Wl(0),Wl(aC),Wl(CC.tracksTotal??0),Wl(0)])});break;case"discNumber":DC||lC.push({key:"disc",value:Po("data",[Gl(0),Gl(0),Wl(0),Wl(aC),Wl(CC.discsTotal??0),Wl(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:NC(oC)}if(CC.raw)for(const oC in CC.raw){const aC=CC.raw[oC];null==aC||!DC&&4!==oC.length||lC.some((CC=>CC.key===oC))||("string"===typeof aC?lC.push({key:oC,value:xa(aC)}):aC instanceof Uint8Array?lC.push({key:oC,value:Po("data",[Gl(0),Gl(0),Array.from(aC)])}):aC instanceof hD&&lC.push({key:oC,value:Po("data",[Gl(ia[aC.mimeType]??0),Gl(0),Array.from(aC.data)])}))}return lC},Ra=CC=>{const DC=Xa(CC,!1);return 0===DC.length?null:Ao("meta",0,0,void 0,[Ro(!1,"mdir","","appl"),Po("ilst",void 0,DC.map((CC=>Po(CC.key,void 0,[CC.value]))))])},Ea=CC=>{const DC=Xa(CC,!0);return 0===DC.length?null:Po("meta",void 0,[Ro(!1,"mdta",""),Ao("keys",0,0,[Gl(DC.length)],DC.map((CC=>Po("mdta",[...HC.encode(CC.key)])))),Po("ilst",void 0,DC.map(((CC,DC)=>{const lC=String.fromCharCode(...Gl(DC+1));return Po(lC,void 0,[CC.value])})))])},xa=CC=>Po("data",[Gl(1),Gl(0),...HC.encode(CC)]),na=(CC,DC)=>{switch(CC){case"avc":return DC.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return DC}},wa={avc:CC=>CC.info.decoderConfig&&Po("avcC",[...JC(CC.info.decoderConfig.description)]),hevc:CC=>CC.info.decoderConfig&&Po("hvcC",[...JC(CC.info.decoderConfig.description)]),vp8:To,vp9:To,av1:CC=>Po("av1C",il(CC.info.decoderConfig.codec)),prores:null},ua=(CC,DC,lC)=>{switch(CC){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return DC}if(lC)switch(CC){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(CC){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},ja=(CC,DC)=>{switch(CC){case"aac":case"mp3":case"vorbis":return Io;case"opus":return Fo;case"flac":return Jo;case"ac3":return Vo;case"eac3":return Ho;case"dts":return Wo}if(DC)switch(CC){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return eo}else switch(CC){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Oo}return null},Sa={webvtt:"wvtt"},Ba={webvtt:CC=>Po("vttC",[...HC.encode(CC.info.config.description)])},sa=CC=>{ZC(3===CC.length);let DC=0;for(let lC=0;lC<3;lC++)DC<<=5,DC+=CC.charCodeAt(lC)-96;return DC};class Za{constructor(CC,DC){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,CC._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=CC,CC._setMonotonicity(DC),CC._writerAcquired=!0}start(){ZC(!this.started),this.target._start(),this.started=!0}write(CC){ZC(this.started&&!this.finalized),this.maybeTrackWrites(CC),this.target._write(CC,this.pos),this.pos+=CC.byteLength}seek(CC){this.pos=CC}getPos(){return this.pos}async flush(){return ZC(this.started&&!this.finalized),this.target._flush()}async finalize(){ZC(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(CC){if(!this.trackedWrites)return;let DC=this.getPos();if(DC<this.trackedStart){if(DC+CC.byteLength<=this.trackedStart)return;CC=CC.subarray(this.trackedStart-DC),DC=0}const lC=DC+CC.byteLength-this.trackedStart;let oC=this.trackedWrites.byteLength;for(;oC<lC;)oC*=2;if(oC!==this.trackedWrites.byteLength){const CC=new Uint8Array(oC);CC.set(this.trackedWrites,0),this.trackedWrites=CC}this.trackedWrites.set(CC,DC-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,DC+CC.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const CC={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,CC}}lC(10);class Ua extends bD{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(CC){!1!==this._monotonicity&&(this._monotonicity=CC)}_dispatchWrite(CC,DC){this.onwrite?.(CC,DC),this._emit("write",{start:CC,end:DC})}slice(CC){if(!Number.isInteger(CC)||CC<0)throw new TypeError("offset must be a non-negative integer.");return new ea(this,CC)}}const Ta=65536,da=2**32;class Ma extends Ua{constructor(){let CC=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!CC||"object"!==typeof CC)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==CC.onFinalize&&"function"!==typeof CC.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=CC,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Ta,{maxByteLength:da})}catch{this._buffer=new ArrayBuffer(Ta),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Ta);this._bytes=new Uint8Array(this._buffer)}_ensureSize(CC){let DC=this._buffer.byteLength;for(;DC<CC;)DC*=2;if(DC!==this._buffer.byteLength){if(DC>da)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(DC);else{const CC=new ArrayBuffer(DC),lC=new Uint8Array(CC);lC.set(this._bytes,0),this._buffer=CC,this._bytes=lC}}}_start(){}_write(CC,DC){this._ensureSize(DC+CC.byteLength),this._bytes.set(CC,DC),this._maxPos=Math.max(this._maxPos,DC+CC.byteLength),this._dispatchWrite(DC,DC+CC.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(CC,DC){return this._bytes.slice(CC,DC)}}class Ia extends Ua{_start(){}_write(CC,DC){this._dispatchWrite(DC,DC+CC.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class ea extends Ua{constructor(CC,DC){super(),this._baseTarget=CC,this._offset=DC}_start(){}_write(CC,DC){this._baseTarget._write(CC,this._offset+DC),this._dispatchWrite(DC,DC+CC.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(CC){super._setMonotonicity(CC),this._baseTarget._setMonotonicity(CC)}}class qa{constructor(CC,DC){if(this.rootPath=CC,this.getTarget=DC,"string"!==typeof CC)throw new TypeError("rootPath must be a string.");if("function"!==typeof DC)throw new TypeError("getTarget must be a function.")}}const ta=CC=>{const DC=CC.filePos,lC=Ml(CC,9),oC=new QD(lC);if(4095!==oC.readBits(12))return null;oC.skipBits(1);if(0!==oC.readBits(2))return null;const aC=oC.readBits(1),PC=oC.readBits(2)+1,AC=oC.readBits(4);if(15===AC)return null;oC.skipBits(1);const KC=oC.readBits(3);if(0===KC)throw new Error("ADTS frames with channel configuration 0 are not supported.");oC.skipBits(1),oC.skipBits(1),oC.skipBits(1),oC.skipBits(1);const LC=oC.readBits(13);oC.skipBits(11);const vC=oC.readBits(2)+1;if(1!==vC)throw new Error("ADTS frames with more than one AAC frame are not supported.");let bC=null;return 1===aC?CC.filePos-=2:bC=oC.readBits(16),{objectType:PC,samplingFrequencyIndex:AC,channelConfiguration:KC,frameLength:LC,numberOfAacFrames:vC,crcCheck:bC,startPos:DC}},Fa=57600,Ja=CC=>{const DC={},lC=CC.track;return void 0!==lC.metadata.name&&(DC.name=lC.metadata.name),DC},Oa=function(CC,DC){const lC=CC*DC;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(lC):lC},Va=CC=>{if(0===CC.samples.length)return 0;let DC=1/0,lC=-1/0;for(let oC=0;oC<CC.samples.length;oC++){const aC=CC.samples[oC];aC.timestamp<DC&&(DC=aC.timestamp),aC.timestamp+aC.duration>lC&&(lC=aC.timestamp+aC.duration)}return DC===1/0?0:lC-DC};class Ha extends ql{constructor(CC,DC){super(CC),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new Ma,this.auxWriter=new Za(this.auxTarget,!1),this.auxBoxWriter=new Jl(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=YC(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=DC,this.formatOptions={...DC._options},this.isQuickTime=DC instanceof kP,this.isCmaf=DC instanceof hP,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(DC instanceof hP?1/0:1),this.auxWriter.start()}async start(){const CC=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((CC=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:CC instanceof Ma)),this.boxWriter=new Jl(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof Ma&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const CC=await this.output._getInitTarget(),DC=new Za(CC,!0);DC.start(),this.initWriter=DC,this.initBoxWriter=new Jl(DC)}const DC=this.output.tracks.some((CC=>CC.isVideoTrack()&&"avc"===CC.source._codec));{const CC=this.initBoxWriter??this.boxWriter;if(ZC(CC),this.formatOptions.onFtyp&&CC.writer.startTrackingWrites(),CC.writeBox((CC=>{const DC=512;return CC.isQuickTime?Po("ftyp",[oo("qt  "),Gl(DC),oo("qt  ")]):CC.fragmented?CC.cmaf?Po("ftyp",[oo("iso5"),Gl(DC),oo("iso5"),oo("iso6"),oo("mp41"),oo("cmfc"),oo("dash")]):Po("ftyp",[oo("iso5"),Gl(DC),oo("iso5"),oo("iso6"),oo("mp41")]):Po("ftyp",[oo("isom"),Gl(DC),oo("isom"),CC.holdsAvc?oo("avc1"):[],oo("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:DC,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:DC,start:lC}=CC.writer.stopTrackingWrites();this.formatOptions.onFtyp(DC,lC)}this.ftypSize=CC.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const lC of this.output.tracks)if(void 0===lC.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(ZC(this.writer),ZC(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=vo(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const lC of this.output.tracks)lC.isVideoTrack()&&lC.metadata.decoderConfig?this.getVideoTrackData(lC,lC.metadata.primingPacket??null,{decoderConfig:lC.metadata.decoderConfig}):lC.isAudioTrack()&&lC.metadata.decoderConfig&&this.getAudioTrackData(lC,lC.metadata.primingPacket??null,{decoderConfig:lC.metadata.decoderConfig});CC()}allTracksAreKnown(){for(const CC of this.output.tracks)if(!CC.source._closed&&!this.trackDatas.some((DC=>DC.track===CC)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const CC=this.trackDatas.map((CC=>{if("video"===CC.type)return CC.info.decoderConfig.codec;if("audio"===CC.type)return CC.info.decoderConfig.codec;return{webvtt:"wvtt"}[CC.track.source._codec]}));return(CC=>{let DC=(CC.hasVideo?"video/":CC.hasAudio?"audio/":"application/")+(CC.isQuickTime?"quicktime":"mp4");CC.codecStrings.length>0&&(DC+=`; codecs="${[...new Set(CC.codecStrings)].join(", ")}"`);return DC})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((CC=>"video"===CC.type)),hasAudio:this.trackDatas.some((CC=>"audio"===CC.type)),codecStrings:CC})}getVideoTrackData(CC,DC,lC){const oC=this.trackDatas.find((DC=>DC.track===CC));if(oC)return oC;Sl(lC,CC.source._codec),ZC(lC),ZC(lC.decoderConfig);const aC={...lC.decoderConfig};ZC(void 0!==aC.codedWidth),ZC(void 0!==aC.codedHeight);let PC=!1;if("avc"!==CC.source._codec||aC.description){if("hevc"===CC.source._codec&&!aC.description){if(!DC)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const CC=tD(DC.data);if(!CC)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");aC.description=(CC=>{const DC=[];DC.push(CC.configurationVersion),DC.push((3&CC.generalProfileSpace)<<6|(1&CC.generalTierFlag)<<5|31&CC.generalProfileIdc),DC.push(CC.generalProfileCompatibilityFlags>>>24&255),DC.push(CC.generalProfileCompatibilityFlags>>>16&255),DC.push(CC.generalProfileCompatibilityFlags>>>8&255),DC.push(255&CC.generalProfileCompatibilityFlags),DC.push(...CC.generalConstraintIndicatorFlags),DC.push(255&CC.generalLevelIdc),DC.push(240|CC.minSpatialSegmentationIdc>>8&15),DC.push(255&CC.minSpatialSegmentationIdc),DC.push(252|3&CC.parallelismType),DC.push(252|3&CC.chromaFormatIdc),DC.push(248|7&CC.bitDepthLumaMinus8),DC.push(248|7&CC.bitDepthChromaMinus8),DC.push(CC.avgFrameRate>>8&255),DC.push(255&CC.avgFrameRate),DC.push((3&CC.constantFrameRate)<<6|(7&CC.numTemporalLayers)<<3|(1&CC.temporalIdNested)<<2|3&CC.lengthSizeMinusOne),DC.push(255&CC.arrays.length);for(const lC of CC.arrays){DC.push((1&lC.arrayCompleteness)<<7|63&lC.nalUnitType),DC.push(lC.nalUnits.length>>8&255),DC.push(255&lC.nalUnits.length);for(const CC of lC.nalUnits){DC.push(CC.length>>8&255),DC.push(255&CC.length);for(let lC=0;lC<CC.length;lC++)DC.push(CC[lC])}}return new Uint8Array(DC)})(CC),PC=!0}}else{if(!DC)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const CC=dD(DC.data);if(!CC)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");aC.description=(CC=>{const DC=[];DC.push(CC.configurationVersion),DC.push(CC.avcProfileIndication),DC.push(CC.profileCompatibility),DC.push(CC.avcLevelIndication),DC.push(252|3&CC.lengthSizeMinusOne),DC.push(224|31&CC.sequenceParameterSets.length);for(const lC of CC.sequenceParameterSets){const CC=lC.byteLength;DC.push(CC>>8),DC.push(255&CC);for(let oC=0;oC<CC;oC++)DC.push(lC[oC])}DC.push(CC.pictureParameterSets.length);for(const lC of CC.pictureParameterSets){const CC=lC.byteLength;DC.push(CC>>8),DC.push(255&CC);for(let oC=0;oC<CC;oC++)DC.push(lC[oC])}if((100===CC.avcProfileIndication||110===CC.avcProfileIndication||122===CC.avcProfileIndication||144===CC.avcProfileIndication)&&null!==CC.chromaFormat){ZC(null!==CC.bitDepthLumaMinus8),ZC(null!==CC.bitDepthChromaMinus8),ZC(null!==CC.sequenceParameterSetExt),DC.push(252|3&CC.chromaFormat),DC.push(248|7&CC.bitDepthLumaMinus8),DC.push(248|7&CC.bitDepthChromaMinus8),DC.push(CC.sequenceParameterSetExt.length);for(const lC of CC.sequenceParameterSetExt){const CC=lC.byteLength;DC.push(CC>>8),DC.push(255&CC);for(let oC=0;oC<CC;oC++)DC.push(lC[oC])}}return new Uint8Array(DC)})(CC),PC=!0}const AC=((CC,DC)=>{const lC=CC<0?-1:1;let oC=0,aC=1,PC=1,AC=0,KC=CC=Math.abs(CC);for(;;){const CC=Math.floor(KC),LC=CC*PC+oC,vC=CC*AC+aC;if(vC>DC)return{num:lC*PC,den:AC};if(oC=PC,aC=AC,PC=LC,AC=vC,KC=1/(KC-CC),!isFinite(KC))break}return{num:lC*PC,den:AC}})(1/(CC.metadata.frameRate??Fa),1e6).den,KC=aC.displayAspectWidth,LC=aC.displayAspectHeight,vC=void 0===KC||void 0===LC?{num:1,den:1}:LD({num:KC*aC.codedHeight,den:LC*aC.codedWidth}),bC="ap4h"===aC.codec||"ap4x"===aC.codec,cC={muxer:this,track:CC,type:"video",info:{width:aC.codedWidth,height:aC.codedHeight,pixelAspectRatio:vC,decoderConfig:aC,requiresAnnexBTransformation:PC,hasAlphaChannel:bC},timescale:AC,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:CC.source._nominalBitrate??CC.metadata.averageBitrate??0,maxBitrate:CC.source._nominalBitrate??CC.metadata.bitrate??0};return this.trackDatas.push(cC),this.trackDatas.sort(((CC,DC)=>CC.track.id-DC.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),cC}getAudioTrackData(CC,DC,lC){const oC=this.trackDatas.find((DC=>DC.track===CC));if(oC)return oC;sl(lC,CC.source._codec),ZC(lC),ZC(lC.decoderConfig);const aC={...lC.decoderConfig};let PC=!1;if("aac"===CC.source._codec&&!aC.description){if(!DC)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const CC=ta(Tl.tempFromBytes(DC.data));if(!CC)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const lC=rD[CC.samplingFrequencyIndex],oC=yD[CC.channelConfiguration];if(void 0===lC||void 0===oC)throw new Error("Invalid ADTS frame header.");aC.description=iD({objectType:CC.objectType,outputSampleRate:lC,outputNumberOfChannels:oC}),PC=!0}if(!DC){if("ac3"===CC.source._codec||"eac3"===CC.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===CC.source._codec)throw new Error("DTS requires a priming packet.")}const AC={muxer:this,track:CC,type:"audio",info:{numberOfChannels:lC.decoderConfig.numberOfChannels,sampleRate:lC.decoderConfig.sampleRate,decoderConfig:aC,requiresPcmTransformation:!this.isFragmented&&bl.includes(CC.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:PC,primingPacket:DC},timescale:aC.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:CC.source._nominalBitrate??CC.metadata.averageBitrate??0,maxBitrate:CC.source._nominalBitrate??CC.metadata.bitrate??0};return this.trackDatas.push(AC),this.trackDatas.sort(((CC,DC)=>CC.track.id-DC.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),AC}getSubtitleTrackData(CC,DC){const lC=this.trackDatas.find((DC=>DC.track===CC));if(lC)return lC;Zl(DC),ZC(DC),ZC(DC.config);const oC={muxer:this,track:CC,type:"subtitle",info:{config:DC.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:CC.source._nominalBitrate??CC.metadata.averageBitrate??0,maxBitrate:CC.source._nominalBitrate??CC.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(oC),this.trackDatas.sort(((CC,DC)=>CC.track.id-DC.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),oC}async addEncodedVideoPacket(CC,DC,lC){const oC=await this.mutex.acquire();try{const oC=this.getVideoTrackData(CC,DC,lC);let aC=DC.data;if(oC.info.requiresAnnexBTransformation){const CC=[...sD(aC)].map((CC=>aC.subarray(CC.offset,CC.offset+CC.length)));if(0===CC.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");aC=TD(CC,4)}this.validateTimestamp(oC.track,DC.timestamp,"key"===DC.type);const PC=this.createSampleForTrack(oC,aC,DC.timestamp,DC.duration,DC.type);await this.registerSample(oC,PC)}finally{oC()}}async addEncodedAudioPacket(CC,DC,lC){const oC=await this.mutex.acquire();try{const oC=this.getAudioTrackData(CC,DC,lC);let aC=DC.data;if(oC.info.requiresAdtsStripping){const CC=ta(Tl.tempFromBytes(aC));if(!CC)throw new Error("Expected ADTS frame, didn\'t get one.");const DC=null===CC.crcCheck?7:9;aC=aC.subarray(DC)}this.validateTimestamp(oC.track,DC.timestamp,"key"===DC.type);let PC=DC.timestamp,AC=DC.duration;if(oC.info.requiresPcmTransformation){const CC=Rl(oC.info.decoderConfig.codec).sampleSize*oC.info.numberOfChannels;if(AC=aC.byteLength/CC/oC.info.sampleRate,null!==oC.info.expectedNextPcmPacketTimestamp){const CC=PC-oC.info.expectedNextPcmPacketTimestamp;if(CC<.01)PC=oC.info.expectedNextPcmPacketTimestamp;else{const DC=await this.padWithSilence(oC,oC.info.expectedNextPcmPacketTimestamp,CC);PC=oC.info.expectedNextPcmPacketTimestamp+DC}}oC.info.expectedNextPcmPacketTimestamp=PC+AC}const KC=this.createSampleForTrack(oC,aC,PC,AC,DC.type);await this.registerSample(oC,KC)}finally{oC()}}async padWithSilence(CC,DC,lC){const oC=Oa(lC,CC.timescale);if(lC=oC/CC.timescale,oC>0){const{sampleSize:aC,silentValue:PC}=Rl(CC.info.decoderConfig.codec),AC=oC*CC.info.numberOfChannels,KC=new Uint8Array(aC*AC).fill(PC),LC=this.createSampleForTrack(CC,new Uint8Array(KC.buffer),DC,lC,"key");await this.registerSample(CC,LC)}return lC}async addSubtitleCue(CC,DC,lC){const oC=await this.mutex.acquire();try{const oC=this.getSubtitleTrackData(CC,lC);this.validateTimestamp(oC.track,DC.timestamp,!0),"webvtt"===CC.source._codec&&(oC.cueQueue.push(DC),await this.processWebVTTCues(oC,DC.timestamp))}finally{oC()}}async processWebVTTCues(CC,DC){for(;CC.cueQueue.length>0;){CC.lastCueEndTimestamp??=Math.min(0,CC.cueQueue[0].timestamp);const lC=new Set([]);for(const LC of CC.cueQueue)ZC(LC.timestamp<=DC),ZC(CC.lastCueEndTimestamp<=LC.timestamp+LC.duration),lC.add(Math.max(LC.timestamp,CC.lastCueEndTimestamp)),lC.add(LC.timestamp+LC.duration);const oC=[...lC].sort(((CC,DC)=>CC-DC)),aC=oC[0],PC=oC[1]??aC;if(DC<PC)break;if(CC.lastCueEndTimestamp<aC){this.auxWriter.seek(0);const DC=ca();this.auxBoxWriter.writeBox(DC);const lC=this.auxTarget._getSlice(0,this.auxWriter.getPos()),oC=this.createSampleForTrack(CC,lC,CC.lastCueEndTimestamp,aC-CC.lastCueEndTimestamp,"key");await this.registerSample(CC,oC),CC.lastCueEndTimestamp=aC}this.auxWriter.seek(0);for(let DC=0;DC<CC.cueQueue.length;DC++){const lC=CC.cueQueue[DC];if(lC.timestamp>=PC)break;tl.lastIndex=0;const oC=tl.test(lC.text),AC=lC.timestamp+lC.duration;let KC=CC.cueToSourceId.get(lC);if(void 0===KC&&PC<AC&&(KC=CC.nextSourceId++,CC.cueToSourceId.set(lC,KC)),lC.notes){const CC=ka(lC.notes);this.auxBoxWriter.writeBox(CC)}const LC=ha(lC.text,oC?aC:null,lC.identifier??null,lC.settings??null,KC??null);this.auxBoxWriter.writeBox(LC),AC===PC&&CC.cueQueue.splice(DC--,1)}const AC=this.auxTarget._getSlice(0,this.auxWriter.getPos()),KC=this.createSampleForTrack(CC,AC,aC,PC-aC,"key");await this.registerSample(CC,KC),CC.lastCueEndTimestamp=PC}}createSampleForTrack(CC,DC,lC,oC,aC){return{timestamp:lC,decodeTimestamp:lC,duration:oC,data:DC,size:DC.byteLength,type:aC,timescaleUnitsToNextSample:Oa(oC,CC.timescale)}}processTimestamps(CC,DC){if(0===CC.timestampProcessingQueue.length)return;if("audio"===CC.type&&CC.info.requiresPcmTransformation){ZC(!this.isFragmented),CC.startTimestampOffset??=CC.timestampProcessingQueue[0].timestamp;let DC=0;for(let lC=0;lC<CC.timestampProcessingQueue.length;lC++){const oC=CC.timestampProcessingQueue[lC];DC+=Oa(oC.duration,CC.timescale)}if(0===CC.timeToSampleTable.length)CC.timeToSampleTable.push({sampleCount:DC,sampleDelta:1});else{eC(CC.timeToSampleTable).sampleCount+=DC}return void(CC.timestampProcessingQueue.length=0)}const lC=CC.timestampProcessingQueue.map((CC=>CC.timestamp)).sort(((CC,DC)=>CC-DC));this.isFragmented?CC.startTimestampOffset??=Math.min(lC[0],0):CC.startTimestampOffset??=lC[0];for(let oC=0;oC<CC.timestampProcessingQueue.length;oC++){const DC=CC.timestampProcessingQueue[oC];DC.decodeTimestamp=lC[oC];const aC=Oa(DC.timestamp-DC.decodeTimestamp,CC.timescale),PC=Oa(DC.duration,CC.timescale);if(null!==CC.lastTimescaleUnits){ZC(CC.lastSample);const lC=Oa(DC.decodeTimestamp,CC.timescale,!1),oC=Math.round(lC-CC.lastTimescaleUnits);if(ZC(oC>=0),CC.lastTimescaleUnits+=oC,CC.lastSample.timescaleUnitsToNextSample=oC,!this.isFragmented){let DC=eC(CC.timeToSampleTable);if(ZC(DC),1===DC.sampleCount){DC.sampleDelta=oC;const lC=CC.timeToSampleTable[CC.timeToSampleTable.length-2];lC&&lC.sampleDelta===oC&&(lC.sampleCount++,CC.timeToSampleTable.pop(),DC=lC)}else DC.sampleDelta!==oC&&(DC.sampleCount--,CC.timeToSampleTable.push(DC={sampleCount:1,sampleDelta:oC}));DC.sampleDelta===PC?DC.sampleCount++:CC.timeToSampleTable.push({sampleCount:1,sampleDelta:PC});const lC=eC(CC.compositionTimeOffsetTable);ZC(lC),lC.sampleCompositionTimeOffset===aC?lC.sampleCount++:CC.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:aC})}}else CC.lastTimescaleUnits=Oa(DC.decodeTimestamp,CC.timescale,!1),this.isFragmented||(CC.timeToSampleTable.push({sampleCount:1,sampleDelta:PC}),CC.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:aC}));CC.lastSample=DC}if(CC.timestampProcessingQueue.length=0,ZC(CC.lastSample),ZC(null!==CC.lastTimescaleUnits),void 0!==DC&&0===CC.lastSample.timescaleUnitsToNextSample){ZC("key"===DC.type);const lC=Oa(DC.timestamp,CC.timescale,!1),oC=Math.round(lC-CC.lastTimescaleUnits);CC.lastSample.timescaleUnitsToNextSample=oC}}async registerSample(CC,DC){"key"===DC.type&&this.processTimestamps(CC,DC),CC.timestampProcessingQueue.push(DC),this.isFragmented?(CC.sampleQueue.push(DC),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(CC,DC):await this.addSampleToTrack(CC,DC)}async addSampleToTrack(CC,DC){if(!this.isFragmented&&(CC.samples.push(DC),"reserve"===this.fastStart)){const DC=CC.track.metadata.maximumPacketCount;if(ZC(void 0!==DC),CC.samples.length>DC)throw new Error(`Track #${CC.track.id} has already reached the maximum packet count (${DC}). Either add less packets or increase the maximum packet count.`)}let lC=!1;if(CC.currentChunk){CC.currentChunk.startTimestamp=Math.min(CC.currentChunk.startTimestamp,DC.timestamp);const oC=DC.timestamp-CC.currentChunk.startTimestamp;if(this.isFragmented){const aC=this.trackDatas.every((lC=>{if(CC===lC)return"key"===DC.type;const oC=lC.sampleQueue[0];return oC?"key"===oC.type:lC.closed}));oC>=this.minimumFragmentDuration&&aC&&DC.timestamp>this.maxWrittenTimestamp&&(lC=!0,await this.finalizeFragment())}else lC=oC>=.5}else lC=!0;lC&&(CC.currentChunk&&await this.finalizeCurrentChunk(CC),CC.currentChunk={startTimestamp:DC.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),ZC(CC.currentChunk),CC.currentChunk.samples.push(DC),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,DC.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,DC.timestamp+DC.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,DC.timestamp))}async finalizeCurrentChunk(CC){if(ZC(!this.isFragmented),ZC(this.writer),!CC.currentChunk)return;CC.finalizedChunks.push(CC.currentChunk),this.finalizedChunks.push(CC.currentChunk);let DC=CC.currentChunk.samples.length;if("audio"===CC.type&&CC.info.requiresPcmTransformation&&(DC=CC.currentChunk.samples.reduce(((DC,lC)=>DC+Oa(lC.duration,CC.timescale)),0)),0!==CC.compactlyCodedChunkTable.length&&eC(CC.compactlyCodedChunkTable).samplesPerChunk===DC||CC.compactlyCodedChunkTable.push({firstChunk:CC.finalizedChunks.length,samplesPerChunk:DC}),"in-memory"!==this.fastStart){CC.currentChunk.offset=this.writer.getPos();for(const DC of CC.currentChunk.samples)ZC(DC.data),this.writer.write(DC.data),DC.data=null;await this.writer.flush()}else CC.currentChunk.offset=0}async interleaveSamples(){let CC=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(ZC(this.isFragmented),CC||this.allTracksAreKnown())CC:for(;;){let DC=null,lC=1/0;for(const aC of this.trackDatas){if(!CC&&0===aC.sampleQueue.length&&!aC.closed)break CC;aC.sampleQueue.length>0&&aC.sampleQueue[0].timestamp<lC&&(DC=aC,lC=aC.sampleQueue[0].timestamp)}if(!DC)break;const oC=DC.sampleQueue.shift();await this.addSampleToTrack(DC,oC)}}async finalizeFragment(){let CC=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(ZC(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const CC=this.initBoxWriter??this.boxWriter;ZC(CC),this.formatOptions.onMoov&&CC.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const DC=bo(this);if(CC.writeBox(DC),this.formatOptions.onMoov){const{data:DC,start:lC}=CC.writer.stopTrackingWrites();this.formatOptions.onMoov(DC,lC)}if(this.isCmaf){ZC(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new Jl(this.writer);const CC=this.boxWriter.measureBox(Ko()),DC=this.boxWriter.measureBox(Lo(this,0));this.segmentHeaderSize=CC+DC,this.writer.seek(this.segmentHeaderSize)}}ZC(this.writer),ZC(this.boxWriter);const DC=this.trackDatas.filter((CC=>CC.currentChunk));if(0===DC.length)return void(CC&&await this.writer.flush());const lC=this.nextFragmentNumber++,oC=la(lC,DC),aC=this.writer.getPos(),PC=aC+this.boxWriter.measureBox(oC);let AC=PC+8,KC=1/0;for(let hC=0;hC<DC.length;hC++){const CC=DC[hC];ZC(CC.currentChunk),ZC(null!==CC.startTimestampOffset),CC.currentChunk.offset=AC,CC.currentChunk.moofOffset=aC,CC.currentChunk.trafIndex=hC,CC.currentChunk.startTimestamp-=CC.startTimestampOffset;for(const DC of CC.currentChunk.samples)AC+=DC.size,DC.timestamp-=CC.startTimestampOffset,DC.decodeTimestamp-=CC.startTimestampOffset;KC=Math.min(KC,CC.currentChunk.startTimestamp)}const LC=AC-PC,vC=LC>=2**32;if(vC)for(const hC of DC)hC.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const bC=la(lC,DC);if(this.boxWriter.writeBox(bC),this.formatOptions.onMoof){const{data:CC,start:DC}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(CC,DC,KC)}ZC(this.writer.getPos()===PC),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const cC=vo(vC);cC.size=LC,this.boxWriter.writeBox(cC),this.writer.seek(PC+(vC?16:8));for(const hC of DC)for(const CC of hC.currentChunk.samples)this.writer.write(CC.data),CC.data=null;if(this.formatOptions.onMdat){const{data:CC,start:DC}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(CC,DC)}for(const hC of DC)hC.finalizedChunks.push(hC.currentChunk),this.finalizedChunks.push(hC.currentChunk),hC.currentChunk=null;CC&&await this.writer.flush()}async registerSampleFastStartReserve(CC,DC){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(CC,DC)):CC.sampleQueue.push(DC)}async createFastStartReserveMdat(){ZC(this.writer),ZC(this.boxWriter),this.ensureOneEnabledTrack();const CC=bo(this),DC=this.boxWriter.measureBox(CC)+this.computeSampleTableSizeUpperBound()+4096;ZC(null!==this.ftypSize),this.writer.seek(this.ftypSize+DC),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=vo(!0),this.boxWriter.writeBox(this.mdat);for(const lC of this.trackDatas){for(const CC of lC.sampleQueue)await this.addSampleToTrack(lC,CC);lC.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){ZC("reserve"===this.fastStart);let CC=0;for(const DC of this.trackDatas){const lC=DC.track.metadata.maximumPacketCount;ZC(void 0!==lC),CC+=8*Math.ceil(2/3*lC),CC+=4*lC,CC+=8*Math.ceil(2/3*lC),CC+=12*Math.ceil(2/3*lC),CC+=4*lC,CC+=8*lC}return CC}async onTrackClose(CC){const DC=await this.mutex.acquire(),lC=this.trackDatas.find((DC=>DC.track===CC));lC&&(lC.closed=!0,"subtitle"===lC.type&&"webvtt"===CC.source._codec&&await this.processWebVTTCues(lC,1/0),this.processTimestamps(lC)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),DC()}ensureOneEnabledTrack(){for(const CC of["video","audio","subtitle"]){const DC=this.trackDatas.filter((DC=>DC.type===CC));if(0===DC.length)continue;if(!DC.some((CC=>!1!==CC.track.metadata.disposition?.default))){const CC=DC[0];CC.track.metadata.disposition={...CC.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){ZC(this.isFragmented);const CC=await this.mutex.acquire();try{for(const CC of this.trackDatas)"subtitle"===CC.type&&"webvtt"===CC.track.source._codec&&await this.processWebVTTCues(CC,1/0),this.processTimestamps(CC);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{CC()}}async finalize(){const CC=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const lC of this.trackDatas)lC.closed=!0,"subtitle"===lC.type&&"webvtt"===lC.track.source._codec&&await this.processWebVTTCues(lC,1/0),this.processTimestamps(lC);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const lC of this.trackDatas){await this.finalizeCurrentChunk(lC);const CC=Va(lC);if(CC>0){let DC=0;for(const CC of lC.samples)DC+=CC.size;lC.avgBitrate=Math.round(8*DC/CC)}else lC.avgBitrate=0;let DC=0,oC=0,aC=0;for(let PC=0;PC<lC.samples.length;PC++){const CC=lC.samples[PC];for(oC+=CC.size;CC.decodeTimestamp-lC.samples[DC].decodeTimestamp>=1;)oC-=lC.samples[DC].size,DC++;aC=Math.max(aC,oC)}if(lC.maxBitrate=8*aC,null!==lC.startTimestampOffset)for(let PC=0;PC<lC.samples.length;PC++){const CC=lC.samples[PC];CC.timestamp-=lC.startTimestampOffset,CC.decodeTimestamp-=lC.startTimestampOffset}}if(ZC(this.writer),ZC(this.boxWriter),"in-memory"===this.fastStart){let CC;this.mdat=vo(!1);for(let lC=0;lC<2;lC++){const DC=bo(this),lC=this.boxWriter.measureBox(DC);CC=this.boxWriter.measureBox(this.mdat);let oC=this.writer.getPos()+lC+CC;for(const aC of this.finalizedChunks){aC.offset=oC;for(const{data:DC}of aC.samples)ZC(DC),oC+=DC.byteLength,CC+=DC.byteLength}if(oC<2**32)break;CC>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const DC=bo(this);if(this.boxWriter.writeBox(DC),this.formatOptions.onMoov){const{data:CC,start:DC}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(CC,DC)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=CC,this.boxWriter.writeBox(this.mdat);for(const lC of this.finalizedChunks)for(const CC of lC.samples)ZC(CC.data),this.writer.write(CC.data),CC.data=null;if(this.formatOptions.onMdat){const{data:CC,start:DC}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(CC,DC)}}else if(this.isFragmented)if(this.isCmaf){const CC=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(Ko()),this.boxWriter.writeBox(Lo(this,CC))}else{const CC=this.writer.getPos(),lC=(DC=this.trackDatas,Po("mfra",void 0,[...DC.map(va),ba()]));this.boxWriter.writeBox(lC);const oC=this.writer.getPos()-CC;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(oC)}else{ZC(this.mdat);const CC=this.boxWriter.offsets.get(this.mdat);ZC(void 0!==CC);const DC=this.writer.getPos()-CC;if(this.mdat.size=DC,this.mdat.largeSize=DC>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:CC,start:DC}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(CC,DC)}const lC=bo(this);if("reserve"===this.fastStart){ZC(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(lC);const CC=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:CC})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(lC);if(this.formatOptions.onMoov){const{data:CC,start:DC}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(CC,DC)}}var DC;CC()}}var Wa;!function(CC){CC[CC.EBML=440786851]="EBML",CC[CC.EBMLVersion=17030]="EBMLVersion",CC[CC.EBMLReadVersion=17143]="EBMLReadVersion",CC[CC.EBMLMaxIDLength=17138]="EBMLMaxIDLength",CC[CC.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",CC[CC.DocType=17026]="DocType",CC[CC.DocTypeVersion=17031]="DocTypeVersion",CC[CC.DocTypeReadVersion=17029]="DocTypeReadVersion",CC[CC.Void=236]="Void",CC[CC.Segment=408125543]="Segment",CC[CC.SeekHead=290298740]="SeekHead",CC[CC.Seek=19899]="Seek",CC[CC.SeekID=21419]="SeekID",CC[CC.SeekPosition=21420]="SeekPosition",CC[CC.Duration=17545]="Duration",CC[CC.Info=357149030]="Info",CC[CC.TimestampScale=2807729]="TimestampScale",CC[CC.MuxingApp=19840]="MuxingApp",CC[CC.WritingApp=22337]="WritingApp",CC[CC.Tracks=374648427]="Tracks",CC[CC.TrackEntry=174]="TrackEntry",CC[CC.TrackNumber=215]="TrackNumber",CC[CC.TrackUID=29637]="TrackUID",CC[CC.TrackType=131]="TrackType",CC[CC.FlagEnabled=185]="FlagEnabled",CC[CC.FlagDefault=136]="FlagDefault",CC[CC.FlagForced=21930]="FlagForced",CC[CC.FlagOriginal=21934]="FlagOriginal",CC[CC.FlagHearingImpaired=21931]="FlagHearingImpaired",CC[CC.FlagVisualImpaired=21932]="FlagVisualImpaired",CC[CC.FlagCommentary=21935]="FlagCommentary",CC[CC.FlagLacing=156]="FlagLacing",CC[CC.Name=21358]="Name",CC[CC.Language=2274716]="Language",CC[CC.LanguageBCP47=2274717]="LanguageBCP47",CC[CC.CodecID=134]="CodecID",CC[CC.CodecPrivate=25506]="CodecPrivate",CC[CC.CodecDelay=22186]="CodecDelay",CC[CC.SeekPreRoll=22203]="SeekPreRoll",CC[CC.DefaultDuration=2352003]="DefaultDuration",CC[CC.Video=224]="Video",CC[CC.PixelWidth=176]="PixelWidth",CC[CC.PixelHeight=186]="PixelHeight",CC[CC.DisplayWidth=21680]="DisplayWidth",CC[CC.DisplayHeight=21690]="DisplayHeight",CC[CC.DisplayUnit=21682]="DisplayUnit",CC[CC.AlphaMode=21440]="AlphaMode",CC[CC.Audio=225]="Audio",CC[CC.SamplingFrequency=181]="SamplingFrequency",CC[CC.Channels=159]="Channels",CC[CC.BitDepth=25188]="BitDepth",CC[CC.SimpleBlock=163]="SimpleBlock",CC[CC.BlockGroup=160]="BlockGroup",CC[CC.Block=161]="Block",CC[CC.BlockAdditions=30113]="BlockAdditions",CC[CC.BlockMore=166]="BlockMore",CC[CC.BlockAdditional=165]="BlockAdditional",CC[CC.BlockAddID=238]="BlockAddID",CC[CC.BlockDuration=155]="BlockDuration",CC[CC.ReferenceBlock=251]="ReferenceBlock",CC[CC.Cluster=524531317]="Cluster",CC[CC.Timestamp=231]="Timestamp",CC[CC.Cues=475249515]="Cues",CC[CC.CuePoint=187]="CuePoint",CC[CC.CueTime=179]="CueTime",CC[CC.CueTrackPositions=183]="CueTrackPositions",CC[CC.CueTrack=247]="CueTrack",CC[CC.CueClusterPosition=241]="CueClusterPosition",CC[CC.Colour=21936]="Colour",CC[CC.MatrixCoefficients=21937]="MatrixCoefficients",CC[CC.TransferCharacteristics=21946]="TransferCharacteristics",CC[CC.Primaries=21947]="Primaries",CC[CC.Range=21945]="Range",CC[CC.Projection=30320]="Projection",CC[CC.ProjectionType=30321]="ProjectionType",CC[CC.ProjectionPoseYaw=30323]="ProjectionPoseYaw",CC[CC.ProjectionPosePitch=30324]="ProjectionPosePitch",CC[CC.ProjectionPoseRoll=30325]="ProjectionPoseRoll",CC[CC.Attachments=423732329]="Attachments",CC[CC.AttachedFile=24999]="AttachedFile",CC[CC.FileDescription=18046]="FileDescription",CC[CC.FileName=18030]="FileName",CC[CC.FileMediaType=18016]="FileMediaType",CC[CC.FileData=18012]="FileData",CC[CC.FileUID=18094]="FileUID",CC[CC.Chapters=272869232]="Chapters",CC[CC.Tags=307544935]="Tags",CC[CC.Tag=29555]="Tag",CC[CC.Targets=25536]="Targets",CC[CC.TargetTypeValue=26826]="TargetTypeValue",CC[CC.TargetType=25546]="TargetType",CC[CC.TagTrackUID=25541]="TagTrackUID",CC[CC.TagEditionUID=25545]="TagEditionUID",CC[CC.TagChapterUID=25540]="TagChapterUID",CC[CC.TagAttachmentUID=25542]="TagAttachmentUID",CC[CC.SimpleTag=26568]="SimpleTag",CC[CC.TagName=17827]="TagName",CC[CC.TagLanguage=17530]="TagLanguage",CC[CC.TagString=17543]="TagString",CC[CC.TagBinary=17541]="TagBinary",CC[CC.ContentEncodings=28032]="ContentEncodings",CC[CC.ContentEncoding=25152]="ContentEncoding",CC[CC.ContentEncodingOrder=20529]="ContentEncodingOrder",CC[CC.ContentEncodingScope=20530]="ContentEncodingScope",CC[CC.ContentCompression=20532]="ContentCompression",CC[CC.ContentCompAlgo=16980]="ContentCompAlgo",CC[CC.ContentCompSettings=16981]="ContentCompSettings",CC[CC.ContentEncryption=20533]="ContentEncryption"}(Wa||(Wa={}));Wa.EBML,Wa.Segment,Wa.SeekHead,Wa.Info,Wa.Cluster,Wa.Tracks,Wa.Cues,Wa.Attachments,Wa.Chapters,Wa.Tags;const ma=new Uint32Array(256);for(let TP=0;TP<256;TP++){let CC=TP<<24;for(let DC=0;DC<8;DC++)CC=2147483648&CC?CC<<1^79764919:CC<<1;ma[TP]=CC>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const fa=new Uint32Array(256);for(let TP=0;TP<256;TP++){let CC=TP<<24;for(let DC=0;DC<8;DC++)CC=2147483648&CC?CC<<1^79764919:CC<<1;fa[TP]=CC>>>0&4294967295}const Ga=CC=>{let DC=4294967295;for(let lC=0;lC<CC.length;lC++){const oC=CC[lC];DC=(DC<<8^fa[DC>>>24^oC])>>>0}return DC},ga=new Uint8Array(16);{const CC=OC(ga);ga[0]=0,CC.setUint16(1,45069,!1),CC.setUint16(3,1,!1),ga[5]=193,ga[6]=0,ga[7]=0,CC.setUint16(8,1,!1),CC.setUint16(10,61440,!1),CC.setUint32(12,Ga(ga.subarray(0,12)),!1)}const za=new Uint8Array(0);class Ya{constructor(CC,DC,lC,oC){let aC=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,PC=arguments.length>5?arguments[5]:void 0,AC=arguments.length>6?arguments[6]:void 0;if(this.data=CC,this.type=DC,this.timestamp=lC,this.duration=oC,this.sequenceNumber=aC,CC===za&&void 0===PC)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===PC&&(PC=CC.byteLength),!(CC instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==DC&&"delta"!==DC)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(lC))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(oC)||oC<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(aC))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(PC)||PC<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==AC&&("object"!==typeof AC||!AC))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==AC?.alpha&&!(AC.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==AC?.alphaByteLength&&(!Number.isInteger(AC.alphaByteLength)||AC.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=PC,this.sideData=AC??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===za}get microsecondTimestamp(){return Math.trunc(oD*this.timestamp)}get microsecondDuration(){return Math.trunc(oD*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let CC=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:CC,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(CC,DC){if(!(CC instanceof EncodedVideoChunk||CC instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const lC=new Uint8Array(CC.byteLength);return CC.copyTo(lC),new Ya(lC,CC.type,CC.timestamp/1e6,(CC.duration??0)/1e6,void 0,void 0,DC)}clone(CC){if(void 0!==CC&&("object"!==typeof CC||null===CC))throw new TypeError("options, when provided, must be an object.");if(void 0!==CC?.data&&!(CC.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==CC?.type&&"key"!==CC.type&&"delta"!==CC.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==CC?.timestamp&&!Number.isFinite(CC.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==CC?.duration&&!Number.isFinite(CC.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==CC?.sequenceNumber&&!Number.isFinite(CC.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==CC?.sideData&&("object"!==typeof CC.sideData||null===CC.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new Ya(CC?.data??this.data,CC?.type??this.type,CC?.timestamp??this.timestamp,CC?.duration??this.duration,CC?.sequenceNumber??this.sequenceNumber,this.byteLength,CC?.sideData??this.sideData)}}var Na;!function(CC){CC[CC.PCM=1]="PCM",CC[CC.IEEE_FLOAT=3]="IEEE_FLOAT",CC[CC.ALAW=6]="ALAW",CC[CC.MULAW=7]="MULAW",CC[CC.EXTENSIBLE=65534]="EXTENSIBLE"}(Na||(Na={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let pa=-1/0,CP=-1/0,DP=null;"undefined"!==typeof FinalizationRegistry&&(DP=new FinalizationRegistry((CC=>{const DC=performance.now();"video"===CC.type?(DC-pa>=1e3&&(nD._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),pa=DC),"undefined"!==typeof VideoFrame&&CC.data instanceof VideoFrame&&CC.data.close()):(DC-CP>=1e3&&(nD._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),CP=DC),"undefined"!==typeof AudioData&&CC.data instanceof AudioData&&CC.data.close())})));const lP=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(lP);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class oP{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(CC){}close(){if(this._closingPromise)return;const CC=this._connectedTrack;if(!CC)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===CC.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==CC.output.state&&"finalized"!==CC.output.state&&CC.output._muxer.onTrackClose(CC)})()}async _flushOrWaitForOngoingClose(CC){return this._closingPromise??=(async()=>{await this._flushAndClose(CC),this._closed=!0})()}}class aP extends oP{constructor(CC){if(super(),!vl.includes(CC))throw new TypeError(`Invalid video codec \'${CC}\'. Must be one of: ${vl.join(", ")}.`);this._codec=CC}}const PP=(CC,DC)=>{if(CC.metadata.hasOnlyKeyPackets&&"key"!==DC.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class AP extends aP{constructor(CC){super(CC)}add(CC,DC){if(!(CC instanceof Ya))throw new TypeError("packet must be an EncodedPacket.");if(CC.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==DC&&(!DC||"object"!==typeof DC))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),PP(this._connectedTrack,CC),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,CC,DC)}}class KP extends oP{constructor(CC){if(super(),!hl.includes(CC))throw new TypeError(`Invalid audio codec \'${CC}\'. Must be one of: ${hl.join(", ")}.`);this._codec=CC}}class LP extends oP{constructor(CC){if(super(),!kl.includes(CC))throw new TypeError(`Invalid subtitle codec \'${CC}\'. Must be one of: ${kl.join(", ")}.`);this._codec=CC}}class vP{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((CC=>vl.includes(CC)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((CC=>hl.includes(CC)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((CC=>kl.includes(CC)))}_codecUnsupportedHint(CC){return""}_isFragmentedIsobmff(){return!1}}class bP extends vP{constructor(){let CC=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!CC||"object"!==typeof CC)throw new TypeError("options must be an object.");if(void 0!==CC.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(CC.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==CC.minimumFragmentDuration&&(!KD(CC.minimumFragmentDuration)||CC.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==CC.onFtyp&&"function"!==typeof CC.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==CC.onMoov&&"function"!==typeof CC.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==CC.onMdat&&"function"!==typeof CC.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==CC.onMoof&&"function"!==typeof CC.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==CC.metadataFormat&&!["mdir","mdta","udta","auto"].includes(CC.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=CC}getSupportedTrackCounts(){const CC=2**32-1;return{video:{min:0,max:CC},audio:{min:0,max:CC},subtitle:{min:0,max:CC},total:{min:0,max:CC}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(CC){return new Ha(CC,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class cP extends bP{constructor(CC){super(CC)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...vl,...cl,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...kl]}_codecUnsupportedHint(CC){return(new kP).getSupportedCodecs().includes(CC)?" Switching to MOV will grant support for this codec.":""}}class hP extends bP{constructor(CC){super(CC)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...vl,...cl,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...kl]}}class kP extends bP{constructor(CC){super(CC)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...vl,...hl]}_codecUnsupportedHint(CC){return(new cP).getSupportedCodecs().includes(CC)?" Switching to MP4 will grant support for this codec.":""}}const QP=["video","audio","subtitle"];class rP{constructor(CC,DC,lC,oC,aC){this.id=CC,this.output=DC,this.type=lC,this.source=oC,this.metadata=aC}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(CC){if(!(CC instanceof rP))throw new TypeError("other must be an OutputTrack.");if(this===CC)return!1;const DC=vD(this.metadata.group),lC=vD(CC.metadata.group);for(const oC of DC){if(this.type!==CC.type&&lC.some((CC=>oC===CC)))return!0;if(lC.some((CC=>oC._pairedGroups.has(CC))))return!0}return!1}}class yP extends rP{constructor(CC,DC,lC,oC){super(CC,DC,"video",lC,oC)}}class iP extends rP{constructor(CC,DC,lC,oC){super(CC,DC,"audio",lC,oC)}}class XP extends rP{constructor(CC,DC,lC,oC){super(CC,DC,"subtitle",lC,oC)}}class RP{constructor(){this._pairedGroups=new Set}pairWith(CC){if(!(CC instanceof RP))throw new TypeError("other must be an OutputTrackGroup.");if(this===CC)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(CC),CC._pairedGroups.add(this)}}const EP=CC=>{if(!CC||"object"!==typeof CC)throw new TypeError("metadata must be an object.");if(void 0!==CC.languageCode&&(DC=CC.languageCode,!lD.test(DC)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var DC;if(void 0!==CC.name&&"string"!==typeof CC.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==CC.disposition&&(CC=>{if(!CC||"object"!==typeof CC)throw new TypeError("disposition must be an object.");if(void 0!==CC.default&&"boolean"!==typeof CC.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==CC.primary&&"boolean"!==typeof CC.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==CC.forced&&"boolean"!==typeof CC.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==CC.original&&"boolean"!==typeof CC.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==CC.commentary&&"boolean"!==typeof CC.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==CC.hearingImpaired&&"boolean"!==typeof CC.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==CC.visuallyImpaired&&"boolean"!==typeof CC.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(CC.disposition),void 0!==CC.maximumPacketCount&&(!Number.isInteger(CC.maximumPacketCount)||CC.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==CC.bitrate&&(!Number.isFinite(CC.bitrate)||CC.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==CC.averageBitrate&&(!Number.isFinite(CC.averageBitrate)||CC.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==CC.group&&!(CC.group instanceof RP)&&(!Array.isArray(CC.group)||CC.group.some((CC=>!(CC instanceof RP)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class xP extends bD{get target(){const CC="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(CC);const DC=this._getRootTarget();if(PD(DC))throw new TypeError(CC);return DC}constructor(CC){if(super(),this.state="pending",this.defaultTrackGroup=new RP,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new zC,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!CC||"object"!==typeof CC)throw new TypeError("options must be an object.");if(!(CC.format instanceof vP))throw new TypeError("options.format must be an OutputFormat.");if(!(CC.target instanceof Ua||CC.target instanceof qa))throw new TypeError("options.target must be a Target or a PathedTarget.");if(CC.target instanceof Ua&&this._rememberTarget(CC.target),void 0!==CC.initTarget&&!(CC.initTarget instanceof Ua)&&"function"!==typeof CC.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==CC.onFinalize&&"function"!==typeof CC.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=CC.format,this.Sc=CC.target,this._onFinalize=CC.onFinalize??null,this._initTarget=CC.initTarget??null,this._initTarget instanceof Ua&&this._rememberTarget(this._initTarget),this._muxer=CC.format._createMuxer(this)}_getTargetValidated(CC){ZC(this.Sc instanceof qa);const DC=this.Sc.getTarget(CC),lC=CC=>{if(!(CC instanceof Ua))throw new TypeError("getTarget must return a Target.");return CC};return PD(DC)?DC.then(lC):lC(DC)}async _getTarget(CC){ZC(this.Sc instanceof qa);const DC=await this._getTargetValidated(CC);return this._emit("target",{target:DC,request:CC,isRoot:CC.isRoot}),"canceled"===this.state?await DC._close():this._rememberTarget(DC),DC}_rememberTarget(CC){this._unfinalizedTargets.add(CC),CC.on("finalized",(()=>this._unfinalizedTargets.delete(CC)),{once:!0})}async _getInitTarget(){if(ZC(null!==this._initTarget),this._initTarget instanceof Ua)return this._initTarget;const CC=await this._initTarget();return"canceled"===this.state?await CC._close():this._rememberTarget(CC),CC}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.Sc instanceof Ua)return this._emit("target",{target:this.Sc,request:null,isRoot:!0}),this._rootTarget=this.Sc,this.Sc;const CC={path:this.Sc.rootPath,isRoot:!0,mimeType:this.format.mimeType},DC=this._getTargetValidated(CC),lC=DC=>("canceled"===this.state?DC._close():this._rememberTarget(DC),this._emit("target",{target:DC,request:CC,isRoot:!0}),this._rootTarget=DC,DC);return PD(DC)?this._rootTargetPromise=DC.then(lC):lC(DC)}_getRootWriter(CC){return this._rootWriterPromise??=(async()=>{const DC=await this._getRootTarget(),lC=new Za(DC,"boolean"===typeof CC?CC:CC(DC));return lC.start(),lC})()}addVideoTrack(CC){let DC=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(CC instanceof aP))throw new TypeError("source must be a VideoSource.");if(EP(DC),void 0!==DC.rotation&&![0,90,180,270].includes(DC.rotation))throw new TypeError(`Invalid video rotation: ${DC.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==DC.flip&&"boolean"!==typeof DC.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==DC.transformationMatrix&&(!Array.isArray(DC.transformationMatrix)||9!==DC.transformationMatrix.length||!DC.transformationMatrix.every((CC=>Number.isFinite(CC)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==DC.frameRate&&(!Number.isFinite(DC.frameRate)||DC.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${DC.frameRate}. Must be a positive number.`);if(void 0!==DC.hasOnlyKeyPackets&&"boolean"!==typeof DC.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==DC.canBeTransparent&&"boolean"!==typeof DC.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==DC.decoderConfig&&Sl({decoderConfig:DC.decoderConfig},CC._codec),void 0!==DC.primingPacket){if(!(DC.primingPacket instanceof Ya))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===DC.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const lC={...DC};return lC.group??=this.defaultTrackGroup,this._addTrack(new yP(this.tracks.length+1,this,CC,lC))}addAudioTrack(CC){let DC=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(CC instanceof KP))throw new TypeError("source must be an AudioSource.");if(EP(DC),void 0!==DC.decoderConfig&&sl({decoderConfig:DC.decoderConfig},CC._codec),void 0!==DC.primingPacket){if(!(DC.primingPacket instanceof Ya))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===DC.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const lC={...DC};return lC.group??=this.defaultTrackGroup,this._addTrack(new iP(this.tracks.length+1,this,CC,lC))}addSubtitleTrack(CC){let DC=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(CC instanceof LP))throw new TypeError("source must be a SubtitleSource.");EP(DC);const lC={...DC};return lC.group??=this.defaultTrackGroup,this._addTrack(new XP(this.tracks.length+1,this,CC,lC))}setMetadataTags(CC){if((CC=>{if(!CC||"object"!==typeof CC)throw new TypeError("tags must be an object.");if(void 0!==CC.title&&"string"!==typeof CC.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==CC.description&&"string"!==typeof CC.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==CC.artist&&"string"!==typeof CC.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==CC.album&&"string"!==typeof CC.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==CC.albumArtist&&"string"!==typeof CC.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==CC.trackNumber&&(!Number.isInteger(CC.trackNumber)||CC.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==CC.tracksTotal&&(!Number.isInteger(CC.tracksTotal)||CC.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==CC.discNumber&&(!Number.isInteger(CC.discNumber)||CC.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==CC.discsTotal&&(!Number.isInteger(CC.discsTotal)||CC.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==CC.genre&&"string"!==typeof CC.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==CC.date&&(!(CC.date instanceof Date)||Number.isNaN(CC.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==CC.beatsPerMinute&&(!Number.isInteger(CC.beatsPerMinute)||CC.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==CC.lyrics&&"string"!==typeof CC.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==CC.images){if(!Array.isArray(CC.images))throw new TypeError("tags.images, when provided, must be an array.");for(const DC of CC.images){if(!DC||"object"!==typeof DC)throw new TypeError("Each image in tags.images must be an object.");if(!(DC.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof DC.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(DC.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==CC.comment&&"string"!==typeof CC.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==CC.raw){if(!CC.raw||"object"!==typeof CC.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const DC of Object.values(CC.raw))if(null!==DC&&"string"!==typeof DC&&(!Array.isArray(DC)||!DC.every((CC=>"string"===typeof CC)))&&!(DC instanceof Uint8Array)&&!(DC instanceof hD)&&!(DC instanceof kD)&&!cD(DC))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(CC),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=CC}_addTrack(CC){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(CC.source._connectedTrack)throw new Error("Source is already used for a track.");const DC=this.format.getSupportedTrackCounts(),lC=this.tracks.reduce(((DC,lC)=>DC+(lC.type===CC.type?1:0)),0),oC=DC[CC.type].max;if(lC===oC)throw new Error(0===oC?`${this.format._name} does not support ${CC.type} tracks.`:`${this.format._name} does not support more than ${oC} ${CC.type} track`+(1===oC?"":"s")+".");const aC=DC.total.max;if(this.tracks.length===aC)throw new Error(`${this.format._name} does not support more than ${aC} tracks`+(1===aC?"":"s")+" in total.");if(CC.isVideoTrack()){const DC=this.format.getSupportedVideoCodecs();if(0===DC.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(CC.source._codec));if(!DC.includes(CC.source._codec))throw new Error(`Codec \'${CC.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${DC.map((CC=>`\'${CC}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(CC.source._codec))}else if(CC.isAudioTrack()){const DC=this.format.getSupportedAudioCodecs();if(0===DC.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(CC.source._codec));if(!DC.includes(CC.source._codec))throw new Error(`Codec \'${CC.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${DC.map((CC=>`\'${CC}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(CC.source._codec))}else if(CC.isSubtitleTrack()){const DC=this.format.getSupportedSubtitleCodecs();if(0===DC.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(CC.source._codec));if(!DC.includes(CC.source._codec))throw new Error(`Codec \'${CC.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${DC.map((CC=>`\'${CC}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(CC.source._codec))}return this.tracks.push(CC),CC.source._connectedTrack=CC,CC}hasEnoughTracks(){const CC=this.format.getSupportedTrackCounts();for(const lC of QP){if(this.tracks.reduce(((CC,DC)=>CC+(DC.type===lC?1:0)),0)<CC[lC].min)return!1}const DC=CC.total.min;return!(this.tracks.length<DC)}async start(){const CC=this.format.getSupportedTrackCounts();for(const lC of QP){const DC=this.tracks.reduce(((CC,DC)=>CC+(DC.type===lC?1:0)),0),oC=CC[lC].min;if(DC<oC)throw new Error(oC===CC[lC].max?`${this.format._name} requires exactly ${oC} ${lC} track${1===oC?"":"s"}.`:`${this.format._name} requires at least ${oC} ${lC} track${1===oC?"":"s"}.`)}const DC=CC.total.min;if(this.tracks.length<DC)throw new Error(DC===CC.total.max?`${this.format._name} requires exactly ${DC} track`+(1===DC?"":"s")+".":`${this.format._name} requires at least ${DC} track`+(1===DC?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(nD._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const CC=this._mutex.acquire();try{await this._muxer.start();const CC=this.tracks.map((CC=>CC.source._start()));await Promise.all(CC)}finally{(await CC)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const CC=await this._mutex.acquire();try{const CC=this.tracks.map((CC=>CC.source._flushOrWaitForOngoingClose(!0)));await Promise.all(CC),await Promise.all([...this._unfinalizedTargets].map((CC=>CC._close()))),this._unfinalizedTargets.clear()}finally{CC()}})():void("finalized"===this.state&&nD._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(nD._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const CC=await this._mutex.acquire();try{const CC=this.tracks.map((CC=>CC.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(CC),await this._muxer.finalize(),this._rootWriterPromise){const CC=await this._rootWriterPromise;CC.finalized||(await CC.flush(),await CC.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(DC){throw this.state="canceled",DC}finally{await Promise.all([...this._unfinalizedTargets].map((CC=>CC._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),CC()}})()}}class nP{constructor(CC,DC,lC,oC,aC){this.frameDurationS=lC,this.onFragment=aC,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=DC,this.lastTimestampUs=DC;const PC=CC=>{this.boxes.push(CC)};this.output=new xP({format:new cP({fastStart:"fragmented",minimumFragmentDuration:oC,onFtyp:PC,onMoov:PC,onMoof:PC,onMdat:CC=>{PC(CC),this.fragmentDone()}}),target:new Ia}),this.source=new AP(CC),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(CC,DC){const lC=new Uint8Array(CC.byteLength);CC.copyTo(lC),this.addData(lC,CC.type,CC.timestamp,DC)}addData(CC,DC,lC,oC){const aC=new Ya(CC,DC,(lC-this.firstTimestampUs)/1e6,this.frameDurationS),PC=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,lC),this.pending=this.pending.then((()=>(this.addingTimestampUs=lC,this.source.add(aC,PC?{decoderConfig:oC}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var CC;const DC=wP(this.boxes);this.boxes=[],this.onFragment({bytes:DC,endUs:null!==(CC=this.addingTimestampUs)&&void 0!==CC?CC:this.lastTimestampUs+1e6*this.frameDurationS})}}function wP(CC){const DC=new Uint8Array(CC.reduce(((CC,DC)=>CC+DC.byteLength),0));let lC=0;for(const oC of CC)DC.set(oC,lC),lC+=oC.byteLength;return DC}class uP{constructor(CC,DC,lC,oC){this.plan=CC,this.emit=lC,this.onSlotsLow=oC,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=DC}get partCount(){return this.nextIndex}addFragment(CC){let{bytes:DC,endUs:lC}=CC;this.pendingBytes>0&&this.pendingBytes+DC.byteLength>this.plan.maxBytes&&this.emitPending();let oC=0;for(;DC.byteLength-oC>this.plan.maxBytes-this.pendingBytes;){const CC=this.plan.maxBytes-this.pendingBytes;this.hold(DC.subarray(oC,oC+CC)),oC+=CC,this.emitPending()}this.hold(DC.subarray(oC)),this.completeUntilUs=lC,lC-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(CC){this.pending.push(CC),this.pendingBytes+=CC.byteLength}emitPending(){var CC;const DC=wP(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(CC=this.completeUntilUs)&&void 0!==CC?CC:this.partStartUs,this.emit({index:this.nextIndex++,bytes:DC,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class jP{constructor(CC,DC,lC,oC){let aC=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,PC=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=CC,this.partPlan=DC,this.post=lC,this.onSegmentEncoded=oC,this.journal=aC,this.onMuxFailed=PC,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(CC){const DC=sC()-CC;(DC<this.epochOffsetMs||DC-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=DC)}recordingMs(CC){return CC/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(CC){const DC=null===this.segment?0:(CC-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||DC>=this.segmentDurationMs))&&(this.pendingCutUs=CC);const lC=this.keyFrameMissed||this.pendingCutUs===CC;return this.cutRequested=!1,this.keyFrameMissed=!1,lC}onChunk(CC,DC,lC){if(null!==DC&&void 0!==DC&&DC.decoderConfig&&(this.decoderConfig=DC.decoderConfig),null!==this.pendingCutUs&&CC.timestamp>=this.pendingCutUs){if("key"!==CC.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(CC.timestamp,lC),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const oC=this.segment;if(null===oC.journalHeader)return oC.mp4.add(CC,this.decoderConfig),CC.byteLength;const aC=new Uint8Array(CC.byteLength);return CC.copyTo(aC),oC.mp4.addData(aC,CC.type,CC.timestamp,this.decoderConfig),oC.chunkTimestampsUs.push(CC.timestamp),oC.unjournaled.push({recordingId:oC.journalHeader.recordingId,segmentId:oC.journalId,index:oC.chunkCount++,timestampUs:CC.timestamp,key:"key"===CC.type,data:aC}),performance.now()-oC.lastJournalMs>=250&&this.journalChunks(oC),CC.byteLength}openSegment(CC,DC){const lC=this.nextJournalId++,oC=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:lC,containerCodec:DC.containerCodec,codec:DC.codec,width:DC.width,height:DC.height,fps:DC.fps,decoderConfig:this.decoderConfig,firstTimestampUs:CC,epochOffsetMs:this.epochOffsetMs}:null,aC=[],PC=new uP(this.partPlan,CC,(PC=>{this.postPart(lC,DC,CC,PC,null===oC?null:aC)}),(()=>{var CC;(null===(CC=this.segment)||void 0===CC?void 0:CC.journalId)===lC&&this.requestCut()})),AC=this.partPlan.keyframeIntervalMs/1e3*.9,KC=new nP(DC.containerCodec,CC,1/DC.fps,AC,(CC=>{PC.addFragment(CC)}));return this.post({type:"videoSegmentOpened",journalId:lC}),{mp4:KC,parts:PC,format:DC,journalId:lC,journalHeader:oC,unjournaled:[],chunkTimestampsUs:aC,chunkCount:0,lastJournalMs:performance.now()}}postPart(CC,DC,lC,oC,aC){const{width:PC,height:AC,codec:KC,fps:LC}=DC,{startMs:vC}=function(CC,DC,lC,oC){const aC=CC/1e3+lC;return{startMs:aC,endMs:aC+DC/1e3+1e3/oC}}(lC,0,this.epochOffsetMs,LC),{completeUntilUs:bC}=oC,cC=null===bC?vC:this.recordingMs(bC),hC=oC.bytes.buffer,kC=null===aC||null===bC?null:function(CC,DC){let lC=0,oC=CC.length;for(;lC<oC;){const aC=lC+oC>>1;CC[aC]<DC?lC=aC+1:oC=aC}return lC}(aC,bC);this.post({type:"videoPart",journalId:CC,index:oC.index,bytes:hC,meta:{startMs:vC,endMs:cC,width:PC,height:AC,codec:KC},completeUntilUs:bC,completeUntilIndex:kC},[hC])}journalChunks(CC){const DC=CC.journalHeader;null!==this.journal&&null!==DC&&0!==CC.unjournaled.length&&(DC.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...DC},CC.unjournaled),CC.unjournaled=[],CC.lastJournalMs=performance.now())}closeSegment(CC){const DC=this.segment;this.segment=null,this.pendingCutUs=null,null!==DC&&(CC&&this.onSegmentEncoded(),this.journalChunks(DC),this.finishing=this.finishing.then((async()=>{let CC=null;try{await DC.mp4.finish()}catch(lC){CC=lC}DC.parts.finish(),this.post({type:"videoSegmentClosed",journalId:DC.journalId,parts:DC.parts.partCount}),null!==CC&&(console.error("Failed to finish a session replay video segment.",CC),this.onMuxFailed(CC instanceof Error?CC.message:String(CC)))})).catch((CC=>{console.error("Failed to close a session replay video segment.",CC)})))}whenFinished(){return this.finishing}}function SP(CC,DC){return null!==CC&&DC>=CC}class BP{constructor(CC,DC,lC,oC,aC){let PC=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=CC,this.cssSize=lC,this.post=oC,this.encoderPreference=aC,this.quality=new cC,this.limiter=void 0,this.segmenter=void 0,this.scaler=new xC,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.limiter=new yC(CC.maxFps),this.captureFps=CC.maxFps,this.segmenter=new jP(CC.segmentDurationMs,DC,oC,(()=>{this.encoderFailures=0}),PC,(CC=>{this.stopVideo(`Muxer failed: ${CC}`)})),this.still=new jC(oC),this.stats=this.emptyStats()}handleFrame(CC,DC,lC){const oC=performance.now();try{this.stats.deliveredFrames++;const aC=CC.timestamp/1e3;if(this.segmenter.noteFrameArrival(aC),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(aC))return void this.stats.droppedForFpsCap++;if(this.still.offer(CC,this.segmenter.recordingMs(CC.timestamp)),null===lC)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(DC),this.noteCaptureFps(lC,oC),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(SP(this.rebuildDueMs,oC)||SP(this.fpsRebuildDueMs,oC))return void this.rebuild();if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,CC)}finally{CC.close();const DC=performance.now()-oC;this.stats.workerBusyMs+=DC,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,DC),this.maybePostStats(oC)}}resize(CC){0!==CC.width&&0!==CC.height&&(this.cssSize=CC,this.scheduleRebuildIfSizeChanged())}updateHealth(CC,DC){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const lC=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:CC,pingMs:DC});this.backpressureDropsSinceHealth=0,lC&&(this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:this.levelMaxFps(),reason:this.quality.getLastChangeReason()}),this.rebuildDueMs=performance.now())}setHidden(CC){return this.hidden=CC,CC?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(CC){this.suspended=!0;const DC=this.operations.then(CC).catch((CC=>{console.error("Session replay encoder operation failed.",CC)})).finally((()=>{this.operations===DC&&(this.suspended=!1)}));return this.operations=DC,DC}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var CC;null===(CC=this.active)||void 0===CC||CC.encoder.close(),this.active=null}async drainAndCloseSegment(){const CC=this.active;null===CC||await async function(CC,DC){let lC;const oC=new Promise((CC=>{lC=setTimeout((()=>{CC(!1)}),DC)}));try{return await Promise.race([CC.then((()=>!0)),oC])}finally{clearTimeout(lC)}}(CC.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(CC,"flush timed out")}encode(CC,DC){const lC=this.segmenter.needsKeyFrame(DC.timestamp)||DC.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;lC&&(this.lastKeyframeUs=DC.timestamp);const oC=this.scaleToEncoder(CC,DC);try{CC.encoder.encode(oC,{keyFrame:lC})}catch(aC){return void(aC instanceof DOMException&&("InvalidStateError"===aC.name||"EncodingError"===aC.name)?this.failEncoder(CC,aC.message):++this.refusedFrames>=30?this.failEncoder(CC,`refused 30 frames in a row: ${String(aC)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",aC))}finally{oC!==DC&&oC.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(CC,DC){let lC=DC;if(!this.scalerFailed)try{lC=this.scaler.scale(DC,CC.size)}catch(oC){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",oC)}return lC.displayWidth===CC.size.width&&lC.displayHeight===CC.size.height||(CC.sentMismatchedFrame=!0),lC}onEncoderOutput(CC,DC,lC){const oC=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(CC,DC,{containerCodec:lC.candidate.containerCodec,codec:lC.candidate.config.codec,width:lC.size.width,height:lC.size.height,fps:lC.fps}),this.stats.workerBusyMs+=performance.now()-oC}noteBackingSize(CC){null!==this.backingSize&&hC(this.backingSize,CC)||(this.backingSize=CC,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(CC,DC){this.captureFps=CC,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>.3*this.active.fps?this.fpsRebuildDueMs??=DC+2e3:this.fpsRebuildDueMs=null}targetSize(){var CC;const DC=Math.floor(this.config.maxMacroblocks*this.quality.getLevel().areaScale);return function(CC,DC,lC){const oC=DC.width*DC.height<CC.width*CC.height?DC:CC;let aC=kC(Math.max(oC.width,64)),PC=kC(Math.max(oC.height,64));if(QC({width:aC,height:PC})>lC){const CC=aC,DC=PC;for(aC=kC(aC*Math.sqrt(16*lC*16/(aC*PC))),PC=kC(aC*DC/CC);QC({width:aC,height:PC})>lC;)aC-=2,PC=kC(aC*DC/CC)}return{width:aC,height:PC}}(this.cssSize,null!==(CC=this.backingSize)&&void 0!==CC?CC:this.cssSize,DC)}scheduleRebuildIfSizeChanged(){null===this.active||hC(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const CC=this.quality.getLevel(),DC=this.encodeFps(),lC=this.targetSize(),oC=function(CC){const DC={width:CC.width,height:CC.height,bitrate:CC.bitrate,framerate:CC.maxFps},lC=[],oC=[CC.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],aC=CC.preferQualityLatency?EC:RC;for(const PC of oC)for(const CC of iC)for(const oC of XC)for(const AC of aC)lC.push({config:{...DC,codec:CC,hardwareAcceleration:PC,bitrateMode:oC,latencyMode:AC,avc:{format:"avc"}},containerCodec:"avc"});return lC.push({config:{...DC,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),lC}({...lC,bitrate:Math.round(rC(this.config,lC,CC.areaScale)*DC/this.config.maxFps),maxFps:DC,...this.encoderPreference});let aC=null,PC=0;for(let vC=this.firstViableCandidate;vC<oC.length&&null===aC;vC++){const CC=await VideoEncoder.isConfigSupported(oC[vC].config).catch((CC=>(console.warn("VideoEncoder.isConfigSupported threw.",oC[vC].config,CC),null)));null!==CC&&void 0!==CC&&CC.supported&&(aC=oC[vC],PC=vC,this.firstViableCandidate=vC)}if(null===aC)return void this.markUnavailable(`No supported encoder config at ${lC.width}x${lC.height}`);const AC=new VideoEncoder({output:(CC,DC)=>{this.onEncoderOutput(CC,DC,KC)},error:CC=>{this.failEncoder(KC,CC.message)}}),KC={encoder:AC,candidates:oC,candidateIndex:PC,candidate:aC,size:lC,fps:DC,sentMismatchedFrame:!1};this.active=KC,this.refusedFrames=0,this.limiter.setMaxFps(this.levelMaxFps()),this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{AC.configure(aC.config)}catch(LC){return void this.failEncoder(KC,LC instanceof Error?LC.message:String(LC))}this.scheduleRebuildIfSizeChanged()}levelMaxFps(){return Math.max(8,Math.round(this.config.maxFps*this.quality.getLevel().fpsScale))}encodeFps(){return Math.max(1,Math.min(this.levelMaxFps(),Math.round(this.captureFps)))}failEncoder(CC,DC){console.error("Session replay encoder failed.",CC.candidate.config,DC),this.active===CC&&(this.active=null,"closed"!==CC.encoder.state&&CC.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(CC,DC,lC){var oC;let aC=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const PC=null===(oC=CC[DC])||void 0===oC?void 0:oC.config.hardwareAcceleration;if(!("prefer-hardware"===PC&&lC||"no-preference"!==PC&&aC))return DC+1;for(let AC=DC+1;AC<CC.length;AC++)if(CC[AC].config.hardwareAcceleration!==PC)return AC;return CC.length}(CC.candidates,CC.candidateIndex,CC.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${DC}`))}stopVideo(CC){if(this.unavailable)return;const DC=this.active;this.active=null,null!==DC&&"closed"!==DC.encoder.state&&DC.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(CC)}markUnavailable(CC){console.warn(`Session replay video stopped: ${CC}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:CC})}))}maybePostStats(CC){var DC,lC,oC,aC;const PC=CC-this.statsWindowStartMs;if(PC<5e3)return;const AC=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:PC,qualityLevel:this.quality.getLevelIndex(),codec:null!==(DC=null===AC||void 0===AC?void 0:AC.candidate.config.codec)&&void 0!==DC?DC:null,hardwareAcceleration:null!==(lC=null===AC||void 0===AC?void 0:AC.candidate.config.hardwareAcceleration)&&void 0!==lC?lC:null,encodeWidth:null!==(oC=null===AC||void 0===AC?void 0:AC.size.width)&&void 0!==oC?oC:0,encodeHeight:null!==(aC=null===AC||void 0===AC?void 0:AC.size.height)&&void 0!==aC?aC:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=CC}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let sP=null,ZP=0;function UP(CC){let DC=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(CC,{transfer:DC})}self.onmessage=CC=>{const DC=CC.data;switch(DC.type){case"init":sP=new BP(DC.videoConfig,DC.partPlan,DC.cssSize,UP,DC.encoderPreference,DC.journalRecordingId&&vC.supported?{recordingId:DC.journalRecordingId,journal:new vC}:null);break;case"frame":if(null===sP){console.warn("Session replay video worker got a frame before its pipeline started"),DC.image.close();break}!function(CC,DC,lC,oC,aC){if(DC instanceof VideoFrame)return void CC.handleFrame(DC,oC,aC);let PC;try{PC=new VideoFrame(DC,{timestamp:lC})}catch(AC){return 0===ZP++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",AC),void(30===ZP&&CC.stopVideo(`Bitmap frames keep failing: ${AC instanceof Error?AC.message:String(AC)}`))}finally{DC.close()}ZP=0,CC.handleFrame(PC,oC,aC)}(sP,DC.image,DC.timestampUs,DC.wh,DC.captureFps);break;case"resize":sP.resize(DC.cssSize);break;case"health":sP.updateHealth(DC.gameFps,DC.pingMs);break;case"hidden":sP.setHidden(DC.hidden);break;case"flush":sP.flushSegment();break;case"cut":sP.cutAtNextFrame();break;case"gameJoined":sP.gameJoined()}}})();', "Worker", void 0, lC.p + "sessionReplayVideo.worker.832e3bdb.worker.js")
    }

    function LD(CC) {
      return Math.max(2, 2 * Math.floor(CC / 2))
    }

    function vD(CC) {
      return Math.ceil(CC.width / 16) * Math.ceil(CC.height / 16)
    }
    class bD {
      constructor(CC) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / CC
      }
      setMaxFps(CC) {
        this.intervalMs = 1e3 / CC
      }
      shouldKeep(CC) {
        return !(CC < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = CC - this.nextDueMs > this.intervalMs ? CC + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class cD {
      constructor(CC, DC, lC) {
        this.budgetMsPerSecond = CC, this.minFps = DC, this.smoothedCostMs = lC
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.affordableFps() < this.minFps
      }
      record(CC) {
        const DC = this.paused ? .5 : .05;
        this.smoothedCostMs += (CC - this.smoothedCostMs) * DC
      }
      maxFps(CC) {
        return this.paused ? .1 : Math.min(CC, this.affordableFps())
      }
      affordableFps() {
        return this.budgetMsPerSecond / this.smoothedCostMs
      }
    }
    class hD {
      static isSupported() {
        const CC = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== CC && "requestFrame" in CC.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(CC, DC, lC) {
        this.onFrame = DC, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = CC.captureStream(0);
        const oC = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in oC ? oC : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(lC), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const CC of this.stream.getTracks()) CC.stop();
        this.video.srcObject = null
      }
    }
    class kD {
      constructor(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.worker = CC, this.grab = oC, this.onUnavailable = aC, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = lC.msPerSecond, this.frameCostFloorMs = lC.frameCostFloorMs, this.budget = new cD(this.budgetMsPerSecond, 5, this.frameCostFloorMs), this.wantedFps = DC, this.captureFps = this.budgetedFps(), this.frameLimiter = new bD(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(CC) {
        if (this.stop(), this.render = CC, "stream" === this.grab.path) {
          const DC = new hD(CC.canvas, (CC => {
            this.onStreamFrame(CC)
          }), (CC => {
            this.stream === DC && (this.stop(), this.onUnavailable(`the canvas capture stream didn't play: ${CC instanceof Error?CC.message:String(CC)}`))
          }));
          this.stream = DC
        }
      }
      stop() {
        var CC;
        this.render = null, this.pendingGrab = null, null === (CC = this.stream) || void 0 === CC || CC.close(), this.stream = null
      }
      setMaxFps(CC) {
        this.wantedFps = CC, this.applyFps()
      }
      onAfterRender() {
        const CC = performance.timeOrigin + performance.now(),
          DC = this.render;
        if (null === DC) return;
        const lC = performance.now();
        if (null !== this.pendingGrab) {
          if (lC - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(CC)) return;
        const oC = {
          startMs: lC,
          timestampUs: Math.round(1e3 * CC),
          wh: {
            width: DC.canvas.width,
            height: DC.canvas.height
          },
          syncMs: 0,
          paused: this.isPaused()
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, oC) : "bitmap" === this.grab.path ? this.grabBitmap(DC.canvas, oC) : this.grabVideoFrame(DC.canvas, oC)
      }
      requestStreamFrame(CC, DC) {
        this.pendingGrab = DC;
        try {
          CC.request()
        } catch (lC) {
          return this.pendingGrab = null, void this.grabFailed(lC)
        }
        DC.syncMs = performance.now() - DC.startMs
      }
      grabVideoFrame(CC, DC) {
        let lC;
        try {
          lC = new VideoFrame(CC, {
            timestamp: DC.timestampUs
          })
        } catch (oC) {
          return void this.grabFailed(oC)
        }
        this.deliver(lC, DC), this.recordCost(Math.max(2 * (performance.now() - DC.startMs), this.frameCostFloorMs))
      }
      grabBitmap(CC, DC) {
        const lC = this.grab.cssSize(),
          oC = function(CC, DC, lC) {
            const oC = DC.width * DC.height < CC.width * CC.height ? DC : CC;
            let aC = LD(Math.max(oC.width, 64)),
              PC = LD(Math.max(oC.height, 64));
            if (vD({
                width: aC,
                height: PC
              }) > lC) {
              const CC = aC,
                DC = PC;
              for (aC = LD(aC * Math.sqrt(16 * lC * 16 / (aC * PC))), PC = LD(aC * DC / CC); vD({
                  width: aC,
                  height: PC
                }) > lC;) aC -= 2, PC = LD(aC * DC / CC)
            }
            return {
              width: aC,
              height: PC
            }
          }(0 === lC.width ? DC.wh : lC, DC.wh, this.grab.maxMacroblocks);
        this.pendingGrab = DC, createImageBitmap(CC, {
          resizeWidth: oC.width,
          resizeHeight: oC.height,
          resizeQuality: "low"
        }).then((CC => {
          this.pendingGrab === DC ? (this.pendingGrab = null, this.deliverMeasured(CC, DC)) : CC.close()
        }), (CC => {
          this.pendingGrab === DC && (this.pendingGrab = null, this.grabFailed(CC))
        })), DC.syncMs = performance.now() - DC.startMs
      }
      onStreamFrame(CC) {
        const DC = this.pendingGrab;
        if (null === DC) return;
        this.pendingGrab = null;
        const lC = performance.now();
        let oC;
        try {
          oC = new VideoFrame(CC, {
            timestamp: DC.timestampUs
          })
        } catch (aC) {
          return void this.grabFailed(aC)
        }
        DC.syncMs += performance.now() - lC, this.deliverMeasured(oC, DC)
      }
      deliverMeasured(CC, DC) {
        const lC = performance.now();
        this.deliver(CC, DC), this.recordCost(Math.max(DC.syncMs + performance.now() - lC, this.frameCostFloorMs))
      }
      deliver(CC, DC) {
        const lC = {
          type: "frame",
          image: CC,
          timestampUs: DC.timestampUs,
          wh: DC.wh,
          captureFps: DC.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(lC, [CC])
        } catch (oC) {
          return CC.close(), void this.grabFailed(oC)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(CC) {
        this.budget.record(CC), this.applyFps()
      }
      grabFailed(CC) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", CC);
        !(CC instanceof DOMException && "InvalidStateError" === CC.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.onUnavailable(`canvas grabs keep failing: ${CC instanceof Error?CC.message:String(CC)}`))
      }
      applyFps() {
        const CC = this.budgetedFps();
        CC !== this.captureFps && (this.captureFps = CC, this.frameLimiter.setMaxFps(CC), this.isPaused() && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over a budget of ${this.budgetMsPerSecond} ms/s at 5 fps.`)))
      }
      isPaused() {
        return this.budgetMsPerSecond > 0 && this.budget.paused
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var QD = lC(1450);
    class rD {
      constructor(CC) {
        this.events = CC, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var CC;
        const DC = (0, QD.U)().gameRender();
        if (null === DC || DC.canvas === this.canvas) return DC;
        const lC = null !== this.canvas;
        return this.canvas = DC.canvas, this.observe(DC.canvas, null !== (CC = DC.contextEvents) && void 0 !== CC ? CC : DC.canvas), lC ? this.events.onCanvasSwapped(DC) : this.events.onFirstCanvas(DC), DC
      }
      stop() {
        var CC, DC;
        null === (CC = this.resizeObserver) || void 0 === CC || CC.disconnect(), null === (DC = this.listeners) || void 0 === DC || DC.abort()
      }
      observe(CC, DC) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: lC
        } = this.listeners;
        DC.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: lC
        }), DC.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: lC
        });
        const oC = CC.getBoundingClientRect();
        this.size = {
          width: Math.round(oC.width),
          height: Math.round(oC.height)
        }, this.resizeObserver = new ResizeObserver((CC => {
          const DC = CC[CC.length - 1].contentRect,
            lC = {
              width: Math.round(DC.width),
              height: Math.round(DC.height)
            };
          0 !== lC.width && 0 !== lC.height && (this.size = lC, this.events.onResized(lC))
        })), this.resizeObserver.observe(CC)
      }
    }
    const yD = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      iD = 12e4;
    class XD extends Error {
      constructor(CC, DC) {
        super(DC), this.reason = CC
      }
    }
    class RD {
      constructor(CC, DC, lC, oC, aC) {
        this.access = CC, this.uploadToken = DC, this.transport = lC, this.callbacks = oC, this.options = aC, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(CC) {
        return this.segments.has(CC)
      }
      open(CC, DC) {
        this.segments.set(CC, {
          journalId: CC,
          sequence: DC,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(CC, DC) {
        const lC = this.segments.get(CC);
        if (void 0 !== lC) {
          lC.parts.push(DC), lC.bytes += DC.bytes.byteLength, !lC.cut && null === lC.totalParts && lC.bytes > this.options.maxHeldBytes / 2 && (lC.cut = !0, this.callbacks.cut());
          for (const CC of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(CC, "byteCap"), this.downUntilMs = this.options.nowMs() + iD
          }
          this.pump()
        }
      }
      close(CC, DC) {
        const lC = this.segments.get(CC);
        void 0 !== lC && (lC.totalParts = DC, this.pump())
      }
      forget(CC) {
        this.segments.delete(CC)
      }
      releaseAll() {
        for (const CC of this.segments.values()) CC.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: CC.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let CC = 0;
        for (const DC of this.segments.values()) CC += DC.bytes;
        return CC
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let DC = this.nextWork(); null !== DC; DC = this.nextWork()) try {
            await this.advance(DC)
          } catch (CC) {
            console.warn(`Session replay part joiner failed on video segment ${DC.sequence}; uploading it straight to storage.`, CC), CC instanceof XD || (this.downUntilMs = this.options.nowMs() + iD), this.handBack(DC, CC instanceof XD ? CC.reason : "unreachable")
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const CC of this.segments.values())
          if (CC.sentParts < CC.parts.length || CC.totalParts === CC.parts.length) return CC;
        return null
      }
      async advance(CC) {
        if (CC.sentParts < CC.parts.length) return this.expectHeld(await this.sendPart(CC, CC.parts[CC.sentParts])), void CC.sentParts++;
        for (let DC = 0; this.owns(CC.journalId); DC++) {
          const lC = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: CC.sequence,
            parts: CC.parts.length
          })));
          if (!this.owns(CC.journalId)) return;
          if ("stored" === lC.outcome && lC.stored.parts === CC.parts.length) return this.segments.delete(CC.journalId), void this.callbacks.stored(CC.journalId, CC.sequence, lC.stored);
          if ("missing" !== lC.outcome || DC >= 2) throw this.failure(lC);
          for (const DC of lC.parts) {
            if (!this.owns(CC.journalId)) return;
            const lC = CC.parts[DC];
            if (void 0 === lC) throw new XD("missing", `the joiner asked for part ${DC} of ${CC.parts.length}`);
            this.expectHeld(await this.sendPart(CC, lC))
          }
        }
      }
      sendPart(CC, DC) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: CC.sequence,
          index: DC.index,
          meta: {
            ...DC.meta,
            startMs: Math.round(DC.meta.startMs),
            endMs: Math.round(DC.meta.endMs)
          },
          completeUntilUs: DC.completeUntilUs
        }, DC.bytes)))
      }
      expectHeld(CC) {
        if ("buffered" !== CC.outcome) throw this.failure(CC)
      }
      failure(CC) {
        if ("refused" === CC.outcome) {
          this.refused = !0;
          for (const CC of [...this.segments.values()]) this.handBack(CC, "refused");
          return new XD("refused", `refused: ${CC.reason}`)
        }
        const DC = "stored" === CC.outcome ? "shortStored" : "missing" === CC.outcome ? "missing" : "closed";
        return new XD(DC, `answered ${CC.outcome}`)
      }
      async request(CC) {
        for (let lC = 1;; lC++) {
          try {
            return await CC()
          } catch (DC) {
            if (lC >= 3) throw DC
          }
          await this.options.wait(1e3 * 2 ** (lC - 1))
        }
      }
      handBack(CC, DC) {
        this.segments.delete(CC.journalId) && (this.stats.handBacks[DC]++, this.callbacks.handBack(CC.journalId, CC.sequence, CC.parts, CC.totalParts))
      }
    }
    const ED = FC.d;
    class xD {
      constructor(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = CC, this.uploadToken = DC, this.nextTelemetrySequence = lC, this.queuedDomAfter = oC, this.nowMs = aC, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(CC, DC, lC, oC, aC) {
        const PC = this.segment(CC, DC, lC, oC);
        if (void 0 === aC) return void this.request(PC, 0);
        const AC = aC.then((() => {
          this.stopped || this.segments.get(wD(CC, DC)) !== PC || PC.requested || this.request(PC, 0), this.videoDue === AC && (this.videoDue = null)
        }));
        this.videoDue = AC
      }
      async takeDom(CC) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, CC);
        const DC = this.dom;
        if ((null === DC || void 0 === DC ? void 0 : DC.sequence) !== CC) return;
        this.dom = null;
        const lC = await DC.upload;
        return void 0 !== lC && nD(lC, this.nowMs()) ? lC.upload : void 0
      }
      async get(CC, DC, lC, oC, aC) {
        const PC = this.segment(CC, DC, lC, aC),
          AC = PC.requests.find((CC => oC >= CC.first && oC < CC.end));
        if (void 0 === this.valid(PC, oC) && void 0 !== AC) {
          const CC = await AC.answer.catch((() => null));
          if (null !== CC && "rejected" in CC) return CC
        }
        let KC = this.valid(PC, oC);
        if (void 0 === KC) {
          const CC = await this.request(PC, oC).answer;
          if ("rejected" in CC) return CC;
          KC = CC[0]
        }
        return KC
      }
      takeTelemetry(CC) {
        const DC = this.telemetry;
        if ((null === DC || void 0 === DC ? void 0 : DC.sequence) === CC) return this.telemetry = null, nD(DC.eK, this.nowMs()) ? DC.eK.target : void 0
      }
      peek(CC, DC, lC) {
        const oC = this.segments.get(wD(CC, DC));
        return void 0 === oC ? void 0 : this.valid(oC, lC)
      }
      expire(CC, DC, lC) {
        const oC = this.segments.get(wD(CC, DC)),
          aC = null === oC || void 0 === oC ? void 0 : oC.eK.get(lC);
        if (void 0 !== oC && void 0 !== aC)
          for (const [PC, AC] of oC.eK) AC.expiresAtMs <= aC.expiresAtMs && oC.eK.delete(PC)
      }
      stop() {
        this.stopped = !0
      }
      forget(CC, DC) {
        this.segments.delete(wD(CC, DC))
      }
      segment(CC, DC, lC, oC) {
        const aC = wD(CC, DC);
        let PC = this.segments.get(aC);
        return void 0 === PC && (PC = {
          kind: CC,
          sequence: DC,
          contentType: lC,
          slots: oC,
          eK: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(aC, PC)), PC
      }
      valid(CC, DC) {
        const lC = CC.eK.get(DC);
        return void 0 !== lC && nD(lC, this.nowMs()) ? lC.target : void 0
      }
      telemetryToAskFor() {
        const CC = this.nextTelemetrySequence(),
          DC = this.telemetry;
        return this.telemetryAsked === CC || null !== DC && DC.sequence === CC && nD(DC.eK, this.nowMs()) ? null : CC
      }
      domToAskFor() {
        var CC;
        const DC = this.queuedDomAfter(this.domTaken);
        return null === DC || DC.sequence === (null === (CC = this.dom) || void 0 === CC ? void 0 : CC.sequence) ? null : DC
      }
      request(CC, DC) {
        const lC = DC < CC.slots.count ? CC.slots.count : DC + 1,
          oC = this.nowMs();
        CC.requested = !0;
        const aC = "video" === CC.kind ? this.telemetryToAskFor() : null;
        null !== aC && (this.telemetryAsked = aC);
        const PC = "video" === CC.kind ? this.domToAskFor() : null,
          AC = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: CC.kind,
            sequence: CC.sequence,
            contentType: CC.contentType,
            parts: {
              first: DC,
              count: lC - DC,
              maxBytes: CC.slots.maxBytes
            },
            ...null === aC ? {} : {
              nextTelemetry: {
                sequence: aC,
                maxBytes: ED
              }
            },
            ...null === PC ? {} : {
              dom: PC
            }
          });
        if (null !== PC) {
          const CC = AC.then((CC => {
            if ("rejected" in CC || void 0 === CC.domUpload) return;
            const {
              expiresInSecs: DC,
              ...lC
            } = CC.domUpload;
            return {
              upload: lC,
              expiresAtMs: oC + 1e3 * DC
            }
          }), (() => {
            var CC;
            (null === (CC = this.dom) || void 0 === CC ? void 0 : CC.sequence) === PC.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: PC.sequence,
            upload: CC
          }
        }
        const KC = AC.then((lC => {
            var PC, AC;
            if ("rejected" in lC) return lC;
            const KC = oC + 1e3 * lC.expiresInSecs;
            lC.targets.forEach(((lC, oC) => {
              CC.eK.set(DC + oC, {
                target: lC,
                expiresAtMs: KC
              })
            }));
            return null !== aC && aC >= this.nextTelemetrySequence() && (null !== (PC = null === (AC = this.telemetry) || void 0 === AC ? void 0 : AC.sequence) && void 0 !== PC ? PC : -1) <= aC && void 0 !== lC.telemetryTarget && (this.telemetry = {
              sequence: aC,
              eK: {
                target: lC.telemetryTarget,
                expiresAtMs: KC
              }
            }), lC.targets
          })),
          LC = {
            first: DC,
            end: lC,
            answer: KC
          };
        CC.requests.push(LC);
        const vC = () => {
          CC.requests.splice(CC.requests.indexOf(LC), 1), null !== aC && this.telemetryAsked === aC && (this.telemetryAsked = null)
        };
        return KC.then(vC, vC), LC
      }
    }

    function nD(CC, DC) {
      return CC.expiresAtMs - 6e4 > DC
    }

    function wD(CC, DC) {
      return `${CC}:${DC}`
    }
    const uD = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function jD(CC) {
      return new Promise((DC => {
        const lC = () => {
            clearTimeout(oC), window.removeEventListener("online", lC), DC()
          },
          oC = setTimeout(lC, CC);
        window.addEventListener("online", lC)
      }))
    }
    const SD = ["video", "dom"],
      BD = "video",
      sD = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      ZD = "an earlier part of its segment was dropped",
      UD = new Set([403, 408, 409, 429]),
      TD = new Set(["RequestTimeout", "IncompleteBody"]);
    class dD {
      constructor(CC, DC, lC, oC) {
        this.transport = CC, this.uploadToken = DC, this.options = lC, this.callbacks = oC, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new xD(CC, DC, (() => {
          var CC;
          return null !== (CC = this.nextSequence.get("telemetry")) && void 0 !== CC ? CC : 0
        }), (CC => {
          const DC = this.queue.find((DC => "dom" === DC.kind && DC.sequence > CC));
          return void 0 === DC ? null : {
            sequence: DC.sequence,
            byteLength: DC.bytes.byteLength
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
        return this.queue.map((CC => {
          let {
            kind: DC,
            sequence: lC,
            meta: oC
          } = CC;
          return {
            kind: DC,
            sequence: lC,
            meta: oC
          }
        }))
      }
      openSegment(CC, DC, lC, oC) {
        const aC = this.takeSequence(CC);
        return this.prefetchTargets(CC, aC, DC, lC, oC), aC
      }
      prefetchTargets(CC, DC, lC, oC, aC) {
        this.stopped || this.targets.prefetch(CC, DC, lC, oC, aC)
      }
      peekTarget(CC, DC, lC) {
        return this.targets.peek(CC, DC, lC)
      }
      closeSegment(CC, DC) {
        this.targets.forget(CC, DC), CC === BD && this.brokenSegments.delete(DC)
      }
      enqueue(CC) {
        var DC, lC;
        const oC = null !== (DC = null === (lC = CC.part) || void 0 === lC ? void 0 : lC.sequence) && void 0 !== DC ? DC : null;
        if (this.stopped) return this.callbacks.onDropped(CC, "uploader stopped", oC), null;
        if (null !== oC && CC.kind === BD && this.brokenSegments.has(oC)) return this.callbacks.onDropped(CC, ZD, oC), null;
        "still" === CC.kind && this.removeQueued(CC.kind);
        const aC = {
            ...CC,
            sequence: null !== oC && void 0 !== oC ? oC : this.takeSequence(CC.kind)
          },
          PC = this.queue.findIndex(((DC, lC) => (lC > 0 || !this.uploadInFlight) && sD[DC.kind] > sD[CC.kind]));
        return this.queue.splice(-1 === PC ? this.queue.length : PC, 0, aC), this.queuedBytes += CC.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(aC) ? aC.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const CC of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= CC.bytes.byteLength, this.callbacks.onDropped(CC, "uploader stopped", CC.sequence)
      }
      takeSequence(CC) {
        var DC;
        const lC = null !== (DC = this.nextSequence.get(CC)) && void 0 !== DC ? DC : 0;
        return this.nextSequence.set(CC, lC + 1), lC
      }
      removeQueued(CC) {
        for (let DC = this.queue.length - 1; DC >= (this.uploadInFlight ? 1 : 0); DC--)
          if (this.queue[DC].kind === CC) {
            const [CC] = this.queue.splice(DC, 1);
            this.queuedBytes -= CC.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const CC of SD)
          for (const DC of [!1, !0])
            for (let lC = this.uploadInFlight ? 1 : 0; lC < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const oC = this.queue[lC];
              if (oC.kind !== CC || !0 === oC.dropLast && !DC) {
                lC++;
                continue
              }
              const [aC] = this.queue.splice(lC, 1);
              this.queuedBytes -= aC.bytes.byteLength, this.callbacks.onDropped(aC, "backlog over cap", aC.sequence), this.segmentBroken(aC)
            }
      }
      segmentBroken(CC) {
        if (void 0 !== CC.part && CC.kind === BD) {
          this.brokenSegments.add(CC.sequence);
          for (let DC = this.queue.length - 1; DC >= (this.uploadInFlight ? 1 : 0); DC--) {
            const lC = this.queue[DC];
            lC.kind === BD && void 0 !== lC.part && lC.sequence === CC.sequence && (this.queue.splice(DC, 1), this.queuedBytes -= lC.bytes.byteLength, this.callbacks.onDropped(lC, ZD, lC.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const CC = this.queue[0];
            this.uploadInFlight = !0;
            const DC = await this.upload(CC);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= CC.bytes.byteLength, "uploaded" !== DC.type ? (this.callbacks.onDropped(CC, DC.reason, CC.sequence), this.segmentBroken(CC), "refused" !== DC.type || this.stopped || "telemetry" !== CC.kind || (console.warn(`Session replay uploads refused (${DC.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(DC.reason))) : this.callbacks.onUploaded(CC, CC.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(CC) {
        let DC = null,
          lC = 0;
        for (let aC = 1;; aC++) {
          try {
            if (null === DC) {
              const lC = await this.requestTarget(CC);
              if ("rejected" in lC) {
                if (!lC.retryable) return {
                  type: "refused",
                  reason: lC.reason
                };
                throw new Error(`rejected for now: ${lC.reason}`)
              }
              DC = lC
            }
            try {
              "put" === DC.type ? await this.transport.put(DC.url, CC.bytes, CC.contentType, DC.ifNoneMatch) : await this.transport.post(DC.target, CC.bytes, CC.contentType)
            } catch (oC) {
              if (oC instanceof OC.d && null !== oC.status && oC.status < 500 && !UD.has(oC.status) && (null === oC.storageCode || !TD.has(oC.storageCode))) return console.warn(`Session replay ${CC.kind} segment ${CC.sequence} refused by storage:`, oC), {
                type: "dropped",
                reason: oC.message
              };
              throw oC
            }
            return {
              type: "uploaded"
            }
          } catch (oC) {
            const aC = oC instanceof Error ? oC.message : String(oC),
              PC = void 0 === CC.part ? "" : ` part ${CC.part.index}`;
            if (console.warn(`Session replay ${CC.kind} segment ${CC.sequence}${PC} upload failed:`, oC), oC instanceof OC.d && (403 === oC.status && (DC = null, void 0 !== CC.part && this.targets.expire(CC.kind, CC.sequence, CC.part.index)), ++lC >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: aC
            }
          }
          const PC = Math.min(3e4, this.options.baseBackoffMs * 2 ** (aC - 1));
          if (await this.options.wait(PC * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(CC) {
        const {
          part: DC
        } = CC;
        if (void 0 !== DC) {
          const lC = await this.targets.get(CC.kind, CC.sequence, CC.contentType, DC.index, DC.slots);
          return "rejected" in lC ? lC : {
            type: "post",
            target: lC
          }
        }
        const lC = "dom" === CC.kind ? await this.targets.takeDom(CC.sequence) : void 0;
        if (void 0 !== lC) return {
          type: "put",
          url: lC.uploadUrl,
          ifNoneMatch: lC.ifNoneMatch
        };
        const oC = "telemetry" === CC.kind && CC.bytes.byteLength <= ED ? this.targets.takeTelemetry(CC.sequence) : void 0;
        if (void 0 !== oC) return {
          type: "post",
          target: oC
        };
        const aC = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: CC.kind,
          sequence: CC.sequence,
          contentType: CC.contentType,
          byteLength: CC.bytes.byteLength
        });
        return "rejected" in aC ? aC : {
          type: "put",
          url: aC.uploadUrl,
          ifNoneMatch: aC.ifNoneMatch
        }
      }
    }
    class MD {
      constructor(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = CC, this.slots = DC, this.manifest = lC, this.journal = oC, this.cut = aC, this.joiner = PC, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(CC, DC) {
        switch (CC.type) {
          case "videoSegmentOpened": {
            var lC, oC;
            if (null !== (lC = this.joiner) && void 0 !== lC && lC.accepting) {
              var aC;
              const DC = this.uploader.takeSequence("video");
              this.joiner.open(CC.journalId, DC), this.openJournalId = CC.journalId, null === (aC = this.journal) || void 0 === aC || aC.videoQueued(CC.journalId, DC);
              break
            }
            const PC = this.uploader.openSegment("video", "video/mp4", this.slots, DC);
            this.segments.set(CC.journalId, {
              sequence: PC,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = CC.journalId, null === (oC = this.journal) || void 0 === oC || oC.videoQueued(CC.journalId, PC);
            break
          }
          case "videoPart": {
            var PC;
            if (null !== (PC = this.joiner) && void 0 !== PC && PC.owns(CC.journalId)) {
              const {
                index: DC,
                bytes: lC,
                meta: oC,
                completeUntilUs: aC,
                completeUntilIndex: PC
              } = CC;
              this.joiner.addPart(CC.journalId, {
                index: DC,
                bytes: lC,
                meta: oC,
                completeUntilUs: aC,
                completeUntilIndex: PC
              });
              break
            }
            const DC = this.segments.get(CC.journalId);
            void 0 !== DC && this.enqueuePart(CC.journalId, DC.sequence, CC);
            break
          }
          case "videoSegmentClosed": {
            var AC;
            if (null !== (AC = this.joiner) && void 0 !== AC && AC.owns(CC.journalId)) {
              var KC;
              if (this.openJournalId === CC.journalId && (this.openJournalId = null), CC.parts > 0) this.joiner.close(CC.journalId, CC.parts);
              else this.joiner.forget(CC.journalId), null === (KC = this.journal) || void 0 === KC || KC.videoSettled(CC.journalId);
              break
            }
            const DC = this.segments.get(CC.journalId);
            if (void 0 === DC) break;
            DC.totalParts = CC.parts, this.openJournalId === CC.journalId && (this.openJournalId = null), this.maybeDone(CC.journalId, DC);
            break
          }
        }
      }
      joinedStored(CC, DC, lC) {
        this.manifest.setVideoSegment(DC, lC.meta, null), this.storedWhole.set(DC, CC)
      }
      joinedHandedBack(CC, DC, lC, oC) {
        const aC = {
          sequence: DC,
          settledParts: 0,
          totalParts: oC,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(CC, aC), this.uploader.prefetchTargets("video", DC, "video/mp4", this.slots);
        for (const PC of lC) this.enqueuePart(CC, DC, PC)
      }
      enqueuePart(CC, DC, lC) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: lC.bytes,
          meta: {
            type: "video",
            meta: lC.meta,
            journalId: CC,
            index: lC.index,
            completeUntilUs: lC.completeUntilUs,
            completeUntilIndex: lC.completeUntilIndex
          },
          part: {
            sequence: DC,
            index: lC.index,
            slots: this.slots
          }
        })
      }
      landed(CC, DC) {
        if (null !== CC.completeUntilUs && CC.meta.endMs > CC.meta.startMs) {
          var lC, oC;
          const aC = this.segments.get(CC.journalId);
          void 0 !== aC && (aC.landedParts = CC.index + 1), this.manifest.setVideoSegment(DC, CC.meta, CC.index + 1), null === (lC = this.journal) || void 0 === lC || lC.videoPartLanded(CC.journalId, {
            partsLanded: CC.index + 1,
            completeUntilUs: CC.completeUntilUs,
            meta: CC.meta
          }, null !== (oC = CC.completeUntilIndex) && void 0 !== oC ? oC : 0)
        }
        this.settled(CC)
      }
      dropped(CC) {
        this.settled(CC), CC.journalId === this.openJournalId && CC.journalId !== this.cutJournalId && (this.cutJournalId = CC.journalId, this.cut())
      }
      listed(CC, DC) {
        if (null !== DC)
          for (const [oC, aC] of this.segments) aC.sequence === CC && (aC.listedParts = Math.max(aC.listedParts, DC), this.maybeDone(oC, aC));
        else {
          const DC = this.storedWhole.get(CC);
          var lC;
          void 0 !== DC && (this.storedWhole.delete(CC), null === (lC = this.journal) || void 0 === lC || lC.videoSettled(DC))
        }
      }
      settled(CC) {
        const DC = this.segments.get(CC.journalId);
        void 0 !== DC && (DC.settledParts++, this.maybeDone(CC.journalId, DC))
      }
      maybeDone(CC, DC) {
        if (null === DC.totalParts || DC.settledParts < DC.totalParts) return;
        const lC = DC.listedParts >= DC.landedParts;
        var oC, aC;
        DC.uploaded || (DC.uploaded = !0, this.uploader.closeSegment("video", DC.sequence), lC || null === (oC = this.journal) || void 0 === oC || oC.videoUploaded(CC));
        lC && (this.segments.delete(CC), null === (aC = this.journal) || void 0 === aC || aC.videoSettled(CC))
      }
    }
    var ID = lC(4296),
      eD = lC(5740);
    class qD {
      constructor(CC, DC) {
        this.deps = CC, this.videoStatus = DC, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new rD({
          onFirstCanvas: CC => {
            void 0 === CC.noVideo ? this.attachToCanvas(CC) : "recorded" === this.videoStatus && (this.deps.debug.videoUnavailableReason = CC.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: CC => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== CC.noVideo ? this.videoUnavailable(CC.noVideo) : null !== this.capture && (this.capture.start(CC), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: CC => {
            this.postToWorker({
              type: "resize",
              cssSize: CC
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
      attachToCanvas(CC) {
        if (null !== this.deps.videoConfig && "recorded" === this.videoStatus) try {
          this.startVideo(CC, this.deps.videoConfig)
        } catch (DC) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", DC), this.videoUnavailable(`video couldn't start: ${DC instanceof Error?DC.message:String(DC)}`)
        }
      }
      startVideo(CC, DC) {
        var lC, oC, aC;
        const PC = new KD,
          AC = (0, CD.k)(DC),
          KC = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          LC = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => vC), KC),
          vC = new MD(this.deps.uploader, AC, this.deps.manifest, this.deps.journal, KC, LC);
        PC.onmessage = CC => {
          this.onWorkerMessage(CC.data, vC)
        }, PC.onerror = CC => {
          console.error("Session replay video worker error.", CC.message), this.worker === PC && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${CC.message||"it didn't load"}`))
        }, this.worker = PC, this.uploads = vC, this.joiner = LC, this.deps.debug.joiner = null !== (lC = null === LC || void 0 === LC ? void 0 : LC.stats) && void 0 !== lC ? lC : null, this.videoStarted = !0, this.deps.stills.start();
        const bC = (0, sC.getOperatingSystem)(),
          cC = (0, BC.d)();
        this.postToWorker({
          type: "init",
          videoConfig: DC,
          partPlan: {
            ...AC,
            partDurationMs: DC.partDurationMs,
            keyframeIntervalMs: DC.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: DC.softwareEncoderPlatforms.includes(bC),
            preferQualityLatency: "ios" === bC
          },
          journalRecordingId: null !== (oC = null === (aC = this.deps.journal) || void 0 === aC ? void 0 : aC.recordingId) && void 0 !== oC ? oC : null
        });
        const hC = function(CC, DC, lC, oC) {
          const aC = oC && CC.streamGrabEngines.includes(lC) ? "stream" : CC.videoFrameGrabPlatforms.includes(DC) ? "videoFrame" : "bitmap";
          return {
            path: aC,
            frameCostFloorMs: Math.max(CC.captureFrameCostFloorMs, "stream" === aC ? 2.5 : 0, "ios" === DC ? 3.5 : 0)
          }
        }(DC, bC, cC, hD.isSupported() && !CC.renderer.endsWith("webgpu"));
        this.capture = new kD(PC, DC.maxFps, {
          msPerSecond: DC.captureBudgetMsPerSecond,
          frameCostFloorMs: hC.frameCostFloorMs
        }, {
          path: hC.path,
          maxMacroblocks: DC.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, (CC => {
          this.endVideo(), this.videoStopped("stopped_error", CC)
        })), this.capture.start(CC)
      }
      createJoiner(CC, DC, lC) {
        return new RD(CC, this.deps.recording.uploadToken, new HC(CC.url), {
          stored: (CC, lC, oC) => {
            DC().joinedStored(CC, lC, oC), this.deps.pageExit.segmentLanded()
          },
          handBack: (CC, lC, oC, aC) => {
            DC().joinedHandedBack(CC, lC, oC, aC)
          },
          cut: lC
        }, {
          wait: jD,
          nowMs: Date.now,
          maxHeldBytes: yD[this.deps.platformType]
        })
      }
      onWorkerMessage(CC, DC) {
        var lC, oC, aC, PC;
        switch (CC.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            DC.onWorkerMessage(CC, "videoSegmentOpened" === CC.type ? null === (lC = this.deps.dom()) || void 0 === lC ? void 0 : lC.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(CC, document.hidden);
            break;
          case "stats":
            aC = this.deps.debug, PC = CC.stats, aC.workerStats.push(PC), aC.workerStats.length > 120 && aC.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(CC.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = CC.level, null === (oC = this.capture) || void 0 === oC || oC.setMaxFps(CC.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, fC.d)(),
              level: CC.level,
              maxFps: CC.maxFps,
              reason: CC.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${CC.level} (${CC.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(CC.reason)
        }
      }
      videoUnavailable(CC) {
        var DC, lC;
        null === (DC = this.capture) || void 0 === DC || DC.stop(), this.capture = null, null === (lC = this.worker) || void 0 === lC || lC.terminate(), this.worker = null, this.videoStopped("stopped_error", CC)
      }
      videoStopped(CC, DC) {
        "recorded" !== this.videoStatus || this.deps.isStopped() || (this.deps.debug.videoUnavailableReason = DC, "stopped_error" === CC && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(CC, DC))
      }
      setVideoStatus(CC, DC) {
        this.videoStatus = CC, (0, ID.m)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, eD.e)(CC, DC)
      }
      maybeLogStats(CC) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const DC = Math.round(1e3 * CC.encodedFrames / CC.windowMs);
        console.warn(`Session replay stats: ${DC} fps encoded, ${CC.encodeWidth}x${CC.encodeHeight} ${CC.hardwareAcceleration}`)
      }
      onCellular() {
        "recorded" === this.videoStatus && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var CC;
        null === (CC = this.capture) || void 0 === CC || CC.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const DC = this.worker;
        this.worker = null, setTimeout((() => {
          null === DC || void 0 === DC || DC.terminate()
        }), 15e3)
      }
      postToWorker(CC) {
        var DC;
        null === (DC = this.worker) || void 0 === DC || DC.postMessage(CC)
      }
    }
    const tD = 3 * FC.d / 4,
      FD = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var JD = lC(42013);
    const OD = {
        count: 1,
        maxBytes: CD.h
      },
      VD = "image/jpeg";
    class HD {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FC.f;
        this.uploader = CC, this.manifest = DC, this.relay = lC, this.keepalive = oC, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(CC, DC) {
        let {
          bytes: lC,
          small: oC,
          atMs: aC
        } = CC;
        const PC = lC.byteLength <= OD.maxBytes ? lC : oC;
        null !== PC && (this.latest = {
          bytes: PC,
          small: oC,
          atMs: aC
        }, DC && this.upload())
      }
      upload() {
        var CC, DC;
        const lC = this.latest;
        if (this.stopped || null === lC || lC.atMs <= (null !== (CC = null === (DC = this.queued) || void 0 === DC ? void 0 : DC.atMs) && void 0 !== CC ? CC : -1 / 0)) return;
        const oC = this.takeSequence();
        this.queued = {
          atMs: lC.atMs,
          sequence: oC
        }, this.uploader.enqueue({
          kind: "still",
          contentType: VD,
          bytes: lC.bytes,
          meta: {
            type: "still",
            atMs: lC.atMs,
            sequence: oC
          },
          part: {
            sequence: oC,
            index: 0,
            slots: OD
          }
        })
      }
      landed(CC) {
        this.manifest.setStill(CC.atMs, CC.sequence), this.uploader.closeSegment("still", CC.sequence)
      }
      dropped(CC) {
        this.uploader.closeSegment("still", CC.sequence)
      }
      beacon() {
        var CC, DC, lC, oC;
        const aC = this.latest;
        if (this.stopped || null === aC || aC.atMs <= (null !== (CC = null === (DC = this.manifest.contents.still) || void 0 === DC ? void 0 : DC.atMs) && void 0 !== CC ? CC : -1 / 0)) return;
        const PC = (null === (lC = this.queued) || void 0 === lC ? void 0 : lC.atMs) === aC.atMs ? this.queued : null;
        if (null !== PC && this.keepalive.isInFlight(VD)) return void this.manifest.setStill(aC.atMs, PC.sequence);
        const AC = null !== (oC = null === PC || void 0 === PC ? void 0 : PC.sequence) && void 0 !== oC ? oC : this.nextSequence,
          KC = this.uploader.peekTarget("still", AC, 0);
        if (void 0 !== KC)
          for (const LC of [aC.bytes, aC.small])
            if (null !== LC && this.sendBeacon(KC, LC)) return null === PC && this.takeSequence(), void this.manifest.setStill(aC.atMs, AC)
      }
      sendBeacon(CC, DC) {
        var lC, oC;
        const aC = null !== (lC = null === (oC = this.relay) || void 0 === oC ? void 0 : oC.beacon({
          method: "POST",
          url: CC.url,
          fields: CC.fields
        }, DC, VD, this.keepalive)) && void 0 !== lC ? lC : null;
        if (null !== aC) return aC;
        const {
          form: PC,
          byteLength: AC
        } = (0, JD.i)(CC, DC, VD);
        return this.keepalive.sendUploadBeacon(CC.url, PC, AC)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const CC = this.nextSequence++;
        return this.prefetchNext(), CC
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, VD, OD)
      }
    }
    var WD = lC(5752),
      mD = lC(42021),
      fD = lC(42023),
      GD = lC(42025),
      gD = lC(7722),
      zD = lC(7730);

    function YD(CC) {
      return 50 * Math.floor(CC / 50)
    }
    class ND {
      constructor() {
        this.writer = new gD.c((0, fC.d)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.carriedBytes = 0
      }
      attach(CC, DC) {
        null !== CC && (this.setActionBits(CC.getActionBits(), (0, fC.d)()), this.unsubscribers.push(CC.onKey(((CC, DC, lC, oC, aC, PC) => {
          const AC = (0, zD.f)(CC);
          aC ? this.writer.writeKey(YD(PC), AC, DC, lC, oC) : 0 !== AC && null === (0, zD.h)(CC) && this.writer.writeKey(YD(PC), 0, DC, lC, oC)
        })), CC.onActions(((CC, DC) => {
          this.setActionBits(CC, DC)
        })), CC.onPointerLock(((CC, DC) => {
          this.writer.writeEvent(DC, CC ? "pointerLocked" : "pointerUnlocked")
        })))), this.unsubscribers.push((0, QD.L)((() => {
          const CC = (0, QD.i)();
          this.writer.writeFrame((0, fC.d)() - CC, CC), this.framesSinceFpsSample++, DC()
        })))
      }
      writeState(CC, DC) {
        this.writer.writeState((0, fC.d)(), {
          backingWidth: CC.canvas.width,
          backingHeight: CC.canvas.height,
          cssWidth: CC.cssWidth,
          cssHeight: CC.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: CC.renderer,
          pingMs: CC.pingMs,
          hidden: DC,
          qualityLevel: CC.qualityLevel
        })
      }
      writeEvent(CC) {
        this.writer.writeEvent((0, fC.d)(), CC)
      }
      sampleFps() {
        const CC = performance.now(),
          DC = CC - this.lastFpsSampleMs,
          lC = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = CC, this.framesSinceFpsSample = 0, 0 === lC || DC <= 0 ? null : 1e3 * lC / DC
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const CC = this.writer.chunkStartMs,
          DC = (0, fC.d)(),
          lC = this.writer.takeChunk(DC);
        return this.carriedBytes = 0, 0 !== this.actionBits && (this.writer.writeActions(DC, this.actionBits), this.carriedBytes = this.writer.recordBytes), {
          bytes: lC,
          startMs: CC,
          endMs: DC
        }
      }
      stop() {
        for (const CC of this.unsubscribers) CC();
        this.unsubscribers = []
      }
      setActionBits(CC, DC) {
        CC !== this.actionBits && (this.actionBits = CC, this.writer.writeActions(YD(DC), CC))
      }
    }
    var pD = lC(5767),
      Cl = lC(42034);
    class Dl {
      constructor(CC, DC) {
        var lC;
        this.recording = CC, this.telemetry = new ND, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const oC = DC.dryRun ? null : null !== (lC = CC.partJoiner) && void 0 !== lC ? lC : null,
          aC = null === oC ? null : (0, JC.i)(WC(oC)),
          AC = DC.dryRun ? new JD.b : new JD.e((0, SC.b)().segmentUploadUrl, {
            relay: aC
          });
        var LC, vC;
        this.videoConfig = DC.dryRun ? function(CC) {
          var DC, lC, oC, aC;
          const AC = PC[CC],
            KC = UC.i.getItem("replaySkipLowMemory"),
            LC = "boolean" === typeof KC ? KC : null;
          return {
            ...AC,
            maxFps: null !== (DC = MC("replayMaxFps")) && void 0 !== DC ? DC : AC.maxFps,
            maxMacroblocks: null !== (lC = MC("replayMaxMacroblocks")) && void 0 !== lC ? lC : AC.maxMacroblocks,
            captureBudgetMsPerSecond: null !== (oC = MC("replayCaptureBudgetMs")) && void 0 !== oC ? oC : AC.captureBudgetMsPerSecond,
            captureFrameCostFloorMs: null !== (aC = MC("replayCaptureCostFloorMs")) && void 0 !== aC ? aC : AC.captureFrameCostFloorMs,
            softwareEncoderPlatforms: IC("replayEncoder", "software", "hardware", AC.softwareEncoderPlatforms),
            videoFrameGrabPlatforms: IC("replayGrab", "videoFrame", "bitmap", AC.videoFrameGrabPlatforms),
            streamGrabEngines: eC(AC.streamGrabEngines),
            skipLowMemoryDevices: null !== LC && void 0 !== LC ? LC : AC.skipLowMemoryDevices
          }
        }(DC.platformType) : CC.videoConfig && (LC = CC.videoConfig, vC = DC.platformType, {
          ...PC[vC],
          ...LC
        });
        const bC = (0, pD.d)(this.videoConfig);
        (0, ID.m)("recorded" === bC ? "video" : "dom_only", CC), this.manifest = new NC(CC.recordingId, CC.uploadToken, !DC.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: CC.expiresAtMs - 6e4,
          onSend: CC => {
            var DC;
            null === (DC = this.journal) || void 0 === DC || DC.manifestSent(CC)
          },
          onListed: CC => {
            let {
              list: DC,
              value: lC
            } = CC;
            var oC, aC;
            if ("videoSegments" === DC) null === (oC = this.video.uploads) || void 0 === oC || oC.listed(lC.sequence, null !== (aC = lC.parts) && void 0 !== aC ? aC : null);
            else if ("telemetrySegments" === DC) {
              var PC;
              null === (PC = this.journal) || void 0 === PC || PC.telemetrySettled(lC.sequence)
            } else {
              var AC;
              null === (AC = this.journal) || void 0 === AC || AC.domSettled(lC.sequence)
            }
          }
        }), !DC.dryRun && GD.b.supported && (this.journal = new oD(new GD.b, CC, this.manifest.contents, (0, SC.b)())), this.debug = function() {
          const CC = {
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
          return window.sessionReplayDebug = CC, CC
        }(), this.uploader = new dD(AC, CC.uploadToken, {
          ...uD,
          maxBacklogBytes: FD[DC.platformType],
          wait: jD
        }, {
          onUploaded: (CC, DC) => {
            var lC;
            this.debug.uploadedBytesByKind[CC.kind] = (null !== (lC = this.debug.uploadedBytesByKind[CC.kind]) && void 0 !== lC ? lC : 0) + CC.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(CC.meta, DC, CC.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (CC, DC, lC) => {
            var oC;
            if (console.warn(`Session replay dropped a ${CC.kind} segment: ${DC}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === CC.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (oC = this.video.uploads) || void 0 === oC || oC.dropped(CC.meta);
            else if ("still" === CC.meta.type) this.stills.dropped(CC.meta);
            else if ("telemetry" === CC.meta.type && null !== lC) {
              var aC;
              null === (aC = this.journal) || void 0 === aC || aC.telemetrySettled(lC)
            } else if ("dom" === CC.meta.type && null !== lC) {
              var PC;
              null === (PC = this.journal) || void 0 === PC || PC.domSettled(lC)
            }
          },
          onStopped: CC => {
            this.stop(`uploads refused: ${CC}`)
          }
        }), this.stills = new HD(this.uploader, this.manifest, aC), this.pageExit = new aD({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var CC, DC;
            null === (CC = this.dom) || void 0 === CC || CC.cut(), null === (DC = this.dom) || void 0 === DC || DC.cutAfterNextBatch()
          },
          postToWorker: CC => {
            this.video.postToWorker(CC)
          },
          writeEvent: CC => {
            this.telemetry.writeEvent(CC)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var CC;
            null === (CC = this.video.joiner) || void 0 === CC || CC.releaseAll()
          }
        }), this.video = new qD({
          recording: CC,
          videoConfig: this.videoConfig,
          joinerAccess: oC,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: DC.dryRun ? {
            logStats: !0 === UC.i.getItem("replayLogStats")
          } : dC,
          platformType: DC.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, bC);
        const cC = DC.dryRun ? function() {
          var CC;
          const DC = null !== (CC = (0, TC.e)() ? ZC.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== CC ? CC : UC.i.getItem("replayPostHogHost");
          return "string" === typeof DC && DC.length > 0 ? {
            apiHost: DC,
            projectApiKey: "dry-run"
          } : null
        }() : CC.posthog;
        if (this.ownFpsMonitor = null === cC ? new Cl.e({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, KC.h.subscribe("sessionReplayLowFps", (CC => {
            let {
              low: DC
            } = CC;
            this.isStopped || this.onLowFps(DC)
          })), KC.h.subscribe("sessionReplayStayProgress", (CC => {
            !this.isStopped && this.manifest.updateCurrentStay(CC) && this.manifest.sendSoon()
          })), KC.h.subscribe("sessionReplayGameQuit", (CC => {
            let {
              reasons: DC,
              gameName: lC
            } = CC;
            DC.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(lC) && this.pageExit.sendManifest()
          })), null !== DC.currentGame && (this.listStay(DC.currentGame), KC.h.zb("sessionReplayStayOpened", DC.currentGame.gameNameWithVariation)), this.start(CC.expiresAtMs), this.dom = null, null !== cC) {
          const lC = new uC(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: CC => this.isStopped || this.pageExit.isHiding || document.hidden && !CC
          }, this.journal, new jC.d);
          this.dom = lC, (0, eD.d)({
            recording: CC,
            posthog: cC,
            videoStatus: this.video.videoStatus,
            dryRun: DC.dryRun,
            onDomBatch: CC => {
              lC.add(CC)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var CC, DC;
        return null !== (CC = null === (DC = this.videoConfig) || void 0 === DC ? void 0 : DC.manifestIntervalMs) && void 0 !== CC ? CC : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(CC) {
        const {
          lobbyName: DC,
          ...lC
        } = CC;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === DC ? lC : {
          ...lC,
          lobbyName: DC
        })
      }
      gameJoined(CC) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(CC), KC.h.zb("sessionReplayStayOpened", CC.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(CC, DC) {
        this.isStopped || (this.manifest.addCreatorGrant(CC, DC), this.manifest.send())
      }
      onLowFps(CC) {
        this.lowFpsOpen = CC, CC && this.manifest.flagCurrentGame("lowFps")
      }
      start(CC) {
        const DC = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var CC;
          this.flushTelemetry(), null === (CC = this.dom) || void 0 === CC || CC.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, CC - Date.now() - 6e4))), this.pageExit.listen(DC), this.telemetry.attach((0, fD.b)(), (() => {
          var CC;
          null === (CC = this.video.capture) || void 0 === CC || CC.onAfterRender()
        }));
        for (const lC of ["error", "unhandledrejection"]) window.addEventListener(lC, (CC => {
          (0, mD.e)(CC) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: DC
        });
        (0, pD.e)((() => {
          this.video.onCellular()
        }), DC), null !== this.journal && (0, WD.c)(DC)
      }
      stop(CC) {
        var DC, lC;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${CC}`), this.debug.stoppedReason = CC, this.lifetime.abort();
          for (const CC of this.timers) clearTimeout(CC);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, eD.h)(), this.telemetry.stop(), this.flushTelemetry(), null === (DC = this.dom) || void 0 === DC || DC.cut(), null === (lC = this.dom) || void 0 === lC || lC.close(), this.video.endVideo(), this.manifest.send(), (0, ID.m)("events_only", this.recording)
        }
      }
      onStateTick() {
        var CC, DC;
        const lC = this.video.canvasWatch.check();
        if (null === lC) return;
        const {
          cssSize: oC
        } = this.video.canvasWatch, aC = AC.b.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (CC = lC.backing) && void 0 !== CC ? CC : lC.canvas,
          cssWidth: oC.width,
          cssHeight: oC.height,
          renderer: lC.renderer,
          pingMs: aC,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= tD && this.flushTelemetry();
        const PC = this.telemetry.sampleFps(),
          KC = document.hidden ? null : PC;
        if (null === (DC = this.ownFpsMonitor) || void 0 === DC || DC.addSample(KC, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: KC,
            pingMs: aC
          }), null !== this.video.capture) {
          const {
            averageMs: CC,
            fps: DC,
            grabPath: lC
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: CC,
            budgetFps: DC,
            grabPath: lC
          }
        }
      }
      onSegmentUploaded(CC, DC, lC) {
        var oC;
        if ("video" === CC.type) null === (oC = this.video.uploads) || void 0 === oC || oC.landed(CC, DC);
        else if ("still" === CC.type) this.stills.landed(CC);
        else if ("dom" === CC.type) {
          var aC;
          null === (aC = this.journal) || void 0 === aC || aC.domLanded(DC, CC.chunk), this.manifest.addDomSegment({
            sequence: DC,
            ...CC.chunk
          })
        } else {
          var PC;
          null === (PC = this.journal) || void 0 === PC || PC.telemetryLanded(DC, lC, CC.startMs, CC.endMs), this.manifest.addTelemetrySegment(DC, CC.startMs, CC.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: CC,
          startMs: DC,
          endMs: lC
        } = this.telemetry.takeChunk(), oC = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: CC,
          meta: {
            type: "telemetry",
            startMs: DC,
            endMs: lC
          }
        });
        var aC;
        null !== oC && (null === (aC = this.journal) || void 0 === aC || aC.telemetryQueued(oC, CC, DC, lC));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  35814: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC,
      i: () => aC,
      l: () => KC,
      o: () => PC,
      r: () => AC
    });
    const oC = 4194304,
      aC = 16777216,
      PC = 25,
      AC = 4096,
      KC = 8192
  },
  35807: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      g: () => LC,
      h: () => aC,
      j: () => KC,
      k: () => AC,
      n: () => bC,
      o: () => vC,
      q: () => cC
    });
    var oC = lC(35814);
    const aC = "/v1/part",
      PC = "/v1/finish",
      AC = "/v1/release",
      KC = "/v1/relay",
      LC = oC.e,
      vC = 6e4,
      bC = 15e3;

    function cC(CC) {
      return Math.ceil(CC / 16384 * 1e3)
    }
  },
  7722: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => SC,
      e: () => BC
    });
    var oC = lC(7730);
    const aC = 827609666,
      PC = 2,
      AC = 1,
      KC = 13,
      LC = 1,
      vC = 2,
      bC = 3,
      cC = 4,
      hC = 5,
      kC = 7,
      QC = 19,
      rC = 6,
      yC = 7,
      iC = 7,
      XC = 1,
      RC = 2,
      EC = 4,
      xC = 65535,
      nC = 10,
      wC = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      uC = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function jC(CC) {
      return Math.max(0, Math.min(xC, Math.round(CC)))
    }
    class SC {
      constructor(CC) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(CC)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - KC
      }
      writeFrame(CC, DC) {
        this.reserve(kC);
        const lC = this.view,
          oC = this.length;
        lC.setUint8(oC, LC), lC.setUint32(oC + 1, this.timeUnits(CC), !0), lC.setUint16(oC + 5, jC(100 * DC), !0), this.length += kC
      }
      writeState(CC, DC) {
        this.reserve(QC);
        const lC = this.view,
          oC = this.length;
        lC.setUint8(oC, vC), lC.setUint32(oC + 1, this.timeUnits(CC), !0), lC.setUint16(oC + 5, jC(DC.backingWidth), !0), lC.setUint16(oC + 7, jC(DC.backingHeight), !0), lC.setUint16(oC + 9, jC(DC.cssWidth), !0), lC.setUint16(oC + 11, jC(DC.cssHeight), !0), lC.setUint16(oC + 13, jC(100 * DC.devicePixelRatio), !0), lC.setUint8(oC + 15, wC.indexOf(DC.renderer)), lC.setUint16(oC + 16, null === DC.pingMs ? xC : jC(Math.min(DC.pingMs, xC - 1)), !0), lC.setUint8(oC + 18, (DC.hidden ? 1 : 0) | (7 & DC.qualityLevel) << 1), this.length += QC
      }
      writeEvent(CC, DC) {
        this.reserve(rC);
        const lC = this.length;
        this.view.setUint8(lC, bC), this.view.setUint32(lC + 1, this.timeUnits(CC), !0), this.view.setUint8(lC + 5, uC.indexOf(DC)), this.length += rC
      }
      writeActions(CC, DC) {
        this.reserve(yC);
        const lC = this.length;
        this.view.setUint8(lC, cC), this.view.setUint32(lC + 1, this.timeUnits(CC), !0), this.view.setUint16(lC + 5, DC, !0), this.length += yC
      }
      writeKey(CC, DC, lC, oC, aC) {
        this.reserve(iC);
        const PC = this.length;
        this.view.setUint8(PC, hC), this.view.setUint32(PC + 1, this.timeUnits(CC), !0), this.view.setUint8(PC + 5, DC), this.view.setUint8(PC + 6, (lC ? XC : 0) | (oC ? RC : 0) | (aC ? EC : 0)), this.length += iC
      }
      takeChunk(CC) {
        const DC = this.buffer.slice(0, this.length);
        return this.startChunk(CC), DC
      }
      startChunk(CC) {
        this.baseEpochMs = CC, this.view.setUint32(0, aC, !0), this.view.setUint8(4, PC), this.view.setFloat64(5, CC, !0), this.length = KC
      }
      timeUnits(CC) {
        return Math.max(0, Math.round((CC - this.baseEpochMs) * nC))
      }
      reserve(CC) {
        if (this.length + CC <= this.buffer.byteLength) return;
        const DC = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(DC).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = DC, this.view = new DataView(DC)
      }
    }

    function BC(CC) {
      const DC = new DataView(CC),
        lC = CC.byteLength < KC ? 0 : DC.getUint8(4);
      if (lC < AC || lC > PC || DC.getUint32(0, !0) !== aC) throw new Error(`Not a version ${AC}-${PC} replay telemetry chunk`);
      const jC = DC.getFloat64(5, !0),
        SC = {
          baseEpochMs: jC,
          inputRecorded: lC >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        BC = CC => jC + DC.getUint32(CC, !0) / nC;
      let sC = KC;
      for (; sC < CC.byteLength;) {
        const CC = DC.getUint8(sC);
        if (CC === LC) SC.frames.push({
          atMs: BC(sC + 1),
          cpuFrameMs: DC.getUint16(sC + 5, !0) / 100
        }), sC += kC;
        else if (CC === vC) {
          var ZC;
          const CC = DC.getUint16(sC + 16, !0),
            lC = DC.getUint8(sC + 18);
          SC.states.push({
            atMs: BC(sC + 1),
            backingWidth: DC.getUint16(sC + 5, !0),
            backingHeight: DC.getUint16(sC + 7, !0),
            cssWidth: DC.getUint16(sC + 9, !0),
            cssHeight: DC.getUint16(sC + 11, !0),
            devicePixelRatio: DC.getUint16(sC + 13, !0) / 100,
            renderer: null !== (ZC = wC[DC.getUint8(sC + 15)]) && void 0 !== ZC ? ZC : "unknown",
            pingMs: CC === xC ? null : CC,
            hidden: 1 === (1 & lC),
            qualityLevel: lC >> 1 & 7
          }), sC += QC
        } else if (CC === bC) {
          var UC;
          SC.events.push({
            atMs: BC(sC + 1),
            event: null !== (UC = uC[DC.getUint8(sC + 5)]) && void 0 !== UC ? UC : "none"
          }), sC += rC
        } else if (CC === cC && SC.inputRecorded) SC.actions.push({
          atMs: BC(sC + 1),
          bits: DC.getUint16(sC + 5, !0)
        }), sC += yC;
        else {
          if (CC !== hC || !SC.inputRecorded) throw new Error(`Unknown replay telemetry record type ${CC} at byte ${sC}`);
          {
            var TC;
            const CC = DC.getUint8(sC + 6);
            SC.keys.push({
              atMs: BC(sC + 1),
              code: null !== (TC = oC.d[DC.getUint8(sC + 5)]) && void 0 !== TC ? TC : oC.d[0],
              down: 0 !== (CC & XC),
              bound: 0 !== (CC & RC),
              inPlay: 0 !== (CC & EC)
            }), sC += iC
          }
        }
      }
      return SC
    }
  },
  37970: CC => {
    CC.exports = function(CC, DC, lC, oC) {
      var aC = self || window;
      try {
        try {
          var PC;
          try {
            PC = new aC.Blob([CC])
          } catch (vC) {
            (PC = new(aC.BlobBuilder || aC.WebKitBlobBuilder || aC.MozBlobBuilder || aC.MSBlobBuilder)).append(CC), PC = PC.getBlob()
          }
          var AC = aC.URL || aC.webkitURL,
            KC = AC.createObjectURL(PC),
            LC = new aC[DC](KC, lC);
          return AC.revokeObjectURL(KC), LC
        } catch (vC) {
          return new aC[DC]("data:application/javascript,".concat(encodeURIComponent(CC)), lC)
        }
      } catch (vC) {
        if (!oC) throw Error("Inline worker is not supported");
        return new aC[DC](oC, lC)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);