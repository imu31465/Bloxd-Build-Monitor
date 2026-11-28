export const id = 65;
export const ids = [65];
export const modules = {
  41507: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      recoverReplayTails: () => dJ
    });
    var eJ = cJ(41425),
      sJ = cJ(31),
      nJ = cJ(41414),
      WJ = cJ(41398),
      PJ = cJ(41422),
      xJ = cJ(1229);
    const FJ = 35e3;
    async function iJ(JJ, ZJ, cJ) {
      const eJ = {
          token: JJ.token,
          sequence: ZJ
        },
        sJ = (0, xJ.n)(FJ),
        nJ = void 0 === cJ ? sJ : (0, xJ.g)([cJ, sJ]);
      let WJ = !1;
      try {
        const ZJ = await fetch(JJ.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(eJ),
          signal: nJ
        });
        if (503 === ZJ.status) {
          const {
            reason: JJ
          } = await ZJ.json();
          WJ = "release_retrying" === JJ || "shutting_down" === JJ
        }
        if (!ZJ.ok) throw new Error(`HTTP ${ZJ.status}`);
        const cJ = await ZJ.json();
        return "stored" === cJ.outcome ? cJ.stored : null
      } catch (PJ) {
        if (nJ.aborted || WJ) throw PJ;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${ZJ}; uploading it from the journal.`, PJ), null
      }
    }
    var hJ = cJ(41454),
      SJ = cJ(41485),
      RJ = cJ(5521),
      CJ = cJ(41462);
    async function tJ(JJ, ZJ, cJ) {
      if (!JJ.mayStartUpload()) return "retryLater";
      const {
        kind: eJ,
        sequence: sJ,
        contentType: nJ
      } = cJ;
      let WJ;
      try {
        WJ = await cJ.bytes()
      } catch (PJ) {
        return console.warn(`Session replay couldn't mux late ${eJ} segment ${sJ}; skipping it.`, PJ), "refused"
      }
      try {
        const cJ = JJ.transportFor(ZJ),
          PJ = await cJ.requestPutUrl({
            uploadToken: ZJ.uploadToken,
            kind: eJ,
            sequence: sJ,
            contentType: nJ,
            byteLength: WJ.byteLength,
            late: !0
          });
        return "rejected" in PJ ? (console.warn(`Session replay late ${eJ} segment ${sJ} refused: ${PJ.reason}`), PJ.retryable ? "retryLater" : "refused") : (await cJ.put(PJ.uploadUrl, WJ, nJ, PJ.ifNoneMatch), "uploaded")
      } catch (PJ) {
        return console.warn(`Session replay late ${eJ} segment ${sJ} upload failed; trying again later.`, PJ), "retryLater"
      }
    }
    async function gJ(JJ, ZJ, cJ) {
      var eJ;
      const sJ = JJ.nowMs(),
        nJ = (null !== (eJ = cJ.domSegments) && void 0 !== eJ ? eJ : []).filter((JJ => JJ.endMs <= sJ));
      for (const WJ of [...cJ.videoSegments, ...cJ.telemetrySegments, ...nJ]) cJ.endedAtMs = Math.max(cJ.endedAtMs, WJ.endMs);
      for (const WJ of (0, CJ.g)({
          uploadToken: ZJ.uploadToken,
          manifest: cJ,
          creatorGrants: [],
          late: !0
        })) {
        const cJ = await JJ.postManifest(ZJ, WJ);
        if ("uploaded" !== cJ) return cJ
      }
      return "uploaded"
    }
    var pJ = cJ(41511),
      qJ = cJ(41533),
      jJ = cJ(41580),
      IJ = cJ(41617),
      wJ = cJ(41595);
    class LJ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        this.frameDurationS = cJ, this.onFragment = sJ, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = ZJ, this.lastTimestampUs = ZJ;
        const nJ = JJ => {
          this.boxes.push(JJ)
        };
        this.output = new pJ.b({
          format: new qJ.h({
            fastStart: "fragmented",
            minimumFragmentDuration: eJ,
            onFtyp: nJ,
            onMoov: nJ,
            onMoof: nJ,
            onMdat: JJ => {
              nJ(JJ), this.fragmentDone()
            }
          }),
          target: new jJ.f
        }), this.source = new IJ.j(JJ), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(JJ, ZJ) {
        const cJ = new Uint8Array(JJ.byteLength);
        JJ.copyTo(cJ), this.addData(cJ, JJ.type, JJ.timestamp, ZJ)
      }
      addData(JJ, ZJ, cJ, eJ) {
        const sJ = new wJ.c(JJ, ZJ, (cJ - this.firstTimestampUs) / 1e6, this.frameDurationS),
          nJ = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, cJ), this.pending = this.pending.then((() => (this.addingTimestampUs = cJ, this.source.add(sJ, nJ ? {
          decoderConfig: eJ
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var JJ;
        const ZJ = AJ(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: ZJ,
          endUs: null !== (JJ = this.addingTimestampUs) && void 0 !== JJ ? JJ : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function AJ(JJ) {
      const ZJ = new Uint8Array(JJ.reduce(((JJ, ZJ) => JJ + ZJ.byteLength), 0));
      let cJ = 0;
      for (const eJ of JJ) ZJ.set(eJ, cJ), cJ += eJ.byteLength;
      return ZJ
    }
    cJ(41447);

    function bJ(JJ, ZJ, cJ, eJ) {
      const sJ = JJ / 1e3 + cJ;
      return {
        startMs: sJ,
        endMs: sJ + ZJ / 1e3 + 1e3 / eJ
      }
    }
    const EJ = 2,
      HJ = 18e5;

    function aJ(JJ, ZJ) {
      const cJ = ZJ[ZJ.length - 1].timestampUs - JJ.firstTimestampUs,
        {
          startMs: eJ,
          endMs: sJ
        } = bJ(JJ.firstTimestampUs, cJ, JJ.epochOffsetMs, JJ.fps);
      return {
        startMs: Math.round(eJ),
        endMs: Math.round(sJ),
        width: JJ.width,
        height: JJ.height,
        codec: JJ.codec
      }
    }
    async function vJ(JJ, ZJ) {
      const cJ = [],
        eJ = new LJ(JJ.containerCodec, JJ.firstTimestampUs, 1 / JJ.fps, EJ, (JJ => {
          let {
            bytes: ZJ
          } = JJ;
          cJ.push(ZJ)
        }));
      for (const sJ of ZJ) eJ.addData(sJ.data, sJ.key ? "key" : "delta", sJ.timestampUs, JJ.decoderConfig);
      return await eJ.finish(), AJ(cJ).buffer
    }

    function zJ(JJ, ZJ, cJ) {
      var eJ;
      const sJ = null === (eJ = JJ.videoProgress) || void 0 === eJ ? void 0 : eJ.find((JJ => JJ.segmentId === ZJ));
      return void 0 !== sJ && (null === cJ || sJ.partsLanded > cJ.partsLanded) ? sJ : cJ
    }
    const QJ = 6e5;
    async function VJ(JJ, ZJ) {
      const cJ = {
        recordingId: ZJ.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0
      };
      if (JJ.nowMs() > JJ.lateUploadUntilMs(ZJ) - QJ) return {
        ...cJ,
        outcome: "expired"
      };
      const eJ = new Set;
      let sJ;
      try {
        sJ = await async function(JJ, ZJ, cJ, eJ) {
          const {
            partJoiner: sJ
          } = ZJ;
          if (void 0 === sJ) return cJ;
          const nJ = JJ.nowMs() > ZJ.manifest.endedAtMs + HJ,
            WJ = new Map;
          for (const {
              header: xJ,
              sequence: FJ,
              progress: iJ
            }
            of cJ.video)
            if (null !== FJ && null === zJ(ZJ, xJ.segmentId, iJ)) {
              let ZJ;
              try {
                ZJ = await JJ.releaseJoined(sJ, FJ)
              } catch (PJ) {
                if (!nJ) {
                  eJ.add(xJ.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${FJ} in time; uploading it from the journal.`, PJ), ZJ = null
              }
              null !== ZJ && WJ.set(xJ.segmentId, ZJ)
            } return {
            ...cJ,
            joined: WJ
          }
        }(JJ, ZJ, await JJ.store.read(ZJ), eJ)
      } catch (pJ) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${ZJ.recordingId}; trying again later.`, pJ), {
          ...cJ,
          outcome: "retryLater"
        }
      }
      const nJ = [],
        WJ = {
          ...ZJ.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...sJ.dom.length + sJ.domTails.length > 0 ? {
            domSegments: nJ
          } : {}
        },
        PJ = () => WJ.videoSegments.length + WJ.telemetrySegments.length + nJ.length > 0,
        xJ = function(JJ, ZJ) {
          let cJ = JJ.video.reduce(((JJ, ZJ) => {
            let {
              sequence: cJ
            } = ZJ;
            return null === cJ ? JJ : Math.max(JJ, cJ + 1)
          }), ZJ.nextVideoSequence);
          return {
            segments: [...JJ.video].sort(((JJ, ZJ) => JJ.header.segmentId - ZJ.header.segmentId)).map((eJ => {
              var sJ, nJ, WJ;
              let {
                header: PJ,
                sequence: xJ,
                progress: FJ,
                chunks: iJ
              } = eJ;
              const hJ = zJ(ZJ, PJ.segmentId, FJ),
                SJ = null === (sJ = JJ.joined) || void 0 === sJ ? void 0 : sJ.get(PJ.segmentId),
                RJ = null !== xJ && void 0 !== SJ ? {
                  sequence: xJ,
                  ...SJ.meta
                } : null !== xJ && null !== hJ ? {
                  sequence: xJ,
                  ...hJ.meta,
                  startMs: Math.round(hJ.meta.startMs),
                  endMs: Math.round(hJ.meta.endMs),
                  parts: hJ.partsLanded
                } : null,
                CJ = null !== (nJ = null !== (WJ = null === SJ || void 0 === SJ ? void 0 : SJ.completeUntilUs) && void 0 !== WJ ? WJ : null === hJ || void 0 === hJ ? void 0 : hJ.completeUntilUs) && void 0 !== nJ ? nJ : null,
                tJ = function(JJ) {
                  const ZJ = [...JJ].sort(((JJ, ZJ) => JJ.index - ZJ.index)),
                    cJ = [];
                  for (const eJ of ZJ) {
                    if (0 === cJ.length ? !eJ.key : eJ.index !== cJ[0].index + cJ.length) break;
                    cJ.push(eJ)
                  }
                  return cJ
                }(null === CJ ? iJ : iJ.filter((JJ => JJ.timestampUs >= CJ))),
                gJ = 0 === tJ.length ? null : {
                  sequence: cJ++,
                  header: {
                    ...PJ,
                    firstTimestampUs: tJ[0].timestampUs
                  },
                  chunks: tJ
                };
              return {
                segmentId: PJ.segmentId,
                landed: RJ,
                tail: gJ
              }
            })),
            nextSequence: cJ
          }
        }(sJ, ZJ),
        FJ = function(JJ, ZJ) {
          var cJ;
          let eJ = JJ.dom.reduce(((JJ, ZJ) => {
            let {
              sequence: cJ
            } = ZJ;
            return Math.max(JJ, cJ + 1)
          }), null !== (cJ = ZJ.nextDomSequence) && void 0 !== cJ ? cJ : 0);
          const sJ = [...JJ.domTails].sort(((JJ, ZJ) => JJ.chunkIndex - ZJ.chunkIndex || JJ.fromChar - ZJ.fromChar)),
            nJ = [];
          for (const WJ of sJ) {
            const JJ = nJ[nJ.length - 1],
              ZJ = (null === JJ || void 0 === JJ ? void 0 : JJ.chunkIndex) === WJ.chunkIndex;
            WJ.fromChar === (ZJ ? JJ.text.length : 0) && (ZJ ? (JJ.text += WJ.text, JJ.last = WJ) : nJ.push({
              chunkIndex: WJ.chunkIndex,
              sequence: eJ++,
              text: WJ.text,
              last: WJ
            }))
          }
          return {
            tails: nJ,
            nextSequence: eJ
          }
        }(sJ, ZJ),
        iJ = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: []
        };
      let hJ = !1;
      const SJ = async sJ => {
        if (PJ()) {
          const PJ = await gJ(JJ, ZJ, WJ);
          if ("retryLater" === sJ && "uploaded" === PJ) try {
            var nJ;
            const cJ = FJ.tails.find((JJ => {
                let {
                  chunkIndex: ZJ
                } = JJ;
                return !iJ.domTailChunks.includes(ZJ)
              })),
              eJ = null !== (nJ = null === cJ || void 0 === cJ ? void 0 : cJ.sequence) && void 0 !== nJ ? nJ : FJ.nextSequence;
            await JJ.store.forgetSent({
              ...ZJ,
              nextVideoSequence: xJ.nextSequence,
              nextDomSequence: eJ
            }, iJ)
          } catch (pJ) {
            console.warn(`Session replay couldn't drop what it sent of ${ZJ.recordingId} from its journal.`, pJ)
          }
          if ("refused" === PJ && eJ.size > 0) return {
            ...cJ,
            outcome: "refused"
          }
        }
        return {
          ...cJ,
          outcome: sJ
        }
      };
      for (const {
          segmentId: gJ,
          landed: qJ,
          tail: jJ
        }
        of xJ.segments)
        if (!eJ.has(gJ)) {
          if (null !== qJ && WJ.videoSegments.push(qJ), null !== jJ) {
            const eJ = await tJ(JJ, ZJ, {
              kind: "video",
              sequence: jJ.sequence,
              contentType: "video/mp4",
              bytes: () => JJ.mux(jJ.header, jJ.chunks)
            });
            if ("retryLater" === eJ) return await SJ(eJ);
            "refused" === eJ ? hJ = !0 : (WJ.videoSegments.push({
              sequence: jJ.sequence,
              ...aJ(jJ.header, jJ.chunks)
            }), cJ.videoSegments++)
          }
          iJ.videoSegmentIds.push(gJ)
        } const RJ = [...sJ.telemetry].sort(((JJ, ZJ) => JJ.sequence - ZJ.sequence));
      for (const gJ of RJ) {
        const eJ = gJ.landed ? "uploaded" : await tJ(JJ, ZJ, {
          kind: "telemetry",
          sequence: gJ.sequence,
          contentType: "application/octet-stream",
          bytes: async () => gJ.bytes
        });
        if ("retryLater" === eJ) return await SJ(eJ);
        iJ.telemetrySequences.push(gJ.sequence), "refused" !== eJ ? (WJ.telemetrySegments.push({
          sequence: gJ.sequence,
          startMs: Math.round(gJ.startMs),
          endMs: Math.round(gJ.endMs)
        }), cJ.telemetrySegments++) : hJ = !0
      }
      const CJ = [...sJ.dom].sort(((JJ, ZJ) => JJ.sequence - ZJ.sequence));
      for (const {
          sequence: gJ,
          chunk: qJ,
          bytes: jJ
        }
        of CJ) {
        const eJ = null === jJ ? "uploaded" : await tJ(JJ, ZJ, {
          kind: "dom",
          sequence: gJ,
          contentType: "application/octet-stream",
          bytes: async () => jJ
        });
        if ("retryLater" === eJ) return await SJ(eJ);
        iJ.domSequences.push(gJ), nJ.push({
          sequence: gJ,
          ...qJ
        }), "uploaded" === eJ && cJ.domSegments++
      }
      for (const {
          chunkIndex: gJ,
          sequence: qJ,
          text: jJ,
          last: IJ
        }
        of FJ.tails) {
        let eJ;
        const sJ = await tJ(JJ, ZJ, {
          kind: "dom",
          sequence: qJ,
          contentType: "application/octet-stream",
          bytes: async () => (eJ = await JJ.packDom(jJ), eJ.bytes.buffer)
        });
        if ("retryLater" === sJ) return await SJ(sJ);
        if (iJ.domTailChunks.push(gJ), "refused" === sJ) {
          hJ = !0;
          continue
        }
        const {
          bytes: WJ,
          inflatedBytes: PJ
        } = eJ, {
          startMs: xJ,
          endMs: FJ,
          summary: RJ
        } = IJ;
        nJ.push({
          sequence: qJ,
          startMs: xJ,
          endMs: FJ,
          byteLength: WJ.byteLength,
          summary: {
            ...RJ,
            size: PJ
          }
        }), cJ.domSegments++
      }
      return eJ.size > 0 ? await SJ("retryLater") : PJ() ? {
        ...cJ,
        outcome: await gJ(JJ, ZJ, WJ)
      } : hJ ? {
        ...cJ,
        outcome: "refused"
      } : cJ
    }
    var GJ = cJ(41435),
      kJ = cJ(41470);
    async function dJ() {
      const JJ = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!SJ.d.supported || void 0 === JJ) return;
      const ZJ = new SJ.d,
        cJ = new GJ.c,
        xJ = new nJ.b,
        FJ = await async function(JJ) {
          const ZJ = [];
          for (const eJ of await JJ.store.listRecordings()) {
            let sJ = {
              recordingId: eJ.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0
            };
            try {
              await JJ.withLock(eJ.recordingId, (async () => {
                const ZJ = (await JJ.store.listRecordings()).find((JJ => {
                  let {
                    recordingId: ZJ
                  } = JJ;
                  return ZJ === eJ.recordingId
                }));
                if (void 0 !== ZJ) {
                  try {
                    sJ = await VJ(JJ, ZJ)
                  } catch (cJ) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${eJ.recordingId}; forgetting it.`, cJ), sJ = {
                      ...sJ,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== sJ.outcome && await JJ.store.deleteRecording(eJ.recordingId)
                } else sJ = {
                  ...sJ,
                  outcome: "nothing"
                }
              }))
            } catch (cJ) {
              console.warn(`Session replay couldn't forget ${eJ.recordingId}'s journal.`, cJ)
            }
            ZJ.push(sJ)
          }
          return ZJ
        }({
          store: ZJ,
          transportFor: JJ => {
            var ZJ;
            return new kJ.i((null !== (ZJ = JJ.endpoints) && void 0 !== ZJ ? ZJ : (0, PJ.d)()).segmentUploadUrl, {
              relay: cJ.for(JJ)
            })
          },
          postManifest: (JJ, ZJ) => {
            var cJ;
            return (0, hJ.e)((null !== (cJ = JJ.endpoints) && void 0 !== cJ ? cJ : (0, PJ.d)()).manifestUrl, ZJ)
          },
          withLock: async (ZJ, cJ) => {
            await JJ.request((0, RJ.x)(ZJ), {
              ifAvailable: !0
            }, (async JJ => {
              null !== JJ && await cJ()
            }))
          },
          mux: vJ,
          packDom: JJ => xJ.pack(JJ).catch((() => (0, WJ.e)(JJ))),
          releaseJoined: iJ,
          nowMs: Date.now,
          lateUploadUntilMs: JJ => {
            var ZJ;
            return null !== (ZJ = JJ.lateUploadUntilMs) && void 0 !== ZJ ? ZJ : JJ.expiresAtMs + eJ.e
          },
          mayStartUpload: () => !0
        }).finally((() => {
          xJ.close()
        }));
      for (const eJ of FJ) "live" !== eJ.outcome && console.info(`Session replay: ${eJ.outcome} what an earlier page load left of ${eJ.recordingId} (${eJ.videoSegments} video, ${eJ.telemetrySegments} telemetry, ${eJ.domSegments} page recording).`);
      0 === (await ZJ.listRecordings()).length && sJ.k.removeItem(RJ.p)
    }
  },
  41587: () => {}
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);