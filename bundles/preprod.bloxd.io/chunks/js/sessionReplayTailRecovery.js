export const id = 75;
export const ids = [75];
export const modules = {
  42620: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      recoverReplayTails: () => YD
    });
    var kD = FD(42525),
      sD = FD(27),
      UD = FD(42511),
      xD = FD(42486),
      dD = FD(42521),
      uD = FD(1473);
    const pD = 35e3;
    async function zD(DD, JD, FD) {
      const kD = {
          token: DD.token,
          sequence: JD
        },
        sD = (0, uD.t)(pD),
        UD = void 0 === FD ? sD : (0, uD.k)([FD, sD]);
      let xD = !1;
      try {
        const JD = await fetch(DD.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(kD),
          signal: UD
        });
        if (503 === JD.status) {
          const {
            reason: DD
          } = await JD.json();
          xD = "release_retrying" === DD || "shutting_down" === DD
        }
        if (!JD.ok) throw new Error(`HTTP ${JD.status}`);
        const FD = await JD.json();
        return "stored" === FD.outcome ? FD.stored : null
      } catch (dD) {
        if (UD.aborted || xD) throw dD;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${JD}; uploading it from the journal.`, dD), null
      }
    }
    var jD = FD(42544),
      tD = FD(42601),
      eD = FD(7014),
      yD = FD(42617);
    var hD = FD(42553);
    async function rD(DD, JD, FD) {
      if (!DD.mayStartUpload()) return "retryLater";
      const {
        kind: kD,
        sequence: sD,
        contentType: UD
      } = FD;
      let xD;
      try {
        xD = await FD.bytes()
      } catch (dD) {
        return console.warn(`Session replay couldn't mux late ${kD} segment ${sD}; skipping it.`, dD), "refused"
      }
      try {
        const FD = DD.transportFor(JD),
          dD = await FD.requestPutUrl({
            uploadToken: JD.uploadToken,
            kind: kD,
            sequence: sD,
            contentType: UD,
            byteLength: xD.byteLength,
            late: !0
          });
        return "rejected" in dD ? (console.warn(`Session replay late ${kD} segment ${sD} refused: ${dD.reason}`), dD.retryable ? "retryLater" : "refused") : (await FD.put(dD.uploadUrl, xD, UD, dD.ifNoneMatch), "uploaded")
      } catch (dD) {
        return console.warn(`Session replay late ${kD} segment ${sD} upload failed; trying again later.`, dD), "retryLater"
      }
    }
    async function GD(DD, JD, FD) {
      var kD;
      const sD = DD.nowMs(),
        UD = (null !== (kD = FD.domSegments) && void 0 !== kD ? kD : []).filter((DD => DD.endMs <= sD));
      for (const xD of [...FD.videoSegments, ...FD.telemetrySegments, ...UD]) FD.endedAtMs = Math.max(FD.endedAtMs, xD.endMs);
      for (const xD of (0, hD.f)({
          uploadToken: JD.uploadToken,
          manifest: FD,
          creatorGrants: [],
          late: !0
        })) {
        const FD = await DD.postManifest(JD, xD);
        if ("uploaded" !== FD) return FD
      }
      return "uploaded"
    }
    var BD = FD(42627),
      LD = FD(42639),
      SD = FD(42699),
      fD = FD(42727),
      nD = FD(42714);
    class qD {
      constructor(DD, JD, FD, kD, sD) {
        this.frameDurationS = FD, this.onFragment = sD, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = JD, this.lastTimestampUs = JD;
        const UD = DD => {
          this.boxes.push(DD)
        };
        this.output = new BD.c({
          format: new LD.h({
            fastStart: "fragmented",
            minimumFragmentDuration: kD,
            onFtyp: UD,
            onMoov: UD,
            onMoof: UD,
            onMdat: DD => {
              UD(DD), this.fragmentDone()
            }
          }),
          target: new SD.e
        }), this.source = new fD.l(DD), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(DD, JD) {
        const FD = new Uint8Array(DD.byteLength);
        DD.copyTo(FD), this.addData(FD, DD.type, DD.timestamp, JD)
      }
      addData(DD, JD, FD, kD) {
        const sD = new nD.e(DD, JD, (FD - this.firstTimestampUs) / 1e6, this.frameDurationS),
          UD = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, FD), this.pending = this.pending.then((() => (this.addingTimestampUs = FD, this.source.add(sD, UD ? {
          decoderConfig: kD
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var DD;
        const JD = ID(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: JD,
          endUs: null !== (DD = this.addingTimestampUs) && void 0 !== DD ? DD : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function ID(DD) {
      const JD = new Uint8Array(DD.reduce(((DD, JD) => DD + JD.byteLength), 0));
      let FD = 0;
      for (const kD of DD) JD.set(kD, FD), FD += kD.byteLength;
      return JD
    }
    FD(42517);

    function cD(DD, JD, FD, kD) {
      const sD = DD / 1e3 + FD;
      return {
        startMs: sD,
        endMs: sD + JD / 1e3 + 1e3 / kD
      }
    }
    const CD = 2,
      ZD = 18e5;

    function VD(DD, JD) {
      const FD = JD[JD.length - 1].timestampUs - DD.firstTimestampUs,
        {
          startMs: kD,
          endMs: sD
        } = cD(DD.firstTimestampUs, FD, DD.epochOffsetMs, DD.fps);
      return {
        startMs: Math.round(kD),
        endMs: Math.round(sD),
        width: DD.width,
        height: DD.height,
        codec: DD.codec
      }
    }
    async function bD(DD, JD) {
      const FD = [],
        kD = new qD(DD.containerCodec, DD.firstTimestampUs, 1 / DD.fps, CD, (DD => {
          let {
            bytes: JD
          } = DD;
          FD.push(JD)
        }));
      for (const sD of JD) kD.addData(sD.data, sD.key ? "key" : "delta", sD.timestampUs, DD.decoderConfig);
      return await kD.finish(), ID(FD).buffer
    }

    function TD(DD, JD, FD) {
      var kD;
      const sD = null === (kD = DD.videoProgress) || void 0 === kD ? void 0 : kD.find((DD => DD.segmentId === JD));
      return void 0 !== sD && (null === FD || sD.partsLanded > FD.partsLanded) ? sD : FD
    }
    const iD = 6e5;
    async function mD(DD, JD) {
      const FD = {
        recordingId: JD.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (DD.nowMs() > DD.lateUploadUntilMs(JD) - iD) return {
        ...FD,
        outcome: "expired"
      };
      const kD = new Set;
      let sD;
      try {
        sD = await async function(DD, JD, FD, kD) {
          const {
            partJoiner: sD
          } = JD;
          if (void 0 === sD) return FD;
          const UD = DD.nowMs() > JD.manifest.endedAtMs + ZD,
            xD = new Map;
          for (const {
              header: uD,
              sequence: pD,
              progress: zD
            }
            of FD.video)
            if (null !== pD && null === TD(JD, uD.segmentId, zD)) {
              let JD;
              try {
                JD = await DD.releaseJoined(sD, pD)
              } catch (dD) {
                if (!UD) {
                  kD.add(uD.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${pD} in time; uploading it from the journal.`, dD), JD = null
              }
              null !== JD && xD.set(uD.segmentId, JD)
            } return {
            ...FD,
            joined: xD
          }
        }(DD, JD, await DD.store.read(JD), kD)
      } catch (fD) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${JD.recordingId}; trying again later.`, fD), {
          ...FD,
          outcome: "retryLater"
        }
      }
      const UD = [],
        xD = {
          ...JD.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...sD.dom.length + sD.domTails.length > 0 ? {
            domSegments: UD
          } : {}
        },
        dD = () => xD.videoSegments.length + xD.telemetrySegments.length + UD.length > 0,
        uD = function(DD, JD) {
          let FD = DD.video.reduce(((DD, JD) => {
            let {
              sequence: FD
            } = JD;
            return null === FD ? DD : Math.max(DD, FD + 1)
          }), JD.nextVideoSequence);
          return {
            segments: [...DD.video].sort(((DD, JD) => DD.header.segmentId - JD.header.segmentId)).map((kD => {
              var sD, UD, xD;
              let {
                header: dD,
                sequence: uD,
                progress: pD,
                chunks: zD
              } = kD;
              const jD = TD(JD, dD.segmentId, pD),
                tD = null === (sD = DD.joined) || void 0 === sD ? void 0 : sD.get(dD.segmentId),
                eD = null !== uD && void 0 !== tD ? {
                  sequence: uD,
                  ...tD.meta
                } : null !== uD && null !== jD ? {
                  sequence: uD,
                  ...jD.meta,
                  startMs: Math.round(jD.meta.startMs),
                  endMs: Math.round(jD.meta.endMs),
                  parts: jD.partsLanded
                } : null,
                yD = null !== (UD = null !== (xD = null === tD || void 0 === tD ? void 0 : tD.completeUntilUs) && void 0 !== xD ? xD : null === jD || void 0 === jD ? void 0 : jD.completeUntilUs) && void 0 !== UD ? UD : null,
                hD = function(DD) {
                  const JD = [...DD].sort(((DD, JD) => DD.index - JD.index)),
                    FD = [];
                  for (const kD of JD) {
                    if (0 === FD.length ? !kD.key : kD.index !== FD[0].index + FD.length) break;
                    FD.push(kD)
                  }
                  return FD
                }(null === yD ? zD : zD.filter((DD => DD.timestampUs >= yD))),
                rD = 0 === hD.length ? null : {
                  sequence: FD++,
                  header: {
                    ...dD,
                    firstTimestampUs: hD[0].timestampUs
                  },
                  chunks: hD
                };
              return {
                segmentId: dD.segmentId,
                landed: eD,
                tail: rD
              }
            })),
            nextSequence: FD
          }
        }(sD, JD),
        pD = function(DD, JD) {
          var FD;
          let kD = DD.dom.reduce(((DD, JD) => {
            let {
              sequence: FD
            } = JD;
            return Math.max(DD, FD + 1)
          }), null !== (FD = JD.nextDomSequence) && void 0 !== FD ? FD : 0);
          const sD = [...DD.domTails].sort(((DD, JD) => DD.chunkIndex - JD.chunkIndex || DD.fromChar - JD.fromChar)),
            UD = [];
          for (const xD of sD) {
            const DD = UD[UD.length - 1],
              JD = (null === DD || void 0 === DD ? void 0 : DD.chunkIndex) === xD.chunkIndex;
            xD.fromChar === (JD ? DD.text.length : 0) && (JD ? (DD.text += xD.text, DD.last = xD) : UD.push({
              chunkIndex: xD.chunkIndex,
              sequence: kD++,
              text: xD.text,
              last: xD
            }))
          }
          return {
            tails: UD,
            nextSequence: kD
          }
        }(sD, JD),
        zD = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let jD = !1;
      const tD = async () => {
        if (0 !== zD.timelineUuids.length) try {
          await DD.store.forgetSent(JD, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: zD.timelineUuids
          })
        } catch (fD) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${JD.recordingId} from its journal.`, fD)
        }
      }, eD = async sD => {
        let UD = !1;
        if (dD()) {
          const dD = await GD(DD, JD, xD);
          if ("retryLater" === sD && "uploaded" === dD) {
            UD = !0;
            try {
              var jD;
              const FD = pD.tails.find((DD => {
                  let {
                    chunkIndex: JD
                  } = DD;
                  return !zD.domTailChunks.includes(JD)
                })),
                kD = null !== (jD = null === FD || void 0 === FD ? void 0 : FD.sequence) && void 0 !== jD ? jD : pD.nextSequence;
              await DD.store.forgetSent({
                ...JD,
                nextVideoSequence: uD.nextSequence,
                nextDomSequence: kD
              }, zD)
            } catch (fD) {
              console.warn(`Session replay couldn't drop what it sent of ${JD.recordingId} from its journal.`, fD)
            }
          }
          if ("refused" === dD && kD.size > 0) return {
            ...FD,
            outcome: "refused"
          }
        }
        return "retryLater" !== sD || UD || await tD(), {
          ...FD,
          outcome: sD
        }
      };
      for (const {
          segmentId: yD,
          landed: GD,
          tail: nD
        }
        of uD.segments)
        if (!kD.has(yD)) {
          if (null !== GD && xD.videoSegments.push(GD), null !== nD) {
            const kD = await rD(DD, JD, {
              kind: "video",
              sequence: nD.sequence,
              contentType: "video/mp4",
              bytes: () => DD.mux(nD.header, nD.chunks)
            });
            if ("retryLater" === kD) return await eD(kD);
            "refused" === kD ? jD = !0 : (xD.videoSegments.push({
              sequence: nD.sequence,
              ...VD(nD.header, nD.chunks)
            }), FD.videoSegments++)
          }
          zD.videoSegmentIds.push(yD)
        } const hD = [...sD.telemetry].sort(((DD, JD) => DD.sequence - JD.sequence));
      for (const yD of hD) {
        const kD = yD.landed ? "uploaded" : await rD(DD, JD, {
          kind: "telemetry",
          sequence: yD.sequence,
          contentType: "application/octet-stream",
          bytes: async () => yD.bytes
        });
        if ("retryLater" === kD) return await eD(kD);
        zD.telemetrySequences.push(yD.sequence), "refused" !== kD ? (xD.telemetrySegments.push({
          sequence: yD.sequence,
          startMs: Math.round(yD.startMs),
          endMs: Math.round(yD.endMs)
        }), FD.telemetrySegments++) : jD = !0
      }
      const BD = [...sD.dom].sort(((DD, JD) => DD.sequence - JD.sequence));
      for (const {
          sequence: yD,
          chunk: GD,
          bytes: nD
        }
        of BD) {
        const kD = null === nD ? "uploaded" : await rD(DD, JD, {
          kind: "dom",
          sequence: yD,
          contentType: "application/octet-stream",
          bytes: async () => nD
        });
        if ("retryLater" === kD) return await eD(kD);
        zD.domSequences.push(yD), UD.push({
          sequence: yD,
          ...GD
        }), "uploaded" === kD && FD.domSegments++
      }
      for (const {
          chunkIndex: yD,
          sequence: GD,
          text: nD,
          last: qD
        }
        of pD.tails) {
        let kD;
        const sD = await rD(DD, JD, {
          kind: "dom",
          sequence: GD,
          contentType: "application/octet-stream",
          bytes: async () => (kD = await DD.packDom(nD), kD.bytes.buffer)
        });
        if ("retryLater" === sD) return await eD(sD);
        if (zD.domTailChunks.push(yD), "refused" === sD) {
          jD = !0;
          continue
        }
        const {
          bytes: xD,
          inflatedBytes: dD
        } = kD, {
          startMs: uD,
          endMs: pD,
          summary: tD
        } = qD;
        UD.push({
          sequence: GD,
          startMs: uD,
          endMs: pD,
          byteLength: xD.byteLength,
          summary: {
            ...tD,
            size: dD
          }
        }), FD.domSegments++
      }
      const LD = await async function(DD, JD, FD, kD) {
        var sD;
        const UD = null === (sD = JD.endpoints) || void 0 === sD ? void 0 : sD.timeline;
        let xD = 0;
        if (void 0 === UD || 0 === FD.timeline.length) return {
          outcome: "done",
          sentEvents: xD
        };
        const dD = [...FD.timeline].sort(((DD, JD) => DD.event.timestampMs - JD.event.timestampMs)).map((DD => {
            let {
              event: JD
            } = DD;
            return JD
          })),
          uD = (0, yD.k)(JD.uploadToken, dD, UD, DD.nowMs());
        for (const [pD, zD] of uD.entries()) {
          if (!DD.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: xD
          };
          const JD = await DD.postTimeline(UD.url, {
            ...zD,
            sentAtMs: DD.nowMs()
          });
          if ("retryLater" === JD) return {
            outcome: JD,
            sentEvents: xD
          };
          if ("refused" === JD) {
            for (const {
                uuid: DD
              }
              of uD.slice(pD).flatMap((DD => DD.events))) kD.timelineUuids.push(DD);
            return {
              outcome: "done",
              sentEvents: xD
            }
          }
          for (const {
              uuid: DD
            }
            of zD.events) kD.timelineUuids.push(DD);
          "uploaded" === JD && (xD += zD.events.length)
        }
        return {
          outcome: "done",
          sentEvents: xD
        }
      }(DD, JD, sD, zD);
      if (FD.timelineEvents = LD.sentEvents, kD.size > 0 || "retryLater" === LD.outcome) return await eD("retryLater");
      if (!dD()) return jD ? {
        ...FD,
        outcome: "refused"
      } : LD.sentEvents > 0 ? {
        ...FD,
        outcome: "uploaded"
      } : FD;
      const SD = await GD(DD, JD, xD);
      return "retryLater" === SD && await tD(), {
        ...FD,
        outcome: SD
      }
    }
    var KD = FD(42561),
      ED = FD(42576);
    async function YD() {
      const DD = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!tD.d.supported || void 0 === DD) return;
      const JD = new tD.d,
        FD = new KD.e,
        uD = new UD.b,
        pD = await async function(DD) {
          const JD = [];
          for (const kD of await DD.store.listRecordings()) {
            let sD = {
              recordingId: kD.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await DD.withLock(kD.recordingId, (async () => {
                const JD = (await DD.store.listRecordings()).find((DD => {
                  let {
                    recordingId: JD
                  } = DD;
                  return JD === kD.recordingId
                }));
                if (void 0 !== JD) {
                  try {
                    sD = await mD(DD, JD)
                  } catch (FD) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${kD.recordingId}; forgetting it.`, FD), sD = {
                      ...sD,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== sD.outcome && await DD.store.deleteRecording(kD.recordingId)
                } else sD = {
                  ...sD,
                  outcome: "nothing"
                }
              }))
            } catch (FD) {
              console.warn(`Session replay couldn't forget ${kD.recordingId}'s journal.`, FD)
            }
            JD.push(sD)
          }
          return JD
        }({
          store: JD,
          transportFor: DD => {
            var JD;
            return new ED.c((null !== (JD = DD.endpoints) && void 0 !== JD ? JD : (0, dD.d)()).segmentUploadUrl, {
              relay: FD.for(DD)
            })
          },
          postManifest: (DD, JD) => {
            var FD;
            return (0, jD.c)((null !== (FD = DD.endpoints) && void 0 !== FD ? FD : (0, dD.d)()).manifestUrl, JD)
          },
          withLock: async (JD, FD) => {
            await DD.request((0, eD.q)(JD), {
              ifAvailable: !0
            }, (async DD => {
              null !== DD && await FD()
            }))
          },
          postTimeline: yD.c,
          mux: bD,
          packDom: DD => uD.pack(DD).catch((() => (0, xD.e)(DD))),
          releaseJoined: zD,
          nowMs: Date.now,
          lateUploadUntilMs: DD => {
            var JD;
            return null !== (JD = DD.lateUploadUntilMs) && void 0 !== JD ? JD : DD.expiresAtMs + kD.f
          },
          mayStartUpload: () => !0
        }).finally((() => {
          uD.close()
        }));
      for (const kD of pD) "live" !== kD.outcome && console.info(`Session replay: ${kD.outcome} what an earlier page load left of ${kD.recordingId} (${kD.videoSegments} video, ${kD.telemetrySegments} telemetry, ${kD.domSegments} page recording, ${kD.timelineEvents} timeline events).`);
      0 === (await JD.listRecordings()).length && sD.h.removeItem(eD.n)
    }
  },
  42617: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => uD,
      g: () => dD,
      k: () => xD
    });
    var kD = FD(42542),
      sD = FD(1473);
    const UD = 3e4;

    function xD(DD, JD, FD, sD) {
      const UD = (0, kD.f)(JSON.stringify({
          uploadToken: DD,
          sentAtMs: sD,
          events: []
        })),
        xD = [];
      let dD = [],
        uD = UD;
      for (const pD of JD) {
        const JD = (0, kD.f)(JSON.stringify(pD)) + 1;
        dD.length > 0 && (dD.length >= FD.maxEvents || uD + JD > FD.maxBodyBytes) && (xD.push({
          uploadToken: DD,
          sentAtMs: sD,
          events: dD
        }), dD = [], uD = UD), dD.push(pD), uD += JD
      }
      return dD.length > 0 && xD.push({
        uploadToken: DD,
        sentAtMs: sD,
        events: dD
      }), xD
    }
    async function dD(DD) {
      if (!DD.ok) return {
        outcome: 408 === DD.status || 429 === DD.status || DD.status >= 500 ? "retryLater" : "dropped"
      };
      const JD = await DD.json();
      return "rejected" in JD ? {
        outcome: JD.retryable ? "retryLater" : "refused",
        reason: JD.reason
      } : {
        outcome: "sent"
      }
    }
    async function uD(DD, JD, FD) {
      const kD = (0, sD.t)(UD);
      try {
        const UD = await fetch(DD, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(JD),
            signal: void 0 === FD ? kD : (0, sD.k)([kD, FD])
          }),
          {
            outcome: xD,
            reason: uD
          } = await dD(UD);
        return "refused" === xD || "dropped" === xD ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==uD&&void 0!==uD?uD:UD.status}`), xD) : "sent" === xD ? "uploaded" : "retryLater"
      } catch (xD) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", xD), "retryLater"
      }
    }
  },
  42705: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);