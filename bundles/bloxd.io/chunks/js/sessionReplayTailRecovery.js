export const id = 77;
export const ids = [77];
export const modules = {
  42974: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      recoverReplayTails: () => oI
    });
    var pI = iI(42872),
      rI = iI(32),
      mI = iI(42857),
      EI = iI(42838),
      gI = iI(42869),
      wI = iI(1592);
    const MI = 35e3;
    async function uI(II, JI, iI) {
      const pI = {
          token: II.token,
          sequence: JI
        },
        rI = (0, wI.v)(MI),
        mI = void 0 === iI ? rI : (0, wI.n)([iI, rI]);
      let EI = !1;
      try {
        const JI = await fetch(II.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(pI),
          signal: mI
        });
        if (503 === JI.status) {
          const {
            reason: II
          } = await JI.json();
          EI = "release_retrying" === II || "shutting_down" === II
        }
        if (!JI.ok) throw new Error(`HTTP ${JI.status}`);
        const iI = await JI.json();
        return "stored" === iI.outcome ? iI.stored : null
      } catch (gI) {
        if (mI.aborted || EI) throw gI;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${JI}; uploading it from the journal.`, gI), null
      }
    }
    var xI = iI(42884),
      kI = iI(42941),
      eI = iI(7359),
      PI = iI(42965);
    var DI = iI(42887);
    async function LI(II, JI, iI) {
      if (!II.mayStartUpload()) return "retryLater";
      const {
        kind: pI,
        sequence: rI,
        contentType: mI
      } = iI;
      let EI;
      try {
        EI = await iI.bytes()
      } catch (gI) {
        return console.warn(`Session replay couldn't mux late ${pI} segment ${rI}; skipping it.`, gI), "refused"
      }
      try {
        const iI = II.transportFor(JI),
          gI = await iI.requestPutUrl({
            uploadToken: JI.uploadToken,
            kind: pI,
            sequence: rI,
            contentType: mI,
            byteLength: EI.byteLength,
            late: !0
          });
        return "rejected" in gI ? (console.warn(`Session replay late ${pI} segment ${rI} refused: ${gI.reason}`), gI.retryable ? "retryLater" : "refused") : (await iI.put(gI.uploadUrl, EI, mI, gI.ifNoneMatch), "uploaded")
      } catch (gI) {
        return console.warn(`Session replay late ${pI} segment ${rI} upload failed; trying again later.`, gI), "retryLater"
      }
    }
    async function XI(II, JI, iI) {
      var pI;
      const rI = II.nowMs(),
        mI = (null !== (pI = iI.domSegments) && void 0 !== pI ? pI : []).filter((II => II.endMs <= rI));
      for (const EI of [...iI.videoSegments, ...iI.telemetrySegments, ...mI]) iI.endedAtMs = Math.max(iI.endedAtMs, EI.endMs);
      for (const EI of (0, DI.h)({
          uploadToken: JI.uploadToken,
          manifest: iI,
          creatorGrants: [],
          late: !0
        })) {
        const iI = await II.postManifest(JI, EI);
        if ("uploaded" !== iI) return iI
      }
      return "uploaded"
    }
    var HI = iI(42981),
      qI = iI(42999),
      hI = iI(43050),
      ZI = iI(43078),
      KI = iI(43061);
    class yI {
      constructor(II, JI, iI, pI, rI) {
        this.frameDurationS = iI, this.onFragment = rI, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = JI, this.lastTimestampUs = JI;
        const mI = II => {
          this.boxes.push(II)
        };
        this.output = new HI.e({
          format: new qI.j({
            fastStart: "fragmented",
            minimumFragmentDuration: pI,
            onFtyp: mI,
            onMoov: mI,
            onMoof: mI,
            onMdat: II => {
              mI(II), this.fragmentDone()
            }
          }),
          target: new hI.d
        }), this.source = new ZI.f(II), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(II, JI) {
        const iI = new Uint8Array(II.byteLength);
        II.copyTo(iI), this.addData(iI, II.type, II.timestamp, JI)
      }
      addData(II, JI, iI, pI) {
        const rI = new KI.d(II, JI, (iI - this.firstTimestampUs) / 1e6, this.frameDurationS),
          mI = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, iI), this.pending = this.pending.then((() => (this.addingTimestampUs = iI, this.source.add(rI, mI ? {
          decoderConfig: pI
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var II;
        const JI = cI(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: JI,
          endUs: null !== (II = this.addingTimestampUs) && void 0 !== II ? II : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function cI(II) {
      const JI = new Uint8Array(II.reduce(((II, JI) => II + JI.byteLength), 0));
      let iI = 0;
      for (const pI of II) JI.set(pI, iI), iI += pI.byteLength;
      return JI
    }
    iI(42865);

    function nI(II, JI, iI, pI) {
      const rI = II / 1e3 + iI;
      return {
        startMs: rI,
        endMs: rI + JI / 1e3 + 1e3 / pI
      }
    }
    const CI = 2,
      FI = 18e5;

    function NI(II, JI) {
      const iI = JI[JI.length - 1].timestampUs - II.firstTimestampUs,
        {
          startMs: pI,
          endMs: rI
        } = nI(II.firstTimestampUs, iI, II.epochOffsetMs, II.fps);
      return {
        startMs: Math.round(pI),
        endMs: Math.round(rI),
        width: II.width,
        height: II.height,
        codec: II.codec
      }
    }
    async function AI(II, JI) {
      const iI = [],
        pI = new yI(II.containerCodec, II.firstTimestampUs, 1 / II.fps, CI, (II => {
          let {
            bytes: JI
          } = II;
          iI.push(JI)
        }));
      for (const rI of JI) pI.addData(rI.data, rI.key ? "key" : "delta", rI.timestampUs, II.decoderConfig);
      return await pI.finish(), cI(iI).buffer
    }

    function VI(II, JI, iI) {
      var pI;
      const rI = null === (pI = II.videoProgress) || void 0 === pI ? void 0 : pI.find((II => II.segmentId === JI));
      return void 0 !== rI && (null === iI || rI.partsLanded > iI.partsLanded) ? rI : iI
    }
    const bI = 6e5;
    async function WI(II, JI) {
      const iI = {
        recordingId: JI.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (II.nowMs() > II.lateUploadUntilMs(JI) - bI) return {
        ...iI,
        outcome: "expired"
      };
      const pI = new Set;
      let rI;
      try {
        rI = await async function(II, JI, iI, pI) {
          const {
            partJoiner: rI
          } = JI;
          if (void 0 === rI) return iI;
          const mI = II.nowMs() > JI.manifest.endedAtMs + FI,
            EI = new Map;
          for (const {
              header: wI,
              sequence: MI,
              progress: uI
            }
            of iI.video)
            if (null !== MI && null === VI(JI, wI.segmentId, uI)) {
              let JI;
              try {
                JI = await II.releaseJoined(rI, MI)
              } catch (gI) {
                if (!mI) {
                  pI.add(wI.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${MI} in time; uploading it from the journal.`, gI), JI = null
              }
              null !== JI && EI.set(wI.segmentId, JI)
            } return {
            ...iI,
            joined: EI
          }
        }(II, JI, await II.store.read(JI), pI)
      } catch (ZI) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${JI.recordingId}; trying again later.`, ZI), {
          ...iI,
          outcome: "retryLater"
        }
      }
      const mI = [],
        EI = {
          ...JI.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...rI.dom.length + rI.domTails.length > 0 ? {
            domSegments: mI
          } : {}
        },
        gI = () => EI.videoSegments.length + EI.telemetrySegments.length + mI.length > 0,
        wI = function(II, JI) {
          let iI = II.video.reduce(((II, JI) => {
            let {
              sequence: iI
            } = JI;
            return null === iI ? II : Math.max(II, iI + 1)
          }), JI.nextVideoSequence);
          return {
            segments: [...II.video].sort(((II, JI) => II.header.segmentId - JI.header.segmentId)).map((pI => {
              var rI, mI, EI;
              let {
                header: gI,
                sequence: wI,
                progress: MI,
                chunks: uI
              } = pI;
              const xI = VI(JI, gI.segmentId, MI),
                kI = null === (rI = II.joined) || void 0 === rI ? void 0 : rI.get(gI.segmentId),
                eI = null !== wI && void 0 !== kI ? {
                  sequence: wI,
                  ...kI.meta
                } : null !== wI && null !== xI ? {
                  sequence: wI,
                  ...xI.meta,
                  startMs: Math.round(xI.meta.startMs),
                  endMs: Math.round(xI.meta.endMs),
                  parts: xI.partsLanded
                } : null,
                PI = null !== (mI = null !== (EI = null === kI || void 0 === kI ? void 0 : kI.completeUntilUs) && void 0 !== EI ? EI : null === xI || void 0 === xI ? void 0 : xI.completeUntilUs) && void 0 !== mI ? mI : null,
                DI = function(II) {
                  const JI = [...II].sort(((II, JI) => II.index - JI.index)),
                    iI = [];
                  for (const pI of JI) {
                    if (0 === iI.length ? !pI.key : pI.index !== iI[0].index + iI.length) break;
                    iI.push(pI)
                  }
                  return iI
                }(null === PI ? uI : uI.filter((II => II.timestampUs >= PI))),
                LI = 0 === DI.length ? null : {
                  sequence: iI++,
                  header: {
                    ...gI,
                    firstTimestampUs: DI[0].timestampUs
                  },
                  chunks: DI
                };
              return {
                segmentId: gI.segmentId,
                landed: eI,
                tail: LI
              }
            })),
            nextSequence: iI
          }
        }(rI, JI),
        MI = function(II, JI) {
          var iI;
          let pI = II.dom.reduce(((II, JI) => {
            let {
              sequence: iI
            } = JI;
            return Math.max(II, iI + 1)
          }), null !== (iI = JI.nextDomSequence) && void 0 !== iI ? iI : 0);
          const rI = [...II.domTails].sort(((II, JI) => II.chunkIndex - JI.chunkIndex || II.fromChar - JI.fromChar)),
            mI = [];
          for (const EI of rI) {
            const II = mI[mI.length - 1],
              JI = (null === II || void 0 === II ? void 0 : II.chunkIndex) === EI.chunkIndex;
            EI.fromChar === (JI ? II.text.length : 0) && (JI ? (II.text += EI.text, II.last = EI) : mI.push({
              chunkIndex: EI.chunkIndex,
              sequence: pI++,
              text: EI.text,
              last: EI
            }))
          }
          return {
            tails: mI,
            nextSequence: pI
          }
        }(rI, JI),
        uI = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let xI = !1;
      const kI = async () => {
        if (0 !== uI.timelineUuids.length) try {
          await II.store.forgetSent(JI, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: uI.timelineUuids
          })
        } catch (ZI) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${JI.recordingId} from its journal.`, ZI)
        }
      }, eI = async rI => {
        let mI = !1;
        if (gI()) {
          const gI = await XI(II, JI, EI);
          if ("retryLater" === rI && "uploaded" === gI) {
            mI = !0;
            try {
              var xI;
              const iI = MI.tails.find((II => {
                  let {
                    chunkIndex: JI
                  } = II;
                  return !uI.domTailChunks.includes(JI)
                })),
                pI = null !== (xI = null === iI || void 0 === iI ? void 0 : iI.sequence) && void 0 !== xI ? xI : MI.nextSequence;
              await II.store.forgetSent({
                ...JI,
                nextVideoSequence: wI.nextSequence,
                nextDomSequence: pI
              }, uI)
            } catch (ZI) {
              console.warn(`Session replay couldn't drop what it sent of ${JI.recordingId} from its journal.`, ZI)
            }
          }
          if ("refused" === gI && pI.size > 0) return {
            ...iI,
            outcome: "refused"
          }
        }
        return "retryLater" !== rI || mI || await kI(), {
          ...iI,
          outcome: rI
        }
      };
      for (const {
          segmentId: PI,
          landed: XI,
          tail: KI
        }
        of wI.segments)
        if (!pI.has(PI)) {
          if (null !== XI && EI.videoSegments.push(XI), null !== KI) {
            const pI = await LI(II, JI, {
              kind: "video",
              sequence: KI.sequence,
              contentType: "video/mp4",
              bytes: () => II.mux(KI.header, KI.chunks)
            });
            if ("retryLater" === pI) return await eI(pI);
            "refused" === pI ? xI = !0 : (EI.videoSegments.push({
              sequence: KI.sequence,
              ...NI(KI.header, KI.chunks)
            }), iI.videoSegments++)
          }
          uI.videoSegmentIds.push(PI)
        } const DI = [...rI.telemetry].sort(((II, JI) => II.sequence - JI.sequence));
      for (const PI of DI) {
        const pI = PI.landed ? "uploaded" : await LI(II, JI, {
          kind: "telemetry",
          sequence: PI.sequence,
          contentType: "application/octet-stream",
          bytes: async () => PI.bytes
        });
        if ("retryLater" === pI) return await eI(pI);
        uI.telemetrySequences.push(PI.sequence), "refused" !== pI ? (EI.telemetrySegments.push({
          sequence: PI.sequence,
          startMs: Math.round(PI.startMs),
          endMs: Math.round(PI.endMs)
        }), iI.telemetrySegments++) : xI = !0
      }
      const HI = [...rI.dom].sort(((II, JI) => II.sequence - JI.sequence));
      for (const {
          sequence: PI,
          chunk: XI,
          bytes: KI
        }
        of HI) {
        const pI = null === KI ? "uploaded" : await LI(II, JI, {
          kind: "dom",
          sequence: PI,
          contentType: "application/octet-stream",
          bytes: async () => KI
        });
        if ("retryLater" === pI) return await eI(pI);
        uI.domSequences.push(PI), mI.push({
          sequence: PI,
          ...XI
        }), "uploaded" === pI && iI.domSegments++
      }
      for (const {
          chunkIndex: PI,
          sequence: XI,
          text: KI,
          last: yI
        }
        of MI.tails) {
        let pI;
        const rI = await LI(II, JI, {
          kind: "dom",
          sequence: XI,
          contentType: "application/octet-stream",
          bytes: async () => (pI = await II.packDom(KI), pI.bytes.buffer)
        });
        if ("retryLater" === rI) return await eI(rI);
        if (uI.domTailChunks.push(PI), "refused" === rI) {
          xI = !0;
          continue
        }
        const {
          bytes: EI,
          inflatedBytes: gI
        } = pI, {
          startMs: wI,
          endMs: MI,
          summary: kI
        } = yI;
        mI.push({
          sequence: XI,
          startMs: wI,
          endMs: MI,
          byteLength: EI.byteLength,
          summary: {
            ...kI,
            size: gI
          }
        }), iI.domSegments++
      }
      const qI = await async function(II, JI, iI, pI) {
        var rI;
        const mI = null === (rI = JI.endpoints) || void 0 === rI ? void 0 : rI.timeline;
        let EI = 0;
        if (void 0 === mI || 0 === iI.timeline.length) return {
          outcome: "done",
          sentEvents: EI
        };
        const gI = [...iI.timeline].sort(((II, JI) => II.event.timestampMs - JI.event.timestampMs)).map((II => {
            let {
              event: JI
            } = II;
            return JI
          })),
          wI = (0, PI.m)(JI.uploadToken, gI, mI, II.nowMs());
        for (const [MI, uI] of wI.entries()) {
          if (!II.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: EI
          };
          const JI = await II.postTimeline(mI.url, {
            ...uI,
            sentAtMs: II.nowMs()
          });
          if ("retryLater" === JI) return {
            outcome: JI,
            sentEvents: EI
          };
          if ("refused" === JI) {
            for (const {
                uuid: II
              }
              of wI.slice(MI).flatMap((II => II.events))) pI.timelineUuids.push(II);
            return {
              outcome: "done",
              sentEvents: EI
            }
          }
          for (const {
              uuid: II
            }
            of uI.events) pI.timelineUuids.push(II);
          "uploaded" === JI && (EI += uI.events.length)
        }
        return {
          outcome: "done",
          sentEvents: EI
        }
      }(II, JI, rI, uI);
      if (iI.timelineEvents = qI.sentEvents, pI.size > 0 || "retryLater" === qI.outcome) return await eI("retryLater");
      if (!gI()) return xI ? {
        ...iI,
        outcome: "refused"
      } : qI.sentEvents > 0 ? {
        ...iI,
        outcome: "uploaded"
      } : iI;
      const hI = await XI(II, JI, EI);
      return "retryLater" === hI && await kI(), {
        ...iI,
        outcome: hI
      }
    }
    var GI = iI(42894),
      jI = iI(42907);
    async function oI() {
      const II = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!kI.d.supported || void 0 === II) return;
      const JI = new kI.d,
        iI = new GI.e,
        wI = new mI.c,
        MI = await async function(II) {
          const JI = [];
          for (const pI of await II.store.listRecordings()) {
            let rI = {
              recordingId: pI.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await II.withLock(pI.recordingId, (async () => {
                const JI = (await II.store.listRecordings()).find((II => {
                  let {
                    recordingId: JI
                  } = II;
                  return JI === pI.recordingId
                }));
                if (void 0 !== JI) {
                  try {
                    rI = await WI(II, JI)
                  } catch (iI) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${pI.recordingId}; forgetting it.`, iI), rI = {
                      ...rI,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== rI.outcome && await II.store.deleteRecording(pI.recordingId)
                } else rI = {
                  ...rI,
                  outcome: "nothing"
                }
              }))
            } catch (iI) {
              console.warn(`Session replay couldn't forget ${pI.recordingId}'s journal.`, iI)
            }
            JI.push(rI)
          }
          return JI
        }({
          store: JI,
          transportFor: II => {
            var JI;
            return new jI.g((null !== (JI = II.endpoints) && void 0 !== JI ? JI : (0, gI.e)()).segmentUploadUrl, {
              relay: iI.for(II)
            })
          },
          postManifest: (II, JI) => {
            var iI;
            return (0, xI.e)((null !== (iI = II.endpoints) && void 0 !== iI ? iI : (0, gI.e)()).manifestUrl, JI)
          },
          withLock: async (JI, iI) => {
            await II.request((0, eI.n)(JI), {
              ifAvailable: !0
            }, (async II => {
              null !== II && await iI()
            }))
          },
          postTimeline: PI.e,
          mux: AI,
          packDom: II => wI.pack(II).catch((() => (0, EI.d)(II))),
          releaseJoined: uI,
          nowMs: Date.now,
          lateUploadUntilMs: II => {
            var JI;
            return null !== (JI = II.lateUploadUntilMs) && void 0 !== JI ? JI : II.expiresAtMs + pI.g
          },
          mayStartUpload: () => !0
        }).finally((() => {
          wI.close()
        }));
      for (const pI of MI) "live" !== pI.outcome && console.info(`Session replay: ${pI.outcome} what an earlier page load left of ${pI.recordingId} (${pI.videoSegments} video, ${pI.telemetrySegments} telemetry, ${pI.domSegments} page recording, ${pI.timelineEvents} timeline events).`);
      0 === (await JI.listRecordings()).length && rI.g.removeItem(eI.i)
    }
  },
  42965: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI,
      i: () => gI,
      m: () => EI
    });
    var pI = iI(42882),
      rI = iI(1592);
    const mI = 3e4;

    function EI(II, JI, iI, rI) {
      const mI = (0, pI.k)(JSON.stringify({
          uploadToken: II,
          sentAtMs: rI,
          events: []
        })),
        EI = [];
      let gI = [],
        wI = mI;
      for (const MI of JI) {
        const JI = (0, pI.k)(JSON.stringify(MI)) + 1;
        gI.length > 0 && (gI.length >= iI.maxEvents || wI + JI > iI.maxBodyBytes) && (EI.push({
          uploadToken: II,
          sentAtMs: rI,
          events: gI
        }), gI = [], wI = mI), gI.push(MI), wI += JI
      }
      return gI.length > 0 && EI.push({
        uploadToken: II,
        sentAtMs: rI,
        events: gI
      }), EI
    }
    async function gI(II) {
      if (!II.ok) return {
        outcome: 408 === II.status || 429 === II.status || II.status >= 500 ? "retryLater" : "dropped"
      };
      const JI = await II.json();
      return "rejected" in JI ? {
        outcome: JI.retryable ? "retryLater" : "refused",
        reason: JI.reason
      } : {
        outcome: "sent"
      }
    }
    async function wI(II, JI, iI) {
      const pI = (0, rI.v)(mI);
      try {
        const mI = await fetch(II, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(JI),
            signal: void 0 === iI ? pI : (0, rI.n)([pI, iI])
          }),
          {
            outcome: EI,
            reason: wI
          } = await gI(mI);
        return "refused" === EI || "dropped" === EI ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==wI&&void 0!==wI?wI:mI.status}`), EI) : "sent" === EI ? "uploaded" : "retryLater"
      } catch (EI) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", EI), "retryLater"
      }
    }
  },
  43055: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);