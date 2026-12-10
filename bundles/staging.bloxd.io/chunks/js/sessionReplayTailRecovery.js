export const id = 71;
export const ids = [71];
export const modules = {
  44343: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      recoverReplayTails: () => pN
    });
    var tN = eN(44245),
      ON = eN(40),
      VN = eN(44232),
      uN = eN(44212),
      KN = eN(44238),
      HN = eN(1459);
    const FN = 35e3;
    async function fN(NN, nN, eN) {
      const tN = {
          token: NN.token,
          sequence: nN
        },
        ON = (0, HN.x)(FN),
        VN = void 0 === eN ? ON : (0, HN.n)([eN, ON]);
      let uN = !1;
      try {
        const nN = await fetch(NN.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(tN),
          signal: VN
        });
        if (503 === nN.status) {
          const {
            reason: NN
          } = await nN.json();
          uN = "release_retrying" === NN || "shutting_down" === NN
        }
        if (!nN.ok) throw new Error(`HTTP ${nN.status}`);
        const eN = await nN.json();
        return "stored" === eN.outcome ? eN.stored : null
      } catch (KN) {
        if (VN.aborted || uN) throw KN;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${nN}; uploading it from the journal.`, KN), null
      }
    }
    var rN = eN(44257),
      dN = eN(44311),
      LN = eN(6729),
      BN = eN(44338);
    var jN = eN(44263);
    async function TN(NN, nN, eN) {
      if (!NN.mayStartUpload()) return "retryLater";
      const {
        kind: tN,
        sequence: ON,
        contentType: VN
      } = eN;
      let uN;
      try {
        uN = await eN.bytes()
      } catch (KN) {
        return console.warn(`Session replay couldn't mux late ${tN} segment ${ON}; skipping it.`, KN), "refused"
      }
      try {
        const eN = NN.transportFor(nN),
          KN = await eN.requestPutUrl({
            uploadToken: nN.uploadToken,
            kind: tN,
            sequence: ON,
            contentType: VN,
            byteLength: uN.byteLength,
            late: !0
          });
        return "rejected" in KN ? (console.warn(`Session replay late ${tN} segment ${ON} refused: ${KN.reason}`), KN.retryable ? "retryLater" : "refused") : (await eN.put(KN.uploadUrl, uN, VN, KN.ifNoneMatch), "uploaded")
      } catch (KN) {
        return console.warn(`Session replay late ${tN} segment ${ON} upload failed; trying again later.`, KN), "retryLater"
      }
    }
    async function hN(NN, nN, eN) {
      var tN;
      const ON = NN.nowMs(),
        VN = (null !== (tN = eN.domSegments) && void 0 !== tN ? tN : []).filter((NN => NN.endMs <= ON));
      for (const uN of [...eN.videoSegments, ...eN.telemetrySegments, ...VN]) eN.endedAtMs = Math.max(eN.endedAtMs, uN.endMs);
      for (const uN of (0, jN.g)({
          uploadToken: nN.uploadToken,
          manifest: eN,
          creatorGrants: [],
          late: !0
        })) {
        const eN = await NN.postManifest(nN, uN);
        if ("uploaded" !== eN) return eN
      }
      return "uploaded"
    }
    var RN = eN(44349),
      XN = eN(44363),
      YN = eN(44409),
      gN = eN(44435),
      JN = eN(44421);
    class iN {
      constructor(NN, nN, eN, tN, ON) {
        this.frameDurationS = eN, this.onFragment = ON, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = nN, this.lastTimestampUs = nN;
        const VN = NN => {
          this.boxes.push(NN)
        };
        this.output = new RN.d({
          format: new XN.h({
            fastStart: "fragmented",
            minimumFragmentDuration: tN,
            onFtyp: VN,
            onMoov: VN,
            onMoof: VN,
            onMdat: NN => {
              VN(NN), this.fragmentDone()
            }
          }),
          target: new YN.f
        }), this.source = new gN.l(NN), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(NN, nN) {
        const eN = new Uint8Array(NN.byteLength);
        NN.copyTo(eN), this.addData(eN, NN.type, NN.timestamp, nN)
      }
      addData(NN, nN, eN, tN) {
        const ON = new JN.c(NN, nN, (eN - this.firstTimestampUs) / 1e6, this.frameDurationS),
          VN = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, eN), this.pending = this.pending.then((() => (this.addingTimestampUs = eN, this.source.add(ON, VN ? {
          decoderConfig: tN
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var NN;
        const nN = wN(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: nN,
          endUs: null !== (NN = this.addingTimestampUs) && void 0 !== NN ? NN : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function wN(NN) {
      const nN = new Uint8Array(NN.reduce(((NN, nN) => NN + nN.byteLength), 0));
      let eN = 0;
      for (const tN of NN) nN.set(tN, eN), eN += tN.byteLength;
      return nN
    }
    eN(44236);

    function ZN(NN, nN, eN, tN) {
      const ON = NN / 1e3 + eN;
      return {
        startMs: ON,
        endMs: ON + nN / 1e3 + 1e3 / tN
      }
    }
    const bN = 2,
      GN = 18e5;

    function sN(NN, nN) {
      const eN = nN[nN.length - 1].timestampUs - NN.firstTimestampUs,
        {
          startMs: tN,
          endMs: ON
        } = ZN(NN.firstTimestampUs, eN, NN.epochOffsetMs, NN.fps);
      return {
        startMs: Math.round(tN),
        endMs: Math.round(ON),
        width: NN.width,
        height: NN.height,
        codec: NN.codec
      }
    }
    async function cN(NN, nN) {
      const eN = [],
        tN = new iN(NN.containerCodec, NN.firstTimestampUs, 1 / NN.fps, bN, (NN => {
          let {
            bytes: nN
          } = NN;
          eN.push(nN)
        }));
      for (const ON of nN) tN.addData(ON.data, ON.key ? "key" : "delta", ON.timestampUs, NN.decoderConfig);
      return await tN.finish(), wN(eN).buffer
    }

    function oN(NN, nN, eN) {
      var tN;
      const ON = null === (tN = NN.videoProgress) || void 0 === tN ? void 0 : tN.find((NN => NN.segmentId === nN));
      return void 0 !== ON && (null === eN || ON.partsLanded > eN.partsLanded) ? ON : eN
    }
    const yN = 6e5;
    async function CN(NN, nN) {
      const eN = {
        recordingId: nN.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (NN.nowMs() > NN.lateUploadUntilMs(nN) - yN) return {
        ...eN,
        outcome: "expired"
      };
      const tN = new Set;
      let ON;
      try {
        ON = await async function(NN, nN, eN, tN) {
          const {
            partJoiner: ON
          } = nN;
          if (void 0 === ON) return eN;
          const VN = NN.nowMs() > nN.manifest.endedAtMs + GN,
            uN = new Map;
          for (const {
              header: HN,
              sequence: FN,
              progress: fN
            }
            of eN.video)
            if (null !== FN && null === oN(nN, HN.segmentId, fN)) {
              let nN;
              try {
                nN = await NN.releaseJoined(ON, FN)
              } catch (KN) {
                if (!VN) {
                  tN.add(HN.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${FN} in time; uploading it from the journal.`, KN), nN = null
              }
              null !== nN && uN.set(HN.segmentId, nN)
            } return {
            ...eN,
            joined: uN
          }
        }(NN, nN, await NN.store.read(nN), tN)
      } catch (gN) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${nN.recordingId}; trying again later.`, gN), {
          ...eN,
          outcome: "retryLater"
        }
      }
      const VN = [],
        uN = {
          ...nN.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...ON.dom.length + ON.domTails.length > 0 ? {
            domSegments: VN
          } : {}
        },
        KN = () => uN.videoSegments.length + uN.telemetrySegments.length + VN.length > 0,
        HN = function(NN, nN) {
          let eN = NN.video.reduce(((NN, nN) => {
            let {
              sequence: eN
            } = nN;
            return null === eN ? NN : Math.max(NN, eN + 1)
          }), nN.nextVideoSequence);
          return {
            segments: [...NN.video].sort(((NN, nN) => NN.header.segmentId - nN.header.segmentId)).map((tN => {
              var ON, VN, uN;
              let {
                header: KN,
                sequence: HN,
                progress: FN,
                chunks: fN
              } = tN;
              const rN = oN(nN, KN.segmentId, FN),
                dN = null === (ON = NN.joined) || void 0 === ON ? void 0 : ON.get(KN.segmentId),
                LN = null !== HN && void 0 !== dN ? {
                  sequence: HN,
                  ...dN.meta
                } : null !== HN && null !== rN ? {
                  sequence: HN,
                  ...rN.meta,
                  startMs: Math.round(rN.meta.startMs),
                  endMs: Math.round(rN.meta.endMs),
                  parts: rN.partsLanded
                } : null,
                BN = null !== (VN = null !== (uN = null === dN || void 0 === dN ? void 0 : dN.completeUntilUs) && void 0 !== uN ? uN : null === rN || void 0 === rN ? void 0 : rN.completeUntilUs) && void 0 !== VN ? VN : null,
                jN = function(NN) {
                  const nN = [...NN].sort(((NN, nN) => NN.index - nN.index)),
                    eN = [];
                  for (const tN of nN) {
                    if (0 === eN.length ? !tN.key : tN.index !== eN[0].index + eN.length) break;
                    eN.push(tN)
                  }
                  return eN
                }(null === BN ? fN : fN.filter((NN => NN.timestampUs >= BN))),
                TN = 0 === jN.length ? null : {
                  sequence: eN++,
                  header: {
                    ...KN,
                    firstTimestampUs: jN[0].timestampUs
                  },
                  chunks: jN
                };
              return {
                segmentId: KN.segmentId,
                landed: LN,
                tail: TN
              }
            })),
            nextSequence: eN
          }
        }(ON, nN),
        FN = function(NN, nN) {
          var eN;
          let tN = NN.dom.reduce(((NN, nN) => {
            let {
              sequence: eN
            } = nN;
            return Math.max(NN, eN + 1)
          }), null !== (eN = nN.nextDomSequence) && void 0 !== eN ? eN : 0);
          const ON = [...NN.domTails].sort(((NN, nN) => NN.chunkIndex - nN.chunkIndex || NN.fromChar - nN.fromChar)),
            VN = [];
          for (const uN of ON) {
            const NN = VN[VN.length - 1],
              nN = (null === NN || void 0 === NN ? void 0 : NN.chunkIndex) === uN.chunkIndex;
            uN.fromChar === (nN ? NN.text.length : 0) && (nN ? (NN.text += uN.text, NN.last = uN) : VN.push({
              chunkIndex: uN.chunkIndex,
              sequence: tN++,
              text: uN.text,
              last: uN
            }))
          }
          return {
            tails: VN,
            nextSequence: tN
          }
        }(ON, nN),
        fN = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let rN = !1;
      const dN = async () => {
        if (0 !== fN.timelineUuids.length) try {
          await NN.store.forgetSent(nN, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: fN.timelineUuids
          })
        } catch (gN) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${nN.recordingId} from its journal.`, gN)
        }
      }, LN = async ON => {
        let VN = !1;
        if (KN()) {
          const KN = await hN(NN, nN, uN);
          if ("retryLater" === ON && "uploaded" === KN) {
            VN = !0;
            try {
              var rN;
              const eN = FN.tails.find((NN => {
                  let {
                    chunkIndex: nN
                  } = NN;
                  return !fN.domTailChunks.includes(nN)
                })),
                tN = null !== (rN = null === eN || void 0 === eN ? void 0 : eN.sequence) && void 0 !== rN ? rN : FN.nextSequence;
              await NN.store.forgetSent({
                ...nN,
                nextVideoSequence: HN.nextSequence,
                nextDomSequence: tN
              }, fN)
            } catch (gN) {
              console.warn(`Session replay couldn't drop what it sent of ${nN.recordingId} from its journal.`, gN)
            }
          }
          if ("refused" === KN && tN.size > 0) return {
            ...eN,
            outcome: "refused"
          }
        }
        return "retryLater" !== ON || VN || await dN(), {
          ...eN,
          outcome: ON
        }
      };
      for (const {
          segmentId: BN,
          landed: hN,
          tail: JN
        }
        of HN.segments)
        if (!tN.has(BN)) {
          if (null !== hN && uN.videoSegments.push(hN), null !== JN) {
            const tN = await TN(NN, nN, {
              kind: "video",
              sequence: JN.sequence,
              contentType: "video/mp4",
              bytes: () => NN.mux(JN.header, JN.chunks)
            });
            if ("retryLater" === tN) return await LN(tN);
            "refused" === tN ? rN = !0 : (uN.videoSegments.push({
              sequence: JN.sequence,
              ...sN(JN.header, JN.chunks)
            }), eN.videoSegments++)
          }
          fN.videoSegmentIds.push(BN)
        } const jN = [...ON.telemetry].sort(((NN, nN) => NN.sequence - nN.sequence));
      for (const BN of jN) {
        const tN = BN.landed ? "uploaded" : await TN(NN, nN, {
          kind: "telemetry",
          sequence: BN.sequence,
          contentType: "application/octet-stream",
          bytes: async () => BN.bytes
        });
        if ("retryLater" === tN) return await LN(tN);
        fN.telemetrySequences.push(BN.sequence), "refused" !== tN ? (uN.telemetrySegments.push({
          sequence: BN.sequence,
          startMs: Math.round(BN.startMs),
          endMs: Math.round(BN.endMs)
        }), eN.telemetrySegments++) : rN = !0
      }
      const RN = [...ON.dom].sort(((NN, nN) => NN.sequence - nN.sequence));
      for (const {
          sequence: BN,
          chunk: hN,
          bytes: JN
        }
        of RN) {
        const tN = null === JN ? "uploaded" : await TN(NN, nN, {
          kind: "dom",
          sequence: BN,
          contentType: "application/octet-stream",
          bytes: async () => JN
        });
        if ("retryLater" === tN) return await LN(tN);
        fN.domSequences.push(BN), VN.push({
          sequence: BN,
          ...hN
        }), "uploaded" === tN && eN.domSegments++
      }
      for (const {
          chunkIndex: BN,
          sequence: hN,
          text: JN,
          last: iN
        }
        of FN.tails) {
        let tN;
        const ON = await TN(NN, nN, {
          kind: "dom",
          sequence: hN,
          contentType: "application/octet-stream",
          bytes: async () => (tN = await NN.packDom(JN), tN.bytes.buffer)
        });
        if ("retryLater" === ON) return await LN(ON);
        if (fN.domTailChunks.push(BN), "refused" === ON) {
          rN = !0;
          continue
        }
        const {
          bytes: uN,
          inflatedBytes: KN
        } = tN, {
          startMs: HN,
          endMs: FN,
          summary: dN
        } = iN;
        VN.push({
          sequence: hN,
          startMs: HN,
          endMs: FN,
          byteLength: uN.byteLength,
          summary: {
            ...dN,
            size: KN
          }
        }), eN.domSegments++
      }
      const XN = await async function(NN, nN, eN, tN) {
        var ON;
        const VN = null === (ON = nN.endpoints) || void 0 === ON ? void 0 : ON.timeline;
        let uN = 0;
        if (void 0 === VN || 0 === eN.timeline.length) return {
          outcome: "done",
          sentEvents: uN
        };
        const KN = [...eN.timeline].sort(((NN, nN) => NN.event.timestampMs - nN.event.timestampMs)).map((NN => {
            let {
              event: nN
            } = NN;
            return nN
          })),
          HN = (0, BN.i)(nN.uploadToken, KN, VN, NN.nowMs());
        for (const [FN, fN] of HN.entries()) {
          if (!NN.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: uN
          };
          const nN = await NN.postTimeline(VN.url, {
            ...fN,
            sentAtMs: NN.nowMs()
          });
          if ("retryLater" === nN) return {
            outcome: nN,
            sentEvents: uN
          };
          if ("refused" === nN) {
            for (const {
                uuid: NN
              }
              of HN.slice(FN).flatMap((NN => NN.events))) tN.timelineUuids.push(NN);
            return {
              outcome: "done",
              sentEvents: uN
            }
          }
          for (const {
              uuid: NN
            }
            of fN.events) tN.timelineUuids.push(NN);
          "uploaded" === nN && (uN += fN.events.length)
        }
        return {
          outcome: "done",
          sentEvents: uN
        }
      }(NN, nN, ON, fN);
      if (eN.timelineEvents = XN.sentEvents, tN.size > 0 || "retryLater" === XN.outcome) return await LN("retryLater");
      if (!KN()) return rN ? {
        ...eN,
        outcome: "refused"
      } : XN.sentEvents > 0 ? {
        ...eN,
        outcome: "uploaded"
      } : eN;
      const YN = await hN(NN, nN, uN);
      return "retryLater" === YN && await dN(), {
        ...eN,
        outcome: YN
      }
    }
    var MN = eN(44269),
      DN = eN(44287);
    async function pN() {
      const NN = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!dN.d.supported || void 0 === NN) return;
      const nN = new dN.d,
        eN = new MN.e,
        HN = new VN.e,
        FN = await async function(NN) {
          const nN = [];
          for (const tN of await NN.store.listRecordings()) {
            let ON = {
              recordingId: tN.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await NN.withLock(tN.recordingId, (async () => {
                const nN = (await NN.store.listRecordings()).find((NN => {
                  let {
                    recordingId: nN
                  } = NN;
                  return nN === tN.recordingId
                }));
                if (void 0 !== nN) {
                  try {
                    ON = await CN(NN, nN)
                  } catch (eN) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${tN.recordingId}; forgetting it.`, eN), ON = {
                      ...ON,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== ON.outcome && await NN.store.deleteRecording(tN.recordingId)
                } else ON = {
                  ...ON,
                  outcome: "nothing"
                }
              }))
            } catch (eN) {
              console.warn(`Session replay couldn't forget ${tN.recordingId}'s journal.`, eN)
            }
            nN.push(ON)
          }
          return nN
        }({
          store: nN,
          transportFor: NN => {
            var nN;
            return new DN.f((null !== (nN = NN.endpoints) && void 0 !== nN ? nN : (0, KN.c)()).segmentUploadUrl, {
              relay: eN.for(NN)
            })
          },
          postManifest: (NN, nN) => {
            var eN;
            return (0, rN.c)((null !== (eN = NN.endpoints) && void 0 !== eN ? eN : (0, KN.c)()).manifestUrl, nN)
          },
          withLock: async (nN, eN) => {
            await NN.request((0, LN.r)(nN), {
              ifAvailable: !0
            }, (async NN => {
              null !== NN && await eN()
            }))
          },
          postTimeline: BN.e,
          mux: cN,
          packDom: NN => HN.pack(NN).catch((() => (0, uN.d)(NN))),
          releaseJoined: fN,
          nowMs: Date.now,
          lateUploadUntilMs: NN => {
            var nN;
            return null !== (nN = NN.lateUploadUntilMs) && void 0 !== nN ? nN : NN.expiresAtMs + tN.f
          },
          mayStartUpload: () => !0
        }).finally((() => {
          HN.close()
        }));
      for (const tN of FN) "live" !== tN.outcome && console.info(`Session replay: ${tN.outcome} what an earlier page load left of ${tN.recordingId} (${tN.videoSegments} video, ${tN.telemetrySegments} telemetry, ${tN.domSegments} page recording, ${tN.timelineEvents} timeline events).`);
      0 === (await nN.listRecordings()).length && ON.h.removeItem(LN.m)
    }
  },
  44338: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN,
      h: () => KN,
      i: () => uN
    });
    var tN = eN(44252),
      ON = eN(1459);
    const VN = 3e4;

    function uN(NN, nN, eN, ON) {
      const VN = (0, tN.i)(JSON.stringify({
          uploadToken: NN,
          sentAtMs: ON,
          events: []
        })),
        uN = [];
      let KN = [],
        HN = VN;
      for (const FN of nN) {
        const nN = (0, tN.i)(JSON.stringify(FN)) + 1;
        KN.length > 0 && (KN.length >= eN.maxEvents || HN + nN > eN.maxBodyBytes) && (uN.push({
          uploadToken: NN,
          sentAtMs: ON,
          events: KN
        }), KN = [], HN = VN), KN.push(FN), HN += nN
      }
      return KN.length > 0 && uN.push({
        uploadToken: NN,
        sentAtMs: ON,
        events: KN
      }), uN
    }
    async function KN(NN) {
      if (!NN.ok) return {
        outcome: 408 === NN.status || 429 === NN.status || NN.status >= 500 ? "retryLater" : "dropped"
      };
      const nN = await NN.json();
      return "rejected" in nN ? {
        outcome: nN.retryable ? "retryLater" : "refused",
        reason: nN.reason
      } : {
        outcome: "sent"
      }
    }
    async function HN(NN, nN, eN) {
      const tN = (0, ON.x)(VN);
      try {
        const VN = await fetch(NN, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(nN),
            signal: void 0 === eN ? tN : (0, ON.n)([tN, eN])
          }),
          {
            outcome: uN,
            reason: HN
          } = await KN(VN);
        return "refused" === uN || "dropped" === uN ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==HN&&void 0!==HN?HN:VN.status}`), uN) : "sent" === uN ? "uploaded" : "retryLater"
      } catch (uN) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", uN), "retryLater"
      }
    }
  },
  44415: () => {}
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);