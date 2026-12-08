export const id = 71;
export const ids = [71];
export const modules = {
  44087: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      recoverReplayTails: () => cP
    });
    var AP = RP(43983),
      fP = RP(36),
      sP = RP(43968),
      SP = RP(43944),
      GP = RP(43978),
      lP = RP(1471);
    const wP = 35e3;
    async function IP(PP, JP, RP) {
      const AP = {
          token: PP.token,
          sequence: JP
        },
        fP = (0, lP.y)(wP),
        sP = void 0 === RP ? fP : (0, lP.m)([RP, fP]);
      let SP = !1;
      try {
        const JP = await fetch(PP.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(AP),
          signal: sP
        });
        if (503 === JP.status) {
          const {
            reason: PP
          } = await JP.json();
          SP = "release_retrying" === PP || "shutting_down" === PP
        }
        if (!JP.ok) throw new Error(`HTTP ${JP.status}`);
        const RP = await JP.json();
        return "stored" === RP.outcome ? RP.stored : null
      } catch (GP) {
        if (sP.aborted || SP) throw GP;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${JP}; uploading it from the journal.`, GP), null
      }
    }
    var gP = RP(44006),
      jP = RP(44046),
      vP = RP(6382),
      yP = RP(44082);
    var zP = RP(44013);
    async function pP(PP, JP, RP) {
      if (!PP.mayStartUpload()) return "retryLater";
      const {
        kind: AP,
        sequence: fP,
        contentType: sP
      } = RP;
      let SP;
      try {
        SP = await RP.bytes()
      } catch (GP) {
        return console.warn(`Session replay couldn't mux late ${AP} segment ${fP}; skipping it.`, GP), "refused"
      }
      try {
        const RP = PP.transportFor(JP),
          GP = await RP.requestPutUrl({
            uploadToken: JP.uploadToken,
            kind: AP,
            sequence: fP,
            contentType: sP,
            byteLength: SP.byteLength,
            late: !0
          });
        return "rejected" in GP ? (console.warn(`Session replay late ${AP} segment ${fP} refused: ${GP.reason}`), GP.retryable ? "retryLater" : "refused") : (await RP.put(GP.uploadUrl, SP, sP, GP.ifNoneMatch), "uploaded")
      } catch (GP) {
        return console.warn(`Session replay late ${AP} segment ${fP} upload failed; trying again later.`, GP), "retryLater"
      }
    }
    async function xP(PP, JP, RP) {
      var AP;
      const fP = PP.nowMs(),
        sP = (null !== (AP = RP.domSegments) && void 0 !== AP ? AP : []).filter((PP => PP.endMs <= fP));
      for (const SP of [...RP.videoSegments, ...RP.telemetrySegments, ...sP]) RP.endedAtMs = Math.max(RP.endedAtMs, SP.endMs);
      for (const SP of (0, zP.g)({
          uploadToken: JP.uploadToken,
          manifest: RP,
          creatorGrants: [],
          late: !0
        })) {
        const RP = await PP.postManifest(JP, SP);
        if ("uploaded" !== RP) return RP
      }
      return "uploaded"
    }
    var LP = RP(44096),
      HP = RP(44118),
      ZP = RP(44171),
      nP = RP(44195),
      DP = RP(44182);
    class TP {
      constructor(PP, JP, RP, AP, fP) {
        this.frameDurationS = RP, this.onFragment = fP, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = JP, this.lastTimestampUs = JP;
        const sP = PP => {
          this.boxes.push(PP)
        };
        this.output = new LP.b({
          format: new HP.g({
            fastStart: "fragmented",
            minimumFragmentDuration: AP,
            onFtyp: sP,
            onMoov: sP,
            onMoof: sP,
            onMdat: PP => {
              sP(PP), this.fragmentDone()
            }
          }),
          target: new ZP.h
        }), this.source = new nP.d(PP), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(PP, JP) {
        const RP = new Uint8Array(PP.byteLength);
        PP.copyTo(RP), this.addData(RP, PP.type, PP.timestamp, JP)
      }
      addData(PP, JP, RP, AP) {
        const fP = new DP.e(PP, JP, (RP - this.firstTimestampUs) / 1e6, this.frameDurationS),
          sP = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, RP), this.pending = this.pending.then((() => (this.addingTimestampUs = RP, this.source.add(fP, sP ? {
          decoderConfig: AP
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var PP;
        const JP = hP(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: JP,
          endUs: null !== (PP = this.addingTimestampUs) && void 0 !== PP ? PP : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function hP(PP) {
      const JP = new Uint8Array(PP.reduce(((PP, JP) => PP + JP.byteLength), 0));
      let RP = 0;
      for (const AP of PP) JP.set(AP, RP), RP += AP.byteLength;
      return JP
    }
    RP(43972);

    function aP(PP, JP, RP, AP) {
      const fP = PP / 1e3 + RP;
      return {
        startMs: fP,
        endMs: fP + JP / 1e3 + 1e3 / AP
      }
    }
    const YP = 2,
      iP = 18e5;

    function WP(PP, JP) {
      const RP = JP[JP.length - 1].timestampUs - PP.firstTimestampUs,
        {
          startMs: AP,
          endMs: fP
        } = aP(PP.firstTimestampUs, RP, PP.epochOffsetMs, PP.fps);
      return {
        startMs: Math.round(AP),
        endMs: Math.round(fP),
        width: PP.width,
        height: PP.height,
        codec: PP.codec
      }
    }
    async function mP(PP, JP) {
      const RP = [],
        AP = new TP(PP.containerCodec, PP.firstTimestampUs, 1 / PP.fps, YP, (PP => {
          let {
            bytes: JP
          } = PP;
          RP.push(JP)
        }));
      for (const fP of JP) AP.addData(fP.data, fP.key ? "key" : "delta", fP.timestampUs, PP.decoderConfig);
      return await AP.finish(), hP(RP).buffer
    }

    function OP(PP, JP, RP) {
      var AP;
      const fP = null === (AP = PP.videoProgress) || void 0 === AP ? void 0 : AP.find((PP => PP.segmentId === JP));
      return void 0 !== fP && (null === RP || fP.partsLanded > RP.partsLanded) ? fP : RP
    }
    const rP = 6e5;
    async function XP(PP, JP) {
      const RP = {
        recordingId: JP.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (PP.nowMs() > PP.lateUploadUntilMs(JP) - rP) return {
        ...RP,
        outcome: "expired"
      };
      const AP = new Set;
      let fP;
      try {
        fP = await async function(PP, JP, RP, AP) {
          const {
            partJoiner: fP
          } = JP;
          if (void 0 === fP) return RP;
          const sP = PP.nowMs() > JP.manifest.endedAtMs + iP,
            SP = new Map;
          for (const {
              header: lP,
              sequence: wP,
              progress: IP
            }
            of RP.video)
            if (null !== wP && null === OP(JP, lP.segmentId, IP)) {
              let JP;
              try {
                JP = await PP.releaseJoined(fP, wP)
              } catch (GP) {
                if (!sP) {
                  AP.add(lP.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${wP} in time; uploading it from the journal.`, GP), JP = null
              }
              null !== JP && SP.set(lP.segmentId, JP)
            } return {
            ...RP,
            joined: SP
          }
        }(PP, JP, await PP.store.read(JP), AP)
      } catch (nP) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${JP.recordingId}; trying again later.`, nP), {
          ...RP,
          outcome: "retryLater"
        }
      }
      const sP = [],
        SP = {
          ...JP.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...fP.dom.length + fP.domTails.length > 0 ? {
            domSegments: sP
          } : {}
        },
        GP = () => SP.videoSegments.length + SP.telemetrySegments.length + sP.length > 0,
        lP = function(PP, JP) {
          let RP = PP.video.reduce(((PP, JP) => {
            let {
              sequence: RP
            } = JP;
            return null === RP ? PP : Math.max(PP, RP + 1)
          }), JP.nextVideoSequence);
          return {
            segments: [...PP.video].sort(((PP, JP) => PP.header.segmentId - JP.header.segmentId)).map((AP => {
              var fP, sP, SP;
              let {
                header: GP,
                sequence: lP,
                progress: wP,
                chunks: IP
              } = AP;
              const gP = OP(JP, GP.segmentId, wP),
                jP = null === (fP = PP.joined) || void 0 === fP ? void 0 : fP.get(GP.segmentId),
                vP = null !== lP && void 0 !== jP ? {
                  sequence: lP,
                  ...jP.meta
                } : null !== lP && null !== gP ? {
                  sequence: lP,
                  ...gP.meta,
                  startMs: Math.round(gP.meta.startMs),
                  endMs: Math.round(gP.meta.endMs),
                  parts: gP.partsLanded
                } : null,
                yP = null !== (sP = null !== (SP = null === jP || void 0 === jP ? void 0 : jP.completeUntilUs) && void 0 !== SP ? SP : null === gP || void 0 === gP ? void 0 : gP.completeUntilUs) && void 0 !== sP ? sP : null,
                zP = function(PP) {
                  const JP = [...PP].sort(((PP, JP) => PP.index - JP.index)),
                    RP = [];
                  for (const AP of JP) {
                    if (0 === RP.length ? !AP.key : AP.index !== RP[0].index + RP.length) break;
                    RP.push(AP)
                  }
                  return RP
                }(null === yP ? IP : IP.filter((PP => PP.timestampUs >= yP))),
                pP = 0 === zP.length ? null : {
                  sequence: RP++,
                  header: {
                    ...GP,
                    firstTimestampUs: zP[0].timestampUs
                  },
                  chunks: zP
                };
              return {
                segmentId: GP.segmentId,
                landed: vP,
                tail: pP
              }
            })),
            nextSequence: RP
          }
        }(fP, JP),
        wP = function(PP, JP) {
          var RP;
          let AP = PP.dom.reduce(((PP, JP) => {
            let {
              sequence: RP
            } = JP;
            return Math.max(PP, RP + 1)
          }), null !== (RP = JP.nextDomSequence) && void 0 !== RP ? RP : 0);
          const fP = [...PP.domTails].sort(((PP, JP) => PP.chunkIndex - JP.chunkIndex || PP.fromChar - JP.fromChar)),
            sP = [];
          for (const SP of fP) {
            const PP = sP[sP.length - 1],
              JP = (null === PP || void 0 === PP ? void 0 : PP.chunkIndex) === SP.chunkIndex;
            SP.fromChar === (JP ? PP.text.length : 0) && (JP ? (PP.text += SP.text, PP.last = SP) : sP.push({
              chunkIndex: SP.chunkIndex,
              sequence: AP++,
              text: SP.text,
              last: SP
            }))
          }
          return {
            tails: sP,
            nextSequence: AP
          }
        }(fP, JP),
        IP = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let gP = !1;
      const jP = async () => {
        if (0 !== IP.timelineUuids.length) try {
          await PP.store.forgetSent(JP, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: IP.timelineUuids
          })
        } catch (nP) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${JP.recordingId} from its journal.`, nP)
        }
      }, vP = async fP => {
        let sP = !1;
        if (GP()) {
          const GP = await xP(PP, JP, SP);
          if ("retryLater" === fP && "uploaded" === GP) {
            sP = !0;
            try {
              var gP;
              const RP = wP.tails.find((PP => {
                  let {
                    chunkIndex: JP
                  } = PP;
                  return !IP.domTailChunks.includes(JP)
                })),
                AP = null !== (gP = null === RP || void 0 === RP ? void 0 : RP.sequence) && void 0 !== gP ? gP : wP.nextSequence;
              await PP.store.forgetSent({
                ...JP,
                nextVideoSequence: lP.nextSequence,
                nextDomSequence: AP
              }, IP)
            } catch (nP) {
              console.warn(`Session replay couldn't drop what it sent of ${JP.recordingId} from its journal.`, nP)
            }
          }
          if ("refused" === GP && AP.size > 0) return {
            ...RP,
            outcome: "refused"
          }
        }
        return "retryLater" !== fP || sP || await jP(), {
          ...RP,
          outcome: fP
        }
      };
      for (const {
          segmentId: yP,
          landed: xP,
          tail: DP
        }
        of lP.segments)
        if (!AP.has(yP)) {
          if (null !== xP && SP.videoSegments.push(xP), null !== DP) {
            const AP = await pP(PP, JP, {
              kind: "video",
              sequence: DP.sequence,
              contentType: "video/mp4",
              bytes: () => PP.mux(DP.header, DP.chunks)
            });
            if ("retryLater" === AP) return await vP(AP);
            "refused" === AP ? gP = !0 : (SP.videoSegments.push({
              sequence: DP.sequence,
              ...WP(DP.header, DP.chunks)
            }), RP.videoSegments++)
          }
          IP.videoSegmentIds.push(yP)
        } const zP = [...fP.telemetry].sort(((PP, JP) => PP.sequence - JP.sequence));
      for (const yP of zP) {
        const AP = yP.landed ? "uploaded" : await pP(PP, JP, {
          kind: "telemetry",
          sequence: yP.sequence,
          contentType: "application/octet-stream",
          bytes: async () => yP.bytes
        });
        if ("retryLater" === AP) return await vP(AP);
        IP.telemetrySequences.push(yP.sequence), "refused" !== AP ? (SP.telemetrySegments.push({
          sequence: yP.sequence,
          startMs: Math.round(yP.startMs),
          endMs: Math.round(yP.endMs)
        }), RP.telemetrySegments++) : gP = !0
      }
      const LP = [...fP.dom].sort(((PP, JP) => PP.sequence - JP.sequence));
      for (const {
          sequence: yP,
          chunk: xP,
          bytes: DP
        }
        of LP) {
        const AP = null === DP ? "uploaded" : await pP(PP, JP, {
          kind: "dom",
          sequence: yP,
          contentType: "application/octet-stream",
          bytes: async () => DP
        });
        if ("retryLater" === AP) return await vP(AP);
        IP.domSequences.push(yP), sP.push({
          sequence: yP,
          ...xP
        }), "uploaded" === AP && RP.domSegments++
      }
      for (const {
          chunkIndex: yP,
          sequence: xP,
          text: DP,
          last: TP
        }
        of wP.tails) {
        let AP;
        const fP = await pP(PP, JP, {
          kind: "dom",
          sequence: xP,
          contentType: "application/octet-stream",
          bytes: async () => (AP = await PP.packDom(DP), AP.bytes.buffer)
        });
        if ("retryLater" === fP) return await vP(fP);
        if (IP.domTailChunks.push(yP), "refused" === fP) {
          gP = !0;
          continue
        }
        const {
          bytes: SP,
          inflatedBytes: GP
        } = AP, {
          startMs: lP,
          endMs: wP,
          summary: jP
        } = TP;
        sP.push({
          sequence: xP,
          startMs: lP,
          endMs: wP,
          byteLength: SP.byteLength,
          summary: {
            ...jP,
            size: GP
          }
        }), RP.domSegments++
      }
      const HP = await async function(PP, JP, RP, AP) {
        var fP;
        const sP = null === (fP = JP.endpoints) || void 0 === fP ? void 0 : fP.timeline;
        let SP = 0;
        if (void 0 === sP || 0 === RP.timeline.length) return {
          outcome: "done",
          sentEvents: SP
        };
        const GP = [...RP.timeline].sort(((PP, JP) => PP.event.timestampMs - JP.event.timestampMs)).map((PP => {
            let {
              event: JP
            } = PP;
            return JP
          })),
          lP = (0, yP.h)(JP.uploadToken, GP, sP, PP.nowMs());
        for (const [wP, IP] of lP.entries()) {
          if (!PP.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: SP
          };
          const JP = await PP.postTimeline(sP.url, {
            ...IP,
            sentAtMs: PP.nowMs()
          });
          if ("retryLater" === JP) return {
            outcome: JP,
            sentEvents: SP
          };
          if ("refused" === JP) {
            for (const {
                uuid: PP
              }
              of lP.slice(wP).flatMap((PP => PP.events))) AP.timelineUuids.push(PP);
            return {
              outcome: "done",
              sentEvents: SP
            }
          }
          for (const {
              uuid: PP
            }
            of IP.events) AP.timelineUuids.push(PP);
          "uploaded" === JP && (SP += IP.events.length)
        }
        return {
          outcome: "done",
          sentEvents: SP
        }
      }(PP, JP, fP, IP);
      if (RP.timelineEvents = HP.sentEvents, AP.size > 0 || "retryLater" === HP.outcome) return await vP("retryLater");
      if (!GP()) return gP ? {
        ...RP,
        outcome: "refused"
      } : HP.sentEvents > 0 ? {
        ...RP,
        outcome: "uploaded"
      } : RP;
      const ZP = await xP(PP, JP, SP);
      return "retryLater" === ZP && await jP(), {
        ...RP,
        outcome: ZP
      }
    }
    var oP = RP(44017),
      NP = RP(44028);
    async function cP() {
      const PP = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!jP.e.supported || void 0 === PP) return;
      const JP = new jP.e,
        RP = new oP.e,
        lP = new sP.c,
        wP = await async function(PP) {
          const JP = [];
          for (const AP of await PP.store.listRecordings()) {
            let fP = {
              recordingId: AP.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await PP.withLock(AP.recordingId, (async () => {
                const JP = (await PP.store.listRecordings()).find((PP => {
                  let {
                    recordingId: JP
                  } = PP;
                  return JP === AP.recordingId
                }));
                if (void 0 !== JP) {
                  try {
                    fP = await XP(PP, JP)
                  } catch (RP) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${AP.recordingId}; forgetting it.`, RP), fP = {
                      ...fP,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== fP.outcome && await PP.store.deleteRecording(AP.recordingId)
                } else fP = {
                  ...fP,
                  outcome: "nothing"
                }
              }))
            } catch (RP) {
              console.warn(`Session replay couldn't forget ${AP.recordingId}'s journal.`, RP)
            }
            JP.push(fP)
          }
          return JP
        }({
          store: JP,
          transportFor: PP => {
            var JP;
            return new NP.g((null !== (JP = PP.endpoints) && void 0 !== JP ? JP : (0, GP.b)()).segmentUploadUrl, {
              relay: RP.for(PP)
            })
          },
          postManifest: (PP, JP) => {
            var RP;
            return (0, gP.b)((null !== (RP = PP.endpoints) && void 0 !== RP ? RP : (0, GP.b)()).manifestUrl, JP)
          },
          withLock: async (JP, RP) => {
            await PP.request((0, vP.u)(JP), {
              ifAvailable: !0
            }, (async PP => {
              null !== PP && await RP()
            }))
          },
          postTimeline: yP.c,
          mux: mP,
          packDom: PP => lP.pack(PP).catch((() => (0, SP.e)(PP))),
          releaseJoined: IP,
          nowMs: Date.now,
          lateUploadUntilMs: PP => {
            var JP;
            return null !== (JP = PP.lateUploadUntilMs) && void 0 !== JP ? JP : PP.expiresAtMs + AP.d
          },
          mayStartUpload: () => !0
        }).finally((() => {
          lP.close()
        }));
      for (const AP of wP) "live" !== AP.outcome && console.info(`Session replay: ${AP.outcome} what an earlier page load left of ${AP.recordingId} (${AP.videoSegments} video, ${AP.telemetrySegments} telemetry, ${AP.domSegments} page recording, ${AP.timelineEvents} timeline events).`);
      0 === (await JP.listRecordings()).length && fP.h.removeItem(vP.l)
    }
  },
  44082: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP,
      e: () => GP,
      h: () => SP
    });
    var AP = RP(43997),
      fP = RP(1471);
    const sP = 3e4;

    function SP(PP, JP, RP, fP) {
      const sP = (0, AP.i)(JSON.stringify({
          uploadToken: PP,
          sentAtMs: fP,
          events: []
        })),
        SP = [];
      let GP = [],
        lP = sP;
      for (const wP of JP) {
        const JP = (0, AP.i)(JSON.stringify(wP)) + 1;
        GP.length > 0 && (GP.length >= RP.maxEvents || lP + JP > RP.maxBodyBytes) && (SP.push({
          uploadToken: PP,
          sentAtMs: fP,
          events: GP
        }), GP = [], lP = sP), GP.push(wP), lP += JP
      }
      return GP.length > 0 && SP.push({
        uploadToken: PP,
        sentAtMs: fP,
        events: GP
      }), SP
    }
    async function GP(PP) {
      if (!PP.ok) return {
        outcome: 408 === PP.status || 429 === PP.status || PP.status >= 500 ? "retryLater" : "dropped"
      };
      const JP = await PP.json();
      return "rejected" in JP ? {
        outcome: JP.retryable ? "retryLater" : "refused",
        reason: JP.reason
      } : {
        outcome: "sent"
      }
    }
    async function lP(PP, JP, RP) {
      const AP = (0, fP.y)(sP);
      try {
        const sP = await fetch(PP, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(JP),
            signal: void 0 === RP ? AP : (0, fP.m)([AP, RP])
          }),
          {
            outcome: SP,
            reason: lP
          } = await GP(sP);
        return "refused" === SP || "dropped" === SP ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==lP&&void 0!==lP?lP:sP.status}`), SP) : "sent" === SP ? "uploaded" : "retryLater"
      } catch (SP) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", SP), "retryLater"
      }
    }
  },
  44174: () => {}
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);