export const id = 77;
export const ids = [77];
export const modules = {
  42945: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      recoverReplayTails: () => GU
    });
    var nU = eU(42848),
      FU = eU(32),
      OU = eU(42832),
      pU = eU(42816),
      KU = eU(42843),
      TU = eU(1560);
    const wU = 35e3;
    async function qU(UU, jU, eU) {
      const nU = {
          token: UU.token,
          sequence: jU
        },
        FU = (0, TU.x)(wU),
        OU = void 0 === eU ? FU : (0, TU.p)([eU, FU]);
      let pU = !1;
      try {
        const jU = await fetch(UU.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(nU),
          signal: OU
        });
        if (503 === jU.status) {
          const {
            reason: UU
          } = await jU.json();
          pU = "release_retrying" === UU || "shutting_down" === UU
        }
        if (!jU.ok) throw new Error(`HTTP ${jU.status}`);
        const eU = await jU.json();
        return "stored" === eU.outcome ? eU.stored : null
      } catch (KU) {
        if (OU.aborted || pU) throw KU;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${jU}; uploading it from the journal.`, KU), null
      }
    }
    var uU = eU(42862),
      AU = eU(42915),
      lU = eU(7448),
      JU = eU(42938);
    var WU = eU(42865);
    async function aU(UU, jU, eU) {
      if (!UU.mayStartUpload()) return "retryLater";
      const {
        kind: nU,
        sequence: FU,
        contentType: OU
      } = eU;
      let pU;
      try {
        pU = await eU.bytes()
      } catch (KU) {
        return console.warn(`Session replay couldn't mux late ${nU} segment ${FU}; skipping it.`, KU), "refused"
      }
      try {
        const eU = UU.transportFor(jU),
          KU = await eU.requestPutUrl({
            uploadToken: jU.uploadToken,
            kind: nU,
            sequence: FU,
            contentType: OU,
            byteLength: pU.byteLength,
            late: !0
          });
        return "rejected" in KU ? (console.warn(`Session replay late ${nU} segment ${FU} refused: ${KU.reason}`), KU.retryable ? "retryLater" : "refused") : (await eU.put(KU.uploadUrl, pU, OU, KU.ifNoneMatch), "uploaded")
      } catch (KU) {
        return console.warn(`Session replay late ${nU} segment ${FU} upload failed; trying again later.`, KU), "retryLater"
      }
    }
    async function zU(UU, jU, eU) {
      var nU;
      const FU = UU.nowMs(),
        OU = (null !== (nU = eU.domSegments) && void 0 !== nU ? nU : []).filter((UU => UU.endMs <= FU));
      for (const pU of [...eU.videoSegments, ...eU.telemetrySegments, ...OU]) eU.endedAtMs = Math.max(eU.endedAtMs, pU.endMs);
      for (const pU of (0, WU.e)({
          uploadToken: jU.uploadToken,
          manifest: eU,
          creatorGrants: [],
          late: !0
        })) {
        const eU = await UU.postManifest(jU, pU);
        if ("uploaded" !== eU) return eU
      }
      return "uploaded"
    }
    var fU = eU(42954),
      tU = eU(42970),
      HU = eU(43027),
      DU = eU(43060),
      RU = eU(43042);
    class LU {
      constructor(UU, jU, eU, nU, FU) {
        this.frameDurationS = eU, this.onFragment = FU, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = jU, this.lastTimestampUs = jU;
        const OU = UU => {
          this.boxes.push(UU)
        };
        this.output = new fU.c({
          format: new tU.g({
            fastStart: "fragmented",
            minimumFragmentDuration: nU,
            onFtyp: OU,
            onMoov: OU,
            onMoof: OU,
            onMdat: UU => {
              OU(UU), this.fragmentDone()
            }
          }),
          target: new HU.d
        }), this.source = new DU.e(UU), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(UU, jU) {
        const eU = new Uint8Array(UU.byteLength);
        UU.copyTo(eU), this.addData(eU, UU.type, UU.timestamp, jU)
      }
      addData(UU, jU, eU, nU) {
        const FU = new RU.e(UU, jU, (eU - this.firstTimestampUs) / 1e6, this.frameDurationS),
          OU = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, eU), this.pending = this.pending.then((() => (this.addingTimestampUs = eU, this.source.add(FU, OU ? {
          decoderConfig: nU
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var UU;
        const jU = SU(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: jU,
          endUs: null !== (UU = this.addingTimestampUs) && void 0 !== UU ? UU : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function SU(UU) {
      const jU = new Uint8Array(UU.reduce(((UU, jU) => UU + jU.byteLength), 0));
      let eU = 0;
      for (const nU of UU) jU.set(nU, eU), eU += nU.byteLength;
      return jU
    }
    eU(42839);

    function cU(UU, jU, eU, nU) {
      const FU = UU / 1e3 + eU;
      return {
        startMs: FU,
        endMs: FU + jU / 1e3 + 1e3 / nU
      }
    }
    const NU = 2,
      XU = 18e5;

    function oU(UU, jU) {
      const eU = jU[jU.length - 1].timestampUs - UU.firstTimestampUs,
        {
          startMs: nU,
          endMs: FU
        } = cU(UU.firstTimestampUs, eU, UU.epochOffsetMs, UU.fps);
      return {
        startMs: Math.round(nU),
        endMs: Math.round(FU),
        width: UU.width,
        height: UU.height,
        codec: UU.codec
      }
    }
    async function EU(UU, jU) {
      const eU = [],
        nU = new LU(UU.containerCodec, UU.firstTimestampUs, 1 / UU.fps, NU, (UU => {
          let {
            bytes: jU
          } = UU;
          eU.push(jU)
        }));
      for (const FU of jU) nU.addData(FU.data, FU.key ? "key" : "delta", FU.timestampUs, UU.decoderConfig);
      return await nU.finish(), SU(eU).buffer
    }

    function BU(UU, jU, eU) {
      var nU;
      const FU = null === (nU = UU.videoProgress) || void 0 === nU ? void 0 : nU.find((UU => UU.segmentId === jU));
      return void 0 !== FU && (null === eU || FU.partsLanded > eU.partsLanded) ? FU : eU
    }
    const ZU = 6e5;
    async function rU(UU, jU) {
      const eU = {
        recordingId: jU.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (UU.nowMs() > UU.lateUploadUntilMs(jU) - ZU) return {
        ...eU,
        outcome: "expired"
      };
      const nU = new Set;
      let FU;
      try {
        FU = await async function(UU, jU, eU, nU) {
          const {
            partJoiner: FU
          } = jU;
          if (void 0 === FU) return eU;
          const OU = UU.nowMs() > jU.manifest.endedAtMs + XU,
            pU = new Map;
          for (const {
              header: TU,
              sequence: wU,
              progress: qU
            }
            of eU.video)
            if (null !== wU && null === BU(jU, TU.segmentId, qU)) {
              let jU;
              try {
                jU = await UU.releaseJoined(FU, wU)
              } catch (KU) {
                if (!OU) {
                  nU.add(TU.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${wU} in time; uploading it from the journal.`, KU), jU = null
              }
              null !== jU && pU.set(TU.segmentId, jU)
            } return {
            ...eU,
            joined: pU
          }
        }(UU, jU, await UU.store.read(jU), nU)
      } catch (DU) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${jU.recordingId}; trying again later.`, DU), {
          ...eU,
          outcome: "retryLater"
        }
      }
      const OU = [],
        pU = {
          ...jU.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...FU.dom.length + FU.domTails.length > 0 ? {
            domSegments: OU
          } : {}
        },
        KU = () => pU.videoSegments.length + pU.telemetrySegments.length + OU.length > 0,
        TU = function(UU, jU) {
          let eU = UU.video.reduce(((UU, jU) => {
            let {
              sequence: eU
            } = jU;
            return null === eU ? UU : Math.max(UU, eU + 1)
          }), jU.nextVideoSequence);
          return {
            segments: [...UU.video].sort(((UU, jU) => UU.header.segmentId - jU.header.segmentId)).map((nU => {
              var FU, OU, pU;
              let {
                header: KU,
                sequence: TU,
                progress: wU,
                chunks: qU
              } = nU;
              const uU = BU(jU, KU.segmentId, wU),
                AU = null === (FU = UU.joined) || void 0 === FU ? void 0 : FU.get(KU.segmentId),
                lU = null !== TU && void 0 !== AU ? {
                  sequence: TU,
                  ...AU.meta
                } : null !== TU && null !== uU ? {
                  sequence: TU,
                  ...uU.meta,
                  startMs: Math.round(uU.meta.startMs),
                  endMs: Math.round(uU.meta.endMs),
                  parts: uU.partsLanded
                } : null,
                JU = null !== (OU = null !== (pU = null === AU || void 0 === AU ? void 0 : AU.completeUntilUs) && void 0 !== pU ? pU : null === uU || void 0 === uU ? void 0 : uU.completeUntilUs) && void 0 !== OU ? OU : null,
                WU = function(UU) {
                  const jU = [...UU].sort(((UU, jU) => UU.index - jU.index)),
                    eU = [];
                  for (const nU of jU) {
                    if (0 === eU.length ? !nU.key : nU.index !== eU[0].index + eU.length) break;
                    eU.push(nU)
                  }
                  return eU
                }(null === JU ? qU : qU.filter((UU => UU.timestampUs >= JU))),
                aU = 0 === WU.length ? null : {
                  sequence: eU++,
                  header: {
                    ...KU,
                    firstTimestampUs: WU[0].timestampUs
                  },
                  chunks: WU
                };
              return {
                segmentId: KU.segmentId,
                landed: lU,
                tail: aU
              }
            })),
            nextSequence: eU
          }
        }(FU, jU),
        wU = function(UU, jU) {
          var eU;
          let nU = UU.dom.reduce(((UU, jU) => {
            let {
              sequence: eU
            } = jU;
            return Math.max(UU, eU + 1)
          }), null !== (eU = jU.nextDomSequence) && void 0 !== eU ? eU : 0);
          const FU = [...UU.domTails].sort(((UU, jU) => UU.chunkIndex - jU.chunkIndex || UU.fromChar - jU.fromChar)),
            OU = [];
          for (const pU of FU) {
            const UU = OU[OU.length - 1],
              jU = (null === UU || void 0 === UU ? void 0 : UU.chunkIndex) === pU.chunkIndex;
            pU.fromChar === (jU ? UU.text.length : 0) && (jU ? (UU.text += pU.text, UU.last = pU) : OU.push({
              chunkIndex: pU.chunkIndex,
              sequence: nU++,
              text: pU.text,
              last: pU
            }))
          }
          return {
            tails: OU,
            nextSequence: nU
          }
        }(FU, jU),
        qU = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let uU = !1;
      const AU = async () => {
        if (0 !== qU.timelineUuids.length) try {
          await UU.store.forgetSent(jU, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: qU.timelineUuids
          })
        } catch (DU) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${jU.recordingId} from its journal.`, DU)
        }
      }, lU = async FU => {
        let OU = !1;
        if (KU()) {
          const KU = await zU(UU, jU, pU);
          if ("retryLater" === FU && "uploaded" === KU) {
            OU = !0;
            try {
              var uU;
              const eU = wU.tails.find((UU => {
                  let {
                    chunkIndex: jU
                  } = UU;
                  return !qU.domTailChunks.includes(jU)
                })),
                nU = null !== (uU = null === eU || void 0 === eU ? void 0 : eU.sequence) && void 0 !== uU ? uU : wU.nextSequence;
              await UU.store.forgetSent({
                ...jU,
                nextVideoSequence: TU.nextSequence,
                nextDomSequence: nU
              }, qU)
            } catch (DU) {
              console.warn(`Session replay couldn't drop what it sent of ${jU.recordingId} from its journal.`, DU)
            }
          }
          if ("refused" === KU && nU.size > 0) return {
            ...eU,
            outcome: "refused"
          }
        }
        return "retryLater" !== FU || OU || await AU(), {
          ...eU,
          outcome: FU
        }
      };
      for (const {
          segmentId: JU,
          landed: zU,
          tail: RU
        }
        of TU.segments)
        if (!nU.has(JU)) {
          if (null !== zU && pU.videoSegments.push(zU), null !== RU) {
            const nU = await aU(UU, jU, {
              kind: "video",
              sequence: RU.sequence,
              contentType: "video/mp4",
              bytes: () => UU.mux(RU.header, RU.chunks)
            });
            if ("retryLater" === nU) return await lU(nU);
            "refused" === nU ? uU = !0 : (pU.videoSegments.push({
              sequence: RU.sequence,
              ...oU(RU.header, RU.chunks)
            }), eU.videoSegments++)
          }
          qU.videoSegmentIds.push(JU)
        } const WU = [...FU.telemetry].sort(((UU, jU) => UU.sequence - jU.sequence));
      for (const JU of WU) {
        const nU = JU.landed ? "uploaded" : await aU(UU, jU, {
          kind: "telemetry",
          sequence: JU.sequence,
          contentType: "application/octet-stream",
          bytes: async () => JU.bytes
        });
        if ("retryLater" === nU) return await lU(nU);
        qU.telemetrySequences.push(JU.sequence), "refused" !== nU ? (pU.telemetrySegments.push({
          sequence: JU.sequence,
          startMs: Math.round(JU.startMs),
          endMs: Math.round(JU.endMs)
        }), eU.telemetrySegments++) : uU = !0
      }
      const fU = [...FU.dom].sort(((UU, jU) => UU.sequence - jU.sequence));
      for (const {
          sequence: JU,
          chunk: zU,
          bytes: RU
        }
        of fU) {
        const nU = null === RU ? "uploaded" : await aU(UU, jU, {
          kind: "dom",
          sequence: JU,
          contentType: "application/octet-stream",
          bytes: async () => RU
        });
        if ("retryLater" === nU) return await lU(nU);
        qU.domSequences.push(JU), OU.push({
          sequence: JU,
          ...zU
        }), "uploaded" === nU && eU.domSegments++
      }
      for (const {
          chunkIndex: JU,
          sequence: zU,
          text: RU,
          last: LU
        }
        of wU.tails) {
        let nU;
        const FU = await aU(UU, jU, {
          kind: "dom",
          sequence: zU,
          contentType: "application/octet-stream",
          bytes: async () => (nU = await UU.packDom(RU), nU.bytes.buffer)
        });
        if ("retryLater" === FU) return await lU(FU);
        if (qU.domTailChunks.push(JU), "refused" === FU) {
          uU = !0;
          continue
        }
        const {
          bytes: pU,
          inflatedBytes: KU
        } = nU, {
          startMs: TU,
          endMs: wU,
          summary: AU
        } = LU;
        OU.push({
          sequence: zU,
          startMs: TU,
          endMs: wU,
          byteLength: pU.byteLength,
          summary: {
            ...AU,
            size: KU
          }
        }), eU.domSegments++
      }
      const tU = await async function(UU, jU, eU, nU) {
        var FU;
        const OU = null === (FU = jU.endpoints) || void 0 === FU ? void 0 : FU.timeline;
        let pU = 0;
        if (void 0 === OU || 0 === eU.timeline.length) return {
          outcome: "done",
          sentEvents: pU
        };
        const KU = [...eU.timeline].sort(((UU, jU) => UU.event.timestampMs - jU.event.timestampMs)).map((UU => {
            let {
              event: jU
            } = UU;
            return jU
          })),
          TU = (0, JU.k)(jU.uploadToken, KU, OU, UU.nowMs());
        for (const [wU, qU] of TU.entries()) {
          if (!UU.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: pU
          };
          const jU = await UU.postTimeline(OU.url, {
            ...qU,
            sentAtMs: UU.nowMs()
          });
          if ("retryLater" === jU) return {
            outcome: jU,
            sentEvents: pU
          };
          if ("refused" === jU) {
            for (const {
                uuid: UU
              }
              of TU.slice(wU).flatMap((UU => UU.events))) nU.timelineUuids.push(UU);
            return {
              outcome: "done",
              sentEvents: pU
            }
          }
          for (const {
              uuid: UU
            }
            of qU.events) nU.timelineUuids.push(UU);
          "uploaded" === jU && (pU += qU.events.length)
        }
        return {
          outcome: "done",
          sentEvents: pU
        }
      }(UU, jU, FU, qU);
      if (eU.timelineEvents = tU.sentEvents, nU.size > 0 || "retryLater" === tU.outcome) return await lU("retryLater");
      if (!KU()) return uU ? {
        ...eU,
        outcome: "refused"
      } : tU.sentEvents > 0 ? {
        ...eU,
        outcome: "uploaded"
      } : eU;
      const HU = await zU(UU, jU, pU);
      return "retryLater" === HU && await AU(), {
        ...eU,
        outcome: HU
      }
    }
    var YU = eU(42872),
      IU = eU(42883);
    async function GU() {
      const UU = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!AU.d.supported || void 0 === UU) return;
      const jU = new AU.d,
        eU = new YU.e,
        TU = new OU.d,
        wU = await async function(UU) {
          const jU = [];
          for (const nU of await UU.store.listRecordings()) {
            let FU = {
              recordingId: nU.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await UU.withLock(nU.recordingId, (async () => {
                const jU = (await UU.store.listRecordings()).find((UU => {
                  let {
                    recordingId: jU
                  } = UU;
                  return jU === nU.recordingId
                }));
                if (void 0 !== jU) {
                  try {
                    FU = await rU(UU, jU)
                  } catch (eU) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${nU.recordingId}; forgetting it.`, eU), FU = {
                      ...FU,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== FU.outcome && await UU.store.deleteRecording(nU.recordingId)
                } else FU = {
                  ...FU,
                  outcome: "nothing"
                }
              }))
            } catch (eU) {
              console.warn(`Session replay couldn't forget ${nU.recordingId}'s journal.`, eU)
            }
            jU.push(FU)
          }
          return jU
        }({
          store: jU,
          transportFor: UU => {
            var jU;
            return new IU.g((null !== (jU = UU.endpoints) && void 0 !== jU ? jU : (0, KU.d)()).segmentUploadUrl, {
              relay: eU.for(UU)
            })
          },
          postManifest: (UU, jU) => {
            var eU;
            return (0, uU.b)((null !== (eU = UU.endpoints) && void 0 !== eU ? eU : (0, KU.d)()).manifestUrl, jU)
          },
          withLock: async (jU, eU) => {
            await UU.request((0, lU.u)(jU), {
              ifAvailable: !0
            }, (async UU => {
              null !== UU && await eU()
            }))
          },
          postTimeline: JU.d,
          mux: EU,
          packDom: UU => TU.pack(UU).catch((() => (0, pU.b)(UU))),
          releaseJoined: qU,
          nowMs: Date.now,
          lateUploadUntilMs: UU => {
            var jU;
            return null !== (jU = UU.lateUploadUntilMs) && void 0 !== jU ? jU : UU.expiresAtMs + nU.e
          },
          mayStartUpload: () => !0
        }).finally((() => {
          TU.close()
        }));
      for (const nU of wU) "live" !== nU.outcome && console.info(`Session replay: ${nU.outcome} what an earlier page load left of ${nU.recordingId} (${nU.videoSegments} video, ${nU.telemetrySegments} telemetry, ${nU.domSegments} page recording, ${nU.timelineEvents} timeline events).`);
      0 === (await jU.listRecordings()).length && FU.g.removeItem(lU.l)
    }
  },
  42938: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => TU,
      g: () => KU,
      k: () => pU
    });
    var nU = eU(42860),
      FU = eU(1560);
    const OU = 3e4;

    function pU(UU, jU, eU, FU) {
      const OU = (0, nU.h)(JSON.stringify({
          uploadToken: UU,
          sentAtMs: FU,
          events: []
        })),
        pU = [];
      let KU = [],
        TU = OU;
      for (const wU of jU) {
        const jU = (0, nU.h)(JSON.stringify(wU)) + 1;
        KU.length > 0 && (KU.length >= eU.maxEvents || TU + jU > eU.maxBodyBytes) && (pU.push({
          uploadToken: UU,
          sentAtMs: FU,
          events: KU
        }), KU = [], TU = OU), KU.push(wU), TU += jU
      }
      return KU.length > 0 && pU.push({
        uploadToken: UU,
        sentAtMs: FU,
        events: KU
      }), pU
    }
    async function KU(UU) {
      if (!UU.ok) return {
        outcome: 408 === UU.status || 429 === UU.status || UU.status >= 500 ? "retryLater" : "dropped"
      };
      const jU = await UU.json();
      return "rejected" in jU ? {
        outcome: jU.retryable ? "retryLater" : "refused",
        reason: jU.reason
      } : {
        outcome: "sent"
      }
    }
    async function TU(UU, jU, eU) {
      const nU = (0, FU.x)(OU);
      try {
        const OU = await fetch(UU, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(jU),
            signal: void 0 === eU ? nU : (0, FU.p)([nU, eU])
          }),
          {
            outcome: pU,
            reason: TU
          } = await KU(OU);
        return "refused" === pU || "dropped" === pU ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==TU&&void 0!==TU?TU:OU.status}`), pU) : "sent" === pU ? "uploaded" : "retryLater"
      } catch (pU) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", pU), "retryLater"
      }
    }
  },
  43035: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);