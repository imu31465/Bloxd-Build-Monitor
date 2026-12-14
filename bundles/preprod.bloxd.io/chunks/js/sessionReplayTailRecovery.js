export const id = 72;
export const ids = [72];
export const modules = {
  40936: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      recoverReplayTails: () => jT
    });
    var dT = NT(40826),
      yT = NT(46),
      rT = NT(40809),
      xT = NT(40784),
      YT = NT(40824),
      GT = NT(1444);
    const oT = 35e3;
    async function VT(TT, wT, NT) {
      const dT = {
          token: TT.token,
          sequence: wT
        },
        yT = (0, GT.t)(oT),
        rT = void 0 === NT ? yT : (0, GT.j)([NT, yT]);
      let xT = !1;
      try {
        const wT = await fetch(TT.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(dT),
          signal: rT
        });
        if (503 === wT.status) {
          const {
            reason: TT
          } = await wT.json();
          xT = "release_retrying" === TT || "shutting_down" === TT
        }
        if (!wT.ok) throw new Error(`HTTP ${wT.status}`);
        const NT = await wT.json();
        return "stored" === NT.outcome ? NT.stored : null
      } catch (YT) {
        if (rT.aborted || xT) throw YT;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${wT}; uploading it from the journal.`, YT), null
      }
    }
    var hT = NT(40843),
      mT = NT(40896),
      WT = NT(6783),
      BT = NT(40933);
    var FT = NT(40852);
    async function RT(TT, wT, NT) {
      if (!TT.mayStartUpload()) return "retryLater";
      const {
        kind: dT,
        sequence: yT,
        contentType: rT
      } = NT;
      let xT;
      try {
        xT = await NT.bytes()
      } catch (YT) {
        return console.warn(`Session replay couldn't mux late ${dT} segment ${yT}; skipping it.`, YT), "refused"
      }
      try {
        const NT = TT.transportFor(wT),
          YT = await NT.requestPutUrl({
            uploadToken: wT.uploadToken,
            kind: dT,
            sequence: yT,
            contentType: rT,
            byteLength: xT.byteLength,
            late: !0
          });
        return "rejected" in YT ? (console.warn(`Session replay late ${dT} segment ${yT} refused: ${YT.reason}`), YT.retryable ? "retryLater" : "refused") : (await NT.put(YT.uploadUrl, xT, rT, YT.ifNoneMatch), "uploaded")
      } catch (YT) {
        return console.warn(`Session replay late ${dT} segment ${yT} upload failed; trying again later.`, YT), "retryLater"
      }
    }
    async function ST(TT, wT, NT) {
      var dT;
      const yT = TT.nowMs(),
        rT = (null !== (dT = NT.domSegments) && void 0 !== dT ? dT : []).filter((TT => TT.endMs <= yT));
      for (const xT of [...NT.videoSegments, ...NT.telemetrySegments, ...rT]) NT.endedAtMs = Math.max(NT.endedAtMs, xT.endMs);
      for (const xT of (0, FT.e)({
          uploadToken: wT.uploadToken,
          manifest: NT,
          creatorGrants: [],
          late: !0
        })) {
        const NT = await TT.postManifest(wT, xT);
        if ("uploaded" !== NT) return NT
      }
      return "uploaded"
    }
    var AT = NT(40944),
      DT = NT(40956),
      MT = NT(41014),
      uT = NT(41040),
      fT = NT(41021);
    class kT {
      constructor(TT, wT, NT, dT, yT) {
        this.frameDurationS = NT, this.onFragment = yT, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = wT, this.lastTimestampUs = wT;
        const rT = TT => {
          this.boxes.push(TT)
        };
        this.output = new AT.b({
          format: new DT.k({
            fastStart: "fragmented",
            minimumFragmentDuration: dT,
            onFtyp: rT,
            onMoov: rT,
            onMoof: rT,
            onMdat: TT => {
              rT(TT), this.fragmentDone()
            }
          }),
          target: new MT.h
        }), this.source = new uT.k(TT), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(TT, wT) {
        const NT = new Uint8Array(TT.byteLength);
        TT.copyTo(NT), this.addData(NT, TT.type, TT.timestamp, wT)
      }
      addData(TT, wT, NT, dT) {
        const yT = new fT.e(TT, wT, (NT - this.firstTimestampUs) / 1e6, this.frameDurationS),
          rT = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, NT), this.pending = this.pending.then((() => (this.addingTimestampUs = NT, this.source.add(yT, rT ? {
          decoderConfig: dT
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var TT;
        const wT = XT(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: wT,
          endUs: null !== (TT = this.addingTimestampUs) && void 0 !== TT ? TT : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function XT(TT) {
      const wT = new Uint8Array(TT.reduce(((TT, wT) => TT + wT.byteLength), 0));
      let NT = 0;
      for (const dT of TT) wT.set(dT, NT), NT += dT.byteLength;
      return wT
    }
    NT(40817);

    function UT(TT, wT, NT, dT) {
      const yT = TT / 1e3 + NT;
      return {
        startMs: yT,
        endMs: yT + wT / 1e3 + 1e3 / dT
      }
    }
    const lT = 2,
      bT = 18e5;

    function gT(TT, wT) {
      const NT = wT[wT.length - 1].timestampUs - TT.firstTimestampUs,
        {
          startMs: dT,
          endMs: yT
        } = UT(TT.firstTimestampUs, NT, TT.epochOffsetMs, TT.fps);
      return {
        startMs: Math.round(dT),
        endMs: Math.round(yT),
        width: TT.width,
        height: TT.height,
        codec: TT.codec
      }
    }
    async function eT(TT, wT) {
      const NT = [],
        dT = new kT(TT.containerCodec, TT.firstTimestampUs, 1 / TT.fps, lT, (TT => {
          let {
            bytes: wT
          } = TT;
          NT.push(wT)
        }));
      for (const yT of wT) dT.addData(yT.data, yT.key ? "key" : "delta", yT.timestampUs, TT.decoderConfig);
      return await dT.finish(), XT(NT).buffer
    }

    function LT(TT, wT, NT) {
      var dT;
      const yT = null === (dT = TT.videoProgress) || void 0 === dT ? void 0 : dT.find((TT => TT.segmentId === wT));
      return void 0 !== yT && (null === NT || yT.partsLanded > NT.partsLanded) ? yT : NT
    }
    const ET = 6e5;
    async function iT(TT, wT) {
      const NT = {
        recordingId: wT.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (TT.nowMs() > TT.lateUploadUntilMs(wT) - ET) return {
        ...NT,
        outcome: "expired"
      };
      const dT = new Set;
      let yT;
      try {
        yT = await async function(TT, wT, NT, dT) {
          const {
            partJoiner: yT
          } = wT;
          if (void 0 === yT) return NT;
          const rT = TT.nowMs() > wT.manifest.endedAtMs + bT,
            xT = new Map;
          for (const {
              header: GT,
              sequence: oT,
              progress: VT
            }
            of NT.video)
            if (null !== oT && null === LT(wT, GT.segmentId, VT)) {
              let wT;
              try {
                wT = await TT.releaseJoined(yT, oT)
              } catch (YT) {
                if (!rT) {
                  dT.add(GT.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${oT} in time; uploading it from the journal.`, YT), wT = null
              }
              null !== wT && xT.set(GT.segmentId, wT)
            } return {
            ...NT,
            joined: xT
          }
        }(TT, wT, await TT.store.read(wT), dT)
      } catch (uT) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${wT.recordingId}; trying again later.`, uT), {
          ...NT,
          outcome: "retryLater"
        }
      }
      const rT = [],
        xT = {
          ...wT.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...yT.dom.length + yT.domTails.length > 0 ? {
            domSegments: rT
          } : {}
        },
        YT = () => xT.videoSegments.length + xT.telemetrySegments.length + rT.length > 0,
        GT = function(TT, wT) {
          let NT = TT.video.reduce(((TT, wT) => {
            let {
              sequence: NT
            } = wT;
            return null === NT ? TT : Math.max(TT, NT + 1)
          }), wT.nextVideoSequence);
          return {
            segments: [...TT.video].sort(((TT, wT) => TT.header.segmentId - wT.header.segmentId)).map((dT => {
              var yT, rT, xT;
              let {
                header: YT,
                sequence: GT,
                progress: oT,
                chunks: VT
              } = dT;
              const hT = LT(wT, YT.segmentId, oT),
                mT = null === (yT = TT.joined) || void 0 === yT ? void 0 : yT.get(YT.segmentId),
                WT = null !== GT && void 0 !== mT ? {
                  sequence: GT,
                  ...mT.meta
                } : null !== GT && null !== hT ? {
                  sequence: GT,
                  ...hT.meta,
                  startMs: Math.round(hT.meta.startMs),
                  endMs: Math.round(hT.meta.endMs),
                  parts: hT.partsLanded
                } : null,
                BT = null !== (rT = null !== (xT = null === mT || void 0 === mT ? void 0 : mT.completeUntilUs) && void 0 !== xT ? xT : null === hT || void 0 === hT ? void 0 : hT.completeUntilUs) && void 0 !== rT ? rT : null,
                FT = function(TT) {
                  const wT = [...TT].sort(((TT, wT) => TT.index - wT.index)),
                    NT = [];
                  for (const dT of wT) {
                    if (0 === NT.length ? !dT.key : dT.index !== NT[0].index + NT.length) break;
                    NT.push(dT)
                  }
                  return NT
                }(null === BT ? VT : VT.filter((TT => TT.timestampUs >= BT))),
                RT = 0 === FT.length ? null : {
                  sequence: NT++,
                  header: {
                    ...YT,
                    firstTimestampUs: FT[0].timestampUs
                  },
                  chunks: FT
                };
              return {
                segmentId: YT.segmentId,
                landed: WT,
                tail: RT
              }
            })),
            nextSequence: NT
          }
        }(yT, wT),
        oT = function(TT, wT) {
          var NT;
          let dT = TT.dom.reduce(((TT, wT) => {
            let {
              sequence: NT
            } = wT;
            return Math.max(TT, NT + 1)
          }), null !== (NT = wT.nextDomSequence) && void 0 !== NT ? NT : 0);
          const yT = [...TT.domTails].sort(((TT, wT) => TT.chunkIndex - wT.chunkIndex || TT.fromChar - wT.fromChar)),
            rT = [];
          for (const xT of yT) {
            const TT = rT[rT.length - 1],
              wT = (null === TT || void 0 === TT ? void 0 : TT.chunkIndex) === xT.chunkIndex;
            xT.fromChar === (wT ? TT.text.length : 0) && (wT ? (TT.text += xT.text, TT.last = xT) : rT.push({
              chunkIndex: xT.chunkIndex,
              sequence: dT++,
              text: xT.text,
              last: xT
            }))
          }
          return {
            tails: rT,
            nextSequence: dT
          }
        }(yT, wT),
        VT = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let hT = !1;
      const mT = async () => {
        if (0 !== VT.timelineUuids.length) try {
          await TT.store.forgetSent(wT, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: VT.timelineUuids
          })
        } catch (uT) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${wT.recordingId} from its journal.`, uT)
        }
      }, WT = async yT => {
        let rT = !1;
        if (YT()) {
          const YT = await ST(TT, wT, xT);
          if ("retryLater" === yT && "uploaded" === YT) {
            rT = !0;
            try {
              var hT;
              const NT = oT.tails.find((TT => {
                  let {
                    chunkIndex: wT
                  } = TT;
                  return !VT.domTailChunks.includes(wT)
                })),
                dT = null !== (hT = null === NT || void 0 === NT ? void 0 : NT.sequence) && void 0 !== hT ? hT : oT.nextSequence;
              await TT.store.forgetSent({
                ...wT,
                nextVideoSequence: GT.nextSequence,
                nextDomSequence: dT
              }, VT)
            } catch (uT) {
              console.warn(`Session replay couldn't drop what it sent of ${wT.recordingId} from its journal.`, uT)
            }
          }
          if ("refused" === YT && dT.size > 0) return {
            ...NT,
            outcome: "refused"
          }
        }
        return "retryLater" !== yT || rT || await mT(), {
          ...NT,
          outcome: yT
        }
      };
      for (const {
          segmentId: BT,
          landed: ST,
          tail: fT
        }
        of GT.segments)
        if (!dT.has(BT)) {
          if (null !== ST && xT.videoSegments.push(ST), null !== fT) {
            const dT = await RT(TT, wT, {
              kind: "video",
              sequence: fT.sequence,
              contentType: "video/mp4",
              bytes: () => TT.mux(fT.header, fT.chunks)
            });
            if ("retryLater" === dT) return await WT(dT);
            "refused" === dT ? hT = !0 : (xT.videoSegments.push({
              sequence: fT.sequence,
              ...gT(fT.header, fT.chunks)
            }), NT.videoSegments++)
          }
          VT.videoSegmentIds.push(BT)
        } const FT = [...yT.telemetry].sort(((TT, wT) => TT.sequence - wT.sequence));
      for (const BT of FT) {
        const dT = BT.landed ? "uploaded" : await RT(TT, wT, {
          kind: "telemetry",
          sequence: BT.sequence,
          contentType: "application/octet-stream",
          bytes: async () => BT.bytes
        });
        if ("retryLater" === dT) return await WT(dT);
        VT.telemetrySequences.push(BT.sequence), "refused" !== dT ? (xT.telemetrySegments.push({
          sequence: BT.sequence,
          startMs: Math.round(BT.startMs),
          endMs: Math.round(BT.endMs)
        }), NT.telemetrySegments++) : hT = !0
      }
      const AT = [...yT.dom].sort(((TT, wT) => TT.sequence - wT.sequence));
      for (const {
          sequence: BT,
          chunk: ST,
          bytes: fT
        }
        of AT) {
        const dT = null === fT ? "uploaded" : await RT(TT, wT, {
          kind: "dom",
          sequence: BT,
          contentType: "application/octet-stream",
          bytes: async () => fT
        });
        if ("retryLater" === dT) return await WT(dT);
        VT.domSequences.push(BT), rT.push({
          sequence: BT,
          ...ST
        }), "uploaded" === dT && NT.domSegments++
      }
      for (const {
          chunkIndex: BT,
          sequence: ST,
          text: fT,
          last: kT
        }
        of oT.tails) {
        let dT;
        const yT = await RT(TT, wT, {
          kind: "dom",
          sequence: ST,
          contentType: "application/octet-stream",
          bytes: async () => (dT = await TT.packDom(fT), dT.bytes.buffer)
        });
        if ("retryLater" === yT) return await WT(yT);
        if (VT.domTailChunks.push(BT), "refused" === yT) {
          hT = !0;
          continue
        }
        const {
          bytes: xT,
          inflatedBytes: YT
        } = dT, {
          startMs: GT,
          endMs: oT,
          summary: mT
        } = kT;
        rT.push({
          sequence: ST,
          startMs: GT,
          endMs: oT,
          byteLength: xT.byteLength,
          summary: {
            ...mT,
            size: YT
          }
        }), NT.domSegments++
      }
      const DT = await async function(TT, wT, NT, dT) {
        var yT;
        const rT = null === (yT = wT.endpoints) || void 0 === yT ? void 0 : yT.timeline;
        let xT = 0;
        if (void 0 === rT || 0 === NT.timeline.length) return {
          outcome: "done",
          sentEvents: xT
        };
        const YT = [...NT.timeline].sort(((TT, wT) => TT.event.timestampMs - wT.event.timestampMs)).map((TT => {
            let {
              event: wT
            } = TT;
            return wT
          })),
          GT = (0, BT.l)(wT.uploadToken, YT, rT, TT.nowMs());
        for (const [oT, VT] of GT.entries()) {
          if (!TT.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: xT
          };
          const wT = await TT.postTimeline(rT.url, {
            ...VT,
            sentAtMs: TT.nowMs()
          });
          if ("retryLater" === wT) return {
            outcome: wT,
            sentEvents: xT
          };
          if ("refused" === wT) {
            for (const {
                uuid: TT
              }
              of GT.slice(oT).flatMap((TT => TT.events))) dT.timelineUuids.push(TT);
            return {
              outcome: "done",
              sentEvents: xT
            }
          }
          for (const {
              uuid: TT
            }
            of VT.events) dT.timelineUuids.push(TT);
          "uploaded" === wT && (xT += VT.events.length)
        }
        return {
          outcome: "done",
          sentEvents: xT
        }
      }(TT, wT, yT, VT);
      if (NT.timelineEvents = DT.sentEvents, dT.size > 0 || "retryLater" === DT.outcome) return await WT("retryLater");
      if (!YT()) return hT ? {
        ...NT,
        outcome: "refused"
      } : DT.sentEvents > 0 ? {
        ...NT,
        outcome: "uploaded"
      } : NT;
      const MT = await ST(TT, wT, xT);
      return "retryLater" === MT && await mT(), {
        ...NT,
        outcome: MT
      }
    }
    var cT = NT(40858),
      KT = NT(40870);
    async function jT() {
      const TT = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!mT.c.supported || void 0 === TT) return;
      const wT = new mT.c,
        NT = new cT.b,
        GT = new rT.d,
        oT = await async function(TT) {
          const wT = [];
          for (const dT of await TT.store.listRecordings()) {
            let yT = {
              recordingId: dT.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await TT.withLock(dT.recordingId, (async () => {
                const wT = (await TT.store.listRecordings()).find((TT => {
                  let {
                    recordingId: wT
                  } = TT;
                  return wT === dT.recordingId
                }));
                if (void 0 !== wT) {
                  try {
                    yT = await iT(TT, wT)
                  } catch (NT) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${dT.recordingId}; forgetting it.`, NT), yT = {
                      ...yT,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== yT.outcome && await TT.store.deleteRecording(dT.recordingId)
                } else yT = {
                  ...yT,
                  outcome: "nothing"
                }
              }))
            } catch (NT) {
              console.warn(`Session replay couldn't forget ${dT.recordingId}'s journal.`, NT)
            }
            wT.push(yT)
          }
          return wT
        }({
          store: wT,
          transportFor: TT => {
            var wT;
            return new KT.e((null !== (wT = TT.endpoints) && void 0 !== wT ? wT : (0, YT.e)()).segmentUploadUrl, {
              relay: NT.for(TT)
            })
          },
          postManifest: (TT, wT) => {
            var NT;
            return (0, hT.e)((null !== (NT = TT.endpoints) && void 0 !== NT ? NT : (0, YT.e)()).manifestUrl, wT)
          },
          withLock: async (wT, NT) => {
            await TT.request((0, WT.y)(wT), {
              ifAvailable: !0
            }, (async TT => {
              null !== TT && await NT()
            }))
          },
          postTimeline: BT.e,
          mux: eT,
          packDom: TT => GT.pack(TT).catch((() => (0, xT.c)(TT))),
          releaseJoined: VT,
          nowMs: Date.now,
          lateUploadUntilMs: TT => {
            var wT;
            return null !== (wT = TT.lateUploadUntilMs) && void 0 !== wT ? wT : TT.expiresAtMs + dT.d
          },
          mayStartUpload: () => !0
        }).finally((() => {
          GT.close()
        }));
      for (const dT of oT) "live" !== dT.outcome && console.info(`Session replay: ${dT.outcome} what an earlier page load left of ${dT.recordingId} (${dT.videoSegments} video, ${dT.telemetrySegments} telemetry, ${dT.domSegments} page recording, ${dT.timelineEvents} timeline events).`);
      0 === (await wT.listRecordings()).length && yT.i.removeItem(WT.n)
    }
  },
  40933: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT,
      i: () => YT,
      l: () => xT
    });
    var dT = NT(40841),
      yT = NT(1444);
    const rT = 3e4;

    function xT(TT, wT, NT, yT) {
      const rT = (0, dT.k)(JSON.stringify({
          uploadToken: TT,
          sentAtMs: yT,
          events: []
        })),
        xT = [];
      let YT = [],
        GT = rT;
      for (const oT of wT) {
        const wT = (0, dT.k)(JSON.stringify(oT)) + 1;
        YT.length > 0 && (YT.length >= NT.maxEvents || GT + wT > NT.maxBodyBytes) && (xT.push({
          uploadToken: TT,
          sentAtMs: yT,
          events: YT
        }), YT = [], GT = rT), YT.push(oT), GT += wT
      }
      return YT.length > 0 && xT.push({
        uploadToken: TT,
        sentAtMs: yT,
        events: YT
      }), xT
    }
    async function YT(TT) {
      if (!TT.ok) return {
        outcome: 408 === TT.status || 429 === TT.status || TT.status >= 500 ? "retryLater" : "dropped"
      };
      const wT = await TT.json();
      return "rejected" in wT ? {
        outcome: wT.retryable ? "retryLater" : "refused",
        reason: wT.reason
      } : {
        outcome: "sent"
      }
    }
    async function GT(TT, wT, NT) {
      const dT = (0, yT.t)(rT);
      try {
        const rT = await fetch(TT, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(wT),
            signal: void 0 === NT ? dT : (0, yT.j)([dT, NT])
          }),
          {
            outcome: xT,
            reason: GT
          } = await YT(rT);
        return "refused" === xT || "dropped" === xT ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==GT&&void 0!==GT?GT:rT.status}`), xT) : "sent" === xT ? "uploaded" : "retryLater"
      } catch (xT) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", xT), "retryLater"
      }
    }
  },
  41016: () => {}
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);