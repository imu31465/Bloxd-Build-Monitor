export const id = 72;
export const ids = [72];
export const modules = {
  41839: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      recoverReplayTails: () => TO
    });
    var kO = EO(41746),
      LO = EO(32),
      zO = EO(41732),
      nO = EO(41713),
      dO = EO(41744),
      BO = EO(1378);
    const HO = 35e3;
    async function QO(OO, yO, EO) {
      const kO = {
          token: OO.token,
          sequence: yO
        },
        LO = (0, BO.B)(HO),
        zO = void 0 === EO ? LO : (0, BO.p)([EO, LO]);
      let nO = !1;
      try {
        const yO = await fetch(OO.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(kO),
          signal: zO
        });
        if (503 === yO.status) {
          const {
            reason: OO
          } = await yO.json();
          nO = "release_retrying" === OO || "shutting_down" === OO
        }
        if (!yO.ok) throw new Error(`HTTP ${yO.status}`);
        const EO = await yO.json();
        return "stored" === EO.outcome ? EO.stored : null
      } catch (dO) {
        if (zO.aborted || nO) throw dO;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${yO}; uploading it from the journal.`, dO), null
      }
    }
    var hO = EO(41757),
      VO = EO(41809),
      tO = EO(6780),
      gO = EO(41836);
    var wO = EO(41763);
    async function bO(OO, yO, EO) {
      if (!OO.mayStartUpload()) return "retryLater";
      const {
        kind: kO,
        sequence: LO,
        contentType: zO
      } = EO;
      let nO;
      try {
        nO = await EO.bytes()
      } catch (dO) {
        return console.warn(`Session replay couldn't mux late ${kO} segment ${LO}; skipping it.`, dO), "refused"
      }
      try {
        const EO = OO.transportFor(yO),
          dO = await EO.requestPutUrl({
            uploadToken: yO.uploadToken,
            kind: kO,
            sequence: LO,
            contentType: zO,
            byteLength: nO.byteLength,
            late: !0
          });
        return "rejected" in dO ? (console.warn(`Session replay late ${kO} segment ${LO} refused: ${dO.reason}`), dO.retryable ? "retryLater" : "refused") : (await EO.put(dO.uploadUrl, nO, zO, dO.ifNoneMatch), "uploaded")
      } catch (dO) {
        return console.warn(`Session replay late ${kO} segment ${LO} upload failed; trying again later.`, dO), "retryLater"
      }
    }
    async function DO(OO, yO, EO) {
      var kO;
      const LO = OO.nowMs(),
        zO = (null !== (kO = EO.domSegments) && void 0 !== kO ? kO : []).filter((OO => OO.endMs <= LO));
      for (const nO of [...EO.videoSegments, ...EO.telemetrySegments, ...zO]) EO.endedAtMs = Math.max(EO.endedAtMs, nO.endMs);
      for (const nO of (0, wO.d)({
          uploadToken: yO.uploadToken,
          manifest: EO,
          creatorGrants: [],
          late: !0
        })) {
        const EO = await OO.postManifest(yO, nO);
        if ("uploaded" !== EO) return EO
      }
      return "uploaded"
    }
    var UO = EO(41842),
      RO = EO(41855),
      KO = EO(41906),
      cO = EO(41939),
      FO = EO(41917);
    class fO {
      constructor(OO, yO, EO, kO, LO) {
        this.frameDurationS = EO, this.onFragment = LO, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = yO, this.lastTimestampUs = yO;
        const zO = OO => {
          this.boxes.push(OO)
        };
        this.output = new UO.c({
          format: new RO.h({
            fastStart: "fragmented",
            minimumFragmentDuration: kO,
            onFtyp: zO,
            onMoov: zO,
            onMoof: zO,
            onMdat: OO => {
              zO(OO), this.fragmentDone()
            }
          }),
          target: new KO.e
        }), this.source = new cO.e(OO), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(OO, yO) {
        const EO = new Uint8Array(OO.byteLength);
        OO.copyTo(EO), this.addData(EO, OO.type, OO.timestamp, yO)
      }
      addData(OO, yO, EO, kO) {
        const LO = new FO.c(OO, yO, (EO - this.firstTimestampUs) / 1e6, this.frameDurationS),
          zO = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, EO), this.pending = this.pending.then((() => (this.addingTimestampUs = EO, this.source.add(LO, zO ? {
          decoderConfig: kO
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var OO;
        const yO = GO(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: yO,
          endUs: null !== (OO = this.addingTimestampUs) && void 0 !== OO ? OO : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function GO(OO) {
      const yO = new Uint8Array(OO.reduce(((OO, yO) => OO + yO.byteLength), 0));
      let EO = 0;
      for (const kO of OO) yO.set(kO, EO), EO += kO.byteLength;
      return yO
    }
    EO(41735);

    function ZO(OO, yO, EO, kO) {
      const LO = OO / 1e3 + EO;
      return {
        startMs: LO,
        endMs: LO + yO / 1e3 + 1e3 / kO
      }
    }
    const vO = 2,
      JO = 18e5;

    function pO(OO, yO) {
      const EO = yO[yO.length - 1].timestampUs - OO.firstTimestampUs,
        {
          startMs: kO,
          endMs: LO
        } = ZO(OO.firstTimestampUs, EO, OO.epochOffsetMs, OO.fps);
      return {
        startMs: Math.round(kO),
        endMs: Math.round(LO),
        width: OO.width,
        height: OO.height,
        codec: OO.codec
      }
    }
    async function mO(OO, yO) {
      const EO = [],
        kO = new fO(OO.containerCodec, OO.firstTimestampUs, 1 / OO.fps, vO, (OO => {
          let {
            bytes: yO
          } = OO;
          EO.push(yO)
        }));
      for (const LO of yO) kO.addData(LO.data, LO.key ? "key" : "delta", LO.timestampUs, OO.decoderConfig);
      return await kO.finish(), GO(EO).buffer
    }

    function jO(OO, yO, EO) {
      var kO;
      const LO = null === (kO = OO.videoProgress) || void 0 === kO ? void 0 : kO.find((OO => OO.segmentId === yO));
      return void 0 !== LO && (null === EO || LO.partsLanded > EO.partsLanded) ? LO : EO
    }
    const sO = 6e5;
    async function oO(OO, yO) {
      const EO = {
        recordingId: yO.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (OO.nowMs() > OO.lateUploadUntilMs(yO) - sO) return {
        ...EO,
        outcome: "expired"
      };
      const kO = new Set;
      let LO;
      try {
        LO = await async function(OO, yO, EO, kO) {
          const {
            partJoiner: LO
          } = yO;
          if (void 0 === LO) return EO;
          const zO = OO.nowMs() > yO.manifest.endedAtMs + JO,
            nO = new Map;
          for (const {
              header: BO,
              sequence: HO,
              progress: QO
            }
            of EO.video)
            if (null !== HO && null === jO(yO, BO.segmentId, QO)) {
              let yO;
              try {
                yO = await OO.releaseJoined(LO, HO)
              } catch (dO) {
                if (!zO) {
                  kO.add(BO.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${HO} in time; uploading it from the journal.`, dO), yO = null
              }
              null !== yO && nO.set(BO.segmentId, yO)
            } return {
            ...EO,
            joined: nO
          }
        }(OO, yO, await OO.store.read(yO), kO)
      } catch (cO) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${yO.recordingId}; trying again later.`, cO), {
          ...EO,
          outcome: "retryLater"
        }
      }
      const zO = [],
        nO = {
          ...yO.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...LO.dom.length + LO.domTails.length > 0 ? {
            domSegments: zO
          } : {}
        },
        dO = () => nO.videoSegments.length + nO.telemetrySegments.length + zO.length > 0,
        BO = function(OO, yO) {
          let EO = OO.video.reduce(((OO, yO) => {
            let {
              sequence: EO
            } = yO;
            return null === EO ? OO : Math.max(OO, EO + 1)
          }), yO.nextVideoSequence);
          return {
            segments: [...OO.video].sort(((OO, yO) => OO.header.segmentId - yO.header.segmentId)).map((kO => {
              var LO, zO, nO;
              let {
                header: dO,
                sequence: BO,
                progress: HO,
                chunks: QO
              } = kO;
              const hO = jO(yO, dO.segmentId, HO),
                VO = null === (LO = OO.joined) || void 0 === LO ? void 0 : LO.get(dO.segmentId),
                tO = null !== BO && void 0 !== VO ? {
                  sequence: BO,
                  ...VO.meta
                } : null !== BO && null !== hO ? {
                  sequence: BO,
                  ...hO.meta,
                  startMs: Math.round(hO.meta.startMs),
                  endMs: Math.round(hO.meta.endMs),
                  parts: hO.partsLanded
                } : null,
                gO = null !== (zO = null !== (nO = null === VO || void 0 === VO ? void 0 : VO.completeUntilUs) && void 0 !== nO ? nO : null === hO || void 0 === hO ? void 0 : hO.completeUntilUs) && void 0 !== zO ? zO : null,
                wO = function(OO) {
                  const yO = [...OO].sort(((OO, yO) => OO.index - yO.index)),
                    EO = [];
                  for (const kO of yO) {
                    if (0 === EO.length ? !kO.key : kO.index !== EO[0].index + EO.length) break;
                    EO.push(kO)
                  }
                  return EO
                }(null === gO ? QO : QO.filter((OO => OO.timestampUs >= gO))),
                bO = 0 === wO.length ? null : {
                  sequence: EO++,
                  header: {
                    ...dO,
                    firstTimestampUs: wO[0].timestampUs
                  },
                  chunks: wO
                };
              return {
                segmentId: dO.segmentId,
                landed: tO,
                tail: bO
              }
            })),
            nextSequence: EO
          }
        }(LO, yO),
        HO = function(OO, yO) {
          var EO;
          let kO = OO.dom.reduce(((OO, yO) => {
            let {
              sequence: EO
            } = yO;
            return Math.max(OO, EO + 1)
          }), null !== (EO = yO.nextDomSequence) && void 0 !== EO ? EO : 0);
          const LO = [...OO.domTails].sort(((OO, yO) => OO.chunkIndex - yO.chunkIndex || OO.fromChar - yO.fromChar)),
            zO = [];
          for (const nO of LO) {
            const OO = zO[zO.length - 1],
              yO = (null === OO || void 0 === OO ? void 0 : OO.chunkIndex) === nO.chunkIndex;
            nO.fromChar === (yO ? OO.text.length : 0) && (yO ? (OO.text += nO.text, OO.last = nO) : zO.push({
              chunkIndex: nO.chunkIndex,
              sequence: kO++,
              text: nO.text,
              last: nO
            }))
          }
          return {
            tails: zO,
            nextSequence: kO
          }
        }(LO, yO),
        QO = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let hO = !1;
      const VO = async () => {
        if (0 !== QO.timelineUuids.length) try {
          await OO.store.forgetSent(yO, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: QO.timelineUuids
          })
        } catch (cO) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${yO.recordingId} from its journal.`, cO)
        }
      }, tO = async LO => {
        let zO = !1;
        if (dO()) {
          const dO = await DO(OO, yO, nO);
          if ("retryLater" === LO && "uploaded" === dO) {
            zO = !0;
            try {
              var hO;
              const EO = HO.tails.find((OO => {
                  let {
                    chunkIndex: yO
                  } = OO;
                  return !QO.domTailChunks.includes(yO)
                })),
                kO = null !== (hO = null === EO || void 0 === EO ? void 0 : EO.sequence) && void 0 !== hO ? hO : HO.nextSequence;
              await OO.store.forgetSent({
                ...yO,
                nextVideoSequence: BO.nextSequence,
                nextDomSequence: kO
              }, QO)
            } catch (cO) {
              console.warn(`Session replay couldn't drop what it sent of ${yO.recordingId} from its journal.`, cO)
            }
          }
          if ("refused" === dO && kO.size > 0) return {
            ...EO,
            outcome: "refused"
          }
        }
        return "retryLater" !== LO || zO || await VO(), {
          ...EO,
          outcome: LO
        }
      };
      for (const {
          segmentId: gO,
          landed: DO,
          tail: FO
        }
        of BO.segments)
        if (!kO.has(gO)) {
          if (null !== DO && nO.videoSegments.push(DO), null !== FO) {
            const kO = await bO(OO, yO, {
              kind: "video",
              sequence: FO.sequence,
              contentType: "video/mp4",
              bytes: () => OO.mux(FO.header, FO.chunks)
            });
            if ("retryLater" === kO) return await tO(kO);
            "refused" === kO ? hO = !0 : (nO.videoSegments.push({
              sequence: FO.sequence,
              ...pO(FO.header, FO.chunks)
            }), EO.videoSegments++)
          }
          QO.videoSegmentIds.push(gO)
        } const wO = [...LO.telemetry].sort(((OO, yO) => OO.sequence - yO.sequence));
      for (const gO of wO) {
        const kO = gO.landed ? "uploaded" : await bO(OO, yO, {
          kind: "telemetry",
          sequence: gO.sequence,
          contentType: "application/octet-stream",
          bytes: async () => gO.bytes
        });
        if ("retryLater" === kO) return await tO(kO);
        QO.telemetrySequences.push(gO.sequence), "refused" !== kO ? (nO.telemetrySegments.push({
          sequence: gO.sequence,
          startMs: Math.round(gO.startMs),
          endMs: Math.round(gO.endMs)
        }), EO.telemetrySegments++) : hO = !0
      }
      const UO = [...LO.dom].sort(((OO, yO) => OO.sequence - yO.sequence));
      for (const {
          sequence: gO,
          chunk: DO,
          bytes: FO
        }
        of UO) {
        const kO = null === FO ? "uploaded" : await bO(OO, yO, {
          kind: "dom",
          sequence: gO,
          contentType: "application/octet-stream",
          bytes: async () => FO
        });
        if ("retryLater" === kO) return await tO(kO);
        QO.domSequences.push(gO), zO.push({
          sequence: gO,
          ...DO
        }), "uploaded" === kO && EO.domSegments++
      }
      for (const {
          chunkIndex: gO,
          sequence: DO,
          text: FO,
          last: fO
        }
        of HO.tails) {
        let kO;
        const LO = await bO(OO, yO, {
          kind: "dom",
          sequence: DO,
          contentType: "application/octet-stream",
          bytes: async () => (kO = await OO.packDom(FO), kO.bytes.buffer)
        });
        if ("retryLater" === LO) return await tO(LO);
        if (QO.domTailChunks.push(gO), "refused" === LO) {
          hO = !0;
          continue
        }
        const {
          bytes: nO,
          inflatedBytes: dO
        } = kO, {
          startMs: BO,
          endMs: HO,
          summary: VO
        } = fO;
        zO.push({
          sequence: DO,
          startMs: BO,
          endMs: HO,
          byteLength: nO.byteLength,
          summary: {
            ...VO,
            size: dO
          }
        }), EO.domSegments++
      }
      const RO = await async function(OO, yO, EO, kO) {
        var LO;
        const zO = null === (LO = yO.endpoints) || void 0 === LO ? void 0 : LO.timeline;
        let nO = 0;
        if (void 0 === zO || 0 === EO.timeline.length) return {
          outcome: "done",
          sentEvents: nO
        };
        const dO = [...EO.timeline].sort(((OO, yO) => OO.event.timestampMs - yO.event.timestampMs)).map((OO => {
            let {
              event: yO
            } = OO;
            return yO
          })),
          BO = (0, gO.j)(yO.uploadToken, dO, zO, OO.nowMs());
        for (const [HO, QO] of BO.entries()) {
          if (!OO.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: nO
          };
          const yO = await OO.postTimeline(zO.url, {
            ...QO,
            sentAtMs: OO.nowMs()
          });
          if ("retryLater" === yO) return {
            outcome: yO,
            sentEvents: nO
          };
          if ("refused" === yO) {
            for (const {
                uuid: OO
              }
              of BO.slice(HO).flatMap((OO => OO.events))) kO.timelineUuids.push(OO);
            return {
              outcome: "done",
              sentEvents: nO
            }
          }
          for (const {
              uuid: OO
            }
            of QO.events) kO.timelineUuids.push(OO);
          "uploaded" === yO && (nO += QO.events.length)
        }
        return {
          outcome: "done",
          sentEvents: nO
        }
      }(OO, yO, LO, QO);
      if (EO.timelineEvents = RO.sentEvents, kO.size > 0 || "retryLater" === RO.outcome) return await tO("retryLater");
      if (!dO()) return hO ? {
        ...EO,
        outcome: "refused"
      } : RO.sentEvents > 0 ? {
        ...EO,
        outcome: "uploaded"
      } : EO;
      const KO = await DO(OO, yO, nO);
      return "retryLater" === KO && await VO(), {
        ...EO,
        outcome: KO
      }
    }
    var iO = EO(41770),
      lO = EO(41777);
    async function TO() {
      const OO = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!VO.d.supported || void 0 === OO) return;
      const yO = new VO.d,
        EO = new iO.c,
        BO = new zO.d,
        HO = await async function(OO) {
          const yO = [];
          for (const kO of await OO.store.listRecordings()) {
            let LO = {
              recordingId: kO.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await OO.withLock(kO.recordingId, (async () => {
                const yO = (await OO.store.listRecordings()).find((OO => {
                  let {
                    recordingId: yO
                  } = OO;
                  return yO === kO.recordingId
                }));
                if (void 0 !== yO) {
                  try {
                    LO = await oO(OO, yO)
                  } catch (EO) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${kO.recordingId}; forgetting it.`, EO), LO = {
                      ...LO,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== LO.outcome && await OO.store.deleteRecording(kO.recordingId)
                } else LO = {
                  ...LO,
                  outcome: "nothing"
                }
              }))
            } catch (EO) {
              console.warn(`Session replay couldn't forget ${kO.recordingId}'s journal.`, EO)
            }
            yO.push(LO)
          }
          return yO
        }({
          store: yO,
          transportFor: OO => {
            var yO;
            return new lO.e((null !== (yO = OO.endpoints) && void 0 !== yO ? yO : (0, dO.d)()).segmentUploadUrl, {
              relay: EO.for(OO)
            })
          },
          postManifest: (OO, yO) => {
            var EO;
            return (0, hO.c)((null !== (EO = OO.endpoints) && void 0 !== EO ? EO : (0, dO.d)()).manifestUrl, yO)
          },
          withLock: async (yO, EO) => {
            await OO.request((0, tO.x)(yO), {
              ifAvailable: !0
            }, (async OO => {
              null !== OO && await EO()
            }))
          },
          postTimeline: gO.c,
          mux: mO,
          packDom: OO => BO.pack(OO).catch((() => (0, nO.c)(OO))),
          releaseJoined: QO,
          nowMs: Date.now,
          lateUploadUntilMs: OO => {
            var yO;
            return null !== (yO = OO.lateUploadUntilMs) && void 0 !== yO ? yO : OO.expiresAtMs + kO.f
          },
          mayStartUpload: () => !0
        }).finally((() => {
          BO.close()
        }));
      for (const kO of HO) "live" !== kO.outcome && console.info(`Session replay: ${kO.outcome} what an earlier page load left of ${kO.recordingId} (${kO.videoSegments} video, ${kO.telemetrySegments} telemetry, ${kO.domSegments} page recording, ${kO.timelineEvents} timeline events).`);
      0 === (await yO.listRecordings()).length && LO.i.removeItem(tO.q)
    }
  },
  41836: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO,
      f: () => dO,
      j: () => nO
    });
    var kO = EO(41755),
      LO = EO(1378);
    const zO = 3e4;

    function nO(OO, yO, EO, LO) {
      const zO = (0, kO.h)(JSON.stringify({
          uploadToken: OO,
          sentAtMs: LO,
          events: []
        })),
        nO = [];
      let dO = [],
        BO = zO;
      for (const HO of yO) {
        const yO = (0, kO.h)(JSON.stringify(HO)) + 1;
        dO.length > 0 && (dO.length >= EO.maxEvents || BO + yO > EO.maxBodyBytes) && (nO.push({
          uploadToken: OO,
          sentAtMs: LO,
          events: dO
        }), dO = [], BO = zO), dO.push(HO), BO += yO
      }
      return dO.length > 0 && nO.push({
        uploadToken: OO,
        sentAtMs: LO,
        events: dO
      }), nO
    }
    async function dO(OO) {
      if (!OO.ok) return {
        outcome: 408 === OO.status || 429 === OO.status || OO.status >= 500 ? "retryLater" : "dropped"
      };
      const yO = await OO.json();
      return "rejected" in yO ? {
        outcome: yO.retryable ? "retryLater" : "refused",
        reason: yO.reason
      } : {
        outcome: "sent"
      }
    }
    async function BO(OO, yO, EO) {
      const kO = (0, LO.B)(zO);
      try {
        const zO = await fetch(OO, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(yO),
            signal: void 0 === EO ? kO : (0, LO.p)([kO, EO])
          }),
          {
            outcome: nO,
            reason: BO
          } = await dO(zO);
        return "refused" === nO || "dropped" === nO ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==BO&&void 0!==BO?BO:zO.status}`), nO) : "sent" === nO ? "uploaded" : "retryLater"
      } catch (nO) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", nO), "retryLater"
      }
    }
  },
  41914: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);